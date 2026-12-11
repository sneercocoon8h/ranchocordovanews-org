import type { APIRoute } from "astro";
import { site, neighborhoods, desks, sections } from "../../site.config.mjs";
import { allAuthors, isoDate, publishedCommunity, publishedStories } from "../lib/content.js";

export const GET: APIRoute = async () => {
  const origin = site.origin.replace(/\/$/, "");
  const stories = await publishedStories();
  const authors = await allAuthors();
  const posts = await publishedCommunity();
  const staticPaths = [
    "/",
    "/about/",
    "/masthead/",
    "/authors/",
    "/standards/",
    "/tips/",
    "/press-releases/",
    "/advertise/",
    "/support/",
    "/records/",
    "/neighborhoods/",
    "/community/",
    "/story-template/",
    ...sections.map((section) => section.href),
    ...desks.filter((desk) => !desk.href).map((desk) => `/${desk.slug}/`),
    ...neighborhoods.map((place) => `/neighborhoods/${place.slug}/`),
    ...authors.map((author) => `/authors/${author.id}/`),
  ];
  const urls = [
    ...staticPaths.map((path) => ({ loc: `${origin}${path}`, lastmod: site.updated })),
    ...stories.map((story) => ({
      loc: `${origin}/stories/${story.id}/`,
      lastmod: isoDate(story.data.updated || story.data.date) || site.updated,
    })),
    ...posts.map((post) => ({
      loc: `${origin}/community/`,
      lastmod: isoDate(post.data.date) || site.updated,
    })),
  ];
  const unique = new Map(urls.map((url) => [url.loc, url]));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...unique.values()]
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
