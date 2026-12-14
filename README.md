# Rancho Cordova News

Static site for [Rancho Cordova News](https://ranchocordovanews.org/), an independent, nonpartisan local newsroom. Stories, authors, and community-board posts are Markdown files. [Pages CMS](https://pagescms.org) edits those files in this repository. Cloudflare Pages builds the site.

The coming-soon pages are still the public site. No story is published yet. `src/content/stories/example.md` and `src/content/community/example.md` show the file format. Both are marked `draft: true`, so neither is built. `src/content/authors/example.md` is the same kind of example and is not listed.

## Publish a story with Pages CMS

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub.
2. Pick this repository and the `main` branch.
3. Open **Stories**. The example story shows the fields. Write a new story, or replace the example.
4. Set **Draft** to false. While draft is on, the story is not built.
5. Save. Pages CMS commits the Markdown file to this repository.

Create the author under **Authors** first, with **Draft** off, and choose that author on the story. Set the desk and the label. Neighborhood names are optional; leave them empty until a real place name is ready to publish.

After the commit, Cloudflare Pages rebuilds. The story is then on its desk, the homepage, the author’s page, and the neighborhood filter when it has place names. The page uses the story template and adds NewsArticle and Person JSON-LD.

Community board posts are a separate collection. They are labeled Community submission and are not news stories.

## Connect Cloudflare Pages

1. In the Cloudflare dashboard, create a Pages project and connect this Git repository.
2. Production branch: `main`.
3. Framework preset: Astro, if it is listed. Otherwise None.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Node.js version: 22 (this repo includes `.nvmrc`).

`public/_headers` and `public/_redirects` are copied into `dist`. `/development` and `/development/` redirect to `/growth-housing/` with status 301.

See [LAUNCH.md](LAUNCH.md) for the full launch list and the items waiting on the owner.

## Launch checklist

The preview asks crawlers not to index it. Both of these have to change before the site should be indexed:

1. In `public/_headers`, remove the `X-Robots-Tag: noindex, nofollow` line.
2. In `site.config.json`, change `robots` from `noindex, nofollow` to `index, follow`. That value is the robots meta tag on every page.

Also at launch:

- `origin` in `site.config.json` is `https://ranchocordovanews.org` (no trailing slash). ranchocordovanews.net redirects to it, and that redirect is not set in this repo.
- In the Cloudflare Pages project, add the custom domain `ranchocordovanews.org`.

Leave `robots.txt` allowing crawling, so a crawler can see the robots tag. This repository does not change DNS.

## Site settings

`site.config.json` holds the site name, city, region, newsroom email, founder, and canonical origin. Header, footer, JSON-LD, canonical URLs, and the sitemap use that file. A sister site starts as a change to that file, then the page copy that names a local institution (the about page and the schools desk).

## Local preview

```bash
npm install
npm run build
```

`npm run dev` serves the site locally. Root-relative files such as `/css/styles.css` need that server.

## Content files

| Path | What it is |
| --- | --- |
| `src/content/stories/` | Story Markdown. Front matter: title, dek, date, author, desk, neighborhoods, label, source_documents, image, draft. |
| `src/content/authors/` | Author Markdown. Front matter: name, role, bio, email, draft. |
| `src/content/community/` | Community board Markdown. Front matter: title, date, kind (`event`, `announcement`, or `letter`), draft. |
| `public/uploads/` | Images uploaded from Pages CMS. |
| `.pages.yml` | Pages CMS collections, desk and label dropdowns, and the media folder. |

`label` is one of `original-reporting`, `press-release`, `community-submission`, or `sponsor`.

Desks are `city-council`, `public-safety`, `schools`, `growth-housing`, `business`, `transportation`, `records`, and `opinion`.

A desk with no published stories keeps its Coming soon placeholders. Drafts are not built, not listed, and not added to the sitemap.

The nameplate and text are set in [Newsreader](https://github.com/productiontype/newsreader), licensed under the SIL Open Font License. See `public/fonts/OFL.txt`.
