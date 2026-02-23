/* ============================================================
   PROFINANCE-SECOND — GENERAL.JS
   Lenis Smooth Scroll · GSAP Defaults · Navbar · Shared Utils
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────────────────
     0. DARK MODE TOGGLE
     ────────────────────────────────────────────────────────── */
  const themeToggle = document.querySelector('.theme-toggle');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pf-theme', theme);
    if (themeToggle) {
      themeToggle.innerHTML = theme === 'dark'
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-fill"></i>';
    }
  };
  // Init from localStorage or system preference
  const savedTheme = localStorage.getItem('pf-theme')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ──────────────────────────────────────────────────────────
     1. GSAP — REGISTER PLUGINS FIRST
     ────────────────────────────────────────────────────────── */
  gsap.registerPlugin(ScrollTrigger);


  /* ──────────────────────────────────────────────────────────
     2. LENIS SMOOTH SCROLL
     ────────────────────────────────────────────────────────── */
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });

  // Sync Lenis → GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Expose lenis globally for anchor scrolling
  window.__lenis = lenis;


  /* ──────────────────────────────────────────────────────────
     3. GLOBAL REVEAL-UP ANIMATION
     ────────────────────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal-up');
  if (revealElements.length) {
    revealElements.forEach((el) => {
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }


  /* ──────────────────────────────────────────────────────────
     4. NAVBAR SCROLL BEHAVIOUR
     ────────────────────────────────────────────────────────── */
  const navbar = document.querySelector('.navbar-main');
  if (navbar) {
    const toggleNavScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', toggleNavScroll, { passive: true });
    toggleNavScroll();
  }


  /* ──────────────────────────────────────────────────────────
     5. SMOOTH ANCHOR SCROLLING (Lenis-aware)
     ────────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
      }
    });
  });


  /* ──────────────────────────────────────────────────────────
     6. FOOTER — DYNAMIC YEAR
     ────────────────────────────────────────────────────────── */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  /* ──────────────────────────────────────────────────────────
     7. MOBILE NAV — CLOSE ON LINK CLICK
     ────────────────────────────────────────────────────────── */
  const navCollapse = document.querySelector('.navbar-collapse');
  if (navCollapse) {
    const navLinks = navCollapse.querySelectorAll('.nav-link:not(.nav-cta)');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }

});
