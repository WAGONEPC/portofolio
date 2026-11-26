import { useLanguage } from '../../context/LanguageContext.jsx';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

/**
 * Chapter 04: Technology ecosystem, toolchain matrix, and continuous learning card.
 */
export function TechSection() {
  const { techGroups, continuousLearning, ui } = useLanguage();

  return (
    <section
      id="tech"
      data-chapter="04"
      className="w-full px-gutter md:px-margin py-space-xl flex flex-col gap-space-xl bg-surface-container-lowest"
    >
      <RevealBlock yOffset={24} initialScale={1}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
              {ui.techKicker}
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              {ui.techTitle}
            </h2>
          </div>

          <p className="font-body-md text-body-md text-secondary max-w-md font-light leading-relaxed">
            {ui.techDesc}
          </p>
        </div>
      </RevealBlock>

      {/* Structured Toolchain Node Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {techGroups.map((group, index) => (
          <RevealBlock
            key={group.id}
            delay={(index % 3) * 0.1 + Math.floor(index / 3) * 0.08}
            yOffset={36}
            initialScale={0.94}
            className="h-full"
          >
            <SpotlightCard className="p-space-lg bg-surface-container-low hover:bg-surface-container border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.8)] motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out flex flex-col gap-space-md h-full">
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs">
                <h3 className="font-mono-code text-mono-code text-outline uppercase tracking-wider group-hover:text-primary transition-colors">
                  {group.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[20px] text-outline group-hover:text-primary transition-colors"
                  aria-hidden="true"
                >
                  {group.icon}
                </span>
              </div>

              <p className="relative z-20 font-body-sm text-body-sm text-secondary font-light">
                {group.description}
              </p>

              <div className="relative z-20 flex flex-col gap-2 pt-space-xs">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs py-1.5 px-2 rounded hover:bg-surface-container-high/60 hover:translate-x-1 motion-reduce:hover:translate-x-0 transition-[transform,background-color] duration-200"
                  >
                    <span className="font-body-sm text-body-sm text-primary font-medium">
                      {item.name}
                    </span>
                    <span className="font-mono-tag text-mono-tag text-outline uppercase">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </RevealBlock>
        ))}

        {/* Continuous Learning & Exploration */}
        <RevealBlock
          delay={(techGroups.length % 3) * 0.1 + Math.floor(techGroups.length / 3) * 0.08}
          yOffset={36}
          initialScale={0.94}
          className="h-full"
        >
          <SpotlightCard className="p-space-lg bg-surface-container-low hover:bg-surface-container border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.8)] motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out flex flex-col justify-between h-full">
            <div className="relative z-20 flex flex-col gap-space-xs">
              <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs">
                <h3 className="font-mono-code text-mono-code text-outline uppercase tracking-wider group-hover:text-primary transition-colors">
                  {continuousLearning.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  {continuousLearning.icon}
                </span>
              </div>

              <p className="font-body-sm text-body-sm text-secondary font-light pt-1">
                {continuousLearning.description}
              </p>

              <div className="flex flex-col gap-2 pt-space-sm">
                {continuousLearning.items.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-[15px] text-primary"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span className="font-body-sm text-body-sm text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-20 pt-space-md flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs font-mono-tag text-mono-tag text-outline uppercase">
              {continuousLearning.footerTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </SpotlightCard>
        </RevealBlock>
      </div>
    </section>
  );
}
