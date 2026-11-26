# Design Spec: Modular React + Vite Architecture & Mobile-First Scrollytelling Portfolio

**Date:** 2026-11-26  
**Project:** `portofolio-1` — *BEYOND THE INTERFACE* (Sayyid Abdullah Azzam / WAGONEPC)  
**Target Hosting:** Vercel Free Tier (`vercel.app`)

---

## 1. Intent & Why

Currently, the entire portfolio lives inside a single 1,095-line [index.html](../../../index.html) alongside a standalone [Three.js](../../../Three.js) script. While functional, keeping styles, Tailwind configuration, repeated section/card markup, content data, and UI interaction scripts in one HTML file makes maintenance error-prone and tightly coupled.

This refactoring splits the portfolio into a modular **React + Vite + Tailwind CSS** application while upgrading the page flow into an interactive, lightweight **Scrollytelling** experience designed **mobile-first**, without losing the monochrome Material 3 Dark aesthetic, content, or Vercel free-tier compatibility.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Break [index.html](../../../index.html) into single-responsibility modules (layout components, section components, data modules, hooks, and an isolated adaptive Three.js component).
- Implement an interactive **Scrollytelling** narrative across all 5 portfolio chapters (`01 Hero` -> `02 Philosophy` -> `03 Projects` -> `04 Tech Stack` -> `05 Contact`) with a live chapter progress HUD and smooth scroll choreography.
- Fix existing mobile-first gaps: apply mobile typography tokens (`display-xl-mobile`, `headline-lg-mobile`), add a dedicated mobile navigation menu/drawer, and optimize touch interactions and responsive spacing.
- Keep initial page open lightweight and mobile-friendly through compiled Tailwind CSS, tree-shaken & lazy-loaded Three.js, adaptive 3D mesh resolution on small screens, viewport-gated WebGL rendering, and lazy image loading.
- Preserve full compatibility with `vercel.app` free-tier static Vite deployment and existing security headers in [vercel.json](../../../vercel.json).

### Non-Goals
- Adding a backend, database, CMS, or multi-user real-time WebSocket features.
- Changing copywriting, brand identity (`WAGONEPC`), color palette, or introducing unrelated pages/routes.
- Adding heavy pinned full-screen scroll-jacking libraries (GSAP ScrollTrigger + Lenis).

### Anti-Goals
- Blocking initial Hero text paint on Three.js download/shader initialization or shipping the un-tree-shaken CDN bundle.
- Running full desktop vertex density or continuous background WebGL loops when the canvas is scrolled out of view or when `prefers-reduced-motion` is enabled.
- Leaving duplicate markup for project cards, pillar cards, or tech toolchains inside JSX instead of driving them from clean data modules.

---

## 3. Constraints

1. **Hosting:** Must build cleanly to static assets (`dist/`) via `vite build` for zero-config deployment on Vercel free tier, preserving [vercel.json](../../../vercel.json) (`cleanUrls`, `trailingSlash`, and HTTP security headers).
2. **Performance & Mobile-First:** Must avoid heavy upfront JS bloat, optimize images and mobile typography/touch targets (`>= 44px` interactive controls where appropriate), and honor `prefers-reduced-motion` consistently across both Motion components and the Three.js canvas.
3. **Visual Parity & Asset Continuity:** Preserve the monochrome chrome dark design system (`#050505` / `#0e0e0e` / `#131313` / `#e5e2e1` / `#ffffff`), `Space Grotesk` / `Inter` / `Geist` typography, `Material Symbols Outlined` icons, and existing static assets (`logo-white.png`, `logo.png`, `favicon*`, `apple-touch-icon.png`) moved to `public/`.

---

## 4. Approaches Considered

### Architecture Approaches (Modularization)
1. **React + Vite + Tailwind CSS (Selected):** Split sections and chrome into React components, content into `src/data/*.js`, scroll/UI logic into hooks, compile Tailwind CSS at build time, and bundle `three` cleanly.  
   - *Trade-off:* Introduces `package.json` and client-side React rendering, in exchange for clean component/data boundaries, compiled CSS, and proven `vercel.app` support.
2. **Vite + HTML Partials & Vanilla JS Modules:** Split sections into HTML partials assembled at build time without React.  
   - *Trade-off:* Static HTML output, but less clean for animated list filtering and interactive component state.
3. **Pure Static ES Modules (No Build Step):** Extract CSS/JS/data files without Vite.  
   - *Trade-off:* Zero build step, but retains Tailwind Play CDN runtime overhead and lacks clean bundling/tree-shaking.

### Scrollytelling & Motion Runtime Approaches
1. **`motion/react` (`LazyMotion`) + Adaptive Three.js (Selected):** Use `LazyMotion` with `MotionConfig reducedMotion="user"` for scroll-linked HUD progress, staggered section/card reveals, interactive project filter transitions, and mobile menu animation, paired with a lazy-loaded, scroll-reactive Three.js Hero canvas.  
   - *Trade-off:* Small modular animation runtime added vs raw CSS, in exchange for fluid interactive transitions (`AnimatePresence`, spring hover/tap states) and unified React scroll choreography without GSAP's weight or mobile pin jank.
2. **Native Scroll Engine (`IntersectionObserver` + `rAF` + CSS):** Zero animation dependency.  
   - *Trade-off:* Lightest possible bundle, but interactive card filter rearrangement and rich fluid transitions require clunky manual DOM/CSS choreography.
3. **GSAP + ScrollTrigger:** Pinned frame-by-frame scroll timelines.  
   - *Trade-off:* Maximum timeline scrubbing control, but heaviest bundle and higher risk of mobile scroll jank.

---

## 5. Architecture & Module Design

### 5.1 Directory Structure

```text
portofolio-1/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon-32x32.png
│   ├── favicon-96x96.png
│   ├── favicon.ico
│   ├── favicon.png
│   ├── favicon.svg
│   ├── logo-white.png
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx              # Fixed navbar + mobile menu drawer trigger
│   │   │   ├── MobileNavDrawer.jsx     # Accessible mobile navigation drawer
│   │   │   └── Footer.jsx              # Global footer & links
│   │   ├── scrollytelling/
│   │   │   ├── ChapterHud.jsx          # Persistent dynamic chapter & scroll progress pill
│   │   │   └── RevealBlock.jsx         # Reusable motion reveal wrapper with reduced-motion fallback
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx         # Chapter 01: Hero copy, CTA, social ports & lazy 3D canvas
│   │   │   ├── PhilosophySection.jsx   # Chapter 02: About Me & 3 pillars
│   │   │   ├── ProjectsSection.jsx     # Chapter 03: Category filter + animated project cards
│   │   │   ├── TechSection.jsx         # Chapter 04: 5 toolchain cards + Continuous Learning card
│   │   │   └── ContactSection.jsx      # Chapter 05: CTA, email copy micro-interaction & links
│   │   └── three/
│   │       └── LiquidChromeCanvas.jsx  # Modular, adaptive, lifecycle-safe Three.js scene
│   ├── data/
│   │   ├── navigation.js               # Nav links, chapter metadata (01–05), social links
│   │   ├── pillars.js                  # 3 Philosophy pillars
│   │   ├── projects.js                 # 4 Projects + filter categories
│   │   └── techStack.js                # 5 Toolchain categories + Continuous Learning checklist
│   ├── hooks/
│   │   ├── useActiveChapter.js         # IntersectionObserver scroll-spy tracking chapters 01–05
│   │   └── useClipboard.js             # Clipboard copy + status reset + mailto fallback
│   ├── styles/
│   │   └── index.css                   # Tailwind directives + base resets + scrollbar-hide rules
│   ├── App.jsx                         # Root composition with LazyMotion & MotionConfig
│   └── main.jsx                        # React 18+ entry mount
├── index.html                          # Lean Vite HTML entry (SEO, OG/Twitter, fonts, root div)
├── package.json                        # React, Vite, Tailwind v3, Motion, Three
├── postcss.config.js                   # Tailwind + Autoprefixer
├── tailwind.config.js                  # Exact Material 3 Dark + Monochrome Chrome design tokens
└── vercel.json                         # Existing static/cleanUrls + security headers
```

### 5.2 Scrollytelling Narrative & Motion System

1. **Unified 5-Chapter Progression (`01`–`05`):**
   - Fixes the legacy mismatch where Hero HUD displayed `[ 01 / 04 ]` despite 5 numbered sections (`01` Hero, `02` About Me, `03` Selected Works, `04` Technology Stack, `05` Get in Touch).
   - `useActiveChapter` observes `<section data-chapter="01..05">` elements and tracks the currently focused chapter.
   - `ChapterHud` renders the active chapter indicator (`[ 01 / 05 ]` .. `[ 05 / 05 ]`), short chapter label, and a continuous GPU-composited `scaleX` progress bar driven by `motion/react`'s `useScroll()`.
   - On desktop, the Hero retains its bottom telemetry strip (chapter status + tagline + social ports), and as the user scrolls past the Hero, a compact floating Chapter HUD capsule appears discreetly along the bottom edge (tucked clear of mobile thumb/footer overlap) so the scrollytelling progression stays tangible throughout the journey.

2. **Section-by-Section Choreography:**
   - **Chapter 01 (Hero):** Hero text renders immediately (zero dependency on Three.js readiness). Subtle scroll-linked parallax shifts Hero text opacity/Y slightly as the user scrolls down into Chapter 02, while passing scroll progress (`heroProgress` ref) into `LiquidChromeCanvas` to subtly tilt camera elevation/zoom and ripple energy during exit.
   - **Chapter 02 (Philosophy):** Section header slides up calmly on entry (`whileInView`, `once: true`), followed by a tight horizontal/vertical stagger across the 3 pillar cards (`delay` increments).
   - **Chapter 03 (Selected Works):** Filter pills feature smooth active indicator feedback; switching categories wraps filtered project cards in `AnimatePresence` (`popLayout` / smooth fade + scale/y transitions) so adding/removing cards feels fluid rather than abruptly toggling `display: none`. Cards reveal cleanly on scroll with subtle image zoom on hover.
   - **Chapter 04 (Tech Stack):** Toolchain cards reveal sequentially by row; nested tool items retain crisp hover contrast shifts without heavy per-row motion overhead on mobile.
   - **Chapter 05 (Contact):** Ambient backdrop glow breathes subtly on entry; email button swaps state cleanly (`LET'S TALK` / `north_east` -> `COPIED TO CLIPBOARD` / `done`) with tactile tap feedback (`whileTap`).

3. **Mobile-First & Reduced-Motion Choreography:**
   - All reveals use GPU-composited properties only (`opacity`, `transform`).
   - Mobile viewports (`< 768px`) use smaller vertical travel distances (`y: 16px` instead of `28px`) and tighter viewport trigger margins so content never stays invisible on short screens.
   - `<MotionConfig reducedMotion="user">` disables positional/spring motion automatically when the OS prefers reduced motion; `LiquidChromeCanvas` inspects `window.matchMedia('(prefers-reduced-motion: reduce)')` and renders a single static WebGL frame instead of looping.

### 5.3 Adaptive Three.js & Performance Strategy

- **Lazy & Tree-Shaken Loading:** `LiquidChromeCanvas` is loaded via `React.lazy` + `Suspense` inside `HeroSection`, importing only required Three.js primitives (`WebGLRenderer`, `Scene`, `FogExp2`, `PerspectiveCamera`, `PlaneGeometry`, `MeshBasicMaterial`, `Mesh`, `PointsMaterial`, `Points`, `CanvasTexture`, `Raycaster`, `Vector2`, `Vector3`, `Plane`, `Clock`, `AdditiveBlending`) from `three` instead of loading the full CDN script in `<head>`.
- **Device-Adaptive Mesh & Pixel Ratio:**
  - Desktop (`>= 768px`): `110 x 85` plane segments, `dpr = Math.min(window.devicePixelRatio || 1, 2)`.
  - Mobile (`< 768px`): `56 x 42` plane segments (~74% fewer vertices), `dpr = Math.min(window.devicePixelRatio || 1, 1.5)`.
- **Viewport & Tab Pause:** An `IntersectionObserver` on the Hero container pauses the `requestAnimationFrame` loop and clock whenever the Hero is completely off-screen, resuming seamlessly when scrolled back into view (in addition to existing `visibilitychange` handling).
- **Cleanup & WebGL Fallback:** Full teardown on React unmount cancels `rAF`, removes `mousemove`/`touchmove`/`resize`/`visibilitychange` listeners, and disposes geometries, materials, textures, and the WebGL renderer. If WebGL initialization fails, the container gracefully displays `#050505` with the radial scrim.

### 5.4 Mobile-First UI Fixes & Optimizations

- **Responsive Display Headings:** Apply `text-display-xl-mobile md:text-display-xl` to Hero `<h1>` and `text-headline-lg-mobile md:text-headline-lg` to section `<h2>` headings using the exact custom font sizes already defined in `tailwind.config.js`.
- **Mobile Navigation Drawer:** Add a `md:hidden` menu button in `Header.jsx` opening `MobileNavDrawer.jsx` with the 5 section anchors and `Let's Talk` CTA, keyboard-accessible (`Escape` closes, body scroll locked while open).
- **Image Loading:** Render project thumbnails as `<img loading="lazy" decoding="async" />` inside their existing `h-64` aspect containers with `object-cover` instead of inline CSS `background-image`, improving mobile network prioritization and screen-reader semantics (`alt` populated from existing `data-alt` copy).
- **Font Preconnect & Deduplication:** Keep a single deduplicated `Material Symbols Outlined` Google Fonts stylesheet link in `index.html`.

---

## 6. Decisions Made & What Is Left to the Builder

### Decisions Locked In (Our Calls)
- **Tailwind CSS v3 (`tailwindcss@^3`)** over v4 so the existing `tailwind.config` token schema (`DEFAULT` border radius, multi-key `fontSize` tuples, custom `spacing`) ports 1:1 without utility-name regressions.
- **Hero-contained Adaptive Three.js** (with scroll-reactive exit modulation and off-screen `rAF` pause) rather than a persistent full-page fixed WebGL canvas, prioritizing mobile battery life, smooth scrolling, and text legibility across Chapters 02–05.
- **Single-page Vite SPA** (`src/App.jsx`) preserving exact section anchors (`#hero-section`, `#philosophy`, `#projects`, `#tech`, `#contact`) and all existing copy/links.
- **Google Fonts CDN links** retained in `index.html` (deduplicated) rather than self-hosting `.woff2` files initially, keeping bundle size minimal.

### Left to the Implementation Plan / Builder
- Exact Motion easing curves, durations, and `LazyMotion` feature bundle choice (`domAnimation` vs async `domMax` depending on whether `layout` animations are kept on filter transitions).
- Exact Tailwind plugin inclusion (`@tailwindcss/forms`, `@tailwindcss/container-queries`) after verifying whether any utility in the markup relies on them.
- Component test/verification setup (production `vite build` verification, bundle inspection, browser mobile/desktop + reduced-motion visual QA).
