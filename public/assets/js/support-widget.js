/* Widget "Falar com Agente" — comportamento conforme docs/spec/MAPA-INTERCOM-MESSENGER-MEDIDO.md.
   Independente do modal "Testar Agentes". Carregado sob demanda por agents-demo.js. */
(() => {
  const WHATSAPP_NUMBER = '5527999652302';
  const MAX_LEN = 500; // mesmo limite de functions/api/agents/chat.ts
  const TEXT_MAX_HEIGHT = 142;

  const history = [];
  let service = null;
  let busy = false;
  let root = null;
  let dock = null;
  let ui = null;

  const mobileQuery = window.matchMedia('(max-width: 767.98px)');
  const sourcePage = () => `${window.location.pathname}#dock_falar_com_agente`;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(className, text, onClick) {
    const node = el('button', className, text);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  function reveal(node) {
    ui.log.appendChild(node);
    // Alinha pelo topo do item novo: respostas longas são lidas do começo.
    ui.log.scrollTop = Math.min(node.offsetTop - 12, ui.log.scrollHeight);
  }

  function say(who, text) {
    const item = el('div', `sw-msg sw-msg--${who}`);
    item.appendChild(el('p', 'sw-bubble', text));
    if (who === 'agent') item.appendChild(el('small', 'sw-meta', 'Lane · Agente de IA'));
    reveal(item);
  }

  function setBusy(value) {
    busy = value;
    ui.typing.hidden = !value;
    syncSend();
    if (value) ui.log.scrollTop = ui.log.scrollHeight;
  }

  function syncSend() {
    ui.send.disabled = busy || !ui.input.value.trim();
  }

  function grow() {
    ui.input.style.height = 'auto';
    ui.input.style.height = `${Math.min(ui.input.scrollHeight, TEXT_MAX_HEIGHT)}px`;
  }

  async function ask(text) {
    setBusy(true);
    try {
      const res = await fetch('/api/agents/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel: 'support',
          mode: 'generative',
          message: text,
          turn: history.filter((m) => m.role === 'user').length + 1,
          sourcePage: sourcePage(),
          history: history.slice(-6),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.reply) throw new Error('resposta vazia');
      history.push({ role: 'user', content: text }, { role: 'assistant', content: data.reply });
      service = data.matchedServices?.[0] || service;
      say('agent', data.reply);
      offerBrief();
    } catch (error) {
      void error;
      showError(text);
    } finally {
      setBusy(false);
    }
  }

  function send(text) {
    const message = text.trim().slice(0, MAX_LEN);
    if (!message || busy) return;
    ui.suggestions.hidden = true;
    say('visitor', message);
    ui.input.value = '';
    grow();
    ask(message);
  }

  function showError(text) {
    const box = el('div', 'sw-card sw-card--error');
    box.setAttribute('role', 'alert');
    box.appendChild(el('p', '', 'Não consegui responder agora. Tente de novo ou fale direto pelo WhatsApp.'));
    box.appendChild(button('sw-chip', 'Tentar de novo', () => {
      if (busy) return;
      box.remove();
      ask(text);
    }));
    box.appendChild(waLink('sw-chip', 'Abrir WhatsApp', `Olá Jeferson! Vim pelo site. ${text}`));
    reveal(box);
  }

  function waLink(className, label, message) {
    const link = el('a', className, label);
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  /* lead-context: só depois de a agente já ter respondido ao menos 2 vezes, e sem travar a conversa. */
  function offerBrief() {
    if (history.length < 4 || ui.log.querySelector('[data-brief]')) return;
    const cta = button('sw-chip sw-chip--accent', 'Preparar meu briefing', () => {
      cta.remove();
      showLeadForm();
    });
    cta.dataset.brief = '';
    ui.log.appendChild(cta);
  }

  function showLeadForm() {
    const form = el('form', 'sw-card');
    form.dataset.brief = '';
    form.innerHTML = `
      <p>Para o briefing, como falamos com você?</p>
      <label>Nome<input name="name" required minlength="2" maxlength="120" autocomplete="name"></label>
      <label>WhatsApp com DDD<input name="whatsapp" type="tel" required inputmode="tel" autocomplete="tel"></label>
      <label class="sw-consent"><input name="consent" type="checkbox" required><span>Aceito ser contatado sobre este projeto.</span></label>
      <button type="submit" class="sw-primary">Ver meu briefing</button>`;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const phone = form.elements.whatsapp;
      const digits = phone.value.replace(/\D/g, '');
      phone.setCustomValidity(digits.length >= 10 && digits.length <= 13 ? '' : 'Informe DDD e número.');
      if (!form.reportValidity()) return;
      form.remove();
      showBrief(form.elements.name.value.trim(), digits);
    });
    form.elements.whatsapp.addEventListener('input', (ev) => ev.target.setCustomValidity(''));
    reveal(form);
  }

  /* brief-ready → handoff: nada é enviado ao WhatsApp sem o clique do visitante. */
  async function loadSlots() {
    try {
      const res = await fetch('/api/agents/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel: 'support', action: 'brief', history: history.slice(-12) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      void error;
      return null;
    }
  }

  async function showBrief(name, whatsapp) {
    const wait = el('p', 'sw-note', 'Organizando seu briefing…');
    reveal(wait);
    const data = await loadSlots();
    wait.remove();
    const said = history.filter((m) => m.role === 'user').map((m) => `- ${m.content.slice(0, 180)}`);
    const lines = [`Nome: ${name}`, `WhatsApp: ${whatsapp}`, `Origem: ${sourcePage()}`];
    const filled = data?.labels?.filter((l) => data.slots?.[l.id]) || [];
    if (filled.length) {
      filled.forEach((l) => lines.push(`${l.label}: ${data.slots[l.id]}`));
    } else {
      lines.push(`Serviço provável: ${service?.name || 'a definir'}`, 'O que preciso:', ...said);
    }
    const card = el('div', 'sw-card');
    card.dataset.brief = '';
    const label = el('label', '', 'Revise e edite o seu briefing');
    const text = el('textarea');
    text.rows = 8;
    text.value = lines.join('\n');
    label.appendChild(text);
    const open = (intro) => window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${intro}\n\n${text.value}`)}`,
      '_blank',
      'noopener,noreferrer',
    );
    card.append(
      label,
      button('sw-primary', 'Agendar call/vídeo', () => open('Olá Jeferson! Quero agendar uma call.')),
      button('sw-chip', 'Continuar no WhatsApp', () => open('Olá Jeferson! Vim pelo site.')),
    );
    reveal(card);
    saveLead(name, whatsapp, card, text.value);
  }

  async function saveLead(name, whatsapp, card, briefing) {
    let saved = false;
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, whatsapp, serviceSlug: service?.slug, serviceName: service?.name, sourcePage: sourcePage(), briefing }),
      });
      saved = res.ok && (await res.json()).saved === true;
    } catch (error) {
      void error;
    }
    card.appendChild(el('p', 'sw-note', saved
      ? 'Contato registrado. Envie o briefing para agilizar o retorno.'
      : 'Seu contato ainda não foi registrado: envie o briefing por um dos botões acima.'));
  }

  function build() {
    root = el('section', 'sw');
    root.id = 'support-widget';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-labelledby', 'sw-title');
    root.innerHTML = `
      <header class="sw-header">
        <img class="sw-avatar" src="./assets/brand/jeferson-mark.svg" alt="" width="32" height="32">
        <div class="sw-identity">
          <h2 id="sw-title">Lane</h2>
          <p>Agente de IA · Jeferson Amorim</p>
        </div>
        <button type="button" class="sw-icon sw-expand" aria-label="Expandir conversa" aria-pressed="false"><i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i></button>
        <button type="button" class="sw-icon sw-close" aria-label="Fechar atendimento"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </header>
      <div class="sw-log" role="log" aria-live="polite" tabindex="0" aria-label="Mensagens"></div>
      <div class="sw-suggestions" aria-label="Sugestões de conversa"></div>
      <div class="sw-typing" role="status" hidden><span></span><span></span><span></span><em>Lane está escrevendo…</em></div>
      <form class="sw-composer">
        <textarea rows="1" maxlength="${MAX_LEN}" placeholder="Escreva sua mensagem…" aria-label="Mensagem para Lane"></textarea>
        <button type="submit" class="sw-send" aria-label="Enviar mensagem" disabled><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></button>
      </form>
      <p class="sw-legal">Você conversa com uma agente de IA. Respostas podem conter erros.</p>`;
    document.body.appendChild(root);

    ui = {
      log: root.querySelector('.sw-log'),
      suggestions: root.querySelector('.sw-suggestions'),
      typing: root.querySelector('.sw-typing'),
      form: root.querySelector('.sw-composer'),
      input: root.querySelector('.sw-composer textarea'),
      send: root.querySelector('.sw-send'),
      expand: root.querySelector('.sw-expand'),
    };

    [
      ['Encontrar o serviço ideal', 'Quero entender qual serviço é ideal para meu projeto'],
      ['Automatizar atendimento', 'Quero automatizar meu atendimento e vendas'],
      ['Preparar briefing', 'Quero preparar um briefing para uma call'],
    ].forEach(([label, prompt]) => ui.suggestions.appendChild(button('sw-chip', label, () => send(prompt))));

    say('agent', 'Olá! Sou a Lane. Me conte o que você quer construir, melhorar ou automatizar.');

    root.querySelector('.sw-close').addEventListener('click', close);
    ui.expand.addEventListener('click', () => {
      ui.expand.setAttribute('aria-pressed', String(root.classList.toggle('is-expanded')));
    });
    ui.form.addEventListener('submit', (ev) => { ev.preventDefault(); send(ui.input.value); });
    ui.input.addEventListener('input', () => { grow(); syncSend(); });
    ui.input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) {
        ev.preventDefault();
        send(ui.input.value);
      }
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && root.classList.contains('is-open')) close();
    });
    mobileQuery.addEventListener('change', syncModality);
  }

  /* Desktop: painel não modal. Mobile (tela cheia): modal, com a página travada e inerte. */
  function syncModality() {
    const modal = Boolean(root) && root.classList.contains('is-open') && mobileQuery.matches;
    if (!root) return;
    root.setAttribute('aria-modal', String(modal));
    document.body.style.overflow = modal ? 'hidden' : '';
    [...document.body.children].forEach((node) => {
      if (node === root || node.tagName === 'SCRIPT') return;
      if (modal && !node.inert) { node.inert = true; node.dataset.swInert = ''; }
      if (!modal && 'swInert' in node.dataset) { node.inert = false; delete node.dataset.swInert; }
    });
  }

  function open(trigger) {
    dock = trigger?.closest('.agents-dock') || dock;
    if (!root) build();
    void root.offsetWidth; // garante a transição na primeira abertura
    root.classList.add('is-open');
    dock?.classList.add('is-hidden');
    syncModality();
    // No touch não focamos o campo para o teclado não subir sozinho.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    (touch ? root.querySelector('.sw-close') : ui.input).focus({ preventScroll: true });
  }

  function close() {
    root.classList.remove('is-open', 'is-expanded');
    ui.expand.setAttribute('aria-pressed', 'false');
    dock?.classList.remove('is-hidden');
    syncModality();
    dock?.querySelector('button')?.focus({ preventScroll: true });
  }

  window.SupportWidget = { open, close };
})();
