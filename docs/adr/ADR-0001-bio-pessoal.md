# ADR-0001 — Site pessoal `jeffryamorim`

- **Status:** proposta inicial
- **Data:** 2026-12-01
- **Tenant/projeto:** `jeffryamorim`
- **Destino de deploy pretendido:** Cloudflare Pages project `jeffryamorim`; branch de preview `bio` para `bio.jeffryamorim.pages.dev`, após a conexão Git ser concluída pelo usuário.

## Contexto e objetivo

Criar o site principal público de Jeferson Amorim em `jeffryamorim.pages.dev`, apresentando seu trabalho como desenvolvedor e web designer. A home deve ser um portfólio/apresentação profissional responsivo, inspirado na hierarquia visual e nas seções da referência local, mas com identidade, textos e ativos próprios. A página de bio/link hub é uma etapa posterior e separada, destinada ao alias `bio.jeffryamorim.pages.dev` após validar a configuração do Cloudflare Pages.

A identidade mantém o wordmark “Jeferson” cruzando o círculo verde/mint e “Amorim” abaixo; o SVG é um contorno vetorial da arte enviada pelo proprietário. O website usa o retrato original gerado para o proprietário, não a fotografia do modelo da referência.

Fontes inspecionadas nesta sessão:

- Referência visual fornecida: `reference/maxel/assets/images/Maxel-Logo.png`.
- Referência de hero fornecida pelo usuário: captura mobile e retrato escuro do homem de jaqueta; identidade facial de `docs/social/jeferson/Ficha-sheets-Jeferson-full.png`. O arquivo em `public/assets/images/hero-jeferson.png` é uma nova imagem gerada para o proprietário, não o retrato original.
- Cor de destaque da referência: `reference/maxel/assets/css/main.css:165` (`#00FFC2`).
- Escopo de serviços citado pelo usuário no histórico compartilhado “Criar banner de serviços”: sites, landing pages, lojas virtuais, automação, “CRE”, ERP/logística/NF-e, contabilidade para MEI/pequenos negócios e sistemas full-stack. A sigla “CRE” na transcrição original permanece **não verificada** e não é publicada nem expandida sem confirmação.
- Repositório público informado pelo usuário: `https://github.com/jgdeamorim/JeffryAmorim`; estado observado: vazio. O usuário informou que fará a conexão Git com Pages.

## Decisão atualizada após aprovação do proprietário

1. O destino estático planejado do Pages é `public/`. O diretório contém agora os arquivos originais do template (HTML, CSS, JavaScript, fontes e imagens); avaliar e reduzir dependências antes da publicação.
2. Por solicitação explícita do proprietário, a cópia integral do template está em `public/` como base local de edição. A página inicial mantém a composição visual da referência e já usa o wordmark SVG de Jeferson e o retrato WebP próprio. O conteúdo das demais páginas e parte do texto/ativos da home ainda é material importado, pendente de personalização e revisão.
3. A cópia continua fora de publicação: `reference/maxel/README.md` registra que a licença de reutilização de textos, identidade e imagens não foi verificada. Antes do deploy, confirmar a licença ou substituir/remover os materiais não autorizados e revisar links, formulários, métricas, depoimentos e cases importados.
4. O SVG de marca mantém “Jeferson” branco fora do círculo mint e preto na interseção; “Amorim” é branco e o fundo transparente. O retrato usado no hero tem alternativa WebP com PNG como fallback.
4. O endereço principal de produção é `jeffryamorim.pages.dev`. A bio é posterior e só será considerada ativa depois de configurar o alias `bio.jeffryamorim.pages.dev` e verificar um deploy real.
5. Não publicar telefone, e-mail, endereço, depoimentos, métricas ou cases de clientes sem fonte verificada e autorização explícita. O repositório público fornecido é o único link externo nesta versão; disponibilidade não é prometida.

## Limites do corpus

- **Corpus B (`jeffryamorim`):** somente conteúdo profissional público expressamente fornecido/confirmado pelo usuário.
- **Corpus C:** `reference/maxel/` é a fonte local de referência; uma cópia de trabalho foi autorizada em `public/`, mas permanece sem autorização de publicação verificada.
- A cópia do template inclui dados/exemplos de terceiros e formulário sem integração verificada. Esses elementos não podem ser tratados como fatos sobre Jeferson nem publicados até revisão; a licença de reutilização permanece não verificada (`reference/maxel/README.md`).

## Identidade e contratos

- URN lógica do artefato: `urn:jeffryamorim:website:home:publico:visual:active:<blake3>`.
- Para artefatos que venham a ser persistidos/indexados, a segregação usará `tenant_project=jeffryamorim` e o primeiro eixo `jeffryamorim`. Nenhum Redis, Qdrant, D1 ou cache será introduzido para esta página estática sem necessidade comprovada.
- Sem rotas de API nesta fase; portanto, Hono/OpenAPI/Scalar, D1/FTS5, EVE Agents e contratos de request/response não se aplicam ao escopo atual.

## Skills NEXUS selecionadas

- `nexus-medido-verdade`: evidência de arquivos e validação antes de declarar pronto.
- `nexus-spec-driven-init`: especificação anterior ao código.
- `nexus-cross-project-chassis`: isolamento e identificação do tenant.
- `nexus-tensor-urn-cache`: regra de primeiro eixo para eventual persistência, explicitamente sem cache na versão estática.
- `cloudflare`: Pages como destino; usar documentação atual quando forem definidos build e branch settings.

## Verificação e promoção

- Validar HTML semântico, metadados, responsividade, acessibilidade básica, links e assets locais; não deixar CTAs falsos ou links de placeholder.
- Bench-Gate de quatro camadas é inaplicável a um site estático sem API, dados ou cache; a promoção dependerá de verificações estáticas e preview visual.
- Nenhum deploy, commit, push ou conexão Git será feito por este ADR. O usuário fará a conexão do repositório no Cloudflare Pages.

## Consequências / itens pendentes

- Solicitar URLs de redes sociais/portfólio e canal de contato antes de adicionar novas ações externas à home ou à bio.
- Confirmar se “CRE” quer dizer CRM e quais serviços devem aparecer em destaque.
- Confirmar renderização em preview e configuração de output directory `public/` depois que Git estiver conectado.
