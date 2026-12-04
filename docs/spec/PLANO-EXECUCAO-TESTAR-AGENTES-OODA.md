# Plano de Execução — "Testar Agentes" (2 Agentes OODA na Cloudflare + Split-to-Rail UI)

- **ADR de referência:** [ADR-0016](../adr/ADR-0016-testar-agentes-ooda-cloudflare-rag.md)
- **Data:** 2026-12-04
- **Alvo:** `public/` (Cloudflare Pages + Pages Functions / Worker AI)

---

## Fase 1 — Base RAG & Gerador de Conhecimento
- [ ] Criar script `tools/build_agents_rag.py` que lê `ADR-0004`..`ADR-0015` (ou `tools/build_services.py`) e gera `functions/data/services-rag.json` (ou `workers/agents/src/rag-data.json`) com os 12 serviços, entregáveis, público-alvo, etapas e URLs canônicas.
- [ ] Validar que zero preços/prazos fictícios entram no índice RAG.

## Fase 2 — Backend Edge (Cloudflare Worker / Pages Functions)
- [ ] Configurar binding `[ai]` (`AI`) no `wrangler.toml` para Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast` e `@cf/meta/llama-3.1-8b-instruct-fast`).
- [ ] Implementar endpoint `POST /api/agents/chat` com:
  - **Observe:** validação de payload, tamanho máximo de mensagem e contador de turno (`max 6`).
  - **Orient:** detector anti-jailbreak / prompt injection + busca léxica/scoring no `services-rag.json`.
  - **Decide:** roteamento entre `mode: "chatbot"` (estruturado) e `mode: "generative"` (humanizado para Vendas, Comercial e Suporte), checagem de `lead: { name, whatsapp }` e gatilho de `checkmate`.
  - **Act:** resposta em JSON `{ reply, quickReplies, turn, maxTurns, intent, leadCaptured, checkmate, briefing }`.
- [ ] Implementar persistência de lead (`POST /api/agents/lead` ou dentro do checkmate) para Supabase (`public.leads`) e fallback seguro caso credencial não esteja configurada.

## Fase 3 — Frontend Split-to-Rail (`Testar Agentes`)
- [ ] Criar `public/assets/css/agents-modal.css` com tema `#0C0C0C` + `#00FFC2`, chooser 50/50, badge `"ou"`, acordeão Split-to-Rail (~92% / ~64px), bolhas de chat, badge de turnos `N/6` e card de **Checkmate**.
- [ ] Criar `public/assets/js/agents-demo.js` com:
  - Abertura/fechamento acessível (`aria-modal`, `Escape`, foco).
  - Aba 1 (**Chatbot Estruturado**) com botões rápidos, validação de Nome/WhatsApp e contagem de turnos.
  - Aba 2 (**Agente Generativo Humanizado**) conectado ao `/api/agents/chat` + gate de Nome/WhatsApp até o Turno 2.
  - Tela de **Checkmate Final** com resumo automático do briefing + CTA WhatsApp (`5527999652302`) pré-preenchido + botão para testar o outro agente.
- [ ] Habilitar o botão **Testar Agentes** (desktop e mobile) em `public/index.html`, incluir os assets do modal e rodar `npm run sync:layout` para manifestar nas 26 páginas.

## Fase 4 — Testes, Segurança & Deploy
- [ ] Adicionar testes automatizados (anti-jailbreak, limite de 6 turnos, geração de checkmate com Nome+WhatsApp e smoke test de UI em `tests/site-smoke.test.mjs`).
- [ ] Rodar `npm test`, `npm run web:build`, `npm run seal`, `npm run ingest` e `npm run ooda:score` (`BOA >= 0.80`).
- [ ] Publicar via `wrangler pages deploy public --project-name=jeffryamorim --branch=main` e testar ao vivo os 2 agentes em `https://jeffryamorim.pages.dev`.
