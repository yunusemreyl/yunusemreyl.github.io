import * as THREE from 'three';

export const CAMERA_PRESETS = {
  automarine: { pos: [4.2, 2.25, 4.1], target: [0.0, 0.55, 0.0] },
  automarinePcb: { pos: [0.25, 2.05, 1.95], target: [0.0, 1.18, 0.36] },
  raas: { pos: [3.25, 2.82, 4.25], target: [0.46, 0.72, -0.05] },
  omenspace: { pos: [2.4, 1.65, 2.9], target: [0.0, 0.65, 0.0] }
};

export const HOTSPOTS = {
  automarine: [
    {
      id: 1,
      pos: [0.0, 0.72, 0.1],
      tr: { title: 'IP67 Elektronik Kutusu & 4× Anten', desc: 'Su geçirmez kablo rakorları ve telemetri antenleriyle korumalı merkez kutu.' },
      en: { title: 'IP67 Electronics Bay & 4× Antennas', desc: 'Waterproof enclosure housing power distribution, SBC, and autopilot.' },
      de: { title: 'IP67 Elektronikbox & 4× Antennen', desc: 'Wasserdichtes Gehäuse für Stromverteilung, Bordcomputer und Autopilot.' }
    },
    {
      id: 2,
      pos: [0.0, 1.18, 0.36],
      tr: { title: 'Çıkarılabilir 85×65 mm 6S PDB PCB', desc: 'Yakınlaşınca gövdeden çıkar: XT90-M, 50A MIDI sigorta, LM5069, INA226, LM76005 & Jetson/Pixhawk hatları.' },
      en: { title: 'Extractable 85×65 mm 6S PDB PCB', desc: 'Slides out on zoom/extract: XT90-M, 50A MIDI fuse, LM5069, INA226, LM76005 & Jetson/Pixhawk rails.' },
      de: { title: 'Ausfahrbare 85×65 mm 6S PDB-Platine', desc: 'Fährt beim Zoomen heraus: XT90-M, 50A-Sicherung, LM5069, INA226 & Jetson/Pixhawk.' }
    },
    {
      id: 3,
      pos: [0.0, 1.78, -0.78],
      tr: { title: 'GNSS / RTK Direği & Telemetri Modülü', desc: 'Katlanabilir sarmal kablolu baş direği üzerinde GNSS alıcısı.' },
      en: { title: 'GNSS / RTK Mast & Telemetry Pod', desc: 'Coiled-cable bow mast carrying telemetry pod and GNSS dome.' },
      de: { title: 'GNSS / RTK-Mast & Telemetriebox', desc: 'Spiralkabel-Mast mit Telemetriebox und GNSS-Empfänger.' }
    },
    {
      id: 4,
      pos: [0.76, 0.18, 1.48],
      tr: { title: 'Çift DEGZ Mitras Kıç İticileri', desc: '6N137 optokuplör izolasyonlu PWM ile sürülen sualtı iticileri.' },
      en: { title: 'Dual DEGZ Mitras Stern Thrusters', desc: 'Shrouded underwater brushless thrusters driven via 6N137 opto PWM.' },
      de: { title: 'Dual DEGZ Mitras Heckantriebe', desc: 'Ummantelte Unterwasserantriebe mit opto-isolierter PWM.' }
    }
  ],
  raas: [
    {
      id: 1,
      pos: [-0.22, 0.30, 0.18],
      tr: { title: 'Ana Cihaz (Raspberry Pi + Kamera)', desc: 'Üzerindeki kamerayla QR panellerini okuyup diğer iki robotu yönlendiren Raspberry Pi tabanlı ana robot.' },
      en: { title: 'Main Unit (Raspberry Pi + Camera)', desc: 'Raspberry Pi-based lead rover reading the QR boards via its onboard camera and directing the other two rovers.' },
      de: { title: 'Hauptgerät (Raspberry Pi + Kamera)', desc: 'Raspberry-Pi-basierter Leit-Rover, der die QR-Tafeln über seine Bordkamera liest und die beiden anderen Rover steuert.' }
    },
    {
      id: 2,
      pos: [-0.34, 1.48, -0.90],
      tr: { title: '4× Askılı QR / ArUco Paneli', desc: '2020 alüminyum çerçeveye asılı, ana cihaz kamerasının mesafe ve hizalama için okuduğu QR panelleri.' },
      en: { title: '4× Suspended QR / ArUco Panels', desc: 'QR panels hanging on the 2020 aluminum frame, read by the main unit camera for distance and alignment.' },
      de: { title: '4× Abgehängte QR- / ArUco-Tafeln', desc: 'Am 2020-Alurahmen hängende QR-Tafeln, die von der Kamera des Hauptgeräts für Abstand und Ausrichtung gelesen werden.' }
    },
    {
      id: 3,
      pos: [0.38, 0.20, 0.25],
      tr: { title: 'Yönlendirilen Robotlar (R1 & R3)', desc: 'Ana cihazdan gelen komutla 10 cm mesafede durup aynı anda iki kez 90° sağa dönen mobil robotlar.' },
      en: { title: 'Guided Rovers (R1 & R3)', desc: 'Mobile rovers following commands from the main unit, stopping at 10 cm clearance and turning right 90° twice together.' },
      de: { title: 'Gesteuerte Rover (R1 & R3)', desc: 'Mobile Rover, die per Befehl des Hauptgeräts bei 10 cm anhalten und gemeinsam zweimal um 90° rechts abbiegen.' }
    }
  ],
  omenspace: [
    {
      id: 1,
      pos: [0.0, 0.72, -0.58],
      tr: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Arayüzü', desc: 'GTK4 + Libadwaita tabanlı Linux donanım kontrol arayüzü.' },
      en: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Display', desc: 'GTK4 + Libadwaita Linux control interface mapped onto laptop screen.' },
      de: { title: 'HP OMEN 16 — OMEN Space v2.8.2 Display', desc: 'GTK4/Libadwaita-Oberfläche auf dem Notebook-Panel.' }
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

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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
  ctx.fillStyle = '#17191c';
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = '#262b30';
  ctx.lineWidth = 2;
  for (let x = 24; x < 500; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x, 372); ctx.stroke();
  }
  ctx.fillStyle = '#c89b3c';
  ctx.fillRect(28, 130, 190, 44);
  ctx.fillRect(160, 46, 56, 125);
  ctx.fillRect(265, 46, 56, 125);
  ctx.fillRect(218, 220, 62, 125);
  ctx.fillRect(390, 62, 86, 36);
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

  [-0.76, 0.76].forEach((x) => {
    const pGroup = new THREE.Group();
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 2.75), hullYellow);
    mainBody.position.set(x, 0.22, 0.08);
    pGroup.add(mainBody);

    const bow = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 16), hullYellow);
    bow.rotation.x = -Math.PI / 2;
    bow.scale.set(1.0, 1.0, 0.58);
    bow.position.set(x, 0.21, -1.62);
    pGroup.add(bow);

    const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 1.05), darkTrim);
    hatch.position.set(x, 0.37, 0.1);
    pGroup.add(hatch);

    const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.34), darkTrim);
    rudder.position.set(x, 0.02, 1.15);
    pGroup.add(rudder);

    hullGroup.add(pGroup);
  });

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

  const bayBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 0.96), greenBox);
  bayBase.position.set(0, 0.53, 0.14);
  hullGroup.add(bayBase);

  [-0.22, 0.04, 0.30].forEach((zOff) => {
    const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.09, 14), darkTrim);
    plug.rotation.z = Math.PI / 2;
    plug.position.set(0.45, 0.54, 0.14 + zOff);
    hullGroup.add(plug);
  });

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

  const mastGroup = new THREE.Group();
  mastGroup.position.set(0, 0.42, -0.78);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.38, 16), hullYellow);
  pole.position.y = 0.69;
  mastGroup.add(pole);

  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 16), darkTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.22 + i * 0.065;
    mastGroup.add(ring);
  }

  const midBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.12), darkTrim);
  midBox.position.set(0, 0.96, 0.08);
  mastGroup.add(midBox);

  const domeLower = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.14, 20), makeMat(0x7c828a, 0.2, 0.5));
  domeLower.position.y = 1.42;
  const domeUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 20), makeMat(0xd4d7dc, 0.15, 0.45));
  domeUpper.position.y = 1.52;
  mastGroup.add(domeLower, domeUpper);
  group.add(mastGroup);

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

  // Extractable 85x65 mm 6S PDB PCB inside enclosure
  const pcbGroup = new THREE.Group();
  const PCB_BASE_POS = new THREE.Vector3(0, 0.56, 0.14);
  const PCB_OUT_POS = new THREE.Vector3(0, 1.24, 0.36);
  pcbGroup.position.copy(PCB_BASE_POS);

  const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.026, 0.52), pcbMat);
  pcbGroup.add(board);

  [[-0.30, -0.22], [0.30, -0.22], [-0.30, 0.22], [0.30, 0.22]].forEach(([mx, mz]) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.030, 14), goldMat);
    pad.position.set(mx, 0.002, mz);
    pcbGroup.add(pad);
  });

  const xt90 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.09), connYellow);
  xt90.position.set(-0.29, 0.04, -0.02);
  pcbGroup.add(xt90);

  [-0.08, 0.09].forEach((tx) => {
    const xt60 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.095), connYellow);
    xt60.position.set(tx, 0.038, -0.21);
    pcbGroup.add(xt60);
  });

  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.15, 12), makeMat(0xdbeafe, 0.1, 0.2));
  fuse.rotation.z = Math.PI / 2;
  fuse.position.set(-0.20, 0.036, 0.08);
  pcbGroup.add(fuse);

  const greenTerm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.06, 0.065), makeMat(0x16a34a, 0.15, 0.45));
  greenTerm.position.set(-0.25, 0.04, 0.18);
  pcbGroup.add(greenTerm);

  const atoFuse = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.06, 0.085), makeMat(0xdc2626, 0.1, 0.3));
  atoFuse.position.set(0.24, 0.04, 0.01);
  pcbGroup.add(atoFuse);

  [[-0.08, 0.18], [-0.01, 0.11]].forEach(([cx, cz]) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.085, 16), aluMat);
    cap.position.set(cx, 0.054, cz);
    pcbGroup.add(cap);
  });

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
      bayLidGroup.position.set(0, 0.67 + k * 0.92, 0.14 - k * 0.42);
      mastGroup.position.set(0, 0.42 + explodeAmt * 0.45, -0.78 - explodeAmt * 0.25);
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
// 2. RAAS — SYNCHRONIZED 3-ROVER CHOREOGRAPHY (STRAIGHT -> 10cm AGREE -> RIGHT -> RIGHT)
// =========================================================================
const PHASE_TIMINGS = {
  approach: 0.2,
  negotiate: 4.1,
  turn1: 6.55,
  shift: 8.1,
  turn2: 9.45
};
const TOTAL_CYCLE = 15.6;

function buildRaas() {
  const group = new THREE.Group();
  const aluMat = makeMat(0xd1d5db, 0.82, 0.26);
  const floorMat = makeMat(0xcbbba4, 0.05, 0.85);
  const laneMat = makeMat(0xa3937c, 0.05, 0.85);
  const woodMat = makeMat(0xb69571, 0.05, 0.72);
  const tireMat = makeMat(0xfacc15, 0.1, 0.45);
  const darkMat = makeMat(0x1f2937, 0.4, 0.45);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 1.25 });
  const redBtn = makeMat(0xdc2626, 0.2, 0.35);
  const stopLineMat = new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0xb45309, emissiveIntensity: 0.25 });

  const arena = new THREE.Group();
  group.add(arena);

  const pad = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.04, 2.7), floorMat);
  pad.position.y = 0.02;
  arena.add(pad);

  [[-1.35, 3.34, 0.07], [1.35, 3.34, 0.07]].forEach(([z, w, d]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), aluMat);
    rail.position.set(0, 0.04, z);
    arena.add(rail);
  });
  [[-1.65, 0.07, 2.74], [1.65, 0.07, 2.74]].forEach(([x, w, d]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), aluMat);
    rail.position.set(x, 0.04, 0);
    arena.add(rail);
  });

  // Lane guide lines matching 3 side-by-side rovers + right shift paths
  const laneXs = [-0.82, -0.22, 0.38, -0.38, 0.22, 0.82];
  laneXs.forEach((lx) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.004, 1.56), laneMat);
    strip.position.set(lx, 0.042, 0.18);
    arena.add(strip);
  });

  // 10 cm QR stop threshold floor marker line (at z = -0.50 -> front edge -0.74)
  const stopLine = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.005, 0.018), stopLineMat);
  stopLine.position.set(0.0, 0.043, -0.74);
  arena.add(stopLine);

  // Subtle green LED floor waypoints
  [[-0.82, -0.45], [-0.22, -0.45], [0.38, -0.45], [-0.38, 0.65], [0.22, 0.65], [0.82, 0.65]].forEach(([wx, wz]) => {
    const led = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 12), ledMat);
    led.position.set(wx, 0.044, wz);
    arena.add(led);
  });

  // 2020 Aluminum Gantry Arch at z = -0.92 (QR end of arena)
  const gantry = new THREE.Group();
  [-1.60, 1.60].forEach((x) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.42, 0.07), aluMat);
    col.position.set(x, 1.25, -0.92);
    gantry.add(col);
  });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.07, 0.07), aluMat);
  topRail.position.set(0, 2.42, -0.92);
  const midRail = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.06, 0.06), aluMat);
  midRail.position.set(0, 1.88, -0.92);
  gantry.add(topRail, midRail);

  // 4 Suspended Wood-Framed QR Panels facing +Z toward the approaching rovers
  [-1.02, -0.34, 0.34, 1.02].forEach((px, idx) => {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.03), aluMat);
    drop.position.set(px, 1.77, -0.92);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.035), woodMat);
    frame.position.set(px, 1.48, -0.92);
    const qrFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 0.38),
      new THREE.MeshBasicMaterial({ map: createQrTexture(idx + 3) })
    );
    qrFace.position.set(px, 1.48, -0.901);
    gantry.add(drop, frame, qrFace);
  });
  group.add(gantry);

  // Build 3 Side-by-Side Rovers facing -Z toward QR panels
  const startXs = [-0.82, -0.22, 0.38];
  const zStart = 0.86;
  const zStop = -0.50;
  const shiftDelta = 0.44;
  const badgeColors = [0x1b4d3e, 0xb45309, 0x334155];
  const rovers = [];

  startXs.forEach((rx, idx) => {
    const r = new THREE.Group();
    r.position.set(rx, 0.115, zStart);

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.075, 0.36), aluMat);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.26), makeMat(0x1e293b, 0.35, 0.4));
    deck.position.y = 0.065;
    r.add(chassis, deck);

    // Distinct colored ID plate on top deck
    const idPlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.015, 0.09), makeMat(badgeColors[idx], 0.25, 0.4));
    idPlate.position.set(0, 0.098, 0.03);
    r.add(idPlate);

    // 4 Yellow Wheels
    const wheels = [];
    [[-0.17, -0.11], [0.17, -0.11], [-0.17, 0.11], [0.17, 0.11]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.042, 18), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, -0.02, wz);
      r.add(wheel);
      wheels.push(wheel);
    });

    // Front Agricultural Rake & Range Sensor on local -Z
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.02), darkMat);
    bar.position.set(0, -0.028, -0.235);
    r.add(bar);
    for (let t = -2; t <= 2; t++) {
      const tine = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.05, 0.014), darkMat);
      tine.position.set(t * 0.05, -0.058, -0.235);
      r.add(tine);
    }

    const sensorPod = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.032, 0.045), darkMat);
    sensorPod.position.set(0, 0.05, -0.185);
    r.add(sensorPod);

    // Forward distance sensing beam (points local -Z)
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x16a34a, transparent: true, opacity: 0.5 });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.008, 0.22), beamMat);
    beam.position.set(0, 0.05, -0.32);
    r.add(beam);

    // Wireless inter-robot consensus halo ring above rover (visible during 10 cm negotiation)
    const commMat = new THREE.MeshBasicMaterial({ color: 0x1b4d3e, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
    const commRing = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.21, 24), commMat);
    commRing.rotation.x = -Math.PI / 2;
    commRing.position.set(0, 0.22, 0);
    r.add(commRing);

    if (idx === 1) {
      const rpiMat = makeMat(0x15803d, 0.25, 0.45);
      const rpiBoard = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.022, 0.14), rpiMat);
      rpiBoard.position.set(0, 0.105, 0);
      r.add(rpiBoard);

      [-0.052, 0.052].forEach((px) => {
        const portBlock = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.036), aluMat);
        portBlock.position.set(px, 0.126, 0.055);
        r.add(portBlock);
      });

      const camMount = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.05, 0.025), darkMat);
      camMount.position.set(0, 0.138, -0.065);
      r.add(camMount);

      const camGroup = new THREE.Group();
      camGroup.position.set(0, 0.165, -0.09);
      camGroup.rotation.x = 0.25;

      const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.054, 0.032), darkMat);
      const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.021, 0.026, 18), makeMat(0x0b0f17, 0.65, 0.25));
      camLens.rotation.x = Math.PI / 2;
      camLens.position.set(0, 0, -0.024);
      camGroup.add(camBody, camLens);
      r.add(camGroup);

      const estop = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.036, 14), redBtn);
      estop.position.set(0, 0.115, 0.08);
      r.add(estop);
    }

    group.add(r);
    rovers.push({ mesh: r, wheels, beam, beamMat, commRing, commMat, startX: rx });
  });

  addShadows(group);

  let simTime = 0.0;
  let playing = true;
  let speed = 1.0;
  let explodeGlobal = 0;
  let telemetry = {
    phase: 'approach',
    distCm: 146,
    headingDeg: 0,
    stepIndex: 0,
    playing: true,
    speed: 1.0
  };

  function evaluatePose(timeSec) {
    const cyc = ((timeSec % TOTAL_CYCLE) + TOTAL_CYCLE) % TOTAL_CYCLE;
    let z = zStart;
    let dx = 0;
    let rotY = 0;
    let phase = 'approach';
    let distCm = 146;
    let stepIndex = 0;
    let wheelSpeed = 0;
    let turnRate = 0;
    let showBeam = false;
    let commPulse = 0;

    if (cyc < 3.4) {
      // Phase 1: Straight side-by-side toward QR wall
      const p = cyc / 3.4;
      const e = easeInOutCubic(p);
      z = THREE.MathUtils.lerp(zStart, zStop, e);
      distCm = Math.max(10, Math.round(THREE.MathUtils.lerp(146, 10, e)));
      phase = 'approach';
      stepIndex = Math.min(2, Math.floor(p * 3));
      wheelSpeed = 5.2;
      showBeam = p > 0.35;
    } else if (cyc < 6.4) {
      // Phase 2: Stop together at 10 cm before QR wall & negotiate
      const local = cyc - 3.4;
      z = zStop;
      distCm = 10;
      phase = 'negotiate';
      stepIndex = Math.min(2, Math.floor(local / 0.95));
      showBeam = true;
      commPulse = 0.45 + 0.45 * Math.sin(local * 6.5);
    } else if (cyc < 7.9) {
      // Phase 3: Turn Right 90 deg simultaneously
      const p = (cyc - 6.4) / 1.5;
      const e = easeInOutCubic(p);
      z = zStop;
      rotY = -e * (Math.PI / 2);
      distCm = 10;
      phase = 'turn1';
      turnRate = 3.2;
    } else if (cyc < 9.3) {
      // Phase 4: Side shift in +X
      const p = (cyc - 7.9) / 1.4;
      const e = easeInOutCubic(p);
      z = zStop;
      dx = shiftDelta * e;
      rotY = -Math.PI / 2;
      distCm = 10;
      phase = 'shift';
      wheelSpeed = 4.4;
    } else if (cyc < 10.8) {
      // Phase 5: Turn Right 90 deg AGAIN simultaneously
      const p = (cyc - 9.3) / 1.5;
      const e = easeInOutCubic(p);
      z = zStop;
      dx = shiftDelta;
      rotY = -(Math.PI / 2) - e * (Math.PI / 2);
      distCm = 10;
      phase = 'turn2';
      turnRate = 3.2;
    } else if (cyc < 14.2) {
      // Phase 6: Drive straight back side-by-side along +Z
      const p = (cyc - 10.8) / 3.4;
      const e = easeInOutCubic(p);
      z = THREE.MathUtils.lerp(zStop, zStart, e);
      dx = shiftDelta;
      rotY = -Math.PI;
      distCm = Math.round(THREE.MathUtils.lerp(10, 146, e));
      phase = 'return';
      wheelSpeed = 5.2;
    } else {
      // Phase 7: Smooth reset to start line
      const p = (cyc - 14.2) / 1.4;
      const e = easeInOutCubic(p);
      z = zStart;
      dx = THREE.MathUtils.lerp(shiftDelta, 0, e);
      rotY = THREE.MathUtils.lerp(-Math.PI, -Math.PI * 2, e);
      distCm = 146;
      phase = 'return';
      turnRate = 2.6;
    }

    const headingDeg = Math.round((((-rotY * 180) / Math.PI) % 360 + 360) % 360);
    telemetry = { phase, distCm, headingDeg, stepIndex, playing, speed };

    rovers.forEach((rv, i) => {
      rv.mesh.position.x = rv.startX + dx;
      rv.mesh.position.z = z;
      rv.mesh.position.y = 0.115 + explodeGlobal * (0.28 + i * 0.12);
      rv.mesh.rotation.y = rotY;
      rv.beam.visible = showBeam;
      rv.beamMat.color.setHex(distCm <= 12 ? 0xb45309 : 0x16a34a);
      rv.commMat.opacity = commPulse;
      const sScale = 0.85 + commPulse * 0.45;
      rv.commRing.scale.set(sScale, sScale, 1);

      if (wheelSpeed !== 0) {
        rv.wheels.forEach((w) => { w.rotation.x -= wheelSpeed * 0.03; });
      } else if (turnRate !== 0) {
        rv.wheels.forEach((w, wi) => {
          const isLeft = wi % 2 === 0;
          w.rotation.x += (isLeft ? -1 : 1) * turnRate * 0.025;
        });
      }
    });
  }

  evaluatePose(simTime);

  return {
    group,
    setExplode(amt) {
      explodeGlobal = amt;
      gantry.position.y = amt * 0.55;
      rovers.forEach((rv, i) => {
        rv.mesh.position.y = 0.115 + amt * (0.28 + i * 0.12);
      });
    },
    applyState(st) {
      if (!st) return;
      if (typeof st.playing === 'boolean') playing = st.playing;
      if (typeof st.speed === 'number') speed = st.speed;
      if (st.jumpPhase && PHASE_TIMINGS[st.jumpPhase] !== undefined) {
        simTime = PHASE_TIMINGS[st.jumpPhase];
        evaluatePose(simTime);
      }
      telemetry.playing = playing;
      telemetry.speed = speed;
    },
    getTelemetry() {
      return telemetry;
    },
    update(dt) {
      if (playing) {
        simTime = (simTime + dt * speed) % TOTAL_CYCLE;
      }
      evaluatePose(simTime);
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

  const baseGroup = new THREE.Group();
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.085, 1.58), bodyMat);
  chassis.position.y = 0.05;
  baseGroup.add(chassis);

  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.008, 0.42), makeMat(0x272b33, 0.3, 0.3));
  trackpad.position.set(0, 0.095, 0.48);
  baseGroup.add(trackpad);

  const rgbMat = new THREE.MeshStandardMaterial({
    color: 0x1b4d3e,
    emissive: 0x1b4d3e,
    emissiveIntensity: 1.5
  });
  const rgbUnder = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.01, 0.62), rgbMat);
  rgbUnder.position.set(0, 0.093, -0.14);
  baseGroup.add(rgbUnder);

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 15; col++) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.016, 0.096), keyMat);
      cap.position.set(-0.88 + col * 0.125, 0.102, -0.38 + row * 0.118);
      baseGroup.add(cap);
    }
  }
  group.add(baseGroup);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.09, -0.76);
  lidGroup.rotation.x = -0.32;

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
