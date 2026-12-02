# Plano de Execução — Mega Menu, Serviços em 3 Pilares e SVGs Animados (`public/`)

> **Objetivo:** Elevar a clareza comercial e a identidade visual de `public/index.html` refletindo o escopo real de Jeferson Amorim (Web & Conversão, Sistemas & Operação, IA & Hiper Automação), eliminando os ícones PNG importados da Maxel (`Icon-2.png`, `Icon-3.png`, `Icon-4.png`).

---

## Fase 1 — Mega Menu `Serviços` no Header
- Substituir o dropdown vertical simples de `Serviços` em `public/index.html` por um painel **Mega Menu** (`backdrop-filter: blur(14px)`, fundo `rgba(12, 12, 12, 0.92)`, borda `rgba(255, 255, 255, 0.1)`):
  - **Coluna 1 — Web & Conversão:** Sites & Landing Pages, Lojas Virtuais, UI/UX & Design Systems.
  - **Coluna 2 — Sistemas & Operação:** Sistemas Full-Stack & SaaS, Automação ERP/CRM/NF-e, APIs & Cloud/Edge.
  - **Coluna 3 — IA & Hiper Automação:** Agentes de IA, Hiper Automação, Busca & Dados Inteligentes.
  - **Card Lateral:** Chamada curta + botão direto **`Agendar Call`** (WhatsApp `(27) 99965-2302`).
- **Acessibilidade & Mobile:** manter `aria-expanded` e fechamento por `Escape`/clique fora no desktop; manter lista enxuta agrupada no drawer mobile.

## Fase 2 — Seção de Serviços / Especialidades em 3 Pilares
- Atualizar os 3 cards de **Especialidades Principais** em `public/index.html` para espelhar os 3 pilares do Mega Menu, com copy autoral em `pt-BR`.

## Fase 3 — SVGs Animados Autorais (Substituição de `Icon-2/3/4.png`)
- Criar **3 SVGs inline autorais** (traço `1.5px`, cor `#00ffc2` + branco, `viewBox="0 0 48 48"`):
  1. **Web & Conversão** (browser/layout dinâmico)
  2. **Sistemas & Operação** (nós conectados / fluxo de dados)
  3. **IA & Hiper Automação** (núcleo cognitivo / faíscas)
- Animar apenas com **CSS puro** (`stroke-dasharray` / `stroke-dashoffset` e `opacity` no hover/estado ativo), respeitando `@media (prefers-reduced-motion: reduce)`.

## Fase 4 — Validação & Selo
- Rodar `npm run test` (`tests/site-smoke.test.mjs`).
- Inspecionar no navegador (`1280x800` e `390x844`) abertura do Mega Menu, contraste e animações SVG.
- Commitar com metadados TensorURN e gerar selo (`npm run seal`).
