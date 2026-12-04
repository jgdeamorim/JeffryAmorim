(() => {
  const WHATSAPP_NUMBER = '5527999652302';

  function formatBrPhone(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Web Animations API boost for inline service block SVGs
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.service-detail__block-image svg .beam').forEach((el, idx) => {
        if (typeof el.animate === 'function') {
          el.animate([{ strokeDashoffset: 292 }, { strokeDashoffset: 0 }], {
            duration: 2800,
            delay: idx * 350,
            iterations: Infinity,
            easing: 'linear',
          });
        }
      });
    }

    const form = document.getElementById('service-detail__form');
    if (!form) return;

    const nameInput = form.querySelector('input[name="name"]');
    const waInput = form.querySelector('input[name="whatsapp"]');
    const successEl = document.querySelector('.success-message-service');
    const errorEl = document.querySelector('.error-message-service');
    const submitBtn = form.querySelector('button[type="submit"]');

    if (waInput) {
      waInput.addEventListener('input', () => {
        waInput.value = formatBrPhone(waInput.value);
      });
    }

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (successEl) successEl.classList.add('hidden');
      if (errorEl) errorEl.classList.add('hidden');

      const name = (nameInput?.value || '').trim();
      const digits = (waInput?.value || '').replace(/\D/g, '');
      const serviceSlug = form.getAttribute('data-service-slug') || '';
      const serviceName = form.getAttribute('data-service-name') || document.title;
      const sourcePage = `${window.location.pathname || '/'}#service_consultoria`;

      if (name.length < 2 || digits.length < 10 || digits.length > 11) {
        if (errorEl) {
          const p = errorEl.querySelector('p');
          if (p) p.textContent = 'Informe seu nome completo e WhatsApp com DDD.';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      const fallbackText = [
        `Olá Jeferson! Quero solicitar consultoria em ${serviceName}.`,
        `Origem: ${sourcePage}`,
        `Nome: ${name}`,
        `WhatsApp: ${waInput.value}`,
      ].join('\n');
      let whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fallbackText)}`;

      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            whatsapp: digits,
            serviceSlug,
            serviceName,
            sourcePage,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.whatsappUrl) whatsappUrl = data.whatsappUrl;
        }
      } catch (e) {
        void e;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }

      if (successEl) successEl.classList.remove('hidden');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });
})();
