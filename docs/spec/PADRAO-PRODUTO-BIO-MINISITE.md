# Padrão de produto — BIO mini-site (checklist de qualidade por cliente)

- Data: 2026-12-12
- Contexto: a página `public/bio.html` é a referência para o produto "mini-site BIO" que Jeferson desenvolverá para outras pessoas. Cada entrega deve cumprir este checklist.
- Legenda: `[x]` já na página de referência (medido) · `[ ]` pendente na referência ou a definir por cliente.

## Base técnica
- [x] `lang="pt-BR"`, `viewport` com `viewport-fit=cover`, `theme-color`.
- [x] `<title>` e `meta description`; Open Graph e `twitter:card`.
- [x] Favicon em SVG (`jeferson-mark.svg`), sem 404 de `favicon.ico`.
- [x] Um único `<h1>`: logotipo com nome acessível + texto só para leitor de tela (`.bio-sr`). Visual idêntico ao anterior (0 pixels de diferença em 390, 768 e 1440 px).
- [ ] `rel="canonical"` (depende do domínio final do cliente; não verificado para `bio.jeffryamorim.pages.dev`).
- [x] JSON-LD `ProfilePage` + `Person` só com dados que estão na página (nome, descrição, imagem OG, `sameAs`: Instagram, LinkedIn, GitHub). A URL usa o `og:url` existente; **domínio final por cliente ainda precisa ser confirmado**.
- [x] `apple-touch-icon` em **WebP** 180×180 opaco, sem lossy (decisão do fundador: nada de PNG). **Não verificado em iPhone real**: a documentação do web.dev só cita PNG; se o iOS ignorar o WebP, o ícone na tela inicial volta a ser uma captura de tela da página (sem prejuízo ao resto).
- [x] Link "pular para o conteúdo" (hoje há poucos blocos; avaliar). (link visível só no foco, 45px; Enter leva o foco ao conteúdo)
- [ ] `og:image` revisada por cliente (3 ocorrências hoje; conferir se a imagem existe e o tamanho).

## Acessibilidade e toque
- [x] Alvos de toque ≥ 44 px, sem rolagem horizontal, sem texto cortado (5 larguras, `docs/audits/bio-audit-2026-12-12.json`).
- [x] Teclado (medido 2026-12-12): 19 paradas de foco, todas com anel visível, ordem lógica. Abas no padrão WAI-ARIA: `tablist`/`tab`/`tabpanel`, `aria-controls`, `aria-labelledby`, rodízio de `tabindex`, setas, Home e End. **Leitor de tela real ainda não testado.**
- [x] Contraste (medido em 390 px, 3 abas): 28 estilos de texto, 0 reais reprovados (1 apontado é o "Vamos" decorativo em contorno do rodapé, sem preenchimento). **Limite:** textos sobre foto/gradiente foram medidos contra a cor de fundo, não contra a imagem; esses precisam de revisão visual.
- [x] `prefers-reduced-motion` (medido 2026-12-12, emulando `reduce`): 0 elementos com transição ou animação contínua (antes: 4, entre abas e aviso). Regra de segurança global no fim de `bio.css`.
- [x] Esquema escuro: a bio é **escura por padrão** (fundo `#000000`); declarado `color-scheme: dark` no CSS e `<meta name="color-scheme" content="dark">`, para controles nativos e barras de rolagem. **Não há tema claro**: se o produto precisar oferecer um, é decisão de design por cliente.

## Conteúdo e conversão
- [x] Links de contato por cliente (WhatsApp com mensagem pré-preenchida, Instagram).
- [ ] Nenhum dado, número, case ou depoimento inventado; tudo vem do cliente e é aprovado por ele.
- [x] Evento de clique por link (sem dados pessoais), para o cliente medir. (sendBeacon -> /api/events -> D1 jeffrydev_events; só página, id do link e aba; respeita DNT/GPC; sem IP, UA ou cookie)
- [ ] Domínio próprio ou subdomínio do cliente configurado e verificado.

## Entrega
- [ ] Auditoria Playwright (`tools/mobile_audit_playwright.py`) verde antes de entregar.
- [ ] Imagens só SVG ou WebP de boa qualidade.
- [ ] Documento curto de entrega: o que foi feito, como editar, quem hospeda.
