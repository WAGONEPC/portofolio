import { Fragment } from 'react';
import { m } from 'motion/react';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/navigation.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useClipboard } from '../../hooks/useClipboard.js';
import { RevealBlock } from '../scrollytelling/RevealBlock.jsx';
import { SpotlightCard } from '../ui/SpotlightCard.jsx';

/**
 * Chapter 05: Direct contact invocation with cursor spotlight highlight,
 * clipboard copy, and mailto fallback.
 */
export function ContactSection() {
  const { brand, ui } = useLanguage();
  const { copied, copyText } = useClipboard();
  const externalLinks = SOCIAL_LINKS.filter((link) => link.isExternal);

  return (
    <section
      id="contact"
      data-chapter="05"
      className="w-full px-gutter md:px-margin py-space-xl my-space-lg bg-surface-container-lowest"
    >
      <RevealBlock yOffset={34} initialScale={0.95}>
        <SpotlightCard className="p-space-lg sm:p-space-xl md:p-16 bg-surface-container-low hover:bg-surface-container border border-white/[0.06] hover:border-white/20 hover:shadow-[0_24px_55px_-22px_rgba(0,0,0,0.85)] transition-[background-color,border-color,box-shadow] duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-xl">
          <div
            className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-space-md max-w-xl relative z-20">
            <div className="flex items-center gap-space-xs">
              <span className="font-mono-tag text-mono-tag text-outline tracking-widest uppercase">
                {ui.contactKicker}
              </span>
            </div>

            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight text-primary uppercase">
              {ui.contactTitleLine1}
              <br />
              {ui.contactTitleLine2}
            </h2>

            <p className="font-body-md text-body-md text-secondary font-light leading-relaxed">
              {ui.contactDesc}
            </p>
          </div>

          {/* Email Copy Micro-Interaction Action Button */}
          <div className="flex flex-col items-start gap-space-md relative z-20 w-full sm:w-auto">
            <m.button
              type="button"
              id="email-copy-btn"
              data-email={CONTACT_EMAIL}
              title={ui.contactTooltip}
              whileTap={{ scale: 0.98 }}
              onClick={() => copyText(CONTACT_EMAIL)}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-between gap-space-md px-8 py-4 rounded-full bg-primary text-on-primary hover:bg-secondary-fixed transition-all duration-300 shadow-lg shadow-black/50 group/btn cursor-pointer"
            >
              <span
                className="font-mono-code text-mono-code font-semibold tracking-wider"
                id="email-btn-text"
              >
                {copied ? ui.contactCopied : ui.contactBtn}
              </span>
              <span
                className="material-symbols-outlined text-[18px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                id="email-btn-icon"
                aria-hidden="true"
              >
                {copied ? 'done' : 'north_east'}
              </span>
            </m.button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? ui.contactLiveCopied(CONTACT_EMAIL) : ''}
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
                {brand.locationTag}
              </span>
            </div>
          </div>
        </SpotlightCard>
      </RevealBlock>
    </section>
  );
}
