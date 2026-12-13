export const FLAGSHIP_PROJECTS = {
  automarine: {
    id: 'automarine',
    cat: 'hardware',
    badgeClass: 'badge-teal',
    links: [
      { key: 'openAtelier', url: 'atelier.html?project=automarine', primary: true },
      { key: 'inspectPcbBtn', url: 'atelier.html?project=automarine&inspect=pcb', amber: true }
    ],
    media: [
      { src: 'assets/img/automarine-usv.jpg', key: 'tabUsv', contain: false },
      { src: 'assets/img/automarine-pcb.jpg', key: 'tabPcb', contain: false },
      { src: 'assets/img/ida-schematic.jpg', key: 'tabSchematic', contain: true }
    ],
    tr: {
      title: 'Automarine — 6S İnsansız Deniz Aracı & Güç Dağıtım Sistemi',
      shortTitle: 'Automarine (6S İDA)',
      status: 'Aktif · TEKNOFEST',
      meta: 'Elektronik Sorumlusu · 6S 25.2V',
      desc: 'TEKNOFEST İnsansız Deniz Aracı yarışmasına hazırlanan takımda elektronik sorumlusu olarak görev alıyorum. Araç içi 85×65 mm 6S güç dağıtım ve kontrol kartını (XT90-M giriş, 50A MIDI ana sigorta, LM5069 hot-swap, INA226 telemetri, LM76005 12V/5A Jetson Orin Nano beslemesi, Pixhawk 6C & 6N137 optokuplör PWM izolasyonu), DEGZ Mitras + 70A ESC çift itici bağlantısını ve IP67 su geçirmez kutu yerleşimini tasarlıyorum.',
      specs: [
        ['Görev & Takım', 'Elektronik Sorumlusu · TEKNOFEST İDA'],
        ['Batarya & Koruma', '6S LiPo 25.2V (16Ah) · XT90-M · 50A MIDI · LM5069'],
        ['İtici & Kontrol', '2× DEGZ Mitras + 70A ESC · 2× 6N137 Opto İzolasyon'],
        ['Hesaplama & Kart', 'Jetson Orin Nano · Pixhawk 6C · 85×65 mm ENIG PCB']
      ],
      benchDesc: 'Sağdaki sürgülerle sol/sağ DEGZ Mitras iticilerini test edebilir, "6S PDB\'yi Çıkar" düğmesiyle su geçirmez gövdenin içindeki özel güç kartını dışarı çıkarıp yakından inceleyebilirsiniz.'
    },
    en: {
      title: 'Automarine — 6S Unmanned Surface Vehicle & Power Architecture',
      shortTitle: 'Automarine (6S USV)',
      status: 'Active · TEKNOFEST',
      meta: 'Electronics Lead · 6S 25.2V',
      desc: 'Electronics lead for the TEKNOFEST Unmanned Surface Vehicle team. Responsible for the custom 85×65 mm 6S Power & Control PCB (XT90-M input, 50A MIDI main fuse, LM5069 hot-swap, INA226 sensing, LM76005 12V/5A Jetson Orin Nano rail, Pixhawk 6C & 6N137 optocoupler PWM isolation), dual DEGZ Mitras + 70A ESC propulsion wiring, and IP67 waterproof enclosure.',
      specs: [
        ['Role & Stage', 'Electronics Lead · TEKNOFEST USV'],
        ['Power & Protection', '6S LiPo 25.2V (16Ah) · XT90-M · 50A MIDI · LM5069'],
        ['Propulsion & Iso', 'Dual DEGZ Mitras + 70A ESC · 6N137 Opto PWM'],
        ['Compute & PCB', 'Jetson Orin Nano · Pixhawk 6C · 85×65 mm ENIG']
      ],
      benchDesc: 'Drive both DEGZ Mitras thrusters interactively or click "Extract 6S PDB" to open the waterproof bay and inspect the custom 85×65 mm PCB emerging from the hull.'
    },
    de: {
      title: 'Automarine — 6S Unbemanntes Wasserfahrzeug & PDB-System',
      shortTitle: 'Automarine (6S USV)',
      status: 'Aktiv · TEKNOFEST',
      meta: 'Elektronik-Leitung · 6S 25,2V',
      desc: 'Elektronik-Leitung im TEKNOFEST-Team für unbemannte Wasserfahrzeuge: Entwicklung der 85×65 mm 6S-Stromverteilerplatine (XT90-M, 50A-Sicherung, LM5069, INA226, Jetson Orin Nano 12V/5A Buck, Pixhawk 6C, 6N137 Optokoppler) sowie Dual-DEGZ-Mitras-Antrieb und IP67-Gehäuse.',
      specs: [
        ['Rolle & Projekt', 'Elektronik-Leitung · TEKNOFEST USV'],
        ['Versorgung & Schutz', '6S LiPo 25,2V · XT90-M · 50A MIDI · LM5069'],
        ['Antrieb & Isolation', '2× DEGZ Mitras + 70A ESC · 6N137 Opto-PWM'],
        ['Rechner & Platine', 'Jetson Orin Nano · Pixhawk 6C · 85×65 mm ENIG']
      ],
      benchDesc: 'Steuern Sie beide DEGZ-Mitras-Antriebe direkt oder fahren Sie die 85×65 mm 6S-Platine per Klick aus dem geschützten IP67-Gehäuse heraus.'
    }
  },
  raas: {
    id: 'raas',
    cat: 'hardware',
    badgeClass: 'badge-amber',
    links: [
      { key: 'openAtelier', url: 'atelier.html?project=raas', primary: true }
    ],
    media: [
      { src: 'assets/img/raas-platform.jpg', key: 'tabStudio', contain: false },
      { src: 'assets/img/raas-real.jpg', key: 'tabReal', contain: false }
    ],
    tr: {
      title: 'RAAS — Çoklu Mobil Robot Kapsama ve Görev Paylaşımı Test Platformu',
      shortTitle: 'RAAS Platformu',
      status: 'Bitirme · TÜBİTAK 2209-A',
      meta: '50.000 ₺ Destek · TEKNOFEST Yarı Final',
      desc: 'Burdur Mehmet Akif Ersoy Üniversitesi\'nde 50.000 ₺ destekle yürütülen ve TEKNOFEST\'te yarı finale kalan TÜBİTAK 2209-A bitirme projem. 2020 alüminyum sigma profil portal çerçeve, tepe kamerası, 4 adet askılı QR/ArUco hedef paneli ve yeşil LED işaretli test zemininde ön tırmıklı 3 otonom mobil robotun koordineli alan kapsama ve görev paylaşımını doğruluyor.',
      specs: [
        ['Program & Derece', 'TÜBİTAK 2209-A · TEKNOFEST Yarı Final'],
        ['Hibe Desteği', '50.000 ₺ MAKÜ Üniversite Desteği'],
        ['Görsel Konumlama', 'Tepe Kamerası · 4× Askılı QR / ArUco Paneli'],
        ['Robot Filosu', '3× Diferansiyel Rover · Ön Tırmık & Acil Stop']
      ],
      benchDesc: 'Aktif robotu seçerek 3D arena zeminindeki yeşil LED hedef noktalarına görev atayabilir, tepe kamerası konumlama koordinatlarını ve kapsama oranını canlı takip edebilirsiniz.'
    },
    en: {
      title: 'RAAS — Multi-Robot Coverage & Task Allocation Test Platform',
      shortTitle: 'RAAS Platform',
      status: 'Thesis · TÜBİTAK 2209-A',
      meta: '50,000 TRY Grant · TEKNOFEST Semi-Final',
      desc: 'Graduation research platform backed by a 50,000 TRY MAKÜ grant and TÜBİTAK 2209-A support (TEKNOFEST Semi-Finalist). Features a 2020 aluminum extrusion gantry, centered overhead vision camera, 4 suspended QR reference panels, green LED floor grid markers, and 3 compact 4-wheel agricultural rovers validating multi-robot task allocation.',
      specs: [
        ['Program & Result', 'TÜBİTAK 2209-A · TEKNOFEST Semi-Final'],
        ['Grant Support', '50,000 TRY MAKÜ University Grant'],
        ['Localization', 'Overhead Camera · 4× Suspended QR Panels'],
        ['Fleet Nodes', '3× Differential Rovers · Rake Tines & E-Stop']
      ],
      benchDesc: 'Select a rover to reassign green LED floor waypoints, inspect overhead camera coordinates, and monitor multi-robot arena coverage in real time.'
    },
    de: {
      title: 'RAAS — Multi-Roboter-Abdeckungs- & Aufgabenverteilungs-Plattform',
      shortTitle: 'RAAS-Plattform',
      status: 'Abschlussarbeit · TÜBİTAK 2209-A',
      meta: '50.000 TRY Zuschuss · Halbfinale',
      desc: 'Mit 50.000 TRY unterstütztes TÜBİTAK-2209-A-Abschlussprojekt (TEKNOFEST-Halbfinale): Aluminium-Portalrahmen mit Deckenkamera, 4 abgehängten QR-Referenztafeln, grünen Boden-Markern und 3 kompakten Allrad-Rovern zur Validierung koordinierter Flächenabdeckung.',
      specs: [
        ['Programm & Status', 'TÜBİTAK 2209-A · TEKNOFEST-Halbfinale'],
        ['Förderung', '50.000 TRY Universitätszuschuss'],
        ['Ortung', 'Deckenkamera · 4× Abgehängte QR-Tafeln'],
        ['Roboterflotte', '3× Differenzial-Rover · Rechen & Not-Aus']
      ],
      benchDesc: 'Wählen Sie einen Rover aus, weisen Sie ihm grüne Boden-Wegpunkte zu und verfolgen Sie die Deckenkamera-Koordinaten in Echtzeit.'
    }
  },
  omenspace: {
    id: 'omenspace',
    cat: 'software',
    badgeClass: 'badge-cobalt',
    links: [
      { key: 'openSite', url: 'https://omenspace.github.io', primary: true },
      { key: 'openRepo', url: 'https://github.com/omenspace/omen-space' },
      { key: 'openAtelier', url: 'atelier.html?project=omenspace' }
    ],
    media: [
      { src: 'assets/img/omen-laptop.jpg', key: 'tabLaptop', contain: false },
      { src: 'assets/img/omenspace-perf.png', key: 'tabUi', contain: true }
    ],
    tr: {
      title: 'OMEN Space v2.8.2 — Linux Donanım Kontrol Merkezi & Çekirdek Sürücüleri',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Aktif · 290+ ★ · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Kart',
      desc: 'HP OMEN, Victus ve Transcend dizüstü bilgisayarlar için ~3 MB boyutunda yetki ayrımlı Rust daemon (omen-space-daemon), GTK4 + Libadwaita arayüzü, Polkit güvenlik katmanı, Network Booster ve özel DKMS çekirdek sürücüleriyle (hp-wmi & hp-omen-extra) geliştirdiğim açık kaynak kontrol merkezi. Şimdi omenspace GitHub organizasyonu altında sürdürülüyor.',
      specs: [
        ['Sürüm & Organizasyon', 'v2.8.2 · github.com/omenspace'],
        ['Donanım Veritabanı', '107 Model · 94 Doğrulanmış Kart'],
        ['Mimari & Arayüz', '~3 MB Rust D-Bus · GTK4 + Libadwaita · Polkit'],
        ['Çekirdek Modülleri', 'hp-wmi (çift PWM) · hp-omen-extra (led-class-multicolor)']
      ],
      benchDesc: 'Eco / Balanced / Performance profillerini, CPU-GPU fan devirlerini ve 4 bölgeli RGB renklerini değiştirerek 3D dizüstü bilgisayardaki soğutma ve klavye tepkisini gözlemleyin.'
    },
    en: {
      title: 'OMEN Space v2.8.2 — Native Linux Hardware Suite & DKMS Drivers',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Active · 290+ ★ · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Open-source Linux hardware control center for HP OMEN, Victus, and Transcend laptops maintained under the omenspace GitHub organization: ~3 MB privilege-separated Rust D-Bus daemon, GTK4 + Libadwaita GUI, Polkit authorization & security auditing, Network Booster, and custom DKMS drivers (hp-wmi & hp-omen-extra).',
      specs: [
        ['Release & Org', 'v2.8.2 · github.com/omenspace'],
        ['Hardware Matrix', '107 Models · 94 Verified Boards'],
        ['Stack & Security', '~3 MB Rust D-Bus · GTK4 + Libadwaita · Polkit'],
        ['Kernel Modules', 'hp-wmi (dual PWM) · hp-omen-extra (led-class-multicolor)']
      ],
      benchDesc: 'Switch Eco / Balanced / Performance modes, adjust CPU/GPU fan RPMs, and customize 4-zone RGB zones live on the 3D laptop hardware.'
    },
    de: {
      title: 'OMEN Space v2.8.2 — Linux-Hardware-Suite & DKMS-Kernel-Treiber',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Aktiv · 290+ ★ · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Unter der Organisation omenspace gepflegtes Open-Source-Kontrollzentrum für HP OMEN-, Victus- und Transcend-Notebooks auf Linux: ~3 MB Rust-D-Bus-Daemon mit Polkit-Trennung, GTK4/Libadwaita-GUI, Sicherheits-Tab, Network Booster sowie DKMS-Treibern (hp-wmi & hp-omen-extra).',
      specs: [
        ['Version & Org', 'v2.8.2 · github.com/omenspace'],
        ['Board-Datenbank', '107 Modelle · 94 Verifiziert'],
        ['Architektur', '~3 MB Rust D-Bus · GTK4 + Libadwaita · Polkit'],
        ['Kernel-Module', 'hp-wmi (Dual-PWM) · hp-omen-extra']
      ],
      benchDesc: 'Testen Sie Eco / Balanced / Performance, Lüfterdrehzahlen und 4-Zonen-RGB direkt am interaktiven 3D-Notebook.'
    }
  }
};

export const ARCHIVE_PROJECTS = [
  {
    id: 'microdrone',
    cat: 'hardware',
    thumb: 'assets/img/microdrone-diy.jpg',
    url: null,
    tr: {
      name: 'Hassas Tarım Mikro-Drone',
      meta: 'ESP32 · TÜBİTAK Şartlı Kabul (Tamamlandı)',
      desc: 'Düşük irtifada tarımsal ölçüm deneyleri için tasarlanan, IMU dengelemeli ve 4 kanallı PWM diferansiyel mikserli ESP32 mikro quadcopter. TÜBİTAK şartlı kabulü aldıktan sonra donanım kısıtları nedeniyle o aşamada sonlandırıldı.',
      tags: ['ESP32', '4-Kanallı PWM', 'IMU Stabilizasyon', 'TÜBİTAK']
    },
    en: {
      name: 'Precision Agriculture Micro-Drone',
      meta: 'ESP32 · TÜBİTAK Conditional Acceptance (Concluded)',
      desc: 'Compact DIY ESP32 micro-quadcopter with IMU attitude stabilization and 4-channel PWM mixing built for low-altitude precision agriculture tests; concluded at the conditional-acceptance milestone.',
      tags: ['ESP32', '4-Ch PWM', 'IMU', 'TÜBİTAK']
    },
    de: {
      name: 'Präzisionslandwirtschafts-Mikrodrohne',
      meta: 'ESP32 · TÜBİTAK Bedingte Annahme',
      desc: 'Kompakter DIY-ESP32-Mikro-Quadcopter mit IMU-Stabilisierung und 4-Kanal-PWM-Mischer für Agrarversuche; nach bedingter Zusage abgeschlossen.',
      tags: ['ESP32', '4-Kanal PWM', 'IMU', 'TÜBİTAK']
    }
  },
  {
    id: 'hp-wmi-extended',
    cat: 'software',
    url: 'https://github.com/omenspace/hp-wmi-extended',
    tr: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux DKMS Çekirdek Modülü · omenspace',
      desc: 'HP dizüstü bilgisayarlar için bağımsız, yamalı hp-wmi sürücüsü: manuel fan hızı (pwm1/pwm2 & fan*_target), platform profilleri, GPU MUX geçişi, cTGP/PPAB ve güvenli pil şarj sınırı.',
      tags: ['Linux Kernel C', 'DKMS', 'Secure Boot MOK', 'Dual PWM']
    },
    en: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux DKMS Kernel Module · omenspace',
      desc: 'Standalone extended hp-wmi DKMS driver unlocking dual-channel PWM fan control, platform profiles, hardware-gated GPU MUX, GPU Dynamic Boost, and safe battery charge limits.',
      tags: ['Linux Kernel C', 'DKMS', 'Secure Boot MOK', 'Dual PWM']
    },
    de: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux-DKMS-Kernelmodul · omenspace',
      desc: 'Eigenständiger erweiterter hp-wmi-Treiber mit Dual-Channel-PWM-Lüftersteuerung, Plattformprofilen, GPU-MUX und Ladelimit.',
      tags: ['Linux-Kernel C', 'DKMS', 'Secure Boot', 'Dual-PWM']
    }
  },
  {
    id: 'hp-rgb-lighting',
    cat: 'software',
    url: 'https://github.com/omenspace/hp-rgb-lighting',
    tr: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux LED Companion Sürücüsü · omenspace',
      desc: 'Ana hp-wmi sürücüsüyle çakışmadan çalışan hafif çekirdek yardımcı sürücüsü; led-class-multicolor üzerinden 4 bölgeli klavye RGB, kasa ışık çubuğu (lightbar) ve Win-Key kilidi sunar.',
      tags: ['led-class-multicolor', '12 ms WMI Batch', 'Lightbar']
    },
    en: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux LED Companion Driver · omenspace',
      desc: 'Non-conflicting companion kernel module exposing 4-zone keyboard RGB, chassis lightbars, desktop brightness slider sync, and win_lock via standard led-class-multicolor.',
      tags: ['led-class-multicolor', '12 ms WMI Batch', 'Lightbar']
    },
    de: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux-LED-Begleittreiber · omenspace',
      desc: 'Konfliktfreies Kernelmodul für 4-Zonen-Tastatur-RGB, Lightbar und Win-Key-Sperre über led-class-multicolor.',
      tags: ['led-class-multicolor', '12 ms WMI', 'Lightbar']
    }
  },
  {
    id: 'alwayson',
    cat: 'software',
    url: 'https://github.com/yunusemreyl/AlwaysOn',
    tr: {
      name: 'AlwaysOn',
      meta: 'Rust · Yerel Win32 API Tepsi Aracı',
      desc: 'Windows üzerinde SetThreadExecutionState çağrısıyla ekran ve sistem uykusunu %0 CPU ve <1 MB bellek tüketimiyle engelleyen hafif tepsi yardımcı aracı.',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    },
    en: {
      name: 'AlwaysOn',
      meta: 'Rust · Native Win32 Tray Utility',
      desc: 'Minimalist Windows tray utility preventing display/system sleep via SetThreadExecutionState with 0% CPU and under 1 MB memory footprint.',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    },
    de: {
      name: 'AlwaysOn',
      meta: 'Rust · Natives Win32-Tray-Tool',
      desc: 'Ressourcenschonendes Windows-Tray-Tool auf Basis von SetThreadExecutionState (<1 MB RAM, 0% CPU-Last).',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    }
  }
];

export const I18N = {
  tr: {
    skip: 'İçeriğe geç',
    brandTag: 'EEM · Gömülü & Linux',
    navHome: 'Ana Sayfa',
    navProjects: 'Projeler',
    navAtelier: 'Mockup Atölyesi',
    kickerHome: 'MAKÜ · Elektrik-Elektronik Mühendisliği · Denizli / Burdur',
    heroTitle: 'Donanım mimarisi, gömülü robotik ve Linux sistem yazılımları.',
    bio1: 'Burdur Mehmet Akif Ersoy Üniversitesi’nde Elektrik-Elektronik Mühendisliği okuyorum. 6S yüksek akım güç dağıtım kartları, çoklu mobil robot test platformları ve Linux çekirdek/kullanıcı alanı donanım araçları geliştiriyorum.',
    bio2: 'Şu an 50.000 ₺ üniversite destekli <b>RAAS</b> bitirme projemi yürütüyor, TEKNOFEST <b>Automarine</b> İDA takımında elektronik sorumluluğunu üstleniyor ve HP OMEN/Victus dizüstü bilgisayarlar için <b>OMEN Space v2.8.2</b>’yi <b>omenspace</b> organizasyonu altında sürdürüyorum.',
    ctaProjects: 'Projeleri İncele',
    ctaAtelier: 'Mockup Atölyesini Aç',
    heroOpenAtelier: 'Atölyede incele →',
    m1k: 'Bitirme Projesi',
    m1v: 'RAAS Test Platformu',
    m1s: 'TÜBİTAK 2209-A · 50.000 ₺ Destek',
    m2k: 'TEKNOFEST İDA',
    m2v: 'Automarine 6S',
    m2s: '85×65 mm ENIG PDB · IP67 · 2×70A ESC',
    m3k: 'Açık Kaynak',
    m3v: 'OMEN Space v2.8.2',
    m3s: 'Rust · C DKMS · GTK4 · 107 Kart',
    m4k: 'Altyapı',
    m4v: 'Jetson · Pixhawk · Linux',
    m4s: 'Gerçek donanım üzerinde doğrulama',
    secPreviewTitle: 'Öne Çıkan Sistemler',
    secPreviewSub: 'Donanım şeması, fiziksel prototip ve stüdyo 3D incelemesi birbirinden ayrı sayfalarda sadeleştirildi.',
    secAllProjects: 'Tüm projeleri gör →',
    secFocusTitle: 'Mühendislik Odağı & Çalışma Şekli',
    f1t: 'Elektronik & Yüksek Akım Güç Dağıtımı',
    f1p: 'XT90-M/XT60-F güç mimarisi, LM5069 hot-swap ön şarj, INA226 telemetri, LM76005 buck regülasyonu, optokuplör PWM izolasyonu ve IP67 su geçirmez kablolama.',
    f2t: 'Çoklu Robotik & İnsansız Deniz Araçları',
    f2p: 'Tepe kameralı ArUco görsel konumlama ile alan kapsama doğrulaması (RAAS) ve çift iticili otonom yüzey aracı (Automarine) entegrasyonu.',
    f3t: 'Linux Çekirdek Sürücüleri & Rust Araçları',
    f3p: 'HP WMI/EC DKMS modülleri (hp-wmi, hp-omen-extra), Polkit yetki ayrımlı ~3 MB Rust D-Bus daemonları ve GTK4/Libadwaita masaüstü uygulamaları.',
    workflowNote: '<b>Mühendislik Notu:</b> Yazılım tarafında geliştirme hızını artırmak için yapay zekâ araçlarından aktif olarak yararlanıyor; sistem mimarisi, donanım tasarımı ve fiziksel prototip doğrulamasını ise bizzat üstleniyorum.',
    footerLoc: 'Denizli / Burdur, Türkiye · Elektrik-Elektronik Mühendisliği',
    footerDesc: 'Donanım tasarımı, robotik projeler veya açık kaynak katkılar için her zaman iletişime geçebilirsiniz.',
    // Projects Page
    projKicker: 'Proje Arşivi & Teknik Döküm',
    projTitle: 'Seçilmiş mühendislik projeleri ve donanım mimarileri.',
    projSub: 'Fiziksel donanımı, PCB şeması veya stüdyo çıktısı bulunan projeler görselleriyle; diğer çekirdek sürücüleri ve araçlar ise doğrudan sade liste olarak sunulmuştur.',
    fAll: 'Tümü',
    fHw: 'Robotik & Donanım',
    fSw: 'Linux & Yazılım',
    archiveTitle: 'Diğer Projeler & Bağımsız Çekirdek Modülleri',
    archiveSub: 'Ayrıca 3D simülasyon gerektirmeyen bağımsız Linux sürücüleri ve sistem araçları.',
    tabUsv: 'Stüdyo İDA',
    tabPcb: '6S PDB Kartı',
    tabSchematic: 'Bağlantı Şeması',
    tabStudio: 'Stüdyo Görünümü',
    tabReal: 'Gerçek Laboratuvar',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'Arayüz Yakın Çekim',
    zoomHint: 'Büyütmek için tıklayın',
    openAtelier: '3D Mockup Atölyesinde İncele →',
    inspectPcbBtn: '6S PDB’yi İçinden Çıkar →',
    openSite: 'Web Sitesi',
    openRepo: 'GitHub Deposu',
    viewRepo: 'GitHub →',
    // Atelier Page
    atKicker: 'Ayrı Stüdyo Sayfası · Three.js PBR',
    atTitle: '3D Donanım & Etkileşimli Mockup Atölyesi',
    atSub: 'Gerçek fiziksel tasarımlara dayanan 3 ana sistemin 360° incelenebilir 3D modelleri, patlatılmış görünüm kontrolleri ve canlı simülasyon tezgâhı.',
    hudHint: 'Sürükle: 360° · Tekerlek: Yakınlaş · Ok Tuşları',
    explodeLabel: 'Patlatma',
    extractPcbOn: '6S PDB İçeride — Yakınlaşıp Çıkar',
    extractPcbOff: '6S PDB Dışarıda — Gövdeye Yerleştir',
    wireBtn: 'Kafes',
    motionBtn: 'Canlı Hareket',
    resetBtn: 'Sıfırla',
    tabSim: 'Canlı Kontrol & Simülasyon',
    tabGallery: 'Stüdyo Render & Şema',
    closeBtn: 'Kapat (Esc)'
  },
  en: {
    skip: 'Skip to content',
    brandTag: 'EEE · Embedded & Linux',
    navHome: 'Home',
    navProjects: 'Projects',
    navAtelier: 'Mockup Atelier',
    kickerHome: 'MAKÜ · Electrical & Electronics Engineering · Turkey',
    heroTitle: 'Hardware architecture, embedded robotics, and native Linux tooling.',
    bio1: 'Electrical & Electronics Engineering student at Burdur Mehmet Akif Ersoy University building 6S power distribution boards, multi-robot test arenas, and low-level Linux hardware software.',
    bio2: 'Currently working on my 50,000 TRY university-backed thesis platform <b>RAAS</b>, serving as electronics lead for the TEKNOFEST <b>Automarine</b> USV team, and maintaining <b>OMEN Space v2.8.2</b> under the <b>omenspace</b> organization.',
    ctaProjects: 'Explore Projects',
    ctaAtelier: 'Open Mockup Atelier',
    heroOpenAtelier: 'Inspect in Atelier →',
    m1k: 'Thesis Project',
    m1v: 'RAAS Test Arena',
    m1s: 'TÜBİTAK 2209-A · 50,000 TRY Grant',
    m2k: 'TEKNOFEST USV',
    m2v: 'Automarine 6S',
    m2s: '85×65 mm ENIG PDB · IP67 · 2×70A ESC',
    m3k: 'Open Source',
    m3v: 'OMEN Space v2.8.2',
    m3s: 'Rust · C DKMS · GTK4 · 107 Boards',
    m4k: 'Platform',
    m4v: 'Jetson · Pixhawk · Linux',
    m4s: 'Verified on physical hardware',
    secPreviewTitle: 'Featured Engineering Work',
    secPreviewSub: 'Clean separation between project documentation, schematic previews, and the dedicated 3D workbench.',
    secAllProjects: 'View all projects →',
    secFocusTitle: 'Engineering Focus & Workflow',
    f1t: 'Electronics & High-Current Power Design',
    f1p: 'XT90-M/XT60-F power distribution, LM5069 hot-swap protection, INA226 telemetry, LM76005 buck regulation, 6N137 opto PWM isolation, and IP67 marine harnesses.',
    f2t: 'Multi-Robot & Unmanned Vehicles',
    f2p: 'Overhead ArUco localization validating multi-robot area coverage (RAAS) and dual-thruster unmanned surface vehicle systems (Automarine).',
    f3t: 'Linux Kernel Drivers & Rust Utilities',
    f3p: 'HP WMI/EC DKMS kernel modules (hp-wmi, hp-omen-extra), privilege-separated ~3 MB Rust D-Bus daemons with Polkit, and native GTK4/Libadwaita apps.',
    workflowNote: '<b>Engineering Workflow Note:</b> I actively use AI tools to accelerate software implementation while personally owning system architecture, hardware integration, and physical lab validation.',
    footerLoc: 'Denizli / Burdur, Turkey · Electrical & Electronics Engineering',
    footerDesc: 'Feel free to get in touch for hardware design, robotics projects, or open-source collaboration.',
    projKicker: 'Project Archive & Hardware Dossier',
    projTitle: 'Selected engineering systems and open-source software.',
    projSub: 'Flagship physical systems include photorealistic studio renders and schematics; standalone kernel modules and CLI tools are listed cleanly without filler mockups.',
    fAll: 'All',
    fHw: 'Robotics & Hardware',
    fSw: 'Linux & Software',
    archiveTitle: 'Additional Projects & Standalone Kernel Drivers',
    archiveSub: 'Focused Linux DKMS modules, utilities, and concluded prototypes presented cleanly without forced 3D scenes.',
    tabUsv: 'Studio USV',
    tabPcb: '6S PDB Board',
    tabSchematic: 'Full Schematic',
    tabStudio: 'Studio Render',
    tabReal: 'Lab Prototype',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'UI Closeup',
    zoomHint: 'Click to enlarge',
    openAtelier: 'Inspect in 3D Atelier →',
    inspectPcbBtn: 'Extract 6S PDB Inside →',
    openSite: 'Website',
    openRepo: 'GitHub Repo',
    viewRepo: 'GitHub →',
    atKicker: 'Dedicated Studio · Three.js PBR',
    atTitle: '3D Hardware & Interactive Mockup Atelier',
    atSub: 'Full-viewport studio dedicated to our three physical hardware/desktop flagship projects, with exploded assembly views and live coupled controls.',
    hudHint: 'Drag: 360° · Wheel: Zoom · Arrow Keys',
    explodeLabel: 'Explode',
    extractPcbOn: 'Extract & Zoom 6S PDB',
    extractPcbOff: 'Retract 6S PDB into Hull',
    wireBtn: 'Wireframe',
    motionBtn: 'Live Motion',
    resetBtn: 'Reset',
    tabSim: 'Live Control & Simulation',
    tabGallery: 'Studio Renders & Schematic',
    closeBtn: 'Close (Esc)'
  },
  de: {
    skip: 'Zum Inhalt springen',
    brandTag: 'ET · Embedded & Linux',
    navHome: 'Startseite',
    navProjects: 'Projekte',
    navAtelier: 'Mockup-Labor',
    kickerHome: 'MAKÜ · Elektrotechnik · Türkei',
    heroTitle: 'Hardware-Architektur, Embedded Robotik und native Linux-Systemtools.',
    bio1: 'Student der Elektrotechnik an der Universität Burdur Mehmet Akif Ersoy mit Schwerpunkt auf 6S-Stromverteilerplatinen, Multi-Roboter-Testarenen und Linux-Kernel-Treibern.',
    bio2: 'Aktuell arbeite ich am mit 50.000 TRY geförderten Abschlussprojekt <b>RAAS</b>, leite die Elektronik im TEKNOFEST-Team <b>Automarine</b> und pflege <b>OMEN Space v2.8.2</b> unter <b>omenspace</b>.',
    ctaProjects: 'Projekte ansehen',
    ctaAtelier: '3D-Labor öffnen',
    heroOpenAtelier: 'Im Labor prüfen →',
    m1k: 'Abschlussprojekt',
    m1v: 'RAAS-Testplattform',
    m1s: 'TÜBİTAK 2209-A · 50.000 TRY',
    m2k: 'TEKNOFEST USV',
    m2v: 'Automarine 6S',
    m2s: '85×65 mm ENIG PDB · IP67 · 2×70A ESC',
    m3k: 'Open Source',
    m3v: 'OMEN Space v2.8.2',
    m3s: 'Rust · C DKMS · GTK4 · 107 Boards',
    m4k: 'Plattformen',
    m4v: 'Jetson · Pixhawk · Linux',
    m4s: 'Am echten Gerät verifiziert',
    secPreviewTitle: 'Ausgewählte Systeme',
    secPreviewSub: 'Übersichtliche Trennung zwischen Projekt-Dokumentation, Schaltplänen und der interaktiven 3D-Werkbank.',
    secAllProjects: 'Alle Projekte ansehen →',
    secFocusTitle: 'Schwerpunkte & Arbeitsweise',
    f1t: 'Elektronik & Hochstromverteilung',
    f1p: 'XT90-M/XT60-F-Leistungsarchitektur, LM5069 Hot-Swap, INA226-Telemetrie, LM76005 Buck-Regler, 6N137 Opto-Isolation und IP67-Verkabelung.',
    f2t: 'Multi-Roboter & Autonome Fahrzeuge',
    f2p: 'Deckenkamera-ArUco-Ortung für koordinierte Flächenabdeckung (RAAS) und unbemannte Wasserfahrzeuge (Automarine).',
    f3t: 'Linux-Kernel-Treiber & Rust-Tools',
    f3p: 'HP WMI/EC-DKMS-Module (hp-wmi, hp-omen-extra), Polkit-getrennte ~3 MB Rust-Daemons und native GTK4/Libadwaita-Apps.',
    workflowNote: '<b>Arbeitsweise:</b> Auf Softwareseite nutze ich KI-Werkzeuge zur Beschleunigung; Systemarchitektur, Hardware-Design und Tests an echter Hardware übernehme ich selbst.',
    footerLoc: 'Denizli / Burdur, Türkei · Elektrotechnik',
    footerDesc: 'Für Hardware-Design, Robotik-Projekte oder Open-Source-Beiträge stehe ich gerne zur Verfügung.',
    projKicker: 'Projektarchiv & Hardware-Dossier',
    projTitle: 'Ausgewählte Ingenieurprojekte und Systemsoftware.',
    projSub: 'Physische Hauptsysteme werden mit Studio-Rendern und Schaltplänen gezeigt; eigenständige Kernel-Module erscheinen kompakt ohne erzwungene Mockups.',
    fAll: 'Alle',
    fHw: 'Robotik & Hardware',
    fSw: 'Linux & Software',
    archiveTitle: 'Weitere Projekte & Eigenständige Treiber',
    archiveSub: 'Kompakte Übersicht über Linux-DKMS-Module, Systemtools und abgeschlossene Prototypen.',
    tabUsv: 'Studio USV',
    tabPcb: '6S PDB-Platine',
    tabSchematic: 'Schaltplan',
    tabStudio: 'Studio-Ansicht',
    tabReal: 'Labor-Foto',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'Oberfläche',
    zoomHint: 'Zum Vergrößern klicken',
    openAtelier: 'Im 3D-Labor prüfen →',
    inspectPcbBtn: '6S PDB herausfahren →',
    openSite: 'Webseite',
    openRepo: 'GitHub-Repo',
    viewRepo: 'GitHub →',
    atKicker: 'Eigenes Labor · Three.js PBR',
    atTitle: '3D-Hardware- & Interaktives Mockup-Labor',
    atSub: 'Vollbild-Werkbank für die drei realen Hauptsysteme mit Explosionsansicht und gekoppelter Live-Simulation.',
    hudHint: 'Ziehen: 360° · Scrollen: Zoom · Pfeiltasten',
    explodeLabel: 'Explosion',
    extractPcbOn: '6S PDB herausfahren & zoomen',
    extractPcbOff: '6S PDB wieder einsetzen',
    wireBtn: 'Drahtgitter',
    motionBtn: 'Bewegung',
    resetBtn: 'Zurücksetzen',
    tabSim: 'Live-Steuerung & Simulation',
    tabGallery: 'Studio-Render & Schaltplan',
    closeBtn: 'Schließen (Esc)'
  }
};
