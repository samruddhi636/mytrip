// Services page: card tabs, "Ask about this" buttons and the inquiry form.
(() => {
  document.querySelectorAll('.service').forEach((card) => {
    const tabs = [...card.querySelectorAll('[role="tab"]')];
    const select = (tab) => tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        const next = tabs[(i + 1) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });

  const form = document.querySelector('#inquiry-form');
  document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
  }));

  // Inquiry form: opens WhatsApp with the details filled in.
  // Your number: country code first, digits only (India: 91 then 10 digits).
  const WHATSAPP_NUMBER = '918087805006';

  const status = form.querySelector('.status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
      status.textContent = 'WhatsApp number is not set yet. Add it in js/services.js.';
      return;
    }
    const data = new FormData(form);
    const message = [
      'New project inquiry',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Company: ${data.get('company') || '-'}`,
      `Service: ${data.get('service')}`,
      `Project: ${data.get('message')}`,
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener');

    // Backup link in case the browser blocks the new tab.
    const link = Object.assign(document.createElement('a'), {
      href: url, target: '_blank', rel: 'noopener', textContent: 'Open WhatsApp',
    });
    status.replaceChildren('Press send in WhatsApp to finish. Nothing opened? ', link);
  });
})();
