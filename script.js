// =========================================================
// BANDANA SAHU — QA ENGINEER PORTFOLIO — script.js
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- profile photo fallback ---------- */
  const profileImg = document.getElementById('profileImg');
  const avatarFallback = document.getElementById('avatarFallback');
  if (profileImg && avatarFallback) {
    profileImg.addEventListener('error', () => {
      profileImg.hidden = true;
      avatarFallback.hidden = false;
    });
  }

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- scrollspy ---------- */
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- back to top ---------- */
  const toTopBtn = document.getElementById('toTop');
  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- animated stat counters ---------- */
  const statEls = document.querySelectorAll('.stat-card__num');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const isDecimal = target % 1 !== 0;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = (isDecimal ? value.toFixed(1) : Math.round(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };

    if (prefersReducedMotion) {
      el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
    } else {
      requestAnimationFrame(step);
    }
  };

  /* ---------- reveal on scroll: stat counters + strength bars ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains('stat-card__num')) {
          animateCount(entry.target);
        }
        if (entry.target.classList.contains('strength__bar')) {
          const bar = entry.target.querySelector('span');
          if (bar) bar.classList.add('is-visible');
        }
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  statEls.forEach((el) => revealObserver.observe(el));
  document.querySelectorAll('.strength__bar').forEach((el) => revealObserver.observe(el));

  /* ---------- contact form: hand off to mailto ---------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      const body = `From: ${name} (${email})%0D%0A%0D%0A${encodeURIComponent(message)}`;
      const mailto = `mailto:bandanasahupolasara@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${body}`;

      window.location.href = mailto;
      if (formNote) formNote.textContent = 'Opening your email app now — send it to reach me directly.';
    });
  }
});
