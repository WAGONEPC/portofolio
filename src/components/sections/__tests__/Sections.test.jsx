import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { HeroSection } from '../HeroSection.jsx';
import { PhilosophySection } from '../PhilosophySection.jsx';
import { TechToolsMarquee } from '../TechToolsMarquee.jsx';
import { ProjectsSection } from '../ProjectsSection.jsx';
import { TechSection } from '../TechSection.jsx';
import { ContactSection } from '../ContactSection.jsx';
import App from '../../../App.jsx';
import { BRAND, CHAPTERS, CONTACT_EMAIL } from '../../../data/navigation.js';
import { PILLARS } from '../../../data/pillars.js';
import { DEV_TOOLS_MARQUEE_ITEMS, TECH_STACK_MARQUEE_ITEMS } from '../../../data/marquee.js';
import { PROJECT_FILTERS, PROJECTS } from '../../../data/projects.js';
import { CONTINUOUS_LEARNING, TECH_GROUPS } from '../../../data/techStack.js';

const motionMockState = vi.hoisted(() => ({
  reducedMotion: false,
}));

vi.mock('motion/react', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useReducedMotion: () =>
      motionMockState.reducedMotion || actual.useReducedMotion(),
  };
});

vi.mock('../../three/LiquidChromeCanvas', () => ({
  default: function MockLiquidChromeCanvas() {
    return <div data-testid="mock-liquid-chrome" aria-hidden="true" />;
  },
}));

function MotionWrapper({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

function renderWithMotion(ui) {
  return render(<MotionWrapper>{ui}</MotionWrapper>);
}

describe('Narrative Sections & App Integration', () => {
  afterEach(() => {
    motionMockState.reducedMotion = false;
    window.localStorage?.clear();
    document.documentElement.lang = 'en';
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('HeroSection', () => {
    it('renders H1 BEYOND THE INTERFACE. with responsive classes and [ 01 / 05 ] immediately before lazy Three.js resolves', async () => {
      renderWithMotion(<HeroSection />);

      const section = document.getElementById('hero-section');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('data-chapter', '01');

      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveTextContent(/BEYOND\s*THE INTERFACE\./i);
      expect(heading).toHaveClass('text-display-xl-mobile', 'md:text-display-xl');
      expect(heading.parentElement).toHaveAttribute('style');

      expect(screen.getByText('[ 01 / 05 ]')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /EXPLORE MY WORK/i })).toHaveAttribute(
        'href',
        '#philosophy',
      );

      // Lazy Three.js should not block initial text paint
      expect(screen.queryByTestId('mock-liquid-chrome')).not.toBeInTheDocument();
      expect(await screen.findByTestId('mock-liquid-chrome')).toBeInTheDocument();
    });

    it('omits scroll transform style on Hero content when prefers-reduced-motion is active', async () => {
      motionMockState.reducedMotion = true;

      renderWithMotion(<HeroSection />);

      const heading = screen.getByRole('heading', { level: 1 });
      const heroContent = heading.parentElement;
      expect(heroContent).not.toHaveAttribute('style');
      expect(heroContent.style.transform).toBe('');
      expect(heroContent.style.opacity).toBe('');
      expect(await screen.findByTestId('mock-liquid-chrome')).toBeInTheDocument();
    });
  });

  describe('PhilosophySection', () => {
    it('renders chapter 02 heading with responsive typography and all 3 pillars', () => {
      renderWithMotion(<PhilosophySection />);

      const section = document.getElementById('philosophy');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('data-chapter', '02');

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent('DRIVEN BY CURIOSITY. BUILT THROUGH EXPERIMENTS.');
      expect(heading).toHaveClass('text-headline-lg-mobile', 'md:text-headline-lg');

      for (const pillar of PILLARS) {
        expect(screen.getByText(pillar.code)).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 3, name: pillar.title })).toBeInTheDocument();
        expect(screen.getByText(pillar.footerLabel)).toBeInTheDocument();
      }
    });
  });

  describe('TechToolsMarquee', () => {
    it('renders gently tilted parallel dark & light marquee bands at z-30 with img icons for ViteJS, Python, npm, Antigravity, Gemini, and GitHub', () => {
      renderWithMotion(<TechToolsMarquee />);

      const marquee = document.getElementById('tech-marquee');
      expect(marquee).toBeInTheDocument();
      expect(marquee).toHaveClass('overflow-hidden', 'z-30');
      expect(marquee).not.toHaveAttribute('data-chapter');

      const parallelWrapper = screen.getByTestId('marquee-parallel-bands');
      expect(parallelWrapper).toHaveClass('-rotate-2', 'md:-rotate-[2.5deg]');

      const bands = marquee.querySelectorAll('.marquee-wrapper');
      expect(bands).toHaveLength(2);
      for (const band of bands) {
        expect(band.className).not.toMatch(/rotate-\[/);
      }

      for (const item of [...TECH_STACK_MARQUEE_ITEMS, ...DEV_TOOLS_MARQUEE_ITEMS]) {
        expect(within(marquee).getAllByText(item.name).length).toBeGreaterThanOrEqual(1);
      }

      const imageItems = [...TECH_STACK_MARQUEE_ITEMS, ...DEV_TOOLS_MARQUEE_ITEMS].filter(
        (item) => item.iconType === 'image',
      );
      expect(imageItems.map((i) => i.name)).toEqual([
        'ViteJS',
        'Python',
        'npm',
        'Antigravity',
        'Gemini',
        'GitHub',
      ]);
      const renderedImgs = marquee.querySelectorAll('img');
      expect(renderedImgs.length).toBe(imageItems.length * 4);
      const renderedSrcs = new Set(Array.from(renderedImgs, (img) => img.getAttribute('src')));
      for (const item of imageItems) {
        expect(renderedSrcs.has(item.src)).toBe(true);
      }

      expect(marquee.querySelector('.animate-marquee-right')).toBeInTheDocument();
      expect(marquee.querySelector('.animate-marquee-left')).toBeInTheDocument();
    });
  });

  describe('Cursor Spotlight Cards', () => {
    it('tracks mouse pointer coordinates via CSS variables on Philosophy, Projects, Tech, and Contact cards', () => {
      const { unmount } = renderWithMotion(
        <>
          <PhilosophySection />
          <ProjectsSection />
          <TechSection />
          <ContactSection />
        </>,
      );

      // 3 pillars + 4 projects + 6 tech cards + 1 contact CTA card = 14 spotlight cards
      expect(screen.getAllByTestId('card-spotlight-surface')).toHaveLength(14);
      expect(screen.getAllByTestId('card-spotlight-border')).toHaveLength(14);

      const contactHeading = screen.getByRole('heading', {
        level: 2,
        name: /HAVE SOMETHING IN MIND\?/i,
      });
      const contactCard = contactHeading.closest('.group');
      expect(contactCard).toBeInTheDocument();

      contactCard.getBoundingClientRect = vi.fn(() => ({
        left: 100,
        top: 200,
        width: 800,
        height: 300,
      }));

      fireEvent.pointerMove(contactCard, {
        clientX: 250,
        clientY: 280,
        pointerType: 'mouse',
      });
      expect(contactCard.style.getPropertyValue('--spot-x')).toBe('150px');
      expect(contactCard.style.getPropertyValue('--spot-y')).toBe('80px');

      // Touch pointer moves should not update desktop spotlight coordinates
      fireEvent.pointerMove(contactCard, {
        clientX: 300,
        clientY: 320,
        pointerType: 'touch',
      });
      expect(contactCard.style.getPropertyValue('--spot-x')).toBe('150px');
      unmount();
    });
  });

  describe('ProjectsSection', () => {
    it('renders all 4 projects initially with lazy async images and filters cleanly across categories', async () => {
      renderWithMotion(<ProjectsSection />);

      const section = document.getElementById('projects');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('data-chapter', '03');

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveClass('text-headline-lg-mobile', 'md:text-headline-lg');

      const filterContainer = document.getElementById('project-filters');
      expect(filterContainer).toBeInTheDocument();
      for (const filter of PROJECT_FILTERS) {
        const btn = within(filterContainer).getByRole('button', { name: filter.label });
        expect(btn).toHaveClass('py-2');
      }

      const allBtn = within(filterContainer).getByRole('button', { name: 'ALL' });
      expect(allBtn).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getAllByRole('article')).toHaveLength(4);

      const images = within(section).getAllByRole('img');
      expect(images).toHaveLength(4);
      images.forEach((img, index) => {
        expect(img).toHaveAttribute('loading', 'lazy');
        expect(img).toHaveAttribute('decoding', 'async');
        expect(img).toHaveAttribute('src', PROJECTS[index].imageUrl);
        expect(img).toHaveAttribute('alt', PROJECTS[index].imageAlt);
      });

      // MACHINE LEARNING -> 2 projects
      fireEvent.click(within(filterContainer).getByRole('button', { name: 'MACHINE LEARNING' }));
      await waitFor(() => {
        expect(screen.getAllByRole('article')).toHaveLength(2);
      });
      expect(screen.getByText('Malicious URL Detection with Random Forest')).toBeInTheDocument();
      expect(screen.getByText('Analyzing Market Sentiment on X')).toBeInTheDocument();

      // CYBERSECURITY -> 1 project
      fireEvent.click(within(filterContainer).getByRole('button', { name: 'CYBERSECURITY' }));
      await waitFor(() => {
        expect(screen.getAllByRole('article')).toHaveLength(1);
      });
      expect(screen.getByText('Malicious URL Detection with Random Forest')).toBeInTheDocument();

      // RESEARCH -> 1 project
      fireEvent.click(within(filterContainer).getByRole('button', { name: 'RESEARCH' }));
      await waitFor(() => {
        expect(screen.getAllByRole('article')).toHaveLength(1);
      });
      expect(screen.getByText('Analyzing Market Sentiment on X')).toBeInTheDocument();

      // WEB DEVELOPMENT -> 2 projects
      fireEvent.click(within(filterContainer).getByRole('button', { name: 'WEB DEVELOPMENT' }));
      await waitFor(() => {
        expect(screen.getAllByRole('article')).toHaveLength(2);
      });
      expect(screen.getByText('Student Admission Management System')).toBeInTheDocument();
      expect(screen.getByText('Interactive Personal Portfolio')).toBeInTheDocument();

      // ALL -> restores all 4 projects
      fireEvent.click(allBtn);
      await waitFor(() => {
        expect(screen.getAllByRole('article')).toHaveLength(4);
      });
    });

    it('starts project cards prepared for scroll-in reveal and skips hidden initial state under reduced motion', () => {
      const { unmount } = renderWithMotion(<ProjectsSection />);
      const initialCards = screen.getAllByRole('article');
      expect(initialCards[0].style.opacity).toBe('0');
      unmount();

      motionMockState.reducedMotion = true;
      renderWithMotion(<ProjectsSection />);
      const reducedCards = screen.getAllByRole('article');
      expect(reducedCards[0].style.opacity).not.toBe('0');
      expect(reducedCards[0].style.transform).toBe('');
    });
  });

  describe('TechSection', () => {
    it('renders 5 toolchain groups plus CONTINUOUS LEARNING card', () => {
      renderWithMotion(<TechSection />);

      const section = document.getElementById('tech');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('data-chapter', '04');

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent('TOOLS I WORK WITH');
      expect(heading).toHaveClass('text-headline-lg-mobile', 'md:text-headline-lg');

      const cardHeadings = within(section).getAllByRole('heading', { level: 3 });
      expect(cardHeadings).toHaveLength(TECH_GROUPS.length + 1);

      for (const group of TECH_GROUPS) {
        expect(
          within(section).getByRole('heading', { level: 3, name: group.title }),
        ).toBeInTheDocument();
        for (const item of group.items) {
          expect(screen.getByText(item.name)).toBeInTheDocument();
        }
      }

      expect(
        within(section).getByRole('heading', {
          level: 3,
          name: CONTINUOUS_LEARNING.title,
        }),
      ).toBeInTheDocument();
      for (const item of CONTINUOUS_LEARNING.items) {
        expect(screen.getByText(item)).toBeInTheDocument();
      }
      for (const tag of CONTINUOUS_LEARNING.footerTags) {
        expect(screen.getByText(tag)).toBeInTheDocument();
      }
    });
  });

  describe('ContactSection', () => {
    let originalClipboardDescriptor;
    let originalIsSecureDescriptor;

    beforeEach(() => {
      originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
      originalIsSecureDescriptor = Object.getOwnPropertyDescriptor(window, 'isSecureContext');
    });

    afterEach(() => {
      if (originalClipboardDescriptor) {
        Object.defineProperty(navigator, 'clipboard', originalClipboardDescriptor);
      } else {
        delete navigator.clipboard;
      }
      if (originalIsSecureDescriptor) {
        Object.defineProperty(window, 'isSecureContext', originalIsSecureDescriptor);
      } else {
        delete window.isSecureContext;
      }
    });

    it('copies email to clipboard and displays COPIED TO CLIPBOARD on click', async () => {
      vi.useFakeTimers();
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(window, 'isSecureContext', {
        configurable: true,
        writable: true,
        value: true,
      });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        writable: true,
        value: { writeText },
      });

      renderWithMotion(<ContactSection />);

      const section = document.getElementById('contact');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('data-chapter', '05');

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveClass('text-headline-lg-mobile', 'md:text-headline-lg');

      const button = document.getElementById('email-copy-btn');
      expect(button).toHaveTextContent("LET'S TALK");
      expect(button).toHaveAttribute('data-email', CONTACT_EMAIL);
      expect(button).not.toHaveAttribute('aria-live');

      const liveStatus = within(section).getByRole('status');
      expect(liveStatus).toHaveAttribute('aria-live', 'polite');
      expect(liveStatus).toHaveTextContent('');

      await act(async () => {
        fireEvent.click(button);
        await Promise.resolve();
      });

      expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
      expect(button).toHaveTextContent('COPIED TO CLIPBOARD');
      expect(document.getElementById('email-btn-icon')).toHaveTextContent('done');
      expect(liveStatus).toHaveTextContent(
        `Email address ${CONTACT_EMAIL} copied to clipboard`,
      );

      act(() => {
        vi.advanceTimersByTime(2200);
      });
      expect(button).toHaveTextContent("LET'S TALK");
      expect(document.getElementById('email-btn-icon')).toHaveTextContent('north_east');
      expect(liveStatus).toHaveTextContent('');
    });

    it('falls back to mailto:hello@technologist.dev when clipboard write rejects', async () => {
      const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
      Object.defineProperty(window, 'isSecureContext', {
        configurable: true,
        writable: true,
        value: true,
      });
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        writable: true,
        value: { writeText },
      });

      const originalLocation = window.location;
      const locationMock = { href: 'http://localhost/' };
      Object.defineProperty(window, 'location', {
        configurable: true,
        writable: true,
        value: locationMock,
      });

      try {
        renderWithMotion(<ContactSection />);
        const button = document.getElementById('email-copy-btn');

        await act(async () => {
          fireEvent.click(button);
          await Promise.resolve();
        });

        expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
        expect(locationMock.href).toBe(`mailto:${CONTACT_EMAIL}`);
        expect(button).toHaveTextContent("LET'S TALK");
      } finally {
        Object.defineProperty(window, 'location', {
          configurable: true,
          writable: true,
          value: originalLocation,
        });
      }
    });
  });

  describe('App', () => {
    it('renders all 5 chapters, Header, Footer, and ChapterHud cleanly', async () => {
      render(<App />);

      expect(document.getElementById('desktop-nav')).toBeInTheDocument();
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        expect(el).toBeInTheDocument();
        expect(el).toHaveAttribute('data-chapter', chapter.number);
      }

      expect(document.getElementById('site-footer')).toBeInTheDocument();
      const heroEl = document.getElementById('hero-section');
      const marqueeEl = document.getElementById('tech-marquee');
      const philosophyEl = document.getElementById('philosophy');
      expect(marqueeEl).toBeInTheDocument();
      expect(
        heroEl.compareDocumentPosition(marqueeEl) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        marqueeEl.compareDocumentPosition(philosophyEl) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(screen.getByTestId('chapter-hud')).toBeInTheDocument();
      expect(screen.getByText(BRAND.copyright)).toBeInTheDocument();
      expect(await screen.findByTestId('mock-liquid-chrome')).toBeInTheDocument();
    });

    it('switches entire page copy between English and Bahasa Indonesia via LanguageSwitcher', async () => {
      render(<App />);

      const langTrigger = screen.getByRole('button', { name: /select language/i });
      fireEvent.click(langTrigger);
      fireEvent.click(screen.getByRole('button', { name: /Bahasa Indonesia/i }));

      expect(document.documentElement.lang).toBe('id');
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/MELAMPAUI\s*ANTARMUKA\./i);
      expect(
        screen.getByRole('heading', {
          level: 2,
          name: /BERAWAL DARI RASA INGIN TAHU\./i,
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { level: 2, name: /TEKNOLOGI & TOOLS YANG SAYA GUNAKAN/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { level: 2, name: /PUNYA IDE MENARIK\?/i }),
      ).toBeInTheDocument();
      expect(screen.getByText('Navigasi')).toBeInTheDocument();
      expect(screen.getByText('Dibangun dengan rasa ingin tahu')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'SEMUA' })).toBeInTheDocument();

      // Switch back to English
      fireEvent.click(screen.getByRole('button', { name: /pilih bahasa/i }));
      fireEvent.click(screen.getByRole('button', { name: /English/i }));
      expect(document.documentElement.lang).toBe('en');
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/BEYOND\s*THE INTERFACE\./i);
      expect(await screen.findByTestId('mock-liquid-chrome')).toBeInTheDocument();
    });

    it('hides ChapterHud when #site-footer enters the viewport and restores it when leaving', async () => {
      const originalIntersectionObserver = globalThis.IntersectionObserver;
      const observers = [];

      globalThis.IntersectionObserver = class MockIntersectionObserver {
        constructor(callback, options = {}) {
          this.callback = callback;
          this.options = options;
          this.observed = [];
          this.observe = vi.fn((el) => {
            this.observed.push(el);
          });
          this.unobserve = vi.fn();
          this.disconnect = vi.fn();
          observers.push(this);
        }

        trigger(entries) {
          this.callback(entries, this);
        }
      };

      try {
        render(<App />);

        const heroEl = document.getElementById('hero-section');
        const footerEl = document.getElementById('site-footer');
        const hud = screen.getByTestId('chapter-hud');

        const heroObserver = observers.find((obs) => obs.observed.includes(heroEl) && obs.observed.length === 1);
        const footerObserver = observers.find((obs) => obs.observed.includes(footerEl));

        expect(heroObserver).toBeDefined();
        expect(footerObserver).toBeDefined();
        expect(hud).toHaveAttribute('aria-hidden', 'true');

        act(() => {
          heroObserver.trigger([
            { target: heroEl, isIntersecting: false, boundingClientRect: { top: -200 } },
          ]);
        });
        expect(hud).toHaveAttribute('aria-hidden', 'false');
        expect(hud).toHaveClass('opacity-100');

        act(() => {
          footerObserver.trigger([{ target: footerEl, isIntersecting: true }]);
        });
        expect(hud).toHaveAttribute('aria-hidden', 'true');
        expect(hud).toHaveClass('opacity-0', 'pointer-events-none');

        act(() => {
          footerObserver.trigger([{ target: footerEl, isIntersecting: false }]);
        });
        expect(hud).toHaveAttribute('aria-hidden', 'false');
        expect(hud).toHaveClass('opacity-100');

        expect(await screen.findByTestId('mock-liquid-chrome')).toBeInTheDocument();
      } finally {
        globalThis.IntersectionObserver = originalIntersectionObserver;
      }
    });
  });

  describe('Lean Vite index.html', () => {
    it('preserves SEO/OG/favicons/fonts while dropping CDN scripts and inline styles/scripts', () => {
      const htmlPath = resolve(process.cwd(), 'index.html');
      const html = readFileSync(htmlPath, 'utf8');

      expect(html).toContain('<html class="dark" lang="en">');
      expect(html).toContain('property="og:title"');
      expect(html).toContain('name="twitter:card"');
      expect(html).toContain('href="/favicon.svg"');
      expect(html).toContain('href="/apple-touch-icon.png"');
      expect(html).toContain('<div id="root"></div>');
      expect(html).toContain('<script type="module" src="/src/main.jsx"></script>');

      const materialLinks = html.match(/Material\+Symbols\+Outlined/g) ?? [];
      expect(materialLinks).toHaveLength(1);
      expect(html).toContain('devicon@latest/devicon.min.css');

      expect(html).not.toContain('cdn.tailwindcss.com');
      expect(html).not.toContain('three.min.js');
      expect(html).not.toContain('<style>');
    });
  });
});
