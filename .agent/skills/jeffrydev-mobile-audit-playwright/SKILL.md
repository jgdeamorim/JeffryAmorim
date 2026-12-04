---
name: jeffrydev-mobile-audit-playwright
description: Protocolo de auditoria linha por linha em mobile e tablet via Playwright para o projeto jeffrydev, medindo overflow, colisões de elementos, alvos táteis, tipografia, safe-area e grid em cada página.
---

# Skill: Auditoria Mobile & Tablet via Playwright (`jeffrydev`)

> **Doutrina `medido=verdade`:** Nenhuma correção mobile é feita "no olhômetro". Toda anomalia é medida no DOM real renderizado em Chromium via Playwright, corrigida isoladamente em `@media (max-width: 991.98px)` e re-verificada até zerar os defeitos.

## Matriz de Viewports Obrigatória
1. **Android Compacto:** `360×800` (`dpr: 3`, `hasTouch: true`, `isMobile: true`)
2. **iPhone 14/15:** `390×844` (`dpr: 3`, `hasTouch: true`, `isMobile: true`)
3. **Pixel 7 / Android Grande:** `412×915` (`dpr: 2.625`, `hasTouch: true`, `isMobile: true`)
4. **iPad Mini / Tablet Portrait:** `768×1024` (`dpr: 2`, `hasTouch: true`, `isMobile: false`)
5. **Regressão Desktop (Lock Check):** `1440×900` — confirmar que zero regras desktop foram quebradas.

## Páginas Auditadas (100% da Frontend)
- `/` (`index.html`)
- `/sobre` (`sobre.html`)
- `/servicos` (`servicos.html`)
- `/servico-ui-ux-design-systems` (representante das 12 páginas de detalhe de serviço)
- `/cases` (`cases.html`)
- `/case-detalhe?case=bbqcarioca` (`case-detalhe.html`)
- `/depoimentos` (`depoimentos.html`)
- `/planos` (`planos.html`)
- `/carreira` (`carreira.html`)
- `/perguntas-frequentes` (`perguntas-frequentes.html`)
- `/bio` (`bio.html`)
- **Estados Interativos:** Drawer mobile aberto (`.mobile-menu-layer`) + Modal `Falar com Agente` em `data-step="choose"` e `data-step="chat"`.

## Métricas Coletadas por Página × Viewport
1. **Horizontal Overflow:** `document.documentElement.scrollWidth > window.innerWidth` + lista exata de seletores cujo `rect.right > window.innerWidth + 1` ou `rect.left < -1`.
2. **Colisões de Elementos:** Interseção de `getBoundingClientRect()` entre elementos irmãos/vizinhos de texto, botões, cards e entre o `.agents-dock` fixo e CTAs/rodapé.
3. **Alvos Táteis (`< 44×44px`):** Todo `a, button, [role="button"], input[type="submit"]` visível (exceto links inline dentro de `<p>`) com largura ou altura `< 44px`.
4. **Inputs `< 16px`:** Todo `input, textarea, select` visível com `computedStyle.fontSize < 16px` (risco de auto-zoom no iOS Safari).
5. **Tipografia & Clipping:** Headings estourando container (`el.scrollWidth > el.clientWidth + 2`), textos menores que `11px`, ou containers com `overflow: hidden` cortando texto.
6. **Imagens & SVGs:** `img`/`svg` com `rect.width > viewportWidth` ou distorção severa de proporção.
7. **Modal Dual Chooser Mobile:** Em `360×800` e `390×844`, verificar que ambos os cards `.agent-card` estão 100% dentro da viewport (`top >= 0 && bottom <= innerHeight`) sem scroll.

## Execução
Rodar o script de auditoria `tools/mobile_audit_playwright.py` contra um servidor local estático (`python3 -m http.server`) ou produção (`https://jeffryamorim.pages.dev`) e inspecionar o relatório JSON antes e depois dos ajustes.
