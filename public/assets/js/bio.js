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

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      panels.forEach((p) => {
        p.hidden = p.dataset.panel !== target;
      });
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
