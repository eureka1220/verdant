(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const header = $('.site-header');
  const toggle = $('.menu-toggle');
  const nav = $('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
    $$('a', nav).forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
    }));
  }
  const setHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  setHeader(); window.addEventListener('scroll', setHeader, {passive:true});
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:0.12, rootMargin:'0px 0px -25px 0px'});
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('is-visible'));

  const filterButtons = $$('[data-filter]');
  const filterCards = $$('.project-filter-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    filterCards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  }));

  const comparison = $('#compare-widget');
  const comparisonRange = $('#compare-range');
  if (comparison && comparisonRange) {
    const updateComparison = () => comparison.style.setProperty('--split', `${comparisonRange.value}%`);
    comparisonRange.addEventListener('input', updateComparison);
    updateComparison();
  }

  // Contact form: a real endpoint must be configured before any submission is transmitted.
  const form = $('[data-estimate-form]');
  if (form) {
    const status = $('.form-status', form);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      status.textContent = '';
      status.className = 'form-status';
      const file = $('input[type="file"]', form)?.files?.[0];
      if (file && file.size > 10 * 1024 * 1024) {
        status.textContent = 'The selected image is larger than 10 MB. Please choose a smaller file.';
        status.classList.add('error'); return;
      }
      if (!form.reportValidity()) return;
      const endpoint = form.dataset.endpoint || window.VS_FORM_ENDPOINT || '';
      if (!endpoint) {
        status.textContent = 'Demo mode: your information has not been sent. Connect a secure form endpoint before launch.';
        status.classList.add('error'); return;
      }
      const submit = $('button[type="submit"]', form);
      submit.disabled = true; submit.setAttribute('aria-busy','true');
      try {
        const response = await fetch(endpoint, {method:'POST', body:new FormData(form), headers:{'Accept':'application/json'}});
        if (!response.ok) throw new Error('Submission failed');
        form.reset(); status.textContent = 'Thank you. Your project inquiry has been submitted.';
        status.classList.add('success');
      } catch (error) {
        status.textContent = 'We could not submit your inquiry. Please try again or contact the business directly.';
        status.classList.add('error');
      } finally {
        submit.disabled = false; submit.removeAttribute('aria-busy');
      }
    });
  }
})();
