# ADR-0021 — Base de conhecimento da Lane no D1 compartilhado (FTS5)

- Status: Proposto (esquema criado e populado; a Lane ainda não consulta o banco)
- Data: 2026-12-11
- Relacionados: [ADR-0003](ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md), [ADR-0020](ADR-0020-separacao-de-corpus-e-sincronizacao.md), [ADR-0016](ADR-0016-testar-agentes-ooda-cloudflare-rag.md)

## Contexto

A Lane de produção roda só na Cloudflare (Pages Functions + Workers AI). Hoje conhece apenas `functions/data/services-rag.json`, com busca por palavras e fallback para os 2 primeiros serviços. Redis e Qdrant são infraestrutura local de desenvolvimento e não fazem parte do produto (ADR-0020).

## Decisão

1. A base pública de conhecimento da Lane passa a viver no **D1 `adsentice`** (ID `71972dee-ced2-4880-836a-e34919a309d3`), na mesma conta Cloudflare do Pages `jeffryamorim`. O banco é **compartilhado** com outro projeto.
2. **Convivência:** todo objeto do jeffrydev leva o prefixo `jeffrydev_`. Nunca alterar nem ler tabelas sem esse prefixo.
3. **Tabelas:** `jeffrydev_kb` (id, kind, title, url, body, boundaries, updated_at) e `jeffrydev_kb_fts` (FTS5, `tokenize='unicode61 remove_diacritics 2'`, busca sem acento). `kind` ∈ servico, bio, case, faq, plano, artigo.
4. **Fonte da verdade:** o SQL versionado em `db/jeffrydev_d1.sql`, gerado a partir de `functions/data/services-rag.json`. Hoje contém os 12 serviços. Bio, cases, FAQ e planos só entram revisados pelo fundador; nada inventado.
5. **R2** fica para arquivos (imagens, capas); não faz busca. **Vectorize** só se a busca por palavras medir-se insuficiente.
6. Ao ligar a Lane: manter `services-rag.json` como fallback se o D1 falhar.

## Operação

- Aplicar/recarregar serviços: `wrangler d1 execute adsentice --remote --file db/jeffrydev_d1.sql` (usa o login OAuth do Wrangler, conta `cafb…`).
- Teste medido em 2026-12-11: "automacao" (sem acento) retorna Hiper-Automação, Agentes de IA e Automação ERP/CRM/NF-e.

## Segurança

- O token e as chaves do arquivo `.secret/.env.CLOUDFLARE-D1.txt` pertencem a **outra conta** (`c57e…`) e **não** são usados. O arquivo contém segredos em texto simples; recomendado revogar/rotacionar.
- Nunca commitar credenciais; o D1 é acessado pelo binding do Pages, sem token no código.
- Dados de leads (nome, WhatsApp) exigem decisão separada de banco e RLS (ver handoff, pendência 1).

## Pendências

- Declarar o binding `d1_databases` em `wrangler.toml` e no projeto Pages.
- Trocar a busca léxica de `functions/api/agents/chat.ts` por consulta FTS5 (bm25), com fallback.
- Testar em preview antes de produção.
