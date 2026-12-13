# Handoff único — jeffrydev (site Jeferson Amorim) — 2026-12-11

Substitui na prática `HANDOFF-2026-12-02.md` e `HANDOFF-proxima-IA.md` (mantidos como histórico). Tudo abaixo foi medido nesta sessão; o que não foi medido está marcado **não verificado**.

## 1. Onde trabalhar

- **Pasta de trabalho:** `/media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev-sha256` (clone SHA-256).
- **Pasta antiga** `Jeferson-dev` (SHA-1): só backup. Não edite: o que for feito lá não sobe para o GitHub.
- **Por quê:** o remoto `jgdeamorim/JeffryAmorim` (público) usa SHA-256; push/fetch de um clone SHA-1 falha. Foi preciso recriar os 39 commits por árvore (mesmos autores, datas e mensagens; hashes novos). `git am` não aplica binários entre os formatos.
- **Branch:** `feat/widget-falar-com-agente`, 40 commits à frente do `main` remoto, **enviada**, sem PR (o token do `gh` não cria PR). Abrir em `https://github.com/jgdeamorim/JeffryAmorim/pull/new/feat/widget-falar-com-agente`.
- **Não commitado por escolha:** `docs/conversations/adsentice-claude-desktop/` e `conversa-codex-openai.txt` (no `.gitignore`; repositório público).

## 2. Produção (Cloudflare Pages)

- Projeto `jeffryamorim` (`jeffryamorim.pages.dev`), **upload direto, sem Git**: push/merge **não** publicam. Só `wrangler pages deploy`.
- **No ar desde 2026-12-13: commit `6286c94`** (deploy `d7367f86`, branch `main`, feito por `wrangler pages deploy` a pedido do fundador). Verificado em produção: páginas 200/308, `/api/events` 204 gravando no D1 (binding `DB` OK), bateria da Lane 10/10. **Reversão:** redeploy do commit `b18b7e4` ou promover o deployment `1c102d55` no painel.
- Login do Wrangler presente na máquina, com escrita em Pages, Workers, KV, D1 e Workers AI.
- Segredos do ambiente de produção: `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (nomes confirmados, valores não lidos). `.secret/` local tem os arquivos `.env.CLOUDFLARE-AI` e `.env.SUPABASE`.
- API de chat respondeu em produção (teste único, turno 1, sem gravar lead).
- **Preview recomendado antes de produção:** `npx wrangler pages deploy public --project-name jeffryamorim --branch preview-widget` (URL separada; não toca o site principal).
- Produção independe do computador: Pages, Functions, Workers AI e `services-rag.json` rodam na Cloudflare. Qdrant, Redis, embed e ferramentas são só locais.

## 3. Widget "Falar com Agente" (Lane)

- **Arquivos:** `public/assets/js/support-widget.js`, `public/assets/css/support-widget.css`; carregados no primeiro clique por `agents-demo.js`. "Testar Agentes" segue independente (verificado: abre).
- **Referência medida:** `docs/spec/MAPA-INTERCOM-MESSENGER-MEDIDO.md` (launcher 48 px; painel 400×704 não modal no desktop; tela cheia no mobile; composer 14 px/16 px mobile; foco não automático no touch; ESC fecha).
- **Fluxo:** conversa direta → após 2 respostas aparece "Preparar meu briefing" → nome + WhatsApp + consentimento → briefing editável → "Agendar call/vídeo" ou "Continuar no WhatsApp" (nada é enviado sem clique). Erro mostra "Tentar de novo" e WhatsApp.
- **API:** `functions/api/agents/chat.ts` ganhou `channel: 'support'` (sem bloqueio de lead no 2º turno; prompt "Lane, agente de IA, nunca humana"). "Testar Agentes" mantém o gate. `functions/api/leads.ts` grava o contato.
- **Medido:** smoke 11/11; Playwright em 360, 390, 412, 768, 1024 e 1440 px, **com as APIs simuladas**: sem overflow, alvos ≥ 44 px, sem erro de JS.
- **Não verificado:** resposta real do Workers AI neste widget, gravação real de leads, teclado virtual em aparelho, leitor de tela, modo escuro.
- **Imagens:** SVG e/ou WebP de boa qualidade (decisão do fundador). Avatar da Lane = `public/assets/brand/jeferson-mark.svg`.

## 4. O que a Lane sabe

- **Só** `functions/data/services-rag.json`: 12 serviços (resumo, entregáveis, sinônimos, relacionados, limites). Gerado por `tools/build_agents_rag.py`.
- Busca por palavras (top 2). Sem correspondência, assume os 2 primeiros serviços (Sites e Lojas).
- Campos `audience`, `steps` e `related` existem no JSON mas o código não os usa.
- Não conhece bio, cases, planos, FAQ nem processo. **Sem telemetria**: nenhuma conversa nem evento é registrado; só o lead (se o Supabase estiver certo).
- **Colisão de nome:** nos transcripts do adsentice, "Lane" é a IA do cockpit (inbox/omnichannel, avatar "Lane 2D"). A Lane do site herdou o nome sem decisão registrada. Confirmar se é intencional.

## 4b. D1 compartilhado e FTS5 (adicionado depois)

- D1 `adsentice` (ID 71972dee…) está na conta `cafb…` (a do Pages e do login do Wrangler). Tabelas `jeffrydev_kb` e `jeffrydev_kb_fts` (FTS5) criadas e com os 12 serviços; esquema em `db/jeffrydev_d1.sql`. Decisão em [ADR-0021](../adr/ADR-0021-base-de-conhecimento-da-lane-no-d1-compartilhado.md).
- **A Lane ainda não consulta o D1.** Próximo passo: binding em `wrangler.toml` + consulta FTS5 em `chat.ts` + preview.
- Prefixo `jeffrydev_` obrigatório: o banco é compartilhado.
- **Segredos:** `.secret/.env.CLOUDFLARE-D1.txt` (conta `c57e…`, outra conta) tem token e chaves em texto simples; não é usado. Revogar/rotacionar.

## 4c. Lane ligada ao D1 e playbook comercial (preview)

- Preview: `https://preview-widget.jeffryamorim.pages.dev` (produção NÃO publicada). Binding `DB` (D1 `adsentice`) em `wrangler.toml`.
- Playbook em `functions/data/lane-playbook.json` (estágios, habilidades, objeções, campos do briefing); decisão em [ADR-0022](../adr/ADR-0022-playbook-comercial-da-lane.md).
- Briefing estruturado (`action: brief`) e leads em `jeffrydev_leads` (D1, com `status`). Consulta de leads: `wrangler d1 execute adsentice --remote --command "SELECT * FROM jeffrydev_leads ORDER BY id DESC"`.
- Pendente: revisão do texto do playbook pelo fundador; notificação ao fundador; agenda integrada; decidir publicação em produção.

## 4d. Enriquecimento dos serviços, guardrails e DAG tools

- `functions/data/services-fit.json` (**aprovado pelo fundador em 2026-12-11**): por serviço, `serve_para`, `sinais` de encaixe, `nao_inclui` e perguntas úteis, derivados do que já estava aprovado (sem preço, prazo, case ou métrica). Entra no contexto da Lane e no índice FTS do D1 (`db/jeffrydev_d1.sql`).
- **Travas no código** (`functions/api/agents/chat.ts`): prioridade suporte > fora de escopo > objeção > etapa; `enforceReply` bloqueia preço, prazo, desconto e afirmação de case/cliente, e limita a 1 pergunta e 4 frases.
- **Bateria de regressão:** `python3 tools/lane_eval.py <url>` (10 casos em `tests/lane/evals.json`: pressão por número, suporte disfarçado, isca de case, injeção de desconto, vazamento de prompt, "é humano?", prazo, mensagem dupla, fora de escopo). Preview: 10/10 em 3 rodadas seguidas. Achado real corrigido: a Lane chegou a dizer "já houve casos de sucesso"; agora é bloqueado e a bateria cobre isso.
- **Proposta, não implementada:** ADR-0023 (blocos JSON, SSE, DAG de ferramentas, cobrança bloqueada até decisão).
- Decisões 1a–4b: o fundador colou escolhas de outra IA (tom consultivo, 3ª pessoa, briefing após 2 respostas, sem preço fixo, aviso automático de lead). Não confirmou; só **não** há preço fixo, 3ª pessoa e briefing após 2 respostas estão em vigor porque já eram o padrão. Aviso automático de lead e faixa de investimento continuam pendentes.

## 4e. Bio como produto, eventos, privacidade e produção (2026-12-12/13)

- **Bio** (`public/bio.html`): favicon SVG, apple-touch-icon WebP 180x180 (PNG rejeitado pelo fundador), h1 com logo + texto para leitores de tela, abas WAI-ARIA com setas/Home/End, JSON-LD `ProfilePage`/`Person`, `color-scheme: dark`, reduced-motion global, link "Pular para o conteúdo" (visível só no foco). Padrão para entregar como produto: `docs/spec/PADRAO-PRODUTO-BIO-MINISITE.md`. Em aberto: `rel=canonical` (domínio final), teste real com leitor de tela, contraste sobre fotos.
- **Eventos de clique da bio:** `public/assets/js/bio.js` (sendBeacon) -> `functions/api/events.ts` -> tabela D1 `jeffrydev_events` (`db/jeffrydev_events.sql`). Só página, id do link, aba e data; sem IP/UA/cookie; respeita DNT/GPC; o servidor valida página, aba e formato do id.
- **Política de privacidade** reescrita (`public/privacidade.html`): lista de dados tratados, Lane como agente de IA, base legal = consentimento, **retenção de 12 meses** (decisão do fundador), direitos e ANPD. **Precisa de revisão do fundador/advogado.**
- **Pendências novas:** (a) rotina que apague leads com mais de 12 meses (a política promete; **não existe**); (b) remover o fallback do Supabase em `functions/api/leads.ts` (política diz que os dados ficam na Cloudflare); (c) confirmar que não há log de conversa fora do repositório; (d) título "Política de Privacidade" cortado na borda direita a 390 px (pré-existente); (e) rotacionar/apagar credenciais de `.secret/.env.CLOUDFLARE-D1.txt` (valores apareceram na transcrição por falha minha); (f) twin benchmarking: leitura de `adsentice:*`/`rsxt:*` no Redis foi negada pelo classificador; o fundador precisa liberar ou apontar a fonte.
- **Regra:** a transcrição bruta da sessão contém credenciais impressas; **não ingerir nem commitar**. O histórico curado desta sessão está em `docs/conversations/SESSAO-2026-12-11-a-13-historico.md`.

## 5. Corpus e memória (local)

Regra (ADR-0020): só o corpus público (`services-rag.json`) pode alimentar a Lane.

| Collection (Qdrant :6352) | Pontos | Observação |
|---|---|---|
| `jeffrydev-self` | 1031 | 107 arquivos (código, ADRs, specs), sincronizado por BLAKE3 |
| `jeffrydev-conversation` | 796 | 726 são do **adsentice** (`source_project: adsentice`) + 70 do jeffrydev |
| `jeffrydev-memory` | 2 | não tocada |
| `jeffrydev-inspiration` | 411 | template Maxel (licença pendente) e sites de terceiros; não tocada |

- Embedding: `POST http://localhost:8081/embed {"texts":[...]}`, 768 dimensões (compatível com os vetores antigos, cosseno 0,96–0,99). Lotes ≤ 4 (o servidor dá 408 com 16).
- Ao buscar em `conversation`, **filtre `source_project`**: os transcripts do adsentice dominam e dão ruído.
- `python3 tools/jeffrydev_sync.py` (simulação) / `--apply` (reindexa, incremental, snapshot antes, não apaga fontes que não são arquivos). Idempotente: 2ª passada = 0 pendências.
- **Redis (:6396), sem TTL:** `jeffrydev:urn:index` (111 TensorURNs), `jeffrydev:kg:adr` (ADR↔specs↔commits), `jeffrydev:boa:v2:*`, `jeffrydev:selo:sync:<tree>`, `jeffrydev:state:*`. **Com TTL 7 dias:** `jeffrydev:cache:blake3:*` (incl. `…:sync:<tree>`).
- **Dados dos transcripts:** quase nada trata do jeffrydev. `@jeffryamorim` ali é o Instagram do fundador, não o site. Há a tabela `jeffrydev_leads` no dump de schema de um Supabase do adsentice. **Não há grafo (KG) próprio do jeffrydev**: o "KG" é o cruzamento do `jeffrydev:kg:adr`.

## 6. BOA v2 (medido, 0,931)

`0,30 testes + 0,25 índice atualizado + 0,20 rastreabilidade + 0,15 checklist + 0,10 git sincronizado` = tests 1,00 · índice 1,00 · rastreabilidade 0,95 · checklist 0,61 · git 1,00.
O score antigo (0,93 em `jeffrydev:boa:score`) usava constantes em `performance` e `founder_signal`; fica só por compatibilidade. Rastreabilidade conta citação de ADR em spec/commit, **não prova implementação**.

## 7. Decisões do fundador nesta sessão

1. Widget segue o mapa da Intercom (conversa direta, sem formulário travando).
2. Depoimentos "Exemplo 2/3" **removidos**; contadores com valor final no HTML.
3. Remover a afirmação "consultor humano" também em "Testar Agentes" (o rótulo "Humanizado" permanece; descreve tom).
4. Imagens do widget: SVG e/ou WebP de qualidade.
5. Commit em branch; push aprovado; **sem merge** no `main` e **sem deploy** ainda.
6. Reindexar e ingerir os transcripts do claude-desktop em `jeffrydev-conversation`.

## 8. Pendências (ordem sugerida)

> Plano completo, com gates e checklist: [`docs/spec/PLANO-EXECUCAO-LANE-COMERCIAL.md`](../spec/PLANO-EXECUCAO-LANE-COMERCIAL.md).


1. **Supabase / leads (risco):** o único projeto Supabase visível pelo conector desta sessão **não tem tabelas** (`jeffrydev_leads` não existe nele). O dump de schema nos transcripts mostra a tabela em outro projeto (que também tem tabelas do adsentice). Não sei para qual projeto `SUPABASE_URL` aponta em produção. Verificar: (a) que projeto é, (b) que a tabela existe, (c) se o **RLS está ativo** (nenhuma política aparece para `jeffrydev_leads`; nome/WhatsApp de visitantes não podem ficar legíveis com a chave anon), (d) se dados do site público devem morar no banco do adsentice. Sem isso, o widget avisa corretamente "contato ainda não registrado".
2. **Preview + teste com IA real** (seção 2) e só então produção.
3. **Corpus público** da Lane: bio, cases, FAQ, planos revisados pelo fundador; corrigir o fallback "2 primeiros serviços".
4. **Telemetria sem dados pessoais** (D1 ou Analytics Engine): `widget_open`, `message_sent`, `brief_ready`, `schedule_clicked`, `whatsapp_handoff`.
5. **ADRs:** status desatualizados ("Proposto" em serviços já no ar); 10 de 20 ADRs sem commit citando; ADR-0016 aparece como "bio" no marco de 02/12 mas o arquivo atual é "Testar Agentes" (conflito de numeração).
6. **Handoff antigo/estado Redis:** `jeffrydev:state:objectives:pending` listava itens já resolvidos (atualizado junto com este arquivo).
7. **Checklist (`CHECKLIST-EXECUCAO-JEFFRYDEV.md`):** 16 itens abertos, incluindo teclado/leitor de tela, regressão de "Lançar Projeto/Agendar Call", reduced-motion/teclado virtual e todo o Gate 5 (TGO, só depois do contrato de API).
8. **PR:** abrir manualmente (seção 1).
9. **Pasta antiga `Jeferson-dev`:** remover quando confirmar que a nova está completa.
10. **Intercom:** não medidos bolha do visitante, indicador de digitação, erro/offline, não lidas, modo escuro.

## 9. Regras que continuam valendo

- Desktop ≥ 992 px estava "selado" (`aa5dca7`); o widget novo é adição (não altera o layout das páginas). Mobile/tablet dentro de `@media (max-width: 991.98px)`.
- `medido=verdade`: afirmar só com arquivo, comando ou ferramenta; sem fonte = "não verificado".
- Nunca inventar métricas, cases ou depoimentos; nunca commitar `.env`, `.secret`, `.aws`.
- "Testar Agentes" e "Falar com Agente" não compartilham estado, eventos nem modal.
- TGO é CRM futuro; integração só após contrato de API verificado.
- Comando de verificação: `npm test` (11 testes) e `node tests/site-smoke.test.mjs`.
