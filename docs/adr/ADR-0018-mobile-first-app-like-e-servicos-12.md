# ADR-0018 — Arquitetura Mobile-First App-Like, Benchmark Real em Smartphone e Catálogo de 12 Serviços

- **Status:** Aprovado (Enriquecido com auditoria em dispositivo real + benchmark `profitize.com.br`)
- **Data:** 2026-12-04
- **Tenant/projeto:** `jeffrydev` (`https://jeffryamorim.pages.dev`)
- **Trava de Escopo:** **Desktop (`>= 992px`) TRAVADO e SELADO** (`commit aa5dca7`, Redis `jeffrydev:state:desktop:locked`). Toda regra mobile/tablet deve permanecer estritamente isolada em `@media (max-width: 991.98px)` ou `@media (max-width: 767.98px)`.
- **Skills associadas:**
  - [jeffrydev-mobile-app-first](../../.agent/skills/jeffrydev-mobile-app-first/SKILL.md)
  - [jeffrydev-mobile-audit-playwright](../../.agent/skills/jeffrydev-mobile-audit-playwright/SKILL.md)
- **Referências técnicas (`context7` & Modern Web Guidance):**
  - `/mdn/content` (`@media (pointer: coarse)`, `@media (hover: hover)`, `env(safe-area-inset-*)`, `clamp()`, CSS Grid, `VisualViewport API`, `navigator.userAgentData`)
  - `/ionic-team/ionic-docs` (platform detection, safe-area padding, responsive grid `size-xs`/`size-md`)
  - `/websites/tailwindcss` (`h-dvh`, `grid-cols-2`, `touch-action`, `@container`)
  - `/mvllow/tailwindcss-safe-area` (`viewport-fit=cover`)
  - **Modern Web Guidance:** `form-factor-adaptation`, `responsive-design`, `css-layout`, `fluid-scaling`
- **Relacionados:** [ADR-0004](ADR-0004-servico-sites-landing-pages.md) a [ADR-0017](ADR-0017-widget-dock-cta-tracking-cache-headers.md)

---

## 1. Contexto, Auditoria & Benchmark em Dispositivo Real

### 1.1 Auditoria no Aparelho Físico (Xiaomi `23100RN82L`, Chrome 158, viewport real `360×663`)
1. **Viewport real menor que emuladores:** No Xiaomi conectado via ADB (`tcp:9222`), a altura útil real com barra de endereço e barra de gestos Android é **`360×663`** (não `800px`).
2. **Defeitos detectados e resolvidos na Base + Home:**
   - `viewport-fit=cover` ausente e `100vh` legado em 5 pontos de `main.css`.
   - `.agents-dock` com `transform: translateY(-125%)` (regra de Desktop) flutuava sobre o conteúdo em `y = 546px` no mobile.
   - `/carreira.html` sofria zoom-out forçado (`vw: 481px` em tela `360px`) pelo `<h1>` *"Oportunidades de Colaboração"* sem `min-width: 0` / `overflow-wrap: break-word`.
   - `.section` com `padding-block: 120px` + `.animation-box` em `opacity: 0` criavam buracos escuros longos durante o scroll no celular (Home tinha `11.915px` de altura antes da refatoração; caiu para `7.054px` em `103af9c`).

### 1.2 Benchmark Medido em `https://profitize.com.br/` no Mesmo Xiaomi (`360×663`)
Medição direta via Playwright CDP em `https://profitize.com.br/`:
- **Altura total da Home:** `6.292px` (`overflowX: 0`).
- **Primeira dobra exata (`hero`):** `663px` (`100dvh` exato), com **2 CTAs lado a lado** (`.hero-ctas`: grid 2 colunas, `gap: 8px`).
- **Header mobile enxuto:** `64px` de altura, ocultando `.nav-links` e `.nav-cta` no mobile (`display: none`), mantendo só logo + hambúrguer.
- **Padding unilateral entre seções:** `padding-top: 96px; padding-bottom: 0px` em cada seção (evita soma `bottom + top`).
- **Margem lateral uniforme:** `20px` (`320px` úteis dentro de `360px`).
- **Grids multi-coluna nativos no celular:** `.stats` (`2 colunas`), `.dash-row` (`2 colunas`), `.kpis` (`3 colunas`), `.tree-row` (`4 colunas`).
- **Art-Direction:** `<canvas>` pesados de desktop ocultados (`display: none`) no mobile; zero dock flutuante sobrepondo texto.
- **Tipografia calibrada:** `h1: 38.16px` (`lh: 0.96`), `h2: 36px` (`lh: 1.1`), `h3: 24px` (`lh: 1.25`), `p: 16px` (`lh: 1.5`).

---

## 2. Decisões Arquiteturais (Sênior Mobile-First)

1. **Grid Multi-Coluna no Smartphone (Fim do "1 Card por Linha" Obrigatório):**
   - Cards de métricas (`.dashboard__page-layout`), especialidades (`.expertise-card-container`), projetos (`.portfolio-content-list-grid`) e catálogos compactos usam **grid de 2 colunas** (`repeat(2, minmax(0, 1fr))`) no mobile com `min-width: 0` e altura de imagem uniforme (`aspect-ratio: 16 / 10`).
2. **Art-Direction & Remoção de Imagens Redundantes de Desktop:**
   - Quando um contexto possui 2+ imagens que só existem para preencher tela desktop (`.offered-expertise__image-content`, `.about-media__image-secondary-container`), ocultar a imagem secundária no mobile (`<= 767.98px`) e manter apenas 1 mídia contextual compacta.
3. **Ritmo Vertical Unilateral & Revelação Imediata:**
   - Reduzir paddings verticais de `.section` no mobile e evitar somas excessivas entre seções consecutivas.
   - Em `<= 991.98px`, `initAnimationScroll()` em [script.js](../../public/assets/js/script.js) mantém `opacity: 1` imediato (zero blocos pretos durante scroll rápido).
4. **Detecção Progressiva de Dispositivo & Teclado Virtual:**
   - `initMobileDeviceContext()` em [agents-demo.js](../../public/assets/js/agents-demo.js) expõe `data-device="mobile|tablet|desktop"`, `data-os="ios|android|other"`, `data-touch` e `--vvh` via `VisualViewport API`.
5. **Execução Página por Página com Auditoria Real (Xiaomi + Chromium):**
   - Cada página é auditada e ajustada individualmente até zerar overflow, colisões visuais e cortes de texto antes de avançar para a próxima.
6. **Catálogo Unificado de 12 Serviços em `/servicos`:**
   - `tools/build_services.py` gera os **12 cards** em `public/servicos.html` com âncoras preservadas.
