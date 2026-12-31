# Janani Gopal: Portfolio

Live at [janani-portfolio.netlify.app](https://janani-portfolio.netlify.app). Built with Next.js, TypeScript and plain CSS.

```bash
npm install
npm run dev
```

## Changing things

| What | Where |
| --- | --- |
| All text, projects, jobs, skills and artwork | `src/constants/constants.ts` |
| Colours, type and layout | `src/app/globals.css` |
| The painted night sky on the first screen | `src/components/NightSky.tsx`, `src/lib/brush.ts` |
| How projects are arranged | `LAYOUT` in `src/components/Work.tsx` |

## Search engines and visitor numbers

Both codes go in `src/lib/site.ts`; each stays off while empty. The steps for Google Search Console, Tag Manager and Analytics are in [docs/analytics-and-seo.md](docs/analytics-and-seo.md).

## Content

The blog at `/blog` is a coming-soon page. When the first post is ready, replace `src/app/blog/page.tsx`, remove its `robots` line so search engines list it, and add it to `src/app/sitemap.ts`.

Artwork (shown in the album, in the order listed) goes in `public/art/`, project pictures in `public/projectImage/covers/`. Add the file, then its entry with width and height. Setting `profile.resume` to a link shows the Resume button.

## Previous version

The first Vue site is in the git history (commit `dbdddd9`). A local `old-site/` copy is ignored by git; nothing uses it. Keep `public/service-worker.js`: it clears the offline cache that version left in visitors' browsers.
