# Regra: TensorURN & Cache BLAKE3 (`jeffrydev`)

- **Primeiro eixo obrigatório:** `jeffrydev` em todas as chaves Redis (`jeffrydev:*`), URNs (`urn:jeffrydev:<modulo>:<subject_id>:<eixo>:<modalidade>:<estado>:<blake3>`) e collections Qdrant (`jeffrydev-conversation`, `jeffrydev-self`, `jeffrydev-memory`, `jeffrydev-inspiration`).
- **TTL Proativo:** caches `jeffrydev:cache:blake3:<hash>` devem usar TTL (`EX`/`SETEX`); selos `jeffrydev:selo:<hash>` são permanentes.
- **Zero timestamp na chave de cache:** a chave deve depender apenas do conteúdo canônico.
