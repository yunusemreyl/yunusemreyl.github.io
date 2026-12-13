import * as THREE from 'three';

export const CAMERA_PRESETS = {
  automarine: { pos: [4.2, 2.25, 4.1], target: [0.0, 0.55, 0.0] },
  automarinePcb: { pos: [0.25, 2.05, 1.95], target: [0.0, 1.18, 0.36] },
  raas: { pos: [4.2, 2.8, 4.4], target: [0.0, 0.85, 0.0] },
  omenspace: { pos: [2.4, 1.65, 2.9], target: [0.0, 0.65, 0.0] }
};

export const HOTSPOTS = {
  automarine: [
    {
      id: 1,
      pos: [0.0, 0.72, 0.1],
      tr: { title: 'IP67 Elektronik Muhafazası & 4× Anten', desc: 'Su geçirmez kablo rakorları ve telemetri antenleriyle korumalı merkez kutu.' },
      en: { title: 'IP67 Electronics Bay & 4× Antennas', desc: 'Ribbed waterproof enclosure housing power distribution, SBC, and autopilot.' },
      de: { title: 'IP67 Elektronikbox & 4× Antennen', desc: 'Wasserdichtes Gehäuse für Stromverteilung, Bordcomputer und Autopilot.' }
    },
    {
      id: 2,
      pos: [0.0, 1.18, 0.36],
      tr: { title: 'Çıkarılabilir 85×65 mm 6S PDB PCB', desc: 'Yakınlaştığınızda gövdeden çıkar: XT90-M, 50A MIDI sigorta, LM5069, INA226, LM76005 & Jetson/Pixhawk hatları.' },
      en: { title: 'Extractable 85×65 mm 6S PDB PCB', desc: 'Slides out on zoom/extract: XT90-M, 50A MIDI fuse, LM5069, INA226, LM76005 & Jetson/Pixhawk rails.' },
      de: { title: 'Ausfahrbare 85×65 mm 6S PDB-Platine', desc: 'Fährt beim Zoomen heraus: XT90-M, 50A-Sicherung, LM5069, INA226 & Jetson/Pixhawk.' }
    },
    {
      id: 3,
      pos: [0.0, 1.78, -0.78],
      tr: { title: 'GNSS / RTK Direği & Telemetri Modülü', desc: 'Katlanabilir sarmal kablolu baş direği üzerinde santimetre hassasiyetli GNSS kubbesi.' },
      en: { title: 'GNSS / RTK Mast & Telemetry Pod', desc: 'Coiled-cable bow mast carrying telemetry box and high-precision GNSS dome.' },
      de: { title: 'GNSS / RTK-Mast & Telemetriebox', desc: 'Spiralkabel-Mast mit Telemetriebox und hochpräzisem GNSS-Empfänger.' }
    },
    {
      id: 4,
      pos: [0.76, 0.18, 1.48],
      tr: { title: 'Çift DEGZ Mitras Kıç İticileri', desc: 'Opto-izole PWM (6N137) ile sürülen yüksek itkili muhafazalı sualtı pervaneleri.' },
      en: { title: 'Dual DEGZ Mitras Stern Thrusters', desc: 'Shrouded underwater brushless thrusters driven via 6N137 opto-isolated PWM.' },
      de: { title: 'Dual DEGZ Mitras Heckantriebe', desc: 'Ummantelte Unterwasserantriebe mit opto-isolierter PWM-Ansteuerung.' }
    }
  ],
  raas: [
    {
      id: 1,
      pos: [0.0, 2.38, -0.4],
      tr: { title: '2020 Alüminyum Portal & Tepe Kamerası', desc: 'Üstten tüm test sahasını tarayan sabit kalibrasyonlu konumlama kamerası.' },
      en: { title: '2020 Aluminum Gantry & Overhead Camera', desc: 'Top-rail calibrated vision camera tracking rover markers across the arena.' },
      de: { title: '2020 Alu-Portal & Deckenkamera', desc: 'Kalibrierte Deckenkamera zur Echtzeit-Lokalisierung aller drei Rover.' }
    },
    {
      id: 2,
      pos: [-0.45, 1.52, -0.4],
      tr: { title: '4× Askılı QR / ArUco Kalibrasyon Panelleri', desc: 'Orta yatay raydan sarkan ahşap çerçeveli yüksek kontrastlı referans panelleri.' },
      en: { title: '4× Suspended QR / ArUco Panels', desc: 'Wood-framed optical fiducial boards suspended cleanly from the gantry crossbar.' },
      de: { title: '4× Abgehängte QR-Referenztafeln', desc: 'Hochkontrast-Kalibrierungsziele am mittleren Querträger.' }
    },
    {
      id: 3,
      pos: [0.42, 0.25, 0.48],
      tr: { title: '3× Ön Tırmıklı Otonom Mobil Robot', desc: 'Sarı tekerlekli, ESP32 denetimli, ön tarım tırmıklı ve kırmızı acil stop butonlu roverlar.' },
      en: { title: '3× Autonomous Rovers with Front Rakes', desc: 'Compact yellow-wheeled rovers with ESP32 nodes, red E-stop button, and agricultural tine bars.' },
      de: { title: '3× Autonome Rover mit Frontrechen', desc: 'Gelbe Räder, ESP32-Steuerung, Not-Aus-Taster und vordere Agrar-Rechen.' }
    }
  ],
  omenspace: [
    {
      id: 1,
      pos: [0.0, 0.72, -0.58],
      tr: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Arayüzü', desc: 'GTK4 + Libadwaita tabanlı gerçek uygulama arayüzü kaplaması.' },
      en: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Display', desc: 'Live GTK4 + Libadwaita interface texture mapped onto ultra-thin laptop bezels.' },
      de: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Display', desc: 'Originale GTK4/Libadwaita-Oberfläche auf schmalem Notebook-Panel.' }
    },
    {
      id: 2,
      pos: [0.0, 0.14, 0.2],
      tr: { title: '4-Bölgeli RGB Klavye (led-class-multicolor)', desc: 'Sağdaki renk seçiciyle anlık değişen 12 ms birleştirilmiş WMI bölgeleri.' },
      en: { title: '4-Zone RGB Keyboard (led-class-multicolor)', desc: 'Real-time 12 ms coalesced WMI zones coupled directly to the bench swatches.' },
      de: { title: '4-Zonen-RGB-Tastatur (led-class-multicolor)', desc: 'Über den Konfigurator live gesteuerte WMI-Zonenbeleuchtung.' }
    },
    {
      id: 3,
      pos: [0.0, 0.45, -0.35],
      tr: { title: 'Bakır Isı Boruları & Çift Santrifüj Fan', desc: 'Patlatıldığında görülen hp-wmi pwm1/pwm2 fan devirleri ve soğutma modülü.' },
      en: { title: 'Copper Heatpipes & Dual Cooling Fans', desc: 'Visible when exploded: CPU/GPU fans driven live by pwm1/pwm2 curves.' },
      de: { title: 'Kupfer-Heatpipes & Dual-Lüfter', desc: 'Bei Explosion sichtbar: CPU/GPU-Lüfter gekoppelt an pwm1/pwm2.' }
    }
  ]
};

function makeMat(color, metalness = 0.2, roughness = 0.55) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness });
}

function addShadows(root) {
  root.traverse((n) => {
    if (n.isMesh) {
      n.castShadow = true;
      n.receiveShadow = true;
    }
  });
}

function createQrTexture(seed = 1) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#111111';
  const drawFinder = (x, y) => {
    ctx.fillRect(x, y, 28, 28);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 4, y + 4, 20, 20);
    ctx.fillStyle = '#111111';
    ctx.fillRect(x + 8, y + 8, 12, 12);
  };
  drawFinder(10, 10);
  drawFinder(90, 10);
  drawFinder(10, 90);
  let h = seed * 9301 + 49297;
  for (let gx = 0; gx < 10; gx++) {
    for (let gy = 0; gy < 10; gy++) {
      if ((gx < 3 && gy < 3) || (gx > 6 && gy < 3) || (gx < 3 && gy > 6)) continue;
      h = (h * 1103515245 + 12345) & 0x7fffffff;
      if ((h >> 16) % 2 === 0) {
        ctx.fillRect(14 + gx * 10, 14 + gy * 10, 8, 8);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPcbTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');
  // Matte-black soldermask
  ctx.fillStyle = '#17191c';
  ctx.fillRect(0, 0, 512, 384);
  // Subtle trace grid
  ctx.strokeStyle = '#262b30';
  ctx.lineWidth = 2;
  for (let x = 24; x < 500; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x, 372); ctx.stroke();
  }
  // ENIG Gold copper power planes
  ctx.fillStyle = '#c89b3c';
  ctx.fillRect(28, 130, 190, 44);
  ctx.fillRect(160, 46, 56, 125);
  ctx.fillRect(265, 46, 56, 125);
  ctx.fillRect(218, 220, 62, 125);
  ctx.fillRect(390, 62, 86, 36);
  // Silkscreen markings
  ctx.fillStyle = '#e5e7eb';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('GND PLANE', 96, 118);
  ctx.fillText('6S PDB 85x65', 310, 34);
  ctx.fillText('XT90-M', 22, 120);
  ctx.fillText('F_MAIN 50A', 22, 235);
  ctx.fillText('INA226', 120, 315);
  ctx.fillText('LM76005', 360, 145);
  ctx.fillText('6N137 OPTO', 355, 290);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =========================================================================
// 1. AUTOMARINE 6S USV + EXTRACTABLE 85x65 mm 6S PDB PCB
// =========================================================================
function buildAutomarine() {
  const group = new THREE.Group();
  const hullYellow = makeMat(0xebd000, 0.08, 0.32);
  const darkTrim = makeMat(0x1f2428, 0.35, 0.45);
  const aluMat = makeMat(0xcfd4d9, 0.78, 0.28);
  const greenBox = makeMat(0x14452b, 0.45, 0.36);
  const pcbTex = createPcbTexture();
  const pcbMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.42, metalness: 0.25 });
  const goldMat = makeMat(0xd4a63a, 0.85, 0.22);
  const connYellow = makeMat(0xeab308, 0.15, 0.38);

  const hullGroup = new THREE.Group();
  group.add(hullGroup);

  // Twin catamaran pontoons (bright yellow satin finish matching studio photo)
  [-0.76, 0.76].forEach((x) => {
    const pGroup = new THREE.Group();
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 2.75), hullYellow);
    mainBody.position.set(x, 0.22, 0.08);
    pGroup.add(mainBody);

    // Sculpted pointed bow nose
    const bow = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 16), hullYellow);
    bow.rotation.x = -Math.PI / 2;
    bow.scale.set(1.0, 1.0, 0.58);
    bow.position.set(x, 0.21, -1.62);
    pGroup.add(bow);

    // Black top deck access hatch
    const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 1.05), darkTrim);
    hatch.position.set(x, 0.37, 0.1);
    pGroup.add(hatch);

    // Stern rudder skeg
    const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.34), darkTrim);
    rudder.position.set(x, 0.02, 1.15);
    pGroup.add(rudder);

    hullGroup.add(pGroup);
  });

  // Silver Aluminum H-Frame crossbars
  [-0.75, 0.08, 0.88].forEach((z) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.06, 0.09), aluMat);
    bar.position.set(0, 0.40, z);
    hullGroup.add(bar);
  });
  [-0.55, 0.55].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 1.72), aluMat);
    rail.position.set(x, 0.40, 0.06);
    hullGroup.add(rail);
  });

  // Central green anodized waterproof IP67 enclosure BASE + LID (lid lifts cleanly!)
  const bayBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 0.96), greenBox);
  bayBase.position.set(0, 0.53, 0.14);
  hullGroup.add(bayBase);

  // Side circular waterproof bulkhead connectors
  [-0.22, 0.04, 0.30].forEach((zOff) => {
    const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.09, 14), darkTrim);
    plug.rotation.z = Math.PI / 2;
    plug.position.set(0.45, 0.54, 0.14 + zOff);
    hullGroup.add(plug);
  });

  // Enclosure removable lid + 4 black telemetry antennas
  const bayLidGroup = new THREE.Group();
  bayLidGroup.position.set(0, 0.67, 0.14);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 0.98), greenBox);
  bayLidGroup.add(lid);
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.025, 0.03), greenBox);
    fin.position.set(0, 0.04, i * 0.11);
    bayLidGroup.add(fin);
  }
  [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]].forEach(([ax, az]) => {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.48, 10), darkTrim);
    ant.position.set(ax, 0.27, az);
    bayLidGroup.add(ant);
  });
  group.add(bayLidGroup);

  // Tall yellow-and-black coiled-cable GNSS/RTK mast
  const mastGroup = new THREE.Group();
  mastGroup.position.set(0, 0.42, -0.78);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.38, 16), hullYellow);
  pole.position.y = 0.69;
  mastGroup.add(pole);

  // Coiled black telemetry wire wraps
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 16), darkTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.22 + i * 0.065;
    mastGroup.add(ring);
  }

  // Mid-mast black telemetry unit
  const midBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.12), darkTrim);
  midBox.position.set(0, 0.96, 0.08);
  mastGroup.add(midBox);

  // Grey + yellow trim GNSS/RTK dome
  const domeLower = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.14, 20), makeMat(0x7c828a, 0.2, 0.5));
  domeLower.position.y = 1.42;
  const domeUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 20), makeMat(0xd4d7dc, 0.15, 0.45));
  domeUpper.position.y = 1.52;
  mastGroup.add(domeLower, domeUpper);
  group.add(mastGroup);

  // Dual Stern Shrouded Thrusters (DEGZ Mitras)
  const props = [];
  [-0.76, 0.76].forEach((x) => {
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 20, 1, true), darkTrim);
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(x, 0.14, 1.46);
    group.add(shroud);

    const spinner = new THREE.Group();
    spinner.position.set(x, 0.14, 1.48);
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.03, 0.015), aluMat);
      blade.rotation.z = (b * Math.PI) / 3;
      spinner.add(blade);
    }
    group.add(spinner);
    props.push(spinner);
  });

  // ==========================================================
  // DETAILED EXTRACTABLE 85x65 mm 6S PDB PCB INSIDE HULL BAY
  // ==========================================================
  const pcbGroup = new THREE.Group();
  const PCB_BASE_POS = new THREE.Vector3(0, 0.56, 0.14);
  const PCB_OUT_POS = new THREE.Vector3(0, 1.24, 0.36);
  pcbGroup.position.copy(PCB_BASE_POS);

  const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.026, 0.52), pcbMat);
  pcbGroup.add(board);

  // Corner gold mounting holes
  [[-0.30, -0.22], [0.30, -0.22], [-0.30, 0.22], [0.30, 0.22]].forEach(([mx, mz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.030, 14), goldMat);
    pad.position.set(mx, 0.002, mz);
    pcbGroup.add(pad);
  });

  // Left yellow XT90-M battery input
  const xt90 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.09), connYellow);
  xt90.position.set(-0.29, 0.04, -0.02);
  pcbGroup.add(xt90);

  // Top dual XT60-F thruster outputs
  [-0.08, 0.09].forEach((tx) => {
    const xt60 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.095), connYellow);
    xt60.position.set(tx, 0.038, -0.21);
    pcbGroup.add(xt60);
  });

  // 50A MIDI Fuse + glass body
  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.15, 12), makeMat(0xdbeafe, 0.1, 0.2));
  fuse.rotation.z = Math.PI / 2;
  fuse.position.set(-0.20, 0.036, 0.08);
  pcbGroup.add(fuse);

  // Green E-Stop 2-pin terminal + red ATO fuse
  const greenTerm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.06, 0.065), makeMat(0x16a34a, 0.15, 0.45));
  greenTerm.position.set(-0.25, 0.04, 0.18);
  pcbGroup.add(greenTerm);

  const atoFuse = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.06, 0.085), makeMat(0xdc2626, 0.1, 0.3));
  atoFuse.position.set(0.24, 0.04, 0.01);
  pcbGroup.add(atoFuse);

  // Twin vertical electrolytic capacitors (1000uF 63V)
  [[-0.08, 0.18], [-0.01, 0.11]].forEach(([cx, cz]) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.085, 16), aluMat);
    cap.position.set(cx, 0.054, cz);
    pcbGroup.add(cap);
  });

  // Power MOSFETs + LM5069 + LM76005 buck inductor + JST headers
  [[-0.09, 0.02], [-0.02, 0.02], [0.11, -0.02]].forEach(([ix, iz]) => {
    const ic = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.055), darkTrim);
    ic.position.set(ix, 0.022, iz);
    pcbGroup.add(ic);
  });
  for (let k = 0; k < 3; k++) {
    const jst = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.07), makeMat(0xf8fafc, 0.1, 0.4));
    jst.position.set(0.30, 0.03, -0.05 + k * 0.095);
    pcbGroup.add(jst);
  }

  group.add(pcbGroup);
  addShadows(group);

  let thrustLeft = 42;
  let thrustRight = 42;
  let estop = false;

  return {
    group,
    setExplode(explodeAmt = 0, pcbExtractAmt = 0) {
      const k = Math.max(explodeAmt, pcbExtractAmt);
      // Lid lifts & shifts slightly aft so internal bay is completely visible
      bayLidGroup.position.set(0, 0.67 + k * 0.92, 0.14 - k * 0.42);
      mastGroup.position.set(0, 0.42 + explodeAmt * 0.45, -0.78 - explodeAmt * 0.25);

      // 6S PDB emerges up & slightly forward from inside the waterproof enclosure and tilts slightly toward viewer
      pcbGroup.position.lerpVectors(PCB_BASE_POS, PCB_OUT_POS, k);
      pcbGroup.rotation.x = k * 0.28;
      pcbGroup.scale.setScalar(1 + k * 0.35);
    },
    applyState(st) {
      if (!st) return;
      thrustLeft = st.left ?? 42;
      thrustRight = st.right ?? 42;
      estop = Boolean(st.estop);
    },
    update(dt) {
      const sl = estop ? 0 : (0.04 + thrustLeft * 0.0045);
      const sr = estop ? 0 : (0.04 + thrustRight * 0.0045);
      if (props[0]) props[0].rotation.z += dt * sl * 32;
      if (props[1]) props[1].rotation.z -= dt * sr * 32;
    }
  };
}

// =========================================================================
// 2. RAAS — TÜBİTAK 2209-A GANTRY, 4× QR PANELS & 3× AGRICULTURAL ROVERS
// =========================================================================
function buildRaas() {
  const group = new THREE.Group();
  const aluMat = makeMat(0xd1d5db, 0.82, 0.26);
  const floorMat = makeMat(0xcbbba4, 0.05, 0.85);
  const woodMat = makeMat(0xb69571, 0.05, 0.72);
  const tireMat = makeMat(0xfacc15, 0.1, 0.45);
  const darkMat = makeMat(0x1f2937, 0.4, 0.45);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 1.4 });
  const redBtn = makeMat(0xdc2626, 0.2, 0.35);

  const arena = new THREE.Group();
  group.add(arena);

  // Tan arena base pad + 2020 extrusion perimeter
  const pad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 2.5), floorMat);
  pad.position.y = 0.02;
  arena.add(pad);

  [[-1.25, 3.24, 0.07], [1.25, 3.24, 0.07]].forEach(([z, w, d]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), aluMat);
    rail.position.set(0, 0.04, z);
    arena.add(rail);
  });
  [[-1.60, 0.07, 2.54], [1.60, 0.07, 2.54]].forEach(([x, w, d]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), aluMat);
    rail.position.set(x, 0.04, 0);
    arena.add(rail);
  });

  // Glowing green LED floor grid markers
  const waypts = [[-0.95, -0.55], [0, -0.55], [0.95, -0.55], [-0.95, 0.45], [0, 0.45], [0.95, 0.45]];
  waypts.forEach(([wx, wz]) => {
    const led = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 12), ledMat);
    led.position.set(wx, 0.045, wz);
    arena.add(led);
  });

  // Overhead 2020 Gantry Arch
  const gantry = new THREE.Group();
  [-1.58, 1.58].forEach((x) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.42, 0.07), aluMat);
    col.position.set(x, 1.25, -0.45);
    gantry.add(col);
  });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.07, 0.07), aluMat);
  topRail.position.set(0, 2.42, -0.45);
  const midRail = new THREE.Mesh(new THREE.BoxGeometry(3.20, 0.06, 0.06), aluMat);
  midRail.position.set(0, 1.88, -0.45);
  gantry.add(topRail, midRail);

  // Center overhead vision camera
  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.14), makeMat(0x166534, 0.3, 0.4));
  camBody.position.set(0, 2.34, -0.45);
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.07, 16), darkMat);
  camLens.position.set(0, 2.27, -0.45);
  gantry.add(camBody, camLens);

  // 4 Suspended Wood-Framed QR Panels
  [-1.02, -0.34, 0.34, 1.02].forEach((px, idx) => {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.03), aluMat);
    drop.position.set(px, 1.77, -0.45);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.035), woodMat);
    frame.position.set(px, 1.48, -0.45);
    const qrFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 0.38),
      new THREE.MeshBasicMaterial({ map: createQrTexture(idx + 3) })
    );
    qrFace.position.set(px, 1.48, -0.431);
    gantry.add(drop, frame, qrFace);
  });
  group.add(gantry);

  // 3 Yellow-Wheeled Rovers with Front Miniature Rakes + Lead E-Stop
  const rovers = [];
  const basePos = [[-0.68, 0.25], [0.05, 0.56], [0.76, 0.12]];
  basePos.forEach(([rx, rz], idx) => {
    const r = new THREE.Group();
    r.position.set(rx, 0.11, rz);
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.08, 0.36), aluMat);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.26), makeMat(0x1e293b, 0.35, 0.4));
    deck.position.y = 0.07;
    r.add(chassis, deck);

    [[-0.17, -0.11], [0.17, -0.11], [-0.17, 0.11], [0.17, 0.11]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.042, 18), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, -0.02, wz);
      r.add(wheel);
    });

    // Front miniature agricultural rake
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.02), darkMat);
    bar.position.set(0, -0.03, 0.24);
    r.add(bar);
    for (let t = -2; t <= 2; t++) {
      const tine = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.05, 0.014), darkMat);
      tine.position.set(t * 0.05, -0.06, 0.24);
      r.add(tine);
    }

    if (idx === 1) {
      const estop = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.04, 14), redBtn);
      estop.position.set(0, 0.13, -0.06);
      r.add(estop);
    }
    group.add(r);
    rovers.push({ mesh: r, phase: idx * 2.1, homeX: rx, homeZ: rz });
  });

  addShadows(group);

  let activeIdx = 0;
  let autoScan = true;
  let targetZone = 1;

  return {
    group,
    setExplode(amt) {
      gantry.position.y = amt * 0.55;
      rovers.forEach((rv, i) => {
        rv.mesh.position.y = 0.11 + amt * (0.28 + i * 0.12);
      });
    },
    applyState(st) {
      if (!st) return;
      activeIdx = st.activeRover ?? 0;
      autoScan = st.autoScan ?? true;
      targetZone = st.targetZone ?? 1;
    },
    update(dt, t) {
      if (!autoScan) return;
      rovers.forEach((rv, idx) => {
        const ang = t * 0.55 + rv.phase;
        const zoneShift = idx === activeIdx ? (targetZone - 1.5) * 0.35 : 0;
        const tx = rv.homeX * 0.7 + Math.sin(ang) * 0.25 + zoneShift;
        const tz = rv.homeZ * 0.6 + Math.cos(ang * 0.8) * 0.22;
        rv.mesh.position.x += (tx - rv.mesh.position.x) * Math.min(1, dt * 2.5);
        rv.mesh.position.z += (tz - rv.mesh.position.z) * Math.min(1, dt * 2.5);
        rv.mesh.rotation.y = Math.sin(ang) * 0.45;
      });
    }
  };
}

// =========================================================================
// 3. OMEN SPACE LAPTOP — SLEEK HP OMEN 16 + REAL OMEN SPACE UI SCREEN
// =========================================================================
function buildOmenLaptop() {
  const group = new THREE.Group();
  const bodyMat = makeMat(0x1f2228, 0.52, 0.36);
  const keyMat = makeMat(0x14161a, 0.25, 0.55);
  const copperMat = makeMat(0xb45309, 0.85, 0.25);
  const aluMat = makeMat(0x9ca3af, 0.78, 0.3);

  // Base chassis
  const baseGroup = new THREE.Group();
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.085, 1.58), bodyMat);
  chassis.position.y = 0.05;
  baseGroup.add(chassis);

  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.008, 0.42), makeMat(0x272b33, 0.3, 0.3));
  trackpad.position.set(0, 0.095, 0.48);
  baseGroup.add(trackpad);

  // 4-zone RGB glow strip under keyboard deck
  const rgbMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    emissive: 0x1d4ed8,
    emissiveIntensity: 1.5
  });
  const rgbUnder = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.01, 0.62), rgbMat);
  rgbUnder.position.set(0, 0.093, -0.14);
  baseGroup.add(rgbUnder);

  // Sculpted keycap matrix rows
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 15; col++) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.016, 0.096), keyMat);
      cap.position.set(-0.88 + col * 0.125, 0.102, -0.38 + row * 0.118);
      baseGroup.add(cap);
    }
  }
  group.add(baseGroup);

  // Lid + Bezel + REAL OMEN Space Screen Texture
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.09, -0.76);
  lidGroup.rotation.x = -0.32; // Open ~108 deg

  const lidShell = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.48, 0.045), bodyMat);
  lidShell.position.set(0, 0.75, 0);
  lidGroup.add(lidShell);

  const texLoader = new THREE.TextureLoader();
  const uiTex = texLoader.load('assets/img/omenspace-perf.png');
  uiTex.colorSpace = THREE.SRGBColorSpace;
  const screenMat = new THREE.MeshStandardMaterial({
    map: uiTex,
    roughness: 0.25,
    metalness: 0.05,
    emissive: 0xffffff,
    emissiveMap: uiTex,
    emissiveIntensity: 0.38
  });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.22, 1.36), screenMat);
  screenPlane.position.set(0, 0.76, 0.025);
  screenPlane.userData.keepSolid = true;
  lidGroup.add(screenPlane);
  group.add(lidGroup);

  // Exploded Internal Thermal Layer (dual fans + copper heatpipes)
  const internalsGroup = new THREE.Group();
  const fans = [];
  [-0.58, 0.58].forEach((fx) => {
    const fanRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.045, 24), aluMat);
    fanRing.position.set(fx, 0.06, -0.32);
    const rotor = new THREE.Group();
    rotor.position.set(fx, 0.06, -0.32);
    for (let b = 0; b < 6; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.028, 0.025), bodyMat);
      blade.rotation.y = (b * Math.PI) / 6;
      rotor.add(blade);
    }
    internalsGroup.add(fanRing, rotor);
    fans.push(rotor);
  });

  // Dual copper heatpipes
  [-0.18, -0.28].forEach((pz) => {
    const pipe = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.032, 0.055), copperMat);
    pipe.position.set(0, 0.06, pz);
    internalsGroup.add(pipe);
  });
  group.add(internalsGroup);

  addShadows(group);

  let cpuFan = 65;
  let gpuFan = 68;

  return {
    group,
    setExplode(amt) {
      baseGroup.position.y = amt * 0.45;
      lidGroup.position.y = 0.09 + amt * 0.72;
      internalsGroup.position.y = amt * 0.22;
    },
    applyState(st) {
      if (!st) return;
      cpuFan = st.cpuFan ?? 65;
      gpuFan = st.gpuFan ?? 68;
      if (st.rgbColor) {
        rgbMat.color.set(st.rgbColor);
        rgbMat.emissive.set(st.rgbColor);
      }
    },
    update(dt) {
      if (fans[0]) fans[0].rotation.y += dt * (1.2 + cpuFan * 0.14);
      if (fans[1]) fans[1].rotation.y -= dt * (1.2 + gpuFan * 0.14);
    }
  };
}

export const BUILDERS = {
  automarine: buildAutomarine,
  raas: buildRaas,
  omenspace: buildOmenLaptop
};
