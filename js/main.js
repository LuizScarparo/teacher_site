document.addEventListener('DOMContentLoaded', () => {

  /* ================================================
     THEME TOGGLE (moon / sun)
  ================================================ */
  const toggle = document.querySelector('.nav-toggle');

  function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    if (toggle) {
      const icon = dark ? 'sun' : 'moon';
      toggle.innerHTML = `<i data-lucide="${icon}" style="width:14px;height:14px;"></i>`;
      toggle.setAttribute('aria-label', dark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }

  // Restore saved preference (default: light)
  const savedTheme = localStorage.getItem('theme');
  applyTheme(savedTheme === 'dark');

  if (toggle) {
    toggle.addEventListener('click', () => {
      applyTheme(!document.body.classList.contains('dark'));
    });
  }

  /* ================================================
     LUCIDE ICONS
  ================================================ */
  if (typeof lucide !== 'undefined') lucide.createIcons();

  /* ================================================
     CAROUSEL
     Fixes the non-functional arrow buttons by wiring
     them to the scroll position of their track.
  ================================================ */
  function initCarousel(trackId, prevId, nextId) {
    const track = document.getElementById(trackId);
    const prev  = document.getElementById(prevId);
    const next  = document.getElementById(nextId);
    if (!track || !prev || !next) return;

    const step = () => {
      const card = track.querySelector('.carousel-card');
      return (card ? card.offsetWidth : 268) + 14; // card width + gap
    };

    prev.addEventListener('click', () => {
      track.scrollBy({ left: -(step() * 2), behavior: 'smooth' });
    });

    next.addEventListener('click', () => {
      track.scrollBy({ left: step() * 2, behavior: 'smooth' });
    });
  }

  initCarousel('services-track', 'services-prev', 'services-next');

  /* ================================================
     SCROLL REVEAL (Intersection Observer)
     Adds .visible to .reveal / .reveal-left elements
     as they enter the viewport, triggering CSS transitions.
  ================================================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('visible');
          revealObserver.unobserve(target); // animate once
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => {
    revealObserver.observe(el);
  });

  /* ================================================
     SMOOTH SCROLL — NAV ANCHOR LINKS
  ================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id     = link.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.querySelector('nav')?.offsetHeight ?? 56;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
