import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS, I18N } from './data.js';
import { initSiteChrome } from './site.js';

let currentLang = 'tr';
let currentFilter = 'all';
const selectedMediaIndex = { automarine: 0, raas: 0, omenspace: 0 };

function renderProjects() {
  const dict = I18N[currentLang] || I18N.tr;
  const stack = document.getElementById('flagshipStack');
  const archive = document.getElementById('archiveList');

  if (stack) {
    stack.innerHTML = Object.values(FLAGSHIP_PROJECTS).map((p) => {
      const t = p[currentLang] || p.tr;
      const mIdx = selectedMediaIndex[p.id] || 0;
      const activeMedia = p.media[mIdx] || p.media[0];
      const hidden = currentFilter !== 'all' && p.cat !== currentFilter;

      const tabsHtml = p.media.map((m, idx) => `
        <button type="button" class="switch-chip ${idx === mIdx ? 'on' : ''}" data-proj="${p.id}" data-midx="${idx}">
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
        return `<a class="${cls}" href="${l.url}" ${external ? 'target="_blank" rel="noopener"' : ''}>${dict[l.key] || l.key}</a>`;
      }).join('');

      return `
        <article id="${p.id}" class="showcase-row ${hidden ? 'is-hidden' : ''}">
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
        ? `<a href="${item.url}" target="_blank" rel="noopener" class="btn btn-sm">${dict.viewRepo}</a>`
        : (item.thumb
            ? `<button type="button" class="btn btn-sm" data-zoom-src="${item.thumb}" data-zoom-cap="${t.name}">DIY Drone →</button>`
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
}

const getLang = initSiteChrome((nextLang) => {
  currentLang = nextLang;
  renderProjects();
});
currentLang = getLang();
renderProjects();

document.querySelectorAll('.pill-btn[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter || 'all';
    document.querySelectorAll('.pill-btn[data-filter]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('on', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderProjects();
  });
});

document.addEventListener('click', (e) => {
  const chip = e.target.closest('.switch-chip[data-proj]');
  if (!chip) return;
  const pid = chip.dataset.proj;
  const midx = Number(chip.dataset.midx || 0);
  selectedMediaIndex[pid] = midx;
  renderProjects();
});
