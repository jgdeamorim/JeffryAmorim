---
name: jeffrydev-ooda-boa
description: Calcula o OODA-BOA Score determinístico do projeto jeffrydev, atualiza Redis (:6396) e valida a saúde do workspace antes de commits e selos.
---

# Skill: OODA-BOA (`jeffrydev`)

1. Executar `python3 tools/jeffrydev_ooda_score.py`.
2. Verificar os pesos: `0.30*stability + 0.20*performance + 0.15*error_free + 0.35*founder_signal`.
3. Só selar release quando `tests/site-smoke.test.mjs` e `apps/web` build estiverem verdes (`BOA >= 0.80`).
