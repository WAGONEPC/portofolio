import { useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';

/**
 * Chapter 03: Selected works with category filter pills and animated project cards.
 */
export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(activeFilter)),
    [activeFilter],
  );

  const handleFilterSelect = (filterKey) => {
    setHasFiltered(true);
    setActiveFilter(filterKey);
  };

  return (
    <section
      id="projects"
      data-chapter="03"
      className="w-full px-gutter md:px-margin py-space-xl flex flex-col gap-space-lg bg-surface-container-lowest"
    >
      {/* Header with Interactive Category Filter Switcher */}
      <RevealBlock yOffset={24} initialScale={1}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-sm">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
              03 — SELECTED WORKS
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              THINGS I&apos;VE BUILT &amp; EXPLORED
            </h2>
            <p className="font-body-md text-body-md text-secondary max-w-xl font-light leading-relaxed pt-1">
              A collection of personal projects, practical implementations, and technical
              experiments. Each project represents a different step in my journey of learning and
              building.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div
            id="project-filters"
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-surface-container-low"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  data-filter={filter.key}
                  aria-pressed={isActive}
                  onClick={() => handleFilterSelect(filter.key)}
                  className={`filter-btn px-4 py-2 min-h-[44px] sm:min-h-[36px] rounded-full font-mono-tag text-mono-tag uppercase tracking-wider transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </RevealBlock>

      {/* Projects Grid: 2x2 Precision Specimen Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter pt-space-xs">
        <AnimatePresence mode="sync">
          {filteredProjects.map((project, index) => {
            const enterDelay = hasFiltered
              ? index * 0.06
              : (index % 2) * 0.12 + Math.floor(index / 2) * 0.08;

            return (
              <m.article
                key={project.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : hasFiltered
                      ? { opacity: 0, y: 20, scale: 0.96 }
                      : { opacity: 0, y: 40, scale: 0.94 }
                }
                animate={hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
                whileInView={!hasFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
                viewport={!hasFiltered ? { once: true, amount: 0.16 } : undefined}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, transition: { duration: 0.22, delay: 0, ease: 'easeOut' } }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        opacity: 0,
                        y: -12,
                        scale: 0.96,
                        transition: { duration: 0.18, delay: 0 },
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: hasFiltered ? 0.38 : 0.65,
                        delay: enterDelay,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                data-category={project.categories.join(' ')}
                className="project-item group relative flex flex-col rounded overflow-hidden bg-surface-container-low hover:bg-surface-container border border-white/[0.05] hover:border-white/20 hover:shadow-[0_22px_50px_-20px_rgba(0,0,0,0.85)] transition-[background-color,border-color,box-shadow] duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative w-full h-64 overflow-hidden bg-surface-container-lowest">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md">
                  <span className="font-mono-tag text-mono-tag uppercase text-on-surface tracking-widest">
                    {project.badge}
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col justify-between flex-1 gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs text-outline font-mono-label text-mono-label uppercase tracking-widest">
                    <span>{project.categoryLine}</span>
                    <span>{project.metaRight}</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md tracking-tight text-primary uppercase group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-secondary font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col gap-space-sm pt-space-sm">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-surface-container-highest font-mono-tag text-mono-tag text-on-surface uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-space-xs pt-space-xs">
                    <a
                      className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 font-mono-code text-mono-code text-primary hover:text-on-surface-variant transition-colors group/link"
                      href={project.ctaHref}
                    >
                      <span className="uppercase">{project.ctaLabel}</span>
                      <span
                        className="material-symbols-outlined text-[16px] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      >
                        north_east
                      </span>
                    </a>
                    <span className="font-mono-tag text-mono-tag text-outline">
                      {project.statusCode}
                    </span>
                  </div>
                </div>
              </div>
            </m.article>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
