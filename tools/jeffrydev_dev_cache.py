#!/usr/bin/env python3
"""KV Local Cache com BLAKE3 + TTL proativo no Redis (:6396) para economia de tokens (jeffrydev)."""

import argparse
import json
import subprocess
from datetime import datetime, timezone
import blake3

REDIS_PORT = "6396"
TENANT = "jeffrydev"
DEFAULT_TTL = 86400


def b3_hex(text: str) -> str:
    return blake3.blake3(text.encode("utf-8")).hexdigest()


def redis_cmd(*args: str) -> str:
    res = subprocess.run(["redis-cli", "-p", REDIS_PORT, *args], check=True, capture_output=True, text=True)
    return res.stdout.strip()


def cmd_get(input_text: str) -> None:
    digest = b3_hex(input_text)
    key = f"{TENANT}:cache:blake3:{digest[:16]}"
    val = redis_cmd("GET", key)
    if not val:
        print(json.dumps({"cache_hit": False, "key": key, "blake3": digest}, indent=2))
        return
    ttl = redis_cmd("TTL", key)
    print(json.dumps({"cache_hit": True, "key": key, "ttl_remaining": int(ttl), "data": json.loads(val)}, indent=2, ensure_ascii=False))


def cmd_set(topic: str, content: str, ttl: int) -> None:
    digest = b3_hex(f"{topic}\n{content}")
    key = f"{TENANT}:cache:blake3:{digest[:16]}"
    urn = f"urn:{TENANT}:cache:{topic}:blake3_kv:interno:active:{digest[:16]}"
    payload = {
        "urn": urn,
        "topic": topic,
        "blake3": digest,
        "ttl_seconds": ttl,
        "cached_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "content": content,
    }
    redis_cmd("SET", key, json.dumps(payload, ensure_ascii=False), "EX", str(ttl))
    print(json.dumps({"stored": True, "key": key, "urn": urn, "ttl_seconds": ttl}, indent=2, ensure_ascii=False))


def cmd_stats() -> None:
    raw = redis_cmd("KEYS", f"{TENANT}:cache:blake3:*")
    keys = [k for k in raw.splitlines() if k]
    sample = []
    for k in sorted(keys)[:10]:
        sample.append({"key": k, "ttl_remaining": int(redis_cmd("TTL", k))})
    print(json.dumps({"tenant": TENANT, "active_blake3_keys": len(keys), "sample": sample}, indent=2))


def main() -> None:
    parser = argparse.ArgumentParser(description="KV Local Cache BLAKE3 + TTL (jeffrydev)")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_get = sub.add_parser("get")
    p_get.add_argument("input_text")

    p_set = sub.add_parser("set")
    p_set.add_argument("topic")
    p_set.add_argument("content")
    p_set.add_argument("--ttl", type=int, default=DEFAULT_TTL)

    sub.add_parser("stats")

    args = parser.parse_args()
    if args.cmd == "get":
        cmd_get(args.input_text)
    elif args.cmd == "set":
        cmd_set(args.topic, args.content, args.ttl)
    elif args.cmd == "stats":
        cmd_stats()


if __name__ == "__main__":
    main()
