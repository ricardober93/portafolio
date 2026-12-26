import type { APIRoute } from 'astro';
import { posts, projects } from '@/data/site';
import { portfolio } from '@/data/work';
import { caseStudies } from '@/data/case-studies';

const SITE_URL = 'https://portafolio.ricardober.world';

const staticPaths = [
  '/',
  '/about/',
  '/contact/',
  '/projects/',
  '/case-studies/',
  '/blog/',
];
const projectPaths = projects.map((project) => `/projects/${project.slug}/`);
const featuredPaths = portfolio(false).featured.map(
  (project) => `/projects/${project.slug}/`,
);
const caseStudyPaths = caseStudies.map(
  (caseStudy) => `/case-studies/${caseStudy.slug}/`,
);
const postPaths = posts.map((post) => `/blog/${post.slug}/`);

const basePaths = Array.from(
  new Set([
    ...staticPaths,
    ...projectPaths,
    ...featuredPaths,
    ...caseStudyPaths,
    ...postPaths,
  ]),
);

function localize(path: string, locale: 'en' | 'es') {
  if (locale === 'en') return path;
  return path === '/' ? '/es/' : `/es${path}`;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const entries = basePaths.flatMap((path) =>
  (['en', 'es'] as const).map((locale) => {
    const loc = SITE_URL + localize(path, locale);
    const en = SITE_URL + localize(path, 'en');
    const es = SITE_URL + localize(path, 'es');

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}" />`,
      `    <xhtml:link rel="alternate" hreflang="es" href="${escapeXml(es)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(en)}" />`,
      '  </url>',
    ].join('\n');
  }),
);

export const GET: APIRoute = () =>
  new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n'),
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    },
  );
