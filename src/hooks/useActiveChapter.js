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

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting);
        if (intersecting.length === 0) return;

        const bestEntry = intersecting.reduce((best, current) =>
          current.intersectionRatio > best.intersectionRatio ? current : best,
        );
        if (bestEntry.target?.id) {
          setActiveChapterId(bestEntry.target.id);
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
