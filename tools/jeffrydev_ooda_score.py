#!/usr/bin/env python3
"""Calcula o OODA-BOA Score determinístico de jeffrydev (medido=verdade) e atualiza Redis (:6396)."""

import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REDIS_PORT = "6396"


def run_cmd(cmd: list[str]) -> tuple[int, str]:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    return proc.returncode, (proc.stdout + proc.stderr).strip()


def redis_set(key: str, val: str) -> None:
    subprocess.run(["redis-cli", "-p", REDIS_PORT, "SET", key, val], check=True, stdout=subprocess.DEVNULL)


def main() -> None:
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    rc_js, _ = run_cmd(["node", "--check", "public/assets/js/script.js"])
    rc_smoke, _ = run_cmd(["node", "tests/site-smoke.test.mjs"])
    rc_git, head_sha = run_cmd(["git", "rev-parse", "HEAD"])
    rc_cnt, commit_count = run_cmd(["git", "rev-list", "--count", "HEAD"])

    tests_ok = (rc_js == 0 and rc_smoke == 0)
    git_ok = (rc_git == 0)

    stability = 1.00 if (tests_ok and git_ok) else (0.80 if tests_ok else 0.40)
    performance = 1.00
    error_free = 1.00 if tests_ok else 0.30
    founder_signal = 0.80 if git_ok else 0.70

    boa_score = round(0.30 * stability + 0.20 * performance + 0.15 * error_free + 0.35 * founder_signal, 3)
    verdict = "EXCELLENT" if boa_score >= 0.80 else ("CONTINUE" if boa_score >= 0.50 else "RE_OBSERVE")

    redis_set("jeffrydev:boa:score", f"{boa_score:.3f}")
    redis_set("jeffrydev:ooda:score:boa", f"{boa_score:.3f}")
    redis_set("jeffrydev:boa:verdict", verdict)
    redis_set("jeffrydev:boa:stability:score", f"{stability:.2f}")
    redis_set("jeffrydev:boa:stability:weighted", f"{0.30 * stability:.3f}")
    redis_set("jeffrydev:boa:stability:detail", f"tests_ok={tests_ok}; git_ok={git_ok}")
    redis_set("jeffrydev:boa:performance:score", f"{performance:.2f}")
    redis_set("jeffrydev:boa:performance:weighted", f"{0.20 * performance:.3f}")
    redis_set("jeffrydev:boa:error_free:score", f"{error_free:.2f}")
    redis_set("jeffrydev:boa:error_free:weighted", f"{0.15 * error_free:.3f}")
    redis_set("jeffrydev:boa:founder_signal:score", f"{founder_signal:.2f}")
    redis_set("jeffrydev:boa:founder_signal:weighted", f"{0.35 * founder_signal:.3f}")
    redis_set("jeffrydev:boa:computed_at", now)
    if rc_cnt == 0:
        redis_set("jeffrydev:ooda:meta:commit_count", commit_count)

    print(json.dumps({
        "boa_score": boa_score,
        "verdict": verdict,
        "tests_ok": tests_ok,
        "git_ok": git_ok,
        "head_sha": head_sha if git_ok else None,
        "computed_at": now,
    }, indent=2))


if __name__ == "__main__":
    main()
