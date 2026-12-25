import { execFileSync } from 'node:child_process';

// These paths contain the rendered content or structured data for each page group.
const sources = {
  home: [
    'src/routes/+page.svelte', 'src/routes/ca/+page.svelte', 'src/routes/en/+page.svelte',
    'src/lib/components/pages/HomePage.svelte', 'src/lib/components/sections/HomeReviewSections.svelte',
    'src/lib/components/sections/HeroSection.svelte', 'src/lib/components/sections/ValuePropsSection.svelte',
    'src/lib/i18n/copy.ts', 'src/lib/seo.js'
  ],
  program: ['src/routes/como-funciona', 'src/lib/i18n/program.ts', 'src/lib/i18n/program-reviewed.ts'],
  about: ['src/routes/quienes-somos/+page.svelte', 'src/lib/i18n/about.ts', 'src/lib/components/sections/AboutEsSections.svelte'],
  story: ['src/routes/quienes-somos/historia', 'src/lib/i18n/story.ts'],
  contact: ['src/routes/contacto', 'src/lib/i18n/copy.ts'],
  testimonials: ['src/routes/testimonios', 'src/lib/i18n/testimonials.ts', 'src/lib/data/testimonial-copy.ts', 'src/lib/components/WrittenStories.svelte'],
  blog: ['src/routes/blog/+page.svelte']
};

export function getSitemapLastmod() {
  // The homepage's public links and Organization data changed in dccc75e.
  /** @type {Record<string, string>} */
  const dates = { home: '2026-12-25' };
  const git = (/** @type {string[]} */ args) =>
    execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    if (git(['rev-parse', '--is-shallow-repository']) === 'true') return dates;
  } catch {
    return dates;
  }

  for (const [page, paths] of Object.entries(sources)) {
    const date = git(['log', '-1', '--format=%cs', '--', ...paths]);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date > (dates[page] ?? '')) dates[page] = date;
  }
  return dates;
}
