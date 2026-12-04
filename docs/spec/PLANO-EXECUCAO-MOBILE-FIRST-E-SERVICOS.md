# Plano de Execução — Mobile-First App-Like (Página por Página) & Catálogo 12 Serviços

- **ADR de referência:** [ADR-0018](../adr/ADR-0018-mobile-first-app-like-e-servicos-12.md)
- **Data:** 2026-12-04
- **Regra Inviolável:** Desktop (`>= 992px`) **TRAVADO** (`aa5dca7`). Todo ajuste é validado com `npm test`, `npm run web:build` e Playwright CDP no Xiaomi (`360×663`).

---

## Fase 1 — Base App-Like, Catálogo 12 Serviços & Skills (Concluída)
- [x] Criar [jeffrydev-mobile-app-first](../../.agent/skills/jeffrydev-mobile-app-first/SKILL.md) e [jeffrydev-mobile-audit-playwright](../../.agent/skills/jeffrydev-mobile-audit-playwright/SKILL.md).
- [x] Injetar `viewport-fit=cover`, migrar `100vh` → `100dvh`, `font-size: 16px` em inputs, `overscroll-behavior: contain` e chooser dual `1fr 1fr` (`7ffeb76`, `8b79f7a`).
- [x] Renderizar todos os **12 serviços** em `public/servicos.html` + smoke test (`6666e6c`).
- [x] Consultar `context7` (`/mdn/content`, `/ionic-team/ionic-docs`, `/websites/tailwindcss`) + Modern Web Guidance e ingestar padrões no Qdrant (`jeffrydev-memory` e `jeffrydev-self`).
- [x] Implementar detecção de dispositivo (`data-device`, `data-os`, `--vvh` via `VisualViewport`) em `public/assets/js/agents-demo.js` (`3003083`).

## Fase 2 — Página 1: Home (`public/index.html`) — Concluída + Refinamento Profitize Pendente
- [x] Ancorar `.agents-dock` no rodapé mobile (`bottom: 12px`, `transform: none`) sem colidir com a fileira social (`8e029ca`).
- [x] Fileira social da Hero (`Instagram`, `LinkedIn`, `Behance`) em grid 3 colunas na mesma linha (`8e029ca`).
- [x] Grids 2 colunas na Home (`#especialidades` `2+1`, `#metricas` `2×2`, `#projetos` `2×2`), ocultação da 2ª foto de `#especialidades` e `#sobre`, e `clamp()` em títulos (`103af9c` — altura caiu de `11.915px` → `7.054px`).
- [ ] **Refinamento opcional estilo `profitize.com.br` na Home:**
  - Avaliar header mobile `64px` (ocultando CTA extra no topo em `<= 480px`), margem lateral `20px`, `padding-bottom: 0` unilateral entre seções e 2 CTAs da Hero lado a lado (`grid-template-columns: 1fr 1fr`).

## Fase 3 — Página 2: Sobre (`public/sobre.html`)
- [ ] Auditar todos os blocos de `/sobre` no Xiaomi (`360×663`) + Tablet (`768×1024`).
- [ ] Aplicar grid 2 colunas em métricas/pilares de processo, ocultar imagens secundárias redundantes de desktop, ajustar SVG animado (`expertise-beam-animated.svg`) e tipografia `clamp()`.
- [ ] Re-auditar com screenshots e validar no Xiaomi.

## Fase 4 — Página 3: Serviços & Detalhes (`public/servicos.html` + 12× `servico-*.html`)
- [ ] Auditar os 12 cards de `/servicos` no Xiaomi (`360×663`) e Tablet (`768×1024`): aplicar **grid 2 colunas** compacto para os 12 cards de serviço (reduzindo scroll de 12 cards empilhados pela metade).
- [ ] Auditar `servico-ui-ux-design-systems.html` (e demais 11 páginas): banner hero, SVG inline animado, entregas em 2 colunas, sidebar/formulário 2 campos e links de outros serviços.

## Fase 5 — Página 4: Cases & Detalhe (`public/cases.html` + `public/case-detalhe.html`)
- [ ] Auditar grid de cases em 2 colunas no mobile/tablet, tags sem quebra/corte, e leitura de estudo de caso em `/case-detalhe`.

## Fase 6 — Página 5: Planos, Depoimentos, Carreira, FAQ & Bio
- [ ] Auditar `planos.html` (cards de preço e comparativo), `depoimentos.html` (masonry/grid 2 colunas em tablet e leitura compacta em mobile), `carreira.html`, `perguntas-frequentes.html` (acordeões >= 44px) e `bio.html`.

## Fase 7 — Gate Final, Selo BLAKE3 & Deploy
- [ ] Executar `tools/mobile_audit_playwright.py` em 100% das páginas (`360×663`, `390×844`, `768×1024`) + regressão Desktop `1440×900`.
- [ ] `npm test`, `npm run web:build`, commit final, `npm run seal`, `npm run ingest`, `npm run ooda:score` e `wrangler pages deploy public --project-name=jeffryamorim --branch=main`.
