(() => {
  const tabs = document.querySelectorAll('.bio-tab');
  const panels = document.querySelectorAll('.bio-panel');
  const toast = document.getElementById('bio-toast');
  const dialog = document.getElementById('bio-share-dialog');
  const dialogUrl = document.getElementById('bio-share-url');
  const dialogCopy = document.getElementById('bio-share-copy');
  const dialogClose = document.getElementById('bio-share-close');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  const tabList = Array.from(tabs);

  function activateTab(tab, moveFocus) {
    const target = tab.dataset.tab;
    tabList.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.panel !== target;
    });
    if (moveFocus) tab.focus();
  }

  tabList.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (ev) => {
      const last = tabList.length - 1;
      const next = {
        ArrowRight: index === last ? 0 : index + 1,
        ArrowLeft: index === 0 ? last : index - 1,
        Home: 0,
        End: last,
      }[ev.key];
      if (next === undefined) return;
      ev.preventDefault();
      activateTab(tabList[next], true);
    });
  });

  async function openShare(title, url) {
    const fullUrl = new URL(url, window.location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url: fullUrl });
        return;
      } catch (e) {
        void e;
      }
    }
    if (dialog && typeof dialog.showModal === 'function') {
      if (dialogUrl) dialogUrl.value = fullUrl;
      dialog.showModal();
      return;
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(fullUrl);
      showToast('Link copiado!');
    }
  }

  document.getElementById('bio-share-page')?.addEventListener('click', () => {
    openShare('Jeferson Amorim — Bio', window.location.href);
  });

  document.querySelectorAll('.bio-pill__share').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const pill = btn.closest('.bio-pill');
      const title = pill?.querySelector('.bio-pill__title')?.textContent || 'Jeferson Amorim';
      const href = pill?.getAttribute('href') || window.location.href;
      openShare(title, href);
    });
  });

  dialogCopy?.addEventListener('click', async () => {
    if (dialogUrl && navigator.clipboard) {
      await navigator.clipboard.writeText(dialogUrl.value);
      showToast('Link copiado!');
      dialog?.close();
    }
  });

  dialogClose?.addEventListener('click', () => dialog?.close());

  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
})();

// Eventos de clique (sem dados pessoais): envia só página, id do link e aba.
// Respeita Do Not Track / Global Privacy Control. Não usa cookie nem id de visitante.
(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const linkId = (a) => {
    let u;
    try { u = new URL(a.getAttribute('href'), location.href); } catch { return null; }
    if (u.hostname === 'wa.me') return 'whatsapp';
    if (u.origin !== location.origin) return u.hostname.replace(/^(www\.|m\.)/, '').replace(/\.[a-z]+$/, '');
    const name = u.pathname.split('/').pop().replace(/\.html$/, '');
    return name || null;
  };
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!a || a.getAttribute('href').startsWith('#')) return;
    const link = linkId(a);
    if (!link) return;
    const tab = a.closest('[data-panel]')?.getAttribute('data-panel') || null;
    const body = JSON.stringify({ page: 'bio', link, tab });
    try { navigator.sendBeacon('/api/events', new Blob([body], { type: 'application/json' })); } catch { /* ignora */ }
  }, { capture: true });
})();
