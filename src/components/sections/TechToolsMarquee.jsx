import { DEV_TOOLS_MARQUEE_ITEMS, TECH_STACK_MARQUEE_ITEMS } from '../../data/marquee.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';

const CUSTOM_SVGS = {
  chatgpt: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-emerald-600" aria-hidden="true">
      <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.3 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
    </svg>
  ),
};

function MarqueeItemIcon({ item }) {
  if (item.iconType === 'image') {
    const imageSrc =
      item.src ??
      (typeof item.iconClass === 'string' && /^(https?:|\/)/.test(item.iconClass)
        ? item.iconClass
        : undefined);

    return (
      <img
        src={imageSrc}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="h-5 w-5 object-contain"
      />
    );
  }

  if (item.iconType === 'svg') {
    return CUSTOM_SVGS[item.svgId] ?? null;
  }

  if (item.iconType === 'text') {
    return (
      <span className="font-mono text-xs font-extrabold tracking-tighter text-sky-400">
        {item.label}
      </span>
    );
  }

  return <i className={item.iconClass} aria-hidden="true" />;
}

function MarqueeTrack({ items, direction, variant }) {
  const animClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  const pillStyle =
    variant === 'dark'
      ? 'bg-zinc-900/90 text-zinc-100 border-zinc-700/80'
      : 'bg-white text-zinc-800 border-zinc-200/90 shadow-sm';

  // Repeat each half twice so -50% loop shift remains seamless on ultrawide displays
  const halfItems = [...items, ...items];

  return (
    <div className={`flex w-max ${animClass}`}>
      {[0, 1].map((setIndex) => (
        <div
          key={setIndex}
          aria-hidden={setIndex > 0 ? 'true' : undefined}
          className="flex shrink-0 items-center gap-4 pr-4 md:gap-6 md:pr-6"
        >
          {halfItems.map((item, idx) => (
            <div
              key={`${setIndex}-${idx}`}
              aria-hidden={idx >= items.length ? 'true' : undefined}
              className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap md:px-5 md:py-2.5 md:text-sm ${pillStyle}`}
            >
              <span className="flex h-6 w-6 items-center justify-center">
                <MarqueeItemIcon item={item} />
              </span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Dual parallel gently angled marquee ribbons displaying core tech stacks
 * (top dark band moving right) and engineering tools (bottom light band
 * moving left), elevated above neighboring sections above Chapter 02.
 */
export function TechToolsMarquee() {
  return (
    <RevealBlock yOffset={24} initialScale={0.98} className="relative z-30">
      <section
        id="tech-marquee"
        aria-label="Technology stack and engineering tools marquee"
        className="relative z-30 flex w-full items-center justify-center overflow-hidden bg-surface-container-lowest py-12 md:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 md:w-28 bg-gradient-to-r from-surface-container-lowest to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 md:w-28 bg-gradient-to-l from-surface-container-lowest to-transparent"
        />

        <div
          data-testid="marquee-parallel-bands"
          className="flex w-[116%] shrink-0 -rotate-2 md:-rotate-[2.5deg] flex-col gap-3 md:gap-4"
        >
          {/* Pita Atas: Tech Stack -> Sejajar miring halus, bergerak ke KANAN */}
          <div className="marquee-wrapper relative z-10 w-full border-y border-white/10 bg-zinc-950 py-3 shadow-xl md:py-3.5">
            <MarqueeTrack items={TECH_STACK_MARQUEE_ITEMS} direction="right" variant="dark" />
          </div>

          {/* Pita Bawah: Tools -> Sejajar miring halus, bergerak ke KIRI */}
          <div className="marquee-wrapper relative z-10 w-full border-y border-zinc-200 bg-zinc-100 py-3 shadow-md md:py-3.5">
            <MarqueeTrack items={DEV_TOOLS_MARQUEE_ITEMS} direction="left" variant="light" />
          </div>
        </div>
      </section>
    </RevealBlock>
  );
}
