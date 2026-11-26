import { CONTINUOUS_LEARNING, TECH_GROUPS } from '../../data/techStack.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';

/**
 * Chapter 04: Technology ecosystem, toolchain matrix, and continuous learning card.
 */
export function TechSection() {
  return (
    <section
      id="tech"
      data-chapter="04"
      className="w-full px-gutter md:px-margin py-space-xl flex flex-col gap-space-xl bg-surface-container-lowest"
    >
      <RevealBlock>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
              04 — TECHNOLOGY STACK
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              TOOLS I WORK WITH
            </h2>
          </div>

          <p className="font-body-md text-body-md text-secondary max-w-md font-light leading-relaxed">
            A growing collection of technologies and tools I use to build, experiment, and explore
            ideas across software development and infrastructure.
          </p>
        </div>
      </RevealBlock>

      {/* Structured Toolchain Node Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {TECH_GROUPS.map((group, index) => (
          <RevealBlock key={group.id} delay={index * 0.06} className="h-full">
            <div className="p-space-lg rounded bg-surface-container-low flex flex-col gap-space-md h-full">
              <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs">
                <h3 className="font-mono-code text-mono-code text-outline uppercase tracking-wider">
                  {group.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[20px] text-outline"
                  aria-hidden="true"
                >
                  {group.icon}
                </span>
              </div>

              <p className="font-body-sm text-body-sm text-secondary font-light">
                {group.description}
              </p>

              <div className="flex flex-col gap-2 pt-space-xs">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs py-1.5 px-2 rounded hover:bg-surface-container transition-colors"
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
            </div>
          </RevealBlock>
        ))}

        {/* Continuous Learning & Exploration */}
        <RevealBlock delay={TECH_GROUPS.length * 0.06} className="h-full">
          <div className="p-space-lg rounded bg-surface-container-low flex flex-col justify-between h-full">
            <div className="flex flex-col gap-space-xs">
              <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs">
                <h3 className="font-mono-code text-mono-code text-outline uppercase tracking-wider">
                  {CONTINUOUS_LEARNING.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  {CONTINUOUS_LEARNING.icon}
                </span>
              </div>

              <p className="font-body-sm text-body-sm text-secondary font-light pt-1">
                {CONTINUOUS_LEARNING.description}
              </p>

              <div className="flex flex-col gap-2 pt-space-sm">
                {CONTINUOUS_LEARNING.items.map((item) => (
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

            <div className="pt-space-md flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs font-mono-tag text-mono-tag text-outline uppercase">
              {CONTINUOUS_LEARNING.footerTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
