# ADR-0003 — Sistema de Blog (`artigos.jeffreyamorim.pages.dev`): JSON + Busca Léxica → Cloudflare R2/D1 FTS5 → Supabase

- **Status:** Proposto (pronto para Fase 1)
- **Data:** 2026-12-02
- **Tenant/projeto:** `jeffrydev` (`artigos.jeffreyamorim.pages.dev` / `public/artigos.html`)
- **Doutrina:** `medido=verdade` — padrões validados via Context7 (`/websites/developers_cloudflare_pages`, `/websites/supabase`) e referências `SOLU-WORK` (`ADR-SW-0001`) e `HF-PDF` (`FTS5`).
- **Relacionados:** [ADR-0001](ADR-0001-bio-pessoal.md), [ADR-0002](ADR-0002-stack-frontend-react-tailwind-shadcn-motion.md)
- **Atualização 2026-12-11:** o caminho B (D1 com FTS5) foi iniciado como base de conhecimento da Lane no D1 compartilhado `adsentice`, tabelas `jeffrydev_*` — ver [ADR-0021](ADR-0021-base-de-conhecimento-da-lane-no-d1-compartilhado.md). A tabela de artigos ainda não foi criada.

---

## 1. Contexto

As páginas `public/artigos.html` e `public/artigo.html` são atualmente HTMLs estáticos sem fonte de dados estruturada nem busca. O objetivo é ter um sistema de blog funcional com custo inicial **$0**, evoluindo de JSON estático para mídia em Cloudflare R2 (`jeffreydev`), busca FTS5/GIN e compartilhamento em redes sociais.

---

## 2. Decisão Arquitetural (3 Fases)

1. **Fase 1 — JSON Estático + Busca Léxica Client-Side ($0):**
   - Fonte única em `public/data/artigos.json` (`slug`, `title`, `excerpt`, `content`, `category`, `tags`, `cover_image`, `published_at`, `status`, `og_image`).
   - Busca léxica em JS puro normalizando acentos (NFD) e pontuando título, tags e resumo.
2. **Fase 2 — Cloudflare R2 (`jeffreydev`):**
   - Capas e imagens `og:image` servidas via bucket R2 `jeffreydev` (Pages Functions com binding `BUCKET: R2Bucket`, egress $0).
3. **Fase 3 — Banco de Dados (Escolha Única: Supabase OU Cloudflare D1, sem redundância):**
   - **Caminho A (CMS/Auth pronto — Recomendado se quiser painel):** **Supabase** (`public.posts` com RLS, Auth e Postgres FTS `tsvector` + `GIN`), mantendo imagens no R2.
   - **Caminho B (100% Cloudflare Edge):** **Cloudflare D1** (`FTS5` com `tokenize='unicode61 remove_diacritics 2'`), sem depender de banco externo.
   - Em ambos os caminhos: geração de `BlogPosting` JSON-LD + Open Graph para compartilhamento em redes sociais.

---

## 3. Consequências

- Zero retrabalho entre fases: o schema de `artigos.json` é idêntico ao da tabela `public.posts`.
- Mantém `public/` 100% compatível com Cloudflare Pages desde o primeiro dia.
