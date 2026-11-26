import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { render, screen } from '@testing-library/react';
import tailwindConfig from '../../tailwind.config.js';

describe('Project scaffolding and design tokens', () => {
  it('exports exact Tailwind v3 design tokens from legacy index.html', () => {
    expect(tailwindConfig.darkMode).toBe('class');
    expect(tailwindConfig.content).toEqual(['./index.html', './src/**/*.{js,jsx}']);

    const { colors, borderRadius, spacing, fontFamily, fontSize } = tailwindConfig.theme.extend;

    expect(colors['surface-container-lowest']).toBe('#0e0e0e');
    expect(colors['background']).toBe('#131313');
    expect(colors['on-surface']).toBe('#e5e2e1');
    expect(colors['outline-variant']).toBe('#444748');

    expect(borderRadius).toEqual({
      DEFAULT: '1rem',
      lg: '2rem',
      xl: '3rem',
      full: '9999px',
    });

    expect(spacing['space-xl']).toBe('2.5rem');
    expect(spacing['gutter']).toBe('1.5rem');
    expect(spacing['margin']).toBe('2.5rem');

    expect(fontFamily['display-xl']).toEqual(['Space Grotesk', 'sans-serif']);
    expect(fontFamily['body-md']).toEqual(['Inter', 'sans-serif']);
    expect(fontFamily['mono-code']).toEqual(['Geist', 'monospace']);

    expect(fontSize['display-xl-mobile']).toEqual([
      '38px',
      { lineHeight: '44px', letterSpacing: '-0.03em', fontWeight: '700' },
    ]);
    expect(fontSize['headline-lg-mobile']).toEqual([
      '28px',
      { lineHeight: '34px', letterSpacing: '-0.02em', fontWeight: '600' },
    ]);
  });

  it('compiles src/styles/index.css cleanly with Tailwind v3 and PostCSS', async () => {
    const cssPath = resolve(process.cwd(), 'src/styles/index.css');
    const sourceCss = readFileSync(cssPath, 'utf8');

    const result = await postcss([tailwindcss(tailwindConfig), autoprefixer]).process(sourceCss, {
      from: cssPath,
    });

    expect(result.warnings()).toHaveLength(0);
    expect(result.css).toContain('scroll-behavior: smooth');
    expect(result.css).toContain('overscroll-behavior: none');
    expect(result.css).toContain('scrollbar-width: none');
  });

  it('provides jsdom observer/media stubs and renders React components cleanly', () => {
    expect(typeof window.matchMedia).toBe('function');
    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(false);
    expect(typeof globalThis.IntersectionObserver).toBe('function');
    expect(typeof globalThis.ResizeObserver).toBe('function');

    render(<div data-testid="smoke-root">Portfolio Scaffold Ready</div>);
    expect(screen.getByTestId('smoke-root')).toHaveTextContent('Portfolio Scaffold Ready');
  });
});
