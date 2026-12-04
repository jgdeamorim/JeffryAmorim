---
name: jeffrydev-mobile-app-first
description: Padrões obrigatórios de responsividade mobile-first app-like (Design Jury) para o projeto jeffrydev em smartphone.
---

# Skill: Mobile-First App-Like (`jeffrydev`)

1. **Safe Area & Viewport:**
   - Todo HTML deve conter `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">`.
   - Componentes fixos no topo/rodapé (`.agents-dock`, `.agents-modal`, `.mobile-menu-layer`) devem aplicar `env(safe-area-inset-top)` e `env(safe-area-inset-bottom)`.
   - Usar `100dvh` / `100svh` em vez de `100vh` puro.
2. **Prevenção de Zoom & Alvos Táteis:**
   - Todo `<input>`, `<textarea>` e `<select>` no mobile deve ter `font-size: 16px` mínimo (evita auto-zoom no iOS Safari).
   - Botões, links de ação e controles de fechar devem respeitar área mínima `44×44px`.
3. **Ergonomia App-Like:**
   - `overscroll-behavior: contain` em modais, chats e drawers laterais.
   - `touch-action: manipulation` e `-webkit-tap-highlight-color: transparent` em CTAs e cards clicáveis.
   - Isolar efeitos `:hover` em `@media (hover: hover)` para não prender estado visual após o toque.
4. **Chooser Dual Mobile (`Falar com Agente`):**
   - No estado inicial de escolha (`data-step="choose"`), os 2 cards devem caber juntos na mesma tela (`grid-template-rows: 1fr 1fr` em `100dvh`), sem exigir rolagem.
