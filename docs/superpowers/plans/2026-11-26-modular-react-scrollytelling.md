# Modular React + Vite & Mobile-First Scrollytelling Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the monolithic `index.html` and `Three.js` portfolio into a modular React + Vite + Tailwind CSS application with lightweight, mobile-first scrollytelling and adaptive Three.js, deployable cleanly on `vercel.app` free tier.

**Architecture:** Split markup, design tokens, content arrays, scroll/clipboard hooks, and WebGL rendering into single-responsibility modules under `src/` while moving static favicons and logos to `public/` and preserving `vercel.json`. Use `motion/react` (`LazyMotion` with `domAnimation` + `MotionConfig reducedMotion="user"`) for continuous scroll progress HUD updates, staggered section reveals, and filtered project transitions, paired with a lazy-loaded, viewport-gated Three.js Hero wave.

**Tech Stack:** React 19, Vite 8 (`@vitejs/plugin-react`), Tailwind CSS 3 (`postcss`, `autoprefixer`), Motion (`motion/react`), Three.js (`three`), Vitest + React Testing Library + jsdom.

**Spec:** [docs/superpowers/specs/2026-11-26-modular-react-scrollytelling-design.md](../specs/2026-11-26-modular-react-scrollytelling-design.md)

## Global Constraints

- Hosting target: static `vite build` output (`dist/`) compatible with Vercel free tier; preserve `vercel.json` (`cleanUrls: true`, `trailingSlash: false`, and all 4 security headers).
- Visual & content parity: preserve exact Material 3 Dark / Monochrome Chrome color palette, `Space Grotesk` / `Inter` / `Geist` / `Material Symbols Outlined` fonts, copywriting, external links, and section anchors (`#hero-section`, `#philosophy`, `#projects`, `#tech`, `#contact`).
- Mobile-first & lightweight initial load: apply `text-display-xl-mobile md:text-display-xl` and `text-headline-lg-mobile md:text-headline-lg`, include accessible mobile navigation drawer, lazy-load `LiquidChromeCanvas` via `React.lazy` + tree-shaken `three` imports, and use `<img loading="lazy" decoding="async" />` for project thumbnails.
- Reduced motion & GPU safety: wrap app in `<MotionConfig reducedMotion="user">`, pause Three.js `requestAnimationFrame` when off-screen or tab hidden, lower mesh vertex density on `< 768px`, and render a single static WebGL frame when `prefers-reduced-motion: reduce` is active.
- Chapter consistency: standardize chapter HUD progression to `[ 01 / 05 ]` through `[ 05 / 05 ]` across all 5 portfolio sections.

## Review Focus

- **WebGL failure & reduced-motion guard:** `LiquidChromeCanvas` must render gracefully with a `#050505` backdrop (no crash) if `WebGLRenderer` throws, and must not start a continuous `rAF` loop when `prefers-reduced-motion: reduce` matches (pinned in Task 4).
- **Clipboard unavailability / denial fallback:** `useClipboard` and `ContactSection` must fall back cleanly to `mailto:hello@technologist.dev` when `navigator.clipboard` is missing, non-secure, or rejects, and clear pending timeout on unmount (pinned in Task 3 & Task 6).
- **Mobile navigation drawer scroll-lock & keyboard escape:** Opening `MobileNavDrawer` locks body scroll and closes cleanly on `Escape`, link click, or viewport resize past `768px`, restoring `document.body.style.overflow` (pinned in Task 5).
- **Project category filtering across multi-tag projects:** Selecting `ml` matches both `ml cyber` and `research ml` projects, `web` matches both web projects, and rapid filter toggles never produce duplicate keys or broken buttons (pinned in Task 6).
- **Scroll-spy & HUD chapter boundaries (`01`–`05`):** `useActiveChapter` and `ChapterHud` default cleanly to `01 / 05`, track transitions up to `05 / 05`, and disconnect `IntersectionObserver` on unmount without leaking (pinned in Task 3 & Task 5).

---

### Task 1: Project Scaffolding, Public Assets & Test Harness

**Files:**
- Modify: `.gitignore`
- Move to `public/`: `apple-touch-icon.png`, `favicon-32x32.png`, `favicon-96x96.png`, `favicon.ico`, `favicon.png`, `favicon.svg`, `logo-white.png`, `logo.png`
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `src/styles/index.css`, `src/test/setup.js`, `src/test/smoke.test.jsx`
- Preserve: `vercel.json` (verify unchanged)

**Interfaces:**
- Produces: Build tooling (`npm run dev`, `npm run build`, `npm run preview`, `npm test`), exact Tailwind v3 design tokens from legacy `index.html`, and jsdom test setup with `IntersectionObserver`, `ResizeObserver`, and `matchMedia` stubs.

- [ ] **Step 1: Update `.gitignore` and move static assets into `public/`**

Append `node_modules/`, `dist/`, `dist-ssr/`, and `*.local` to `.gitignore`, create `public/`, and move the 8 root image/icon files into `public/` using `git mv`.

- [ ] **Step 2: Create `package.json`, `vite.config.js`, `postcss.config.js`, and `tailwind.config.js`**

Create `package.json` with scripts (`dev`, `build`, `preview`, `test`), dependencies (`react`, `react-dom`, `motion`, `three`), and devDependencies (`vite`, `@vitejs/plugin-react`, `tailwindcss`, `postcss`, `autoprefixer`, `vitest`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/jest-dom`, `jsdom`).
Configure `vite.config.js` with `@vitejs/plugin-react` and Vitest `environment: 'jsdom'`, `setupFiles: './src/test/setup.js'`.
Port the full `tailwind.config` theme tokens (`colors`, `borderRadius`, `spacing`, `fontFamily`, `fontSize`) 1:1 from legacy `index.html` into `tailwind.config.js` with `darkMode: 'class'` and `content: ['./index.html', './src/**/*.{js,jsx}']`.

- [ ] **Step 3: Create `src/styles/index.css`, `src/test/setup.js`, and failing smoke test `src/test/smoke.test.jsx`**

Write `src/styles/index.css` containing `@tailwind base; @tailwind components; @tailwind utilities;`, `html { scroll-behavior: smooth; }`, `@layer base` resets (`margin: 0; padding: 0; overscroll-behavior: none;`, `main > :first-child` / `:last-child` margin resets), and the scrollbar-hiding rules.
Write `src/test/setup.js` importing `@testing-library/jest-dom/vitest` and registering safe default stubs for `window.matchMedia`, `IntersectionObserver`, and `ResizeObserver` when undefined in jsdom.
Write `src/test/smoke.test.jsx` asserting that Tailwind theme config exports expected custom token keys (`display-xl-mobile`, `headline-lg-mobile`, `surface-container-lowest`, `space-xl`) and `index.css` compiles without error.

- [ ] **Step 4: Install packages and run smoke test**

Run: `npm install && npm test`
Expected: dependencies install cleanly and `src/test/smoke.test.jsx` PASSES.

- [ ] **Step 5: Commit scaffolding checkpoint**

```bash
git add .gitignore package.json package-lock.json vite.config.js postcss.config.js tailwind.config.js public/ src/styles/index.css src/test/
git commit -m "chore: scaffold Vite, React, Tailwind v3, and Vitest test harness"
```

---

### Task 2: Portfolio Data Modules (`src/data/*`)

**Files:**
- Create: `src/data/navigation.js`
- Create: `src/data/pillars.js`
- Create: `src/data/projects.js`
- Create: `src/data/techStack.js`
- Test: `src/data/__tests__/portfolioData.test.js`

**Interfaces:**
- Produces (`src/data/navigation.js`):
  - `BRAND = { name, fullTitle, logoSrc, logoAlt, tagline, subTagline, locationTag, copyright }`
  - `CONTACT_EMAIL = 'hello@technologist.dev'`
  - `NAV_LINKS`: array of `{ label, href, chapterId }` (`hero-section`, `philosophy`, `projects`, `tech`, `contact`)
  - `CHAPTERS`: array of `{ id, number, label, shortLabel }` for `'01'` through `'05'`
  - `SOCIAL_LINKS`: array of `{ label, shortLabel, href, icon, isExternal }`
- Produces (`src/data/pillars.js`): `PILLARS` (3 objects with `{ code, icon, title, description, footerLabel }`)
- Produces (`src/data/projects.js`): `PROJECT_FILTERS` (5 filter objects `{ key, label }`), `PROJECTS` (4 project objects with `{ id, badge, categoryLine, metaRight, title, description, tags, ctaLabel, ctaHref, statusCode, categories, imageUrl, imageAlt }`)
- Produces (`src/data/techStack.js`): `TECH_GROUPS` (5 group objects `{ id, title, icon, description, items: [{ name, role }] }`), `CONTINUOUS_LEARNING` (`{ title, icon, description, items, footerTags }`)

- [ ] **Step 1: Write the failing data integrity test in `src/data/__tests__/portfolioData.test.js`**

```js
import { describe, expect, it } from 'vitest';
import { CHAPTERS, CONTACT_EMAIL, NAV_LINKS, SOCIAL_LINKS } from '../navigation';
import { PILLARS } from '../pillars';
import { PROJECT_FILTERS, PROJECTS } from '../projects';
import { CONTINUOUS_LEARNING, TECH_GROUPS } from '../techStack';

describe('portfolio data integrity', () => {
  it('defines 5 ordered chapters and matching navigation links', () => {
    expect(CHAPTERS.map((c) => c.number)).toEqual(['01', '02', '03', '04', '05']);
    expect(NAV_LINKS).toHaveLength(5);
    expect(SOCIAL_LINKS.length).toBeGreaterThanOrEqual(4);
    expect(CONTACT_EMAIL).toBe('hello@technologist.dev');
  });

  it('defines 3 pillars, 4 projects with valid filters, and 5 tech groups', () => {
    expect(PILLARS).toHaveLength(3);
    expect(PROJECTS).toHaveLength(4);
    const validKeys = new Set(PROJECT_FILTERS.map((f) => f.key));
    for (const project of PROJECTS) {
      expect(project.imageUrl).toMatch(/^https:\/\//);
      expect(project.imageAlt.length).toBeGreaterThan(10);
      for (const cat of project.categories) {
        expect(validKeys.has(cat)).toBe(true);
      }
    }
    expect(TECH_GROUPS).toHaveLength(5);
    expect(CONTINUOUS_LEARNING.items).toHaveLength(4);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/data/__tests__/portfolioData.test.js`
Expected: FAIL because `src/data/*.js` modules do not exist yet.

- [ ] **Step 3: Create `src/data/navigation.js`, `src/data/pillars.js`, `src/data/projects.js`, and `src/data/techStack.js`**

Extract exact copy, URLs, tags, icon names (`Material Symbols Outlined`), and alt texts from lines 231–980 of legacy `index.html`. Ensure `logoSrc` uses `'/logo-white.png'`.

- [ ] **Step 4: Run data integrity test to verify it passes**

Run: `npx vitest run src/data/__tests__/portfolioData.test.js`
Expected: PASS (2 tests passing).

- [ ] **Step 5: Commit data modules**

```bash
git add src/data/
git commit -m "refactor: extract portfolio content into structured data modules"
```

---

### Task 3: Custom Hooks (`useActiveChapter` & `useClipboard`)

**Files:**
- Create: `src/hooks/useActiveChapter.js`
- Create: `src/hooks/useClipboard.js`
- Test: `src/hooks/__tests__/hooks.test.js`

**Interfaces:**
- Consumes: `CHAPTERS` shape (`Array<{ id: string, number: string }>`)
- Produces (`src/hooks/useActiveChapter.js`):
  - `export function useActiveChapter(chapters, heroId = 'hero-section')` -> `{ activeChapterId: string, activeChapter: Chapter, isPastHero: boolean }`
- Produces (`src/hooks/useClipboard.js`):
  - `export function useClipboard({ resetMs = 2200 } = {})` -> `{ copied: boolean, copyText: (text: string) => Promise<boolean> }`

- [ ] **Step 1: Write failing hook tests in `src/hooks/__tests__/hooks.test.js`**

Write tests covering:
1. `useActiveChapter`: defaults to chapter `'01'` (`hero-section`), updates `activeChapter` when `IntersectionObserver` fires `isIntersecting: true` for `#projects`, tracks `isPastHero: true` when `#hero-section` leaves viewport, and calls `disconnect()` on unmount.
2. `useClipboard`: calls `navigator.clipboard.writeText`, flips `copied` to `true` then resets to `false` after `2200ms` (using fake timers), clears timer cleanly on unmount, and invokes `mailto:` fallback when `navigator.clipboard` is missing or rejects.

- [ ] **Step 2: Run hook tests to verify they fail**

Run: `npx vitest run src/hooks/__tests__/hooks.test.js`
Expected: FAIL because `useActiveChapter.js` and `useClipboard.js` do not exist yet.

- [ ] **Step 3: Implement `useActiveChapter.js` and `useClipboard.js`**

In `useActiveChapter.js`, observe section elements by `id` with `rootMargin: '-20% 0px -65% 0px'` for active chapter detection and a second lightweight `IntersectionObserver` on `heroId` (`threshold: 0.15`) for `isPastHero`, disconnecting both on unmount.
In `useClipboard.js`, accept optional `onFallback = (email) => { window.location.href = \`mailto:\${email}\`; }` (making fallback cleanly testable without jsdom navigation errors), clear any pending timeout via `useRef` before setting a new timeout and on unmount.

- [ ] **Step 4: Run hook tests to verify they pass**

Run: `npx vitest run src/hooks/__tests__/hooks.test.js`
Expected: PASS.

- [ ] **Step 5: Commit custom hooks**

```bash
git add src/hooks/
git commit -m "feat: add useActiveChapter scroll-spy and useClipboard hooks"
```

---

### Task 4: Adaptive Lazy Three.js Canvas (`LiquidChromeCanvas.jsx`)

**Files:**
- Create: `src/components/three/LiquidChromeCanvas.jsx`
- Test: `src/components/three/__tests__/LiquidChromeCanvas.test.jsx`

**Interfaces:**
- Consumes: `{ heroRef, scrollProgressRef }` where `scrollProgressRef` is a `React.MutableRefObject<number>` (`0` at Hero top -> `1` leaving Hero)
- Produces: `export default function LiquidChromeCanvas({ heroRef, scrollProgressRef })` (default export for `React.lazy`)

- [ ] **Step 1: Write failing tests in `src/components/three/__tests__/LiquidChromeCanvas.test.jsx`**

Mock `three` classes cleanly via `vi.mock('three', ...)` to spy on `PlaneGeometry`, `WebGLRenderer`, `dispose()`, and `requestAnimationFrame`:
1. Uses mobile mesh density (`56, 42`) and `setPixelRatio(<= 1.5)` when `window.innerWidth === 390`.
2. Uses desktop mesh density (`110, 85`) and `setPixelRatio(<= 2)` when `window.innerWidth === 1440`.
3. Renders a single static frame without looping `requestAnimationFrame` when `matchMedia('(prefers-reduced-motion: reduce)').matches === true`.
4. Catches `WebGLRenderer` constructor errors gracefully without crashing the component tree.
5. Disposes geometry, materials, texture, renderer, and removes event listeners / disconnects observer on unmount.

- [ ] **Step 2: Run Three.js component tests to verify they fail**

Run: `npx vitest run src/components/three/__tests__/LiquidChromeCanvas.test.jsx`
Expected: FAIL because `LiquidChromeCanvas.jsx` does not exist yet.

- [ ] **Step 3: Implement `src/components/three/LiquidChromeCanvas.jsx`**

Port the 3-layer Liquid Chrome Wave from `Three.js` with named imports from `'three'`:
- `WebGLRenderer`, `Scene`, `FogExp2`, `PerspectiveCamera`, `PlaneGeometry`, `MeshBasicMaterial`, `Mesh`, `PointsMaterial`, `Points`, `CanvasTexture`, `Raycaster`, `Vector2`, `Vector3`, `Plane`, `AdditiveBlending`.
- Compute `elapsedTime = (performance.now() - startTime) / 1000` (avoiding `THREE.Clock` deprecation).
- Modulate camera elevation/depth subtly with `scrollProgressRef?.current ?? 0` (`camera.position.y = 32 + p * 8`, `camera.position.z = 54 - p * 12`).
- Pause `rAF` via `IntersectionObserver` when canvas container leaves viewport and on `document.hidden`; render single frame if `prefers-reduced-motion: reduce`.
- Clean up all listeners, observers, `rAF`, textures, geometries, materials, and renderer in `useEffect` return.

- [ ] **Step 4: Run Three.js component tests to verify they pass**

Run: `npx vitest run src/components/three/__tests__/LiquidChromeCanvas.test.jsx`
Expected: PASS (5 tests passing).

- [ ] **Step 5: Commit `LiquidChromeCanvas`**

```bash
git add src/components/three/
git commit -m "feat: add adaptive, viewport-gated Three.js LiquidChromeCanvas module"
```

---

### Task 5: Layout & Scrollytelling Chrome (`Header`, `MobileNavDrawer`, `Footer`, `ChapterHud`, `RevealBlock`)

**Files:**
- Create: `src/components/scrollytelling/RevealBlock.jsx`
- Create: `src/components/scrollytelling/ChapterHud.jsx`
- Create: `src/components/layout/MobileNavDrawer.jsx`
- Create: `src/components/layout/Header.jsx`
- Create: `src/components/layout/Footer.jsx`
- Test: `src/components/layout/__tests__/NavigationAndHud.test.jsx`

**Interfaces:**
- Consumes: `BRAND`, `NAV_LINKS`, `CHAPTERS`, `SOCIAL_LINKS`, `CONTACT_EMAIL` from `src/data/navigation.js`
- Produces:
  - `RevealBlock({ children, className, delay = 0, yOffset = 18 })`
  - `ChapterHud({ activeChapter, totalChapters, visible })`
  - `MobileNavDrawer({ isOpen, onClose, activeChapterId })`
  - `Header({ activeChapterId })`
  - `Footer()`

- [ ] **Step 1: Write failing tests in `src/components/layout/__tests__/NavigationAndHud.test.jsx`**

Wrap tested components in `<MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>...</LazyMotion></MotionConfig>` and assert:
1. `Header` renders brand (`WAGONEPC`), 5 desktop nav links highlighting the active chapter (`activeChapterId="projects"` applies `text-primary font-medium`), and a mobile menu toggle button (`aria-expanded="false"`).
2. Clicking the mobile menu toggle opens `MobileNavDrawer`, locks `document.body.style.overflow = 'hidden'`, pressing `Escape` or clicking a drawer nav link closes it and restores `document.body.style.overflow = ''`.
3. `ChapterHud` renders `[ 03 / 05 ]` and chapter label when `activeChapter` is chapter `03` and `visible={true}`, and stays hidden/unobtrusive (`pointer-events-none opacity-0` or unmounted) when `visible={false}`.
4. `Footer` renders copyright `© 2026 WAGONEPC. ALL RIGHTS RESERVED.` and all 4 contact/social links.

- [ ] **Step 2: Run layout & HUD tests to verify they fail**

Run: `npx vitest run src/components/layout/__tests__/NavigationAndHud.test.jsx`
Expected: FAIL because the components do not exist yet.

- [ ] **Step 3: Implement `RevealBlock.jsx`, `ChapterHud.jsx`, `MobileNavDrawer.jsx`, `Header.jsx`, and `Footer.jsx`**

Use `m` components (`m.div`, `m.nav`, `m.aside`) from `motion/react` so they work under strict `LazyMotion`.
In `ChapterHud.jsx`, use `useScroll()` + `useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })` driving `style={{ scaleX }}` on an `origin-left` progress bar.
In `MobileNavDrawer.jsx`, listen for `Escape` keydown and `window.matchMedia('(min-width: 768px)')` change to close drawer cleanly when resizing to desktop.

- [ ] **Step 4: Run layout & HUD tests to verify they pass**

Run: `npx vitest run src/components/layout/__tests__/NavigationAndHud.test.jsx`
Expected: PASS.

- [ ] **Step 5: Commit layout & scrollytelling chrome components**

```bash
git add src/components/scrollytelling/ src/components/layout/
git commit -m "feat: add mobile-first Header, MobileNavDrawer, Footer, RevealBlock, and ChapterHud"
```

---

### Task 6: Narrative Sections (`Hero`, `Philosophy`, `Projects`, `Tech`, `Contact`) & Root `App.jsx`

**Files:**
- Create: `src/components/sections/HeroSection.jsx`
- Create: `src/components/sections/PhilosophySection.jsx`
- Create: `src/components/sections/ProjectsSection.jsx`
- Create: `src/components/sections/TechSection.jsx`
- Create: `src/components/sections/ContactSection.jsx`
- Create: `src/App.jsx`
- Create: `src/main.jsx`
- Create: `index.html` (lean Vite entry with SEO/OG/Twitter/favicons/fonts and `<div id="root"></div>`)
- Test: `src/components/sections/__tests__/Sections.test.jsx`

**Interfaces:**
- Consumes: `src/data/*`, `useActiveChapter`, `useClipboard`, `RevealBlock`, `ChapterHud`, `Header`, `Footer`, lazy `LiquidChromeCanvas`
- Produces: Complete single-page application rendered by `src/main.jsx` inside `<MotionConfig reducedMotion="user">` and `<LazyMotion features={domAnimation} strict>`.

- [ ] **Step 1: Write failing section & App integration tests in `src/components/sections/__tests__/Sections.test.jsx`**

Test:
1. `HeroSection`: renders H1 `BEYOND THE INTERFACE.` with responsive mobile-first classes (`text-display-xl-mobile md:text-display-xl`) immediately without waiting for lazy Three.js, and displays `[ 01 / 05 ]`.
2. `ProjectsSection`: renders all 4 projects initially (`ALL` active); clicking `MACHINE LEARNING` displays 2 matching projects (`Malicious URL Detection` & `Analyzing Market Sentiment`); clicking `CYBERSECURITY` displays 1; clicking `RESEARCH` displays 1; clicking `WEB DEVELOPMENT` displays 2; clicking `ALL` restores all 4; project thumbnails use `<img loading="lazy" decoding="async" />` with alt text.
3. `TechSection`: renders 5 toolchain groups plus `CONTINUOUS LEARNING` card.
4. `ContactSection`: clicking `LET'S TALK` invokes clipboard copy and shows `COPIED TO CLIPBOARD`, or falls back to `mailto:hello@technologist.dev` if clipboard rejects.
5. `App`: renders all 5 sections (`#hero-section`, `#philosophy`, `#projects`, `#tech`, `#contact`), header, footer, and chapter HUD cleanly.

- [ ] **Step 2: Run section tests to verify they fail**

Run: `npx vitest run src/components/sections/__tests__/Sections.test.jsx`
Expected: FAIL because section components and `App.jsx` do not exist yet.

- [ ] **Step 3: Implement the 5 sections, `App.jsx`, `main.jsx`, and lean `index.html`**

Key details:
- In `HeroSection.jsx`, attach `heroRef` and use `useScroll({ target: heroRef, offset: ['start start', 'end start'] })` + `useMotionValueEvent(scrollYProgress, 'change', (v) => { scrollProgressRef.current = v; })` to modulate the lazy Three.js camera smoothly and apply gentle GPU parallax (`y`, `opacity`) to the Hero content wrapper.
- In `ProjectsSection.jsx`, wrap filtered cards with `<AnimatePresence mode="sync">` and `m.article` enter/exit transitions compatible with `domAnimation`. Ensure mobile filter pills wrap or scroll horizontally cleanly with comfortable touch padding (`py-2`).
- In `index.html`, preserve `<html class="dark" lang="en">`, all SEO/OG/Twitter meta tags, favicons pointing to `/favicon.*`, and deduplicate the `Material Symbols Outlined` `<link>` to a single tag; replace inline styles/Tailwind CDN/body content with `<div id="root"></div>` and `<script type="module" src="/src/main.jsx"></script>`.

- [ ] **Step 4: Run section and full test suite**

Run: `npx vitest run`
Expected: ALL test suites (`smoke`, `portfolioData`, `hooks`, `LiquidChromeCanvas`, `NavigationAndHud`, `Sections`) PASS.

- [ ] **Step 5: Commit sections, App, and Vite `index.html`**

```bash
git add index.html src/App.jsx src/main.jsx src/components/sections/
git commit -m "feat: implement modular portfolio sections with scrollytelling and App root"
```

---

### Task 7: Legacy Cleanup, Production Build & Browser Verification

**Files:**
- Remove: `Three.js` (replaced by `src/components/three/LiquidChromeCanvas.jsx`)
- Verify: `vercel.json`, `dist/` bundle chunks, live desktop & mobile preview

- [ ] **Step 1: Remove superseded root `Three.js` file**

Run: `git rm Three.js`

- [ ] **Step 2: Run full test suite and production Vite build**

Run: `npx vitest run && npm run build`
Expected: all Vitest suites PASS, `vite build` succeeds with zero errors, and `dist/assets/` emits a separate lazy chunk for `LiquidChromeCanvas` / `three` apart from the initial entry JS chunk.

- [ ] **Step 3: Visual & behavioral browser verification**

Start `npm run preview -- --port 4173` and inspect via Chrome browser subagent:
- Desktop (`1440x900`): verify Hero Liquid Chrome Wave renders, scroll down through chapters `01`–`05` observing `ChapterHud` progress & staggered reveals, click all 5 category filter pills in `#projects`, test email copy interaction in `#contact`, confirm zero console errors.
- Mobile (`390x844`): verify mobile typography (`display-xl-mobile`, `headline-lg-mobile`), zero horizontal overflow, hamburger menu drawer open/close & navigation jump, filter pills usability, and smooth scroll.
- Reduced motion (`prefers-reduced-motion: reduce`): verify static Three.js frame and non-animated reveal visibility.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: remove legacy Three.js script and verify production build"
```
