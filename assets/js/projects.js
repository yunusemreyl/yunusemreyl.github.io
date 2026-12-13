import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS, I18N } from './data.js';
import { initSiteChrome, refreshIcons, refreshScrollAnimations } from './site.js';

let currentLang = 'tr';
let currentFilter = 'all';
const selectedMediaIndex = { raas: 0, automarine: 0, omenspace: 0 };

function renderProjects(animateFilter = false) {
  const dict = I18N[currentLang] || I18N.tr;
  const stack = document.getElementById('flagshipStack');
  const archive = document.getElementById('archiveList');

  if (stack) {
    stack.innerHTML = Object.values(FLAGSHIP_PROJECTS).map((p, idx) => {
      const t = p[currentLang] || p.tr;
      const mIdx = selectedMediaIndex[p.id] || 0;
      const activeMedia = p.media[mIdx] || p.media[0];
      const hidden = currentFilter !== 'all' && p.cat !== currentFilter;

      const tabsHtml = p.media.map((m, i) => `
        <button type="button" class="switch-chip ${i === mIdx ? 'on' : ''}" data-proj="${p.id}" data-midx="${i}">
          ${dict[m.key] || m.key}
        </button>
      `).join('');

      const specsHtml = t.specs.map(([k, v]) => `
        <div class="spec-cell">
          <small>${k}</small>
          <strong>${v}</strong>
        </div>
      `).join('');

      const linksHtml = p.links.map((l) => {
        const external = l.url.startsWith('http');
        const cls = l.primary ? 'btn btn-primary btn-sm' : l.amber ? 'btn btn-amber btn-sm' : 'btn btn-sm';
        const iconName = l.primary && !external ? 'box' : (external ? 'external-link' : 'cpu');
        return `<a class="${cls}" href="${l.url}" ${external ? 'target="_blank" rel="noopener"' : ''}><i data-lucide="${iconName}"></i><span>${dict[l.key] || l.key}</span></a>`;
      }).join('');

      return `
        <article id="${p.id}" class="showcase-row ${hidden ? 'is-hidden' : ''}" ${animateFilter ? '' : `data-reveal data-delay="${idx * 70}"`}>
          <div class="media-box">
            <div class="media-stage ${activeMedia.contain ? 'contain' : ''}" data-zoom-src="${activeMedia.src}" data-zoom-cap="${t.shortTitle} — ${dict[activeMedia.key] || ''}">
              <img src="${activeMedia.src}" alt="${t.shortTitle}" loading="lazy">
              <span class="zoom-chip">${dict.zoomHint}</span>
            </div>
            <div class="media-switcher">${tabsHtml}</div>
          </div>
          <div class="showcase-info">
            <div class="badge-row">
              <span class="badge ${p.badgeClass}">${t.status}</span>
              <span class="badge">${t.meta}</span>
            </div>
            <h3>${t.title}</h3>
            <p>${t.desc}</p>
            <div class="spec-grid">${specsHtml}</div>
            <div class="action-row">${linksHtml}</div>
          </div>
        </article>
      `;
    }).join('');
  }

  if (archive) {
    archive.innerHTML = ARCHIVE_PROJECTS.map((item) => {
      const t = item[currentLang] || item.tr;
      const hidden = currentFilter !== 'all' && item.cat !== currentFilter;
      const tagsHtml = t.tags.map((tg) => `<span class="badge">${tg}</span>`).join('');
      const rightCol = item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener" class="btn btn-sm"><i data-lucide="external-link"></i><span>${dict.viewRepo}</span></a>`
        : (item.thumb
            ? `<button type="button" class="btn btn-sm" data-zoom-src="${item.thumb}" data-zoom-cap="${t.name}"><i data-lucide="image"></i><span>${dict.viewPhoto}</span></button>`
            : '');

      return `
        <div id="${item.id}" class="archive-row ${hidden ? 'is-hidden' : ''}">
          <div class="archive-meta">
            <strong>${t.name}</strong>
            <span>${t.meta}</span>
          </div>
          <div>
            <p class="archive-desc">${t.desc}</p>
            <div class="archive-tags">${tagsHtml}</div>
          </div>
          <div>${rightCol}</div>
        </div>
      `;
    }).join('');
  }

  refreshIcons();
  if (animateFilter && window.gsap) {
    window.gsap.fromTo(
      '.showcase-row:not(.is-hidden), .archive-row:not(.is-hidden)',
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' }
    );
  } else {
    refreshScrollAnimations(stack || document);
  }
}

const getLang = initSiteChrome((nextLang) => {
  currentLang = nextLang;
  renderProjects(false);
});
currentLang = getLang();
renderProjects(false);

document.querySelectorAll('.pill-btn[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter || 'all';
    document.querySelectorAll('.pill-btn[data-filter]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('on', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderProjects(true);
  });
});

document.addEventListener('click', (e) => {
  const chip = e.target.closest('.switch-chip[data-proj]');
  if (!chip) return;
  const pid = chip.dataset.proj;
  const midx = Number(chip.dataset.midx || 0);
  selectedMediaIndex[pid] = midx;
  renderProjects(false);
});
