export const HOME_INDEX = [
  {
    num: '01',
    id: 'raas',
    badgeClass: 'badge-amber',
    atelierUrl: 'atelier.html?project=raas',
    tr: {
      status: 'Bitirme · 50.000 ₺ Destek',
      tag: 'TÜBİTAK 2209-A · 3 Mobil Robot',
      title: 'ArUco Görsel Konumlama Destekli, Çoklu Mobil Robot Kapsama ve Görev Paylaşımı Test Platformu Prototipi',
      summary: 'Üniversitemizde 50.000 ₺ destekle yaptığımız bitirme projesi. Tepe kameralı ve askılı QR hedefli alanda 3 küçük robot aynı anda düz gidip QR’a 10 cm kala anlaşarak sağa ve tekrar sağa dönüyor.'
    },
    en: {
      status: 'Thesis · 50,000 TRY Support',
      tag: 'TÜBİTAK 2209-A · 3 Rovers',
      title: 'ArUco Vision-Assisted Multi-Mobile Robot Coverage and Task Allocation Test Platform Prototype',
      summary: 'Senior project supported with a 50,000 TRY grant. Three small wheeled rovers drive straight side-by-side under overhead QR targets, agree at 10 cm distance, and turn right twice together.'
    },
    de: {
      status: 'Abschlussarbeit · 50.000 TRY',
      tag: 'TÜBİTAK 2209-A · 3 Rover',
      title: 'ArUco-gestützter Prototyp einer Testplattform für Multi-Roboter-Abdeckung und Aufgabenverteilung',
      summary: 'Mit 50.000 TRY gefördertes Abschlussprojekt: Drei Rover fahren nebeneinander bis 10 cm vor die QR-Tafeln, stimmen sich ab und biegen zweimal gleichzeitig rechts ab.'
    }
  },
  {
    num: '02',
    id: 'automarine',
    badgeClass: 'badge-pine',
    atelierUrl: 'atelier.html?project=automarine',
    tr: {
      status: 'Aktif · TEKNOFEST İDA',
      tag: 'Bölümler Arası · 6S PDB PCB',
      title: 'Automarine — Bölümler Arası TEKNOFEST İnsansız Deniz Aracı Projesi',
      summary: 'Farklı bölümlerden arkadaşlarla birlikte TEKNOFEST İDA yarışması için yürüttüğümüz proje. Aracın içindeki 6S güç dağıtım kartı (85×65 mm), çift itici bağlantısı ve su geçirmez kutu elektriğiyle ilgileniyorum.'
    },
    en: {
      status: 'Active · TEKNOFEST USV',
      tag: 'Inter-Departmental · 6S PDB',
      title: 'Automarine — Inter-Departmental TEKNOFEST Unmanned Surface Vehicle',
      summary: 'Joint inter-departmental student project for the TEKNOFEST USV competition. I handle the 6S power distribution PCB (85×65 mm), dual thrusters, and waterproof electronics box.'
    },
    de: {
      status: 'Aktiv · TEKNOFEST USV',
      tag: 'Fakultätsübergreifend · 6S PDB',
      title: 'Automarine — Fakultätsübergreifendes TEKNOFEST-USV-Projekt',
      summary: 'Gemeinsames Studierendenprojekt für den TEKNOFEST-USV-Wettbewerb mit selbst entwickelter 85×65-mm-6S-Stromverteilerplatine und zwei Strahlrudern.'
    }
  },
  {
    num: '03',
    id: 'omenspace',
    badgeClass: 'badge-slate',
    atelierUrl: 'atelier.html?project=omenspace',
    tr: {
      status: 'Açık Kaynak · v2.8.2',
      tag: 'Rust · GTK4 · C DKMS',
      title: 'OMEN Space — HP Dizüstü Bilgisayarlar İçin Linux Kontrol Uygulaması',
      summary: 'HP OMEN ve Victus laptoplarda fan devri, performans modu ve klavye RGB ayarlarını yöneten açık kaynak araç. Artık omenspace GitHub organizasyonu altında diğer geliştiricilerle birlikte sürdürüyoruz.'
    },
    en: {
      status: 'Open Source · v2.8.2',
      tag: 'Rust · GTK4 · C DKMS',
      title: 'OMEN Space — Linux Hardware Control Utility for HP Laptops',
      summary: 'Open-source Linux fan, performance profile, and keyboard RGB control app for HP OMEN and Victus laptops, now maintained together under the omenspace GitHub organization.'
    },
    de: {
      status: 'Open Source · v2.8.2',
      tag: 'Rust · GTK4 · C DKMS',
      title: 'OMEN Space — Linux-Steuerungstool für HP-Notebooks',
      summary: 'Open-Source-Tool zur Steuerung von Lüftern, Leistungsprofilen und Tastatur-RGB auf HP OMEN/Victus unter Linux, gepflegt unter github.com/omenspace.'
    }
  },
  {
    num: '04',
    id: 'microdrone',
    badgeClass: 'badge-amber',
    atelierUrl: null,
    tr: {
      status: 'Durduruldu · TÜBİTAK Şartlı Kabul',
      tag: 'ESP32 · Mikro-Drone',
      title: 'ESP32 Tabanlı Mikro-Drone Çalışması',
      summary: 'ESP32 kullanarak küçük bir otonom drone denemesi yaptık. TÜBİTAK’tan şartlı kabul aldık ancak teknik şartlardan dolayı o aşamada projeyi bıraktık.'
    },
    en: {
      status: 'Concluded · TÜBİTAK Conditional',
      tag: 'ESP32 · Micro-Drone',
      title: 'ESP32 Micro-Drone Prototype',
      summary: 'Small ESP32 quadcopter experiment that received conditional acceptance from TÜBİTAK, then concluded at that stage due to technical constraints.'
    },
    de: {
      status: 'Beendet · TÜBİTAK Bedingt',
      tag: 'ESP32 · Mikrodrohne',
      title: 'ESP32-Mikrodrohnen-Versuch',
      summary: 'Kleiner ESP32-Quadcopter mit bedingter TÜBİTAK-Zusage, der aus technischen Rahmenbedingungen danach beendet wurde.'
    }
  }
];

export const FLAGSHIP_PROJECTS = {
  raas: {
    id: 'raas',
    cat: 'hardware',
    badgeClass: 'badge-amber',
    links: [
      { key: 'openAtelier', url: 'atelier.html?project=raas', primary: true }
    ],
    media: [
      { src: 'assets/img/raas-real.jpg', key: 'tabReal', contain: false },
      { src: 'assets/img/raas-platform.jpg', key: 'tabStudio', contain: false }
    ],
    tr: {
      title: 'ArUco Görsel Konumlama Destekli, Çoklu Mobil Robot Kapsama ve Görev Paylaşımı Test Platformu Prototipi',
      shortTitle: 'RAAS · ArUco Platformu',
      status: 'Bitirme · 50.000 ₺ Destek',
      meta: 'TÜBİTAK 2209-A · 3 Mobil Robot',
      desc: 'Üniversitede bitirme projesi olarak yaptığımız ve bunun için 50.000 ₺ destek aldığımız çoklu robot test düzeneği. 2020 alüminyum profilden kurduğumuz çerçevenin tepesinde bir kamera ve 4 adet askılı QR panel yer alıyor. Zemin üzerinde yan yana düz ilerleyen 3 küçük robot QR panellere 10 cm mesafe kala duruyor, aralarında haberleşerek aynı anda sağa 90° ve tekrar sağa 90° dönerek geri şeride geçiyor.',
      specs: [
        ['Destek', '50.000 ₺ Üniversite / TÜBİTAK 2209-A'],
        ['Konumlama', 'Tepe Kamerası · 4× Askılı QR / ArUco'],
        ['Robot Sayısı', '3× Yan Yana Tekerlekli Mini Rover'],
        ['Hareket Kuralı', 'Düz Git → QR 10 cm Anlaş → 2× Sağa 90°']
      ],
      benchDesc: '3 robot yan yana düz bir şekilde QR panellere doğru ilerliyor. Sağ üstteki bilgi kutusunda QR’a 10 cm kaldığında aralarında nasıl anlaştıklarını görebilir, ardından 3 robotun aynı anda sağa ve tekrar sağa dönüşünü izleyebilirsiniz.'
    },
    en: {
      title: 'ArUco Vision-Assisted Multi-Mobile Robot Coverage and Task Allocation Test Platform Prototype',
      shortTitle: 'RAAS · ArUco Arena',
      status: 'Thesis · 50,000 TRY Support',
      meta: 'TÜBİTAK 2209-A · 3 Mobile Robots',
      desc: 'Multi-robot test setup built for my graduation project with a 50,000 TRY grant. Under an aluminum gantry with an overhead camera and 4 hanging QR boards, three small rovers drive straight side-by-side until 10 cm from the QR boards, agree over inter-robot comms, and simultaneously execute two 90° right turns.',
      specs: [
        ['Funding', '50,000 TRY University / TÜBİTAK 2209-A'],
        ['Localization', 'Overhead Camera · 4× Suspended QR Boards'],
        ['Fleet', '3× Side-by-Side Differential Rovers'],
        ['Maneuver', 'Straight → Agree at 10 cm → 2× Right 90°']
      ],
      benchDesc: 'Watch all 3 rovers drive straight side-by-side toward the QR wall, check the top-right consensus panel when distance reaches 10 cm, and observe all 3 turning right twice simultaneously.'
    },
    de: {
      title: 'ArUco-gestützter Prototyp einer Testplattform für Multi-Roboter-Abdeckung und Aufgabenverteilung',
      shortTitle: 'RAAS · ArUco-Plattform',
      status: 'Abschlussarbeit · 50.000 TRY',
      meta: 'TÜBİTAK 2209-A · 3 Mobile Roboter',
      desc: 'Mit 50.000 TRY unterstütztes Abschlussprojekt: Unter einem Alu-Portal mit Deckenkamera und 4 QR-Tafeln fahren drei kleine Rover nebeneinander geradeaus bis 10 cm vor die QR-Tafeln, verständigen sich und biegen gemeinsam zweimal um 90° nach rechts ab.',
      specs: [
        ['Förderung', '50.000 TRY Universität / TÜBİTAK 2209-A'],
        ['Ortung', 'Deckenkamera · 4× QR-Referenztafeln'],
        ['Roboter', '3× Nebeneinander fahrende Mini-Rover'],
        ['Ablauf', 'Geradeaus → 10 cm Abgleich → 2× Rechts 90°']
      ],
      benchDesc: 'Alle 3 Rover fahren nebeneinander geradeaus bis 10 cm vor die QR-Wand, stimmen sich im Fenster oben rechts ab und führen beide Rechtskurven gleichzeitig aus.'
    }
  },
  automarine: {
    id: 'automarine',
    cat: 'hardware',
    badgeClass: 'badge-pine',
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
      title: 'Automarine — Bölümler Arası TEKNOFEST İDA Projesi',
      shortTitle: 'Automarine (6S İDA)',
      status: 'Aktif · TEKNOFEST İDA',
      meta: 'Bölümler Arası · 6S PDB PCB',
      desc: 'Farklı bölümlerden arkadaşlarla birlikte katıldığımız TEKNOFEST İnsansız Deniz Aracı (İDA) yarışması için yürüttüğümüz proje. Ben elektrik-elektronik tarafıyla ilgileniyorum: 85×65 mm boyutunda 6S güç dağıtım kartı (XT90-M, 50A sigorta, LM5069 hot-swap, INA226 ölçüm, LM76005 12V/5A Jetson Orin Nano beslemesi, Pixhawk 6C ve optokuplör PWM izolasyonu) ile çift DEGZ Mitras + 70A ESC bağlantılarını hazırladık.',
      specs: [
        ['Proje Türü', 'Bölümler Arası TEKNOFEST İDA Yarışması'],
        ['Batarya & Koruma', '6S LiPo 25.2V · XT90-M · 50A MIDI · LM5069'],
        ['İtici & Sürücü', '2× DEGZ Mitras + 70A ESC · 6N137 Opto PWM'],
        ['Özel Kart', '85×65 mm 6S PDB · Jetson Orin Nano & Pixhawk 6C']
      ],
      benchDesc: 'Sol ve sağ itici hızlarını değiştirebilir, “6S PDB’yi İçinden Çıkar” düğmesine basarak (veya yakına zoom yaparak) su geçirmez kutunun içindeki 6S güç kartını dışarı çıkarabilirsiniz.'
    },
    en: {
      title: 'Automarine — Inter-Departmental TEKNOFEST Unmanned Surface Vehicle',
      shortTitle: 'Automarine (6S USV)',
      status: 'Active · TEKNOFEST USV',
      meta: 'Inter-Departmental · 6S PDB',
      desc: 'Inter-departmental student project built for the TEKNOFEST Unmanned Surface Vehicle (USV) competition. On the electronics side, we designed an 85×65 mm 6S power distribution board (XT90-M, 50A fuse, LM5069, INA226 sensing, LM76005 12V/5A Jetson Orin Nano rail, Pixhawk 6C & 6N137 opto PWM isolation) and wired dual DEGZ Mitras thrusters inside a sealed enclosure.',
      specs: [
        ['Competition', 'Inter-Departmental TEKNOFEST USV Team'],
        ['Power & Safety', '6S LiPo 25.2V · XT90-M · 50A MIDI · LM5069'],
        ['Propulsion', '2× DEGZ Mitras + 70A ESC · 6N137 Opto PWM'],
        ['Custom PCB', '85×65 mm 6S PDB · Jetson Orin Nano & Pixhawk 6C']
      ],
      benchDesc: 'Test port/starboard thruster speeds or zoom in / click "Extract 6S PDB" to slide our 85×65 mm power board out from inside the waterproof enclosure.'
    },
    de: {
      title: 'Automarine — Fakultätsübergreifendes TEKNOFEST-USV-Projekt',
      shortTitle: 'Automarine (6S USV)',
      status: 'Aktiv · TEKNOFEST USV',
      meta: 'Fakultätsübergreifend · 6S PDB',
      desc: 'Fakultätsübergreifendes Studierendenprojekt für den TEKNOFEST-USV-Wettbewerb: Entwicklung der 85×65 mm 6S-Stromverteilerplatine (XT90-M, 50A-Sicherung, LM5069, INA226, LM76005 12V/5A für Jetson Orin Nano, Pixhawk 6C & 6N137 Optokoppler) und zwei DEGZ-Mitras-Antriebe.',
      specs: [
        ['Wettbewerb', 'Fakultätsübergreifendes TEKNOFEST-USV-Team'],
        ['Versorgung', '6S LiPo 25,2V · XT90-M · 50A MIDI · LM5069'],
        ['Antrieb', '2× DEGZ Mitras + 70A ESC · 6N137 Opto-PWM'],
        ['Platine', '85×65 mm 6S PDB · Jetson Orin Nano & Pixhawk 6C']
      ],
      benchDesc: 'Steuern Sie beide Antriebe oder fahren Sie beim Heranzoomen die 6S-Platine aus dem wasserdichten Gehäuse heraus.'
    }
  },
  omenspace: {
    id: 'omenspace',
    cat: 'software',
    badgeClass: 'badge-slate',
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
      title: 'OMEN Space v2.8.2 — HP Laptoplar İçin Linux Kontrol Merkezi',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Açık Kaynak · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Kart',
      desc: 'HP OMEN, Victus ve Transcend laptoplarda Linux altında fan kontrolü, performans profili ve klavye RGB aydınlatması çalıştırmak için yazmaya başladığım açık kaynak proje. Arka planda küçük bir Rust servisi, GTK4 arayüz ve C çekirdek modülleri kullanıyor; şu an omenspace organizasyonu altında devam ediyor.',
      specs: [
        ['Sürüm & Depo', 'v2.8.2 · github.com/omenspace'],
        ['Kart Desteği', '107 Model · 94 Doğrulanmış Kart'],
        ['Yapı', '~3 MB Rust Servis · GTK4 + Libadwaita'],
        ['Sürücüler', 'hp-wmi (çift PWM) · hp-omen-extra']
      ],
      benchDesc: 'Eco / Balanced / Performance modlarını, fan hızlarını ve klavye RGB rengini değiştirip dizüstü bilgisayardaki tepkisini görebilirsiniz.'
    },
    en: {
      title: 'OMEN Space v2.8.2 — Linux Control App for HP Laptops',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Open Source · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Open-source Linux fan curve, power profile, and keyboard RGB control app for HP OMEN, Victus, and Transcend laptops. Uses a small Rust daemon, GTK4 interface, and DKMS kernel drivers, now maintained under github.com/omenspace.',
      specs: [
        ['Release & Repo', 'v2.8.2 · github.com/omenspace'],
        ['Hardware DB', '107 Models · 94 Verified Boards'],
        ['Stack', '~3 MB Rust D-Bus · GTK4 + Libadwaita'],
        ['Kernel Drivers', 'hp-wmi (dual PWM) · hp-omen-extra']
      ],
      benchDesc: 'Switch Eco / Balanced / Performance profiles, fan speeds, and 4-zone RGB backlight colors on the 3D HP OMEN 16 laptop.'
    },
    de: {
      title: 'OMEN Space v2.8.2 — Linux-Kontrollzentrum für HP-Notebooks',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Open Source · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Open-Source-Tool zur Steuerung von Lüfterkurven, Leistungsprofilen und Tastatur-RGB auf HP OMEN/Victus/Transcend unter Linux mit Rust-Daemon, GTK4-GUI und DKMS-Modulen.',
      specs: [
        ['Version & Repo', 'v2.8.2 · github.com/omenspace'],
        ['Datenbank', '107 Modelle · 94 Verifiziert'],
        ['Technik', '~3 MB Rust D-Bus · GTK4 + Libadwaita'],
        ['Treiber', 'hp-wmi (Dual-PWM) · hp-omen-extra']
      ],
      benchDesc: 'Testen Sie Eco / Balanced / Performance, Lüfterkurven und Tastatur-RGB direkt am 3D-Notebook.'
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
      name: 'ESP32 Mikro-Drone Projesi',
      meta: 'ESP32 · TÜBİTAK Şartlı Kabul (Bırakıldı)',
      desc: 'ESP32 kullanarak hafif bir quadcopter denemesi yaptık. TÜBİTAK’tan şartlı kabul aldık ancak teknik şartlardan dolayı o aşamada bıraktık.',
      tags: ['ESP32', 'Quadcopter', 'TÜBİTAK Şartlı Kabul']
    },
    en: {
      name: 'ESP32 Micro-Drone Project',
      meta: 'ESP32 · TÜBİTAK Conditional Acceptance (Discontinued)',
      desc: 'Lightweight ESP32 quadcopter experiment built to test flight control and low-altitude sensing. Received conditional acceptance from TÜBİTAK, then stopped due to technical constraints.',
      tags: ['ESP32', 'Quadcopter', 'TÜBİTAK Conditional']
    },
    de: {
      name: 'ESP32-Mikrodrohnen-Projekt',
      meta: 'ESP32 · TÜBİTAK Bedingte Annahme (Beendet)',
      desc: 'Leichter ESP32-Quadcopter-Prototyp. Nach bedingter TÜBİTAK-Zusage aus technischen Gründen nicht weitergeführt.',
      tags: ['ESP32', 'Quadcopter', 'TÜBİTAK']
    }
  },
  {
    id: 'hp-wmi-extended',
    cat: 'software',
    url: 'https://github.com/omenspace/hp-wmi-extended',
    tr: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux DKMS Çekirdek Modülü · omenspace',
      desc: 'HP dizüstü bilgisayarlar için çift PWM fan kontrolü, platform profili, GPU MUX ve pil şarj limiti desteği ekleyen bağımsız hp-wmi DKMS sürücüsü.',
      tags: ['Linux Kernel C', 'DKMS', 'Secure Boot MOK']
    },
    en: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux DKMS Kernel Module · omenspace',
      desc: 'Standalone extended hp-wmi DKMS driver adding dual PWM fan control, platform profiles, GPU MUX switch, and battery charge limits.',
      tags: ['Linux Kernel C', 'DKMS', 'Secure Boot MOK']
    },
    de: {
      name: 'hp-wmi-extended (v2.8.2)',
      meta: 'C · Linux-DKMS-Kernelmodul · omenspace',
      desc: 'Erweiterter hp-wmi-DKMS-Treiber mit Dual-PWM-Lüftersteuerung, Plattformprofilen, GPU-MUX und Ladelimit.',
      tags: ['Linux-Kernel C', 'DKMS', 'Secure Boot']
    }
  },
  {
    id: 'hp-rgb-lighting',
    cat: 'software',
    url: 'https://github.com/omenspace/hp-rgb-lighting',
    tr: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux LED Yardımcı Sürücüsü · omenspace',
      desc: 'Ana hp-wmi modülüyle çakışmadan 4 bölgeli klavye RGB, kasa ışık çubuğu ve Win-Key kilidini standart Linux LED arayüzü üzerinden sunan hafif sürücü.',
      tags: ['led-class-multicolor', 'WMI Batch', 'Lightbar']
    },
    en: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux LED Companion Driver · omenspace',
      desc: 'Lightweight non-conflicting companion module exposing 4-zone keyboard RGB, lightbar, and Win-Key lock through standard led-class-multicolor.',
      tags: ['led-class-multicolor', 'WMI Batch', 'Lightbar']
    },
    de: {
      name: 'hp-rgb-lighting (v2.8.2)',
      meta: 'C · Linux-LED-Begleittreiber · omenspace',
      desc: 'Schlankes Kernelmodul für 4-Zonen-Tastatur-RGB, Lightbar und Win-Key-Sperre über led-class-multicolor.',
      tags: ['led-class-multicolor', 'WMI', 'Lightbar']
    }
  },
  {
    id: 'alwayson',
    cat: 'software',
    url: 'https://github.com/yunusemreyl/AlwaysOn',
    tr: {
      name: 'AlwaysOn',
      meta: 'Rust · Küçük Windows Aracı',
      desc: 'Windows’ta SetThreadExecutionState çağrısıyla ekranın ve sistemin uykuya geçmesini <1 MB bellek kullanımıyla engelleyen küçük tepsi aracı.',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    },
    en: {
      name: 'AlwaysOn',
      meta: 'Rust · Small Windows Utility',
      desc: 'Tiny Windows tray utility preventing sleep via SetThreadExecutionState with under 1 MB RAM footprint.',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    },
    de: {
      name: 'AlwaysOn',
      meta: 'Rust · Kleines Windows-Tool',
      desc: 'Kleines Windows-Tray-Tool auf Basis von SetThreadExecutionState mit <1 MB Speicherbedarf.',
      tags: ['Rust', 'Win32 API', '<1 MB RAM']
    }
  }
];

export const I18N = {
  tr: {
    skip: 'İçeriğe geç',
    brandTag: 'MAKÜ · EEM Öğrencisi',
    navHome: 'Ana Sayfa',
    navProjects: 'Projeler',
    navAtelier: 'Mockup Atölyesi',
    kickerHome: 'Burdur MAKÜ · Elektrik-Elektronik Mühendisliği Öğrencisi',
    heroTitle: 'Gömülü donanım, robotik ve Linux araçlarıyla uğraşan <span class="serif-italic">düz bir mühendislik öğrencisi.</span>',
    bio1: 'Merhaba, ben Yunus Emre Yılmaz. Burdur Mehmet Akif Ersoy Üniversitesi Elektrik-Elektronik Mühendisliği bölümünde okuyorum. Vaktimin çoğunu PCB çizmek, yarışma/bitirme projeleriyle uğraşmak ve kullandığım Linux dizüstü bilgisayarıma araç yazmakla geçiriyorum.',
    bio2: 'Şu sıralar 50.000 ₺ destek aldığımız <b>ArUco destekli çoklu robot bitirme projem (RAAS)</b>, bölümler arası katıldığımız <b>TEKNOFEST Automarine İDA</b> projesi ve arkadaşlarla birlikte <b>omenspace</b> altında geliştirdiğimiz <b>OMEN Space v2.8.2</b> üzerine çalışıyorum.',
    ctaProjects: 'Projeleri Gör',
    ctaAtelier: '3D Mockup Atölyesi',
    ledgerTitle: 'Öğrenci Künyesi',
    ledgerCode: '2026 · TR',
    lUnivK: 'Okul / Bölüm',
    lUnivV: 'MAKÜ · Elektrik-Elektronik Müh.',
    lRaasK: 'Bitirme (RAAS)',
    lRaasV: 'TÜBİTAK 2209-A · 50.000 ₺ Destek',
    lIdaK: 'Yarışma',
    lIdaV: 'TEKNOFEST İDA · Bölümler Arası',
    lDroneK: 'Drone Denemesi',
    lDroneV: 'ESP32 · TÜBİTAK Şartlı Kabul',
    lLinuxK: 'Açık Kaynak',
    lLinuxV: 'OMEN Space v2.8.2 (omenspace)',
    m1k: 'Bitirme Projesi',
    m1v: '50.000 ₺ Destek',
    m1s: 'ArUco konumlamalı 3 mobil robot platformu',
    m2k: 'TEKNOFEST İDA',
    m2v: 'Automarine 6S',
    m2s: 'Bölümler arası ekip · 85×65 mm 6S PDB PCB',
    m3k: 'Mikro-Drone',
    m3v: 'ESP32 · Şartlı Kabul',
    m3s: 'TÜBİTAK şartlı kabul sonrası teknik nedenle durdu',
    m4k: 'Açık Kaynak',
    m4v: 'OMEN Space v2.8.2',
    m4s: 'HP OMEN / Victus Linux kontrol uygulaması',
    secPreviewTitle: 'Üzerinde Çalıştığım Başlıca İşler',
    secPreviewSub: 'Ana sayfayı sadece okunabilir sade bir dizin olarak tuttum; fotoğraf ve şemalar Projeler sayfasında, etkileşimli 3D sahneler ise Mockup Atölyesi sayfasında yer alıyor.',
    secAllProjects: 'Tüm projeleri incele',
    openDetails: 'Proje Detayı',
    open3dShort: '3D Atölye',
    secFocusTitle: 'Nelerle Uğraşıyorum?',
    f1t: 'Güç Dağıtım & PCB Tasarımı',
    f1p: '6S batarya beslemeli İDA için sigortalı, hot-swap korumalı, akım ölçümlü ve Jetson / Pixhawk izole çıkışlı özel güç dağıtım kartları çizip lehimliyorum.',
    f2t: 'Çoklu Robot & İDA Entegrasyonu',
    f2p: 'Bitirme projemizde 3 mini robotun aynı anda QR hedefe yaklaşıp anlaşarak dönmesini; Automarine’de ise su geçirmez kutu içi kablo ve ESC tesisatını kurguladım.',
    f3t: 'Linux & Masaüstü Araçları',
    f3p: 'Kendi laptopumda fanları ve RGB’yi yönetmek için başladığım OMEN Space ve C DKMS sürücüleri zamanla büyüyüp omenspace organizasyonuna dönüştü.',
    workflowNote: '<b>Çalışma Notu:</b> Yazılım tarafında işi hızlandırmak için yapay zekâ araçlarından aktif olarak yararlanıyor; donanım tasarımını, PCB/tesisat işlerini ve gerçek donanım testlerini bizzat yapıyorum.',
    footerLoc: 'Denizli / Burdur · Elektrik-Elektronik Mühendisliği Öğrencisi',
    footerDesc: 'Projeler, donanım/Linux konuları veya sohbet etmek için mail ya da GitHub üzerinden ulaşabilirsiniz.',
    // Projects Page
    projKicker: 'Proje Dökümü & Teknik Notlar',
    projTitle: 'Yaptığım öğrenci projeleri ve açık kaynak araçlar.',
    projSub: 'Fiziksel donanımı veya stüdyo çıktısı olan projeler görselleriyle; diğer denemeler ve Linux sürücüleri ise sade liste olarak yer alır.',
    fAll: 'Tümü',
    fHw: 'Robotik & Donanım',
    fSw: 'Linux & Yazılım',
    archiveTitle: 'Diğer Denemeler & Linux Sürücüleri',
    archiveSub: '3D mockup’a gerek duymadan düz başlık ve notlarla eklenen projeler.',
    tabUsv: 'Stüdyo İDA',
    tabPcb: '6S PDB Kartı',
    tabSchematic: 'Bağlantı Şeması',
    tabStudio: 'Stüdyo Görünümü',
    tabReal: 'Gerçek Laboratuvar',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'Arayüz Yakın Çekim',
    zoomHint: 'Büyütmek için tıklayın',
    openAtelier: '3D Mockup Atölyesinde Aç',
    inspectPcbBtn: '6S PDB’yi İçinden Çıkar',
    openSite: 'Web Sitesi',
    openRepo: 'GitHub Deposu',
    viewRepo: 'GitHub',
    viewPhoto: 'Fotoğraf',
    // Atelier Page
    atKicker: 'Ayrı Stüdyo Sayfası · Three.js 3D',
    atTitle: 'Etkileşimli 3D Mockup Atölyesi',
    atSub: 'RAAS 3 robot senaryosunu, Automarine 6S güç kartının gövdeden çıkışını ve OMEN Space laptopunu doğrudan 3D sahnede deneyebilirsiniz.',
    hudHint: 'Sürükle: 360° · Tekerlek: Yakınlaş · Oklar',
    explodeLabel: 'Patlatma',
    extractPcbOn: '6S PDB İçeride — Yakınlaşıp Çıkar',
    extractPcbOff: '6S PDB Dışarıda — Gövdeye Yerleştir',
    wireBtn: 'Kafes',
    motionBtn: 'Canlı Hareket',
    resetBtn: 'Sıfırla',
    tabSim: 'Canlı Kontrol & Senaryo',
    tabGallery: 'Fotoğraf & Şemalar',
    closeBtn: 'Kapat (Esc)',
    // RAAS Top-Right HUD
    raasHudTitle: 'ROBOTLAR ARASI HABERLEŞME · 3/3',
    raasHudPlanApproach: 'Faz 1/5 · 3 robot yan yana düz ilerliyor',
    raasHudPlanNegotiate: 'Anlaşma: QR 10 cm → Sağa 90° → Tekrar Sağa 90°',
    raasHudPlanTurn1: 'Faz 3/5 · 3 robot aynı anda 90° sağa dönüyor',
    raasHudPlanShift: 'Faz 4/5 · Yan şeride eşzamanlı kayış',
    raasHudPlanTurn2: 'Faz 5/5 · 3 robot aynı anda tekrar 90° sağa dönüyor',
    raasHudPlanReturn: 'Dönüş · 3 robot yan yana başlangıca dönüyor',
    raasMsg1Pre: 'Düz hat takibi aktif · Hedef QR panel',
    raasMsg2Pre: 'Yan hizalama kilitli · Mesafe okunuyor',
    raasMsg3Pre: 'Senkron hız sabit · Engel yok',
    raasMsg1Neg: 'QR’a uzaklık 10 cm ölçüldü — durdum.',
    raasMsg2Neg: '10 cm doğrulandı · Aynı anda sağa 90° dönelim.',
    raasMsg3Neg: 'Anlaşıldı · Ardından tekrar sağa 90° (3/3 hazır).'
  },
  en: {
    skip: 'Skip to content',
    brandTag: 'MAKÜ · EEE Student',
    navHome: 'Home',
    navProjects: 'Projects',
    navAtelier: 'Mockup Atelier',
    kickerHome: 'Burdur MAKÜ · Electrical & Electronics Engineering Student',
    heroTitle: 'Just an engineering student building hardware, robotics, and <span class="serif-italic">practical Linux tools.</span>',
    bio1: 'Hi, I am Yunus Emre Yılmaz, an Electrical & Electronics Engineering undergraduate at Burdur Mehmet Akif Ersoy University. Most of my time goes into PCB design, student competition/thesis hardware, and Linux utilities for my own laptop.',
    bio2: 'Right now I am focused on my 50,000 TRY grant-supported <b>RAAS ArUco multi-robot project</b>, our inter-departmental <b>TEKNOFEST Automarine USV</b> entry, and maintaining <b>OMEN Space v2.8.2</b> together under <b>omenspace</b>.',
    ctaProjects: 'See Projects',
    ctaAtelier: 'Open 3D Atelier',
    ledgerTitle: 'Student Notes',
    ledgerCode: '2026 · TR',
    lUnivK: 'University',
    lUnivV: 'MAKÜ · Electrical & Electronics Eng.',
    lRaasK: 'Senior Project',
    lRaasV: 'TÜBİTAK 2209-A · 50,000 TRY Support',
    lIdaK: 'Competition',
    lIdaV: 'TEKNOFEST USV · Inter-Departmental',
    lDroneK: 'Drone Attempt',
    lDroneV: 'ESP32 · TÜBİTAK Conditional',
    lLinuxK: 'Open Source',
    lLinuxV: 'OMEN Space v2.8.2 (omenspace)',
    m1k: 'Senior Project',
    m1v: '50,000 TRY Support',
    m1s: '3 mobile rovers with ArUco visual positioning',
    m2k: 'TEKNOFEST USV',
    m2v: 'Automarine 6S',
    m2s: 'Inter-departmental team · 85×65 mm 6S PDB',
    m3k: 'ESP32 Drone',
    m3v: 'Conditional Acceptance',
    m3s: 'Stopped at that milestone for technical reasons',
    m4k: 'Open Source',
    m4v: 'OMEN Space v2.8.2',
    m4s: 'Linux hardware tool for HP OMEN / Victus',
    secPreviewTitle: 'Main Things I Built or Work On',
    secPreviewSub: 'I kept the homepage strictly text-only and clean. Photos and schematics live on the Projects page, and interactive 3D scenes stay inside the Mockup Atelier.',
    secAllProjects: 'View all projects',
    openDetails: 'Details',
    open3dShort: '3D Atelier',
    secFocusTitle: 'What I Work On',
    f1t: 'Power Distribution & PCBs',
    f1p: 'Designing 6S battery power distribution boards with main fuses, hot-swap protection, current sensing, and isolated thruster/flight-controller rails.',
    f2t: 'Multi-Robot & USV Integration',
    f2p: 'Programming 3 small rovers to drive straight side-by-side to 10 cm before QR markers, negotiate, and turn right twice together; wiring Automarine electronics.',
    f3t: 'Linux & Desktop Tools',
    f3p: 'What started as small scripts for fans and RGB on my own laptop grew into OMEN Space and DKMS modules under the omenspace organization.',
    workflowNote: '<b>Note:</b> I actively use AI tools to speed up software coding, while doing PCB layout, wiring, debugging, and physical hardware tests hands-on.',
    footerLoc: 'Denizli / Burdur, Turkey · EEE Undergraduate',
    footerDesc: 'Feel free to reach out via email or GitHub about hardware, robotics, or Linux projects.',
    projKicker: 'Project Archive & Hardware Notes',
    projTitle: 'Student projects and open-source utilities.',
    projSub: 'Projects with hardware assemblies or studio renders show photos and schematics; standalone drivers and prototypes are listed plainly without filler 3D.',
    fAll: 'All',
    fHw: 'Robotics & Hardware',
    fSw: 'Linux & Software',
    archiveTitle: 'Other Prototypes & Kernel Drivers',
    archiveSub: 'Listed plainly without unnecessary 3D mockups.',
    tabUsv: 'Studio USV',
    tabPcb: '6S PDB Board',
    tabSchematic: 'Wiring Diagram',
    tabStudio: 'Studio View',
    tabReal: 'Lab Photo',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'App Interface',
    zoomHint: 'Click to zoom',
    openAtelier: 'Open in 3D Atelier',
    inspectPcbBtn: 'Extract 6S PDB Inside',
    openSite: 'Website',
    openRepo: 'GitHub Repo',
    viewRepo: 'GitHub',
    viewPhoto: 'Photo',
    atKicker: 'Dedicated Studio · Three.js 3D',
    atTitle: 'Interactive 3D Mockup Atelier',
    atSub: 'Test the 3-rover RAAS QR choreography, extract the 6S PDB from Automarine USV, or control OMEN Space on the 3D laptop.',
    hudHint: 'Drag: 360° · Wheel: Zoom · Arrows',
    explodeLabel: 'Explode',
    extractPcbOn: '6S PDB Inside — Zoom & Extract',
    extractPcbOff: '6S PDB Out — Retract into Hull',
    wireBtn: 'Wireframe',
    motionBtn: 'Live Motion',
    resetBtn: 'Reset',
    tabSim: 'Live Control & Scenario',
    tabGallery: 'Photos & Schematics',
    closeBtn: 'Close (Esc)',
    raasHudTitle: 'INTER-ROBOT CONSENSUS · 3/3',
    raasHudPlanApproach: 'Phase 1/5 · 3 rovers driving straight side-by-side',
    raasHudPlanNegotiate: 'Agreed: 10 cm to QR → Right 90° → Right 90°',
    raasHudPlanTurn1: 'Phase 3/5 · All 3 rovers turning right 90° together',
    raasHudPlanShift: 'Phase 4/5 · Synchronized lateral lane shift',
    raasHudPlanTurn2: 'Phase 5/5 · All 3 turning right 90° again',
    raasHudPlanReturn: 'Return · 3 rovers returning to start line',
    raasMsg1Pre: 'Straight tracking active · Target QR wall',
    raasMsg2Pre: 'Side alignment locked · Reading distance',
    raasMsg3Pre: 'Matched speed · Path clear',
    raasMsg1Neg: 'Distance to QR is 10 cm — stopped.',
    raasMsg2Neg: '10 cm confirmed · Let us turn right 90°.',
    raasMsg3Neg: 'Agreed · Then turn right 90° again (3/3 ready).'
  },
  de: {
    skip: 'Zum Inhalt',
    brandTag: 'MAKÜ · ET-Student',
    navHome: 'Startseite',
    navProjects: 'Projekte',
    navAtelier: '3D-Labor',
    kickerHome: 'Burdur MAKÜ · Elektrotechnik-Student',
    heroTitle: 'Ein ganz normaler Student zwischen Platinen, Robotern und <span class="serif-italic">Linux-Werkzeugen.</span>',
    bio1: 'Ich studiere Elektrotechnik an der Universität Burdur Mehmet Akif Ersoy und arbeite praktisch an Stromverteilerplatinen, Studienprojekten und offenen Linux-Tools.',
    bio2: 'Aktuell beschäftige ich mich mit unserem mit 50.000 TRY geförderten <b>RAAS-Abschlussprojekt</b>, dem fakultätsübergreifenden <b>TEKNOFEST-Automarine-USV</b> und <b>OMEN Space v2.8.2</b> unter <b>omenspace</b>.',
    ctaProjects: 'Projekte ansehen',
    ctaAtelier: '3D-Labor öffnen',
    ledgerTitle: 'Kurzprofil',
    ledgerCode: '2026 · TR',
    lUnivK: 'Studium',
    lUnivV: 'MAKÜ · Elektrotechnik',
    lRaasK: 'Abschlussarbeit',
    lRaasV: 'TÜBİTAK 2209-A · 50.000 TRY',
    lIdaK: 'Wettbewerb',
    lIdaV: 'TEKNOFEST USV · Teamprojekt',
    lDroneK: 'Drohne',
    lDroneV: 'ESP32 · Bedingte Annahme',
    lLinuxK: 'Open Source',
    lLinuxV: 'OMEN Space v2.8.2',
    m1k: 'Abschlussprojekt',
    m1v: '50.000 TRY Förderung',
    m1s: '3 mobile Rover mit ArUco-Ortung',
    m2k: 'TEKNOFEST USV',
    m2v: 'Automarine 6S',
    m2s: 'Fakultätsübergreifend · 85×65 mm 6S PDB',
    m3k: 'ESP32-Drohne',
    m3v: 'Bedingte Annahme',
    m3s: 'Aus technischen Gründen beendet',
    m4k: 'Open Source',
    m4v: 'OMEN Space v2.8.2',
    m4s: 'Linux-Steuerung für HP OMEN / Victus',
    secPreviewTitle: 'Ausgewählte Arbeiten',
    secPreviewSub: 'Die Startseite bleibt bewusst rein typografisch ohne Projektbilder; Fotos finden Sie unter Projekte, 3D-Modelle im 3D-Labor.',
    secAllProjects: 'Alle Projekte ansehen',
    openDetails: 'Details',
    open3dShort: '3D-Labor',
    secFocusTitle: 'Woran ich arbeite',
    f1t: 'Stromverteilung & Platinen',
    f1p: 'Entwurf von 6S-PDB-Platinen mit Sicherung, Hot-Swap-Schutz, Strommessung und isolierten Ausgängen für Antriebe und Flugcontroller.',
    f2t: 'Multi-Roboter & USV-Aufbau',
    f2p: 'Synchrones Fahren von 3 kleinen Rovern bis 10 cm vor QR-Tafeln inkl. Abstimmung und zweimaligem Rechtsabbiegen.',
    f3t: 'Linux & Systemwerkzeuge',
    f3p: 'Lüfter- und RGB-Werkzeuge für HP-Notebooks unter Linux gemeinsam in der Organisation omenspace.',
    workflowNote: '<b>Hinweis:</b> Für Software nutze ich KI-Tools zur Beschleunigung; Platinenlayout, Verkabelung und Tests am echten Gerät führe ich selbst durch.',
    footerLoc: 'Denizli / Burdur, Türkei · Elektrotechnik-Student',
    footerDesc: 'Kontakt jederzeit per E-Mail oder GitHub.',
    projKicker: 'Projektarchiv & Notizen',
    projTitle: 'Studienprojekte und Open-Source-Software.',
    projSub: 'Physische Systeme erscheinen mit Fotos und Schaltplänen; weitere Module schlicht als Liste.',
    fAll: 'Alle',
    fHw: 'Robotik & Hardware',
    fSw: 'Linux & Software',
    archiveTitle: 'Weitere Versuche & Kernel-Module',
    archiveSub: 'Ohne erzwungene 3D-Mockups kompakt aufgeführt.',
    tabUsv: 'Studio USV',
    tabPcb: '6S PDB-Platine',
    tabSchematic: 'Schaltplan',
    tabStudio: 'Studio-Ansicht',
    tabReal: 'Laborfoto',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'Oberfläche',
    zoomHint: 'Zum Vergrößern klicken',
    openAtelier: 'Im 3D-Labor öffnen',
    inspectPcbBtn: '6S PDB herausfahren',
    openSite: 'Webseite',
    openRepo: 'GitHub-Repo',
    viewRepo: 'GitHub',
    viewPhoto: 'Foto',
    atKicker: 'Eigenes 3D-Labor · Three.js',
    atTitle: 'Interaktives 3D-Mockup-Labor',
    atSub: 'Testen Sie das 3-Rover-QR-Manöver, fahren Sie die 6S-PDB-Platine aus Automarine heraus oder steuern Sie OMEN Space.',
    hudHint: 'Ziehen: 360° · Scrollen: Zoom',
    explodeLabel: 'Explosion',
    extractPcbOn: '6S PDB herausfahren',
    extractPcbOff: '6S PDB einsetzen',
    wireBtn: 'Drahtgitter',
    motionBtn: 'Bewegung',
    resetBtn: 'Zurücksetzen',
    tabSim: 'Live-Steuerung & Ablauf',
    tabGallery: 'Fotos & Schaltpläne',
    closeBtn: 'Schließen (Esc)',
    raasHudTitle: 'ROBOTER-ABSTIMMUNG · 3/3',
    raasHudPlanApproach: 'Phase 1/5 · 3 Rover fahren nebeneinander geradeaus',
    raasHudPlanNegotiate: 'Einigung: 10 cm vor QR → Rechts 90° → Rechts 90°',
    raasHudPlanTurn1: 'Phase 3/5 · Alle 3 biegen gemeinsam 90° rechts ab',
    raasHudPlanShift: 'Phase 4/5 · Synchroner Spurwechsel',
    raasHudPlanTurn2: 'Phase 5/5 · Alle 3 biegen erneut 90° rechts ab',
    raasHudPlanReturn: 'Rückfahrt · 3 Rover kehren zum Start zurück',
    raasMsg1Pre: 'Geradeausfahrt aktiv · Ziel QR-Wand',
    raasMsg2Pre: 'Seitenabstand synchron · Distanzmessung',
    raasMsg3Pre: 'Konstante Fahrt · Bahn frei',
    raasMsg1Neg: 'Abstand zur QR-Wand 10 cm — gestoppt.',
    raasMsg2Neg: '10 cm bestätigt · Jetzt 90° rechts drehen.',
    raasMsg3Neg: 'Einverstanden · Danach erneut 90° rechts (3/3).'
  }
};
