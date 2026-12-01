# Plano de Execução — Migração Gradual para Frontend Moderno (`apps/web/`)

> **Base normativa:** [ADR-0001](file:///media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev/docs/adr/ADR-0001-bio-pessoal.md) e [ADR-0002](file:///media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev/docs/adr/ADR-0002-stack-frontend-react-tailwind-shadcn-motion.md).
> **Regra de segurança:** `public/` continua sendo a saída estática preservada até a Fase 5 (virada). Nenhuma informação pessoal, link ou case pode ser inventado.

---

## Fase 1 — Fundação de Tokens, Alias `@/` e Motion Config (`apps/web/`)
1. Configurar `resolve.alias: { "@": path.resolve(__dirname, "./src") }` em `apps/web/vite.config.ts` e `paths` em `apps/web/tsconfig.json`.
2. Instalar `motion`, `clsx`, `tailwind-merge` e `class-variance-authority` em `apps/web/`.
3. Definir Design Tokens em `apps/web/src/index.css` via `@theme` (`--color-accent: #00ffc2`, `--color-surface: #080808`, tipografia e espaçamentos).
4. Envolver `App` com `<MotionConfig reducedMotion="user">` e `<LazyMotion features={domAnimation} strict>`.
- **Gate:** `npm run web:build` (`tsc --noEmit && vite build`) verde com zero erros.

## Fase 2 — Componentes Base (`shadcn/ui` + Header & Hero)
1. Adicionar utilitário `src/lib/utils.ts` (`cn`) e componentes base (`Button`, `Sheet` para drawer mobile, `DropdownMenu` para `Serviços`).
2. Implementar `SiteHeader.tsx`: transparente e `fixed` no topo, alternando para superfície escura translúcida com `backdrop-blur` quando `scrollY > 8`, mantendo `Sobre mim`, `Serviços`, `Cases`, `Contato`, `Testar Agentes` e `Lançar Projeto`.
3. Implementar `HeroSection.tsx` + `HeroWordSlider.tsx` (`motion/react-m` + `AnimatePresence`):
   - Sequência exata: `Intelligence (2s) → Adaptive (2s) → Evolution (2s) → Digital Futures (2s) → Digital Now. (5s)` em loop, animando apenas a palavra variável até `Digital` e apenas `Futures → Now.` na transição final.
   - Retrato (`hero-jeferson.webp`) centralizado entre as duas colunas, legenda inferior e barra de rodapé visíveis dentro de `100svh`.
- **Gate:** `npm run web:build` + inspeção visual no navegador (`1280x800` e `390x844`) sem overflow e sem console errors.

## Fase 3 — Seções de Conteúdo Autoral (Substituição do Template Maxel)
1. Criar componentes próprios (`ServicesSection.tsx`, `AboutSection.tsx`, `CasesSection.tsx`, `ContactSection.tsx`, `SiteFooter.tsx`) usando apenas escopo e serviços confirmados pelo proprietário.
2. Remover completamente textos, imagens e claims importados de `reference/maxel/`.
3. Habilitar CTAs (`Testar Agentes`, `Falar no WhatsApp`, Instagram, LinkedIn, Behance) somente após confirmação das URLs/número pelo proprietário.
- **Gate:** auditoria de links, acessibilidade básica (teclado/contraste/ARIA) e ausência de placeholders.

## Fase 4 — Etapa `bio.jeffryamorim.pages.dev` (Mobile-First)
1. Criar entrada dedicada / rota ou branch `bio` reutilizando os mesmos tokens, logo SVG e componentes de `apps/web/`.
2. Otimizar para mobile (`390x844`), carregamento instantâneo e links diretos confirmados.
- **Gate:** preview validado em mobile e build limpo.

## Fase 5 — Virada de Produção (`Cloudflare Pages`)
1. Atualizar `npm run test` para validar o build final de `apps/web/dist`.
2. Atualizar o output directory do Cloudflare Pages (ou copiar `apps/web/dist` para `public/`), rodar `npm run ooda:score` + `npm run seal` e realizar `git push` somente após aprovação explícita do proprietário.
