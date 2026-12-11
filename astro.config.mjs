import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));

export default defineConfig({
  site: site.origin,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    {
      name: 'robots-txt',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const root = fileURLToPath(dir);
          const origin = String(site.origin).replace(/\/$/, '');
          writeFileSync(
            path.join(root, 'robots.txt'),
            `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
          );
        },
      },
    },
  ],
});
