---
name: jeffrydev-mobile-app-first
description: Padrões obrigatórios de responsividade mobile-first app-like (Design Jury + MDN + Ionic + Modern Web Guidance) para smartphone e tablet no projeto jeffrydev, respeitando trava do Desktop (>= 992px).
---

# Skill: Mobile-First App-Like (`jeffrydev`)

> **Regra de Ouro (Desktop Lock):** O layout Desktop (`>= 992px`) está **TRAVADO e SELADO** (`commit aa5dca7`). Toda alteração mobile/tablet DEVE ficar estritamente dentro de `@media (max-width: 991.98px)` (tablet) e breakpoints smartphone (`767.98px`, `640px`, `480px`, `420px`, `380px`) ou `@media (pointer: coarse)` / `html[data-device="mobile"]`.

## 1. Detecção de Smartphone & Capacidade de Dispositivo (Progressive App-Like)
- **CSS Capability Queries (primário):**
  - `@media (pointer: coarse)` — touchscreens (dedo), exige alvos táteis `>= 44×44px` (WCAG 2.5.5).
  - `@media (hover: hover)` — isola efeitos `:hover` apenas para dispositivos com mouse; evita estado hover preso após toque no iOS/Android.
  - `@media (prefers-reduced-motion: reduce)` — reduz animações pesadas preservando clareza.
- **Runtime Device Context (`html[data-device]` / `html[data-os]`):**
  - Detectar via feature-check (`navigator.userAgentData?.mobile` + `matchMedia('(pointer: coarse)')` + fallback UA iOS/Android) e aplicar `data-device="mobile|tablet|desktop"`, `data-os="ios|android|other"`, `data-standalone="true|false"` em `document.documentElement`.
  - Integrar `window.visualViewport` (`resize` / `scroll`) para expor `--vvh` (altura útil real quando o teclado virtual abre no iOS Safari / Android Chrome) e manter a barra de input do chat sempre visível acima do teclado.

## 2. Mobile Grid System (4 Colunas Smartphone / 8 Colunas Tablet)
- **Smartphone (`<= 767.98px`, alvo `360px`–`430px`):**
  - Margem lateral uniforme: `padding-inline: max(16px, env(safe-area-inset-left, 0px)) max(16px, env(safe-area-inset-right, 0px))` (ou `20px` em `>= 390px`).
  - Grid vertical limpo: 1 coluna para cards complexos/editorial; 2 colunas apenas para KPIs compactos (`.stats-card`) ou badges curtos com `min-width: 0` em todos os filhos de grid/flex.
  - Ritmo vertical consistente: `gap: 16px` entre cards, `padding-block: 48px–56px` entre seções (evita buracos gigantes ou blocos colados).
- **Tablet (`768px`–`991.98px`):**
  - Margem lateral `24px–32px`, grids de 2 colunas equilibradas (`grid-template-columns: repeat(2, minmax(0, 1fr))`), nunca deixando card órfão distorcido.
- **Zero Overflow Horizontal (WCAG 1.4.10 até 320px):**
  - Proibido mascarar vazamento apenas com `overflow-x: hidden` no `body`; corrigir o elemento causador (`min-width: 0`, `max-inline-size: 100%`, `overflow-wrap: break-word`, `:where(a, code) { overflow-wrap: anywhere }`).

## 3. Safe Area, Dynamic Viewport & Scroll Padding
- `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` obrigatório em 100% dos HTMLs.
- Usar `100dvh` / `100svh` (e fallback `var(--vvh, 100dvh)`) em vez de `100vh` puro.
- Elementos fixos no rodapé/topo (`.agents-dock`, `.agents-modal`, `.mobile-menu-layer`, `.site-header`) devem incorporar `env(safe-area-inset-top)` e `env(safe-area-inset-bottom)`.
- Aplicar `scroll-padding-top` (altura do header fixo) e `scroll-padding-bottom` (altura do `.agents-dock` + safe area) no `html` em mobile para que elementos focados ou âncoras nunca fiquem escondidos atrás da barra fixa (WCAG 2.4.11).
- Garantir espaço inferior suficiente no `footer` mobile (`padding-bottom` compensando `.agents-dock`) para que nenhum link, copyright ou CTA do rodapé colida com o dock flutuante.

## 4. Tipografia Fluida, Legibilidade & Prevenção de Auto-Zoom
- Headings (`h1, h2, h3`): usar `clamp()` com teto `<= 2.5×` o mínimo (WCAG 1.4.4) + `text-wrap: balance`.
- Corpo de texto (`p, li`): `font-size >= 15px–16px`, `line-height: 1.55–1.65`, `text-wrap: pretty`.
- Labels/badges mínimos: `>= 12px` (nunca micro-texto ilegível `< 11px`).
- Todo `<input>`, `<textarea>` e `<select>` no mobile: `font-size: 16px` mínimo (elimina auto-zoom indesejado do iOS Safari).

## 5. Ergonomia Tátil & Componentes App-Like
- Alvos táteis mínimos: `44×44px` em botões, links de navegação, ícones sociais, fechamento de modal e gatilhos de acordeão/FAQ (`@media (pointer: coarse)`).
- `overscroll-behavior: contain` em modais, chats e drawers laterais (impede scroll bleed para o fundo).
- `touch-action: manipulation` e `-webkit-tap-highlight-color: transparent` em CTAs, links e cards clicáveis.
- Feedback tátil imediato `:active { transform: scale(0.97); }` em botões e cards.
- **Chooser Dual Mobile (`Falar com Agente`):** Em `data-step="choose"`, os 2 cards devem caber inteiros na mesma viewport (`100dvh` / `grid-template-rows: 1fr 1fr`) com o badge `ou` centralizado, sem exigir rolagem vertical.
