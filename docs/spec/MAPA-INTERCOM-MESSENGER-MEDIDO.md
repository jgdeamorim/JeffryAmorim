# Mapa medido — Messenger da Intercom (CSS · JS · layout · UI/UX)

**Fonte:** widget ativo em `https://www.intercom.com/` (locale pt-BR), medido em 2026-12-11 com Playwright + Chrome, via `getComputedStyle` e `getBoundingClientRect`.
**Viewports:** 1440×900, 1024×600 e 390×844 (touch).
**Uso:** referência de comportamento e proporção. Não copiar CSS, classes, SVGs ou JS da Intercom.
**Limite:** é uma amostra de uma instalação, com um tema, em um dia. Nenhuma mensagem foi enviada.

## 1. Arquitetura

| Peça | Medido |
|---|---|
| Loader | `widget.intercom.io/widget/<app_id>` carrega `frame.*.js` e `vendor.*.js` de `js.intercomcdn.com` |
| API observada | `api-iam.intercom.io/messenger/web/launcher_settings` e `/ping` |
| Isolamento | launcher e messenger em iframes separados; contêineres `fixed` na página |
| API JS usada | `Intercom('show')`, `Intercom('showNewMessage')`, `Intercom('hide')` |
| Efeito na página | desktop: nenhum; mobile: classe em `<html>` e `body { overflow: hidden }` |
| z-index | launcher `2147483000`; painel `2147483001`–`2147483002` |

Em 1440×900, `show` abriu direto na conversa, sem Home.

## 2. Geometria

| Elemento | Desktop | Mobile (390×844) |
|---|---|---|
| Launcher | 48×48, `right:20 bottom:20`, círculo | igual |
| Painel | 400×704, `right:20 bottom:84` | 390×844, tela cheia |
| Altura do painel | `min(704px, 100% − 104px)` (600 px de viewport → 496) | 100% |
| Altura mínima declarada | 80 | 80 |
| Expandido (menu ⋯) | 688 de largura, altura `100% − 104px` | não oferecido |
| Raio | 24 | 0 |
| Sombra | `0 5px 40px rgba(9,14,21,.16)` | igual |

### Anatomia vertical (400×704)

```
┌ header    54   padding 8/13; botões 38×38, raio 10, ícone 16
├ mensagens 1fr  (555) padding 24/16; role="log"; rola sozinha
├ composer  81–200  padding lateral 16; caixa 368, raio 16
└ legal     26   12px/14px, centralizado
```

O composer cresce para cima e a área de mensagens encolhe.

### Header
- `[voltar 38] [avatar 32, raio 16.7%] [título + subtítulo] … [⋯ 38] [fechar 36]`
- Título: `h1` 14px/15.4, peso 600. Subtítulo: 12.7px/18.5, cinza.
- No mobile não há `⋯` na captura; ficam voltar e fechar.

### Bolha da agente
- Largura máxima de 280 de texto + padding `12px 16px` (312 no total).
- Raio 20, fundo `#F5F5F5`, texto 14px/19.6 `#14161A`.
- Meta abaixo, 12px/12 `#6C6F74`: `Fin • AI Agent • Agora` (identifica que é IA).
- Bolha do visitante: **não medida** (exigiria enviar mensagem).

### Composer
| Item | Desktop | Mobile |
|---|---|---|
| Elemento | `contenteditable` com `aria-label` = placeholder | igual |
| Fonte | 14px/21 | **16px/24** (evita zoom no iOS) |
| Altura do texto | 23 → máx. 142, depois rola | 52 → máx. 142 |
| Contêiner | 81 → máx. 200 | 110 → máx. 200 |
| Caixa | borda 1px `#E5E5E5`, raio 16, fundo branco | igual |
| Ações | linha própria de 36: anexo, emoji, GIF, áudio, enviar | |
| Enviar | círculo 32. Vazio: fundo `rgba(9,14,21,.1)`, ícone `#D6D6D6`. Com texto: `#000` / `#FAFAFA` | |
| Quebra de linha | Shift+Enter | |

## 3. Tokens

| Token | Valor |
|---|---|
| Fonte | `system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` + emoji |
| Texto / secundário | `#14161A` / `#6C6F74` |
| Superfície / bolha / borda | `#FFFFFF` / `#F5F5F5` / `#E5E5E5` |
| Hover de botão-ícone | `rgba(9,14,21,.1)`, só em `@media (hover:hover)` |
| Foco | `outline: 2px solid #2563EB; outline-offset: 2px` |
| Scrollbar | fina, 5px, `rgba(9,14,21,.2)` |
| Launcher | fundo `#000`; sombra `0 1px 6px rgba(9,14,21,.06), 0 2px 32px rgba(9,14,21,.16)` |

## 4. Movimento

| O quê | Como |
|---|---|
| Abrir | `scale(0→1)` em `.3s cubic-bezier(0,1.2,1,1)` + `opacity .083s ease-out`. Origem: canto inferior direito (desktop), base central (mobile) |
| Fechar | encolhe para a mesma origem; some em cerca de 150 ms |
| Redimensionar | `width`, `height`, `max-height` em `.2s` |
| Entrada do conteúdo | `translateX(8px)→0` + fade, `.32s cubic-bezier(.23,1,.32,1)`, atraso `.23s` |
| Ícone do launcher | troca com rotação + fade (`transform .16s linear`, `opacity .08s linear`) |
| Launcher | `transform .167s cubic-bezier(.33,0,0,1)` |
| `prefers-reduced-motion` | regra encontrada só para rodapé/aviso legal dentro do iframe; no resto **não verificado** |

## 5. Comportamento e acessibilidade

| Comportamento | Medido |
|---|---|
| Foco ao abrir | desktop: vai para o composer; mobile: **não foca**, o teclado não sobe sozinho |
| ESC | fecha (inclusive expandido) |
| Launcher | `role="button"`, `aria-label`, `aria-expanded` |
| Painel | `role="region"`; sem backdrop no desktop (não modal) |
| Histórico | `role="log"`; `overscroll-behavior: contain` |
| Altura | usa `100dvh`; nenhum `safe-area-inset` no CSS do iframe |
| Arrastar arquivo | overlay "Soltar ficheiros ou imagens aqui" |

Não verificado: indicador de digitação, streaming, erro/offline, não lidas, modo escuro, teclado virtual em aparelho real, retorno de foco ao fechar.

## 6. Nosso scaffold × referência

Comparação com o diff atual de `agents-demo.js` e `agents-modal.css`.

| Item | Hoje | Alvo |
|---|---|---|
| Entrada | formulário nome/WhatsApp antes do chat | conversa direto; lead só em `brief-ready` |
| Desktop | modal com backdrop e scroll travado | painel não modal ancorado, 400×`min(704px, 100dvh − 104px)` |
| Mobile | cheio só até 480px | cheio até 767.98px, com safe-area |
| Composer | `input` de uma linha | `textarea` com auto-grow até 142px; Enter envia, Shift+Enter quebra |
| Enviar | sempre ativo | desativado quando vazio |
| Foco | botão fechar | composer no desktop; sem foco automático no touch; devolver ao launcher |
| Resposta | nenhuma | `agent-thinking` → resposta; erro com retry |
| Copy | aviso interno sobre CRM TGO exposto ao visitante | remover |
| Animação | nenhuma | escala a partir do canto; respeitar reduced-motion |
| Expandir | não existe | 688px no desktop (para ler o briefing) |
| ESC / listener | já fecha | manter |

## 7. Contrato proposto para a refatoração

```css
.sw { --sw-w: 400px; --sw-h: 704px; --sw-gap: 20px; --sw-launch: 48px; --sw-radius: 24px; }
.sw-panel {
  position: fixed; right: var(--sw-gap); bottom: 84px;
  width: min(var(--sw-w), 100vw - 2 * var(--sw-gap));
  height: min(var(--sw-h), 100dvh - 104px);
  display: grid; grid-template-rows: auto 1fr auto auto;
}
@media (max-width: 767.98px) {
  .sw-panel { inset: 0; width: 100%; height: var(--vvh, 100dvh); border-radius: 0; }
}
```

- Sem iframe: o widget é nosso, o prefixo `.support-widget__` basta para isolar.
- Safe-area e `--vvh` são acréscimos nossos (a regra mobile do projeto exige).
- Alvos de toque de 44px: a Intercom usa 36–38px; **não** seguir nesse ponto.
- Identificar a agente como IA na meta da mensagem.
