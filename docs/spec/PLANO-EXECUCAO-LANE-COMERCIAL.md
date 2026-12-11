# Plano de execução — Lane comercial (atendimento, vendas, briefing e agendamento)

- Data: 2026-12-11
- Base normativa: [ADR-0020](../adr/ADR-0020-separacao-de-corpus-e-sincronizacao.md), [ADR-0021](../adr/ADR-0021-base-de-conhecimento-da-lane-no-d1-compartilhado.md), [ADR-0022](../adr/ADR-0022-playbook-comercial-da-lane.md), [ADR-0023](../adr/ADR-0023-lane-dag-tools-e-interface-rica.md)
- Estado de partida: widget, D1, playbook e guardrails prontos **no preview** (`https://preview-widget.jeffryamorim.pages.dev`); **produção não publicada** (no ar: `b18b7e4`, 2026-12-04).
- Legenda: `[x]` feito e medido · `[ ]` aberto · **[F]** depende de decisão do fundador · evidência = comando ou arquivo.

## Regras
- Nada de preço, prazo, case, depoimento ou métrica inventados.
- Deploy em produção e merge só com confirmação explícita do fundador.
- Tabelas do D1 compartilhado só com prefixo `jeffrydev_`.
- Imagens do widget: SVG e/ou WebP.
- "Testar Agentes" permanece independente.

## Gate 1 — Conteúdo aprovado (fonte da verdade)
- [x] 12 serviços em `functions/data/services-rag.json`.
- [x] Rascunho `functions/data/services-fit.json` (serve_para, sinais, não inclui, perguntas).
- [ ] **[F]** Revisar e aprovar `services-fit.json` (mudar `status` para `aprovado` e preencher `aprovado_em`).
- [ ] **[F]** Bio curta aprovada.
- [ ] **[F]** Cases/depoimentos reais (ou decisão de não ter). Sem isso a Lane diz "ainda não tenho cases aprovados".
- [ ] **[F]** FAQ aprovada (prazos, pagamento, processo só se o fundador fornecer).
- [ ] Carregar bio, cases e FAQ no D1 (`kind` bio, case, faq) e no `db/jeffrydev_d1.sql`.
- Pronto quando: todo fato que a Lane pode citar tem registro aprovado e versionado.

## Gate 2 — Playbook e guardrails
- [x] Identidade, estágios, habilidades e objeções (`functions/data/lane-playbook.json`).
- [x] Prioridade fixa: suporte > fora de escopo > objeção > etapa.
- [x] `enforceReply`: bloqueia preço, prazo, desconto e afirmação de case; 1 pergunta, 4 frases.
- [x] Bateria de regressão `tests/lane/evals.json` (10 casos): `python3 tools/lane_eval.py <url>` → 10/10 em 3 rodadas no preview.
- [ ] **[F]** Revisar tom, etapas e perguntas do playbook.
- [ ] **[F]** Decidir: faixa de investimento (perguntar ou não), 3ª pessoa, briefing após 2 respostas.
- [ ] Ampliar bateria para 20–25 casos (visitante que muda de rumo, mensagem truncada, escopo híbrido, pedido de humano).
- [ ] Rodar a bateria a cada mudança de playbook ou prompt (critério: 100%).
- Pronto quando: fundador aprovou o texto e a bateria passa 3 vezes seguidas.

## Gate 3 — D1, briefing e leads
- [x] Tabelas `jeffrydev_kb`, `jeffrydev_kb_fts` (FTS5) e `jeffrydev_leads` no D1 `adsentice`.
- [x] Binding `DB` em `wrangler.toml`; busca FTS5 com fallback lexical.
- [x] Briefing estruturado (`action: brief`) com 8 campos; revisão pelo visitante.
- [x] Lead gravado em `jeffrydev_leads` (testado no preview; linha de teste removida).
- [ ] Verificar o binding `DB` no projeto Pages **em produção** (painel ou `wrangler pages project`).
- [ ] **[F]** Quem acessa o D1 compartilhado (dados pessoais: nome, WhatsApp). Política de retenção e de exclusão a pedido.
- [ ] **[F]** Manter o Supabase como destino de reserva ou removê-lo.
- [ ] Texto de consentimento revisado (LGPD).
- Pronto quando: lead de teste em produção aparece no D1 e o fundador definiu acesso e retenção.

## Gate 4 — Aviso ao fundador e agendamento
- [ ] **[F]** Escolher o aviso de lead novo: (A) só consultar o D1, (B) WhatsApp, (C) e-mail.
- [ ] Implementar o aviso escolhido (só após decisão; sem token no código).
- [ ] **[F]** Agenda: manter WhatsApp ou integrar uma agenda (ex.: Cal.com).
- [ ] Marcar `status` do lead (novo → contatado → agendado → fechado/perdido): rotina ou painel simples.
- Pronto quando: lead novo chega ao fundador em até o tempo definido por ele.

## Gate 5 — Qualidade e segurança antes de produção
- [x] Smoke `node tests/site-smoke.test.mjs` → 11/11.
- [x] Playwright em 6 larguras (APIs simuladas), sem overflow nem erro de JS.
- [ ] Rodar o widget no preview com a IA real em celular (teclado virtual).
- [ ] Auditoria de teclado e leitor de tela.
- [ ] Modo escuro e estados da Intercom ainda não medidos (bolha do visitante, digitação, offline, não lidas).
- [ ] **[F]** Rotacionar ou apagar as credenciais de `.secret/.env.CLOUDFLARE-D1.txt`.
- [ ] Revisar o diff completo da branch.
- Pronto quando: itens acima verdes ou aceitos pelo fundador por escrito.

## Gate 6 — Publicação
- [ ] **[F]** Abrir o PR manualmente: `https://github.com/jgdeamorim/JeffryAmorim/pull/new/feat/widget-falar-com-agente`.
- [ ] **[F]** Autorizar o deploy em produção (`wrangler pages deploy public --project-name jeffryamorim`, branch de produção).
- [ ] Teste pós-deploy: conversa, briefing e lead em `https://jeffryamorim.pages.dev`.
- [ ] Plano de reversão: redeploy do commit `b18b7e4`.
- Pronto quando: produção testada e o fundador confirmou.

## Gate 7 — DAG tools e interface rica (ADR-0023, em fases)
- [ ] Fase 1: blocos JSON (card de serviço, botão de agendar) com templates revisados pelo fundador, texto sempre via `textContent`.
- [ ] Fase 2: estado do briefing no servidor, por turno (`state.patch`).
- [ ] Fase 3: SSE de texto (validar saída por frase).
- [ ] Fase 4: ferramentas com gate (`registrar_lead`, `ofertar_agendamento`).
- [ ] Fase 5: mídia aprovada (SVG/WebP; vídeo e voz só com custo medido e consentimento).
- [ ] Fase 6: cobrança. **[F]** Bloqueada até o fundador decidir provedor, valores e termos.
- [ ] Medir antes: tool calling do modelo atual, latência do SSE e custo por conversa.
- Pronto quando: cada fase tem teste na bateria e aprovação do fundador.

## Gate 8 — Observabilidade e organização
- [ ] Telemetria sem dados pessoais (`widget_open`, `message_sent`, `brief_ready`, `schedule_clicked`, `whatsapp_handoff`).
- [ ] Revisar status dos ADRs e o conflito de numeração do ADR-0016.
- [ ] **[F]** Confirmar o nome "Lane" no site (é a IA do cockpit do adsentice).
- [ ] Gate 5 do checklist geral (CRM TGO): só após contrato de API verificado.
- [ ] Remover a pasta antiga `Jeferson-dev` (SHA-1) após confirmar a nova.
- [ ] Atualizar `CHECKLIST-EXECUCAO-JEFFRYDEV.md` e o handoff ao fechar cada gate; rodar `python3 tools/jeffrydev_sync.py --apply`.

## Ordem sugerida
1. Gate 1 e Gate 2 (decisões do fundador) e Gate 5 (credenciais).
2. Gate 3 (verificar produção) e Gate 4 (aviso).
3. Gate 6 (PR e deploy).
4. Gate 7 em fases e Gate 8.
