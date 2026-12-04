# Plano de Execução — Widget Dock CTA, Lead Path Tracking & Cache (`public/_headers`)

- **ADR de referência:** [ADR-0017](../adr/ADR-0017-widget-dock-cta-tracking-cache-headers.md)
- **Data:** 2026-12-04

---

## Fase 1 — Cache-Control no Cloudflare Pages
- [ ] Criar `public/_headers` com regras diferenciadas para HTML (`max-age=0, must-revalidate`), imagens/brand/vendors (`max-age=31536000, immutable`) e CSS/JS autorais (`max-age=300, must-revalidate`).

## Fase 2 — Widget Dock Flutuante (`Falar com Agente · Site ou WhatsApp`)
- [ ] Adicionar estilos `.agents-dock`, `.agents-dock__pill`, `.agents-dock__marks` e `.agents-dock__go` em `public/assets/css/agents-modal.css` (incluindo responsividade mobile).
- [ ] Injetar o botão dock em `public/assets/js/agents-demo.js` com `data-cta-tag="dock_falar_com_agente"` e ocultar quando o modal estiver aberto.

## Fase 3 — Tagging do Caminho do Lead (`data-cta-tag` -> Supabase & WhatsApp)
- [ ] Adicionar `data-cta-tag` nos CTAs canônicos de `public/index.html` e propagar via `npm run sync:layout`.
- [ ] Atualizar `public/assets/js/agents-demo.js` para capturar `<pathname>#<ctaTag>` e enviar `sourcePage` para `/api/agents/chat`.
- [ ] Atualizar `functions/api/agents/chat.ts` para gravar `sourcePage` sanitizado em `public.jeffrydev_leads.source_page`.

## Fase 4 — Testes, Selo & Deploy
- [ ] Adicionar validação em `tests/site-smoke.test.mjs` para `public/_headers`, `agents-dock` e `data-cta-tag`.
- [ ] Rodar `npm test`, `npm run web:build`, commit, `npm run seal`, `npm run ingest`, `npm run ooda:score` e `wrangler pages deploy public`.
- [ ] Verificar os headers `Cache-Control` ao vivo em `https://jeffryamorim.pages.dev/`.
