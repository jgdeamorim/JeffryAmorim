# Plano de Execução — Mobile-First App-Like & Catálogo de 12 Serviços (`/servicos`)

- **ADR de referência:** [ADR-0018](../adr/ADR-0018-mobile-first-app-like-e-servicos-12.md)
- **Data:** 2026-12-04

---

## Fase 1 — Skill & Base Mobile-First (Entregue em `7ffeb76`)
- [x] Criar `.agent/skills/jeffrydev-mobile-app-first/SKILL.md`.
- [x] Adicionar `viewport-fit=cover` nas 26 páginas via `tools/sync-layout.mjs` e em `bio.html`.
- [x] Migrar `100vh` → `100dvh` em `public/assets/css/main.css`.
- [x] Ajustar inputs do modal de Agentes para `font-size: 16px`, `env(safe-area-inset-*)` e chooser 2-cards na mesma tela (`grid-template-rows: 1fr 1fr`).

## Fase 2 — Ergonomia App-Like Restante (`main.css` & `responsive.css`)
- [ ] Aplicar `overscroll-behavior: contain` em `.mobile-menu-layer .sidebar` e `touch-action: manipulation` + `-webkit-tap-highlight-color: transparent` nos botões `.btn`, `.nav-link`, `.sidebar-link` e `.agents-dock__pill`.
- [ ] Subir alvos táteis menores que `44px` em `public/assets/css/responsive.css` (`.coming-soon__social-icon`, `.skill-item__icon`, botões de fechar/navegação).
- [ ] Isolar transformações de `:hover` em `@media (hover: hover)` e adicionar feedback tátil `:active { transform: scale(0.97); }`.

## Fase 3 — Sincronizar Todos os 12 Serviços em `public/servicos.html`
- [ ] Estender `tools/build_services.py` para gerar os **12 cards** de serviço em `public/servicos.html` a partir da lista canônica `SERVICES`, preservando os IDs de âncora (`#desenvolvimento-web`, `#lojas-virtuais`, `#automacao-erp`, `#agentes-ia`, `#hiper-automacao`) e a responsividade mobile-first dos cards.
- [ ] Adicionar validação em `tests/site-smoke.test.mjs` garantindo que `public/servicos.html` linka para todos os **12** `servico-*.html`.

## Fase 4 — Validação, Selo & Deploy
- [ ] Rodar `python3 tools/build_services.py`, `npm run sync:layout`, `npm test`, `npm run web:build`.
- [ ] Commit, `npm run seal`, `npm run ingest`, `npm run ooda:score` (`BOA >= 0.80`) e `wrangler pages deploy public --project-name=jeffryamorim --branch=main`.
