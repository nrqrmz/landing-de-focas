(() => {
  'use strict';

  // ========== THEME TOGGLE ==========
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const STORAGE_KEY = 'lumen-theme';

  const getInitialTheme = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  };

  applyTheme(getInitialTheme());

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ========== CAROUSEL ==========
  const track = document.getElementById('carouselTrack');
  const slides = track.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');

  let currentIndex = 0;
  const total = slides.length;
  const AUTOPLAY_MS = 5000;
  let autoplayTimer = null;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Ir a foto ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('button');

  const update = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  };

  const goTo = (i) => {
    currentIndex = (i + total) % total;
    update();
    restartAutoplay();
  };

  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Touch swipe
  let touchStartX = 0;
  let touchEndX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) > 50) (delta < 0 ? next : prev)();
  }, { passive: true });

  // Autoplay
  const startAutoplay = () => {
    autoplayTimer = setInterval(next, AUTOPLAY_MS);
  };
  const stopAutoplay = () => clearInterval(autoplayTimer);
  const restartAutoplay = () => { stopAutoplay(); startAutoplay(); };

  const carouselEl = document.querySelector('.carousel');
  carouselEl.addEventListener('mouseenter', stopAutoplay);
  carouselEl.addEventListener('mouseleave', startAutoplay);

  // Pause when tab is hidden
  document.addEventListener('visibilitychange', () => {
    document.hidden ? stopAutoplay() : startAutoplay();
  });

  startAutoplay();

  // ========== CONTACT FORM ==========
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();

    if (!name || !email) {
      status.textContent = 'Por favor completa nombre y correo.';
      status.classList.add('error');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      status.textContent = 'El correo no parece válido.';
      status.classList.add('error');
      return;
    }

    // Como es estática (GitHub Pages), simulamos el envío.
    // Cuando quieras conectar a Formspree/EmailJS, reemplaza este bloque.
    status.textContent = `¡Gracias, ${name}! Te contactaremos a ${email} muy pronto.`;
    status.classList.add('success');
    form.reset();
  });

  // ========== FOOTER YEAR ==========
  document.getElementById('year').textContent = new Date().getFullYear();
})();
