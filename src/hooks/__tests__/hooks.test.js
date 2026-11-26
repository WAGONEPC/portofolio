import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { CHAPTERS } from '../../data/navigation';
import { useActiveChapter } from '../useActiveChapter';
import { useClipboard } from '../useClipboard';

describe('useActiveChapter', () => {
  let observerInstances;
  let originalIntersectionObserver;

  beforeEach(() => {
    observerInstances = [];
    originalIntersectionObserver = globalThis.IntersectionObserver;

    globalThis.IntersectionObserver = class MockIntersectionObserver {
      constructor(callback, options = {}) {
        this.callback = callback;
        this.options = options;
        this.observed = [];
        this.disconnect = vi.fn();
        this.unobserve = vi.fn();
        this.observe = vi.fn((el) => {
          this.observed.push(el);
        });
        observerInstances.push(this);
      }

      trigger(entries) {
        this.callback(entries, this);
      }
    };

    document.body.innerHTML = [
      ...CHAPTERS.map((chapter) => `<section id="${chapter.id}"></section>`),
      '<footer id="site-footer"></footer>',
    ].join('');
  });

  afterEach(() => {
    globalThis.IntersectionObserver = originalIntersectionObserver;
    document.body.innerHTML = '';
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('defaults to chapter 01 (hero-section) with isPastHero and isFooterVisible false', () => {
    const { result } = renderHook(() => useActiveChapter(CHAPTERS));

    expect(result.current.activeChapterId).toBe('hero-section');
    expect(result.current.activeChapter).toEqual(CHAPTERS[0]);
    expect(result.current.activeChapter.number).toBe('01');
    expect(result.current.isPastHero).toBe(false);
    expect(result.current.isFooterVisible).toBe(false);
    expect(observerInstances).toHaveLength(3);
    expect(observerInstances[0].options.rootMargin).toBe('-20% 0px -65% 0px');
    expect(observerInstances[0].options.threshold).toEqual([0, 0.1, 0.25, 0.5, 0.75]);
    expect(observerInstances[1].options.threshold).toBe(0.15);
    expect(observerInstances[2].options.threshold).toBe(0.15);
    expect(observerInstances[2].observed).toEqual([
      document.getElementById('site-footer'),
    ]);
  });

  it('updates activeChapter when IntersectionObserver fires isIntersecting for #projects', () => {
    const { result } = renderHook(() => useActiveChapter(CHAPTERS));
    const sectionObserver = observerInstances[0];
    const projectsEl = document.getElementById('projects');

    act(() => {
      sectionObserver.trigger([
        {
          target: projectsEl,
          isIntersecting: true,
          intersectionRatio: 0.5,
        },
      ]);
    });

    expect(result.current.activeChapterId).toBe('projects');
    expect(result.current.activeChapter.number).toBe('03');
    expect(result.current.activeChapter.id).toBe('projects');
  });

  it('reverts activeChapter to still-intersecting upper section when lower section exits on scroll-up', () => {
    const { result } = renderHook(() => useActiveChapter(CHAPTERS));
    const sectionObserver = observerInstances[0];
    const philosophyEl = document.getElementById('philosophy');
    const projectsEl = document.getElementById('projects');

    act(() => {
      sectionObserver.trigger([
        {
          target: philosophyEl,
          isIntersecting: true,
          intersectionRatio: 0.4,
        },
      ]);
    });
    expect(result.current.activeChapterId).toBe('philosophy');

    act(() => {
      sectionObserver.trigger([
        {
          target: projectsEl,
          isIntersecting: true,
          intersectionRatio: 0.6,
        },
      ]);
    });
    expect(result.current.activeChapterId).toBe('projects');

    act(() => {
      sectionObserver.trigger([
        {
          target: projectsEl,
          isIntersecting: false,
          intersectionRatio: 0,
        },
      ]);
    });

    expect(result.current.activeChapterId).toBe('philosophy');
    expect(result.current.activeChapter.number).toBe('02');
  });

  it('tracks isPastHero when #hero-section leaves and re-enters the viewport', () => {
    const { result } = renderHook(() => useActiveChapter(CHAPTERS));
    const heroObserver = observerInstances[1];
    const heroEl = document.getElementById('hero-section');

    act(() => {
      heroObserver.trigger([
        {
          target: heroEl,
          isIntersecting: false,
          boundingClientRect: { top: -150 },
        },
      ]);
    });

    expect(result.current.isPastHero).toBe(true);

    act(() => {
      heroObserver.trigger([
        {
          target: heroEl,
          isIntersecting: true,
          boundingClientRect: { top: 0 },
        },
      ]);
    });

    expect(result.current.isPastHero).toBe(false);
  });

  it('tracks isFooterVisible when #site-footer enters and leaves the viewport', () => {
    const { result } = renderHook(() => useActiveChapter(CHAPTERS));
    const footerObserver = observerInstances[2];
    const footerEl = document.getElementById('site-footer');

    expect(result.current.isFooterVisible).toBe(false);

    act(() => {
      footerObserver.trigger([
        {
          target: footerEl,
          isIntersecting: true,
        },
      ]);
    });

    expect(result.current.isFooterVisible).toBe(true);

    act(() => {
      footerObserver.trigger([
        {
          target: footerEl,
          isIntersecting: false,
        },
      ]);
    });

    expect(result.current.isFooterVisible).toBe(false);
  });

  it('disconnects all observers on unmount', () => {
    const { unmount } = renderHook(() => useActiveChapter(CHAPTERS));

    expect(observerInstances).toHaveLength(3);
    const [sectionObserver, heroObserver, footerObserver] = observerInstances;

    unmount();

    expect(sectionObserver.disconnect).toHaveBeenCalledTimes(1);
    expect(heroObserver.disconnect).toHaveBeenCalledTimes(1);
    expect(footerObserver.disconnect).toHaveBeenCalledTimes(1);
  });

  it('guards cleanly when #site-footer is missing from DOM', () => {
    document.body.innerHTML = CHAPTERS.map(
      (chapter) => `<section id="${chapter.id}"></section>`,
    ).join('');

    const { result, unmount } = renderHook(() => useActiveChapter(CHAPTERS));

    expect(observerInstances).toHaveLength(2);
    expect(result.current.isFooterVisible).toBe(false);
    expect(() => unmount()).not.toThrow();
  });

  it('guards cleanly when DOM nodes or IntersectionObserver are missing', () => {
    document.body.innerHTML = '';
    globalThis.IntersectionObserver = undefined;

    const { result, unmount } = renderHook(() => useActiveChapter(CHAPTERS));

    expect(result.current.activeChapterId).toBe('hero-section');
    expect(result.current.activeChapter).toEqual(CHAPTERS[0]);
    expect(result.current.isPastHero).toBe(false);
    expect(result.current.isFooterVisible).toBe(false);
    expect(() => unmount()).not.toThrow();
  });

  it('activates chapter 05 (#contact) near document bottom even while #tech still intersects, and restores section tracking when scrolling back up', () => {
    vi.useFakeTimers();
    const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
    const originalInnerHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    const originalScrollHeight = Object.getOwnPropertyDescriptor(
      document.documentElement,
      'scrollHeight',
    );

    const setScrollMetrics = ({ scrollY, innerHeight, scrollHeight }) => {
      Object.defineProperty(window, 'scrollY', {
        configurable: true,
        writable: true,
        value: scrollY,
      });
      Object.defineProperty(window, 'innerHeight', {
        configurable: true,
        writable: true,
        value: innerHeight,
      });
      Object.defineProperty(document.documentElement, 'scrollHeight', {
        configurable: true,
        writable: true,
        value: scrollHeight,
      });
    };

    try {
      setScrollMetrics({ scrollY: 2200, innerHeight: 900, scrollHeight: 4000 });

      const { result } = renderHook(() => useActiveChapter(CHAPTERS));
      const sectionObserver = observerInstances[0];
      const techEl = document.getElementById('tech');

      act(() => {
        sectionObserver.trigger([
          {
            target: techEl,
            isIntersecting: true,
            intersectionRatio: 0.45,
          },
        ]);
      });

      expect(result.current.activeChapterId).toBe('tech');
      expect(result.current.activeChapter.number).toBe('04');

      // Scroll within 24px of document bottom while #tech remains intersecting
      setScrollMetrics({ scrollY: 3080, innerHeight: 900, scrollHeight: 4000 });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        vi.advanceTimersByTime(20);
      });

      expect(result.current.activeChapterId).toBe('contact');
      expect(result.current.activeChapter.number).toBe('05');

      // Subsequent IntersectionObserver updates while still at bottom keep chapter 05 active
      act(() => {
        sectionObserver.trigger([
          {
            target: techEl,
            isIntersecting: true,
            intersectionRatio: 0.25,
          },
        ]);
      });
      expect(result.current.activeChapterId).toBe('contact');

      // Scroll back above bottom threshold -> restores active section tracking from intersectingRatios
      setScrollMetrics({ scrollY: 2500, innerHeight: 900, scrollHeight: 4000 });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        vi.advanceTimersByTime(20);
      });

      expect(result.current.activeChapterId).toBe('tech');
      expect(result.current.activeChapter.number).toBe('04');

      // Resize growing viewport into bottom threshold also activates chapter 05
      setScrollMetrics({ scrollY: 2500, innerHeight: 1480, scrollHeight: 4000 });
      act(() => {
        window.dispatchEvent(new Event('resize'));
        vi.advanceTimersByTime(20);
      });

      expect(result.current.activeChapterId).toBe('contact');
      expect(result.current.activeChapter.number).toBe('05');
    } finally {
      if (originalScrollY) {
        Object.defineProperty(window, 'scrollY', originalScrollY);
      } else {
        delete window.scrollY;
      }
      if (originalInnerHeight) {
        Object.defineProperty(window, 'innerHeight', originalInnerHeight);
      } else {
        delete window.innerHeight;
      }
      if (originalScrollHeight) {
        Object.defineProperty(
          document.documentElement,
          'scrollHeight',
          originalScrollHeight,
        );
      } else {
        delete document.documentElement.scrollHeight;
      }
    }
  });

  it('removes scroll/resize listeners and cancels pending rAF on unmount', () => {
    vi.useFakeTimers();
    const removeListenerSpy = vi.spyOn(window, 'removeEventListener');
    const cancelRafSpy = vi.spyOn(window, 'cancelAnimationFrame');

    const { unmount } = renderHook(() => useActiveChapter(CHAPTERS));

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    unmount();

    expect(cancelRafSpy).toHaveBeenCalledTimes(1);
    expect(removeListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(removeListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});

describe('useClipboard', () => {
  let originalClipboardDescriptor;
  let originalIsSecureDescriptor;

  beforeEach(() => {
    vi.useFakeTimers();
    originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    originalIsSecureDescriptor = Object.getOwnPropertyDescriptor(window, 'isSecureContext');
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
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

  const setSecureContext = (value) => {
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      writable: true,
      value,
    });
  };

  const setClipboard = (writeText) => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      writable: true,
      value: writeText ? { writeText } : undefined,
    });
  };

  it('copies text via navigator.clipboard.writeText and resets copied after 2200ms', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setSecureContext(true);
    setClipboard(writeText);

    const { result } = renderHook(() => useClipboard());

    expect(result.current.copied).toBe(false);

    let success;
    await act(async () => {
      success = await result.current.copyText('hello@technologist.dev');
    });

    expect(success).toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello@technologist.dev');
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2199);
    });
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.copied).toBe(false);
  });

  it('clears pending timeout on re-click and on unmount', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    setSecureContext(true);
    setClipboard(writeText);

    const { result, unmount } = renderHook(() => useClipboard({ resetMs: 2200 }));

    await act(async () => {
      await result.current.copyText('hello@technologist.dev');
    });
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    await act(async () => {
      await result.current.copyText('hello@technologist.dev');
    });

    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.copied).toBe(true);

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalledTimes(2);
  });

  it('invokes onFallback and resolves false when clipboard is missing, non-secure, or rejects', async () => {
    const onFallback = vi.fn();

    // 1. Missing navigator.clipboard
    setSecureContext(true);
    setClipboard(undefined);
    const { result: missingResult } = renderHook(() => useClipboard({ onFallback }));
    let ok1;
    await act(async () => {
      ok1 = await missingResult.current.copyText('hello@technologist.dev');
    });
    expect(ok1).toBe(false);
    expect(missingResult.current.copied).toBe(false);
    expect(onFallback).toHaveBeenLastCalledWith('hello@technologist.dev');

    // 2. Non-secure context
    const writeText = vi.fn().mockResolvedValue(undefined);
    setSecureContext(false);
    setClipboard(writeText);
    const { result: insecureResult } = renderHook(() => useClipboard({ onFallback }));
    let ok2;
    await act(async () => {
      ok2 = await insecureResult.current.copyText('hello@technologist.dev');
    });
    expect(ok2).toBe(false);
    expect(writeText).not.toHaveBeenCalled();
    expect(onFallback).toHaveBeenLastCalledWith('hello@technologist.dev');

    // 3. writeText rejects
    const failingWrite = vi.fn().mockRejectedValue(new Error('Permission denied'));
    setSecureContext(true);
    setClipboard(failingWrite);
    const { result: rejectResult } = renderHook(() => useClipboard({ onFallback }));
    let ok3;
    await act(async () => {
      ok3 = await rejectResult.current.copyText('hello@technologist.dev');
    });
    expect(ok3).toBe(false);
    expect(rejectResult.current.copied).toBe(false);
    expect(onFallback).toHaveBeenLastCalledWith('hello@technologist.dev');
    expect(onFallback).toHaveBeenCalledTimes(3);
  });

  it('defaults fallback to mailto: navigation when onFallback is omitted', async () => {
    setSecureContext(false);
    setClipboard(undefined);

    const originalLocation = window.location;
    const locationMock = { href: 'http://localhost/' };
    Object.defineProperty(window, 'location', {
      configurable: true,
      writable: true,
      value: locationMock,
    });

    try {
      const { result } = renderHook(() => useClipboard());
      let ok;
      await act(async () => {
        ok = await result.current.copyText('hello@technologist.dev');
      });

      expect(ok).toBe(false);
      expect(locationMock.href).toBe('mailto:hello@technologist.dev');
    } finally {
      Object.defineProperty(window, 'location', {
        configurable: true,
        writable: true,
        value: originalLocation,
      });
    }
  });

  it('does not invoke fallback when writeText rejects after unmount', async () => {
    let rejectWrite;
    const pendingWrite = new Promise((_, reject) => {
      rejectWrite = reject;
    });
    const writeText = vi.fn(() => pendingWrite);
    const onFallback = vi.fn();

    setSecureContext(true);
    setClipboard(writeText);

    const { result, unmount } = renderHook(() => useClipboard({ onFallback }));

    let copyPromise;
    act(() => {
      copyPromise = result.current.copyText('hello@technologist.dev');
    });

    unmount();

    let resolved;
    await act(async () => {
      rejectWrite(new Error('Late rejection after unmount'));
      resolved = await copyPromise;
    });

    expect(resolved).toBe(false);
    expect(onFallback).not.toHaveBeenCalled();
  });
});
