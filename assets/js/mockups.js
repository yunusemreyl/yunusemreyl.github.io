export function createMockupController(containerEl, onStateChange) {
  let activeKey = 'automarine';
  let activeLang = 'tr';
  let raasRaf = 0;

  const TXT = {
    tr: {
      portEsc: 'İskele İtici ESC (24V)',
      stbdEsc: 'Sancak İtici ESC (24V)',
      navBuck: '12V GNSS / Sensör Hattı',
      thrust: 'İtici Güç Yükü',
      seal: 'IP67 Gövde Sızdırmazlığı: Kuru / Sağlıklı',
      busDraw: 'Toplam Güç Çekişi',
      raasHint: 'Hücrelere tıklayarak engel ekleyin; görev dağılımı 3D sahneyi günceller.',
      allocate: 'Görev Dağıt',
      resetGrid: 'Sıfırla',
      coverage: 'Alan Kapsama',
      omenSyncSys: 'Sistem PM',
      omenSyncBat: 'Pil Eco',
      omenFan: 'Fan Hedefi',
      omenCake: 'CAKE Gecikme Azaltma',
      omenRgb: 'Klavye / Lightbar RGB Rengi',
      droneThr: 'Gaz (Throttle)',
      dronePitch: 'Yunuslama (Pitch)',
      droneRoll: 'Yatış (Roll)',
      droneMotors: 'ESP32 PWM Motor Mikseri',
      aoDisplay: 'Ekranı Uyanık Tut (ES_DISPLAY_REQUIRED)',
      aoSystem: 'Sistem Uykusunu Engelle (ES_SYSTEM_REQUIRED)',
      aoPreset: 'Zamanlayıcı Önayar',
      aoIndef: 'Süresiz',
      aoStat: 'Rust Arka Plan · %0.0 CPU · 0.7 MB RAM'
    },
    en: {
      portEsc: 'Port Thruster ESC (24V)',
      stbdEsc: 'Starboard Thruster ESC (24V)',
      navBuck: '12V GNSS / Sensor Rail',
      thrust: 'Thruster Duty Load',
      seal: 'IP67 Enclosure Seal: Dry / Nominal',
      busDraw: 'Total Bus Draw',
      raasHint: 'Click cells to place obstacles; task allocation drives the 3D robots.',
      allocate: 'Allocate Tasks',
      resetGrid: 'Reset',
      coverage: 'Area Coverage',
      omenSyncSys: 'System PM',
      omenSyncBat: 'Battery Eco',
      omenFan: 'Fan Target',
      omenCake: 'CAKE Lag Reduction',
      omenRgb: 'Per-Key / Lightbar RGB Color',
      droneThr: 'Throttle',
      dronePitch: 'Pitch',
      droneRoll: 'Roll',
      droneMotors: 'ESP32 PWM Motor Mixer',
      aoDisplay: 'Keep Display Awake (ES_DISPLAY_REQUIRED)',
      aoSystem: 'Prevent System Sleep (ES_SYSTEM_REQUIRED)',
      aoPreset: 'Timer Preset',
      aoIndef: 'Indefinite',
      aoStat: 'Rust Tray · 0.0% CPU · 0.7 MB RAM'
    },
    de: {
      portEsc: 'Backbord-ESC (24V)',
      stbdEsc: 'Steuerbord-ESC (24V)',
      navBuck: '12V GNSS / Sensoren',
      thrust: 'Antriebslast',
      seal: 'IP67-Dichtung: Trocken / OK',
      busDraw: 'Gesamtverbrauch',
      raasHint: 'Zellen anklicken für Hindernisse; Zuweisung steuert das 3D-Modell.',
      allocate: 'Zuweisen',
      resetGrid: 'Zurücksetzen',
      coverage: 'Abdeckung',
      omenSyncSys: 'System PM',
      omenSyncBat: 'Akku-Eco',
      omenFan: 'Lüfterziel',
      omenCake: 'CAKE Latenzreduktion',
      omenRgb: 'RGB-Farbe (Tastatur & Leiste)',
      droneThr: 'Schub',
      dronePitch: 'Nicken (Pitch)',
      droneRoll: 'Rollen (Roll)',
      droneMotors: 'ESP32 PWM-Motormixer',
      aoDisplay: 'Bildschirm aktiv (ES_DISPLAY_REQUIRED)',
      aoSystem: 'Ruhezustand sperren (ES_SYSTEM_REQUIRED)',
      aoPreset: 'Timer-Vorgabe',
      aoIndef: 'Unbegrenzt',
      aoStat: 'Rust Tray · 0,0% CPU · 0,7 MB RAM'
    }
  };

  const t = (k) => (TXT[activeLang] || TXT.tr)[k] || k;

  const state = {
    automarine: { port: true, stbd: true, nav: true, throttle: 48 },
    raas: {
      cols: 10,
      rows: 6,
      obstacles: new Set(['3,2', '6,3']),
      visited: new Set(),
      running: true,
      robots: [
        { id: 1, x: 0.2, y: 0.68, theta: 0.4, color: '#f97316', targetX: 0.22, targetY: 0.3 },
        { id: 2, x: 0.52, y: 0.28, theta: -0.6, color: '#22c55e', targetX: 0.5, targetY: 0.75 },
        { id: 3, x: 0.82, y: 0.62, theta: 2.1, color: '#0ea5e9', targetX: 0.84, targetY: 0.28 }
      ]
    },
    omenspace: { mode: 'balanced', sysSync: true, batSync: false, fanRpm: 3100, cake: true, rgbHex: '#ff234f' },
    microdrone: { throttle: 56, pitch: 4, roll: -3 },
    alwayson: { display: true, system: true, preset: 'indef' }
  };

  function stopLoops() {
    if (raasRaf) {
      cancelAnimationFrame(raasRaf);
      raasRaf = 0;
    }
  }

  function renderAutomarine() {
    const s = state.automarine;
    const baseNav = s.nav ? 18 : 0;
    const portW = s.port ? Math.round(18 + (s.throttle / 100) * 185) : 0;
    const stbdW = s.stbd ? Math.round(18 + (s.throttle / 100) * 185) : 0;
    const totalW = baseNav + portW + stbdW;
    const amps = (totalW / 24.4).toFixed(1);

    containerEl.innerHTML = `
      <div class="mk-panel">
        <div class="mk-row" style="margin-bottom:8px">
          <span class="mono" style="font-size:12px;color:var(--ok)">${t('seal')}</span>
          <span class="badge badge-ok">24.4 V LiPo</span>
        </div>
        <div class="mk-grid-2">
          <div><span style="font-size:12px;color:var(--ink-3)">${t('busDraw')}</span><div class="mono" style="font-size:20px;font-weight:700">${totalW} W <small style="font-size:12px;color:var(--ink-2)">(${amps} A)</small></div></div>
          <div><span style="font-size:12px;color:var(--ink-3)">PDB Port / Stbd</span><div class="mono" style="font-size:14px">${portW}W / ${stbdW}W</div></div>
        </div>
      </div>
      <div style="display:grid;gap:8px">
        <button type="button" class="mk-toggle ${s.port ? 'on' : ''}" data-rail="port"><span>${t('portEsc')}</span><span class="mk-led"></span></button>
        <button type="button" class="mk-toggle ${s.stbd ? 'on' : ''}" data-rail="stbd"><span>${t('stbdEsc')}</span><span class="mk-led"></span></button>
        <button type="button" class="mk-toggle ${s.nav ? 'on' : ''}" data-rail="nav"><span>${t('navBuck')}</span><span class="mk-led"></span></button>
      </div>
      <div class="mk-panel mk-slider-wrap">
        <label for="autoThrust"><span>${t('thrust')}</span><span class="mono">${s.throttle}%</span></label>
        <input id="autoThrust" type="range" min="0" max="100" value="${s.throttle}">
      </div>
    `;
    containerEl.querySelectorAll('[data-rail]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.rail;
        s[k] = !s[k];
        renderAutomarine();
        onStateChange('automarine', s);
      });
    });
    containerEl.querySelector('#autoThrust').addEventListener('input', (e) => {
      s.throttle = Number(e.target.value);
      renderAutomarine();
      onStateChange('automarine', s);
    });
    onStateChange('automarine', s);
  }

  function renderRaas() {
    const s = state.raas;
    const totalCells = s.cols * s.rows - s.obstacles.size;
    const pct = totalCells > 0 ? Math.min(100, Math.round((s.visited.size / totalCells) * 100)) : 0;

    containerEl.innerHTML = `
      <p style="font-size:12px;color:var(--ink-2)">${t('raasHint')}</p>
      <canvas id="raasCam" class="raas-canvas" width="480" height="300"></canvas>
      <div class="mk-panel">
        <div class="mk-row" style="margin-bottom:6px">
          <span style="font-size:12px;font-weight:600">${t('coverage')}</span>
          <span class="mono" id="raasPct" style="font-size:13px;color:var(--ok)">${pct}%</span>
        </div>
        <div class="mk-bar"><i id="raasBar" style="width:${pct}%;background:var(--ok)"></i></div>
      </div>
      <div class="mk-grid-2">
        <button type="button" id="raasAlloc" class="btn btn-primary">${t('allocate')}</button>
        <button type="button" id="raasReset" class="btn">${t('resetGrid')}</button>
      </div>
    `;

    const canvas = containerEl.querySelector('#raasCam');
    const ctx = canvas.getContext('2d');
    const pctEl = containerEl.querySelector('#raasPct');
    const barEl = containerEl.querySelector('#raasBar');

    canvas.addEventListener('click', (ev) => {
      const r = canvas.getBoundingClientRect();
      const gx = Math.floor(((ev.clientX - r.left) / r.width) * s.cols);
      const gy = Math.floor(((ev.clientY - r.top) / r.height) * s.rows);
      const key = `${gx},${gy}`;
      if (s.obstacles.has(key)) s.obstacles.delete(key);
      else s.obstacles.add(key);
    });

    containerEl.querySelector('#raasAlloc').addEventListener('click', () => {
      s.running = !s.running;
    });
    containerEl.querySelector('#raasReset').addEventListener('click', () => {
      s.visited.clear();
      s.obstacles = new Set(['3,2', '6,3']);
    });

    const step = () => {
      if (activeKey !== 'raas') return;
      if (s.running) {
        s.robots.forEach((bot, idx) => {
          const dx = bot.targetX - bot.x;
          const dy = bot.targetY - bot.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 0.04) {
            const bandMin = idx / 3 + 0.06;
            const bandMax = (idx + 1) / 3 - 0.06;
            bot.targetX = bandMin + Math.random() * (bandMax - bandMin);
            bot.targetY = 0.12 + Math.random() * 0.76;
          } else {
            bot.theta = Math.atan2(dy, dx);
            bot.x += (dx / dist) * 0.0045;
            bot.y += (dy / dist) * 0.0045;
          }
          const gx = Math.min(s.cols - 1, Math.max(0, Math.floor(bot.x * s.cols)));
          const gy = Math.min(s.rows - 1, Math.max(0, Math.floor(bot.y * s.rows)));
          if (!s.obstacles.has(`${gx},${gy}`)) s.visited.add(`${gx},${gy}`);
        });
        onStateChange('raas', s);
      }

      ctx.fillStyle = '#070b12';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cw = canvas.width / s.cols;
      const ch = canvas.height / s.rows;
      for (let gx = 0; gx < s.cols; gx++) {
        for (let gy = 0; gy < s.rows; gy++) {
          const k = `${gx},${gy}`;
          if (s.obstacles.has(k)) {
            ctx.fillStyle = '#334155';
            ctx.fillRect(gx * cw + 2, gy * ch + 2, cw - 4, ch - 4);
          } else if (s.visited.has(k)) {
            ctx.fillStyle = 'rgba(34, 197, 94, 0.18)';
            ctx.fillRect(gx * cw + 1, gy * ch + 1, cw - 2, ch - 2);
          }
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
          ctx.strokeRect(gx * cw, gy * ch, cw, ch);
        }
      }
      s.robots.forEach((bot) => {
        const px = bot.x * canvas.width;
        const py = bot.y * canvas.height;
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 2;
        ctx.strokeRect(px - 14, py - 14, 28, 28);
        ctx.fillStyle = bot.color;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`#${bot.id}`, px + 17, py + 4);
      });

      const denom = Math.max(1, s.cols * s.rows - s.obstacles.size);
      const curPct = Math.min(100, Math.round((s.visited.size / denom) * 100));
      pctEl.textContent = `${curPct}%`;
      barEl.style.width = `${curPct}%`;
      raasRaf = requestAnimationFrame(step);
    };
    raasRaf = requestAnimationFrame(step);
  }

  function renderOmenSpace() {
    const s = state.omenspace;
    const colors = ['#ff234f', '#38bdf8', '#22c55e', '#f97316', '#a855f7'];
    containerEl.innerHTML = `
      <div class="mk-panel">
        <div class="mk-row" style="margin-bottom:10px">
          <strong style="font-size:13px">Performance Modes</strong>
          <div style="display:flex;gap:6px">
            <button type="button" class="pill-btn ${s.sysSync ? 'on' : ''}" data-sync="sysSync" style="min-height:36px;padding:4px 10px;font-size:12px">${t('omenSyncSys')}</button>
            <button type="button" class="pill-btn ${s.batSync ? 'on' : ''}" data-sync="batSync" style="min-height:36px;padding:4px 10px;font-size:12px">${t('omenSyncBat')}</button>
          </div>
        </div>
        <div class="mk-grid-3">
          ${['eco', 'balanced', 'performance'].map((m) => `
            <button type="button" class="pill-btn ${s.mode === m ? 'on' : ''}" data-omode="${m}" style="text-transform:capitalize">${m}</button>
          `).join('')}
        </div>
      </div>
      <div class="mk-panel mk-slider-wrap">
        <label for="omenFanRange"><span>${t('omenFan')}</span><span class="mono">${s.fanRpm} RPM</span></label>
        <input id="omenFanRange" type="range" min="1800" max="6000" step="100" value="${s.fanRpm}">
      </div>
      <div class="mk-panel">
        <div style="font-size:12px;color:var(--ink-2);margin-bottom:8px">${t('omenRgb')}</div>
        <div class="swatch-row">
          ${colors.map((c) => `<button type="button" class="swatch-btn ${s.rgbHex === c ? 'on' : ''}" data-hex="${c}" style="background:${c}" aria-label="RGB ${c}"></button>`).join('')}
        </div>
      </div>
      <button type="button" class="mk-toggle ${s.cake ? 'on' : ''}" id="omenCakeBtn"><span>${t('omenCake')}</span><span class="mk-led"></span></button>
    `;
    containerEl.querySelectorAll('[data-sync]').forEach((b) => {
      b.addEventListener('click', () => {
        s[b.dataset.sync] = !s[b.dataset.sync];
        renderOmenSpace();
      });
    });
    containerEl.querySelectorAll('[data-omode]').forEach((b) => {
      b.addEventListener('click', () => {
        s.mode = b.dataset.omode;
        s.fanRpm = s.mode === 'eco' ? 2100 : s.mode === 'balanced' ? 3100 : 4900;
        renderOmenSpace();
        onStateChange('omenspace', s);
      });
    });
    containerEl.querySelector('#omenFanRange').addEventListener('input', (e) => {
      s.fanRpm = Number(e.target.value);
      renderOmenSpace();
      onStateChange('omenspace', s);
    });
    containerEl.querySelectorAll('[data-hex]').forEach((b) => {
      b.addEventListener('click', () => {
        s.rgbHex = b.dataset.hex;
        renderOmenSpace();
        onStateChange('omenspace', s);
      });
    });
    containerEl.querySelector('#omenCakeBtn').addEventListener('click', () => {
      s.cake = !s.cake;
      renderOmenSpace();
    });
    onStateChange('omenspace', s);
  }

  function renderMicrodrone() {
    const s = state.microdrone;
    const m1 = Math.max(1000, Math.min(2000, Math.round(1100 + s.throttle * 7 + s.pitch * 4 - s.roll * 4)));
    const m2 = Math.max(1000, Math.min(2000, Math.round(1100 + s.throttle * 7 + s.pitch * 4 + s.roll * 4)));
    const m3 = Math.max(1000, Math.min(2000, Math.round(1100 + s.throttle * 7 - s.pitch * 4 - s.roll * 4)));
    const m4 = Math.max(1000, Math.min(2000, Math.round(1100 + s.throttle * 7 - s.pitch * 4 + s.roll * 4)));

    containerEl.innerHTML = `
      <svg class="horizon-svg" viewBox="0 0 320 140" aria-hidden="true">
        <g transform="translate(160,70) rotate(${s.roll}) translate(0,${s.pitch * 1.4})">
          <rect x="-240" y="-200" width="480" height="200" fill="#0c2944"/>
          <rect x="-240" y="0" width="480" height="200" fill="#2d1a0b"/>
          <line x1="-240" y1="0" x2="240" y2="0" stroke="#38bdf8" stroke-width="2"/>
        </g>
        <path d="M135 70 h18 l7 8 l7 -8 h18" fill="none" stroke="#f97316" stroke-width="2.5"/>
        <text x="12" y="20" fill="#94a3b8" font-size="11" font-family="monospace">PITCH ${s.pitch}°  ROLL ${s.roll}°  THR ${s.throttle}%</text>
      </svg>
      <div class="mk-panel">
        <div class="mk-slider-wrap"><label for="drT"><span>${t('droneThr')}</span><span class="mono">${s.throttle}%</span></label><input id="drT" type="range" min="15" max="95" value="${s.throttle}"></div>
        <div class="mk-grid-2" style="margin-top:8px">
          <div class="mk-slider-wrap"><label for="drP"><span>${t('dronePitch')}</span><span class="mono">${s.pitch}°</span></label><input id="drP" type="range" min="-20" max="20" value="${s.pitch}"></div>
          <div class="mk-slider-wrap"><label for="drR"><span>${t('droneRoll')}</span><span class="mono">${s.roll}°</span></label><input id="drR" type="range" min="-20" max="20" value="${s.roll}"></div>
        </div>
      </div>
      <div class="mk-panel">
        <div style="font-size:12px;margin-bottom:6px;color:var(--ink-2)">${t('droneMotors')}</div>
        <div class="mk-grid-2 mono" style="font-size:12px">
          <div>M1 (FL): ${m1} µs<div class="mk-bar"><i style="width:${(m1 - 1000) / 10}%"></i></div></div>
          <div>M2 (FR): ${m2} µs<div class="mk-bar"><i style="width:${(m2 - 1000) / 10}%"></i></div></div>
          <div>M3 (RL): ${m3} µs<div class="mk-bar"><i style="width:${(m3 - 1000) / 10}%"></i></div></div>
          <div>M4 (RR): ${m4} µs<div class="mk-bar"><i style="width:${(m4 - 1000) / 10}%"></i></div></div>
        </div>
      </div>
    `;
    containerEl.querySelector('#drT').addEventListener('input', (e) => {
      s.throttle = Number(e.target.value);
      renderMicrodrone();
    });
    containerEl.querySelector('#drP').addEventListener('input', (e) => {
      s.pitch = Number(e.target.value);
      renderMicrodrone();
    });
    containerEl.querySelector('#drR').addEventListener('input', (e) => {
      s.roll = Number(e.target.value);
      renderMicrodrone();
    });
    onStateChange('microdrone', s);
  }

  function renderAlwaysOn() {
    const s = state.alwayson;
    let mask = 0x80000000;
    if (s.system) mask |= 0x00000001;
    if (s.display) mask |= 0x00000002;
    const hexMask = '0x' + (mask >>> 0).toString(16).toUpperCase().padStart(8, '0');

    containerEl.innerHTML = `
      <div class="mk-panel">
        <div class="mono" style="font-size:12px;color:var(--ok)">${t('aoStat')}</div>
      </div>
      <div style="display:grid;gap:8px">
        <button type="button" class="mk-toggle ${s.display ? 'on' : ''}" data-ao="display"><span>${t('aoDisplay')}</span><span class="mk-led"></span></button>
        <button type="button" class="mk-toggle ${s.system ? 'on' : ''}" data-ao="system"><span>${t('aoSystem')}</span><span class="mk-led"></span></button>
      </div>
      <div class="mk-panel">
        <div style="font-size:12px;color:var(--ink-2);margin-bottom:8px">${t('aoPreset')}</div>
        <div class="mk-grid-3">
          ${[['30m', '30m'], ['2h', '2h'], ['indef', t('aoIndef')]].map(([id, lbl]) => `
            <button type="button" class="pill-btn ${s.preset === id ? 'on' : ''}" data-preset="${id}">${lbl}</button>
          `).join('')}
        </div>
      </div>
      <div class="bitmask-box">SetThreadExecutionState(${hexMask})</div>
    `;
    containerEl.querySelectorAll('[data-ao]').forEach((b) => {
      b.addEventListener('click', () => {
        s[b.dataset.ao] = !s[b.dataset.ao];
        renderAlwaysOn();
      });
    });
    containerEl.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        s.preset = b.dataset.preset;
        renderAlwaysOn();
      });
    });
    onStateChange('alwayson', s);
  }

  function render() {
    stopLoops();
    if (activeKey === 'automarine') renderAutomarine();
    else if (activeKey === 'raas') renderRaas();
    else if (activeKey === 'omenspace') renderOmenSpace();
    else if (activeKey === 'microdrone') renderMicrodrone();
    else renderAlwaysOn();
  }

  return {
    setProject(key, lang) {
      activeKey = key;
      activeLang = lang || activeLang;
      render();
    },
    setLang(lang) {
      activeLang = lang;
      render();
    }
  };
}
