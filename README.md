# Sanity + Weglot starter

A Next.js website powered by Sanity and translated by Weglot. Your editors write in one language in Sanity, and every page is served in all your languages, each on its own URL with hreflang tags.

Live demo: https://sanity-weglot-starter.vercel.app (English), [/fr](https://sanity-weglot-starter.vercel.app/fr), [/ja](https://sanity-weglot-starter.vercel.app/ja), [/ar](https://sanity-weglot-starter.vercel.app/ar) and more

## What you get

- Next.js 16 (App Router) with Sanity Studio embedded at `/studio`
- Built on `@weglot/translate-react` 0.4, which handles per-language URLs and SEO natively
- A modern SaaS landing page (Vantelo, a fictional product) and a blog, all editable in Sanity: hero, product preview, features, pricing with local currencies, blog posts
- A demo bar and a live "source vs translated" panel that show what Weglot does, to keep or remove
- [@weglot/translate-react](https://www.weglot.com/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter): text in your code is translated at build time, Sanity content at request time
- One URL per language (`/`, `/fr`, `/es`...), hreflang tags, canonical URLs, `<html lang>` and a multilingual sitemap
- Languages read automatically from your Weglot project: add one in Weglot, rebuild, done
- A language switcher that changes the URL
- `npm run warm`, to translate new Sanity content before visitors and Google see it

No locale fields and no duplicate documents in Sanity.

## Requirements

- Node.js 22.12 or later (required by Sanity Studio)
- A Sanity project (free plan is fine)
- A Weglot 2.0 project and its key (starts with `pk_`). Its languages decide which languages the site is translated into. No account yet? [Create one here](https://auth.weglot.com/register/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter).

## Quick start

**The fastest way:** deploy it on Vercel in one click. Vercel asks for your keys during setup, with a link to create a free Weglot account.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fweglot%2Fsanity-weglot-starter&project-name=sanity-weglot-starter&env=WEGLOT_API_KEY%2CNEXT_PUBLIC_SANITY_PROJECT_ID%2CNEXT_PUBLIC_SANITY_DATASET%2CNEXT_PUBLIC_SITE_URL&envDescription=Your%20Weglot%20project%20key%20%28starts%20with%20pk_%2C%20free%20account%20in%202%20minutes%29%2C%20your%20Sanity%20project%20ID%20and%20dataset%2C%20and%20your%20site%20URL.&envLink=https%3A%2F%2Fauth.weglot.com%2Fregister%2Freact%3Futm_source%3Dsanity_starter%26utm_medium%3Dreferral%26utm_campaign%3Dsanity_starter)

<!-- If this repository lives somewhere else than weglot/sanity-weglot-starter, update the repository-url in the button link. -->

**On your computer:**

```bash
npm install
cp .env.example .env
npm run dev
```

No Weglot key yet? `npm run dev` opens a setup page on http://localhost:3000: create a [free Weglot account](https://auth.weglot.com/register/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter), paste your project key, and the site starts.

Fill in `.env`:

| Variable | Where to find it |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | sanity.io/manage, your project |
| `NEXT_PUBLIC_SANITY_DATASET` | usually `production` |
| `WEGLOT_API_KEY` | Your Weglot project key, starts with `pk_` ([free account](https://auth.weglot.com/register/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter)). Or paste it in the setup page |
| `NEXT_PUBLIC_SITE_URL` | your public URL (used for hreflang and the sitemap) |
| `SANITY_API_TOKEN` | optional, an Editor token, only to load the demo content |

Load the demo content (optional), then start:

```bash
npm run seed
npm run dev
```

Open http://localhost:3000, http://localhost:3000/fr and http://localhost:3000/studio.

To use the Studio on your live site, add your site URL in Sanity under API > CORS origins, with "Allow credentials" checked.

## How translation works

| Text | How it is translated | Where |
| --- | --- | --- |
| Text written in your components (menus, buttons, footer) | At build time by the Weglot plugin | `next.config.ts` |
| Sanity content (titles, rich text, SEO fields) | At request time with `tDynamic`, `tDynamicAll`, `tDynamicHtml` | `app/[locale]/**/page.tsx` |

Rich text (Portable Text) is converted to HTML with `@portabletext/to-html`, then translated with `tDynamicHtml`.

### New content: run `npm run warm`

The first time a new Sanity text is requested, Weglot translates it on the fly. Short texts come back translated straight away. A long text can take a few seconds, so its first one or two views may show the original language. After that, the translation is kept in memory and pages are fast.

To make sure nobody (including Google) sees an untranslated page, run this after publishing new content:

```bash
npm run warm                                   # your local site
SITE_URL=https://your-site.com npm run warm    # your live site
```

It opens every page of the sitemap in every language, three times, five seconds apart. On our demo, an article of about 100 words was translated on the third view.

## How per-language URLs work

Weglot does it, with one setting in `next.config.ts`: `localePersistence: { type: "path" }`.

1. Pages live under `app/[locale]/`. Weglot serves the original language at `/blog` and French at `/fr/blog`. `/en/blog` redirects to `/blog`, and an unknown language (`/xx`) is a 404.
2. Weglot adds a canonical URL and hreflang tags to every page, blog posts included.
3. `app/[locale]/layout.tsx` sets `<html lang>` and `dir`, and reads the site URL from `NEXT_PUBLIC_SITE_URL`.
4. `LocalizedLink` (Weglot's `Link`) keeps links in the current language, and `LanguageMenu` changes the URL.
5. `app/sitemap.ts` lists every page in every language with Weglot's `getSitemapEntries`.

The Sanity Studio stays outside the language routes thanks to a small rewrite in `next.config.ts`. Without it, `/studio` would be a 404. Keep it.

### Languages are automatic

The starter reads the original language and the translation languages from your Weglot project when it builds. There is nothing to change in the code:

- To add or remove a language, change it in your Weglot 2.0 project, then rebuild (or redeploy on Vercel).
- The original language is served at `/`, each translation at `/<code>` (for example `/fr`, `/de`, `/br`).
- The language switcher shows each language in its own name ("Français", "Deutsch", "Português (Brasil)").
- Weglot codes that differ from the web standard (`br`, `tw`, `zh`, `no`) are converted for `<html lang>` and price and date formats. Right-to-left languages such as Arabic get `<html dir="rtl">`.
- Note: the hreflang tags use the Weglot codes as they are. For `br`, `tw`, `zh` and `no`, check them in Google Search Console.

To force a list of languages instead, set `WEGLOT_LOCALES=en,fr,de` (original language first).

## Deploying on Vercel

Use the **Deploy with Vercel** button above, or:

1. Import the repository in Vercel.
2. Add the environment variables from `.env`, except `SANITY_API_TOKEN`.
3. Deploy. If `WEGLOT_API_KEY` is missing or wrong, the build stops with a message that says how to fix it.

No special build setting is needed: the default Next.js build (Turbopack) now ships Weglot's translation files with your pages.

After publishing new content in Sanity, run `SITE_URL=https://your-site.com npm run warm`.

## Hosting elsewhere

Vercel is not required. The site needs a host that runs a Node.js server, because Sanity content is translated when a page is requested and per-language URLs are handled by the server.

| Host | Status |
| --- | --- |
| Vercel | Tested |
| Any Node.js server (your own server, Render, Railway, Docker) | Tested: `npm run build` then `npm start` |
| Netlify | Should work with the same settings as Vercel, not tested |
| Cloudflare (with the OpenNext adapter) | Possible, not tested |
| Static-only hosting (GitHub Pages, a storage bucket) | Not supported: no server, so no runtime translation and no per-language URLs |

Wherever you host it:

- Set the environment variables before the build. `WEGLOT_API_KEY` is needed at build time, because the languages are read from your Weglot project then.
- Add your site URL in Sanity under API > CORS origins to use the Studio.

## Good to know

- `@weglot/translate-react` is in preview.
- Static text inside a `.map()` loop may not be picked up at build time. Put it in a small component, as in `app/components/PostCard.tsx` and `app/components/PlanCard.tsx`, or wrap it in Weglot's `msg()`.
- The Weglot package installs `lmdb`, which ships a small compiled binary for your system. Keep `package-lock.json` in your repository so the version stays pinned.
- With Sanity Visual Editing, serve the source text in draft mode (see the [Weglot Sanity guide](https://developers.weglot.com/frameworks-and-ai/react/guides/sanity?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter)).
- The site's text, brand and content are a fictional demo. Replace them with your own.

## Links

- [Weglot React package](https://www.weglot.com/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter)
- [Weglot Sanity developer guide](https://developers.weglot.com/frameworks-and-ai/react/guides/sanity?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter)
- [Sanity documentation](https://www.sanity.io/docs)
