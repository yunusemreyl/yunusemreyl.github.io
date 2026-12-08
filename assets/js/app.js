import { HardwareViewer3D } from './viewer3d.js';
import { createMockupController } from './mockups.js';

const PROJECTS = {
  automarine: {
    cat: 'hardware',
    badgeClass: 'badge-ok',
    links: [],
    tr: {
      title: 'Automarine — İnsansız Otonom Deniz Aracı',
      shortTitle: 'Automarine (USV)',
      status: 'Aktif · TEKNOFEST',
      meta: 'Elektronik Sorumlusu',
      desc: 'TEKNOFEST İnsansız Deniz Aracı yarışmasına hazırlanan proje grubunda araç içi güç dağıtımı (PDB), motor sürücü & sensör bağlantıları, kablolama ve IP67 su geçirmez elektronik kutu yerleşimini geliştiriyorum.',
      specs: [
        ['Görev', 'Elektronik Sorumlusu'],
        ['Mimari', '24V PDB · Çift İtici ESC'],
        ['Muhafaza', 'IP67 Su Geçirmez Kutu'],
        ['Algılama', 'GNSS · IMU · Yüzey Sensörleri']
      ],
      mockupTitle: 'Güç Dağıtım & Kablolama Konsolu'
    },
    en: {
      title: 'Automarine — Unmanned Autonomous Surface Vehicle',
      shortTitle: 'Automarine (USV)',
      status: 'Active · TEKNOFEST',
      meta: 'Electronics Lead',
      desc: 'Electronics lead in the student team preparing for the TEKNOFEST Unmanned Marine Vehicle competition: onboard power distribution (PDB), ESC & sensor wiring, harness routing, and waterproof electronics integration.',
      specs: [
        ['Role', 'Electronics Lead'],
        ['Architecture', '24V PDB · Dual Thruster ESC'],
        ['Enclosure', 'IP67 Waterproof Bay'],
        ['Sensors', 'GNSS · IMU · Surface Suite']
      ],
      mockupTitle: 'Power Distribution & Harness Bench'
    },
    de: {
      title: 'Automarine — Unbemanntes Autonomes Wasserfahrzeug',
      shortTitle: 'Automarine (USV)',
      status: 'Aktiv · TEKNOFEST',
      meta: 'Elektronik-Leitung',
      desc: 'Elektronik-Leitung im TEKNOFEST-Wettbewerbsteam für unbemannte Wasserfahrzeuge: Stromverteilung (PDB), ESC- & Sensorverkabelung, Kabelbaum und wasserdichte Elektronik-Integration.',
      specs: [
        ['Rolle', 'Elektronik-Leitung'],
        ['Architektur', '24V PDB · Dual-ESC'],
        ['Gehäuse', 'IP67 Wasserdicht'],
        ['Sensorik', 'GNSS · IMU · Umgebungssensoren']
      ],
      mockupTitle: 'PDB & Kabelbaum-Diagnose'
    }
  },
  raas: {
    cat: 'hardware',
    badgeClass: 'badge-accent',
    links: [],
    tr: {
      title: 'RAAS — ArUco Destekli Çoklu Mobil Robot Test Platformu',
      shortTitle: 'RAAS Platformu',
      status: 'Bitirme · 50.000 ₺ Destek',
      meta: 'TEKNOFEST Yarı Final',
      desc: 'Üniversitenin 50.000 ₺ desteğiyle yürütülen bitirme projesi. Tepeden kamera ve ArUco görsel konumlama ile birden çok mobil robotun alan kapsama ve görev paylaşımını doğrulayan deneysel test platformu.',
      specs: [
        ['Statü', 'TEKNOFEST Yarı Final · MAKÜ'],
        ['Destek', '50.000 ₺ Üniversite Hibe Desteği'],
        ['Konumlama', 'Tepe Kamerası + ArUco ID #01–03'],
        ['Düğümler', 'ESP32 Diferansiyel Sürüş']
      ],
      mockupTitle: 'Tepe Kamera & Görev Paylaşım Simülatörü'
    },
    en: {
      title: 'RAAS — ArUco-Assisted Multi-Robot Test Platform',
      shortTitle: 'RAAS Platform',
      status: 'Thesis · 50,000 TRY Grant',
      meta: 'TEKNOFEST Semi-Final',
      desc: 'Graduation project backed by a 50,000 TRY MAKÜ grant: prototype test arena validating multi-robot area coverage and task allocation via overhead ArUco visual tracking and embedded motion control.',
      specs: [
        ['Stage', 'TEKNOFEST Semi-Final · MAKÜ'],
        ['Grant', '50,000 TRY University Support'],
        ['Tracking', 'Overhead Cam + ArUco ID #01–03'],
        ['Nodes', 'ESP32 Differential Drive']
      ],
      mockupTitle: 'Overhead ArUco Vision & Allocation Bench'
    },
    de: {
      title: 'RAAS — ArUco-gestützte Multi-Roboter-Testplattform',
      shortTitle: 'RAAS-Plattform',
      status: 'Abschlussarbeit · 50.000 TRY',
      meta: 'TEKNOFEST-Halbfinale',
      desc: 'Durch ein 50.000 TRY Universitätsstipendium unterstütztes Abschlussprojekt für koordinierte Flächenabdeckung und Aufgabenverteilung mittels Deckenkamera und ArUco-Tracking.',
      specs: [
        ['Status', 'TEKNOFEST-Halbfinale · MAKÜ'],
        ['Förderung', '50.000 TRY Universitätszuschuss'],
        ['Ortung', 'Deckenkamera + ArUco #01–03'],
        ['Knoten', 'ESP32 Differenzialantrieb']
      ],
      mockupTitle: 'ArUco-Sichtfeld & Aufgabenzuweisung'
    }
  },
  omenspace: {
    cat: 'software',
    badgeClass: 'badge-cyan',
    links: [
      ['omenspace.github.io', 'https://omenspace.github.io'],
      ['GitHub (v2.8.1)', 'https://github.com/yunusemreyl/omen-space']
    ],
    tr: {
      title: 'OMEN Space v2.8.1 — HP OMEN & Victus Linux Kontrol Merkezi',
      shortTitle: 'OMEN Space v2.8.1',
      status: 'Açık Kaynak · v2.8.1',
      meta: 'Rust · C (DKMS) · GTK4',
      desc: 'HP OMEN ve Victus bilgisayarlar için özel DKMS çekirdek sürücüleri (hp-wmi / hp-omen-extra led-class-multicolor), ~3 MB Rust D-Bus servisi, GTK4/Libadwaita arayüzü, Network Booster (CAKE + DSCP) ve D3cold koruması.',
      specs: [
        ['Yığın', 'Rust (~3 MB), C (DKMS), GTK4'],
        ['Donanım DB', '106 Model · 92 Doğrulanmış'],
        ['v2.8.1 Ağ', 'CAKE IFB + nftables DSCP CS4'],
        ['Güç & RGB', 'D3cold Güvenli · Oto Klavye Düzeni']
      ],
      mockupTitle: 'GTK4 v2.8.1 Mini Kontrol Paneli'
    },
    en: {
      title: 'OMEN Space v2.8.1 — Linux Control Center for HP OMEN & Victus',
      shortTitle: 'OMEN Space v2.8.1',
      status: 'Open Source · v2.8.1',
      meta: 'Rust · C (DKMS) · GTK4',
      desc: 'Linux kernel driver patches (hp-wmi / hp-omen-extra led-class-multicolor), ~3 MB Rust D-Bus daemon, GTK4/Libadwaita desktop app, Network Booster (CAKE + DSCP), and hybrid dGPU D3cold protection.',
      specs: [
        ['Stack', 'Rust (~3 MB), C (DKMS), GTK4'],
        ['Database', '106 Models · 92 Verified'],
        ['Network', 'CAKE IFB + nftables DSCP CS4'],
        ['Power & RGB', 'D3cold Safe · Auto Keyboard Layout']
      ],
      mockupTitle: 'GTK4 v2.8.1 Mini Control Center'
    },
    de: {
      title: 'OMEN Space v2.8.1 — Linux-Kontrollzentrum für HP OMEN & Victus',
      shortTitle: 'OMEN Space v2.8.1',
      status: 'Open Source · v2.8.1',
      meta: 'Rust · C (DKMS) · GTK4',
      desc: 'Linux-Kernel-Treiber (hp-wmi / hp-omen-extra), ~3 MB Rust-Daemon, GTK4/Libadwaita-App, Network Booster (CAKE + DSCP) und Hybrid-dGPU D3cold-Schutz.',
      specs: [
        ['Stack', 'Rust (~3 MB), C (DKMS), GTK4'],
        ['Datenbank', '106 Modelle · 92 Verifiziert'],
        ['Netzwerk', 'CAKE IFB + nftables DSCP CS4'],
        ['Power & RGB', 'D3cold-Schutz · Auto-Layout']
      ],
      mockupTitle: 'GTK4 v2.8.1 Mini-Kontrollpanel'
    }
  },
  microdrone: {
    cat: 'hardware',
    badgeClass: 'badge-muted',
    links: [],
    tr: {
      title: 'Hassas Tarım Mikrodronu',
      shortTitle: 'Tarım Mikrodronu',
      status: 'Tamamlandı',
      meta: 'TÜBİTAK Şartlı Kabul',
      desc: 'Hassas tarım denemeleri için geliştirilen ESP32 tabanlı mikro İHA platformu. TÜBİTAK başvurusunda şartlı kabul aldı; donanım ve teknik kısıtlar sebebiyle o aşamada tamamlandı.',
      specs: [
        ['Başvuru', 'TÜBİTAK Şartlı Kabul'],
        ['Denetleyici', 'ESP32 · IMU Füzyonu'],
        ['İtki', '4 Kanal PWM Motor Mikseri'],
        ['Görev', 'Alçak İrtifa Tarımsal Ölçüm']
      ],
      mockupTitle: 'ESP32 Uçuş Durumu & Mikser Tezgâhı'
    },
    en: {
      title: 'Precision Agriculture Micro-Drone',
      shortTitle: 'Agri Micro-Drone',
      status: 'Concluded',
      meta: 'TÜBİTAK Conditional Acceptance',
      desc: 'ESP32-based micro UAV designed for precision agriculture experiments. Received conditional acceptance from TÜBİTAK and was concluded at that stage due to hardware and technical constraints.',
      specs: [
        ['Milestone', 'TÜBİTAK Conditional Acceptance'],
        ['Controller', 'ESP32 · IMU Stabilization'],
        ['Mixer', '4-Channel PWM Differential'],
        ['Payload', 'Canopy Micro-Sensor Pod']
      ],
      mockupTitle: 'ESP32 Flight Attitude & Mixer Bench'
    },
    de: {
      title: 'Präzisionslandwirtschafts-Mikrodrohne',
      shortTitle: 'Agrar-Mikrodrohne',
      status: 'Abgeschlossen',
      meta: 'TÜBİTAK Bedingte Annahme',
      desc: 'ESP32-basierte Mikro-Drohne für landwirtschaftliche Experimente. Erhielt eine bedingte Zusage von TÜBİTAK und wurde aufgrund technischer Einschränkungen in dieser Phase abgeschlossen.',
      specs: [
        ['Meilenstein', 'TÜBİTAK Bedingte Annahme'],
        ['Steuerung', 'ESP32 · IMU-Sensoren'],
        ['Mixer', '4-Kanal PWM-Mischung'],
        ['Nutzlast', 'Mikro-Klimasensorik']
      ],
      mockupTitle: 'ESP32 Fluglage- & Mixer-Prüfstand'
    }
  },
  alwayson: {
    cat: 'software',
    badgeClass: 'badge-ok',
    links: [
      ['GitHub (AlwaysOn)', 'https://github.com/yunusemreyl/AlwaysOn']
    ],
    tr: {
      title: 'AlwaysOn — Sıfır Yüklü Rust Uyku Kilidi Aracı',
      shortTitle: 'AlwaysOn (Rust)',
      status: 'Açık Kaynak · Araç',
      meta: 'Rust · %0 CPU · <1 MB RAM',
      desc: 'Windows güç yönetimi API’si (SetThreadExecutionState) üzerinden ekranın ve sistemin uykuya geçmesini sıfır işlemci yüküyle engelleyen hafif tepsi uygulaması. Ayrıca bağımsız hp-wmi-extended ve hp-rgb-lighting araçlarıyla aynı mühendislik yaklaşımını paylaşır.',
      specs: [
        ['Dil', 'Rust (Yerel Win32 API)'],
        ['Kaynak', '%0.0 CPU · <1 MB Bellek'],
        ['Çağrı', 'SetThreadExecutionState Bitmask'],
        ['İlgili', 'hp-wmi-extended · hp-rgb-lighting']
      ],
      mockupTitle: 'Win32 Tepsi & ExecutionState Müfettişi'
    },
    en: {
      title: 'AlwaysOn — Zero-Overhead Rust Awake Utility',
      shortTitle: 'AlwaysOn (Rust)',
      status: 'Open Source · Utility',
      meta: 'Rust · 0% CPU · <1 MB RAM',
      desc: 'Zero-overhead Windows tray utility written in Rust that prevents display sleep via Win32 SetThreadExecutionState APIs, sharing a minimal-footprint hardware philosophy with standalone tools like hp-wmi-extended and hp-rgb-lighting.',
      specs: [
        ['Language', 'Rust (Native Win32 API)'],
        ['Footprint', '0.0% CPU · <1 MB RAM'],
        ['Mechanism', 'SetThreadExecutionState Flags'],
        ['Related', 'hp-wmi-extended · hp-rgb-lighting']
      ],
      mockupTitle: 'Win32 Tray & Bitmask Inspector'
    },
    de: {
      title: 'AlwaysOn — Rust-Tool ohne Ressourcen-Overhead',
      shortTitle: 'AlwaysOn (Rust)',
      status: 'Open Source · Tool',
      meta: 'Rust · 0% CPU · <1 MB RAM',
      desc: 'In Rust geschriebenes Windows-Tray-Programm, das den Ruhezustand direkt über SetThreadExecutionState bei minimalem Speicherbedarf (<1 MB RAM) verhindert.',
      specs: [
        ['Sprache', 'Rust (Win32 API)'],
        ['Last', '0,0% CPU · <1 MB RAM'],
        ['API', 'SetThreadExecutionState Flags'],
        ['Verwandt', 'hp-wmi-extended · hp-rgb-lighting']
      ],
      mockupTitle: 'Win32 Tray- & Bitmask-Inspektor'
    }
  }
};

const I18N = {
  tr: {
    skip: 'İçeriğe geç',
    metaDesc: 'Yunus Emre Yılmaz — Elektrik-Elektronik Mühendisliği öğrencisi. Etkileşimli proje mockupları ve 360° 3D donanım modelleri.',
    brandTag: 'EEM · Gömülü & Linux',
    navWorkshop: '3D & Mockup Atölyesi',
    navFocus: 'Mühendislik Odağı',
    navContact: 'İletişim',
    eyebrow: 'MAKÜ · Elektrik-Elektronik Mühendisliği · Denizli / Burdur',
    heroTitle: 'Donanım mimarisi, gömülü robotik ve etkileşimli 3D sistem tasarımları.',
    bio1: "Burdur Mehmet Akif Ersoy Üniversitesi'nde Elektrik-Elektronik Mühendisliği okuyorum. Elektronik tasarım, güç dağıtımı, çoklu mobil robotik ve Linux çekirdek/kullanıcı alanı donanım araçları geliştiriyorum.",
    bio2: "Şu an üniversitenin 50.000 ₺ desteğiyle yürüttüğüm bitirme projem <b>RAAS</b> üzerinde çalışıyor, TEKNOFEST <b>Automarine</b> insansız deniz aracı ekibinde elektronik sorumlusu olarak görev alıyor ve HP OMEN/Victus bilgisayarlar için <b>OMEN Space v2.8.1</b>'i geliştiriyorum.",
    ctaWorkshop: 'Atölyeyi İncele',
    ctaContact: 'İletişime Geç',
    m1k: 'Bitirme Projesi',
    m1v: 'RAAS Test Platformu',
    m1s: '50.000 ₺ MAKÜ Hibe · TEKNOFEST Yarı Final',
    m2k: 'TEKNOFEST Ekibi',
    m2v: 'Automarine (USV)',
    m2s: 'Elektronik Sorumlusu · PDB & IP67',
    m3k: 'Açık Kaynak',
    m3v: 'OMEN Space v2.8.1',
    m3s: 'Rust · C (DKMS) · GTK4 · 106 Model',
    m4k: 'Donanım & Yazılım',
    m4v: 'ESP32 · STM32 · Linux',
    m4s: 'Gerçek Donanım Doğrulaması',
    secWorkshop: '360° 3D Tasarım ve Etkileşimli Proje Mockup Atölyesi',
    secWorkshopSub: 'Elimde fiziksel fotoğraf arşivi olmadığından her projenin teknik mimarisini etkileşimli sistem mockupları ve 360° döndürülebilen, patlatılabilen (exploded-view) 3D CAD modelleri olarak görselleştirdim.',
    fAll: 'Tümü (5)',
    fHw: 'Robotik & Elektronik',
    fSw: 'Linux & Yazılım',
    pane3d: '360° 3D Tasarım',
    paneMockup: 'Etkileşimli Mockup',
    simBadge: 'Mimari 3D Model & Etkileşimli Simülasyon',
    orbitHint: 'Sürükle: 360° · Tekerlek: Yakınlaş · Tuşlar: ← ↑ ↓ →',
    explodeLabel: 'Patlatılmış Görünüm',
    wireBtn: 'Kafes (X-Ray)',
    motionBtn: 'Canlı Hareket',
    resetBtn: 'Sıfırla',
    secFocus: 'Çalışma Alanları ve Geliştirme Süreci',
    f1t: 'Elektronik & Güç Mimarisi',
    f1p: 'Araç içi güç dağıtım kartları (PDB), sigorta/koruma hatları, ESP32/STM32 düğümleri, motor sürücü bağlantıları, kablolama ve su geçirmez kutu tasarımı.',
    f2t: 'Çoklu Robotik & İnsansız Araçlar',
    f2p: 'ArUco görsel konumlama ile alan kapsama & görev paylaşımı (RAAS), insansız otonom deniz aracı elektroniği (Automarine) ve ESP32 mikro İHA sistemleri.',
    f3t: 'Linux Çekirdek & Masaüstü Araçları',
    f3p: 'HP WMI/EC sürücü yamaları (hp-wmi, led-class-multicolor), yetki ayrımlı ~3 MB Rust D-Bus servisleri ve modern GTK4/Libadwaita arayüzleri.',
    aiNote: '<b>Geliştirme Notu:</b> Yazılım üretimi tarafında yapay zeka araçlarından aktif olarak yararlanıyorum; sistem mimarisini, donanım entegrasyonunu ve gerçek cihaz üzerindeki test/doğrulama süreçlerini bizzat yürütüyorum.',
    footerLoc: 'Denizli / Burdur, Türkiye · Elektrik-Elektronik Mühendisliği',
    footerDesc: 'Projeler, teknik iş birlikleri veya açık kaynak katkıları için bana her zaman ulaşabilirsiniz.'
  },
  en: {
    skip: 'Skip to content',
    metaDesc: 'Yunus Emre Yılmaz — Electrical & Electronics Engineering student. Interactive project mockups and 360° 3D hardware models.',
    brandTag: 'EEE · Embedded & Linux',
    navWorkshop: '3D & Mockup Lab',
    navFocus: 'Engineering Focus',
    navContact: 'Contact',
    eyebrow: 'MAKÜ · Electrical & Electronics Engineering · Turkey',
    heroTitle: 'Hardware architecture, embedded robotics, and interactive 3D engineering systems.',
    bio1: 'I study Electrical & Electronics Engineering at Burdur Mehmet Akif Ersoy University. My work focuses on practical electronics, power distribution, multi-robot coordination, and hardware-facing Linux tooling.',
    bio2: 'I am building my graduation project <b>RAAS</b> (50,000 TRY grant), serving as electronics lead for the <b>Automarine</b> TEKNOFEST autonomous surface vehicle team, and maintaining <b>OMEN Space v2.8.1</b> for HP OMEN & Victus laptops on Linux.',
    ctaWorkshop: 'Open 3D & Mockup Lab',
    ctaContact: 'Contact Me',
    m1k: 'Graduation Thesis',
    m1v: 'RAAS Test Platform',
    m1s: '50,000 TRY Grant · TEKNOFEST Semi-Final',
    m2k: 'TEKNOFEST Team',
    m2v: 'Automarine (USV)',
    m2s: 'Electronics Lead · PDB & IP67',
    m3k: 'Open Source',
    m3v: 'OMEN Space v2.8.1',
    m3s: 'Rust · C (DKMS) · GTK4 · 106 Boards',
    m4k: 'Hardware & Systems',
    m4v: 'ESP32 · STM32 · Linux',
    m4s: 'Real-Hardware Verification',
    secWorkshop: '360° 3D CAD & Interactive System Mockup Workbench',
    secWorkshopSub: 'With no raw photo archive at hand, each project is engineered here as a live interactive system mockup coupled to an interactive, explodable 360° 3D architectural assembly.',
    fAll: 'All (5)',
    fHw: 'Robotics & Electronics',
    fSw: 'Linux & Software',
    pane3d: '360° 3D Model',
    paneMockup: 'Interactive Mockup',
    simBadge: 'Architectural 3D Model & Interactive Simulation',
    orbitHint: 'Drag: 360° Orbit · Scroll: Zoom · Keys: ← ↑ ↓ →',
    explodeLabel: 'Exploded View',
    wireBtn: 'X-Ray Wireframe',
    motionBtn: 'Live Motion',
    resetBtn: 'Reset',
    secFocus: 'Engineering Domains & Workflow',
    f1t: 'Electronics & Power Distribution',
    f1p: 'Onboard PDB layout, fusing and protection, ESP32/STM32 controller nodes, ESC/motor-driver harnessing, and waterproof marine enclosures.',
    f2t: 'Multi-Robot & Unmanned Vehicles',
    f2p: 'Overhead ArUco localization for multi-robot area coverage & task allocation (RAAS), unmanned marine electronics (Automarine), and ESP32 micro-UAVs.',
    f3t: 'Linux Kernel & Desktop Tooling',
    f3p: 'HP WMI/EC kernel patches (hp-wmi, led-class-multicolor), ~3 MB privilege-separated Rust D-Bus daemons, and responsive GTK4/Libadwaita apps.',
    aiNote: '<b>Engineering Workflow Note:</b> I actively leverage AI coding tools on the software side while personally owning system architecture, hardware integration, and hands-on testing on physical hardware.',
    footerLoc: 'Denizli / Burdur, Turkey · Electrical & Electronics Engineering',
    footerDesc: 'Feel free to reach out for project discussions, open-source collaboration, or hardware engineering inquiries.'
  },
  de: {
    skip: 'Zum Inhalt springen',
    metaDesc: 'Yunus Emre Yılmaz — Student der Elektrotechnik. Interaktive Projekt-Mockups und 360°-3D-Hardwaremodelle.',
    brandTag: 'ET · Embedded & Linux',
    navWorkshop: '3D- & Mockup-Labor',
    navFocus: 'Schwerpunkte',
    navContact: 'Kontakt',
    eyebrow: 'MAKÜ · Elektrotechnik · Türkei',
    heroTitle: 'Hardware-Architektur, Embedded Robotik und interaktive 3D-Systemdesigns.',
    bio1: 'Ich studiere Elektrotechnik an der Universität Burdur Mehmet Akif Ersoy mit Schwerpunkt auf praktischer Elektronik, Stromverteilung, Multi-Roboter-Plattformen und Linux-Hardwaretools.',
    bio2: 'Derzeit arbeite ich an meinem Abschlussprojekt <b>RAAS</b> (50.000 TRY Förderung), leite die Elektronik im TEKNOFEST-Team <b>Automarine</b> und pflege <b>OMEN Space v2.8.1</b> für Linux.',
    ctaWorkshop: '3D-Labor öffnen',
    ctaContact: 'Kontakt',
    m1k: 'Abschlussprojekt',
    m1v: 'RAAS-Testplattform',
    m1s: '50.000 TRY Zuschuss · Halbfinale',
    m2k: 'TEKNOFEST-Team',
    m2v: 'Automarine (USV)',
    m2s: 'Elektronik-Leitung · PDB & IP67',
    m3k: 'Open Source',
    m3v: 'OMEN Space v2.8.1',
    m3s: 'Rust · C (DKMS) · GTK4 · 106 Boards',
    m4k: 'Hardware & Systeme',
    m4v: 'ESP32 · STM32 · Linux',
    m4s: 'Praxistests am Gerät',
    secWorkshop: '360°-3D-CAD & Interaktive Projekt-Mockup-Werkbank',
    secWorkshopSub: 'Ohne vorhandenes Fotoarchiv wird jedes Projekt hier als interaktives System-Mockup direkt gekoppelt mit einem 360°-drehbaren und zerlegbaren 3D-Modell dargestellt.',
    fAll: 'Alle (5)',
    fHw: 'Robotik & Elektronik',
    fSw: 'Linux & Software',
    pane3d: '360° 3D-Ansicht',
    paneMockup: 'Interaktives Mockup',
    simBadge: 'Architektonisches 3D-Modell & Simulation',
    orbitHint: 'Ziehen: 360° · Scrollen: Zoom · Tasten: ← ↑ ↓ →',
    explodeLabel: 'Explosionsansicht',
    wireBtn: 'Drahtgitter',
    motionBtn: 'Live-Bewegung',
    resetBtn: 'Zurücksetzen',
    secFocus: 'Schwerpunkte & Arbeitsweise',
    f1t: 'Elektronik & Stromverteilung',
    f1p: 'PDB-Layout, Absicherung, ESP32/STM32-Steuerknoten, Motortreiber-Verkabelung und wasserdichte IP67-Gehäuse.',
    f2t: 'Multi-Roboter & Autonome Fahrzeuge',
    f2p: 'Deckenkamera-ArUco-Ortung für koordinierte Flächenabdeckung (RAAS), unbemannte Wasserfahrzeuge (Automarine) und ESP32-Mikrodrohnen.',
    f3t: 'Linux-Kernel & Desktop-Tools',
    f3p: 'HP WMI/EC-Kernelpatches (hp-wmi, led-class-multicolor), ~3 MB Rust-D-Bus-Daemons und GTK4/Libadwaita-Apps.',
    aiNote: '<b>Arbeitsweise:</b> Softwareseitig nutze ich gezielt KI-Werkzeuge; Systemarchitektur, Hardware-Integration und Tests an echter Hardware übernehme ich selbst.',
    footerLoc: 'Denizli / Burdur, Türkei · Elektrotechnik',
    footerDesc: 'Für Fragen zu Projekten, Kooperationen oder Open-Source-Beiträgen stehe ich gerne zur Verfügung.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let lang = localStorage.getItem('yey-lang') || (navigator.language?.startsWith('en') ? 'en' : navigator.language?.startsWith('de') ? 'de' : 'tr');
  if (!I18N[lang]) lang = 'tr';
  let currentProject = 'automarine';
  let currentFilter = 'all';

  const stageEl = document.getElementById('viewerStage');
  const hotspotLayerEl = document.getElementById('hotspotLayer');
  const hotspotTitleEl = document.getElementById('hotspotTitle');
  const hotspotDescEl = document.getElementById('hotspotDesc');
  const mockupContainerEl = document.getElementById('mockupContainer');

  const viewer = new HardwareViewer3D(stageEl, hotspotLayerEl, (spot) => {
    const t = spot[lang] || spot.tr;
    hotspotTitleEl.textContent = `${spot.id}. ${t.title}`;
    hotspotDescEl.textContent = t.desc;
  });

  const mockupCtrl = createMockupController(mockupContainerEl, (projKey, state) => {
    if (projKey === currentProject) {
      viewer.applyMockupState(state);
    }
  });

  function renderProjectCards() {
    const cardsEl = document.getElementById('projectTabs');
    cardsEl.innerHTML = Object.entries(PROJECTS).map(([key, p]) => {
      const copy = p[lang] || p.tr;
      const hidden = currentFilter !== 'all' && p.cat !== currentFilter;
      return `
        <button type="button" class="proj-card ${key === currentProject ? 'on' : ''}" data-proj="${key}" ${hidden ? 'hidden' : ''} aria-pressed="${key === currentProject}">
          <div class="proj-top">
            <span class="badge ${p.badgeClass}">${copy.status}</span>
            <span class="mono" style="font-size:11px;color:var(--ink-3)">${p.cat === 'hardware' ? 'HW' : 'SW'}</span>
          </div>
          <div class="proj-title">${copy.shortTitle}</div>
          <div class="proj-meta">${copy.meta}</div>
        </button>
      `;
    }).join('');

    cardsEl.querySelectorAll('.proj-card').forEach((btn) => {
      btn.addEventListener('click', () => selectProject(btn.dataset.proj));
    });
  }

  function renderProjectDetails() {
    const p = PROJECTS[currentProject];
    const copy = p[lang] || p.tr;
    document.getElementById('wbTitle').textContent = copy.title;
    document.getElementById('wbDesc').textContent = copy.desc;
    document.getElementById('mockupTitle').textContent = copy.mockupTitle;

    const badgesEl = document.getElementById('wbBadges');
    badgesEl.innerHTML = `
      <span class="badge ${p.badgeClass}">${copy.status}</span>
      ${p.links.map(([lbl, url]) => `<a class="pill-btn" style="min-height:36px;padding:6px 12px" href="${url}" target="_blank" rel="noopener">${lbl}</a>`).join('')}
    `;

    const specsEl = document.getElementById('wbSpecs');
    specsEl.innerHTML = copy.specs.map(([k, v]) => `
      <div class="spec-item"><span>${k}</span><b>${v}</b></div>
    `).join('');
  }

  function selectProject(key) {
    if (!PROJECTS[key]) return;
    currentProject = key;
    document.getElementById('explodeRange').value = '0';
    document.getElementById('explodePct').textContent = '0%';
    viewer.explode = 0;
    viewer.loadProject(key, lang);
    mockupCtrl.setProject(key, lang);
    renderProjectCards();
    renderProjectDetails();
  }

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i]').forEach((el) => {
      const k = el.dataset.i;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i-html]').forEach((el) => {
      const k = el.dataset.iHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('on', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    renderProjectCards();
    renderProjectDetails();
    viewer.updateHotspotsLang(lang);
    mockupCtrl.setLang(lang);
  }

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      localStorage.setItem('yey-lang', lang);
      applyLanguage();
    });
  });

  // Theme toggle
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('yey-theme', next);
  });

  // Category filter
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => {
        b.classList.toggle('on', b.dataset.filter === currentFilter);
        b.setAttribute('aria-selected', String(b.dataset.filter === currentFilter));
      });
      if (currentFilter !== 'all' && PROJECTS[currentProject].cat !== currentFilter) {
        const firstMatch = Object.keys(PROJECTS).find((k) => PROJECTS[k].cat === currentFilter);
        if (firstMatch) selectProject(firstMatch);
        else renderProjectCards();
      } else {
        renderProjectCards();
      }
    });
  });

  // Mobile Workbench pane switcher (3D vs Mockup)
  const wbGrid = document.getElementById('wbGrid');
  document.querySelectorAll('[data-pane]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pane = btn.dataset.pane;
      wbGrid.dataset.mobilePane = pane;
      document.querySelectorAll('[data-pane]').forEach((b) => b.classList.toggle('on', b.dataset.pane === pane));
    });
  });

  // 3D Controls & Accessible Keyboard Orbit Alternative
  const explodeInput = document.getElementById('explodeRange');
  const explodePct = document.getElementById('explodePct');
  explodeInput.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    explodePct.textContent = `${val}%`;
    viewer.applyExplode(val / 100);
  });

  const wireBtn = document.getElementById('wireBtn');
  wireBtn.addEventListener('click', () => {
    const on = !viewer.wireframe;
    viewer.applyWireframe(on);
    wireBtn.classList.toggle('on', on);
    wireBtn.setAttribute('aria-pressed', String(on));
  });

  const motionBtn = document.getElementById('motionBtn');
  motionBtn.classList.toggle('on', viewer.motion);
  motionBtn.setAttribute('aria-pressed', String(viewer.motion));
  motionBtn.addEventListener('click', () => {
    const next = !viewer.motion;
    viewer.setMotion(next);
    motionBtn.classList.toggle('on', next);
    motionBtn.setAttribute('aria-pressed', String(next));
  });

  document.getElementById('reset3dBtn').addEventListener('click', () => viewer.resetCamera());
  document.getElementById('orbLeftBtn').addEventListener('click', () => viewer.nudgeOrbit(0.35, 0, 1));
  document.getElementById('orbRightBtn').addEventListener('click', () => viewer.nudgeOrbit(-0.35, 0, 1));
  document.getElementById('zoomInBtn').addEventListener('click', () => viewer.nudgeOrbit(0, 0, 0.86));
  document.getElementById('zoomOutBtn').addEventListener('click', () => viewer.nudgeOrbit(0, 0, 1.15));

  stageEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); viewer.nudgeOrbit(0.25, 0, 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); viewer.nudgeOrbit(-0.25, 0, 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); viewer.nudgeOrbit(0, -0.15, 1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); viewer.nudgeOrbit(0, 0.15, 1); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); viewer.nudgeOrbit(0, 0, 0.88); }
    else if (e.key === '-') { e.preventDefault(); viewer.nudgeOrbit(0, 0, 1.14); }
    else if (e.key === 'r' || e.key === 'R') { viewer.resetCamera(); }
  });

  // Mobile Menu Drawer
  const menuBtn = document.getElementById('menuBtn');
  const drawer = document.getElementById('mobileDrawer');
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  applyLanguage();
  selectProject('automarine');
});
