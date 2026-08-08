// ---- Theme toggle (light / dark) ----
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  function updateIcons() {
    const isDark = root.classList.contains('dark');
    sunIcon.classList.toggle('hidden', isDark);
    moonIcon.classList.toggle('hidden', !isDark);
  }

  updateIcons();

  toggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcons();
  });

  // Respect system changes if the user hasn't chosen a theme manually
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (localStorage.getItem('theme')) return; // user already made an explicit choice
    root.classList.toggle('dark', e.matches);
    updateIcons();
  });
})();

// ---- Mobile menu ----
(function () {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    btn.querySelector('span').textContent = isHidden ? 'close' : 'menu';
  });

  // Close mobile menu after clicking a link
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.querySelector('span').textContent = 'menu';
    });
  });
})();

// ---- Privacy Policy modal ----
(function () {
  const modal = document.getElementById('privacy-modal');
  if (!modal) return; // page has no modal (e.g. standalone privacy-policy.html)

  const backdrop = document.getElementById('privacy-modal-backdrop');
  const panel = document.getElementById('privacy-modal-panel');
  const closeBtn = document.getElementById('privacy-modal-close');
  const closeFooterBtn = document.getElementById('privacy-modal-close-btn');
  const openLinks = document.querySelectorAll('a[href="/privacy-policy"], a[href="privacy-policy.html"]');

  let lastFocused = null;

  function getFocusable() {
    return panel.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
  }

  function openModal(e) {
    if (e) e.preventDefault();
    lastFocused = document.activeElement;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    backdrop.classList.remove('animate-modal-backdrop');
    panel.classList.remove('animate-modal-panel');
    // restart animation on repeat opens
    void backdrop.offsetWidth;
    backdrop.classList.add('animate-modal-backdrop');
    panel.classList.add('animate-modal-panel');
    document.body.style.overflow = 'hidden';
    const focusables = getFocusable();
    if (focusables.length) focusables[0].focus();
    document.addEventListener('keydown', onKeydown);
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(getFocusable());
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  openLinks.forEach((link) => link.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  closeFooterBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
})();

// ---- Scroll-reveal animations ----
(function () {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
})();
