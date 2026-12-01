# Handoff completo — site pessoal Jeferson Amorim

> **Objetivo deste arquivo:** permitir que outra IA continue o trabalho sem perder decisões, contexto, limites ou estado verificado. Leia este handoff e os arquivos de fonte indicados antes de alterar o projeto.

## Prompt de continuidade para a próxima IA

Você está trabalhando no site pessoal de Jeferson Amorim neste workspace. Siga `/home/jeffer/.codex/AGENTS.md` e as skills NEXUS aplicáveis, especialmente `nexus-medido-verdade`, `nexus-cross-project-chassis` e `nexus-spec-driven-init`. Trate como fatos somente o que for verificável nos arquivos/testes e cite caminhos/linhas. Preserve a intenção visual da referência Maxel, mas não publique texto, marca ou mídia importados sem verificar licença. Não invente biografia, cases, métricas, depoimentos, contatos ou links. Não implante nem faça push sem solicitação clara. Primeiro consulte o ADR, README, transcript e testes. Continue do estado presente, não recrie o site do zero.

## Objetivo do projeto e decisão de produto

- **Site principal:** `jeffryamorim.pages.dev`, portfólio/apresentação profissional de Jeferson Amorim como Desenvolvedor e Web Designer.
- **Bio/link hub mobile-first:** futura etapa separada, planejada para `bio.jeffryamorim.pages.dev`; ainda não implementada nem configurada/verificada no Cloudflare.
- **Hospedagem desejada:** Cloudflare Pages; diretório estático planejado: `public/`. A conexão Git/Pages deve ser realizada pelo proprietário. Consulte `README.md:1-20` e `docs/adr/ADR-0001-bio-pessoal.md:1-8,22-28`.
- **Stack atual:** site estático trazido da referência (HTML/CSS/JavaScript e dependências já copiadas); sem API. A conversa considera migração futura a React/Hono/Tailwind e outros, mas isso não faz parte do escopo implementado agora. O ADR explicita que Hono/OpenAPI/Scalar, D1/FTS5 e EVE não se aplicam sem API/dados (`docs/adr/ADR-0001-bio-pessoal.md:37-49`).

## Trabalho realizado e estado verificado

1. **Referência copiada integralmente para `public/`** a pedido do proprietário. O mapa local registra 89 arquivos, 15 páginas HTML, CSS, JavaScript, imagens e fontes (`reference/maxel/README.md:1-30`).
2. **Identidade aplicada na home:** marca SVG de Jeferson e retrato preparado para o hero; arquivos principais em `public/assets/brand/` e `public/assets/images/hero-jeferson.webp`. A página inicial e seus metadados estão em `public/index.html`.
3. **Navegação:** rótulos em português; `Sobre mim`, dropdown `Serviços`, `Cases`, `Contato`, CTA `Lançar Projeto` e ação `Testar Agentes`. A navegação desktop/móvel e destinos têm asserções no teste de smoke.
4. **Hero/home:** título rotativo `Build [Intelligence → Adaptive → Evolution → Digital] Futures`, e somente depois `Digital Now.`. Os intervalos configurados são 2 s entre cada palavra/estado até `Digital Futures`, mais 2 s antes de mudar para `Now.`, permanecendo 5 s nesse estado antes do loop. O script usa uma transição de 360 ms e respeita `prefers-reduced-motion` (`public/assets/js/script.js:31-78`).
5. **Cabeçalho sticky:** transparente no topo; depois do scroll recebe superfície escura translúcida (`rgba(12,12,12,.72)`) com blur para legibilidade (`public/assets/css/main.css:4262-4282`). A classe é alternada em scroll pelo script (`public/assets/js/script.js:12-29`).
6. **Foto do hero/parallax:** mesma imagem `hero-jeferson.webp`; tamanho CSS `70% auto` (redução de 30%), posição atual `17% 25%` e `background-attachment: fixed` no desktop. Abaixo de 992 px usa `scroll` como fallback (`public/assets/css/main.css:4493-4503`; `public/assets/css/responsive.css:1892-1896`). A posição horizontal 17% é a configuração atual, não equivale a transladar a foto literalmente 35%; compare visualmente antes de alterar.
7. **CTA e redes:** `Testar Agentes`, `Falar no WhatsApp`, Instagram, LinkedIn e Behance estão desabilitados/sem destino confirmado; a ação de demonstração própria está indicada como em preparação. É necessário receber URLs/número e definir o destino da demo antes de habilitá-los (`public/index.html:110-128`; testes abaixo).
8. **Histórico salvo:** `docs/conversations/historico-localizar-projeto-inteno-2026-12-01.md` contém 27 turnos/714 linhas, em ordem cronológica. É uma exportação das mensagens visíveis; logs/raciocínio interno e os bytes dos anexos não estão incluídos.

## Restrições importantes antes de publicar

- A licença dos textos, identidade e imagens do template Maxel **não foi verificada** (`reference/maxel/README.md`, seção “Limites e verificação”). Até confirmar permissão ou remover/substituir os itens importados, não publicar.
- Outras páginas e partes do conteúdo da home ainda têm material de template. O README declara que esta é base de trabalho, não release (`README.md:1-20`).
- Remover/revisar placeholders, claims e ativos importados: métricas, depoimentos, cases, conteúdo de blog, links sociais, contatos e formulário. Não afirmar fatos sobre Jeferson sem fonte/autorização.
- Os botões dos perfis e WhatsApp continuam sem links/número. O botão de agentes não tem URL de demonstração confirmada; a referência Leadster foi indicada como inspiração, não como destino final.
- Não presumir que `bio.jeffryamorim.pages.dev` existe: domínio/alias e deploy ainda não foram verificados.
- Não compartilhar senha, token ou códigos de acesso de Instagram. A sessão atual não tem MCP de Instagram configurado; a conversa sobre Instagram e a necessidade de conta profissional/API estão descritas no transcript.

## Git, commit e selo — bloqueio conhecido

- O último pedido “Comiita e sela” **não foi concluído**. Inspeção local retornou `git rev-parse --show-toplevel` → `fatal: not a git repository`; `Jeferson-dev/.git` estava vazio. Não inicialize um Git artificial nem declare commit.
- `GET jeffryamorim:selo:latest` respondeu `Key not found`. Nenhum selo foi gravado.
- `b3sum` e `@noble/hashes/blake3` não foram encontrados no ambiente verificado na ocasião. Não fabrique hash/URN/selo.
- O ADR atual diz que nenhum commit/push/deploy será feito antes da conexão pelo proprietário (`docs/adr/ADR-0001-bio-pessoal.md:51-57`). Retome apenas após o workspace ter um clone Git real e o contexto de assinatura/Redis/BLAKE3 poder ser verificado.

## Verificações executadas

- Última validação dos testes: `node --check public/assets/js/script.js` e `node tests/site-smoke.test.mjs` → **8/8 testes aprovados**. O teste está em `tests/site-smoke.test.mjs`; cobre identidade, páginas/recursos locais, navegação, sequência do hero, redução/parallax e sticky header.
- Auditoria estática Design Jury anterior: 25 arquivos HTML, `100/GOLD`, sem bloqueadores P0 nem warnings. Isso **não** equivale a auditoria completa WCAG/axe ou confirmação visual após cada mudança.
- Não houve deploy/push. A prévia local não pôde ser reconfirmada na última sessão; valide visualmente desktop e mobile ao retomar.

## Próximas ações recomendadas

1. Abrir `public/index.html` e a referência `reference/maxel/index.html`; comparar o hero/cabeçalho nas viewports desktop e mobile e registrar evidência visual.
2. Continuar a personalização gradual mantendo o template como referência local, sem substituir arquivos ou recomeçar a estrutura.
3. Pedir ao proprietário somente os dados necessários para habilitar CTAs (perfis, WhatsApp e destino de demonstração) e confirmar licenciamento/substituições.
4. Rever o conteúdo de todas as páginas importadas e a integração do formulário; evitar publicação até resolver os itens acima.
5. Solicitar/conectar um clone Git válido. Só então inspecionar diff completo, rodar testes novamente e discutir commit/selo com BLAKE3 comprovado.
6. Tratar a bio mobile-first como etapa posterior, separada do site principal.

## Fontes locais principais

- `README.md`
- `docs/adr/ADR-0001-bio-pessoal.md`
- `reference/maxel/README.md`
- `docs/conversations/historico-localizar-projeto-inteno-2026-12-01.md`
- `public/index.html`
- `public/assets/css/main.css`
- `public/assets/css/responsive.css`
- `public/assets/js/script.js`
- `tests/site-smoke.test.mjs`
