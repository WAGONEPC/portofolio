import { useEffect, useState } from 'react';

/**
 * Tracks the currently active scrollytelling chapter and whether the viewport
 * has scrolled past the hero section.
 */
export function useActiveChapter(chapters = [], heroId = 'hero-section') {
  const firstChapter = chapters[0] ?? null;
  const [activeChapterId, setActiveChapterId] = useState(
    () => firstChapter?.id ?? heroId,
  );
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      chapters.length === 0
    ) {
      return undefined;
    }

    const intersectingRatios = new Map();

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
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );

    for (const chapter of chapters) {
      const element = document.getElementById(chapter.id);
      if (element) {
        sectionObserver.observe(element);
      }
    }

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

    return () => {
      sectionObserver.disconnect();
      heroObserver?.disconnect();
    };
  }, [chapters, heroId]);

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeChapterId) ?? firstChapter;

  return {
    activeChapterId,
    activeChapter,
    isPastHero,
  };
}
