# Referência de UX — Messenger Intercom para o widget generativo

**Fonte consultada:** [Intercom Brasil](https://www.intercom.com/pt-br), [configuração do Messenger](https://www.intercom.com/help/en/articles/6612589-set-up-and-customize-the-messenger) e [atributos JavaScript](https://developers.intercom.com/installing-intercom/web/attributes-objects).

## Leitura estrutural

O elemento observado pelo usuário (`intercom-messenger-frame`) confirma uma fronteira isolada de renderização, mas os nomes de classe são internos da Intercom e não devem ser copiados. O que será reproduzido é o comportamento de produto, não o CSS proprietário.

### Padrões que vamos adotar

1. **Launcher persistente:** botão discreto no canto inferior, com estado online e contador/notificação quando houver retorno.
2. **Abertura direta em conversa:** o CTA `Falar com Agente` entra diretamente na conversa generativa, sem tela intermediária de escolha.
3. **Cabeçalho de confiança:** identidade da atendente, avatar, status, fechar e expandir; nome da atendente aparece de forma consistente nas mensagens.
4. **Área de mensagens como foco principal:** histórico rolável, balões distinguindo visitante/agente, aviso contextual e respostas longas sem quebrar o composer.
5. **Composer persistente:** campo inferior sempre acessível, envio por botão e Enter, com suporte posterior a anexos/emoji somente se houver necessidade real.
6. **Home opcional, não obrigatória:** para este projeto, a Home será substituída pela conversa generativa; atalhos e próximos passos aparecem dentro da conversa.
7. **Identidade visual configurável:** tema claro/escuro, cor de ação, logo/avatar e tipografia coerentes com o site.
8. **Responsividade real:** desktop em janela flutuante; mobile ocupa a tela útil, respeitando `dvh`, safe-area, teclado virtual e rolagem interna.
9. **Expansão controlada:** permitir ampliar a conversa para leitura de briefing, sem transformar o fluxo em uma página cheia por padrão.
10. **Handoff explícito:** quando a agente não resolver, oferecer WhatsApp/agendamento com contexto, sem enviar nada automaticamente.

## O que não será copiado

- Classes `intercom-*`, hashes de Emotion ou nomes minificados.
- iframe de terceiro como dependência do frontend.
- Tela Home genérica com várias áreas antes da conversa.
- Coleta de nome/WhatsApp como barreira antes da primeira prova de valor.
- Promessas de atendimento humano ou CRM conectado antes do contrato TGO.

## Tradução para o produto Jeferson-dev

| Intercom Messenger | Nosso widget `Falar com Agente` |
|---|---|
| Messenger Launcher | `.agents-dock__pill` com `Lane online` |
| Conversa direta | Modal generativo próprio, separado de `Testar Agentes` |
| Fin/teammate identity | Agente de Atendimento e Vendas Jeferson-dev |
| Welcome message | Primeira mensagem contextual sobre serviço/projeto |
| Composer | Mensagem livre para briefing conversacional |
| Conversation attributes | origem, intenção, serviço, objetivo e consentimento |
| Handoff | WhatsApp ou agendamento com resumo |
| Inbox/CRM | Integração futura com `self/tgo`, após contrato verificado |

## Estados obrigatórios do design

- `closed`: launcher.
- `opening`: skeleton curto e foco no cabeçalho.
- `conversation-ready`: primeira mensagem e sugestões contextuais.
- `agent-thinking`: indicador de digitação; nunca fingir resposta pronta.
- `lead-context`: solicitar nome/WhatsApp apenas quando necessário para avançar.
- `brief-ready`: resumo editável e próximos passos.
- `handoff`: WhatsApp/agendamento.
- `error`: mensagem clara, retry e alternativa de contato.

## Decisão de implementação

O widget atual criado nesta rodada é apenas um **scaffold de isolamento** e não atende ainda ao padrão generativo desejado. Ele será refatorado antes do próximo gate visual para seguir este mapa, mantendo `Testar Agentes` intacto.

## Medições

Valores reais de CSS, layout, movimento e comportamento: `docs/spec/MAPA-INTERCOM-MESSENGER-MEDIDO.md`.
