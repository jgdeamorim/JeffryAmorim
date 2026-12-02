# ADR-0010 — Serviço: Agentes de IA

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** IA & Hiper Automação
- **Página destino:** `public/servico-agentes-ia.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)

---

## 1. Contexto & Proposta de Valor

Chatbots genéricos frustram clientes e APIs de LLM sem governança estouram o orçamento. Este serviço desenvolve agentes de IA autônomos com acesso controlado a ferramentas reais (CRM, agenda, catálogo, WhatsApp), guardrails determinísticos, memória contextual e teto de custo por execução.

## 2. Público-Alvo ("Projetado para Crescer")

- Empresas com alto volume de atendimento no WhatsApp/Web que precisam qualificar leads e agendar 24/7.
- Operações de suporte e pós-venda que querem resolver solicitações recorrentes com consulta real a pedidos.
- Times internos que precisam de copilotos conectados a documentos, ERP e base de conhecimento.
- Negócios que exigem IA confiável, sem alucinações e com transbordo humano transparente.

## 3. Entregáveis do Serviço

1. Agentes especializados conectados a WhatsApp, chat web ou canais internos.
2. Tool calling seguro conectado ao seu CRM, agenda, ERP ou banco de dados.
3. Guardrails e validação estruturada para evitar respostas fora de escopo ou alucinações.
4. Transbordo inteligente para atendente humano com resumo completo da conversa.
5. Roteamento de modelos por complexidade e cache para controle rigoroso de custo por token.
6. Painel de auditoria de conversas, taxa de resolução e métricas de economia operacional.

## 4. Como Funciona (4 Etapas)

1. **Mapeamento de Jornada e Escopo** — Definição do que o agente resolve sozinho e quando escala para humanos.
2. **Base de Contexto e Ferramentas** — Conexão segura com catálogo, regras de negócio e APIs internas.
3. **Treinamento, Guardrails e Sandbox** — Simulações com casos reais, testes de borda e ajuste de tom.
4. **Produção Monitorada** — Ativação gradual com teto de gasto, logs e melhoria contínua.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`agentes-ia-banner.webp`):** Visual futurista minimalista de agente autônomo de IA orquestrando atendimento e ferramentas corporativas em fundo escuro com acentos `#00FFC2`.
- **Bloco (`agentes-ia-block.webp`):** Interface de conversa e execução de ferramentas (tool calls) em tempo real com métricas de custo e precisão em tema dark.
