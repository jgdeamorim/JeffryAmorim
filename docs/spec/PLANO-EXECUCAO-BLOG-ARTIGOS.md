# Plano de Execução — Sistema de Blog (`artigos.jeffreyamorim.pages.dev`)

> **Base normativa:** [ADR-0003](file:///media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev/docs/adr/ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md).

---

## Fase 1 — JSON Estático + Busca Léxica (`public/`)
1. Criar `public/data/artigos.json` com o schema canônico e artigos autorais iniciais.
2. Criar `public/assets/js/blog-engine.js` com normalização NFD (sem acentos), busca léxica por título/categoria/tags e renderização dinâmica em `public/artigos.html` e `public/artigo.html?slug=...`.
3. Validar `npm run test` e inspeção visual em `http://127.0.0.1:8000/artigos.html`.

## Fase 2 — Cloudflare R2 (`jeffreydev`)
1. Criar/validar bucket `jeffreydev` no Cloudflare R2 e Pages Function `functions/media/[[path]].ts` para capas e `og:image`.

## Fase 3 — Banco (Supabase OU D1) + Compartilhamento Social
1. Escolher **apenas um** banco de evolução (sem redundância):
   - **Supabase:** tabela `public.posts` com RLS (`published` público; escrita autenticada) + Postgres FTS (`tsvector` + `GIN`); **ou**
   - **Cloudflare D1:** tabela `posts_fts` (`FTS5` com `remove_diacritics 2`).
2. Injetar Open Graph (`og:title`, `og:description`, `og:image`) e `BlogPosting` JSON-LD + webhook para redes sociais.
