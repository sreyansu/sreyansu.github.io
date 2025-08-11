// Basic interactivity for the starter site
(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Dynamic year in footer
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // CTA button demo
  const ctaBtn = $('#cta-btn');
  const ctaMsg = $('#cta-msg');
  if (ctaBtn && ctaMsg) {
    ctaBtn.addEventListener('click', () => {
      ctaMsg.textContent = 'Thanks for clicking! 🚀';
      ctaBtn.disabled = true;
      setTimeout(() => {
        ctaMsg.textContent = '';
        ctaBtn.disabled = false;
      }, 2000);
    });
  }

  // Simple client-side form validation and UX
  const form = $('#contact-form');
  const status = $('#form-status');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';

      const data = Object.fromEntries(new FormData(form).entries());
      const errors = [];

      if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter your name.');
      }
      if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Please enter a valid email address.');
      }
      if (!data.message || data.message.trim().length < 5) {
        errors.push('Please enter a message (min 5 chars).');
      }

      if (errors.length) {
        status.style.color = '#fca5a5'; // rose-300
        status.textContent = errors.join(' ');
        return;
      }

      // Fake submit: demonstrate success feedback
      status.style.color = '#22d3ee';
      status.textContent = 'Message sent (demo)!';
      form.reset();

      setTimeout(() => (status.textContent = ''), 2500);
    });

    // Add focus styles for accessibility on keyboard nav
    $$('input, textarea', form).forEach((el) => {
      el.addEventListener('focus', () => el.setAttribute('data-focused', ''));
      el.addEventListener('blur', () => el.removeAttribute('data-focused'));
    });
  }
})();
