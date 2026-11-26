import { BRAND, CHAPTERS, NAV_LINKS } from './navigation.js';
import { PILLARS } from './pillars.js';
import { PROJECT_FILTERS, PROJECTS } from './projects.js';
import { CONTINUOUS_LEARNING, TECH_GROUPS } from './techStack.js';

export const TRANSLATIONS = {
  en: {
    brand: BRAND,
    chapters: CHAPTERS,
    navLinks: NAV_LINKS,
    pillars: PILLARS,
    projectFilters: PROJECT_FILTERS,
    projects: PROJECTS,
    techGroups: TECH_GROUPS,
    continuousLearning: CONTINUOUS_LEARNING,
    ui: {
      letsTalk: "Let's Talk",
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      mobileNavLabel: 'Mobile navigation',
      readingProgress: 'Reading progress',
      languageLabel: 'Select language',
      heroKicker: 'TECHNOLOGY ENTHUSIAST / INDONESIA',
      heroTitleLine1: 'BEYOND',
      heroTitleLine2: 'THE INTERFACE.',
      heroBio:
        "I'm Sayyid Abdullah Azzam, known as WAGONEPC. I explore technology, build digital systems, and turn curiosity into practical solutions through continuous experimentation.",
      heroCta: 'EXPLORE MY WORK',
      heroStatus: 'BUILDING · LEARNING · EXPERIMENTING',
      aboutKicker: '02 — ABOUT ME',
      aboutTitle: 'DRIVEN BY CURIOSITY. BUILT THROUGH EXPERIMENTS.',
      aboutDesc:
        'I believe the best way to understand technology is to explore how things work beneath the surface. From writing code to understanding infrastructure, I enjoy learning, experimenting, and building things that solve real problems.',
      projectsKicker: '03 — SELECTED WORKS',
      projectsTitle: "THINGS I'VE BUILT & EXPLORED",
      projectsDesc:
        'A collection of personal projects, practical implementations, and technical experiments. Each project represents a different step in my journey of learning and building.',
      projectsFilterAria: 'Filter projects by category',
      techKicker: '04 — TECHNOLOGY STACK',
      techTitle: 'TOOLS I WORK WITH',
      techDesc:
        'A growing collection of technologies and tools I use to build, experiment, and explore ideas across software development and infrastructure.',
      contactKicker: '05 — GET IN TOUCH',
      contactTitleLine1: 'HAVE SOMETHING IN MIND?',
      contactTitleLine2: "LET'S MAKE IT HAPPEN.",
      contactDesc:
        "Have an interesting idea, a project to discuss, or simply want to exchange knowledge? I'm always open to meaningful conversations and opportunities to collaborate.",
      contactBtn: "LET'S TALK",
      contactCopied: 'COPIED TO CLIPBOARD',
      contactTooltip: 'Click to copy email address',
      contactLiveCopied: (email) => `Email address ${email} copied to clipboard`,
      footerHeading: 'Built with curiosity',
      footerExplore: 'Explore',
      footerConnect: 'Connect',
    },
  },
  id: {
    brand: {
      ...BRAND,
      tagline: 'DIBANGUN DENGAN RASA INGIN TAHU. DIBENTUK LEWAT EKSPERIMEN.',
      subTagline: 'Ruang personal untuk teknologi, gagasan, dan eksplorasi berkelanjutan.',
      locationTag: 'BERBASIS DI INDONESIA · UTC+7',
      copyright: '© 2026 WAGONEPC. HAK CIPTA DILINDUNGI.',
    },
    chapters: [
      { id: 'hero-section', number: '01', label: '01 — BERANDA', shortLabel: 'BERANDA' },
      { id: 'philosophy', number: '02', label: '02 — TENTANG SAYA', shortLabel: 'TENTANG' },
      { id: 'projects', number: '03', label: '03 — KARYA PILIHAN', shortLabel: 'KARYA' },
      { id: 'tech', number: '04', label: '04 — TUMPUKAN TEKNOLOGI', shortLabel: 'TEKNOLOGI' },
      { id: 'contact', number: '05', label: '05 — HUBUNGI SAYA', shortLabel: 'KONTAK' },
    ],
    navLinks: [
      { label: 'Beranda', href: '#hero-section', chapterId: 'hero-section' },
      { label: 'Tentang', href: '#philosophy', chapterId: 'philosophy' },
      { label: 'Proyek', href: '#projects', chapterId: 'projects' },
      { label: 'Teknologi', href: '#tech', chapterId: 'tech' },
      { label: 'Kontak', href: '#contact', chapterId: 'contact' },
    ],
    pillars: [
      {
        code: '01 // PENGEMBANGAN WEB',
        icon: 'data_object',
        title: 'PENGEMBANGAN WEB',
        description:
          'Merancang dan membangun pengalaman digital dengan perhatian penuh pada kegunaan, fungsionalitas, dan kode yang mudah dirawat.',
        footerLabel: 'ANTARMUKA MODERN & ARSITEKTUR',
      },
      {
        code: '02 // SISTEM & INFRASTRUKTUR',
        icon: 'dns',
        title: 'SISTEM & INFRASTRUKTUR',
        description:
          'Menjelajahi lingkungan Linux, administrasi server, kontainerisasi, jaringan, dan sistem yang menopang aplikasi modern.',
        footerLabel: 'LINUX & EKOSISTEM KONTAINER',
      },
      {
        code: '03 // OPEN SOURCE & RISET',
        icon: 'hub',
        title: 'OPEN SOURCE & RISET',
        description:
          'Belajar dari komunitas open-source, menjajal alat baru, dan bereksperimen melalui proyek independen serta riset teknis.',
        footerLabel: 'KOMUNITAS & PERTUKARAN PENGETAHUAN',
      },
    ],
    projectFilters: [
      { key: 'all', label: 'SEMUA' },
      { key: 'web', label: 'PENGEMBANGAN WEB' },
      { key: 'ml', label: 'PEMBELAJARAN MESIN' },
      { key: 'cyber', label: 'KEAMANAN SIBER' },
      { key: 'research', label: 'RISET' },
    ],
    projects: [
      {
        ...PROJECTS[0],
        badge: 'PENGEMBANGAN WEB',
        categoryLine: 'PENGEMBANGAN WEB / SISTEM INFORMASI',
        title: 'Sistem Manajemen Penerimaan Siswa Baru',
        description:
          'Platform pendaftaran berbasis web yang dirancang untuk menyederhanakan alur penerimaan siswa baru, mulai dari registrasi dan verifikasi hingga pembayaran dan manajemen pendaftar.',
        ctaLabel: 'LIHAT PROYEK',
      },
      {
        ...PROJECTS[1],
        badge: 'PEMBELAJARAN MESIN',
        categoryLine: 'PEMBELAJARAN MESIN / KEAMANAN SIBER',
        title: 'Deteksi URL Berbahaya dengan Random Forest',
        description:
          'Proyek pembelajaran mesin yang mengeksplorasi klasifikasi URL untuk membedakan tautan berbahaya dan sah menggunakan analisis fitur serta algoritma Random Forest.',
        ctaLabel: 'LIHAT KODE SUMBER',
      },
      {
        ...PROJECTS[2],
        badge: 'RISET AKADEMIK',
        categoryLine: 'RISET AKADEMIK / PEMBELAJARAN MESIN',
        title: 'Analisis Sentimen Pasar di Platform X',
        description:
          'Proyek riset akademik yang membandingkan Support Vector Machine dan Logistic Regression untuk menganalisis sentimen publik di X terkait usulan reklasifikasi status pasar Indonesia oleh MSCI.',
        ctaLabel: 'LIHAT RISET',
      },
      {
        ...PROJECTS[3],
        badge: 'EKSPERIMEN KREATIF',
        categoryLine: 'PENGEMBANGAN WEB / EKSPERIMEN KREATIF',
        title: 'Portofolio Personal Interaktif',
        description:
          'Ruang digital personal yang memadukan desain minimalis, gerak interaktif, dan visual 3D real-time untuk menampilkan minat, proyek, serta eksplorasi teknologi saya.',
        ctaLabel: 'JELAJAHI PENGALAMAN',
      },
    ],
    techGroups: [
      {
        ...TECH_GROUPS[0],
        title: 'PEMROGRAMAN',
        description: 'Bahasa dan fondasi di balik proyek-proyek saya.',
        items: [
          { name: 'PHP', role: 'ARSITEKTUR INTI' },
          { name: 'JavaScript', role: 'LOGIKA DINAMIS' },
          { name: 'Python', role: 'OTOMASI & ML' },
          { name: 'TypeScript', role: 'KEAMANAN TIPE' },
        ],
      },
      {
        ...TECH_GROUPS[1],
        title: 'WEB & ANTARMUKA',
        description: 'Alat untuk membangun pengalaman digital yang responsif dan interaktif.',
        items: [
          { name: 'HTML5', role: 'MARKUP SEMANTIK' },
          { name: 'Tailwind CSS', role: 'DESAIN UTILITAS' },
          { name: 'React', role: 'ARSITEKTUR KOMPONEN' },
          { name: 'Three.js', role: 'KANVAS WEB 3D' },
        ],
      },
      {
        ...TECH_GROUPS[2],
        title: 'DATA & PEMBELAJARAN MESIN',
        description: 'Teknologi untuk pemrosesan data, eksperimen, dan pemodelan prediktif.',
        items: [
          { name: 'Scikit-learn', role: 'KLASIFIKASI & SVM' },
          { name: 'Pandas', role: 'PENGOLAHAN DATA' },
          { name: 'Jupyter', role: 'EKSPERIMEN' },
          { name: 'NLP', role: 'ANALISIS SENTIMEN' },
        ],
      },
      {
        ...TECH_GROUPS[3],
        title: 'SISTEM & INFRASTRUKTUR',
        description: 'Alat untuk mengelola lingkungan, server, dan alur deployment.',
        items: [
          { name: 'Linux', role: 'LINGKUNGAN & CLI' },
          { name: 'Docker', role: 'MESIN KONTAINER' },
          { name: 'Nginx', role: 'SERVER WEB & PROXY' },
          { name: 'Git', role: 'KONTROL VERSI' },
        ],
      },
      {
        ...TECH_GROUPS[4],
        title: 'ALUR KERJA PENGEMBANGAN',
        description: 'Alat yang saya gunakan untuk menulis, mengelola, debug, dan merapikan kode.',
        items: [
          { name: 'VS Code', role: 'IDE UTAMA' },
          { name: 'GitHub', role: 'KOLABORASI' },
          { name: 'Terminal', role: 'UTILITAS SHELL' },
          { name: 'Postman', role: 'DEBUGGING API' },
        ],
      },
    ],
    continuousLearning: {
      ...CONTINUOUS_LEARNING,
      title: 'BELAJAR BERKELANJUTAN',
      description:
        'Terus mengeksplorasi teknologi baru, menyempurnakan alur kerja yang ada, dan memperluas pengetahuan teknis.',
      items: [
        'Riset proyek independen',
        'Model pembelajaran mesin terapan',
        'Arsitektur web modern',
        'Audit infrastruktur & keamanan',
      ],
      footerTags: ['EKSPERIMEN BERKELANJUTAN', 'MEMPERLUAS WAWASAN'],
    },
    ui: {
      letsTalk: 'Mari Bicara',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      mobileNavLabel: 'Navigasi seluler',
      readingProgress: 'Progres baca',
      languageLabel: 'Pilih bahasa',
      heroKicker: 'PENGGIAT TEKNOLOGI / INDONESIA',
      heroTitleLine1: 'MELAMPAUI',
      heroTitleLine2: 'ANTARMUKA.',
      heroBio:
        'Saya Sayyid Abdullah Azzam, dikenal sebagai WAGONEPC. Saya menjelajahi teknologi, membangun sistem digital, dan mengubah rasa ingin tahu menjadi solusi nyata lewat eksperimen berkelanjutan.',
      heroCta: 'JELAJAHI KARYA SAYA',
      heroStatus: 'MEMBANGUN · BELAJAR · BEREKSPERIMEN',
      aboutKicker: '02 — TENTANG SAYA',
      aboutTitle: 'DIGERAKKAN RASA INGIN TAHU. DIBANGUN LEWAT EKSPERIMEN.',
      aboutDesc:
        'Saya percaya cara terbaik memahami teknologi adalah menggali bagaimana segala sesuatu bekerja di balik layar. Dari menulis kode hingga memahami infrastruktur, saya menikmati belajar, bereksperimen, dan membangun hal-hal yang menyelesaikan masalah nyata.',
      projectsKicker: '03 — KARYA PILIHAN',
      projectsTitle: 'HAL YANG TELAH SAYA BANGUN & JELAJAHI',
      projectsDesc:
        'Kumpulan proyek pribadi, implementasi praktis, dan eksperimen teknis. Setiap proyek merepresentasikan langkah berbeda dalam perjalanan belajar dan membangun.',
      projectsFilterAria: 'Filter proyek berdasarkan kategori',
      techKicker: '04 — TUMPUKAN TEKNOLOGI',
      techTitle: 'ALAT YANG SAYA GUNAKAN',
      techDesc:
        'Koleksi teknologi dan alat yang terus berkembang untuk membangun, bereksperimen, serta mengeksplorasi gagasan di pengembangan perangkat lunak dan infrastruktur.',
      contactKicker: '05 — MARI TERHUBUNG',
      contactTitleLine1: 'PUNYA IDE MENARIK?',
      contactTitleLine2: 'MARI WUJUDKAN BERSAMA.',
      contactDesc:
        'Punya gagasan menarik, proyek untuk didiskusikan, atau sekadar ingin bertukar ilmu? Saya selalu terbuka untuk percakapan bermakna dan peluang kolaborasi.',
      contactBtn: 'MARI BICARA',
      contactCopied: 'DISALIN KE CLIPBOARD',
      contactTooltip: 'Klik untuk menyalin alamat email',
      contactLiveCopied: (email) => `Alamat email ${email} berhasil disalin ke clipboard`,
      footerHeading: 'Dibangun dengan rasa ingin tahu',
      footerExplore: 'Jelajahi',
      footerConnect: 'Terhubung',
    },
  },
};
