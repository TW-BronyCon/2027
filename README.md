# Taiwan BronyCon · Summer 2027

A bilingual Nuxt 4 teaser. Traditional Chinese is the default (`/`); English
is at `/en`. Both routes are prerendered.

## Local development

Use Node.js 26, as pinned in [`.node-version`](.node-version).

```sh
npm ci
npm run dev
```

To use a local origin in social share tags, copy [`.env.example`](.env.example)
to `.env`. The local `.env` is ignored by Git.

To build and preview the static site:

```sh
npm run build
npx serve .output/public
```

## Production: GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) deploys only this repo to
`https://twbronycon.org/2027/`, including its own `404.html` and sitemap. The
organization Pages repository `TW-BronyCon/tw-bronycon.github.io` owns the
custom domain, root redirect, and sitemap index. `TW-BronyCon/2026` deploys
the archive independently at `/2026/` from its `deploy/year-path` branch.

Nuxt Sitemap prerenders `/sitemap.xml` for the `/2027/` production build only.

The 2027 error page offers direct links to both language homepages and does
not redirect automatically.

The latest event provides the social share metadata in both locales and a
dedicated share card with the 2027 logo, mascot and Taipei skyline at
`/2027/og-2027.png`. With `NUXT_PUBLIC_SITE_ORIGIN` unset or empty, share
metadata uses the production `/2027/` URLs even in a root-path preview build.
Set an origin to use it with `NUXT_APP_BASE_URL` when building share URLs:

```sh
NUXT_PUBLIC_SITE_ORIGIN=https://twbronycon.org NUXT_APP_BASE_URL=/2027/ npm run build
```

`NUXT_PUBLIC_SITE_ORIGIN` takes an origin only (scheme and host, with no
path); `NUXT_APP_BASE_URL` sets the path. These settings do not change the
separate `NUXT_I18N_BASE_URL` setting for canonical and alternate links, or
the sitemap policy.

Production `/2027/` builds use the same Google tag as `/2026/`; root-path
preview builds do not load it. The apex HTTP redirect does not execute
analytics, so a visit through `/` is counted on the destination page rather
than counted twice.

## Previews: Cloudflare Workers

In **Workers & Pages → twbc-2027-preview → Settings → Build**, set the build
command to `npm run build` for the primary branch and branch previews. Use
`npx wrangler deploy` as the deploy command and `npx wrangler preview` as
the Preview command. Branch previews require Wrangler 4.135.0 or later.

`NUXT_PUBLIC_SITE_ORIGIN` is optional. Leave it unset to use the production
`/2027/` share URLs, or set it as a plain build variable under
[**Build variables and secrets**](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#build-variables-and-secrets)
if you want preview-specific share URLs:

- For the primary branch's Worker deployment, use
  `https://twbc-2027-preview.twbc.workers.dev`.
- For a branch preview, use that branch's [stable Preview URL](https://developers.cloudflare.com/workers/previews/#urls)
  as the origin, without a path. Set it in that Preview's build settings
  rather than using one branch's URL for all previews. If its URL is not
  known yet, copy it from the first deployment and rebuild with the variable.

Leave `NUXT_APP_BASE_URL` unset or set it to `/` for Workers Builds. Share
URLs are written into the static HTML before deploy; Workers Builds does not
provide a default variable with the Preview URL. Setting a Worker runtime
variable or secret cannot change the HTML. The [Wrangler configuration](wrangler.jsonc)
serves `.output/public` without runtime bindings. No `.env` is needed in CI.

Keep the old Cloudflare Pages site available until the Worker serves both
locales and its 404 page. This migration does not change GitHub Pages.

## Mane Roster

The [Mane Roster contract](docs/crew-directory.md) defines how annual sites adopt
reviewed rosters and versioned portraits without querying Discord at build time.
This teaser does not have a crew page.

## Announcement copy

Edit `i18n/locales/en/announcement.json` and
`i18n/locales/zh-TW/announcement.json`. The logo is the page heading, with
`announcement.logoAlt` as its accessible name. `announcement.title` sets the
search result and social card title.

The site-wide backdrop uses WebP exports in `public/background/` from the
shared artboard in `public/assets/`. Scrolling zooms toward Taipei while the
mascot shrinks toward the lower left and comes to rest on the rainbow road.
Short pages show that final composition without motion, as do browsers without
scroll animation support and visitors who prefer reduced motion.

Google Sheets is not connected. A future build-time sync can map one row per
locale (`locale`, `title`, `description`) into these files before the build.
Escape Vue I18n message syntax in cell values and keep any credentials in
GitHub Actions secrets. Publishing sheet edits requires a rebuild and deploy.
