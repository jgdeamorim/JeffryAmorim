# Checklist de execução — Widget de atendimento `jeffrydev`

**Objetivo:** implementar o widget web de atendimento sem alterar o fluxo independente de **Testar Agentes**, mantendo evidência medida em cada gate.

## Gate 0 — Contexto e fontes

- [x] Projeto ativo identificado como `jeffrydev`.
- [x] Redis `jeffrydev:*` acessível.
- [x] Padrão de cache BLAKE3 registrado em `.agent/rules/jeffrydev-cache-blake3.md`.
- [x] `tgo-widget-js` identificado como referência web primária.
- [x] iOS e Flutter identificados como referências complementares.
- [~] Qdrant responde `online`, mas a busca em `jeffrydev-memory` retornou `embed offline`; não bloqueará a UI determinística.

## Gate 1 — Isolamento funcional

- [x] `Testar Agentes` continua abrindo sua demonstração original.
- [x] `Falar com Agente` abre somente o novo widget comercial.
- [x] Nenhum estado, evento ou modal é compartilhado acidentalmente.
- [ ] `Lançar Projeto` e `Agendar Call` permanecem independentes.

## Gate 2 — UI/UX do widget web

- [x] Aplicar o mapa de referência Intercom em `REFERENCIA-INTERCOM-MESSENGER-GENERATIVO.md`.
- [x] Remover o scaffold estático e implementar conversa generativa real (sem mensagem de integração exposta ao visitante).
- [ ] Dock com ícone de site e texto `Falar com Agente` / `Lane online`.
- [x] Caixa de conversa com cabeçalho, status, fechar e foco acessível.
- [x] Estados: fechado, aberto, carregando, conversa, erro, retry e sucesso.
- [x] Lista de mensagens e campo de entrada responsivos.
- [ ] `prefers-reduced-motion`, safe-area e teclado virtual tratados.

## Gate 3 — Mobile-first

- [x] 360×800.
- [x] 390×844.
- [x] 412×915.
- [x] 768×1024.
- [x] Regressão em 1440×900.
- [x] Overflow horizontal igual a zero.
- [x] Alvos interativos mínimos de 44×44 px.

## Gate 4 — Lead e briefing

- [x] Nome solicitado no momento correto da conversa.
- [x] WhatsApp validado.
- [x] Consentimento explícito antes de persistir PII.
- [x] Briefing com intenção, serviço, objetivo e origem.
- [x] CTA para call/vídeo.
- [x] CTA para WhatsApp.
- [ ] Nenhuma métrica, case ou depoimento inventado.

## Gate 5 — Integração futura TGO

- [ ] Contrato de API do TGO inventariado.
- [ ] Autenticação e persistência verificadas.
- [ ] Mapeamento lead → CRM aprovado.
- [ ] TensorURN `urn:jeffrydev:*` definido para eventos persistidos.
- [ ] Integração implementada somente após aprovação do contrato.

## Gate 6 — Verificação final

- [ ] `npm test` verde.
- [ ] Auditoria Playwright verde.
- [ ] Auditoria de teclado/foco concluída.
- [ ] Console sem erros relevantes.
- [ ] Diff revisado.
- [ ] Relatório GO/NO-GO atualizado.

## Regra de eficiência

1. Consultar cache Redis antes de repetir inventário ou auditoria.
2. Usar BLAKE3 do input canônico para cache determinístico.
3. Não consultar Qdrant quando a evidência já estiver no filesystem.
4. Não chamar Context7 sem uma dúvida concreta de API/framework.
5. Não integrar CRM antes de contrato verificável.

## Evidência do widget (2026-12-11)

Smoke 11/11 e Playwright em 360, 390, 412, 768, 1024 e 1440 px com `/api/agents/chat` e `/api/leads` simulados. Não verificado: Workers AI e Supabase reais, teclado virtual em aparelho, leitor de tela.
