(() => {
  const MAX_TURNS = 6;
  const WHATSAPP_NUMBER = '5527999652302';

  const state = {
    step: 'choose',
    sourcePage: 'testar-agentes',
    lead: { name: '', whatsapp: '' },
    sessions: {
      chatbot: { turn: 0, history: [], done: false, requireLead: false },
      generative: { turn: 0, history: [], done: false, requireLead: false },
    },
  };

  let modalEl = null;
  let dockEl = null;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function buildModal() {
    if (modalEl) return modalEl;

    const modal = createEl('div', 'agents-modal');
    modal.id = 'agents-demo-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Testar Agentes de IA — Demonstração ao Vivo');
    modal.dataset.step = 'choose';

    modal.innerHTML = `
      <div class="agents-modal__topbar">
        <div class="agents-modal__brand">
          <img src="./assets/brand/jeferson-amorim.svg" alt="Jeferson Amorim">
        </div>
        <p class="agents-modal__prompt">Por onde você quer testar nossos Agentes?</p>
        <button type="button" class="agents-modal__close" aria-label="Fechar demonstração">×</button>
      </div>
      <div class="agents-modal__stage">
        <div class="agents-modal__or">ou</div>

        <section class="agent-pane agent-pane--chatbot" data-mode="chatbot">
          <button type="button" class="agent-pane__rail-btn" data-switch="chatbot" aria-label="Alternar para Chatbot Estruturado">
            <i class="fa-solid fa-comments"></i>
            <span class="agent-pane__rail-label">Prefere o Chatbot?</span>
          </button>
          <div class="agent-pane__chooser">
            <div class="agent-visual" aria-hidden="true">
              <div class="agent-browser">
                <div class="agent-browser__bar">
                  <b></b><b></b><b></b><span>seusite.com.br</span>
                </div>
                <div class="agent-browser__page">
                  <i class="h"></i><i class="h2"></i>
                  <i style="width:72%"></i><i style="width:60%"></i><i style="width:42%"></i>
                  <i class="btn"></i>
                </div>
                <div class="agent-widget">
                  <header>
                    <i><i class="fa-solid fa-comments"></i></i>
                    <div>Assistente do site<small>Online agora</small></div>
                  </header>
                  <div class="agent-widget__msgs">
                    <p class="agent-bubble agent-bubble--in">Oi! Quer ver a solução ideal para seu projeto?</p>
                    <p class="agent-bubble agent-bubble--out">Quero, preciso de um site rápido</p>
                    <p class="agent-typing"><b></b><b></b><b></b></p>
                  </div>
                </div>
              </div>
            </div>
            <div class="agent-pane__copy">
              <span class="agent-pane__badge"><i class="fa-solid fa-sitemap"></i> Aba 1 · Chatbot Estruturado</span>
              <h2 class="agent-pane__title">Chatbot de qualificação no site.</h2>
              <p class="agent-pane__desc">Fluxo rápido e previsível com botões de resposta, consulta aos 12 serviços e entrega do briefing pronto.</p>
            </div>
            <ul class="agent-pane__checks">
              <li><i class="fa-solid fa-check"></i> Triagem em até 6 passos</li>
              <li><i class="fa-solid fa-check"></i> RAG nos 12 serviços</li>
              <li><i class="fa-solid fa-check"></i> Anti-jailbreak ativo</li>
              <li><i class="fa-solid fa-check"></i> Briefing no WhatsApp</li>
            </ul>
            <button type="button" class="agent-pane__start-btn" data-select="chatbot">
              <span>Testar Chatbot</span>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div class="agent-pane__workspace" data-workspace="chatbot"></div>
        </section>

        <section class="agent-pane agent-pane--generative" data-mode="generative">
          <button type="button" class="agent-pane__rail-btn" data-switch="generative" aria-label="Alternar para Agente Generativo Humanizado">
            <i class="fa-solid fa-robot"></i>
            <span class="agent-pane__rail-label">Prefere o Agente Generativo?</span>
          </button>
          <div class="agent-pane__chooser">
            <div class="agent-visual" aria-hidden="true">
              <div class="agent-phone">
                <div class="agent-phone__screen">
                  <header>
                    <i><i class="fa-solid fa-robot"></i></i>
                    <div>Agente IA · Jeferson<small>online</small></div>
                  </header>
                  <div class="agent-phone__msgs">
                    <p class="agent-bubble agent-bubble--in">Oi! Vi seus serviços. Como funciona?</p>
                    <p class="agent-bubble agent-bubble--out">Oi! Já te explico a arquitetura ideal. Qual seu foco?</p>
                    <p class="agent-bubble agent-bubble--in">Vendas e automação com IA</p>
                    <p class="agent-typing"><b></b><b></b><b></b></p>
                  </div>
                </div>
                <div class="agent-toast">
                  <i><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg></i>
                  <div>Lead qualificado<small>Briefing enviado</small></div>
                </div>
              </div>
            </div>
            <div class="agent-pane__copy">
              <span class="agent-pane__badge"><i class="fa-solid fa-sparkles"></i> Aba 2 · Agente Generativo Humanizado</span>
              <h2 class="agent-pane__title">Agente de IA para Vendas, Comercial &amp; Suporte.</h2>
              <p class="agent-pane__desc">Conversa natural e consultiva com IA, usando Cloudflare Workers AI, ontologia dos serviços e proteção contra alucinação.</p>
            </div>
            <ul class="agent-pane__checks">
              <li><i class="fa-solid fa-check"></i> Workers AI na Edge</li>
              <li><i class="fa-solid fa-check"></i> Ontologia RAG 12 serviços</li>
              <li><i class="fa-solid fa-check"></i> Vendas, Comercial &amp; Suporte</li>
              <li><i class="fa-solid fa-check"></i> Checkmate com briefing</li>
            </ul>
            <button type="button" class="agent-pane__start-btn" data-select="generative">
              <span>Testar Agente Humanizado</span>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div class="agent-pane__workspace" data-workspace="generative"></div>
        </section>
      </div>
    `;

    document.body.appendChild(modal);
    modalEl = modal;

    modal.querySelector('.agents-modal__close').addEventListener('click', closeModal);
    modal.querySelectorAll('[data-select]').forEach((btn) => {
      btn.addEventListener('click', () => selectMode(btn.getAttribute('data-select')));
    });
    modal.querySelectorAll('[data-switch]').forEach((btn) => {
      btn.addEventListener('click', () => selectMode(btn.getAttribute('data-switch')));
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    renderWorkspace('chatbot');
    renderWorkspace('generative');
    return modal;
  }

  function renderWorkspace(mode) {
    const ws = modalEl.querySelector(`[data-workspace="${mode}"]`);
    const isChatbot = mode === 'chatbot';

    ws.innerHTML = `
      <div class="agent-sidebar-info">
        <div>
          <span class="agent-pane__badge">${isChatbot ? 'Chatbot Guiado · OODA' : 'Agente Generativo · Workers AI'}</span>
          <h3 class="agent-pane__title" style="margin-top:12px;font-size:1.35rem;">
            ${isChatbot ? 'Qualificação rápida em 6 passos.' : 'Agente de IA para Vendas & Suporte.'}
          </h3>
          <p class="agent-pane__desc" style="margin-top:8px;">
            ${
              isChatbot
                ? 'Ideal para sites e landing pages que precisam qualificar visitantes com velocidade e zero fricção.'
                : 'Ideal para tirar dúvidas técnicas/comerciais sobre nossos 12 serviços e gerar seu briefing sob medida.'
            }
          </p>
        </div>
        <ol class="agent-timeline">
          <li class="is-current"><span class="agent-timeline__num">1</span><span>Escolha ou descreva o que seu negócio precisa</span></li>
          <li><span class="agent-timeline__num">2</span><span>Informe Nome e WhatsApp para liberar o briefing</span></li>
          <li><span class="agent-timeline__num">3</span><span>Receba o Checkmate e comece seu projeto agora</span></li>
        </ol>
        <div class="agent-pane__desc" style="font-size:0.8rem;color:#94a3b8;">
          Proteção ativa: RAG ancorado nos serviços + anti-jailbreak + limite de ${MAX_TURNS} turnos no teste.
        </div>
      </div>

      <div class="agent-chat-box">
        <div class="agent-chat-box__header">
          <div class="agent-chat-box__agent">
            <span class="agent-chat-box__dot"></span>
            <span>${isChatbot ? 'Assistente de Triagem · Jeferson Amorim' : 'Consultor IA · Jeferson Amorim'}</span>
          </div>
          <span class="agent-chat-box__turns" data-turns="${mode}">Teste gratuito: 0/${MAX_TURNS}</span>
        </div>
        <div class="agent-chat-box__messages" data-messages="${mode}"></div>
        <div class="agent-quick-replies" data-quick="${mode}"></div>
        <div data-gate-slot="${mode}"></div>
        <div data-checkmate-slot="${mode}"></div>
        <form class="agent-chat-inputbar" data-form="${mode}">
          <input type="text" maxlength="500" placeholder="Digite sua pergunta sobre nossos serviços..." data-input="${mode}" autocomplete="off">
          <button type="submit" data-send="${mode}">Enviar</button>
        </form>
      </div>
    `;

    const msgs = ws.querySelector(`[data-messages="${mode}"]`);
    appendMessage(
      msgs,
      'bot',
      isChatbot
        ? 'Olá! Sou o Chatbot de Triagem de Jeferson Amorim. Qual solução você busca hoje para o seu negócio?'
        : 'Olá! Sou o Consultor IA de Jeferson Amorim (Vendas, Comercial e Suporte). Como posso ajudar seu projeto hoje?'
    );

    renderQuickReplies(
      mode,
      isChatbot
        ? ['Sites & Landing Pages', 'Agentes de IA', 'Automação ERP/CRM', 'Sistemas SaaS']
        : ['Quero automatizar meu atendimento com IA', 'Preciso de um site/SaaS rápido']
    );

    const form = ws.querySelector(`[data-form="${mode}"]`);
    const input = ws.querySelector(`[data-input="${mode}"]`);
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      sendTurn(mode, text);
    });
  }

  function appendMessage(container, who, text) {
    const div = createEl('div', `agent-msg agent-msg--${who}`, text);
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  function renderQuickReplies(mode, items) {
    const slot = modalEl.querySelector(`[data-quick="${mode}"]`);
    slot.innerHTML = '';
    if (!items || !items.length || state.sessions[mode].done) return;
    items.forEach((label) => {
      const btn = createEl('button', 'agent-quick-btn', label);
      btn.type = 'button';
      btn.addEventListener('click', () => sendTurn(mode, label));
      slot.appendChild(btn);
    });
  }

  function renderLeadGate(mode, pendingMessage) {
    const slot = modalEl.querySelector(`[data-gate-slot="${mode}"]`);
    if (state.lead.name && state.lead.whatsapp) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="agent-lead-gate">
        <div style="font-size:0.84rem;color:#e2e8f0;font-weight:600;">
          Para continuar o teste e gerar seu briefing ao final, informe seu Nome e WhatsApp:
        </div>
        <div class="agent-lead-gate__row">
          <input type="text" placeholder="Seu nome" value="${state.lead.name}" data-lead-name="${mode}" required>
          <input type="tel" placeholder="WhatsApp (ex: 27999999999)" value="${state.lead.whatsapp}" data-lead-wa="${mode}" required>
          <button type="button" data-lead-save="${mode}">Continuar</button>
        </div>
      </div>
    `;
    slot.querySelector(`[data-lead-save="${mode}"]`).addEventListener('click', () => {
      const nameVal = slot.querySelector(`[data-lead-name="${mode}"]`).value.trim();
      const waDigits = slot.querySelector(`[data-lead-wa="${mode}"]`).value.replace(/\D/g, '');
      if (nameVal.length < 2 || waDigits.length < 10 || waDigits.length > 13) {
        alert('Informe um nome válido e WhatsApp com DDD (10 a 13 dígitos).');
        return;
      }
      state.lead = { name: nameVal, whatsapp: waDigits };
      slot.innerHTML = '';
      state.sessions[mode].requireLead = false;
      if (pendingMessage) {
        sendTurn(mode, pendingMessage, true);
      }
    });
  }

  function renderCheckmate(mode, briefing) {
    const slot = modalEl.querySelector(`[data-checkmate-slot="${mode}"]`);
    const otherMode = mode === 'chatbot' ? 'generative' : 'chatbot';
    const otherLabel = mode === 'chatbot' ? 'Testar Agente Generativo' : 'Testar Chatbot';
    const waUrl =
      briefing?.whatsappUrl ||
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Olá Jeferson! Vim pelo Testar Agentes.\nNome: ${state.lead.name}\nWhatsApp: ${state.lead.whatsapp}`
      )}`;

    slot.innerHTML = `
      <div class="agent-checkmate">
        <h4>Gostou do nosso Agente? Vamos começar a criar o seu projeto agora mesmo!</h4>
        <pre>${briefing?.summary || ''}</pre>
        <div class="agent-checkmate__actions">
          <a class="agent-checkmate__cta" href="${waUrl}" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-whatsapp"></i>
            <span>Criar Meu Projeto Agora</span>
          </a>
          <button type="button" class="agent-checkmate__alt" data-alt-mode="${otherMode}">${otherLabel}</button>
        </div>
      </div>
    `;
    slot.querySelector('[data-alt-mode]').addEventListener('click', () => selectMode(otherMode));

    const input = modalEl.querySelector(`[data-input="${mode}"]`);
    const sendBtn = modalEl.querySelector(`[data-send="${mode}"]`);
    input.disabled = true;
    sendBtn.disabled = true;
    modalEl.querySelector(`[data-quick="${mode}"]`).innerHTML = '';
  }

  async function sendTurn(mode, text, skipUserAppend = false) {
    const sess = state.sessions[mode];
    if (sess.done) return;

    const msgs = modalEl.querySelector(`[data-messages="${mode}"]`);
    if (!skipUserAppend) {
      appendMessage(msgs, 'user', text);
      sess.turn = Math.min(sess.turn + 1, MAX_TURNS);
    }
    modalEl.querySelector(`[data-turns="${mode}"]`).textContent = `Teste gratuito: ${sess.turn}/${MAX_TURNS}`;

    const sendBtn = modalEl.querySelector(`[data-send="${mode}"]`);
    sendBtn.disabled = true;

    try {
      const res = await fetch('/api/agents/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          message: text,
          turn: sess.turn,
          sourcePage: state.sourcePage,
          lead: state.lead,
          history: sess.history,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      appendMessage(msgs, 'bot', data.reply);
      sess.history.push({ role: 'user', content: text }, { role: 'assistant', content: data.reply });

      if (data.requireLead) {
        sess.requireLead = true;
        renderLeadGate(mode, text);
      } else {
        renderQuickReplies(mode, data.quickReplies || []);
      }

      if (data.checkmate) {
        sess.done = true;
        renderCheckmate(mode, data.briefing);
      }
    } catch (e) {
      void e;
      const fallbackReply =
        'Nosso agente está em modo de demonstração local. Informe seu Nome e WhatsApp ou clique abaixo para iniciar seu projeto diretamente com Jeferson Amorim.';
      appendMessage(msgs, 'bot', fallbackReply);
      if (!state.lead.name || !state.lead.whatsapp) {
        renderLeadGate(mode, null);
      } else if (sess.turn >= MAX_TURNS) {
        sess.done = true;
        renderCheckmate(mode, null);
      }
    } finally {
      if (!sess.done) sendBtn.disabled = false;
    }
  }

  function selectMode(mode) {
    if (!modalEl) return;
    state.step = mode;
    modalEl.dataset.step = mode;
    modalEl.classList.add('has-selection');
    modalEl.querySelectorAll('.agent-pane').forEach((pane) => {
      const paneMode = pane.getAttribute('data-mode');
      pane.classList.toggle('is-active', paneMode === mode);
      pane.classList.toggle('is-rail', paneMode !== mode);
    });
    const prompt = modalEl.querySelector('.agents-modal__prompt');
    if (prompt) {
      prompt.textContent =
        mode === 'chatbot'
          ? 'Aba 1 · Chatbot Estruturado de Qualificação'
          : 'Aba 2 · Agente Generativo Humanizado (Cloudflare Workers AI)';
    }
  }

  function openModal(triggerEl) {
    const pagePath = window.location.pathname || '/';
    const ctaTag = triggerEl?.getAttribute('data-cta-tag') || 'testar_agentes';
    const initialMode = triggerEl?.getAttribute('data-open-agents');
    state.sourcePage = `${pagePath}#${ctaTag}`;
    const modal = buildModal();
    modal.classList.add('is-open');
    if (dockEl) dockEl.classList.add('is-hidden');
    document.body.style.overflow = 'hidden';
    if (initialMode === 'chatbot' || initialMode === 'generative') {
      selectMode(initialMode);
    }
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    if (dockEl) dockEl.classList.remove('is-hidden');
    document.body.style.overflow = '';
  }

  // Widget comercial: arquivos próprios, carregados só no primeiro clique.
  const assetsBase = new URL('../', document.currentScript.src);
  let supportLoading = null;

  function loadSupportWidget() {
    if (supportLoading) return supportLoading;
    const style = new Promise((resolve, reject) => {
      const link = createEl('link');
      link.rel = 'stylesheet';
      link.href = new URL('css/support-widget.css', assetsBase).href;
      link.onload = resolve;
      link.onerror = reject;
      document.head.appendChild(link);
    });
    const script = new Promise((resolve, reject) => {
      const tag = createEl('script');
      tag.src = new URL('js/support-widget.js', assetsBase).href;
      tag.onload = resolve;
      tag.onerror = reject;
      document.body.appendChild(tag);
    });
    supportLoading = Promise.all([style, script]).catch((error) => {
      supportLoading = null;
      throw error;
    });
    return supportLoading;
  }

  function openSupportWidget(ev) {
    const trigger = ev.currentTarget;
    loadSupportWidget()
      .then(() => window.SupportWidget.open(trigger))
      .catch(() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer'));
  }

  function mountDock() {
    if (dockEl) return;
    const dock = createEl('div', 'agents-dock');
    dock.innerHTML = `
      <button type="button" class="agents-dock__pill" aria-haspopup="dialog" data-cta-tag="dock_falar_com_agente" aria-label="Falar com Agente — Lane online">
        <span class="agents-dock__marks" aria-hidden="true">
          <span class="agents-dock__mark agents-dock__mark--site"><i class="fa-solid fa-window-maximize"></i></span>
        </span>
        <span class="agents-dock__copy">
          <strong>Falar com Agente</strong>
          <small>Lane online</small>
        </span>
        <span class="agents-dock__go" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
      </button>
    `;
    document.body.appendChild(dock);
    dockEl = dock;
    dock.querySelector('.agents-dock__pill').addEventListener('click', openSupportWidget);
  }

  function initMobileDeviceContext() {
    const root = document.documentElement;
    const ua = navigator.userAgent || '';
    const uad = navigator.userAgentData;
    const coarse = window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false;
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    const os = isIOS ? 'ios' : (isAndroid ? 'android' : 'other');

    const updateDeviceClass = () => {
      const w = window.innerWidth;
      const isMobileHint = uad && typeof uad.mobile === 'boolean' ? uad.mobile : false;
      const device = (w <= 767 || isMobileHint) ? 'mobile' : (w <= 991 ? 'tablet' : 'desktop');
      root.dataset.device = device;
      root.dataset.os = os;
      root.dataset.touch = String(Boolean(coarse || navigator.maxTouchPoints > 0));
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        root.dataset.standalone = 'true';
      }
    };

    const syncVisualViewport = () => {
      const vv = window.visualViewport;
      if (!vv) return;
      root.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
    };

    updateDeviceClass();
    syncVisualViewport();
    window.addEventListener('resize', updateDeviceClass, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncVisualViewport, { passive: true });
      window.visualViewport.addEventListener('scroll', syncVisualViewport, { passive: true });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileDeviceContext();
    mountDock();
    document.querySelectorAll('.agents-test-link, .agents-open-trigger').forEach((btn) => {
      btn.removeAttribute('disabled');
      if (btn.classList.contains('agents-test-link')) {
        btn.setAttribute('aria-label', 'Testar Agentes — Chatbot e Agente de IA ao vivo');
        btn.setAttribute('title', 'Testar Agentes de IA ao vivo');
      }
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        openModal(ev.currentTarget);
      });
    });
  });
})();
