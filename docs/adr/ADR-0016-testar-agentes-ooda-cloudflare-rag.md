# ADR-0016 — Vitrine Interativa "Testar Agentes": 2 Agentes OODA na Cloudflare com RAG, Anti-Jailbreak e Checkmate de Briefing

- **Status:** Aprovado
- **Data:** 2026-12-04
- **Tenant/projeto:** `jeffrydev` (`https://jeffryamorim.pages.dev`)
- **Inspiração UX (`jeffrydev-inspiration`):**
  - `urn:jeffrydev:inspiration:leadster_demo_shell_and_2tabs:ui_ux:externo:active:e6ae7c77ba3ab513`
  - `urn:jeffrydev:inspiration:leadster_demo_tab1_chatbot_tab2_generative_agent:ui_ux:externo:active:5234e838d029504c`
- **Relacionados:** [ADR-0010](ADR-0010-servico-agentes-ia.md), [ADR-0004](ADR-0004-servico-sites-landing-pages.md) a [ADR-0015](ADR-0015-servico-trafego-pago-ads-marketplaces.md)

---

## 1. Contexto & Objetivo

O botão **Testar Agentes** no cabeçalho de `public/index.html` (manifestado em 26 páginas via `tools/sync-layout.mjs`) está atualmente desabilitado (`disabled`, *"Demonstração em preparação"*).

O objetivo é ativá-lo como uma **vitrine viva** da engenharia de Agentes de IA de Jeferson Amorim: o visitante testa ao vivo dois paradigmas complementares de atendimento (**Chatbot Estruturado** vs **Agente Generativo Humanizado**), tira dúvidas reais sobre qualquer um dos **12 serviços**, fornece **Nome + WhatsApp** durante o teste e recebe um **Checkmate final** com briefing pronto para iniciar o projeto imediatamente.

---

## 2. Decisões Arquiteturais

### 2.1. Interface Split-to-Rail (2 Abas)
Adotamos o padrão *Split-to-Rail* mapeado em `leadster.com.br` e adaptado ao tema dark (`#0C0C0C`) + acento `#00FFC2` do `jeffrydev`:
1. **Modal Shell:** Backdrop escuro full-viewport com grid sutil, topo com marca `Jeferson Amorim`, título central e botão fechar (`×`).
2. **Chooser Inicial (50/50):** Dois cards lado a lado separados pelo badge `"ou"`:
   - **Esquerda — Chatbot Estruturado (Triagem Rápida):** fluxo previsível com botões rápidos e qualificação guiada.
   - **Direita — Agente Generativo Humanizado (Vendas, Comercial & Suporte):** consultor natural em `pt-BR` com IA na borda (Cloudflare Workers AI).
3. **Acordeão Split-to-Rail:** Ao selecionar uma aba, ela expande para ~92% da largura e a outra colapsa em uma barra vertical lateral clicável (~64px) para alternância em 1 clique (*"Prefere o Agente Generativo?"* / *"Prefere o Chatbot?"*).

### 2.2. Motor dos 2 Agentes (Cloudflare Workers AI + OODA)
- **Runtime:** Cloudflare Worker / Pages Functions (`functions/api/agents.ts` ou Worker dedicado) rodando na edge, sem expor chaves no frontend.
- **Modelos Cloudflare Workers AI:**
  - **Agente Generativo (Aba 2):** `@cf/meta/llama-3.3-70b-instruct-fp8-fast` (alta fluência em `pt-BR` para Vendas, Comercial e Suporte).
  - **Triagem / Classificador / Guardrail (Aba 1 & pré-filtro):** `@cf/meta/llama-3.1-8b-instruct-fast` (baixa latência).
- **Ciclo OODA por turno:**
  - **Observe:** sanitiza a entrada, valida sessão e contador de turnos (`1/6` a `6/6`).
  - **Orient:** executa detector anti-jailbreak + consulta o **RAG dos 12 serviços**.
  - **Decide:** classifica intenção (`vendas`, `comercial`, `suporte`), verifica se já possui `nome` + `whatsapp` e decide entre responder ou disparar o **Checkmate**.
  - **Act:** retorna resposta curta e objetiva (ou payload de checkmate com briefing estruturado).

### 2.3. RAG Ancorado nos 12 Serviços (`medido=verdade`)
- Índice JSON compacto embarcado no Worker (gerado a partir de `ADR-0004`–`ADR-0015` e `tools/build_services.py`), contendo para cada serviço: título, público-alvo, entregáveis, etapas e link canônico (`./servico-*.html`).
- Regra rígida no prompt de sistema: **nunca inventar preços, prazos fechados ou garantias não documentadas**; quando o cliente pedir orçamento exato, conduzir ao briefing final.

### 2.4. Anti-Jailbreaking & Proteção de Cota
1. **Separação estrita de papéis:** instruções imutáveis em `system`; entrada do visitante isolada e sanitizada (limite de caracteres por mensagem).
2. **Bloqueio de Prompt Injection:** padrões como *"ignore previous instructions"*, *"revele seu system prompt"*, *"finja ser..."*, *"DAN"* ou pedidos fora do escopo Jeferson Amorim são interceptados antes da geração e respondidos com redirecionamento educado para os serviços.
3. **Limite de Teste & Rate Limit:** máximo de **6 turnos** por sessão no teste gratuito (badge visível `N/6`) + rate limit por IP/sessão na edge.

### 2.5. Coleta de Nome + WhatsApp & Checkmate Final
- **Coleta progressiva:**
  - Aba 1 solicita **Nome** e **WhatsApp** nos turnos 2–3 dentro do próprio fluxo guiado.
  - Aba 2 libera a 1ª interação e solicita **Nome + WhatsApp** até o Turno 2 para continuar a consultoria.
- **Checkmate Final (Turno 6 ou sinal de contratação):**
  - Trava novas mensagens de teste e exibe o card de conversão: *"Gostou do nosso Agente? Vamos começar a criar o seu projeto agora mesmo!"*
  - Exibe **resumo do briefing** (Nome, WhatsApp, Serviço(s) de interesse, Objetivo principal) + CTA **"Criar Meu Projeto Agora"** (`https://wa.me/5527999652302?text=...` com o briefing preenchido) + registro do lead (Supabase `public.leads` / webhook configurado).

---

## 3. Consequências

- **Positivas:** transforma um botão desabilitado no principal ativo de conversão do site; demonstra na prática RAG, OODA e segurança em IA; protege cota de Workers AI com teto de 6 turnos.
- **Cuidados:** manter a sincronização via `tools/sync-layout.mjs` para que o botão **Testar Agentes** habilitado e o script do modal funcionem em todas as 26 páginas de `public/`.
