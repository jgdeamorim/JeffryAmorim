# ADR-0003 — Sistema de Blog (`artigos.jeffreyamorim.pages.dev`): JSON + Busca Léxica → Cloudflare R2/D1 FTS5 → Supabase

- **Status:** Proposto (pronto para Fase 1)
- **Data:** 2026-12-02
- **Tenant/projeto:** `jeffrydev` (`artigos.jeffreyamorim.pages.dev` / `public/artigos.html`)
- **Doutrina:** `medido=verdade` — padrões validados via Context7 (`/websites/developers_cloudflare_pages`, `/websites/supabase`) e referências `SOLU-WORK` (`ADR-SW-0001`) e `HF-PDF` (`FTS5`).
- **Relacionados:** [ADR-0001](ADR-0001-bio-pessoal.md), [ADR-0002](ADR-0002-stack-frontend-react-tailwind-shadcn-motion.md)

---

## 1. Contexto

As páginas `public/artigos.html` e `public/artigo.html` são atualmente HTMLs estáticos sem fonte de dados estruturada nem busca. O objetivo é ter um sistema de blog funcional com custo inicial **$0**, evoluindo de JSON estático para mídia em Cloudflare R2 (`jeffreydev`), busca FTS5/GIN e compartilhamento em redes sociais.

---

## 2. Decisão Arquitetural (3 Fases)

1. **Fase 1 — JSON Estático + Busca Léxica Client-Side ($0):**
   - Fonte única em `public/data/artigos.json` (`slug`, `title`, `excerpt`, `content`, `category`, `tags`, `cover_image`, `published_at`, `status`, `og_image`).
   - Busca léxica em JS puro normalizando acentos (NFD) e pontuando título, tags e resumo.
2. **Fase 2 — Cloudflare R2 (`jeffreydev`) + D1 FTS5:**
   - Capas e imagens `og:image` servidas via bucket R2 `jeffreydev` (Pages Functions com binding `BUCKET: R2Bucket`).
   - Busca full-text no Edge com SQLite FTS5 (`tokenize='unicode61 remove_diacritics 2'`).
3. **Fase 3 — Supabase (Postgres + Auth + RLS) + Compartilhamento Social:**
   - Tabela `public.posts` espelhando o schema do JSON com RLS (`status = 'published'` público; escrita autenticada) e geração de `BlogPosting` JSON-LD + Open Graph para LinkedIn, WhatsApp e X.

---

## 3. Consequências

- Zero retrabalho entre fases: o schema de `artigos.json` é idêntico ao da tabela `public.posts`.
- Mantém `public/` 100% compatível com Cloudflare Pages desde o primeiro dia.
