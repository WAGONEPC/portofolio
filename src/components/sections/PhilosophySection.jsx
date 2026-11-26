import { useLanguage } from '../../context/LanguageContext.jsx';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

/**
 * Chapter 02: Philosophy & three core engineering exploration pillars.
 */
export function PhilosophySection() {
  const { pillars, ui } = useLanguage();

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
                {ui.aboutKicker}
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              {ui.aboutTitle}
            </h2>
          </div>

          <p className="font-body-md text-body-md text-secondary max-w-xl font-light leading-relaxed">
            {ui.aboutDesc}
          </p>
        </div>
      </RevealBlock>

      {/* 3-Column Minimalist Exploration Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {pillars.map((pillar, index) => (
          <RevealBlock
            key={pillar.icon}
            delay={index * 0.12}
            yOffset={36}
            initialScale={0.94}
            className="h-full"
          >
            <SpotlightCard className="h-full flex flex-col justify-between p-space-lg bg-surface-container-low hover:bg-surface-container border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.8)] motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out">
              <div className="relative z-20 flex flex-col gap-space-md">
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

              <div className="relative z-20 pt-space-xl flex items-center justify-between font-mono-tag text-mono-tag text-outline uppercase tracking-widest">
                <span>{pillar.footerLabel}</span>
              </div>
            </SpotlightCard>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
