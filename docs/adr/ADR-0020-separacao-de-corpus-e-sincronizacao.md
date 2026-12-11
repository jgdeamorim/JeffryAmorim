# ADR-0020 — Separação de corpus e sincronização TensorURN / BOA

- Status: Proposto
- Data: 2026-12-11

## Decisão

| Corpus | Onde | Conteúdo | Agente público (Lane) |
|---|---|---|---|
| público | `functions/data/services-rag.json` (vai no deploy) | serviços; no futuro bio, cases, FAQ, planos revisados | único permitido |
| `jeffrydev-self` | Qdrant local | código, ADRs, specs | proibido |
| `jeffrydev-conversation` | Qdrant local | handoffs e histórico | proibido |
| `jeffrydev-memory` | Qdrant local | decisões | proibido |
| `jeffrydev-inspiration` | Qdrant local | referências de terceiros | proibido |

Produção não depende de Qdrant nem de Redis.

`jeffrydev-conversation` também guarda transcrições do projeto adsentice, marcadas com
`source_project: adsentice`. Elas ficam fora do Git (`.gitignore`) porque o repositório é público.

## Sincronização

`python3 tools/jeffrydev_sync.py` (simulação) e `--apply`.

- Incremental por BLAKE3 do arquivo; snapshot das collections antes de escrever.
- TensorURN: `urn:jeffrydev:<modulo>:<subject_id>:<eixo>:<modalidade>:<estado>:<blake3-16>`.
- Redis sem TTL (estado e selo): `jeffrydev:urn:index`, `jeffrydev:kg:adr`, `jeffrydev:boa:v2:*`, `jeffrydev:selo:sync:<tree>`.
- Redis com TTL de 7 dias (cache): `jeffrydev:cache:blake3:sync:<tree>`.

## BOA v2

`0,30 testes + 0,25 índice atualizado + 0,20 rastreabilidade ADR + 0,15 checklist + 0,10 git sincronizado`.
Todos os termos são medidos. O score anterior (`jeffrydev:boa:score`) usa constantes em `performance` e
`founder_signal` e fica mantido apenas por compatibilidade.

Limite: "rastreabilidade" conta ADR citado em spec ou em mensagem de commit; não prova implementação.
