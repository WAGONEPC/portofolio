import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Header } from '../Header.jsx';
import { LanguageSwitcher } from '../LanguageSwitcher.jsx';
import { MobileNavDrawer } from '../MobileNavDrawer.jsx';
import { Footer } from '../Footer.jsx';
import { LanguageProvider } from '../../../context/LanguageContext.jsx';
import { ChapterHud } from '../../scrollytelling/ChapterHud.jsx';
import { RevealBlock } from '../../scrollytelling/RevealBlock.jsx';
import { BRAND, CHAPTERS, CONTACT_EMAIL, NAV_LINKS, SOCIAL_LINKS } from '../../../data/navigation.js';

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

describe('Layout & Scrollytelling Chrome', () => {
  beforeEach(() => {
    document.body.style.overflow = '';
  });

  afterEach(() => {
    motionMockState.reducedMotion = false;
    window.localStorage?.clear();
    document.documentElement.lang = 'en';
    cleanup();
    document.body.style.overflow = '';
    vi.restoreAllMocks();
  });

  describe('Header', () => {
    it('renders brand, 5 desktop nav links highlighting active chapter, CTA, and mobile toggle', () => {
      renderWithMotion(<Header activeChapterId="projects" />);

      expect(screen.getByText(BRAND.name)).toBeInTheDocument();

      const desktopNav = document.getElementById('desktop-nav');
      expect(desktopNav).toBeInTheDocument();

      const desktopLinks = within(desktopNav).getAllByRole('link');
      expect(desktopLinks).toHaveLength(NAV_LINKS.length);

      const activeLink = within(desktopNav).getByRole('link', { name: 'Projects' });
      expect(activeLink).toHaveClass('text-primary', 'font-medium');
      expect(activeLink).toHaveAttribute('href', '#projects');

      const inactiveLink = within(desktopNav).getByRole('link', { name: 'Home' });
      expect(inactiveLink).not.toHaveClass('text-primary', 'font-medium');

      const ctaLink = screen.getByRole('link', { name: /Let's Talk/i });
      expect(ctaLink).toHaveAttribute('href', '#contact');

      const toggleButton = screen.getByRole('button', { name: /open navigation menu/i });
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      expect(toggleButton).toHaveAttribute('aria-controls', 'mobile-nav-drawer');
      expect(toggleButton).toHaveClass('min-h-[44px]', 'min-w-[44px]');
    });

    it('opens MobileNavDrawer, locks body overflow, and closes on Escape or nav link click', async () => {
      renderWithMotion(<Header activeChapterId="projects" />);

      const toggleButton = screen.getByRole('button', { name: /open navigation menu/i });
      fireEvent.click(toggleButton);

      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      expect(document.body.style.overflow).toBe('hidden');

      const drawer = await screen.findByRole('dialog', { name: /mobile navigation/i });
      expect(drawer).toHaveAttribute('id', 'mobile-nav-drawer');
      expect(drawer).toHaveClass('overflow-y-auto');
      const mobileNav = within(drawer).getByRole('navigation', { name: /mobile/i });
      expect(mobileNav).toHaveClass('py-space-lg');
      expect(mobileNav).not.toHaveClass('my-auto');
      expect(within(drawer).getByRole('link', { name: /Projects/i })).toHaveClass(
        'text-primary',
        'font-medium',
      );

      fireEvent.keyDown(window, { key: 'Escape' });

      expect(document.body.style.overflow).toBe('');
      await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      });
      expect(
        screen.getByRole('button', { name: /open navigation menu/i }),
      ).toHaveAttribute('aria-expanded', 'false');

      // Re-open and close via nav link click
      fireEvent.click(screen.getByRole('button', { name: /open navigation menu/i }));
      expect(document.body.style.overflow).toBe('hidden');

      const reopenedDrawer = await screen.findByRole('dialog', { name: /mobile navigation/i });
      fireEvent.click(within(reopenedDrawer).getByRole('link', { name: /About/i }));

      expect(document.body.style.overflow).toBe('');
      await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      });
    });
  });

  describe('MobileNavDrawer', () => {
    it('closes on backdrop click, preserves prior body overflow, and closes when matching desktop media query', async () => {
      document.body.style.overflow = 'clip';
      let changeListener = null;

      vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn((event, handler) => {
          if (event === 'change') {
            changeListener = handler;
          }
        }),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      function DrawerHarness() {
        const [isOpen, setIsOpen] = useState(true);
        return (
          <MobileNavDrawer
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            activeChapterId="tech"
          />
        );
      }

      const { rerender } = renderWithMotion(<DrawerHarness />);
      expect(document.body.style.overflow).toBe('hidden');

      const backdrop = screen.getByTestId('mobile-nav-backdrop');
      fireEvent.click(backdrop);

      expect(document.body.style.overflow).toBe('clip');
      await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      });

      // Test matchMedia desktop breakpoint crossing
      const onClose = vi.fn();
      rerender(
        <MotionWrapper>
          <MobileNavDrawer isOpen={true} onClose={onClose} activeChapterId="tech" />
        </MotionWrapper>,
      );

      expect(document.body.style.overflow).toBe('hidden');
      expect(typeof changeListener).toBe('function');

      act(() => {
        changeListener({ matches: true });
      });

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('moves focus into the drawer on open, traps Tab/Shift+Tab, and restores focus to toggle on Escape or close button', async () => {
      renderWithMotion(<Header activeChapterId="projects" />);

      const toggleButton = screen.getByRole('button', { name: /open navigation menu/i });
      toggleButton.focus();
      expect(toggleButton).toHaveFocus();

      fireEvent.click(toggleButton);

      const drawer = await screen.findByRole('dialog', { name: /mobile navigation/i });
      const closeButton = within(drawer).getByRole('button', { name: /close navigation menu/i });
      const lastLink = within(drawer).getByRole('link', { name: /Let's Talk/i });

      // Focus moves inside the drawer on open
      expect(closeButton).toHaveFocus();

      // Shift+Tab from first focusable wraps to last focusable inside drawer
      fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
      expect(lastLink).toHaveFocus();

      // Tab from last focusable wraps back to first focusable inside drawer
      fireEvent.keyDown(window, { key: 'Tab' });
      expect(closeButton).toHaveFocus();

      // Escape restores focus to the mobile toggle button
      fireEvent.keyDown(window, { key: 'Escape' });
      await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      });
      expect(toggleButton).toHaveFocus();

      // Re-open and close via close button -> restores focus to toggle button
      fireEvent.click(toggleButton);
      const reopenedDrawer = await screen.findByRole('dialog', { name: /mobile navigation/i });
      const reopenedCloseButton = within(reopenedDrawer).getByRole('button', {
        name: /close navigation menu/i,
      });
      expect(reopenedCloseButton).toHaveFocus();

      fireEvent.click(reopenedCloseButton);
      await waitFor(() => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      });
      expect(toggleButton).toHaveFocus();
    });
  });

  describe('ChapterHud', () => {
    it('renders active chapter counter and short label when visible={true} and hides unobtrusively when visible={false}', () => {
      const chapterThree = CHAPTERS[2];
      const { rerender } = renderWithMotion(
        <ChapterHud
          activeChapter={chapterThree}
          totalChapters={CHAPTERS.length}
          visible={true}
        />,
      );

      const hud = screen.getByTestId('chapter-hud');
      expect(hud).toHaveTextContent('[ 03 / 05 ]');
      expect(hud).toHaveTextContent(chapterThree.shortLabel);
      expect(hud).toHaveAttribute('aria-hidden', 'false');
      expect(hud).toHaveClass('bottom-5', 'right-gutter', 'motion-reduce:transition-none');
      expect(hud).not.toHaveClass('opacity-0', 'pointer-events-none');

      const progressBar = screen.getByTestId('chapter-hud-progress');
      expect(progressBar).toHaveClass('origin-left');

      rerender(
        <MotionWrapper>
          <ChapterHud
            activeChapter={chapterThree}
            totalChapters={0}
            visible={false}
          />
        </MotionWrapper>,
      );

      expect(hud).toHaveTextContent('[ 03 / 05 ]');
      expect(hud).toHaveClass('pointer-events-none', 'opacity-0');
      expect(hud).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('RevealBlock', () => {
    it('renders children inside strict LazyMotion with custom className', () => {
      renderWithMotion(
        <RevealBlock className="custom-reveal" delay={0.1} yOffset={24}>
          <p>Revealed Content</p>
        </RevealBlock>,
      );

      const text = screen.getByText('Revealed Content');
      expect(text).toBeInTheDocument();
      expect(text.parentElement).toHaveClass('custom-reveal');
      expect(text.parentElement.style.opacity).toBe('0');
    });

    it('renders immediately visible without initial opacity: 0 when prefers-reduced-motion matches', () => {
      motionMockState.reducedMotion = true;

      renderWithMotion(
        <RevealBlock className="reduced-reveal">
          <p>Static Content</p>
        </RevealBlock>,
      );

      const text = screen.getByText('Static Content');
      expect(text.parentElement).toHaveClass('reduced-reveal');
      expect(text.parentElement.style.opacity).not.toBe('0');
      expect(text.parentElement.style.transform).toBe('');
    });
  });

  describe('LanguageSwitcher', () => {
    it('switches between EN and ID, updates document lang and localStorage, and closes on Escape or outside click', () => {
      renderWithMotion(
        <LanguageProvider>
          <LanguageSwitcher />
        </LanguageProvider>,
      );

      const trigger = screen.getByRole('button', { name: /select language/i });
      expect(trigger).toHaveTextContent('EN');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const listbox = screen.getByRole('listbox');
      expect(listbox).toBeInTheDocument();

      fireEvent.click(within(listbox).getByRole('button', { name: /Bahasa Indonesia/i }));
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(document.documentElement.lang).toBe('id');
      expect(window.localStorage.getItem('wagonepc-lang')).toBe('id');
      expect(screen.getByRole('button', { name: /pilih bahasa/i })).toHaveTextContent('ID');

      // Open again and close on Escape
      fireEvent.click(screen.getByRole('button', { name: /pilih bahasa/i }));
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      fireEvent.keyDown(window, { key: 'Escape' });
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

      // Open again and close on outside pointerdown
      fireEvent.click(screen.getByRole('button', { name: /pilih bahasa/i }));
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      fireEvent.pointerDown(document.body);
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('Footer', () => {
    it('renders oversized per-letter scatter wordmark, Explore & Connect columns, copyright, and icon links', () => {
      renderWithMotion(<Footer />);

      const footer = document.getElementById('site-footer');
      expect(footer).toBeInTheDocument();
      expect(screen.getByText('Built with curiosity')).toBeInTheDocument();
      expect(screen.getByText(BRAND.subTagline)).toBeInTheDocument();
      expect(screen.getByText(BRAND.copyright)).toBeInTheDocument();
      expect(screen.getByText(BRAND.name)).toBeInTheDocument();

      const scatterWordmark = screen.getByTestId('footer-scatter-wordmark');
      expect(scatterWordmark).toHaveAttribute('aria-label', BRAND.name);
      for (let i = 0; i < BRAND.name.length; i += 1) {
        expect(screen.getByTestId(`wordmark-letter-${i}`)).toHaveTextContent(BRAND.name[i]);
      }

      fireEvent.mouseEnter(scatterWordmark);
      fireEvent.mouseLeave(scatterWordmark);

      for (const navLink of NAV_LINKS) {
        const link = within(footer).getByRole('link', { name: navLink.label });
        expect(link).toHaveAttribute('href', navLink.href);
      }

      for (const social of SOCIAL_LINKS) {
        const iconLink = within(footer).getByRole('link', { name: social.label });
        expect(iconLink).toHaveAttribute('href', social.href);
        if (social.isExternal) {
          expect(iconLink).toHaveAttribute('target', '_blank');
          expect(iconLink).toHaveAttribute('rel', 'noopener noreferrer');
        } else {
          expect(iconLink).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
          expect(iconLink).not.toHaveAttribute('target');
        }
      }
    });
  });
});
