# ADR-0018 — Padrões Mobile-First App-Like (Design Jury) e Catálogo Completo de 12 Serviços em `/servicos`

- **Status:** Aprovado
- **Data:** 2026-12-04
- **Tenant/projeto:** `jeffrydev` (`https://jeffryamorim.pages.dev`)
- **Skill associada:** [jeffrydev-mobile-app-first](../../.agent/skills/jeffrydev-mobile-app-first/SKILL.md)
- **Referência técnica (`context7`):** `/mvllow/tailwindcss-safe-area` (`viewport-fit=cover` + `env(safe-area-inset-*)`)
- **Relacionados:** [ADR-0004](ADR-0004-servico-sites-landing-pages.md) a [ADR-0017](ADR-0017-widget-dock-cta-tracking-cache-headers.md)

---

## 1. Contexto & Auditoria

1. **Mobile-First App-Like (`public/assets/css/` + `public/*.html`):**
   - Páginas sem `viewport-fit=cover` impediam `env(safe-area-inset-*)` de funcionar em iOS/Android edge-to-edge.
   - 5 ocorrências legadas de `100vh` em `main.css` causavam corte de altura com barra de endereço dinâmica.
   - Inputs de chat/lead menores que `16px` disparavam auto-zoom no iOS Safari.
   - Alvos táteis em `responsive.css` (`.coming-soon__social-icon`, `.skill-item__icon`) e `.agents-modal__close` estavam abaixo de `44×44px`.
   - Faltavam `overscroll-behavior: contain` na `.sidebar`, `touch-action: manipulation`, feedback `:active` e isolamento de `:hover` em `@media (hover: hover)`.
2. **Catálogo em `public/servicos.html`:**
   - Na auditoria de [public/servicos.html](../../public/servicos.html), apenas **5 dos 12 serviços** estavam listados (`Desenvolvimento Web`, `Lojas Virtuais`, `Automação ERP`, `Agentes de IA`, `Hiper Automação`), deixando **7 serviços** fora da vitrine principal de `/servicos` (apesar de já existirem no mega-menu e em `servico-*.html`).

---

## 2. Decisões Arquiteturais

1. **Skill Obrigatória (`jeffrydev-mobile-app-first`):**
   - Formalizar em `.agent/skills/jeffrydev-mobile-app-first/SKILL.md` os invariantes mobile-first: `viewport-fit=cover`, `env(safe-area-inset-*)`, `100dvh`, `font-size >= 16px` em inputs, alvos táteis `>= 44×44px`, `overscroll-behavior: contain`, `touch-action: manipulation`, `@media (hover: hover)` e chooser dual em `grid-template-rows: 1fr 1fr` no smartphone.
2. **Ergonomia App-Like Completa:**
   - Garantir `overscroll-behavior: contain` em `.mobile-menu-layer .sidebar` e modais.
   - Garantir `min-width: 44px; min-height: 44px` nos ícones/botões interativos e `:active { transform: scale(0.97); }` em botões `.btn`, `.agents-dock__pill`, `.agent-quick-btn`.
3. **Catálogo Unificado de 12 Serviços em `/servicos` (Zero Duplicação):**
   - Estender `tools/build_services.py` para gerar dinamicamente os **12 cards** de serviço dentro de `public/servicos.html` a partir da lista canônica `SERVICES` (agrupados pelos 3 pilares: *Web & Conversão*, *Sistemas & Operação*, *IA, Conteúdo & Growth*), preservando os IDs âncora exigidos pelo menu mobile (`#desenvolvimento-web`, `#lojas-virtuais`, `#automacao-erp`, `#agentes-ia`, `#hiper-automacao`).
