import type { APIRoute } from 'astro';
import { getPublishedAuthors, getPublishedPosts, getPublishedStories } from '../lib/content';
import { utcDate } from '../lib/jsonld';
import { origin } from '../lib/site';

export const prerender = true;

const STATIC_PATHS = [
  '/',
  '/city-council/',
  '/public-safety/',
  '/schools/',
  '/growth-housing/',
  '/business/',
  '/transportation/',
  '/records/',
  '/opinion/',
  '/community/',
  '/neighborhoods/',
  '/about/',
  '/tips/',
  '/standards/',
  '/masthead/',
  '/authors/',
  '/story-template/',
  '/support/',
  '/advertise/',
  '/press-releases/',
];

const STATIC_LASTMOD = '2026-12-13';

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = async () => {
  const [stories, authors, posts] = await Promise.all([
    getPublishedStories(),
    getPublishedAuthors(),
    getPublishedPosts(),
  ]);
  const base = origin();
  const urls = [
    ...STATIC_PATHS.map((path) => ({ loc: `${base}${path}`, lastmod: STATIC_LASTMOD })),
    ...stories
      .filter((story) => story.data.sample !== true)
      .map((story) => ({ loc: `${base}/stories/${story.id}/`, lastmod: utcDate(story.data.date) })),
    ...authors.map((author) => ({ loc: `${base}/authors/${author.id}/`, lastmod: STATIC_LASTMOD })),
    ...posts.map((post) => ({ loc: `${base}/community/${post.id}/`, lastmod: utcDate(post.data.date) })),
  ];
  const body = urls
    .map(
      (url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
