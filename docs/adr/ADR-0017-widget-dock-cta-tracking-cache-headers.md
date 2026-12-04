# ADR-0017 — Widget Dock Flutuante ("Falar com Agente"), Tagging de Caminho do Lead e Cache-Control no Cloudflare Pages

- **Status:** Proposto
- **Data:** 2026-12-04
- **Tenant/projeto:** `jeffrydev` (`https://jeffryamorim.pages.dev`)
- **Referência UX:** Dock flutuante `https://leadster.com.br/` (pill inferior direita com ícones duplos Site + WhatsApp e seta `→`)
- **Relacionados:** [ADR-0016](ADR-0016-testar-agentes-ooda-cloudflare-rag.md)

---

## 1. Contexto & Auditoria

Na auditoria de `public/index.html` e produção (`https://jeffryamorim.pages.dev`):
1. **Falta de CTA persistente na rolagem:** o visitante que desce a página só encontra o botão `Testar Agentes` no topo. Um dock flutuante discreto no canto inferior direito (**`Falar com Agente` · `Site ou WhatsApp`**) mantém a conversão acessível em todas as 26 páginas.
2. **Ausência de atribuição do caminho do lead:** os 9 pontos de CTA existentes (`Agendar Call`, `Testar Agentes`, `Lançar Projeto`, `Iniciar Projeto`, `Vamos Trabalhar Juntos`) não registram qual página ou botão iniciou a interação.
3. **Ausência de `public/_headers`:** todos os ativos estáticos (HTML, imagens, fontes, CSS e JS) estão sendo servidos com `cache-control: public, max-age=0, must-revalidate`. Mídia e vendors podem usar cache longo (`immutable`), enquanto HTML mantém revalidação imediata após deploy.

---

## 2. Decisões Arquiteturais

### 2.1. Widget Dock Flutuante (`Falar com Agente`)
- Injetado por `public/assets/js/agents-demo.js` (e estilizado em `public/assets/css/agents-modal.css`) em todas as páginas que carregam o módulo (26 páginas via `tools/sync-layout.mjs`).
- Estrutura visual:
  - Pill fixa no canto inferior direito (`z-index` abaixo do modal aberto, oculta automaticamente enquanto o modal está aberto).
  - Dois ícones circulares sobrepostos: **Site** (azul) + **WhatsApp** (`#00FFC2` / verde).
  - Copy: **`Falar com Agente`** (`<strong>`) + **`Site ou WhatsApp`** (`<small>`).
  - Seta circular `→` à direita.
  - Em mobile (`<= 640px`), formato compacto com largura adaptada para não cobrir conteúdo essencial.

### 2.2. Tagging de Caminho do Lead (`data-cta-tag` + `source_page`)
- Padronizar `data-cta-tag` nos CTAs canônicos de `public/index.html` (propagados via `npm run sync:layout`):
  - `dock_falar_com_agente`
  - `header_testar_agentes` / `mobile_testar_agentes`
  - `megamenu_agendar_call` / `hero_agendar_call` / `footer_agendar_call`
  - `header_lancar_projeto` / `mobile_lancar_projeto` / `cta_banner_iniciar_projeto`
- `agents-demo.js` captura a página atual (`window.location.pathname`) + `ctaTag` e envia `sourcePage: "<pathname>#<ctaTag>"` no payload de `POST /api/agents/chat`.
- `functions/api/agents/chat.ts` grava `source_page` na tabela `public.jeffrydev_leads` (Supabase) e inclui a origem no texto pré-preenchido do briefing para WhatsApp.

### 2.3. Política de Cache do Browser (`public/_headers`)
- `/` e `/*.html`: `Cache-Control: public, max-age=0, must-revalidate` (garante HTML sempre fresco após deploy).
- `/assets/images/*`, `/assets/brand/*`, `/assets/js/vendor/*`: `Cache-Control: public, max-age=31536000, immutable` (cache de 1 ano para mídia e bibliotecas vendor).
- `/assets/css/*` e `/assets/js/*.js`: `Cache-Control: public, max-age=300, must-revalidate` (cache curto de 5 minutos com revalidação).

---

## 3. Consequências

- **Positivas:** maior taxa de abertura do modal de Agentes em qualquer altura da página; rastreabilidade completa do funil no Supabase (`public.jeffrydev_leads.source_page`); melhor Core Web Vitals sem risco de HTML stale.
- **Cuidados:** garantir que o dock respeite `prefers-reduced-motion` e não sobreponha botões críticos em telas de `360px`.
