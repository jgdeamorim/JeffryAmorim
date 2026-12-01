# ADR-0002 — Stack Frontend Moderna (`apps/web`): React 19.3 + Vite 8.4 + Tailwind CSS v4 + shadcn/ui + Motion

- **Status:** Aceito (para `apps/web/`, mantendo `public/` intacto até a virada)
- **Data:** 2026-12-01
- **Tenant/projeto:** `jeffrydev` (`jeffryamorim.pages.dev` e futura `bio.jeffryamorim.pages.dev`)
- **Doutrina:** `medido=verdade` — versões verificadas via `npm view` e padrões oficiais consultados via MCP `context7` (`/vitejs/vite`, `/websites/tailwindcss`, `/websites/ui_shadcn`, `/websites/motion_dev`).
- **Relacionados:** [ADR-0001-bio-pessoal.md](ADR-0001-bio-pessoal.md)

---

## 1. Contexto e Problema

A versão atual em `public/` foi importada do template Maxel (`reference/maxel/`) com 89 arquivos, jQuery 3.7, Bootstrap, Swiper e um CSS monolítico de ~4.680 linhas (`public/assets/css/main.css`), além de licença de reutilização ainda não confirmada (`reference/maxel/README.md`).

Para evoluir o site principal (`jeffryamorim.pages.dev`) e a futura bio mobile-first (`bio.jeffryamorim.pages.dev`) com código 100% autoral, alinhamento previsível, acessibilidade e Core Web Vitals sólidos, é necessário definir uma stack frontend única, moderna e enxuta.

---

## 2. Fatos Verificados (Context7 + npm)

| Peça | Versão Verificada | Padrão Oficial (Context7) |
|---|---|---|
| `react` / `react-dom` | `19.3.1` | Componentes funcionais tipados, `StrictMode`, sem dependências legadas de jQuery |
| `vite` / `@vitejs/plugin-react` | `8.4.0` / `6.3.0` | `defineConfig` com `react()`, `tsconfig.json` com `"types": ["vite/client"]` (`/vitejs/vite`) |
| `tailwindcss` / `@tailwindcss/vite` | `4.3.5` | Plugin dedicado `@tailwindcss/vite` em `vite.config.ts` e `@import "tailwindcss";` com `@theme` (`/websites/tailwindcss`) |
| `shadcn` (`clsx`, `tailwind-merge`, `cva`) | `4.23.1` (`2.1.1`, `3.7.2`, `0.7.1`) | Alias `@/* -> ./src/*` em `tsconfig.json` e `vite.config.ts` (`/websites/ui_shadcn`) |
| `motion` (`motion/react`) | `14.14.0` | `LazyMotion` com `domAnimation` + `strict` (`motion/react-m`, ~5 KB iniciais) e `MotionConfig reducedMotion="user"` (`/websites/motion_dev`) |
| `lucide-react` | `latest` | Ícones tree-shakeable em SVG |

---

## 3. Decisão Arquitetural

1. **Stack Adotada para `apps/web/`:**
   - **Core:** React `19.3.1` + TypeScript `5.9+` + Vite `8.4.0` + Tailwind CSS `4.3.5` (`@tailwindcss/vite`).
   - **Primitivos de UI & Acessibilidade:** `shadcn/ui` (Radix por baixo) apenas para os componentes necessários (`Button`, `Sheet` no menu mobile, `DropdownMenu` em `Serviços`, `Dialog` para demonstração de agentes).
   - **Animação:** CSS Transitions / WAAPI para estados simples + `motion` (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`) para o slider do Hero (`Build [Intelligence → Adaptive → Evolution → Digital] Futures → Now.`) e transições de entrada.
2. **Tecnologias Explicitamente Descartadas nesta fase:**
   - **GSAP + ScrollTrigger:** redundante com `motion` e adiciona complexidade de lifecycle/cleanup no React 19; não misturar dois runtimes de animação.
   - **Lenis:** `scroll-behavior: smooth` nativo evita conflitos com `position: fixed` do header e melhora INP/scroll nativo no mobile.
   - **Canvas/3D pesado (Spline/Three.js):** o retrato (`hero-jeferson.webp`) + tipografia sustentam o Hero sem penalizar o LCP. Qualquer `<canvas>` futuro deve ser decorativo, *lazy-loaded* e opcional.
3. **Preservação de `public/` até a virada:**
   - `public/` permanece intacto e testado (`npm run test` → 8/8) até que `apps/web/` atinja paridade visual/funcional e todas as pendências de links/conteúdo da `ADR-0001` sejam resolvidas.

---

## 4. Consequências

- **Positivas:** código 100% próprio (elimina dependência de licença da Maxel), bundle enxuto, acessibilidade via Radix/shadcn e compartilhamento direto de tokens entre `jeffryamorim.pages.dev` e `bio.jeffryamorim.pages.dev`.
- **Negativas / Trade-offs:** exige migração gradual das seções de `public/` para componentes em `apps/web/src/components/` antes da troca do output directory no Cloudflare Pages.
