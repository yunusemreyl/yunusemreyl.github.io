import { FLAGSHIP_PROJECTS, I18N } from './data.js';
import { initSiteChrome, refreshIcons } from './site.js';
import { HardwareViewer3D } from './viewer3d.js';
import { createMockupController } from './mockups.js';

const params = new URLSearchParams(window.location.search);
const initProj = FLAGSHIP_PROJECTS[params.get('project')] ? params.get('project') : 'raas';
const initInspectPcb = params.get('inspect') === 'pcb' && initProj === 'automarine';
const initRaasPhase = initProj === 'raas' ? params.get('phase') : null;

let currentLang = 'tr';
let currentProject = initProj;
let currentBenchTab = 'sim';
let pcbExtracted = initInspectPcb;
let lastRaasHudKey = '';

const stageEl = document.getElementById('viewerStage');
const hotspotLayerEl = document.getElementById('hotspotLayer');
const hotspotTitleEl = document.getElementById('hotspotTitle');
const hotspotDescEl = document.getElementById('hotspotDesc');
const simPaneEl = document.getElementById('simPane');
const galleryPaneEl = document.getElementById('galleryPane');
const extractBtn = document.getElementById('extractPcbBtn');
const pcbQuickWrap = document.getElementById('pcbQuickWrap');

const raasHudEl = document.getElementById('raasCommsHud');
const raasHudTitleEl = document.getElementById('raasHudTitle');
const raasDistChipEl = document.getElementById('raasDistChip');
const raasHudLinesEl = document.getElementById('raasHudLines');
const raasHudPlanEl = document.getElementById('raasHudPlan');

function updateRaasHud(tel) {
  if (!raasHudEl) return;
  const visible = currentProject === 'raas';
  raasHudEl.hidden = !visible;
  if (!visible || !tel) return;

  const dict = I18N[currentLang] || I18N.tr;
  const isConsensus = tel.phase !== 'approach';
  const hudKey = `${currentLang}|${tel.phase}|${tel.distCm}|${tel.stepIndex}`;

  if (raasHudTitleEl) raasHudTitleEl.textContent = dict.raasHudTitle;
  if (raasDistChipEl) {
    raasDistChipEl.textContent = `QR: ${tel.distCm} cm`;
    raasDistChipEl.classList.toggle('is-10cm', tel.distCm <= 12);
  }

  if (hudKey === lastRaasHudKey) return;
  lastRaasHudKey = hudKey;

  const lines = isConsensus
    ? [
        { id: 'RPi', text: dict.raasMsg1Neg, active: tel.phase === 'negotiate' ? tel.stepIndex === 0 : false },
        { id: 'R1', text: dict.raasMsg2Neg, active: tel.phase === 'negotiate' ? tel.stepIndex === 1 : (tel.phase === 'turn1' || tel.phase === 'shift') },
        { id: 'R3', text: dict.raasMsg3Neg, active: tel.phase === 'negotiate' ? tel.stepIndex === 2 : tel.phase === 'turn2' }
      ]
    : [
        { id: 'RPi', text: dict.raasMsg1Pre, active: tel.stepIndex === 0 },
        { id: 'R1', text: dict.raasMsg2Pre, active: tel.stepIndex === 1 },
        { id: 'R3', text: dict.raasMsg3Pre, active: tel.stepIndex === 2 }
      ];

  if (raasHudLinesEl) {
    raasHudLinesEl.innerHTML = lines.map((ln) => `
      <div class="raas-msg ${ln.active ? 'active' : ''}">
        <span class="raas-msg-id">${ln.id}</span>
        <span>${ln.text}</span>
      </div>
    `).join('');
  }

  if (raasHudPlanEl) {
    const planText =
      tel.phase === 'approach' ? dict.raasHudPlanApproach
        : tel.phase === 'negotiate' ? dict.raasHudPlanNegotiate
          : tel.phase === 'turn1' ? dict.raasHudPlanTurn1
            : tel.phase === 'shift' ? dict.raasHudPlanShift
              : tel.phase === 'turn2' ? dict.raasHudPlanTurn2
                : dict.raasHudPlanReturn;
    raasHudPlanEl.innerHTML = `<span>${planText}</span><span>${tel.headingDeg}°</span>`;
  }
}

let lastSpot = null;
let mockupCtrl = null;
const viewer = new HardwareViewer3D(
  stageEl,
  hotspotLayerEl,
  (spot) => {
    lastSpot = spot;
    if (!spot) return;
    const loc = spot[currentLang] || spot.tr;
    if (hotspotTitleEl) hotspotTitleEl.textContent = `${spot.id}. ${loc.title}`;
    if (hotspotDescEl) hotspotDescEl.textContent = loc.desc;
  },
  (projKey, tel) => {
    if (projKey === 'raas') {
      updateRaasHud(tel);
      if (mockupCtrl) mockupCtrl.updateRaasTelemetry(tel);
    }
  }
);

mockupCtrl = createMockupController(simPaneEl, (projKey, st) => {
  if (projKey === currentProject) {
    viewer.applyMockupState(st);
    if (projKey === 'automarine' && typeof st.pcbExtracted === 'boolean') {
      pcbExtracted = st.pcbExtracted;
      syncExtractButton();
    }
  }
});

function syncExtractButton() {
  if (!pcbQuickWrap || !extractBtn) return;
  const dict = I18N[currentLang] || I18N.tr;
  const show = currentProject === 'automarine';
  pcbQuickWrap.style.display = show ? 'block' : 'none';
  extractBtn.classList.toggle('on', pcbExtracted);
  extractBtn.setAttribute('aria-pressed', pcbExtracted ? 'true' : 'false');
  extractBtn.textContent = pcbExtracted ? dict.extractPcbOff : dict.extractPcbOn;
}

function renderPills() {
  const wrap = document.getElementById('projectPills');
  if (!wrap) return;
  const order = ['raas', 'automarine', 'omenspace'];
  wrap.innerHTML = order.map((key) => {
    const p = FLAGSHIP_PROJECTS[key];
    const t = p[currentLang] || p.tr;
    return `
      <button type="button" class="project-pill ${p.id === currentProject ? 'on' : ''}" data-at-proj="${p.id}">
        <span>${t.shortTitle}</span>
        <small>${t.meta}</small>
      </button>
    `;
  }).join('');
}

function renderBench() {
  const p = FLAGSHIP_PROJECTS[currentProject];
  const t = p[currentLang] || p.tr;
  const dict = I18N[currentLang] || I18N.tr;

  const titleEl = document.getElementById('benchTitle');
  const badgeEl = document.getElementById('benchBadge');
  const descEl = document.getElementById('benchDesc');
  const tagEl = document.getElementById('stageProjectTag');
  const specsEl = document.getElementById('benchSpecs');

  if (titleEl) titleEl.textContent = t.shortTitle;
  if (badgeEl) {
    badgeEl.className = `badge ${p.badgeClass}`;
    badgeEl.textContent = t.status;
  }
  if (descEl) descEl.textContent = t.benchDesc;
  if (tagEl) tagEl.textContent = t.shortTitle;
  if (specsEl) {
    specsEl.innerHTML = t.specs.map(([k, v]) => `
      <div class="spec-cell">
        <small>${k}</small>
        <strong>${v}</strong>
      </div>
    `).join('');
  }

  if (galleryPaneEl) {
    galleryPaneEl.innerHTML = p.media.map((m) => `
      <div class="gallery-card" data-zoom-src="${m.src}" data-zoom-cap="${t.shortTitle} — ${dict[m.key] || ''}">
        <img src="${m.src}" alt="${dict[m.key] || t.shortTitle}" loading="lazy">
        <span><span>${dict[m.key] || ''}</span><span class="mono">${dict.zoomHint}</span></span>
      </div>
    `).join('');
  }

  syncExtractButton();
  refreshIcons();
}

function selectProject(id, opts = {}) {
  if (!FLAGSHIP_PROJECTS[id]) return;
  currentProject = id;
  pcbExtracted = Boolean(opts.inspectPcb && id === 'automarine');
  lastRaasHudKey = '';

  const url = new URL(window.location.href);
  url.searchParams.set('project', id);
  if (pcbExtracted) url.searchParams.set('inspect', 'pcb');
  else url.searchParams.delete('inspect');
  if (id !== 'raas') url.searchParams.delete('phase');
  window.history.replaceState({}, '', url);

  const explodeRange = document.getElementById('explodeRange');
  const explodePct = document.getElementById('explodePct');
  if (explodeRange) explodeRange.value = '0';
  if (explodePct) explodePct.textContent = '0%';

  if (raasHudEl) raasHudEl.hidden = id !== 'raas';

  renderPills();
  renderBench();
  viewer.setProject(id, { inspectPcb: pcbExtracted, instantCamera: opts.instantCamera !== false });
  mockupCtrl.setAutomarinePcbExtracted(pcbExtracted);
  mockupCtrl.setProject(id);
  if (id === 'raas' && opts.raasPhase) {
    mockupCtrl.setRaasJump(opts.raasPhase);
  }
  syncExtractButton();
}

const getLang = initSiteChrome((nextLang) => {
  currentLang = nextLang;
  lastRaasHudKey = '';
  renderPills();
  renderBench();
  mockupCtrl.setLang(currentLang);
  if (currentProject === 'raas') {
    updateRaasHud(mockupCtrl.getState('raas').telemetry);
  }
  if (lastSpot && hotspotTitleEl && hotspotDescEl) {
    const loc = lastSpot[currentLang] || lastSpot.tr;
    hotspotTitleEl.textContent = `${lastSpot.id}. ${loc.title}`;
    hotspotDescEl.textContent = loc.desc;
  }
});

currentLang = getLang();
mockupCtrl.setLang(currentLang);
selectProject(initProj, {
  inspectPcb: initInspectPcb,
  raasPhase: initRaasPhase,
  instantCamera: true
});

document.addEventListener('click', (e) => {
  const pill = e.target.closest('.project-pill[data-at-proj]');
  if (!pill) return;
  selectProject(pill.dataset.atProj, { inspectPcb: false, instantCamera: false });
});

document.querySelectorAll('.bench-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    currentBenchTab = tab.dataset.benchTab;
    document.querySelectorAll('.bench-tab').forEach((t) => t.classList.toggle('on', t === tab));
    if (simPaneEl) simPaneEl.style.display = currentBenchTab === 'sim' ? 'block' : 'none';
    if (galleryPaneEl) galleryPaneEl.style.display = currentBenchTab === 'gallery' ? 'grid' : 'none';
  });
});

if (extractBtn) {
  extractBtn.addEventListener('click', () => {
    if (currentProject !== 'automarine') return;
    pcbExtracted = !pcbExtracted;
    viewer.setPcbExtracted(pcbExtracted);
    mockupCtrl.setAutomarinePcbExtracted(pcbExtracted);
    syncExtractButton();
  });
}

const explodeRange = document.getElementById('explodeRange');
const explodePct = document.getElementById('explodePct');
if (explodeRange) {
  explodeRange.addEventListener('input', () => {
    const v = Number(explodeRange.value || 0);
    if (explodePct) explodePct.textContent = `${v}%`;
    viewer.setExplode(v / 100);
  });
}

document.getElementById('orbLeftBtn')?.addEventListener('click', () => viewer.nudgeOrbit(0.32));
document.getElementById('orbRightBtn')?.addEventListener('click', () => viewer.nudgeOrbit(-0.32));
document.getElementById('zoomInBtn')?.addEventListener('click', () => viewer.zoomStep(0.84));
document.getElementById('zoomOutBtn')?.addEventListener('click', () => viewer.zoomStep(1.18));

const wireBtn = document.getElementById('wireBtn');
wireBtn?.addEventListener('click', () => {
  const next = wireBtn.getAttribute('aria-pressed') !== 'true';
  wireBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
  wireBtn.classList.toggle('on', next);
  viewer.applyWireframe(next);
});

const motionBtn = document.getElementById('motionBtn');
motionBtn?.addEventListener('click', () => {
  const next = motionBtn.getAttribute('aria-pressed') !== 'true';
  motionBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
  motionBtn.classList.toggle('on', next);
  viewer.setMotion(next);
});

document.getElementById('reset3dBtn')?.addEventListener('click', () => {
  pcbExtracted = false;
  if (explodeRange) explodeRange.value = '0';
  if (explodePct) explodePct.textContent = '0%';
  viewer.resetView();
  mockupCtrl.setAutomarinePcbExtracted(false);
  syncExtractButton();
});
