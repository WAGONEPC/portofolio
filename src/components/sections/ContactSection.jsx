import { Fragment } from 'react';
import { m } from 'motion/react';
import { BRAND, CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/navigation.js';
import { useClipboard } from '../../hooks/useClipboard.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';

/**
 * Chapter 05: Direct contact invocation with clipboard copy and mailto fallback.
 */
export function ContactSection() {
  const { copied, copyText } = useClipboard();
  const externalLinks = SOCIAL_LINKS.filter((link) => link.isExternal);

  return (
    <section
      id="contact"
      data-chapter="05"
      className="w-full px-gutter md:px-margin py-space-xl my-space-lg bg-surface-container-lowest"
    >
      <RevealBlock yOffset={34} initialScale={0.95}>
        <div className="relative overflow-hidden rounded p-space-lg sm:p-space-xl md:p-16 bg-surface-container-low border border-white/[0.05] flex flex-col md:flex-row items-start md:items-center justify-between gap-space-xl">
          <div
            className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-space-md max-w-xl relative z-10">
            <div className="flex items-center gap-space-xs">
              <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
                05 — GET IN TOUCH
              </span>
            </div>

            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              HAVE SOMETHING IN MIND?
              <br />
              LET&apos;S MAKE IT HAPPEN.
            </h2>

            <p className="font-body-md text-body-md text-secondary font-light leading-relaxed">
              Have an interesting idea, a project to discuss, or simply want to exchange knowledge?
              I&apos;m always open to meaningful conversations and opportunities to collaborate.
            </p>
          </div>

          {/* Email Copy Micro-Interaction Action Button */}
          <div className="flex flex-col items-start gap-space-md relative z-10 w-full sm:w-auto">
            <m.button
              type="button"
              id="email-copy-btn"
              data-email={CONTACT_EMAIL}
              title="Click to copy email address"
              whileTap={{ scale: 0.98 }}
              onClick={() => copyText(CONTACT_EMAIL)}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-between gap-space-md px-8 py-4 rounded-full bg-primary text-on-primary hover:bg-secondary-fixed transition-all duration-300 shadow-lg shadow-black/50 group cursor-pointer"
            >
              <span
                className="font-mono-code text-mono-code font-semibold tracking-wider"
                id="email-btn-text"
              >
                {copied ? 'COPIED TO CLIPBOARD' : "LET'S TALK"}
              </span>
              <span
                className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                id="email-btn-icon"
                aria-hidden="true"
              >
                {copied ? 'done' : 'north_east'}
              </span>
            </m.button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? `Email address ${CONTACT_EMAIL} copied to clipboard` : ''}
            </span>

            <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs w-full justify-start pt-space-xs">
              {externalLinks.map((link) => (
                <Fragment key={link.shortLabel}>
                  <a
                    className="font-mono-tag text-mono-tag text-outline hover:text-primary tracking-widest uppercase transition-colors flex items-center gap-1"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>{link.shortLabel}</span>
                    <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                      north_east
                    </span>
                  </a>
                  <span className="text-surface-variant font-mono-tag" aria-hidden="true">
                    •
                  </span>
                </Fragment>
              ))}
              <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
                {BRAND.locationTag}
              </span>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
