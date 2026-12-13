import { I18N } from './data.js';

export function getSavedLang() {
  const saved = localStorage.getItem('yey-lang');
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : 'tr';
}

export function applyTranslations(lang) {
  const dict = I18N[lang] || I18N.tr;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach((el) => {
    const key = el.getAttribute('data-i');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i-html]').forEach((el) => {
    const key = el.getAttribute('data-i-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
}

export function openLightbox(src, caption) {
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCap');
  if (!box || !img) return;
  img.src = src;
  img.alt = caption || '';
  if (cap) cap.textContent = caption || '';
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  const box = document.getElementById('lightbox');
  if (!box) return;
  box.classList.remove('open');
  document.body.style.overflow = '';
}

export function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

export function refreshScrollAnimations(scope = document) {
  const root = scope && typeof scope.querySelectorAll === 'function' ? scope : document;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;

  const lineInners = Array.from(root.querySelectorAll('.line-inner:not([data-gsap-done])'));
  const heroItems = Array.from(root.querySelectorAll('[data-hero-anim]:not([data-gsap-done])'));
  const revealItems = Array.from(root.querySelectorAll('[data-reveal]:not([data-gsap-done])'));
  const rules = Array.from(root.querySelectorAll('.rule-draw:not([data-gsap-done])'));

  if (!gsap || reduce) {
    [...lineInners, ...heroItems, ...revealItems, ...rules].forEach((el) => {
      el.dataset.gsapDone = '1';
      el.style.opacity = '';
      el.style.transform = '';
    });
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  if (lineInners.length) {
    lineInners.forEach((el) => {
      el.dataset.gsapDone = '1';
    });
    gsap.fromTo(
      lineInners,
      { yPercent: 105 },
      { yPercent: 0, duration: 0.78, stagger: 0.08, ease: 'power4.out', clearProps: 'transform' }
    );
  }

  if (heroItems.length) {
    heroItems.forEach((el) => {
      el.dataset.gsapDone = '1';
    });
    gsap.fromTo(
      heroItems,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }

  if (revealItems.length) {
    if (window.ScrollTrigger) {
      revealItems.forEach((el) => {
        el.dataset.gsapDone = '1';
        const delaySec = Number(el.dataset.delay || 0) / 1000;
        gsap.fromTo(
          el,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            delay: delaySec,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true
            }
          }
        );
      });
    } else {
      revealItems.forEach((el) => {
        el.dataset.gsapDone = '1';
      });
      gsap.fromTo(
        revealItems,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  if (rules.length) {
    if (window.ScrollTrigger) {
      rules.forEach((r) => {
        r.dataset.gsapDone = '1';
        gsap.fromTo(
          r,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: r, start: 'top 94%', once: true }
          }
        );
      });
    } else {
      rules.forEach((r) => {
        r.dataset.gsapDone = '1';
      });
    }
  }
}

export function initSiteChrome(onLangChange) {
  let lang = getSavedLang();
  applyTranslations(lang);
  refreshIcons();

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;

  // Lenis inertial smooth scroll synced with GSAP ScrollTrigger
  if (window.Lenis && !reduce) {
    const lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // Reading progress hairline
  const bar = document.getElementById('scrollProgress');
  if (bar) {
    let ticking = false;
    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
    updateProgress();
  }

  // Mobile drawer
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Language switcher
  const langBtns = document.querySelectorAll('.lang-btn');
  const syncLangButtons = (l) => {
    langBtns.forEach((b) => b.classList.toggle('on', b.dataset.lang === l));
  };
  syncLangButtons(lang);

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!next || !I18N[next] || next === lang) return;
      lang = next;
      localStorage.setItem('yey-lang', lang);
      syncLangButtons(lang);
      applyTranslations(lang);
      refreshIcons();
      refreshScrollAnimations(document);
      if (onLangChange) onLangChange(lang);
    });
  });

  // Lightbox bindings (present on projects & atelier)
  const box = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  if (box) {
    box.addEventListener('click', (e) => {
      if (e.target === box) closeLightbox();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  document.addEventListener('click', (e) => {
    const zoomTarget = e.target.closest('[data-zoom-src]');
    if (zoomTarget) {
      openLightbox(zoomTarget.dataset.zoomSrc, zoomTarget.dataset.zoomCap || '');
    }
  });

  // Bento card pointer sheen tracking
  if (!reduce) {
    document.querySelectorAll('.bento-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }

  refreshScrollAnimations(document);
  return () => lang;
}
