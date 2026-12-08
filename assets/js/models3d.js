import * as THREE from 'three';

function addPart(parent, mesh, basePos, explodeVec) {
  mesh.position.copy(basePos);
  mesh.userData.basePos = basePos.clone();
  mesh.userData.explodeVec = explodeVec ? explodeVec.clone() : new THREE.Vector3();
  parent.add(mesh);
  return mesh;
}

function makeWireTexture(bgHex, gridHex, rows = 8, cols = 8) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = gridHex;
  ctx.lineWidth = 2;
  for (let i = 0; i <= cols; i++) {
    const x = (256 / cols) * i;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let j = 0; j <= rows; j++) {
    const y = (256 / rows) * j;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeArucoTexture(idNumber) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#090d14';
  const cell = 16;
  // 6x6 inside 8x8 border
  for (let r = 1; r < 7; r++) {
    for (let col = 1; col < 7; col++) {
      const bit = ((r === 1 || r === 6 || col === 1 || col === 6) ||
        (((r * 5 + col * 3 + idNumber * 7) % 3) === 0));
      if (bit) {
        ctx.fillRect(col * cell, r * cell, cell, cell);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeOmenScreenTexture(accentHex = '#ff234f') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0b0e14';
  ctx.fillRect(0, 0, 512, 320);
  // Sidebar
  ctx.fillStyle = '#131823';
  ctx.fillRect(0, 0, 108, 320);
  ctx.fillStyle = accentHex;
  ctx.fillRect(14, 24, 80, 26);
  ctx.fillStyle = '#1e2738';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(14, 68 + i * 36, 80, 24);
  }
  // Telemetry cards
  ctx.fillStyle = '#151b26';
  ctx.fillRect(128, 24, 174, 122);
  ctx.fillRect(318, 24, 174, 122);
  // Performance graph area
  ctx.fillRect(128, 162, 364, 128);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(142, 265);
  ctx.bezierCurveTo(210, 235, 290, 200, 476, 185);
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('OMEN SPACE v2.8.1', 142, 52);
  ctx.fillStyle = '#10b981';
  ctx.fillText('D3cold SAFE · GL', 330, 52);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeKeyboardTexture(rgbHex = '#ff234f') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#11151d';
  ctx.fillRect(0, 0, 512, 192);
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 15; col++) {
      const x = 16 + col * 32;
      const y = 14 + row * 28;
      ctx.fillStyle = '#1f2633';
      ctx.fillRect(x, y, 26, 22);
      ctx.strokeStyle = rgbHex;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x + 0.5, y + 0.5, 25, 21);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const HOTSPOTS = {
  automarine: [
    {
      id: 1,
      pos: [0, 0.92, 0.0],
      tr: { title: 'Su Geçirmez IP67 Elektronik Kutu', desc: 'Güç dağıtımı, kontrol kartı ve ESC modüllerini deniz ortamından yalıtan şeffaf kapaklı muhafaza.' },
      en: { title: 'IP67 Waterproof Electronics Bay', desc: 'Sealed clear-lid enclosure isolating power distribution, controller, and ESCs from marine splash.' },
      de: { title: 'Wasserdichtes IP67-Elektronikgehäuse', desc: 'Abgedichtetes Gehäuse zum Schutz von Stromverteilung, Steuerung und ESCs auf See.' }
    },
    {
      id: 2,
      pos: [0.35, 0.54, 0.12],
      tr: { title: 'Güç Dağıtım Kartı (PDB) & Sigorta Hattı', desc: '24V LiPo girişini ana sigorta üzerinden itici ESC’lere ve 12V/5V buck dönüştürücülere dağıtır.' },
      en: { title: 'Power Distribution Board (PDB) & Fusing', desc: 'Routes 24V LiPo power through main fusing to thruster ESCs and 12V/5V regulated rails.' },
      de: { title: 'Stromverteilerplatine (PDB) & Sicherung', desc: 'Verteilt 24V LiPo-Leistung über Hauptsicherungen an ESCs sowie 12V/5V-Regler.' }
    },
    {
      id: 3,
      pos: [-0.95, 0.1, -1.65],
      tr: { title: 'Çift Kıç İtici (Port / Sancak)', desc: 'Diferansiyel yönlendirme sağlayan su altı pervaneleri ve kablo rakorlu su geçirmez hatlar.' },
      en: { title: 'Twin Aft Thrusters (Port / Starboard)', desc: 'Differential thrust underwater propellers fed via waterproof cable glands and ESC bus.' },
      de: { title: 'Zwillings-Heckstrahlruder (Backbord/Steuerbord)', desc: 'Differenzialschub-Unterwasserpropeller mit wasserdichten Kabelverschraubungen.' }
    },
    {
      id: 4,
      pos: [0, 1.85, 0.72],
      tr: { title: 'Sensör & GNSS Direği', desc: 'GNSS alıcı, IMU referansı ve 360° çevre algılama sensör başlığı yerleşimi.' },
      en: { title: 'Sensor & GNSS Mast', desc: 'Elevated mast housing GNSS receiver, IMU reference, and 360-degree surface sensing head.' },
      de: { title: 'Sensor- & GNSS-Mast', desc: 'Erhöhter Mast mit GNSS-Empfänger, IMU-Referenz und 360°-Umgebungssensorik.' }
    }
  ],
  raas: [
    {
      id: 1,
      pos: [0, 2.38, 0],
      tr: { title: 'Tepe Kamera & ArUco İzleme Ünitesi', desc: 'Çalışma alanını üstten izleyerek tüm robotların 6DoF / (x, y, θ) konumunu gerçek zamanlı çıkarır.' },
      en: { title: 'Overhead Vision Camera Rig', desc: 'Tracks the entire arena from above to compute real-time (x, y, θ) poses for every robot.' },
      de: { title: 'Deckenkamera-Rig & ArUco-Tracking', desc: 'Erfasst die gesamte Arena von oben und bestimmt (x, y, θ) in Echtzeit.' }
    },
    {
      id: 2,
      pos: [-0.85, 0.45, 0.35],
      tr: { title: 'ArUco İşaretçili Mobil Robot Ünitesi', desc: 'Üst plakasında benzersiz ArUco kimlik etiketi taşıyan diferansiyel sürüşlü ESP32 düğümü.' },
      en: { title: 'ArUco-Tagged Mobile Robot Node', desc: 'Differential-drive ESP32 robot carrying a unique ArUco fiducial marker on its top deck.' },
      de: { title: 'Mobiler Roboter mit ArUco-Marker', desc: 'ESP32-Differenzialroboter mit eindeutigem ArUco-Marker auf der Oberseite.' }
    },
    {
      id: 3,
      pos: [0.95, 0.12, -0.8],
      tr: { title: 'Koordineli Alan Kapsama Zemini', desc: '50.000 ₺ MAKÜ destekli bitirme projesinin görev dağılımı ve kapsama doğrulama sahası.' },
      en: { title: 'Coordinated Coverage Test Arena', desc: 'Multi-robot task allocation and path-overlap verification floor (50,000 TRY university grant).' },
      de: { title: 'Koordiniertes Testfeld (50.000 TRY Förderung)', desc: 'Prüffeld für Aufgabenverteilung und Flächenabdeckung mehrerer Roboter.' }
    }
  ],
  omenspace: [
    {
      id: 1,
      pos: [-0.75, 0.35, -0.35],
      tr: { title: 'Çift Türbin Fan & Bakır Isı Boruları', desc: 'hp-wmi / EC üzerinden bağımsız CPU ve GPU çok noktalı fan eğrileriyle kontrol edilen soğutma mimarisi.' },
      en: { title: 'Dual Turbine Fans & Copper Heatpipes', desc: 'Cooling assembly driven by independent CPU & GPU custom fan curves via hp-wmi and EC.' },
      de: { title: 'Doppellüfter & Kupfer-Heatpipes', desc: 'Kühlsystem mit unabhängigen CPU/GPU-Lüfterkurven über hp-wmi und EC.' }
    },
    {
      id: 2,
      pos: [0.65, 0.35, -0.45],
      tr: { title: 'Hibrit dGPU & MUX Topolojisi (D3cold)', desc: 'v2.8.1 ile uykudaki dGPU’yu uyandırmadan pasif sysfs üzerinden okunan BIOS MUX ve GSK GL yolu.' },
      en: { title: 'Hybrid dGPU & MUX Stage (D3cold)', desc: 'BIOS MUX path read passively via sysfs in v2.8.1 without waking suspended dGPUs.' },
      de: { title: 'Hybrid-dGPU & MUX-Topologie (D3cold)', desc: 'Passive Sysfs-Abfrage in v2.8.1 ohne Aufwecken der schlafenden dGPU.' }
    },
    {
      id: 3,
      pos: [0, 0.48, 0.45],
      tr: { title: 'Per-Key RGB & /sys/class/leds Katmanı', desc: 'led-class-multicolor sürücüsü, HID LampArray ve otomatik OS klavye düzeni algılama desteği.' },
      en: { title: 'Per-Key RGB & /sys/class/leds Layer', desc: 'Backed by led-class-multicolor, HID LampArray, and automatic OS keyboard layout detection.' },
      de: { title: 'Per-Key RGB & /sys/class/leds-Treiber', desc: 'Unterstützt led-class-multicolor, HID LampArray und automatische Layout-Erkennung.' }
    },
    {
      id: 4,
      pos: [0, 1.4, -1.05],
      tr: { title: 'GTK4 + Libadwaita Arayüzü (~3 MB Daemon)', desc: 'Performans başlığı güç senkronu, Donanım | Ağ izleyici sekmeleri ve Network Booster kontrolü.' },
      en: { title: 'GTK4 + Libadwaita UI (~3 MB Daemon)', desc: 'Performance header sync pills, Hardware | Network monitor tabs, and Network Booster controls.' },
      de: { title: 'GTK4 + Libadwaita Oberfläche (~3 MB Daemon)', desc: 'Kompakte Sync-Schalter, Hardware | Netzwerk-Reiter und Network Booster.' }
    }
  ],
  microdrone: [
    {
      id: 1,
      pos: [0, 0.38, 0],
      tr: { title: 'ESP32 Uçuş Kontrol & Telemetri Kartı', desc: 'IMU füzyonu, Wi-Fi telemetri bağlantısı ve PWM motor mikser çıkışlarını yöneten çekirdek kart.' },
      en: { title: 'ESP32 Flight Controller & Telemetry PCB', desc: 'Core board handling IMU fusion, Wi-Fi telemetry link, and 4-channel PWM motor mixing.' },
      de: { title: 'ESP32-Flugsteuerung & Telemetrie-PCB', desc: 'Steuerplatine für IMU-Fusion, WLAN-Telemetrie und PWM-Motormischung.' }
    },
    {
      id: 2,
      pos: [0.95, 0.42, 0.95],
      tr: { title: 'Fırçasız Rotor & Koruma Kafesi', desc: 'Hassas tarım alçak irtifa denemeleri için hafif karbon X-kollar ve koruyucu pervane halkaları.' },
      en: { title: 'Brushless Rotors & Prop Guards', desc: 'Lightweight carbon X-arms and protective ducts designed for low-altitude crop tests.' },
      de: { title: 'Bürstenlose Rotoren & Propellerschutz', desc: 'Leichtbau-X-Rahmen mit Schutzringen für landwirtschaftliche Tiefflugtests.' }
    },
    {
      id: 3,
      pos: [0, -0.25, 0],
      tr: { title: 'Alt Tarım Sensör & Batarya Modülü', desc: 'Mikro-iklim veri ölçüm podu ve ağırlık merkezine hizalanmış LiPo güç paketi.' },
      en: { title: 'Ventral Crop Sensor & LiPo Pack', desc: 'Canopy micro-sensor pod and center-of-gravity balanced LiPo battery cell.' },
      de: { title: 'Unterseitiger Agrarsensor & LiPo-Akku', desc: 'Kompaktes Sensormodul und schwerpunktoptimierter LiPo-Akku.' }
    }
  ],
  alwayson: [
    {
      id: 1,
      pos: [0, 0.42, 0],
      tr: { title: 'Win32 ExecutionState Çekirdeği', desc: 'SetThreadExecutionState bayraklarını doğrudan güncelleyerek ekran ve uyku zamanlayıcılarını sıfır CPU yüküyle yönetir.' },
      en: { title: 'Win32 ExecutionState Core', desc: 'Invokes SetThreadExecutionState directly so display and sleep stay awake at 0% CPU.' },
      de: { title: 'Win32 ExecutionState-Kern', desc: 'Ruft SetThreadExecutionState direkt bei 0% CPU-Last auf.' }
    },
    {
      id: 2,
      pos: [-0.85, 0.95, -0.35],
      tr: { title: 'Sıfır Yük Sistem Tepsisi Akışı', desc: 'Rust ile derlenen <1 MB bellek izli minimalist kullanıcı arayüzü ve tek tıkla zamanlayıcı seçimi.' },
      en: { title: 'Zero-Overhead System Tray UI', desc: 'Compiled in Rust with a sub-1 MB RAM footprint and quick timer/indefinite presets.' },
      de: { title: 'Minimalistisches Rust Tray-UI (<1 MB RAM)', desc: 'Sofortiges Umschalten mit voreingestellten Timern bei minimalem Speicherbedarf.' }
    }
  ]
};

export const BUILDERS = {
  automarine() {
    const root = new THREE.Group();
    const disposables = [];
    const wireMats = [];

    const hullMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.25, roughness: 0.42 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.45, roughness: 0.5 });
    const alumMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.28 });
    const lidMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.3
    });
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.2, roughness: 0.45 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.3, roughness: 0.4 });
    const propMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.5, roughness: 0.25 });

    // Twin catamaran pontoons
    [-0.95, 0.95].forEach((xSign) => {
      const pontoon = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 3.3), hullMat);
      addPart(root, pontoon, new THREE.Vector3(xSign, 0, 0), new THREE.Vector3(xSign * 0.45, -0.25, 0));

      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 4), orangeMat);
      nose.rotation.x = Math.PI / 2;
      nose.rotation.y = Math.PI / 4;
      addPart(root, nose, new THREE.Vector3(xSign, 0, 1.95), new THREE.Vector3(xSign * 0.45, -0.25, 0.4));

      // Aft thruster pods & propellers
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.42, 16), darkMat);
      pod.rotation.x = Math.PI / 2;
      addPart(root, pod, new THREE.Vector3(xSign, -0.18, -1.68), new THREE.Vector3(xSign * 0.45, -0.4, -0.45));

      const propGroup = new THREE.Group();
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.08), propMat);
        blade.rotation.z = (b * Math.PI * 2) / 3;
        blade.rotation.y = 0.35;
        propGroup.add(blade);
      }
      propGroup.userData.spinZ = xSign < 0 ? 0.14 : -0.14;
      addPart(root, propGroup, new THREE.Vector3(xSign, -0.18, -1.94), new THREE.Vector3(xSign * 0.45, -0.4, -0.65));
    });

    // Cross bridge deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 1.75), alumMat);
    addPart(root, deck, new THREE.Vector3(0, 0.24, 0.05), new THREE.Vector3(0, 0.12, 0));

    // Waterproof IP67 Box base
    const boxBase = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.42, 1.24), darkMat);
    addPart(root, boxBase, new THREE.Vector3(0, 0.48, 0), new THREE.Vector3(0, 0.45, 0));

    // Transparent IP67 Lid
    const boxLid = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.1, 1.3), lidMat);
    addPart(root, boxLid, new THREE.Vector3(0, 0.74, 0), new THREE.Vector3(0, 1.25, 0));

    // Internal PDB + LiPo + Twin ESCs
    const pdb = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.56), pcbMat);
    addPart(root, pdb, new THREE.Vector3(0.22, 0.54, 0.12), new THREE.Vector3(0.25, 0.85, 0.15));

    const escLeft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.32), orangeMat);
    const escRight = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.32), orangeMat);
    addPart(root, escLeft, new THREE.Vector3(-0.36, 0.55, -0.25), new THREE.Vector3(-0.35, 0.88, -0.2));
    addPart(root, escRight, new THREE.Vector3(0.36, 0.55, -0.25), new THREE.Vector3(0.35, 0.88, -0.2));

    const lipo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 0.72), darkMat);
    addPart(root, lipo, new THREE.Vector3(-0.32, 0.58, 0.22), new THREE.Vector3(-0.35, 0.75, 0.25));

    // Harness tubes (Port / Starboard power + signal)
    const railDefs = [
      { key: 'port', color: 0xef4444, pts: [[-0.08, 0.56, 0.1], [-0.4, 0.52, -0.3], [-0.95, 0.18, -1.35]] },
      { key: 'stbd', color: 0xf97316, pts: [[0.22, 0.56, 0.1], [0.42, 0.52, -0.3], [0.95, 0.18, -1.35]] },
      { key: 'nav', color: 0x38bdf8, pts: [[0.2, 0.58, 0.35], [0.1, 0.8, 0.68], [0, 1.65, 0.72]] }
    ];
    railDefs.forEach((r) => {
      const curve = new THREE.CatmullRomCurve3(r.pts.map((p) => new THREE.Vector3(...p)));
      const mat = new THREE.MeshStandardMaterial({ color: r.color, emissive: r.color, emissiveIntensity: 0.22 });
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.028, 8, false), mat);
      tube.userData.railKey = r.key;
      wireMats.push({ key: r.key, mat, baseColor: r.color });
      addPart(root, tube, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.65, 0));
    });

    // Sensor / GNSS Mast
    const mastPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.25, 12), alumMat);
    addPart(root, mastPole, new THREE.Vector3(0, 1.15, 0.72), new THREE.Vector3(0, 0.95, 0.45));
    const lidar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.18, 20), darkMat);
    addPart(root, lidar, new THREE.Vector3(0, 1.72, 0.72), new THREE.Vector3(0, 1.35, 0.5));
    const gnss = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), hullMat);
    addPart(root, gnss, new THREE.Vector3(0, 1.9, 0.72), new THREE.Vector3(0, 1.55, 0.52));

    root.userData.disposables = disposables;
    root.userData.onMockupUpdate = (st) => {
      const throttle = (st.throttle ?? 45) / 100;
      root.traverse((o) => {
        if (o.userData.spinZ !== undefined) {
          const sign = o.position.x < 0 ? 1 : -1;
          const active = (o.position.x < 0 ? st.port !== false : st.stbd !== false);
          o.userData.spinZ = active ? sign * (0.04 + throttle * 0.28) : 0;
        }
      });
      wireMats.forEach((w) => {
        const on = st[w.key] !== false;
        w.mat.emissiveIntensity = on ? 0.25 + throttle * 0.45 : 0.0;
        w.mat.color.setHex(on ? w.baseColor : 0x334155);
      });
    };
    return root;
  },

  raas() {
    const root = new THREE.Group();
    const disposables = [];
    const floorTex = makeWireTexture('#0b1220', '#1d3557', 8, 12);
    disposables.push(floorTex);

    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.75 });
    const gantryMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4, roughness: 0.45 });
    const camMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.3 });
    const frustumMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.08, wireframe: true });

    // Arena Base
    const arena = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 2.6), floorMat);
    addPart(root, arena, new THREE.Vector3(0, -0.07, 0), new THREE.Vector3(0, -0.3, 0));

    // Overhead Camera Gantry Pillars + Top Beam
    [[-1.82, -1.2], [1.82, -1.2], [-1.82, 1.2], [1.82, 1.2]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.35, 0.09), gantryMat);
      addPart(root, col, new THREE.Vector3(px, 1.15, pz), new THREE.Vector3(px * 0.2, 0.35, pz * 0.2));
    });
    const topCross = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.09, 0.14), gantryMat);
    addPart(root, topCross, new THREE.Vector3(0, 2.34, 0), new THREE.Vector3(0, 1.1, 0));

    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.24), camMat);
    addPart(root, camHousing, new THREE.Vector3(0, 2.24, 0), new THREE.Vector3(0, 1.25, 0));

    const frustum = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.15, 4, 1, true), frustumMat);
    frustum.rotation.y = Math.PI / 4;
    addPart(root, frustum, new THREE.Vector3(0, 1.12, 0), new THREE.Vector3(0, 0.85, 0));

    // 3 Mobile Robots with ArUco top tags
    const robotSpecs = [
      { id: 1, color: 0xf97316, x: -0.95, z: 0.35 },
      { id: 2, color: 0x22c55e, x: 0.1, z: -0.45 },
      { id: 3, color: 0x0ea5e9, x: 1.05, z: 0.25 }
    ];
    const robots = [];
    robotSpecs.forEach((spec, idx) => {
      const botGroup = new THREE.Group();
      const chassisMat = new THREE.MeshStandardMaterial({ color: spec.color, metalness: 0.25, roughness: 0.45 });
      const pcbMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.5 });
      const arucoTex = makeArucoTexture(spec.id);
      disposables.push(arucoTex);
      const arucoMat = new THREE.MeshStandardMaterial({ map: arucoTex, roughness: 0.4 });

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.1, 20), darkMat);
      addPart(botGroup, base, new THREE.Vector3(0, 0.08, 0), new THREE.Vector3(0, 0, 0));

      [-0.25, 0.25].forEach((wx) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 16), chassisMat);
        wheel.rotation.z = Math.PI / 2;
        addPart(botGroup, wheel, new THREE.Vector3(wx, 0.08, 0), new THREE.Vector3(wx * 0.6, 0, 0));
      });

      const espDeck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.3), pcbMat);
      addPart(botGroup, espDeck, new THREE.Vector3(0, 0.18, 0), new THREE.Vector3(0, 0.35, 0));

      const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.36), arucoMat);
      addPart(botGroup, topPlate, new THREE.Vector3(0, 0.28, 0), new THREE.Vector3(0, 0.72, 0));

      botGroup.userData.robotIdx = idx;
      botGroup.userData.patrolOrigin = new THREE.Vector2(spec.x, spec.z);
      addPart(root, botGroup, new THREE.Vector3(spec.x, 0.02, spec.z), new THREE.Vector3(spec.x * 0.25, 0.25, spec.z * 0.25));
      robots.push(botGroup);
    });

    root.userData.disposables = disposables;
    root.userData.robots = robots;
    root.userData.onMockupUpdate = (st) => {
      if (Array.isArray(st.robots)) {
        st.robots.forEach((r, idx) => {
          const g = robots[idx];
          if (!g) return;
          const wx = (r.x - 0.5) * 3.1;
          const wz = (r.y - 0.5) * 2.1;
          g.userData.basePos.set(wx, 0.02, wz);
          g.rotation.y = -(r.theta || 0);
        });
      }
    };
    return root;
  },

  omenspace() {
    const root = new THREE.Group();
    const disposables = [];
    const screenTex = makeOmenScreenTexture('#ff234f');
    const kbTex = makeKeyboardTexture('#ff234f');
    disposables.push(screenTex, kbTex);

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x131823,
      metalness: 0.45,
      roughness: 0.38,
      transparent: true,
      opacity: 0.88
    });
    const moboMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.3 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const chipMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.25 });
    const fanMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.3 });
    const batMat = new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.2, roughness: 0.55 });
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const kbMat = new THREE.MeshStandardMaterial({ map: kbTex, emissiveMap: kbTex, emissive: 0xffffff, emissiveIntensity: 0.6 });
    const lightbarMat = new THREE.MeshStandardMaterial({ color: 0xff234f, emissive: 0xff234f, emissiveIntensity: 1.2 });

    // Lower chassis shell
    const baseShell = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 2.0), chassisMat);
    addPart(root, baseShell, new THREE.Vector3(0, 0.07, 0), new THREE.Vector3(0, -0.45, 0));

    // Motherboard + Dual Heatsink + Copper Pipes + Battery
    const mobo = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.04, 1.15), moboMat);
    addPart(root, mobo, new THREE.Vector3(0, 0.18, -0.35), new THREE.Vector3(0, -0.1, -0.1));

    const cpuDie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.32), chipMat);
    const gpuDie = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.4), chipMat);
    addPart(root, cpuDie, new THREE.Vector3(-0.25, 0.22, -0.35), new THREE.Vector3(0, 0.15, -0.1));
    addPart(root, gpuDie, new THREE.Vector3(0.45, 0.22, -0.42), new THREE.Vector3(0, 0.15, -0.1));

    const heatpipe = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.045, 0.16), copperMat);
    addPart(root, heatpipe, new THREE.Vector3(0.05, 0.27, -0.42), new THREE.Vector3(0, 0.42, -0.15));

    // Dual Turbine Fans
    const fanMeshes = [];
    [-0.85, 0.95].forEach((fx) => {
      const turbine = new THREE.Group();
      for (let i = 0; i < 8; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 0.05), fanMat);
        fin.rotation.y = (i * Math.PI) / 4;
        turbine.add(fin);
      }
      turbine.userData.spinY = 0.09;
      fanMeshes.push(turbine);
      addPart(root, turbine, new THREE.Vector3(fx, 0.24, -0.42), new THREE.Vector3(fx * 0.25, 0.55, -0.2));
    });

    // Battery pack (WMI 0x2B protected)
    const battery = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.07, 0.58), batMat);
    addPart(root, battery, new THREE.Vector3(0, 0.18, 0.56), new THREE.Vector3(0, 0.05, 0.45));

    // Keyboard & Lightbar Deck
    const kbDeck = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.03, 1.02), kbMat);
    addPart(root, kbDeck, new THREE.Vector3(0, 0.34, -0.1), new THREE.Vector3(0, 0.95, 0));

    const lightbar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 0.06), lightbarMat);
    addPart(root, lightbar, new THREE.Vector3(0, 0.2, 0.99), new THREE.Vector3(0, 0.7, 0.65));

    // Display Lid (tilted back ~108 deg)
    const lidGroup = new THREE.Group();
    const lidBack = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.85, 0.06), chassisMat);
    lidGroup.add(lidBack);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.65), screenMat);
    screen.position.set(0, 0, 0.035);
    lidGroup.add(screen);
    lidGroup.position.set(0, 1.24, -1.16);
    lidGroup.rotation.x = -0.22;
    addPart(root, lidGroup, new THREE.Vector3(0, 1.24, -1.16), new THREE.Vector3(0, 1.45, -0.6));

    root.userData.disposables = disposables;
    root.userData.onMockupUpdate = (st) => {
      const rpmNorm = Math.max(0.15, (st.fanRpm ?? 2800) / 6000);
      fanMeshes.forEach((f) => {
        f.userData.spinY = 0.03 + rpmNorm * 0.28;
      });
      if (st.rgbHex && st.rgbHex !== root.userData.lastRgbHex) {
        root.userData.lastRgbHex = st.rgbHex;
        lightbarMat.color.set(st.rgbHex);
        lightbarMat.emissive.set(st.rgbHex);
        const prevTex = kbMat.map;
        const newKb = makeKeyboardTexture(st.rgbHex);
        disposables.push(newKb);
        kbMat.map = newKb;
        kbMat.emissiveMap = newKb;
        kbMat.needsUpdate = true;
        if (prevTex && typeof prevTex.dispose === 'function') prevTex.dispose();
      }
    };
    return root;
  },

  microdrone() {
    const root = new THREE.Group();
    const disposables = [];
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.35 });
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45, metalness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.25 });
    const rotorMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, roughness: 0.2 });
    const sensorMat = new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.35, roughness: 0.4 });

    // Carbon X-Arms
    [Math.PI / 4, -Math.PI / 4].forEach((ang) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.07, 0.16), carbonMat);
      arm.rotation.y = ang;
      addPart(root, arm, new THREE.Vector3(0, 0.1, 0), new THREE.Vector3(0, 0, 0));
    });

    // Center ESP32 Flight Controller PCB
    const fc = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.68), pcbMat);
    addPart(root, fc, new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(0, 0.72, 0));
    const rfShield = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.32), goldMat);
    addPart(root, rfShield, new THREE.Vector3(0, 0.3, 0.06), new THREE.Vector3(0, 1.05, 0.1));

    // LiPo + Ventral crop sensor pod
    const lipo = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.82), carbonMat);
    addPart(root, lipo, new THREE.Vector3(0, -0.05, 0), new THREE.Vector3(0, -0.45, 0));
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.16, 16), sensorMat);
    addPart(root, pod, new THREE.Vector3(0, -0.22, 0.12), new THREE.Vector3(0, -0.85, 0.2));

    // 4 Rotors + Guards
    const rotors = [];
    [[0.92, 0.92], [-0.92, 0.92], [0.92, -0.92], [-0.92, -0.92]].forEach(([mx, mz], i) => {
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.18, 16), goldMat);
      addPart(root, bell, new THREE.Vector3(mx, 0.22, mz), new THREE.Vector3(mx * 0.3, 0.3, mz * 0.3));

      const guard = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.028, 8, 24), carbonMat);
      guard.rotation.x = Math.PI / 2;
      addPart(root, guard, new THREE.Vector3(mx, 0.26, mz), new THREE.Vector3(mx * 0.45, 0.55, mz * 0.45));

      const prop = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.02, 0.11), rotorMat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.92), rotorMat);
      prop.add(b1, b2);
      prop.userData.spinY = (i % 2 === 0 ? 0.22 : -0.22);
      rotors.push(prop);
      addPart(root, prop, new THREE.Vector3(mx, 0.34, mz), new THREE.Vector3(mx * 0.35, 0.92, mz * 0.35));
    });

    root.userData.disposables = disposables;
    root.userData.onMockupUpdate = (st) => {
      const thr = (st.throttle ?? 55) / 100;
      rotors.forEach((r, idx) => {
        r.userData.spinY = (idx % 2 === 0 ? 1 : -1) * (0.06 + thr * 0.34);
      });
      root.rotation.z = -((st.roll ?? 0) * Math.PI) / 180;
      root.rotation.x = ((st.pitch ?? 0) * Math.PI) / 180;
    };
    return root;
  },

  alwayson() {
    const root = new THREE.Group();
    const disposables = [];
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.38 });
    const icMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.4 });
    const coreMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 0.9 });
    const pinMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 });

    // Workstation monitor + IC substrate visualization
    const carrier = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 1.8), baseMat);
    addPart(root, carrier, new THREE.Vector3(0, 0.06, 0), new THREE.Vector3(0, -0.45, 0));

    const icPkg = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 1.15), icMat);
    addPart(root, icPkg, new THREE.Vector3(0.25, 0.22, 0.15), new THREE.Vector3(0.15, 0.35, 0.15));

    const dieCore = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.54), coreMat);
    addPart(root, dieCore, new THREE.Vector3(0.25, 0.36, 0.15), new THREE.Vector3(0.15, 0.85, 0.15));

    for (let i = -3; i <= 3; i++) {
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.18), pinMat);
      addPart(root, p1, new THREE.Vector3(0.25 + i * 0.15, 0.16, 0.78), new THREE.Vector3(0.15, 0.35, 0.25));
      const p2 = p1.clone();
      addPart(root, p2, new THREE.Vector3(0.25 + i * 0.15, 0.16, -0.48), new THREE.Vector3(0.15, 0.35, -0.1));
    }

    const screenStand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 0.18), baseMat);
    addPart(root, screenStand, new THREE.Vector3(-0.75, 0.45, -0.5), new THREE.Vector3(-0.35, 0.25, -0.3));
    const monitor = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.86, 0.08), baseMat);
    addPart(root, monitor, new THREE.Vector3(-0.75, 0.95, -0.35), new THREE.Vector3(-0.45, 0.75, -0.35));

    root.userData.disposables = disposables;
    root.userData.onMockupUpdate = (st) => {
      const awake = st.display || st.system;
      coreMat.color.setHex(awake ? 0x22c55e : 0x64748b);
      coreMat.emissive.setHex(awake ? 0x22c55e : 0x1e293b);
      coreMat.emissiveIntensity = awake ? 1.15 : 0.15;
    };
    return root;
  }
};
