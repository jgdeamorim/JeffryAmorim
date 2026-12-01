---
name: jeffrydev-tensor-urn
description: Gera e registra TensorURNs com hash BLAKE3, atualiza collections Qdrant jeffrydev-* e prepara metadados de commit/selo.
---

# Skill: TensorURN & Ingestão (`jeffrydev`)

- Padrão URN: `urn:jeffrydev:<modulo>:<subject_id>:<eixo>:<modalidade>:<estado>:<blake3>`
- Para ingerir docs/código no Qdrant (`:6352`) e atualizar hashes no Redis (`:6396`):
  `python3 tools/jeffrydev_tree_ingest.py`
- Para gerar selo/manifesto BLAKE3 do workspace:
  `node tools/release-seal.mjs`
