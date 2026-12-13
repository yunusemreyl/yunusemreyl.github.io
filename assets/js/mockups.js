export function createMockupController(containerEl, onStateChange) {
  let activeProj = 'automarine';
  let activeLang = 'tr';

  const state = {
    automarine: { left: 42, right: 42, estop: false, pcbExtracted: false },
    raas: { activeRover: 0, autoScan: true, targetZone: 1 },
    omenspace: { profile: 'Balanced', cpuFan: 65, gpuFan: 68, rgbColor: '#1d4ed8' }
  };

  function emit() {
    if (onStateChange) onStateChange(activeProj, state[activeProj]);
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

  function renderRaas() {
    const s = state.raas;
    const isTr = activeLang === 'tr';
    const names = ['Rover #01', 'Rover #02', 'Rover #03'];
    const zones = isTr
      ? ['Z1 · Sol Şerit', 'Z2 · Orta Saha', 'Z3 · Sağ Şerit', 'Z4 · Dönüş']
      : ['Z1 · West Lane', 'Z2 · Center', 'Z3 · East Lane', 'Z4 · Return'];

    containerEl.innerHTML = `
      <div class="sim-box">
        <div class="sim-kpis">
          <div class="sim-kpi"><small>ArUco Tracker</small><strong>ID #0${s.activeRover + 1} · 30 FPS</strong></div>
          <div class="sim-kpi"><small>Active Zone</small><strong>Zone 0${s.targetZone + 1}</strong></div>
          <div class="sim-kpi"><small>Fleet Coverage</small><strong>${s.autoScan ? '88% Live' : 'Paused'}</strong></div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Aktif Mobil Robot Seçimi' : 'Active Autonomous Rover'}</span>
          </div>
          <div class="seg-btns">
            ${names.map((nm, i) => `
              <button type="button" class="seg-btn ${s.activeRover === i ? 'on' : ''}" data-r-rover="${i}">${nm}</button>
            `).join('')}
          </div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'LED Hedef Bölgesi (Görev Paylaşımı)' : 'LED Waypoint Allocation Zone'}</span>
          </div>
          <div class="seg-btns">
            ${zones.map((zn, i) => `
              <button type="button" class="seg-btn ${s.targetZone === i ? 'on' : ''}" data-r-zone="${i}">${zn}</button>
            `).join('')}
          </div>
        </div>

        <div class="sim-row">
          <div class="sim-label-row">
            <span>${isTr ? 'Otonom Kapsama Döngüsü' : 'Autonomous Coverage Loop'}</span>
          </div>
          <div class="seg-btns">
            <button type="button" class="seg-btn ${s.autoScan ? 'on' : ''}" data-r-toggle="1">
              ${s.autoScan ? (isTr ? 'Devriye Aktif' : 'Patrol Active') : (isTr ? 'Beklemede' : 'Paused')}
            </button>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('[data-r-rover]').forEach((b) => {
      b.addEventListener('click', () => {
        s.activeRover = Number(b.dataset.rRover);
        renderRaas();
        emit();
      });
    });

    containerEl.querySelectorAll('[data-r-zone]').forEach((b) => {
      b.addEventListener('click', () => {
        s.targetZone = Number(b.dataset.rZone);
        renderRaas();
        emit();
      });
    });

    containerEl.querySelector('[data-r-toggle]')?.addEventListener('click', () => {
      s.autoScan = !s.autoScan;
      renderRaas();
      emit();
    });
  }

  function renderOmenspace() {
    const s = state.omenspace;
    const isTr = activeLang === 'tr';
    const profiles = ['Eco', 'Balanced', 'Performance'];
    const colors = [
      { hex: '#1d4ed8', label: 'Cobalt' },
      { hex: '#0f766e', label: 'Teal' },
      { hex: '#e11d48', label: 'OMEN Crimson' },
      { hex: '#b45309', label: 'Amber' },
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
      emit();
    },
    setLang(l) {
      activeLang = l;
      render();
    },
    setAutomarinePcbExtracted(flag) {
      state.automarine.pcbExtracted = Boolean(flag);
      if (activeProj === 'automarine') renderAutomarine();
    },
    getState(id) {
      return state[id || activeProj];
    }
  };
}
