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
