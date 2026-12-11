# ADR-0023 — Lane: DAG de ferramentas, eventos SSE e interface rica (PROPOSTA)

- Status: Proposto (nada implementado; só pesquisa e desenho)
- Data: 2026-12-11
- Relacionados: [ADR-0022](ADR-0022-playbook-comercial-da-lane.md), [ADR-0021](ADR-0021-base-de-conhecimento-da-lane-no-d1-compartilhado.md)

## Ideia do fundador

Como nos chats soberanos (ex.: Antigravity Desktop), a IA monta respostas ricas (template HTML, fórmulas KaTeX, vídeo, imagem, voz) sobre SSE, e a Lane poderia **mutar a tela por eventos** para apresentar, construir ou vender serviços, cobrar e dar suporte.

## O que foi confirmado (Context7, docs oficiais)

| Fato | Fonte |
|---|---|
| `env.AI.run(modelo, { stream: true })` devolve `ReadableStream` SSE; responder com `content-type: text/event-stream` | Cloudflare Workers AI |
| Chamada de função: `runWithTools` (`@cloudflare/ai-utils`) com `tools`, `maxRecursiveToolRuns`, `streamFinalResponse`, `strictValidation`, `trimFunction`/`autoTrimTools`; os exemplos usam `@hf/nousresearch/hermes-2-pro-mistral-7b` | Cloudflare Workers AI |
| KaTeX: `trust` é `false` por padrão (bloqueia `\includegraphics`, `\href`…); `maxExpand` padrão 1000; `maxSize` padrão infinito | KaTeX |

**Não verificado:** se o modelo atual da Lane (`llama-3.3-70b-instruct-fp8-fast`) suporta tool calling com a mesma qualidade; latência real de stream em Pages Functions; custo por conversa.

## Decisão proposta

1. **Nunca renderizar HTML gerado pelo modelo.** O modelo emite **blocos JSON tipados**; o navegador renderiza só componentes **em lista permitida**. Isso elimina XSS por prompt injection.
2. **Eventos SSE** (um stream por resposta): `text.delta`, `ui.block` (card de serviço, imagem, vídeo, comparação, agenda, briefing), `state.patch` (campos do briefing), `tool.call`, `tool.result`, `error`, `done`. O cliente aplica um reducer: a tela é função do estado.
3. **DAG de ferramentas** com contrato: cada ferramenta declara entrada, saída, pré-condições e efeito colateral. O código (não o modelo) decide a ordem permitida.

| Ferramenta | Efeito | Gate |
|---|---|---|
| `buscar_conhecimento` | consulta D1/FTS5 | livre |
| `mostrar_servico` | bloco com serviço, entregáveis, limites | livre |
| `mostrar_midia` | imagem SVG/WebP ou vídeo de **lista aprovada** (R2) | só IDs aprovados |
| `atualizar_briefing` | `state.patch` | livre |
| `ofertar_agendamento` | bloco com botão (WhatsApp hoje; agenda depois) | briefing mínimo |
| `registrar_lead` | grava `jeffrydev_leads` | consentimento + clique do visitante |
| `abrir_suporte` | encaminha ao WhatsApp com resumo | livre |
| `cobrar` | link de pagamento | **bloqueado** até decisão de provedor, valores e termos aprovados por Jeferson |

4. **Regras que o código impõe** (o prompt só orienta): uma pergunta por vez, sem preço/prazo/case inventado (`enforceReply` já existe em `chat.ts`), mídia só de lista aprovada, ferramenta com efeito exige gate.
5. **KaTeX** só se houver caso real (cálculo de economia, ROI). Se usar: `trust:false`, `maxExpand` baixo, `maxSize` limitado e `throwOnError:false`. **Não é prioridade** para vendas de serviço.
6. **Voz e vídeo:** só depois de mídia aprovada e custo medido. Voz exige decisão de provedor e consentimento.

## Riscos

- Cobrança toca dinheiro e dados de pagamento: exige provedor, termos e revisão do fundador. Não implementar antes.
- Streaming dificulta a validação de saída (o `enforceReply` roda sobre o texto completo). Alternativa: validar por frase antes de emitir ou manter resposta única com blocos.
- Mais capacidade = mais superfície de injeção; a lista permitida de componentes e ferramentas é obrigatória.
- Custo e latência de tool calling com modelo grande: medir antes.

## Fases sugeridas

1. Respostas em **blocos JSON** (sem SSE): card de serviço e botão de agendar.
2. **Estado estruturado do briefing no servidor** (hoje o briefing é extraído ao final): `state.patch` por turno.
3. **SSE** de texto.
4. Ferramentas com gate (`registrar_lead`, `ofertar_agendamento`).
5. Mídia aprovada.
6. Cobrança (só com decisão do fundador).

## Pendências para decisão

- Provedor e regras de cobrança (Pix, cartão, link) e quem aprova valores.
- Agenda real (Cal.com ou outra) no lugar do WhatsApp.
- Quais vídeos, imagens e vozes existem e foram aprovados.
