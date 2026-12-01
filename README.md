# Kinovna — website

Presentation site for Kinovna. SvelteKit 3 + Svelte 5, fully prerendered (`adapter-static`),
in five languages: `/en/`, `/cs/`, `/sk/`, `/de/`, `/hu/`. The root page redirects to the
visitor's language (saved choice first, then the browser language, otherwise English).

## Commands

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # static site in build/
pnpm preview      # serve build/
pnpm check        # svelte-check
pnpm posters      # re-download the poster images (rarely needed)
```

## Deploy

`bash scripts/deploy.sh` builds for https://kinovna.com and copies the files to
`/www/kinovna.com` on 51.75.55.4 (nginx, `/etc/nginx/conf.d/kinovna.com.conf`, Let's Encrypt via
certbot, behind Cloudflare). It only adds and overwrites files, nothing is deleted.

## Build-time data

- **Latest release** — fetched from the GitHub API of `Kinovna/kinovna-releases` during the
  build; version, date, file names, sizes and download links come from it. If the API is not
  reachable (rate limit), `src/lib/server/release-fallback.json` is used. Rebuild after every
  client release. `GITHUB_TOKEN` raises the API limit in CI.
- **Asset matching** — `src/lib/platforms.ts` maps release assets to download rows by file name.
- `SITE_URL` (e.g. `https://kinovna.example`) adds canonical, `hreflang` and `og:image` links.
- `BASE_PATH` (e.g. `/website`) when the site is not served from the domain root.

## Texts

`src/lib/i18n/en.ts` is the source; `cs`, `sk`, `de`, `hu` are typed against it, so a missing
key fails `pnpm check`. Numbers, sizes, dates and durations go through `Intl` with the page
locale. Czech and Slovak use *ty*, German *du*, Hungarian *te*, as the apps do.

## Images

The library screenshot is an HTML recreation of the app with **public-domain** film posters
from Wikimedia Commons (`scripts/fetch-posters.mjs` checks the licence of each file and writes
`src/lib/posters.json` with the source pages). Brand assets (`static/favicon.svg`, `og.png`,
`icon-512.png`) come from `kinovna-sdk/brand`.
