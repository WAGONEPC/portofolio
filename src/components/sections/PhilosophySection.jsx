import { PILLARS } from '../../data/pillars.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';

/**
 * Chapter 02: Philosophy & three core engineering exploration pillars.
 */
export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      data-chapter="02"
      className="w-full px-gutter md:px-margin py-space-xl flex flex-col gap-space-xl bg-surface-container-lowest"
    >
      {/* Section Identifier Header */}
      <RevealBlock yOffset={24} initialScale={1}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-md">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-xs">
              <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
                02 — ABOUT ME
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              DRIVEN BY CURIOSITY. BUILT THROUGH EXPERIMENTS.
            </h2>
          </div>

          <p className="font-body-md text-body-md text-secondary max-w-xl font-light leading-relaxed">
            I believe the best way to understand technology is to explore how things work beneath
            the surface. From writing code to understanding infrastructure, I enjoy learning,
            experimenting, and building things that solve real problems.
          </p>
        </div>
      </RevealBlock>

      {/* 3-Column Minimalist Exploration Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {PILLARS.map((pillar, index) => (
          <RevealBlock
            key={pillar.code}
            delay={index * 0.12}
            yOffset={36}
            initialScale={0.94}
            className="h-full"
          >
            <div className="group relative h-full overflow-hidden flex flex-col justify-between p-space-lg rounded bg-surface-container-low hover:bg-surface-container border border-white/[0.05] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.8)] motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between gap-space-sm">
                  <span className="font-mono-code text-mono-code text-outline tracking-wider uppercase group-hover:text-primary transition-colors">
                    {pillar.code}
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-outline group-hover:text-primary transition-colors"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                </div>

                <h3 className="font-headline-md text-headline-md tracking-tight text-primary uppercase">
                  {pillar.title}
                </h3>

                <p className="font-body-sm text-body-sm text-secondary font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-space-xl flex items-center justify-between font-mono-tag text-mono-tag text-outline uppercase tracking-widest">
                <span>{pillar.footerLabel}</span>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
