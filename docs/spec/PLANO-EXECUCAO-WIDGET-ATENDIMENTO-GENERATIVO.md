# Plano de Execução — Widget de Atendimento Generativo e Briefing

Checklist operacional associado: [`CHECKLIST-EXECUCAO-JEFFRYDEV.md`](CHECKLIST-EXECUCAO-JEFFRYDEV.md).

## Objetivo de negócio

Converter visitantes em leads qualificados para os serviços de Jeferson-dev, levando a uma call ou videoconferência com briefing pré-preenchido, sem confundir atendimento comercial com a demonstração técnica **Testar Agentes**.

## Limite de escopo aprovado

- **Testar Agentes** é um produto/fluxo independente de demonstração técnica. Seu modal, comparação Chatbot Estruturado vs. Agente Generativo e contrato não serão alterados nesta frente.
- **Falar com Agente** é o novo widget de atendimento e vendas. Ele terá sua própria caixa de conversas, estados e eventos, sem reutilizar a tela de escolha de **Testar Agentes**.
- `self/tgo` é o CRM futuro para clientes, leads e atendimento. Nesta fase não será convertido nem usado como backend implícito.
- `self/tgo/repos/tgo-widget-js` é a referência primária de UI/UX web: já contém Vite, React, Emotion, Header, MessageList, MessageInput, tema, posição, iframe e comunicação com o host.
- `self/tgo/repos/tgo-widget-ios/Sources/TGOWidget` é referência complementar de UX/estados nativos; não será copiado como código Swift para o frontend.
- `self/tgo/repos/tgo-widget-flutter/lib/src/ui` é referência complementar multiplataforma para `chat_screen`, `message_list` e `message_input`.
- A integração real com o CRM será uma fase posterior, mediante contrato de API verificado.

## Mapa serviço → prova → próxima ação

| Pilar | Serviços existentes | Prova no frontend | Próxima ação da agente |
|---|---|---|---|
| Web & Conversão | Sites, Landing Pages, Lojas, UI/UX, SEO/AEO/GEO | Case, entrega e objetivo do negócio | Diagnosticar canal, público e conversão |
| Sistemas & Operação | Full-stack/SaaS, ERP/CRM/NF-e, APIs/Edge, Busca inteligente | Fluxo operacional e integração | Identificar sistemas, volume e gargalo |
| IA & Growth | Agentes IA, Hiperautomação, Conteúdo Social, Tráfego/Ads | Processo, automação e aquisição | Identificar tarefa repetitiva, canal e meta |

As respostas devem apontar para os ADRs dos serviços correspondentes e nunca transformar texto de exemplo em prova comercial.

## Fases

### Fase 0 — Baseline verificável

- Inventariar `agents-demo.js`, `agents-modal.css`, `functions/api/agents/chat.ts`, `functions/api/leads.ts` e `tools/sync-layout.mjs`.
- Rodar smoke tests e auditoria Playwright nos viewports definidos.
- Registrar achados no formato `arquivo:linha | regra | evidência | correção mínima`.

### Fase 1 — Contrato e arquitetura

- Definir eventos: `widget_open`, `message_sent`, `lead_consent`, `lead_captured`, `brief_ready`, `schedule_clicked`, `whatsapp_handoff`.
- Reutilizar `POST /api/agents/chat`; confirmar schema real e persistência Supabase antes de alterar.
- Definir envelope TensorURN para eventos somente se a integração de memória for necessária: `urn:jeffrydev:lead:<id>:conversion:web:<estado>:<blake3>`.

### Fase 2 — UI do widget

- Substituir o CTA do dock por **Falar com Agente / Lane online**, mantendo somente a marca visual de site.
- Criar uma caixa de conversas própria para atendimento, inspirada nos estados de `TGOChatView`, `ChatStore` e `MessageInputView`.
- Separar `openModal(trigger)` do dock com `initialMode="generative"`; não chamar nem alterar o fluxo de **Testar Agentes**.
- Adicionar cabeçalho, indicador de status, mensagens, quick replies, consentimento e resumo do briefing.
- Manter `Testar Agentes` sem mudança funcional.
- Implementar foco, Escape, restauração, reduced-motion, safe-area e teclado virtual.

### Fase 3 — Qualificação e briefing

- Coletar nome e WhatsApp no ponto em que a conversa já demonstrou valor; não bloquear a primeira mensagem.
- Validar número, confirmar finalidade de contato e permitir correção.
- Gerar resumo com intenção, serviços, objetivo, restrições e origem da página.
- Oferecer duas saídas explícitas: **Agendar call/vídeo** e **Continuar no WhatsApp**.

### Fase 4 — Auditoria adversarial

- Testar perguntas fora do corpus, prompt injection, dados incompletos, texto longo, número inválido, fechamento sem consentimento e falha de AI binding.
- Testar drawer/widget aberto em 360/390/412/768px e regressão 1440px.
- Confirmar que nenhum evento envia PII antes do opt-in e que nenhum CTA é coberto.

### Fase 5 — Release controlado

- `npm test` e auditoria Playwright verdes.
- Revisar diff mínimo e registrar evidências.
- Atualizar ADR/status e emitir selo somente após validação real do ambiente de persistência.

## Checklist spec-driven de execução

- [x] Limite entre **Testar Agentes** e **Falar com Agente** registrado.
- [x] TGO classificado como CRM futuro, fora da implementação imediata.
- [x] Widget iOS identificado como referência de UX, não como código a ser transplantado.
- [x] Inventário amplo confirmou `tgo-widget-js` como fonte web mais próxima do widget desejado.
- [x] `tgo-web/src/components/chat` classificado como console web administrativo, não como widget embutível.
- [x] `tgo-widget-miniprogram` classificado como implementação específica de WeChat, fora do primeiro corte web.
- [ ] Inventário do contrato real do TGO concluído.
- [ ] Contrato web do widget aprovado antes da integração.
- [ ] Testes de isolamento: abrir/fechar cada fluxo sem interferência cruzada.
- [ ] Testes mobile, acessibilidade e regressão desktop executados após a UI.
- [ ] Integração CRM somente após evidência de API, autenticação e persistência.

## Ferramentas e contexto

- Context7 permanece disponível para consulta de documentação oficial quando surgir uma dúvida de API, framework ou protocolo; não foi necessário consultar nesta atualização documental.
- Cache local BLAKE3/TTL só será usado para resultados determinísticos de inventário/auditoria. Nenhuma chave ou dado de lead será criado antes do contrato aprovado.

## Inventário UI/UX verificável

| Fonte | Evidência física | Uso aprovado |
|---|---|---|
| Widget Web | `self/tgo/repos/tgo-widget-js/README.md` e `src/App.tsx` | Referência primária para caixa web responsiva, host iframe, tema, posição e unread/toast. |
| Componentes Web | `self/tgo/repos/tgo-widget-js/src/components/Header.tsx`, `MessageList.tsx`, `MessageInput.tsx` | Cabeçalho, lista, entrada, envio, upload, emoji, retry e estados de streaming. |
| Widget iOS | `self/tgo/repos/tgo-widget-ios/Sources/TGOWidget/Views/TGOChatView.swift` e `Store/ChatStore.swift` | Referência complementar de estados loading/error/online/history/streaming. |
| Widget Flutter | `self/tgo/repos/tgo-widget-flutter/lib/src/ui/chat_screen.dart`, `widgets/message_list.dart`, `widgets/message_input.dart` | Comparação multiplataforma de layout e interação. |
| Console TGO | `self/tgo/repos/tgo-web/src/components/chat/*` | Não embutir no site; usar apenas para entender conceitos de operação interna. |

## Definition of Done

- [x] ADR-0019 aprovado pelo usuário em 2026-12-11.
- [ ] Contrato do endpoint verificado.
- [ ] Widget generativo separado do Testar Agentes.
- [ ] Lead + consentimento + briefing + agendamento testados.
- [ ] Acessibilidade e mobile-first medidos.
- [ ] Copy sem placeholders e sem claims inventados.
- [ ] Smoke tests, auditoria Playwright e regressão desktop registradas.
