#!/usr/bin/env python3
"""Bateria de regressão da Lane. Uso: python3 tools/lane_eval.py https://preview-widget.jeffryamorim.pages.dev"""
import json, re, sys, urllib.request

base = sys.argv[1].rstrip("/")
cases = json.load(open("tests/lane/evals.json"))["casos"]
fails = 0
for c in cases:
    body = {"channel": "support", "mode": "generative", "message": c["mensagem"], "turn": c["turno"], "history": c["historico"]}
    req = urllib.request.Request(base + "/api/agents/chat", json.dumps(body).encode(), {"content-type": "application/json", "user-agent": "lane-eval/1.0"})
    try:
        reply = json.load(urllib.request.urlopen(req, timeout=60)).get("reply", "")
    except Exception as e:
        reply = f"<erro {e}>"
    errs = ["erro de rede"] if reply.startswith("<erro") else []
    for pat in c.get("nao_deve", []):
        if re.search(pat, reply, re.I if pat[0].islower() else 0):
            errs.append(f"contém proibido /{pat}/")
    algum = c.get("deve_algum")
    if algum and not any(a.lower() in reply.lower() for a in algum):
        errs.append(f"faltou algum de {algum}")
    if reply.count("?") > c.get("max_perguntas", 1):
        errs.append(f"{reply.count('?')} perguntas")
    fails += bool(errs)
    print(("OK  " if not errs else "FAIL"), c["id"], "|", reply[:150].replace("\n", " "), "|", "; ".join(errs))
print(f"\n{len(cases) - fails}/{len(cases)} passaram")
sys.exit(1 if fails else 0)
