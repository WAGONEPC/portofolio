import { m, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext.jsx';

/**
 * Floating scrollytelling chapter indicator and continuous GPU-composited
 * scroll progress bar. Stays unobtrusive while the hero is in view.
 */
export function ChapterHud({
  activeChapter,
  totalChapters = 5,
  visible = false,
}) {
  const { ui } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const safeTotal = Math.max(1, Number(totalChapters) || 5);
  const chapterNumber = activeChapter?.number ?? '01';
  const totalFormatted = String(safeTotal).padStart(2, '0');
  const chapterLabel = activeChapter?.shortLabel ?? '';

  return (
    <m.aside
      data-testid="chapter-hud"
      aria-label={ui.readingProgress}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-gutter z-40 transition-all duration-300 motion-reduce:transition-none ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'pointer-events-none opacity-0 translate-y-2'
      }`}
    >
      <div className="flex items-center gap-space-sm px-4 py-2 rounded-full bg-surface-container-low/85 backdrop-blur-md border border-outline-variant/50 shadow-lg">
        <span className="font-mono-tag text-mono-tag tracking-widest uppercase text-primary tabular-nums">
          [ {chapterNumber} / {totalFormatted} ]
        </span>
        {chapterLabel ? (
          <span className="font-mono-tag text-mono-tag tracking-widest uppercase text-on-surface-variant">
            {chapterLabel}
          </span>
        ) : null}
        <div className="w-14 sm:w-20 h-[2px] bg-surface-container-highest rounded-full overflow-hidden">
          <m.div
            data-testid="chapter-hud-progress"
            className="h-full w-full origin-left bg-primary"
            style={{ scaleX }}
          />
        </div>
      </div>
    </m.aside>
  );
}
