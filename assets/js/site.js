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

export function initSiteChrome(onLangChange) {
  let lang = getSavedLang();
  applyTranslations(lang);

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
      if (onLangChange) onLangChange(lang);
    });
  });

  // Staggered intersection reveals
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Lightbox bindings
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

  return () => lang;
}
