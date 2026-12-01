#!/usr/bin/env python3
"""Gera fingerprints BLAKE3 da árvore jeffrydev e persiste no Redis (:6396) com TTL de 7 dias."""

import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path
import blake3

ROOT = Path(__file__).resolve().parent.parent
REDIS_PORT = "6396"
TTL_7_DAYS = 7 * 86400
INCLUDE_DIRS = ("public", "apps/web/src", "docs/adr", "docs/conversations", "tools", "tests", ".agent")
EXTENSIONS = (".html", ".css", ".js", ".mjs", ".ts", ".tsx", ".py", ".md", ".json")


def main() -> None:
    entries = []
    for rel_dir in INCLUDE_DIRS:
        base = ROOT / rel_dir
        if not base.exists():
            continue
        for p in sorted(base.rglob("*")):
            if not p.is_file() or p.suffix not in EXTENSIONS:
                continue
            if "node_modules" in p.parts or "dist" in p.parts:
                continue
            rel = p.relative_to(ROOT).as_posix()
            digest = blake3.blake3(p.read_bytes()).hexdigest()
            entries.append({"path": rel, "blake3": digest, "bytes": p.stat().st_size})

    manifest_raw = json.dumps(entries, sort_keys=True, separators=(",", ":"))
    tree_hash = blake3.blake3(manifest_raw.encode("utf-8")).hexdigest()
    urn = f"urn:jeffrydev:tree:workspace:snapshot:interno:active:{tree_hash[:16]}"
    payload = {
        "urn": urn,
        "tree_blake3": tree_hash,
        "files_count": len(entries),
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "files": entries,
    }

    subprocess.run(
        ["redis-cli", "-p", REDIS_PORT, "SET", f"jeffrydev:cache:blake3:{tree_hash[:16]}", json.dumps(payload), "EX", str(TTL_7_DAYS)],
        check=True,
        stdout=subprocess.DEVNULL,
    )
    print(json.dumps({"urn": urn, "files_count": len(entries), "tree_blake3": tree_hash}, indent=2))


if __name__ == "__main__":
    main()
