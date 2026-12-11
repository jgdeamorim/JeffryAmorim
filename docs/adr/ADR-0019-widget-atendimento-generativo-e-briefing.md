# ADR-0019 — Widget de Atendimento Generativo, Qualificação e Briefing

- **Status:** Aprovado para implementação faseada
- **Data:** 2026-12-11
- **Tenant/projeto:** `jeffrydev`
- **Relacionados:** [ADR-0010](ADR-0010-servico-agentes-ia.md), [ADR-0016](ADR-0016-testar-agentes-ooda-cloudflare-rag.md), [ADR-0017](ADR-0017-widget-dock-cta-tracking-cache-headers.md), [ADR-0018](ADR-0018-mobile-first-app-like-e-servicos-12.md)

## 1. Objetivo

Transformar o CTA persistente **Falar com Agente** em um widget profissional de atendimento e vendas, aberto diretamente no modo **Agente Generativo Humanizado**. O visitante poderá conversar sobre os serviços, informar nome e WhatsApp com consentimento, receber orientação comercial e concluir com um briefing estruturado para agendamento de call ou videoconferência.

O botão **Testar Agentes** permanece independente e conserva a demonstração comparativa Chatbot Estruturado vs. Agente Generativo do ADR-0016.

## 2. Decisões

### 2.1 Separação de intenções

- `Testar Agentes`: demonstração técnica comparativa, sem mudança de fluxo.
- `Falar com Agente`: atendimento comercial direto, abre o workspace generativo sem a tela de escolha.
- `Lançar Projeto`/`Agendar Call`: CTAs de saída para WhatsApp, preservados como rotas de conversão secundárias.

### 2.1.1 Isolamento de implementação

- O widget de atendimento não reutiliza o modal de demonstração de **Testar Agentes**.
- O dock `Falar com Agente` abre diretamente a conversa comercial; **Testar Agentes** continua abrindo seu fluxo comparativo original.
- `self/tgo` será o CRM futuro. Até existir contrato de integração aprovado, o frontend não presume endpoints, autenticação ou persistência do TGO.
- A referência primária de UI web é `self/tgo/repos/tgo-widget-js`, especialmente `src/App.tsx`, `src/components/Header.tsx`, `MessageList.tsx` e `MessageInput.tsx`.
- O pacote iOS em `self/tgo/repos/tgo-widget-ios/Sources/TGOWidget` é referência complementar de estados e ergonomia (chat, loading, erro, retry, streaming), não dependência de build do site.
- O pacote Flutter em `self/tgo/repos/tgo-widget-flutter/lib/src/ui` é referência adicional de composição multiplataforma.
- `self/tgo/repos/tgo-web/src/components/chat` é console operacional e não deve ser transplantado para o widget público.

### 2.2 Widget e estados

O widget deve ser uma caixa acessível e responsiva, com estados explícitos:

1. `closed`: dock fixo no canto inferior direito.
2. `open`: cabeçalho com identidade da atendente, status e fechar.
3. `conversation`: mensagens, respostas rápidas e campo de texto.
4. `lead-consent`: coleta de nome e WhatsApp, com finalidade e consentimento claros.
5. `brief-ready`: resumo do briefing, serviços de interesse, próximo passo e CTA de agendamento.
6. `handoff`: transbordo para WhatsApp ou atendente humana quando necessário.

O modal atual já possui `role="dialog"`, `aria-modal` e `Escape` em `public/assets/js/agents-demo.js`; a implementação deve preservar e completar foco contido, restauração do gatilho e nomes acessíveis.

### 2.3 Contrato mínimo do lead

Campos mínimos: `name`, `whatsapp`, `sourcePage`, `intent`, `service_slugs`, `briefing`, `turns_count`, `agent_mode` e timestamp do servidor. Nome e WhatsApp só podem ser persistidos após consentimento explícito para contato comercial. Não registrar dados sensíveis desnecessários.

O endpoint existente `functions/api/agents/chat.ts` já valida lead, gera briefing, persiste em `jeffrydev_leads` quando configurado e devolve `whatsappUrl`; a alteração deve reutilizar esse contrato e não criar endpoint paralelo sem necessidade.

### 2.4 Conhecimento da atendente

A agente usa somente o corpus verificável dos 12 serviços e seus ADRs/specs. Não inventa preços, prazos, cases, depoimentos ou garantias. Quando a pergunta sair do corpus, explica o limite e conduz ao briefing/agendamento.

### 2.5 Responsividade e ergonomia

- Mobile-first em 360, 390 e 412px; tablet em 768px; desktop bloqueado em `>= 992px`.
- Widget respeita safe-area, teclado virtual, `100dvh/100svh`, `scroll-padding` e alvos mínimos de 44px.
- O dock não cobre CTA, footer ou campo de mensagem; quando aberto, o fundo não rola.
- `prefers-reduced-motion`, `prefers-reduced-transparency` e `prefers-contrast: more` têm fallback explícito.

## 3. Não objetivos da primeira fase

- Não implementar ainda protocolo completo de suporte.
- Não alterar o fluxo ou a aparência principal de **Testar Agentes**.
- Não enviar mensagem externa automaticamente sem ação explícita do visitante.
- Não inventar CRM, calendário ou banco novo antes de verificar as integrações existentes.

## 4. Critérios de aceite

1. Dock abre diretamente no agente generativo; `Testar Agentes` continua abrindo a demonstração comparativa.
2. Nome e WhatsApp são solicitados com consentimento e aparecem no briefing final.
3. O briefing contém origem da página, intenção e serviços identificados.
4. CTA final permite agendar call/videoconferência ou continuar no WhatsApp com resumo explícito.
5. Fluxo acessível por teclado, com foco contido, Escape e restauração de foco.
6. Zero overflow horizontal e nenhum alvo interativo visível menor que 44×44px nos viewports definidos.
7. `npm test` permanece verde e auditoria Playwright registra métricas antes/depois.

## 5. Riscos e controles

- **Consentimento/privacidade:** texto de finalidade, opt-in e minimização de dados.
- **Alucinação comercial:** RAG restrito, limites explícitos e fallback determinístico.
- **Conversão interrompida:** salvar estado local apenas quando necessário e sem PII não consentida.
- **Regressão visual:** patches restritos a mobile e testes de desktop lock.
