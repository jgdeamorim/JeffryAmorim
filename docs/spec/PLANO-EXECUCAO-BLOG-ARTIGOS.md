# Plano de Execução — Sistema de Blog (`artigos.jeffreyamorim.pages.dev`)

> **Base normativa:** [ADR-0003](file:///media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev/docs/adr/ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md).

---

## Fase 1 — JSON Estático + Busca Léxica (`public/`)
1. Criar `public/data/artigos.json` com o schema canônico e artigos autorais iniciais.
2. Criar `public/assets/js/blog-engine.js` com normalização NFD (sem acentos), busca léxica por título/categoria/tags e renderização dinâmica em `public/artigos.html` e `public/artigo.html?slug=...`.
3. Validar `npm run test` e inspeção visual em `http://127.0.0.1:8000/artigos.html`.

## Fase 2 — Cloudflare R2 (`jeffreydev`) + D1 FTS5
1. Criar/validar bucket `jeffreydev` no Cloudflare R2 e Pages Function `functions/media/[[path]].ts`.
2. Configurar tabela `posts_fts` no Cloudflare D1 (`FTS5` com `remove_diacritics 2`).

## Fase 3 — Supabase + Compartilhamento Social
1. Provisionar tabela `public.posts` no Supabase com políticas RLS (`published` público; escrita autenticada).
2. Injetar Open Graph (`og:title`, `og:description`, `og:image`) e `BlogPosting` JSON-LD + webhook para redes sociais.
