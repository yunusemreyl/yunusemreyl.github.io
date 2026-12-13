export const HOME_INDEX = [
  {
    num: '01',
    id: 'raas',
    badgeClass: 'badge-amber',
    atelierUrl: 'atelier.html?project=raas',
    tr: {
      status: 'Bitirme · 50.000 TL Destek',
      tag: 'TÜBİTAK 2209-A · 3 Mobil Robot',
      title: 'ArUco Görsel Konumlama Destekli, Çoklu Mobil Robot Kapsama ve Görev Paylaşımı Test Platformu Prototipi',
      summary: "Üniversitede 50.000 TL destek aldığımız bitirme projesi. Tepe kameralı ve askılı QR hedefli alanda 3 robot yan yana düz ilerleyip QR'a 10 cm kala haberleşerek aynı anda iki kez 90° sağa dönüyor."
    },
    en: {
      status: 'Thesis · 50,000 TL Grant',
      tag: 'TÜBİTAK 2209-A · 3 Rovers',
      title: 'ArUco Vision-Assisted Multi-Mobile Robot Coverage and Task Allocation Test Platform Prototype',
      summary: 'Graduation project backed by a 50,000 TL grant. Three rovers drive straight side-by-side under an overhead camera and hanging QR boards, reach consensus at 10 cm, and execute two 90° right turns together.'
    },
    de: {
      status: 'Abschlussarbeit · 50.000 TL',
      tag: 'TÜBİTAK 2209-A · 3 Rover',
      title: 'ArUco-gestützter Prototyp einer Testplattform für Multi-Roboter-Abdeckung und Aufgabenverteilung',
      summary: 'Mit 50.000 TL gefördertes Abschlussprojekt: Drei Rover fahren nebeneinander bis 10 cm vor die QR-Tafeln, stimmen sich ab und biegen zweimal gleichzeitig um 90° nach rechts ab.'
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
      summary: 'Bölümler arası katıldığımız TEKNOFEST İDA yarışmasında araç elektroniğini üstleniyorum. 85×65 mm 6S güç dağıtım kartı, çift DEGZ Mitras + 70 A ESC ve IP67 su geçirmez kutu tesisatını hazırladık.'
    },
    en: {
      status: 'Active · TEKNOFEST USV',
      tag: 'Inter-Departmental · 6S PDB',
      title: 'Automarine — Inter-Departmental TEKNOFEST Unmanned Surface Vehicle',
      summary: 'Inter-departmental TEKNOFEST USV entry where I lead vehicle electronics: an 85×65 mm 6S power distribution PCB, dual DEGZ Mitras + 70 A ESCs, and an IP67 waterproof enclosure.'
    },
    de: {
      status: 'Aktiv · TEKNOFEST USV',
      tag: 'Fakultätsübergreifend · 6S PDB',
      title: 'Automarine — Fakultätsübergreifendes TEKNOFEST-USV-Projekt',
      summary: 'Fakultätsübergreifendes TEKNOFEST-USV-Teamprojekt mit eigener 85×65-mm-6S-Stromverteilerplatine, zwei DEGZ-Mitras-Antrieben mit 70-A-ESC und IP67-Gehäuse.'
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
      summary: 'HP OMEN ve Victus modellerinde fan devri, performans profili ve klavye RGB ayarlarını yöneten açık kaynaklı Linux aracı. Geliştirme süreci omenspace organizasyonu altında sürüyor.'
    },
    en: {
      status: 'Open Source · v2.8.2',
      tag: 'Rust · GTK4 · C DKMS',
      title: 'OMEN Space — Linux Hardware Control Utility for HP Laptops',
      summary: 'Open-source Linux fan curve, power profile, and keyboard RGB control app for HP OMEN and Victus laptops, maintained collaboratively under the omenspace GitHub organization.'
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
      status: 'Sonlandırıldı · TÜBİTAK Şartlı Kabul',
      tag: 'ESP32 · Mikro Quadcopter',
      title: 'ESP32 Tabanlı Mikro Quadcopter Çalışması',
      summary: "ESP32 tabanlı mikro quadcopter çalışması. TÜBİTAK'tan şartlı kabul aldık ancak teknik şartlar nedeniyle projeyi o aşamada sonlandırdık."
    },
    en: {
      status: 'Concluded · TÜBİTAK Conditional',
      tag: 'ESP32 · Micro Quadcopter',
      title: 'ESP32 Micro Quadcopter Study',
      summary: 'ESP32-based micro quadcopter study. We received conditional acceptance from TÜBİTAK, then concluded the project at that stage due to technical constraints.'
    },
    de: {
      status: 'Beendet · TÜBİTAK Bedingt',
      tag: 'ESP32 · Mikro-Quadcopter',
      title: 'ESP32-Mikro-Quadcopter-Studie',
      summary: 'ESP32-basierter Mikro-Quadcopter mit bedingter TÜBİTAK-Zusage, aus technischen Gründen in dieser Phase beendet.'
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
      status: 'Bitirme · 50.000 TL Destek',
      meta: 'TÜBİTAK 2209-A · 3 Mobil Robot',
      desc: "Bitirme projesi kapsamında kurduğumuz ve 50.000 TL destek aldığımız çoklu robot test düzeneği. 2020 alüminyum profilden oluşan çerçevenin tepesinde bir kamera ve 4 adet askılı QR panel bulunuyor. Zemin üzerinde yan yana düz ilerleyen 3 robot QR panellere 10 cm kala duruyor; kendi aralarında haberleşerek aynı anda iki kez 90° sağa dönüp geri şeride geçiyor.",
      specs: [
        ['Destek', '50.000 TL Üniversite / TÜBİTAK 2209-A'],
        ['Konumlama', 'Tepe Kamerası · 4× Askılı QR / ArUco'],
        ['Robot Sayısı', '3× Yan Yana Tekerlekli Mini Rover'],
        ['Hareket Kuralı', 'Düz Git → QR 10 cm Anlaş → 2× Sağa 90°']
      ],
      benchDesc: "Üç robot yan yana düz bir hat üzerinde QR panellere ilerliyor. QR'a 10 cm kala sağ üstteki bilgi panelinde aralarındaki anlaşmayı görebilir, ardından tüm robotların aynı anda iki kez 90° sağa dönüşünü izleyebilirsiniz."
    },
    en: {
      title: 'ArUco Vision-Assisted Multi-Mobile Robot Coverage and Task Allocation Test Platform Prototype',
      shortTitle: 'RAAS · ArUco Arena',
      status: 'Thesis · 50,000 TL Grant',
      meta: 'TÜBİTAK 2209-A · 3 Mobile Robots',
      desc: 'Multi-robot test platform built for my graduation project with a 50,000 TL grant. Under a 2020 aluminum gantry with an overhead camera and 4 suspended QR boards, three rovers drive straight side-by-side until 10 cm from the QR boards, exchange consensus messages, and simultaneously execute two 90° right turns.',
      specs: [
        ['Funding', '50,000 TL University / TÜBİTAK 2209-A'],
        ['Localization', 'Overhead Camera · 4× Suspended QR Boards'],
        ['Fleet', '3× Side-by-Side Differential Rovers'],
        ['Maneuver', 'Straight → Agree at 10 cm → 2× Right 90°']
      ],
      benchDesc: 'Watch all 3 rovers drive straight side-by-side toward the suspended QR boards, inspect the top-right consensus HUD at 10 cm, and observe all 3 executing two 90° right turns together.'
    },
    de: {
      title: 'ArUco-gestützter Prototyp einer Testplattform für Multi-Roboter-Abdeckung und Aufgabenverteilung',
      shortTitle: 'RAAS · ArUco-Plattform',
      status: 'Abschlussarbeit · 50.000 TL',
      meta: 'TÜBİTAK 2209-A · 3 Mobile Roboter',
      desc: 'Mit 50.000 TL gefördertes Abschlussprojekt: Unter einem 2020er-Alu-Portal mit Deckenkamera und 4 hängenden QR-Tafeln fahren drei Rover nebeneinander geradeaus bis 10 cm vor die QR-Tafeln, verständigen sich und biegen gemeinsam zweimal um 90° nach rechts ab.',
      specs: [
        ['Förderung', '50.000 TL Universität / TÜBİTAK 2209-A'],
        ['Ortung', 'Deckenkamera · 4× QR-Referenztafeln'],
        ['Roboter', '3× Nebeneinander fahrende Mini-Rover'],
        ['Ablauf', 'Geradeaus → 10 cm Abgleich → 2× Rechts 90°']
      ],
      benchDesc: 'Alle 3 Rover fahren nebeneinander geradeaus bis 10 cm vor die QR-Wand, stimmen sich im Fenster oben rechts ab und führen beide 90°-Rechtskurven gleichzeitig aus.'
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
      desc: 'Bölümler arası katıldığımız TEKNOFEST İnsansız Deniz Aracı (İDA) yarışması için geliştirdiğimiz araç. Elektronik tarafta 85×65 mm boyutunda 6S güç dağıtım kartı (XT90-M, 50 A sigorta, LM5069 hot-swap, INA226 ölçüm, LM76005 12 V / 5 A Jetson Orin Nano beslemesi, Pixhawk 6C ve 6N137 optokuplör PWM izolasyonu) tasarladık; çift DEGZ Mitras itici ile 70 A ESC bağlantılarını IP67 su geçirmez kutu içinde topladık.',
      specs: [
        ['Proje Türü', 'Bölümler Arası TEKNOFEST İDA Yarışması'],
        ['Batarya & Koruma', '6S LiPo 25,2 V · XT90-M · 50 A MIDI · LM5069'],
        ['İtici & Sürücü', '2× DEGZ Mitras + 70 A ESC · 6N137 Opto PWM'],
        ['Özel Kart', '85×65 mm 6S PDB · IP67 Kutu · Jetson & Pixhawk 6C']
      ],
      benchDesc: "Sol ve sağ itici hızlarını değiştirebilir, “6S PDB'yi İçinden Çıkar” düğmesine basarak veya modele yakınlaşarak IP67 su geçirmez kutu içindeki 85×65 mm 6S güç kartını gövdeden çıkarabilirsiniz."
    },
    en: {
      title: 'Automarine — Inter-Departmental TEKNOFEST Unmanned Surface Vehicle',
      shortTitle: 'Automarine (6S USV)',
      status: 'Active · TEKNOFEST USV',
      meta: 'Inter-Departmental · 6S PDB',
      desc: 'Inter-departmental student project built for the TEKNOFEST Unmanned Surface Vehicle (USV) competition. On the electronics side, we designed an 85×65 mm 6S power distribution PCB (XT90-M, 50 A fuse, LM5069 hot-swap, INA226 sensing, LM76005 12 V / 5 A Jetson Orin Nano rail, Pixhawk 6C & 6N137 opto PWM isolation) and integrated dual DEGZ Mitras thrusters with 70 A ESCs inside an IP67 waterproof box.',
      specs: [
        ['Competition', 'Inter-Departmental TEKNOFEST USV Team'],
        ['Power & Safety', '6S LiPo 25.2 V · XT90-M · 50 A MIDI · LM5069'],
        ['Propulsion', '2× DEGZ Mitras + 70 A ESC · 6N137 Opto PWM'],
        ['Custom PCB', '85×65 mm 6S PDB · IP67 Box · Jetson & Pixhawk 6C']
      ],
      benchDesc: 'Adjust port and starboard thruster speeds, or zoom in / click "Extract 6S PDB" to slide the 85×65 mm 6S power board out of the IP67 waterproof enclosure.'
    },
    de: {
      title: 'Automarine — Fakultätsübergreifendes TEKNOFEST-USV-Projekt',
      shortTitle: 'Automarine (6S USV)',
      status: 'Aktiv · TEKNOFEST USV',
      meta: 'Fakultätsübergreifend · 6S PDB',
      desc: 'Fakultätsübergreifendes Studierendenprojekt für den TEKNOFEST-USV-Wettbewerb: Entwicklung der 85×65 mm 6S-Stromverteilerplatine (XT90-M, 50-A-Sicherung, LM5069, INA226, LM76005 12 V / 5 A für Jetson Orin Nano, Pixhawk 6C & 6N137 Optokoppler) sowie zwei DEGZ-Mitras-Antriebe mit 70-A-ESCs in einer IP67-Box.',
      specs: [
        ['Wettbewerb', 'Fakultätsübergreifendes TEKNOFEST-USV-Team'],
        ['Versorgung', '6S LiPo 25,2 V · XT90-M · 50 A MIDI · LM5069'],
        ['Antrieb', '2× DEGZ Mitras + 70 A ESC · 6N137 Opto-PWM'],
        ['Platine', '85×65 mm 6S PDB · IP67-Box · Jetson & Pixhawk 6C']
      ],
      benchDesc: 'Steuern Sie beide Antriebe oder fahren Sie beim Heranzoomen die 85×65 mm 6S-Platine aus dem IP67-Gehäuse heraus.'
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
      desc: "HP OMEN, Victus ve Transcend dizüstü bilgisayarlarda Linux altında fan devri, performans profili ve klavye RGB aydınlatmasını yönetmek için geliştirdiğim açık kaynaklı uygulama. Arka planda küçük bir Rust D-Bus servisi, GTK4 arayüzü ve C çekirdek modülleri çalışıyor; geliştirme süreci omenspace organizasyonu altında sürüyor.",
      specs: [
        ['Sürüm & Depo', 'v2.8.2 · github.com/omenspace'],
        ['Kart Desteği', '107 Model · 94 Doğrulanmış Kart'],
        ['Yapı', '~3 MB Rust D-Bus · GTK4 + Libadwaita'],
        ['Sürücüler', 'hp-wmi (çift PWM) · hp-omen-extra']
      ],
      benchDesc: 'Eco, Balanced ve Performance profillerini, fan hızlarını ve klavye RGB rengini değiştirip 3D dizüstü bilgisayardaki tepkisini inceleyebilirsiniz.'
    },
    en: {
      title: 'OMEN Space v2.8.2 — Linux Control App for HP Laptops',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Open Source · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Open-source Linux fan curve, power profile, and keyboard RGB control app for HP OMEN, Victus, and Transcend laptops. Powered by a lightweight Rust D-Bus daemon, GTK4 frontend, and DKMS kernel drivers under github.com/omenspace.',
      specs: [
        ['Release & Repo', 'v2.8.2 · github.com/omenspace'],
        ['Hardware DB', '107 Models · 94 Verified Boards'],
        ['Stack', '~3 MB Rust D-Bus · GTK4 + Libadwaita'],
        ['Kernel Drivers', 'hp-wmi (dual PWM) · hp-omen-extra']
      ],
      benchDesc: 'Switch Eco / Balanced / Performance profiles, fan speeds, and 4-zone RGB backlight colors directly on the 3D HP OMEN 16 laptop.'
    },
    de: {
      title: 'OMEN Space v2.8.2 — Linux-Kontrollzentrum für HP-Notebooks',
      shortTitle: 'OMEN Space v2.8.2',
      status: 'Open Source · omenspace',
      meta: 'Rust · GTK4 · C DKMS · 107 Boards',
      desc: 'Open-Source-Tool zur Steuerung von Lüfterkurven, Leistungsprofilen und Tastatur-RGB auf HP OMEN/Victus/Transcend unter Linux mit Rust-D-Bus-Daemon, GTK4-GUI und DKMS-Modulen unter github.com/omenspace.',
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
      name: 'ESP32 Mikro Quadcopter Çalışması',
      meta: 'ESP32 · TÜBİTAK Şartlı Kabul (Sonlandırıldı)',
      desc: "ESP32 tabanlı mikro quadcopter çalışması. TÜBİTAK'tan şartlı kabul aldık ancak teknik şartlar nedeniyle projeyi o aşamada sonlandırdık.",
      tags: ['ESP32', 'Quadcopter', 'TÜBİTAK Şartlı Kabul']
    },
    en: {
      name: 'ESP32 Micro Quadcopter Study',
      meta: 'ESP32 · TÜBİTAK Conditional Acceptance (Concluded)',
      desc: 'ESP32-based micro quadcopter study. Received conditional acceptance from TÜBİTAK, then concluded the project at that stage due to technical constraints.',
      tags: ['ESP32', 'Quadcopter', 'TÜBİTAK Conditional']
    },
    de: {
      name: 'ESP32-Mikro-Quadcopter-Studie',
      meta: 'ESP32 · TÜBİTAK Bedingte Annahme (Beendet)',
      desc: 'ESP32-basierter Mikro-Quadcopter mit bedingter TÜBİTAK-Zusage, aus technischen Gründen in dieser Phase beendet.',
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
      desc: 'HP dizüstü bilgisayarlar için çift PWM fan kontrolü, platform profili, GPU MUX anahtarı ve pil şarj sınırı desteği ekleyen bağımsız hp-wmi DKMS sürücüsü.',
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
      desc: 'Ana hp-wmi modülüyle çakışmadan 4 bölgeli klavye RGB aydınlatmasını, kasa ışık çubuğunu ve Win-Key kilidini standart Linux LED arayüzü üzerinden sunan hafif sürücü.',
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
      desc: "Windows'ta SetThreadExecutionState çağrısıyla ekranın ve sistemin uykuya geçmesini <1 MB bellek kullanımıyla engelleyen küçük tepsi aracı.",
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
    kickerHome: 'Burdur MAKÜ · Elektrik-Elektronik Mühendisliği',
    heroTitle: '<span class="line-mask"><span class="line-inner">Gömülü donanım,</span></span><span class="line-mask"><span class="line-inner">robotik ve <span class="accent-word">Linux</span></span></span><span class="line-mask"><span class="line-inner">sistem araçları.</span></span>',
    bio1: 'Burdur Mehmet Akif Ersoy Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisiyim. Güç dağıtım kartları, çoklu mobil robotlar ve Linux çekirdek araçları üzerine çalışıyorum.',
    bio2: "Bitirme projem olan <b>ArUco Görsel Konumlama Destekli, Çoklu Mobil Robot Kapsama ve Görev Paylaşımı Test Platformu Prototipi</b> için <b>50.000 TL</b> destek aldık. Bölümler arası katıldığımız <b>TEKNOFEST İDA (Automarine)</b> yarışmasında araç elektroniğini üstleniyor, açık kaynakta ise <b>omenspace</b> organizasyonu altında <b>OMEN Space v2.8.2</b>'yi geliştiriyorum.",
    ctaProjects: 'Projeleri Gör',
    ctaAtelier: '3D Mockup Atölyesi',
    ledgerTitle: 'Özet Künye',
    ledgerCode: '2026 · TR',
    lUnivK: 'Üniversite',
    lUnivV: 'MAKÜ · Elektrik-Elektronik Müh.',
    lRaasK: 'RAAS (50.000 TL)',
    lRaasV: 'TÜBİTAK 2209-A · 3 Mobil Robot',
    lIdaK: 'Automarine İDA',
    lIdaV: 'TEKNOFEST · Bölümler Arası',
    lDroneK: 'ESP32 Drone',
    lDroneV: 'TÜBİTAK Şartlı Kabul (Sonlandırıldı)',
    lLinuxK: 'OMEN Space',
    lLinuxV: 'v2.8.2 · omenspace',
    m1k: 'Bitirme Projesi',
    m1v: '50.000 TL Destek',
    m1s: 'ArUco konumlamalı 3 mobil robot platformu',
    m2k: 'TEKNOFEST İDA',
    m2v: 'Automarine 6S',
    m2s: 'Bölümler arası ekip · 85×65 mm 6S PDB PCB',
    m3k: 'ESP32 Drone',
    m3v: 'Şartlı Kabul',
    m3s: 'Teknik şartlar nedeniyle o aşamada sonlandı',
    m4k: 'Açık Kaynak',
    m4v: 'OMEN Space v2.8.2',
    m4s: 'HP OMEN / Victus Linux kontrol uygulaması',
    secPreviewTitle: 'Seçili Projeler ve Araçlar',
    secPreviewSub: 'Ana sayfa yalnızca sade bir dizin olarak düzenlendi; fotoğraf ve şemalar Projeler sayfasında, etkileşimli 3D sahneler ise Mockup Atölyesi içinde yer alıyor.',
    secAllProjects: 'Tüm projeleri incele',
    openDetails: 'Proje Detayı',
    open3dShort: '3D Atölye',
    secFocusTitle: 'Neler Üzerinde Çalışıyorum?',
    f1t: 'Güç Dağıtım & PCB Tasarımı',
    f1p: '6S LiPo beslemeli İDA için sigortalı, LM5069 hot-swap korumalı, akım ölçümlü ve Jetson / Pixhawk izole çıkışlı 85×65 mm güç dağıtım kartları tasarlayıp lehimliyorum.',
    f2t: 'Çoklu Robot & İDA Entegrasyonu',
    f2p: "Bitirme projemizde 3 mini robotun QR panellere 10 cm kala haberleşip aynı anda iki kez 90° sağa dönmesini; Automarine'de ise IP67 su geçirmez kutu içi kablo ve ESC tesisatını kurguladım.",
    f3t: 'Linux & Masaüstü Araçları',
    f3p: 'HP dizüstü bilgisayarlarda fan devri ve klavye RGB aydınlatmasını yönetmek için yazdığım OMEN Space ve C DKMS sürücüleri omenspace organizasyonu altında gelişmeye devam ediyor.',
    workflowNote: '<b>Çalışma Notu:</b> Yazılım geliştirme sürecini hızlandırmak için yapay zekâ araçlarından yararlanıyor; donanım tasarımını, PCB/tesisat işlerini ve gerçek donanım testlerini bizzat yürütüyorum.',
    footerLoc: 'Denizli / Burdur · Elektrik-Elektronik Mühendisliği Öğrencisi',
    footerDesc: 'Donanım, robotik veya Linux projeleri üzerine iletişim kurmak için e-posta ya da GitHub üzerinden ulaşabilirsiniz.',
    // Projects Page
    projKicker: 'Proje Dökümü & Teknik Notlar',
    projTitle: 'Mühendislik projeleri ve açık kaynak araçlar.',
    projSub: 'Fiziksel donanımı veya stüdyo çıktısı bulunan projeler fotoğrafları ve bağlantı şemalarıyla; diğer denemeler ve Linux sürücüleri ise sade liste hâlinde yer alır.',
    fAll: 'Tümü',
    fHw: 'Robotik & Donanım',
    fSw: 'Linux & Yazılım',
    archiveTitle: 'Diğer Denemeler & Linux Sürücüleri',
    archiveSub: "3D mockup'a gerek duymadan düz başlık ve teknik notlarla listelenen çalışmalar.",
    tabUsv: 'Stüdyo İDA',
    tabPcb: '6S PDB Kartı',
    tabSchematic: 'Bağlantı Şeması',
    tabStudio: 'Stüdyo Görünümü',
    tabReal: 'Gerçek Laboratuvar',
    tabLaptop: 'HP OMEN 16',
    tabUi: 'Arayüz Yakın Çekim',
    zoomHint: 'Büyütmek için tıklayın',
    openAtelier: '3D Mockup Atölyesinde Aç',
    inspectPcbBtn: "6S PDB'yi İçinden Çıkar",
    openSite: 'Web Sitesi',
    openRepo: 'GitHub Deposu',
    viewRepo: 'GitHub',
    viewPhoto: 'Fotoğraf',
    // Atelier Page
    atKicker: 'Ayrı Stüdyo Sayfası · Three.js 3D',
    atTitle: 'Etkileşimli 3D Mockup Atölyesi',
    atSub: "RAAS 3 robot senaryosunu, Automarine 6S güç kartının gövdeden çıkışını ve OMEN Space'i doğrudan 3D sahnede inceleyebilirsiniz.",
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
    raasMsg1Neg: "QR'a uzaklık 10 cm ölçüldü — durdum.",
    raasMsg2Neg: '10 cm doğrulandı · Aynı anda sağa 90° dönelim.',
    raasMsg3Neg: 'Anlaşıldı · Ardından tekrar sağa 90° (3/3 hazır).'
  },
  en: {
    skip: 'Skip to content',
    brandTag: 'MAKÜ · EEE Student',
    navHome: 'Home',
    navProjects: 'Projects',
    navAtelier: 'Mockup Atelier',
    kickerHome: 'Burdur MAKÜ · Electrical & Electronics Engineering',
    heroTitle: '<span class="line-mask"><span class="line-inner">Embedded hardware,</span></span><span class="line-mask"><span class="line-inner">robotics, and <span class="accent-word">Linux</span></span></span><span class="line-mask"><span class="line-inner">system tools.</span></span>',
    bio1: 'Electrical & Electronics Engineering undergraduate at Burdur Mehmet Akif Ersoy University. I design power distribution PCBs, multi-mobile robot testbeds, and Linux kernel tools.',
    bio2: 'Our graduation project—<b>ArUco Vision-Assisted Multi-Mobile Robot Coverage and Task Allocation Test Platform Prototype</b>—received a <b>50,000 TL</b> grant. I lead vehicle electronics for our inter-departmental <b>TEKNOFEST Automarine USV</b> entry and maintain <b>OMEN Space v2.8.2</b> under <b>omenspace</b>.',
    ctaProjects: 'See Projects',
    ctaAtelier: 'Open 3D Atelier',
    ledgerTitle: 'Summary Dossier',
    ledgerCode: '2026 · TR',
    lUnivK: 'University',
    lUnivV: 'MAKÜ · Electrical & Electronics Eng.',
    lRaasK: 'RAAS (50,000 TL)',
    lRaasV: 'TÜBİTAK 2209-A · 3 Mobile Robots',
    lIdaK: 'Automarine USV',
    lIdaV: 'TEKNOFEST · Inter-Departmental',
    lDroneK: 'ESP32 Drone',
    lDroneV: 'TÜBİTAK Conditional (Concluded)',
    lLinuxK: 'OMEN Space',
    lLinuxV: 'v2.8.2 · omenspace',
    m1k: 'Senior Project',
    m1v: '50,000 TL Grant',
    m1s: '3 mobile rovers with ArUco visual positioning',
    m2k: 'TEKNOFEST USV',
    m2v: 'Automarine 6S',
    m2s: 'Inter-departmental team · 85×65 mm 6S PDB',
    m3k: 'ESP32 Drone',
    m3v: 'Conditional Acceptance',
    m3s: 'Concluded at that milestone due to technical constraints',
    m4k: 'Open Source',
    m4v: 'OMEN Space v2.8.2',
    m4s: 'Linux hardware tool for HP OMEN / Victus',
    secPreviewTitle: 'Selected Projects & Tools',
    secPreviewSub: 'The homepage stays strictly text-only. Hardware photos and schematics live on the Projects page, while interactive 3D scenes stay inside the Mockup Atelier.',
    secAllProjects: 'View all projects',
    openDetails: 'Details',
    open3dShort: '3D Atelier',
    secFocusTitle: 'Focus Areas',
    f1t: 'Power Distribution & PCBs',
    f1p: 'Designing and assembling 85×65 mm 6S PDBs with main MIDI fuses, LM5069 hot-swap protection, current sensing, and isolated thruster/flight-controller rails.',
    f2t: 'Multi-Robot & USV Integration',
    f2p: 'Coordinating 3 rovers to drive straight side-by-side to 10 cm before QR markers, reach consensus, and turn right twice together; wiring Automarine inside an IP67 box.',
    f3t: 'Linux & Desktop Tools',
    f3p: 'Developing OMEN Space and C DKMS kernel drivers for HP laptop fan curves, platform profiles, and RGB lighting under the omenspace organization.',
    workflowNote: '<b>Workflow Note:</b> I use AI tools to accelerate software implementation, while handling schematic capture, PCB layout, wiring, and physical hardware testing hands-on.',
    footerLoc: 'Denizli / Burdur, Turkey · EEE Undergraduate',
    footerDesc: 'Reach out via email or GitHub regarding hardware, robotics, or Linux projects.',
    projKicker: 'Project Archive & Hardware Notes',
    projTitle: 'Engineering projects and open-source utilities.',
    projSub: 'Projects with physical hardware or studio renders include photos and schematics; standalone drivers and prototypes are listed plainly without filler 3D.',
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
    atSub: 'Test the 3-rover RAAS QR choreography, extract the 85×65 mm 6S PDB from Automarine USV, or control OMEN Space on the 3D laptop.',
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
    kickerHome: 'Burdur MAKÜ · Elektrotechnik',
    heroTitle: '<span class="line-mask"><span class="line-inner">Embedded Hardware,</span></span><span class="line-mask"><span class="line-inner">Robotik und <span class="accent-word">Linux</span>-</span></span><span class="line-mask"><span class="line-inner">Systemwerkzeuge.</span></span>',
    bio1: 'Elektrotechnik-Student an der Universität Burdur Mehmet Akif Ersoy mit Fokus auf Stromverteilerplatinen, Multi-Roboter-Systeme und Linux-Kernelwerkzeuge.',
    bio2: 'Für unsere Abschlussarbeit <b>RAAS (ArUco-Multi-Roboter-Testplattform)</b> erhielten wir <b>50.000 TL</b> Förderung. Im fakultätsübergreifenden <b>TEKNOFEST-Automarine-USV-Team</b> verantworte ich die Fahrzeugelektronik und entwickle unter <b>omenspace</b> <b>OMEN Space v2.8.2</b>.',
    ctaProjects: 'Projekte ansehen',
    ctaAtelier: '3D-Labor öffnen',
    ledgerTitle: 'Kurzprofil',
    ledgerCode: '2026 · TR',
    lUnivK: 'Universität',
    lUnivV: 'MAKÜ · Elektrotechnik',
    lRaasK: 'RAAS (50.000 TL)',
    lRaasV: 'TÜBİTAK 2209-A · 3 Rover',
    lIdaK: 'Automarine USV',
    lIdaV: 'TEKNOFEST · Fakultätsübergreifend',
    lDroneK: 'ESP32-Drohne',
    lDroneV: 'TÜBİTAK Bedingt (Beendet)',
    lLinuxK: 'OMEN Space',
    lLinuxV: 'v2.8.2 · omenspace',
    m1k: 'Abschlussprojekt',
    m1v: '50.000 TL Förderung',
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
    secFocusTitle: 'Arbeitsbereiche',
    f1t: 'Stromverteilung & Platinen',
    f1p: 'Entwurf von 85×65 mm 6S-PDB-Platinen mit Sicherung, LM5069 Hot-Swap-Schutz, Strommessung und isolierten Ausgängen für Antriebe und Flugcontroller.',
    f2t: 'Multi-Roboter & USV-Aufbau',
    f2p: 'Synchrones Fahren von 3 kleinen Rovern bis 10 cm vor QR-Tafeln inkl. Abstimmung und zweimaligem Rechtsabbiegen sowie IP67-Elektronik für Automarine.',
    f3t: 'Linux & Systemwerkzeuge',
    f3p: 'Lüfter-, Profil- und RGB-Werkzeuge für HP-Notebooks unter Linux gemeinsam in der Organisation omenspace.',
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
    atSub: 'Testen Sie das 3-Rover-QR-Manöver, fahren Sie die 85×65 mm 6S-PDB-Platine aus Automarine heraus oder steuern Sie OMEN Space.',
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
