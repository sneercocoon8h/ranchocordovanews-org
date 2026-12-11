# Rancho Cordova News

Independent, nonpartisan, document-driven local news for Rancho Cordova, California.

The site is [Astro](https://astro.build/). Stories, authors, community posts, and records projects are Markdown collections. [Pages CMS](https://pagescms.org/) edits them through `.pages.yml`. The design, Newsreader font, favicons, `og.png`, light and dark theme, and `noindex` preview come from the earlier static site.

The canonical origin is `https://ranchocordovanews.org`. This repository does not change DNS or Cloudflare zone settings.

## Build

```bash
npm install
npm run build
```

Cloudflare Pages:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |

`functions/` stays at the repository root. Pages deploys it beside `dist`. Do not move it into `dist`.

`public/_headers` and `public/_redirects` are copied into `dist` and apply on Pages. `/development/` and `/development` redirect to `/growth-housing/` with status 301.

## Launch checklist

The preview is `noindex` until you do this:

1. Remove `noindex`. In `src/layouts/Base.astro`, change the robots meta from `noindex, nofollow` to `index, follow`. In `public/_headers`, delete the `X-Robots-Tag: noindex, nofollow` line. Leave `robots.txt` as `Allow: /` so a crawler can read the site.
2. Remove the preview line. In `src/components/Footer.astro`, delete “This preview is not in search engines yet.”
3. Set the newsletter URL. In `site.config.mjs`, set `newsletter_action_url` to the ESP form endpoint. While it is empty, both forms say “Newsletter opens at launch” and stay disabled. The line on the form is: “Get the weekly Rancho Cordova public-record briefing when we launch.”
4. Set intake environment variables on the Cloudflare Pages project (see below), then redeploy. The Turnstile site key is baked in at build time, so set it before the build.
5. Search the repo for `[TO FILL:` and replace each marker. That includes the biography, photo, mailing address, disclosures, and any other staff.
6. Submit `https://ranchocordovanews.org/sitemap.xml` in Google Search Console and Bing Webmaster Tools after the site is public and `noindex` is gone.

## Environment variables

Do not commit secrets. `.env.example` lists the names. `.gitignore` ignores `.env`.

| Name | When | Purpose |
| --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Build | Public Turnstile site key. Empty skips the widget. |
| `TURNSTILE_SECRET_KEY` | Request | Turnstile secret. Empty skips verification. |
| `RESEND_API_KEY` | Request | Resend API key, or a bearer token for a compatible endpoint. |
| `RESEND_API_URL` | Request | Optional. Defaults to `https://api.resend.com/emails`. |
| `INTAKE_FROM` | Request | Verified from address, such as `Rancho Cordova News <news@ranchocordovanews.org>`. |
| `INTAKE_TO` | Request | Destination. Defaults to `news@ranchocordovanews.org`. |

Tips (`/tips/`) and press releases (`/press-releases/`) POST to `/api/submit` (`functions/api/submit.js`). The function checks the fields, drops a filled honeypot, checks Turnstile when the secret is set, and sends mail when `RESEND_API_KEY` and `INTAKE_FROM` are both set. Otherwise it tells the visitor that intake is not open yet and to email `news@ranchocordovanews.org`.

`newsletter_action_url` and the sponsor rates live in `site.config.mjs`, not in these variables. An empty sponsor `rate` is shown as “Rate on request”. Do not invent a price.

## Site settings

`site.config.mjs` is the only settings file: name, city, newsroom email, founder email, canonical origin, mailing address, newsletter endpoint, sponsor rates, desks, and neighborhoods.

## Pages CMS

1. In Pages CMS, connect this repository and set the configuration file to `.pages.yml` at the repository root.
2. Media uploads go to `public/uploads` and are stored in content as `/uploads/...`.
3. Collections:
   - **Stories** — `src/content/stories`. Desk, label, and neighborhoods are dropdowns. `draft: true` is not built.
   - **Authors** — `src/content/authors`.
   - **Community posts** — `src/content/community`. Drafts are not built.
   - **Records projects** — `src/content/records`. The tracker is empty until you add a file. The page shows “Project tracker coming soon” while it is empty.
4. One example story ships as a draft: `src/content/stories/example-story.md`. It is marked EXAMPLE. Leave `draft: true`, or delete it, before launch. Publishing it would put an example on the site.
5. Commit from Pages CMS to the branch Pages builds. Cloudflare Pages builds on that push.

Dropdown values are copied in `.pages.yml` and `site.config.mjs`. If you add a neighborhood or a desk, add it in both places.

## What a story shows

A published story shows the dateline `RANCHO CORDOVA, Calif.`, the label, the author, dates, and a Public Record box when the front matter has a source title, source ID, direct link, or an action / comment deadline (date, time, and location or Zoom link). The box is omitted when those fields are empty. `NewsArticle` JSON-LD includes the author, `datePublished`, `dateModified`, and the publisher. `NewsMediaOrganization` is on every page.

## Local preview

```bash
npm run dev
```

Open the printed localhost address. Root-relative files do not load from `file://`.

The theme follows the system until a visitor chooses Light or Dark. The choice is stored in `localStorage`. A small script in the document head applies it before the page paints.

## Font

The nameplate and text are set in [Newsreader](https://github.com/productiontype/newsreader), designed by Production Type and licensed under the SIL Open Font License. See `public/fonts/OFL.txt`.
