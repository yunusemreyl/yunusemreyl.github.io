export function createMockupController(containerEl, onStateChange) {
  let activeProj = 'raas';
  let activeLang = 'tr';
  let jumpNonce = 0;

  const state = {
    automarine: { left: 42, right: 42, estop: false, pcbExtracted: false },
    raas: {
      playing: true,
      speed: 1.0,
      jumpPhase: null,
      jumpNonce: 0,
      telemetry: { phase: 'approach', distCm: 146, headingDeg: 0, stepIndex: 0 }
    },
    omenspace: { profile: 'Balanced', cpuFan: 65, gpuFan: 68, rgbColor: '#1b4d3e' }
  };

  function emit(clearJump = false) {
    if (onStateChange) onStateChange(activeProj, { ...state[activeProj] });
    if (clearJump && state.raas.jumpPhase) {
      state.raas.jumpPhase = null;
    }
  }

  function render() {
    if (!containerEl) return;
    if (activeProj === 'automarine') renderAutomarine();
    else if (activeProj === 'raas') renderRaas();
    else if (activeProj === 'omenspace') renderOmenspace();
  }

  function renderAutomarine() {
    const s = state.automarine;
    const isTr = activeLang === 'tr';
    const isDe = activeLang === 'de';
    const busV = s.estop ? '0.0 V' : '24.8 V';
    const drawA = s.estop ? '0.0 A' : ((s.left + s.right) * 0.28 + 3.2).toFixed(1) + ' A';
    const jetson = s.estop ? 'OFF' : '12.0V · 2.4A';

    containerEl.innerHTML = `
      <div class="sim-box">
        <div class="sim-kpis">
          <div class="sim-kpi"><small>6S LiPo Bus</small><strong>${busV}</strong></div>
          <div class="sim-kpi"><small>INA226 Shunt</small><strong>${drawA}</strong></div>
          <div class="sim-kpi"><small>LM76005 Jetson</small><strong>${jetson}</strong></div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Sol İtici (DEGZ Mitras · XT60-L)' : isDe ? 'Linker Antrieb (DEGZ Mitras)' : 'Port Thruster (DEGZ Mitras · XT60-L)'}</span>
            <span class="mono">${s.estop ? 0 : s.left}%</span>
          </div>
          <input type="range" min="0" max="100" value="${s.left}" data-am="left" ${s.estop ? 'disabled' : ''}>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Sağ İtici (DEGZ Mitras · XT60-R)' : isDe ? 'Rechter Antrieb (DEGZ Mitras)' : 'Starboard Thruster (DEGZ Mitras · XT60-R)'}</span>
            <span class="mono">${s.estop ? 0 : s.right}%</span>
          </div>
          <input type="range" min="0" max="100" value="${s.right}" data-am="right" ${s.estop ? 'disabled' : ''}>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Güvenlik & 6S PDB İnceleme' : isDe ? 'Sicherheit & 6S PDB-Inspektion' : 'Safety & 6S PDB Inspection'}</span>
            <span class="mono">${s.pcbExtracted ? 'PDB OUT' : 'SEALED IP67'}</span>
          </div>
          <div class="seg-btns">
            <button type="button" class="seg-btn ${s.pcbExtracted ? 'on' : ''}" data-am-btn="pcb">
              ${isTr ? (s.pcbExtracted ? '6S PDB’yi Geri Tak' : '6S PDB’yi İçinden Çıkar') : (s.pcbExtracted ? 'Retract 6S PDB' : 'Extract 6S PDB')}
            </button>
            <button type="button" class="seg-btn danger ${s.estop ? 'on' : ''}" data-am-btn="estop">
              ${s.estop ? 'ESTOP ACTIVE (LM5069 CUT)' : (isTr ? 'Acil Stop (SW_ESTOP)' : 'Emergency Stop')}
            </button>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('input[data-am]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        s[e.target.dataset.am] = Number(e.target.value);
        renderAutomarine();
        emit();
      });
    });

    containerEl.querySelector('[data-am-btn="pcb"]')?.addEventListener('click', () => {
      s.pcbExtracted = !s.pcbExtracted;
      renderAutomarine();
      emit();
    });

    containerEl.querySelector('[data-am-btn="estop"]')?.addEventListener('click', () => {
      s.estop = !s.estop;
      renderAutomarine();
      emit();
    });
  }

  function phaseLabel(phase, isTr, isDe) {
    const map = {
      approach: isTr ? 'Düz İlerleme' : isDe ? 'Geradeaus' : 'Straight',
      negotiate: isTr ? '10 cm Anlaşma' : isDe ? '10 cm Abgleich' : '10 cm Agree',
      turn1: isTr ? '1. Sağa Dönüş' : isDe ? '1. Rechts 90°' : '1st Right 90°',
      shift: isTr ? 'Yanal Geçiş' : isDe ? 'Spurwechsel' : 'Side Shift',
      turn2: isTr ? '2. Sağa Dönüş' : isDe ? '2. Rechts 90°' : '2nd Right 90°',
      return: isTr ? 'Dönüş Hattı' : isDe ? 'Rückfahrt' : 'Return'
    };
    return map[phase] || phase;
  }

  function renderRaas() {
    const s = state.raas;
    const t = s.telemetry || { phase: 'approach', distCm: 146, headingDeg: 0 };
    const isTr = activeLang === 'tr';
    const isDe = activeLang === 'de';

    const jumps = [
      { id: 'approach', label: isTr ? 'Başlangıç (Düz)' : isDe ? 'Start' : 'Start (Straight)' },
      { id: 'negotiate', label: isTr ? '10 cm Anlaşma' : isDe ? '10 cm Abgleich' : '10 cm Consensus' },
      { id: 'turn1', label: isTr ? '1. Sağa (90°)' : isDe ? '1. Rechts (90°)' : '1st Right (90°)' },
      { id: 'turn2', label: isTr ? '2. Sağa (90°)' : isDe ? '2. Rechts (90°)' : '2nd Right (90°)' }
    ];

    containerEl.innerHTML = `
      <div class="sim-box">
        <div class="sim-kpis">
          <div class="sim-kpi"><small>${isTr ? 'QR Mesafe' : 'QR Dist'}</small><strong id="raasKpiDist">${t.distCm} cm</strong></div>
          <div class="sim-kpi"><small>${isTr ? 'Aktif Faz' : 'Phase'}</small><strong id="raasKpiPhase">${phaseLabel(t.phase, isTr, isDe)}</strong></div>
          <div class="sim-kpi"><small>${isTr ? 'Yön / Eşzaman' : 'Heading'}</small><strong id="raasKpiHead">${t.headingDeg}° · 3/3</strong></div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Anlık Adıma Atla (3 Robot Aynı Anda)' : isDe ? 'Zu Phase springen' : 'Jump to Synchronized Phase'}</span>
          </div>
          <div class="seg-btns">
            ${jumps.map((j) => `
              <button type="button" class="seg-btn ${t.phase === j.id ? 'on' : ''}" data-r-jump="${j.id}">${j.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Oynatma & Hız' : isDe ? 'Steuerung' : 'Playback & Speed'}</span>
          </div>
          <div class="seg-btns">
            <button type="button" class="seg-btn ${s.playing ? 'on' : ''}" data-r-play="1">
              ${s.playing ? (isTr ? 'Oynatılıyor (Duraklat)' : 'Playing (Pause)') : (isTr ? 'Duraklatıldı (Devam Et)' : 'Paused (Play)')}
            </button>
            ${[0.75, 1.0, 1.5].map((sp) => `
              <button type="button" class="seg-btn ${s.speed === sp ? 'on' : ''}" data-r-speed="${sp}">${sp}×</button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('[data-r-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        jumpNonce += 1;
        s.jumpPhase = b.dataset.rJump;
        s.jumpNonce = jumpNonce;
        emit(true);
      });
    });

    containerEl.querySelector('[data-r-play]')?.addEventListener('click', () => {
      s.playing = !s.playing;
      renderRaas();
      emit();
    });

    containerEl.querySelectorAll('[data-r-speed]').forEach((b) => {
      b.addEventListener('click', () => {
        s.speed = Number(b.dataset.rSpeed || 1);
        renderRaas();
        emit();
      });
    });
  }

  function updateRaasTelemetry(tel) {
    if (!tel) return;
    state.raas.telemetry = tel;
    if (activeProj !== 'raas') return;
    const isTr = activeLang === 'tr';
    const isDe = activeLang === 'de';
    const distEl = document.getElementById('raasKpiDist');
    const phaseEl = document.getElementById('raasKpiPhase');
    const headEl = document.getElementById('raasKpiHead');
    if (distEl) distEl.textContent = `${tel.distCm} cm`;
    if (phaseEl) phaseEl.textContent = phaseLabel(tel.phase, isTr, isDe);
    if (headEl) headEl.textContent = `${tel.headingDeg}° · 3/3`;
    containerEl.querySelectorAll('[data-r-jump]').forEach((b) => {
      b.classList.toggle('on', b.dataset.rJump === tel.phase);
    });
  }

  function renderOmenspace() {
    const s = state.omenspace;
    const isTr = activeLang === 'tr';
    const profiles = ['Eco', 'Balanced', 'Performance'];
    const colors = [
      { hex: '#1b4d3e', label: 'Forest Pine' },
      { hex: '#b45309', label: 'Terracotta' },
      { hex: '#1d4ed8', label: 'Cobalt' },
      { hex: '#e11d48', label: 'Crimson' },
      { hex: '#64748b', label: 'Neutral White' }
    ];

    const cpuRpm = Math.round(s.cpuFan * 58);
    const gpuRpm = Math.round(s.gpuFan * 60);

    containerEl.innerHTML = `
      <div class="sim-box">
        <div class="sim-kpis">
          <div class="sim-kpi"><small>D-Bus Daemon</small><strong>~3.1 MB RSS</strong></div>
          <div class="sim-kpi"><small>CPU Fan (pwm1)</small><strong>${cpuRpm} RPM</strong></div>
          <div class="sim-kpi"><small>GPU Fan (pwm2)</small><strong>${gpuRpm} RPM</strong></div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>platform_profile (WMI 0x1A)</span>
            <span class="mono">${s.profile}</span>
          </div>
          <div class="seg-btns">
            ${profiles.map((pr) => `
              <button type="button" class="seg-btn ${s.profile === pr ? 'on' : ''}" data-om-prof="${pr}">${pr}</button>
            `).join('')}
          </div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'CPU Fan Eğrisi (fan1_target)' : 'CPU Fan Target (fan1_target)'}</span>
            <span class="mono">${s.cpuFan}%</span>
          </div>
          <input type="range" min="0" max="100" value="${s.cpuFan}" data-om-fan="cpuFan">
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'GPU Fan Eğrisi (pwm2)' : 'GPU Fan Target (pwm2)'}</span>
            <span class="mono">${s.gpuFan}%</span>
          </div>
          <input type="range" min="0" max="100" value="${s.gpuFan}" data-om-fan="gpuFan">
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? '4-Bölgeli RGB (led-class-multicolor)' : '4-Zone RGB Backlight'}</span>
            <span class="mono">${s.rgbColor}</span>
          </div>
          <div class="swatches">
            ${colors.map((c) => `
              <button type="button" class="swatch ${s.rgbColor === c.hex ? 'on' : ''}" style="background:${c.hex}" title="${c.label}" data-om-rgb="${c.hex}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('[data-om-prof]').forEach((b) => {
      b.addEventListener('click', () => {
        s.profile = b.dataset.omProf;
        if (s.profile === 'Eco') { s.cpuFan = 32; s.gpuFan = 30; }
        else if (s.profile === 'Balanced') { s.cpuFan = 62; s.gpuFan = 65; }
        else { s.cpuFan = 95; s.gpuFan = 95; }
        renderOmenspace();
        emit();
      });
    });

    containerEl.querySelectorAll('input[data-om-fan]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        s[e.target.dataset.omFan] = Number(e.target.value);
        renderOmenspace();
        emit();
      });
    });

    containerEl.querySelectorAll('[data-om-rgb]').forEach((b) => {
      b.addEventListener('click', () => {
        s.rgbColor = b.dataset.omRgb;
        renderOmenspace();
        emit();
      });
    });
  }

  return {
    setProject(id) {
      activeProj = id;
      render();
      emit(true);
    },
    setLang(l) {
      activeLang = l;
      render();
    },
    setAutomarinePcbExtracted(flag) {
      state.automarine.pcbExtracted = Boolean(flag);
      if (activeProj === 'automarine') renderAutomarine();
    },
    setRaasJump(phase) {
      if (!phase) return;
      jumpNonce += 1;
      state.raas.jumpPhase = phase;
      state.raas.jumpNonce = jumpNonce;
      if (activeProj === 'raas') emit(true);
    },
    updateRaasTelemetry,
    getState(id) {
      return state[id || activeProj];
    }
  };
}
