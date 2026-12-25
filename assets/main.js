// Maison Belle — vanilla JS for static site
(function(){
  const text = document.body.dataset;
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.menu-toggle');

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });

  // Reveal on scroll
  const blocks = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -60px' });
    blocks.forEach(el => io.observe(el));
  } else {
    blocks.forEach(el => el.classList.add('in'));
  }

  // Instagram and WhatsApp have no real account behind them on this sample site
  let hideToast;
  document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', () => {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.innerHTML = '<strong></strong><span></span>';
      document.body.appendChild(t);
    }
    t.querySelector('strong').textContent = text.title;
    t.querySelector('span').textContent = text[b.dataset.demo];
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(hideToast);
    hideToast = setTimeout(() => t.classList.remove('show'), 5000);
  }));

  // Booking form: a sample, so nothing is sent or stored
  const form = document.getElementById('booking-form');
  if (form) {
    const date = form.elements.date;
    const pad = n => String(n).padStart(2, '0');
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const min = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    date.min = min;
    const check = () => {
      const day = date.value ? new Date(date.value + 'T12:00').getDay() : -1;
      date.setCustomValidity(date.value && date.value < min ? text.past : (day === 0 || day === 1) ? text.closed : '');
    };
    date.addEventListener('input', check);
    const wanted = Number(new URLSearchParams(location.search).get('s'));
    if (wanted > 0 && wanted < form.elements.service.options.length) form.elements.service.selectedIndex = wanted;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const box = form.querySelector('.form-result');
      box.innerHTML = '<strong></strong><span></span>';
      box.querySelector('strong').textContent = text.ok.replace('{name}', form.elements.name.value.trim().split(/\s+/)[0]);
      box.querySelector('span').textContent = text.okt;
      form.reset();
      box.focus();
    });
  }
})();
