export const CONTACT_EMAIL = 'hello@technologist.dev';

export const BRAND = {
  name: 'WAGONEPC',
  fullTitle: 'WAGONEPC — SAYYID ABDULLAH AZZAM',
  logoSrc: '/logo-white.png',
  logoAlt: 'WAGONEPC Logo',
  tagline: 'BUILT WITH CURIOSITY. SHAPED BY EXPERIMENTS.',
  subTagline: 'A personal space for technology, ideas, and continuous exploration.',
  locationTag: 'BASED IN INDONESIA · UTC+7',
  copyright: '© 2026 WAGONEPC. ALL RIGHTS RESERVED.',
};

export const CHAPTERS = [
  { id: 'hero-section', number: '01', label: '01 — HOME', shortLabel: 'HOME' },
  { id: 'philosophy', number: '02', label: '02 — ABOUT ME', shortLabel: 'ABOUT' },
  { id: 'projects', number: '03', label: '03 — SELECTED WORKS', shortLabel: 'WORKS' },
  { id: 'tech', number: '04', label: '04 — TECHNOLOGY STACK', shortLabel: 'TECH' },
  { id: 'contact', number: '05', label: '05 — GET IN TOUCH', shortLabel: 'CONTACT' },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#hero-section', chapterId: 'hero-section' },
  { label: 'About', href: '#philosophy', chapterId: 'philosophy' },
  { label: 'Projects', href: '#projects', chapterId: 'projects' },
  { label: 'Tech', href: '#tech', chapterId: 'tech' },
  { label: 'Contact', href: '#contact', chapterId: 'contact' },
];

export const SOCIAL_LINKS = [
  {
    label: 'GitHub Repository',
    shortLabel: 'GITHUB',
    href: 'https://github.com',
    icon: 'terminal',
    isExternal: true,
  },
  {
    label: 'LinkedIn Profile',
    shortLabel: 'LINKEDIN',
    href: 'https://linkedin.com',
    icon: 'share',
    isExternal: true,
  },
  {
    label: 'Visual Journal',
    shortLabel: 'INSTAGRAM',
    href: 'https://instagram.com',
    icon: 'center_focus_strong',
    isExternal: true,
  },
  {
    label: 'Electronic Mail Dispatch',
    shortLabel: 'EMAIL',
    href: `mailto:${CONTACT_EMAIL}`,
    icon: 'mail',
    isExternal: false,
  },
];
