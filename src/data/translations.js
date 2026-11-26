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
      tagline: 'BERAWAL DARI RASA INGIN TAHU. TERWUJUD LEWAT EKSPERIMEN.',
      subTagline: 'Ruang personal untuk teknologi, gagasan, dan eksplorasi tanpa henti.',
      locationTag: 'INDONESIA · WIB (UTC+7)',
      copyright: '© 2026 WAGONEPC. HAK CIPTA DILINDUNGI.',
    },
    chapters: [
      { id: 'hero-section', number: '01', label: '01 — BERANDA', shortLabel: 'BERANDA' },
      { id: 'philosophy', number: '02', label: '02 — TENTANG SAYA', shortLabel: 'TENTANG' },
      { id: 'projects', number: '03', label: '03 — KARYA PILIHAN', shortLabel: 'KARYA' },
      { id: 'tech', number: '04', label: '04 — TECH STACK', shortLabel: 'STACK' },
      { id: 'contact', number: '05', label: '05 — KONTAK', shortLabel: 'KONTAK' },
    ],
    navLinks: [
      { label: 'Beranda', href: '#hero-section', chapterId: 'hero-section' },
      { label: 'Tentang', href: '#philosophy', chapterId: 'philosophy' },
      { label: 'Proyek', href: '#projects', chapterId: 'projects' },
      { label: 'Tech Stack', href: '#tech', chapterId: 'tech' },
      { label: 'Kontak', href: '#contact', chapterId: 'contact' },
    ],
    pillars: [
      {
        code: '01 // WEB DEVELOPMENT',
        icon: 'data_object',
        title: 'WEB DEVELOPMENT',
        description:
          'Merancang dan membangun sistem web dengan fokus pada kenyamanan pengguna, fungsionalitas, dan struktur kode yang rapi serta mudah dikembangkan.',
        footerLabel: 'ANTARMUKA MODERN & ARSITEKTUR',
      },
      {
        code: '02 // SISTEM & INFRASTRUKTUR',
        icon: 'dns',
        title: 'SISTEM & INFRASTRUKTUR',
        description:
          'Mendalami ekosistem Linux, administrasi server, kontainerisasi, jaringan, serta infrastruktur yang menopang operasional aplikasi modern.',
        footerLabel: 'LINUX & EKOSISTEM KONTAINER',
      },
      {
        code: '03 // OPEN SOURCE & RISET',
        icon: 'hub',
        title: 'OPEN SOURCE & RISET',
        description:
          'Belajar dari komunitas open-source, menguji berbagai tools baru, dan bereksperimen melalui proyek mandiri maupun riset teknis.',
        footerLabel: 'KOMUNITAS & BERBAGI PENGETAHUAN',
      },
    ],
    projectFilters: [
      { key: 'all', label: 'SEMUA' },
      { key: 'web', label: 'WEB DEV' },
      { key: 'ml', label: 'MACHINE LEARNING' },
      { key: 'cyber', label: 'CYBER SECURITY' },
      { key: 'research', label: 'RISET' },
    ],
    projects: [
      {
        ...PROJECTS[0],
        badge: 'WEB DEVELOPMENT',
        categoryLine: 'WEB DEVELOPMENT / SISTEM INFORMASI',
        title: 'Sistem Penerimaan Siswa Baru (SPMB)',
        description:
          'Platform pendaftaran berbasis web yang dirancang untuk menyederhanakan alur penerimaan siswa baru—mulai dari registrasi dan verifikasi berkas hingga pembayaran serta manajemen data pendaftar.',
        ctaLabel: 'LIHAT PROYEK',
      },
      {
        ...PROJECTS[1],
        badge: 'MACHINE LEARNING',
        categoryLine: 'MACHINE LEARNING / CYBER SECURITY',
        title: 'Deteksi URL Berbahaya dengan Random Forest',
        description:
          'Proyek machine learning untuk mengklasifikasikan dan membedakan tautan berbahaya (phishing/malware) dengan tautan aman melalui ekstraksi fitur URL dan algoritma Random Forest.',
        ctaLabel: 'LIHAT SOURCE CODE',
      },
      {
        ...PROJECTS[2],
        badge: 'RISET AKADEMIK',
        categoryLine: 'RISET AKADEMIK / MACHINE LEARNING',
        title: 'Analisis Sentimen Pasar di Platform X',
        description:
          'Riset akademik yang membandingkan performa Support Vector Machine (SVM) dan Logistic Regression dalam menganalisis sentimen publik di X terkait wacana reklasifikasi status pasar Indonesia oleh MSCI.',
        ctaLabel: 'LIHAT RISET',
      },
      {
        ...PROJECTS[3],
        badge: 'EKSPERIMEN KREATIF',
        categoryLine: 'WEB DEVELOPMENT / EKSPERIMEN KREATIF',
        title: 'Portofolio Personal Interaktif',
        description:
          'Ruang digital personal yang memadukan desain minimalis, animasi interaktif, dan visual 3D real-time untuk merangkum rekam jejak proyek serta eksplorasi teknologi saya.',
        ctaLabel: 'JELAJAHI KARYA',
      },
    ],
    techGroups: [
      {
        ...TECH_GROUPS[0],
        title: 'BAHASA PEMROGRAMAN',
        description: 'Bahasa dan fondasi utama di balik pengembangan sistem saya.',
        items: [
          { name: 'PHP', role: 'LOGIKA BACKEND' },
          { name: 'JavaScript', role: 'INTERAKTIVITAS WEB' },
          { name: 'Python', role: 'OTOMASI & ML' },
          { name: 'TypeScript', role: 'TYPE-SAFE CODE' },
        ],
      },
      {
        ...TECH_GROUPS[1],
        title: 'WEB & ANTARMUKA',
        description: 'Teknologi untuk membangun tampilan web yang responsif dan interaktif.',
        items: [
          { name: 'HTML5', role: 'STRUKTUR SEMANTIK' },
          { name: 'Tailwind CSS', role: 'STYLING MODERN' },
          { name: 'React', role: 'ARSITEKTUR KOMPONEN' },
          { name: 'Three.js', role: 'VISUAL 3D WEB' },
        ],
      },
      {
        ...TECH_GROUPS[2],
        title: 'DATA & MACHINE LEARNING',
        description: 'Perangkat untuk pengolahan data, eksperimen, dan pemodelan prediktif.',
        items: [
          { name: 'Scikit-learn', role: 'KLASIFIKASI & SVM' },
          { name: 'Pandas', role: 'MANIPULASI DATA' },
          { name: 'Jupyter', role: 'LINGKUNGAN RISET' },
          { name: 'NLP', role: 'ANALISIS TEKS' },
        ],
      },
      {
        ...TECH_GROUPS[3],
        title: 'SISTEM & INFRASTRUKTUR',
        description: 'Perangkat untuk mengelola server, lingkungan kerja, dan deployment.',
        items: [
          { name: 'Linux', role: 'SERVER & CLI' },
          { name: 'Docker', role: 'KONTAINERISASI' },
          { name: 'Nginx', role: 'WEB SERVER & PROXY' },
          { name: 'Git', role: 'VERSION CONTROL' },
        ],
      },
      {
        ...TECH_GROUPS[4],
        title: 'ALUR KERJA & TOOLS',
        description: 'Alat bantu harian untuk menulis, menguji, dan mengelola kode.',
        items: [
          { name: 'VS Code', role: 'CODE EDITOR' },
          { name: 'GitHub', role: 'REPOSITORI & KOLABORASI' },
          { name: 'Terminal', role: 'SHELL & OTOMASI' },
          { name: 'Postman', role: 'PENGUJIAN API' },
        ],
      },
    ],
    continuousLearning: {
      ...CONTINUOUS_LEARNING,
      title: 'EKSPLORASI BERKELANJUTAN',
      description:
        'Terus mempelajari teknologi baru, menyempurnakan alur kerja, dan memperluas wawasan teknis.',
      items: [
        'Riset & pengembangan proyek mandiri',
        'Penerapan model machine learning',
        'Arsitektur web modern & skalabel',
        'Infrastruktur server & keamanan sistem',
      ],
      footerTags: ['EKSPERIMEN TANPA HENTI', 'TERUS BERTUMBUH'],
    },
    ui: {
      letsTalk: 'Hubungi Saya',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      mobileNavLabel: 'Navigasi mobile',
      readingProgress: 'Progres baca',
      languageLabel: 'Pilih bahasa',
      heroKicker: 'TECH ENTHUSIAST / INDONESIA',
      heroTitleLine1: 'MELAMPAUI',
      heroTitleLine2: 'ANTARMUKA.',
      heroBio:
        'Saya Sayyid Abdullah Azzam, dikenal juga sebagai WAGONEPC. Saya menjelajahi dunia teknologi, membangun sistem digital, dan mengubah rasa ingin tahu menjadi solusi nyata lewat eksperimen berkelanjutan.',
      heroCta: 'LIHAT KARYA SAYA',
      heroStatus: 'MEMBANGUN · BELAJAR · BEREKSPERIMEN',
      aboutKicker: '02 — TENTANG SAYA',
      aboutTitle: 'BERAWAL DARI RASA INGIN TAHU. TERWUJUD LEWAT EKSPERIMEN.',
      aboutDesc:
        'Saya percaya cara terbaik memahami teknologi adalah melihat langsung bagaimana sistem bekerja di balik layar. Mulai dari menulis kode hingga mengelola infrastruktur server, saya menikmati proses belajar dan membangun solusi untuk masalah nyata.',
      projectsKicker: '03 — KARYA PILIHAN',
      projectsTitle: 'PROYEK & EKSPLORASI SAYA',
      projectsDesc:
        'Kumpulan proyek personal, implementasi sistem, dan eksperimen teknis. Setiap karya merepresentasikan langkah belajar saya dalam memecahkan masalah.',
      projectsFilterAria: 'Filter proyek berdasarkan kategori',
      techKicker: '04 — TECH STACK',
      techTitle: 'TEKNOLOGI & TOOLS YANG SAYA GUNAKAN',
      techDesc:
        'Kumpulan bahasa pemrograman, framework, dan perangkat yang saya gunakan untuk membangun serta menguji gagasan di bidang software development dan infrastruktur.',
      contactKicker: '05 — KONTAK',
      contactTitleLine1: 'PUNYA IDE MENARIK?',
      contactTitleLine2: 'MARI DISKUSIKAN BERSAMA.',
      contactDesc:
        'Punya gagasan proyek, peluang kolaborasi, atau sekadar ingin berdiskusi seputar teknologi? Saya selalu terbuka untuk bertukar pikiran dan membangun sesuatu yang bermanfaat.',
      contactBtn: 'HUBUNGI SAYA',
      contactCopied: 'EMAIL TERSALIN',
      contactTooltip: 'Klik untuk menyalin alamat email',
      contactLiveCopied: (email) => `Alamat email ${email} berhasil disalin`,
      footerHeading: 'Dibangun dengan rasa ingin tahu',
      footerExplore: 'Navigasi',
      footerConnect: 'Terhubung',
    },
  },
};