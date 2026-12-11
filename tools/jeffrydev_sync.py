#!/usr/bin/env python3
"""Sincroniza o corpus interno jeffrydev (Qdrant + TensorURN no Redis) e calcula o BOA v2.

Sem --apply apenas mostra o plano. Nunca toca em jeffrydev-inspiration nem em pontos sem `source`.
"""

import argparse
import json
import re
import subprocess
import urllib.request
import uuid
from datetime import datetime, timezone
from pathlib import Path

import blake3

ROOT = Path(__file__).resolve().parent.parent
QDRANT = "http://localhost:6352"
EMBED = "http://localhost:8081/embed"
REDIS_PORT = "6396"
CHUNK = 1800
TTL = 7 * 86400
EXT = {".html", ".css", ".js", ".mjs", ".ts", ".py", ".md", ".json", ".txt", ".toml", ".yaml"}
SCOPES = {
    "jeffrydev-self": ["README.md", "wrangler.toml", "docs/adr", "docs/spec", "public", "functions", "tools", "tests", ".agent"],
    "jeffrydev-conversation": ["docs/conversations"],
}
SKIP = re.compile(r"(^|/)(vendor|__pycache__|node_modules)(/|$)|\.min\.")


def call(url, body=None, method=None):
    req = urllib.request.Request(url, None if body is None else json.dumps(body).encode(),
                                 {"content-type": "application/json"}, method=method)
    with urllib.request.urlopen(req, timeout=300) as res:
        return json.load(res)


def redis(*args):
    return subprocess.run(["redis-cli", "-p", REDIS_PORT, *args], check=True, capture_output=True, text=True).stdout.strip()


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True).stdout.strip()


def digest(data: bytes) -> str:
    return blake3.blake3(data).hexdigest()


def scope_files(entries):
    for entry in entries:
        base = ROOT / entry
        for p in [base] if base.is_file() else sorted(base.rglob("*")):
            rel = p.relative_to(ROOT).as_posix()
            if p.is_file() and p.suffix in EXT and not SKIP.search(rel) and p.stat().st_size < 400_000:
                yield rel, p.read_bytes()


def classify(path):
    for prefix, modulo, eixo in (("docs/adr", "adr", "arquitetura"), ("docs/spec", "spec", "especificacao"),
                                 ("docs/conversations", "conversation", "transcript"), ("public", "public_site", "code_semantic"),
                                 ("functions", "api", "code_semantic"), ("tools", "tool", "code_semantic"),
                                 ("tests", "test", "verificacao"), (".agent", "governance", "regra")):
        if path.startswith(prefix):
            return modulo, eixo
    return "docs", "visao_geral"


def tensor_urn(path, file_hash):
    modulo, eixo = classify(path)
    subject = re.sub(r"[^a-z0-9]+", "_", path.lower()).strip("_")
    modalidade = "publico" if modulo == "public_site" else "interno"
    return f"urn:jeffrydev:{modulo}:{subject}:{eixo}:{modalidade}:active:{file_hash[:16]}"


def chunks(text):
    buf = ""
    for line in text.splitlines(keepends=True):
        while line:
            room = CHUNK - len(buf)
            if len(line) <= room:
                buf, line = buf + line, ""
            elif buf:
                yield buf
                buf = ""
            else:
                yield line[:CHUNK]
                line = line[CHUNK:]
    if buf.strip():
        yield buf


def indexed(collection):
    """source -> {file_blake3} e ids dos pontos que têm source."""
    hashes, ids, offset = {}, {}, None
    while True:
        res = call(f"{QDRANT}/collections/{collection}/points/scroll",
                   {"limit": 256, "offset": offset, "with_payload": ["source", "file_blake3"]})["result"]
        for point in res["points"]:
            source = point["payload"].get("source")
            if source:
                hashes.setdefault(source, set()).add(point["payload"].get("file_blake3"))
                ids.setdefault(source, []).append(point["id"])
        offset = res.get("next_page_offset")
        if offset is None:
            return hashes, ids


def plan(collection):
    current = dict(scope_files(SCOPES[collection]))
    hashes, ids = indexed(collection)
    changed = [p for p, data in current.items() if hashes.get(p) != {digest(data)}]
    # Só arquivos que sumiram do disco; fontes que não são caminho (ex.: sessões) ficam.
    gone = [p for p in hashes if "/" in p and not (ROOT / p).exists()]
    return current, ids, changed, gone


def apply(collection, current, ids, changed, gone):
    snapshot = call(f"{QDRANT}/collections/{collection}/snapshots", {})["result"]["name"]
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    total = 0
    for path in changed:
        data = current[path]
        file_hash, urn = digest(data), tensor_urn(path, digest(data))
        modulo, eixo = classify(path)
        parts = list(chunks(data.decode("utf-8", "replace")))
        points = []
        for start in range(0, len(parts), 4):
            batch = parts[start:start + 4]
            vectors = call(EMBED, {"texts": [f"{path}\n{t}" for t in batch]})["vectors"]
            for i, (text, vector) in enumerate(zip(batch, vectors), start):
                points.append({"id": str(uuid.uuid5(uuid.NAMESPACE_URL, f"jeffrydev:{path}#{i}")), "vector": vector, "payload": {
                    "urn": f"{urn}#c{i}", "tenant_project": "jeffrydev",
                    "source_project": "adsentice" if "/adsentice-" in path else "jeffrydev", "tag": "jeffrydev", "modulo": modulo,
                    "subject_id": urn.split(":")[3], "axis": eixo, "estado": "active", "source": path,
                    "chunk_index": i, "chunk_total": len(parts), "blake3": digest(text.encode()),
                    "file_blake3": file_hash, "timestamp": now, "text": text}})
        # Grava o novo antes de remover o antigo: uma falha no meio não apaga conteúdo.
        if points:
            call(f"{QDRANT}/collections/{collection}/points?wait=true", {"points": points}, "PUT")
        stale = [i for i in ids.get(path, []) if i not in {p["id"] for p in points}]
        if stale:
            call(f"{QDRANT}/collections/{collection}/points/delete?wait=true", {"points": stale})
        total += len(points)
    dead = [i for path in gone for i in ids[path]]
    if dead:
        call(f"{QDRANT}/collections/{collection}/points/delete?wait=true", {"points": dead})
    return {"snapshot": snapshot, "points_written": total, "points_removed_gone": len(dead)}


def knowledge_graph():
    """Arestas ADR <-> spec/conversa (citação) e ADR -> commit (mensagem ou alteração do arquivo)."""
    adrs = {p.name[:8]: p.relative_to(ROOT).as_posix() for p in sorted((ROOT / "docs/adr").glob("ADR-*.md"))}
    log = [line.split("\x1f") for line in git("log", "--format=%h%x1f%s %b%x1e").replace("\n", " ").split("\x1e") if "\x1f" in line]
    graph = {}
    for adr, path in adrs.items():
        docs = [rel for rel, data in scope_files(["docs/spec", "docs/conversations"]) if adr.encode() in data]
        commits = {h.strip() for h, msg in log if adr in msg}
        commits.update(git("log", "--format=%h", "--", path).split())
        status = re.search(r"status\W*([^\n(.]+)", (ROOT / path).read_text(), re.I)
        graph[adr] = {"path": path, "status": status.group(1).strip(" *") if status else "?",
                      "docs": docs, "commits": len(commits),
                      "implemented_by": sorted(h.strip() for h, msg in log if adr in msg)}
    return graph


def boa(graph):
    test = subprocess.run(["node", "tests/site-smoke.test.mjs"], cwd=ROOT, capture_output=True, text=True).stdout
    passed = int((re.search(r"pass (\d+)", test) or [0, 0])[1])
    failed = int((re.search(r"fail (\d+)", test) or [0, 1])[1])
    checklist = (ROOT / "docs/spec/CHECKLIST-EXECUCAO-JEFFRYDEV.md").read_text()
    done, open_ = checklist.count("- [x]"), checklist.count("- [ ]")
    total = fresh = 0
    for collection in SCOPES:
        current, _, changed, _ = plan(collection)
        total += len(current)
        fresh += len(current) - len(changed)
    upstream = git("rev-parse", "@{u}")
    parts = {
        "tests": (0.30, passed / max(passed + failed, 1)),
        "index_freshness": (0.25, fresh / max(total, 1)),
        "traceability": (0.20, sum(bool(a["docs"] or a["implemented_by"]) for a in graph.values()) / max(len(graph), 1)),
        "spec_checklist": (0.15, done / max(done + open_, 1)),
        "git_synced": (0.10, float(not git("status", "--porcelain") and git("rev-parse", "HEAD") == upstream)),
    }
    return round(sum(w * v for w, v in parts.values()), 3), {k: round(v, 3) for k, (_, v) in parts.items()}


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--apply", action="store_true")
    apply_mode = args.parse_args().apply

    for collection in SCOPES:
        current, ids, changed, gone = plan(collection)
        info = {"files": len(current), "to_index": len(changed), "gone": gone}
        if apply_mode:
            info.update(apply(collection, current, ids, changed, gone))
        print(collection, json.dumps(info, ensure_ascii=False))

    graph = knowledge_graph()
    score, parts = boa(graph)
    print("boa_v2", score, parts)
    if not apply_mode:
        return

    index = {path: tensor_urn(path, digest(data)) for scope in SCOPES.values() for path, data in scope_files(scope)}
    tree = digest(json.dumps(index, sort_keys=True).encode())[:16]
    summary = json.dumps({"tree": tree, "head": git("rev-parse", "HEAD"), "boa_v2": score, "parts": parts, "files": len(index)})
    redis("DEL", "jeffrydev:urn:index")
    redis("HSET", "jeffrydev:urn:index", *[x for item in index.items() for x in item])  # sem TTL: estado atual
    redis("SET", "jeffrydev:kg:adr", json.dumps(graph, ensure_ascii=False))             # sem TTL
    redis("SET", f"jeffrydev:selo:sync:{tree}", summary)                                # sem TTL: selo
    redis("SET", f"jeffrydev:cache:blake3:sync:{tree}", summary, "EX", str(TTL))        # com TTL: cache
    redis("SET", "jeffrydev:boa:v2:score", str(score))
    redis("SET", "jeffrydev:boa:v2:parts", json.dumps(parts))
    print("redis tree", tree)


if __name__ == "__main__":
    main()
