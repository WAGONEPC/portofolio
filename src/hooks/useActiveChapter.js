import { useEffect, useState } from 'react';

/**
 * Tracks the currently active scrollytelling chapter, whether the viewport has
 * scrolled past the hero section, and whether the footer is visible.
 */
export function useActiveChapter(
  chapters = [],
  heroId = 'hero-section',
  footerId = 'site-footer',
) {
  const firstChapter = chapters[0] ?? null;
  const [activeChapterId, setActiveChapterId] = useState(
    () => firstChapter?.id ?? heroId,
  );
  const [isPastHero, setIsPastHero] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      chapters.length === 0
    ) {
      return undefined;
    }

    const intersectingRatios = new Map();
    const lastChapter = chapters[chapters.length - 1];

    const isNearBottom = () => {
      const docEl = document.documentElement;
      if (!docEl) return false;
      return (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= docEl.scrollHeight - 24
      );
    };

    const selectBestIntersectingChapter = () => {
      if (intersectingRatios.size === 0) return;

      let bestId = null;
      let bestRatio = -1;
      for (const [id, ratio] of intersectingRatios.entries()) {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveChapterId(bestId);
      }
    };

    const syncActiveChapter = () => {
      if (lastChapter?.id && isNearBottom()) {
        setActiveChapterId(lastChapter.id);
        return;
      }
      selectBestIntersectingChapter();
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target?.id;
          if (!id) continue;

          if (entry.isIntersecting) {
            intersectingRatios.set(id, entry.intersectionRatio ?? 0);
          } else {
            intersectingRatios.delete(id);
          }
        }

        syncActiveChapter();
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    for (const chapter of chapters) {
      const element = document.getElementById(chapter.id);
      if (element) {
        sectionObserver.observe(element);
      }
    }

    let rafId = null;
    const scheduleSync = () => {
      if (rafId !== null) return;
      if (typeof window.requestAnimationFrame === 'function') {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          syncActiveChapter();
        });
      } else {
        syncActiveChapter();
      }
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncActiveChapter();

    const heroElement = document.getElementById(heroId);
    let heroObserver = null;

    if (heroElement) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setIsPastHero(false);
            } else {
              const top = entry.boundingClientRect?.top;
              setIsPastHero(typeof top === 'number' ? top <= 0 : true);
            }
          }
        },
        { threshold: 0.15 },
      );
      heroObserver.observe(heroElement);
    }

    const footerElement = document.getElementById(footerId);
    let footerObserver = null;

    if (footerElement) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setIsFooterVisible(Boolean(entry.isIntersecting));
          }
        },
        { threshold: 0.15 },
      );
      footerObserver.observe(footerElement);
    } else {
      setIsFooterVisible(false);
    }

    return () => {
      sectionObserver.disconnect();
      heroObserver?.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      if (rafId !== null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [chapters, heroId, footerId]);

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeChapterId) ?? firstChapter;

  return {
    activeChapterId,
    activeChapter,
    isPastHero,
    isFooterVisible,
  };
}
