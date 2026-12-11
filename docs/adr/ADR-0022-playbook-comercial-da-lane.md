# ADR-0022 — Playbook comercial da Lane (atendimento, vendas, briefing e agendamento)

- Status: Aprovado para preview (testado em `preview-widget`; produção não publicada)
- Data: 2026-12-11
- Relacionados: [ADR-0021](ADR-0021-base-de-conhecimento-da-lane-no-d1-compartilhado.md), [ADR-0020](ADR-0020-separacao-de-corpus-e-sincronizacao.md)

## Contexto

O fundador pediu que a Lane seja especialista em atendimento e vendas: saber se portar, conduzir a conversa até fechar, e entregar **briefing com informações quantificáveis** e **clientes prontos para agendar** (call/vídeo) ou no WhatsApp.

## Referências usadas

- **eve** (`adsentice/self-hosted/eve`, docs `instructions` e `skills`): padrão "instruções fixas + habilidades carregadas sob demanda". Adotado como organização do playbook, sem usar o runtime do eve.
- **auto-ontology** (NVIDIA): conceitos, relações e limites. Adotado como ontologia leve (`Visitante`, `Necessidade`, `Servico`, `Objecao`, `Estagio`, `Briefing`, `Agendamento`).
- Context7: usado só para confirmar FTS5 e D1 na Cloudflare.

## Decisão

1. `functions/data/lane-playbook.json` guarda identidade, ontologia, estágios, habilidades e campos do briefing. É conteúdo editável sem tocar no código.
2. **Estágios por turno:** descoberta, qualificação, apresentação, fechamento. Cada resposta recebe a habilidade do estágio.
3. **Objeções** (preço, prazo, confiança, "vou pensar") e **suporte** são detectadas por padrão e adicionam a habilidade correspondente. Nunca cita valores, prazos, cases ou depoimentos.
4. **Busca:** a Lane consulta o D1 (FTS5 + bm25, ADR-0021). Sem correspondência, não assume serviço: pergunta o objetivo. Se o D1 falhar, cai para a busca léxica em memória.
5. **Briefing estruturado:** ação `brief` em `/api/agents/chat` extrai da conversa os campos objetivo, contexto, serviço, urgência, porte, faixa, objeções e próximo passo (só o que o visitante disse; vazio se não disse). Revisão e edição pelo visitante antes de enviar.
6. **Lead e agendamento:** `/api/leads` grava em `jeffrydev_leads` (D1) com `status` (novo, contatado, agendado, fechado, perdido) e, se o D1 falhar, no Supabase. O envio ao WhatsApp de Jeferson (briefing e pedido de call) acontece **somente por clique do visitante**.

## Teste medido (preview, 2026-12-11)

- "oi" → sem serviço assumido; pergunta o objetivo.
- "automacao de atendimento no whatsapp para minha clinica" → Agentes de IA e Hiper Automação.
- "quanto custa? parece caro" → reconhece, explica que depende do escopo, não cita valor, pergunta a prioridade.
- Briefing extraiu objetivo, contexto, serviço, urgência ("próximo mês"), porte ("80 atendimentos por dia") e objeção.
- Lead gravado em `jeffrydev_leads` (linha de teste removida).

## Limites e riscos

- O D1 é compartilhado e guarda nome e WhatsApp de visitantes: restringir acesso à conta; consentimento é pedido na interface.
- O preview usa o mesmo D1 da produção; o texto do playbook ainda precisa de revisão do fundador (tom, perguntas, oferta de call).
- Não há notificação automática ao fundador: ele consulta `jeffrydev_leads` ou recebe o WhatsApp do visitante.
- Não há agenda integrada: "agendar" abre o WhatsApp com o pedido. Calendário (ex.: Cal.com) é decisão futura.
- Telemetria de conversas continua inexistente.
