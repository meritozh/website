# Project overview

This is 溥心 / PU XIN's content-first personal website. It includes Posts, Projects, Notes, Collections, global search, RSS, sitemap, and a 404 page. The overview references only the information architecture of `void-zero.me/blog/`; the visual direction is a quiet, book-like single column (680px measure) where every page shares the same left edge. Klein blue (`#002fa7`) is the only accent color and must stay: it marks the brand, the current nav item, home section labels, links, focus, and selection. Everything else is ink, one muted gray, and hairline dividers used only between major blocks. Avoid decorative numbering, English eyebrow labels, badges, cards, and `↗` on internal links (`↗` marks external links only). Serif type is reserved for page and article titles; everything else uses the system sans stack.

The content is intentionally small and specific. Do not add fictional projects, generic diary entries, marketing sections, or filler copy. New entries should contain concrete implementation details, real references, or personally useful records. The domain and email in `src/site.ts` remain placeholders until the owner confirms them.

# Stack and commands

- Astro 7, TypeScript, React 19 islands, Base UI, and plain CSS.
- Markdown content is managed and validated through Astro Content Collections.
- No Tailwind, CSS-in-JS, database, CMS, or runtime server is required.

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 8000
npm run check
npm run build
npm run preview
```

`npm run check` must report no errors or warnings. `npm run build` generates the static deployable site in `dist/`. There is no separate automated test runner.

# Code organization and style

- `src/site.ts`: shared identity and contact placeholders.
- `src/content.config.ts`: Zod schemas for the four content collections.
- `content/{posts,projects,notes,collections}/`: Markdown entries, kept at the project root beside `src/`. The collection schemas stay in `src/content.config.ts` because Astro only loads that file from `src/`.
- `src/pages/`: list pages, dynamic entry routes, 404, and RSS.
- `src/layouts/BaseLayout.astro`: SEO, shared shell, search index, and global behavior.
- `src/components/`: static Astro UI. `EntryRow.astro` is the single list-row pattern (date column, title, optional description and aside) used by every list; `PageHeader.astro` and `Pager.astro` are shared by list and detail pages.
- `src/components/react/`: hydrated Base UI interactions only (search dialog, and post category tabs that render only when posts span two or more categories).
- `src/styles/global.css`: the only stylesheet: tokens (colors, type scale, measure), base, layout, lists, prose, dialog, and responsive rules.
- `src/utils/`: formatting, year grouping, `withBase` (base-path-aware internal URLs), and shared TypeScript types.
- `.github/workflows/deploy.yml`: CI that checks and builds every push and publishes `main` to GitHub Pages.
- `public/`: static public assets.

Keep content and ordinary UI static in Astro. Add React only for interaction that requires client state. Base UI is unstyled; use its documented component anatomy and data attributes with the existing CSS system. Wrap every root-relative internal URL (links, assets, search index, RSS) in `withBase()` from `src/utils/url.ts`; the site is served under a base path on GitHub Pages, so a bare `href="/posts/"` breaks in production. `EntryRow` and `Pager` already apply it to their `href` props. Use the existing tokens in `global.css` instead of new one-off sizes or grays. Current breakpoints are 1120px (article table of contents appears in the right margin) and 640px (mobile). Do not add external font or image dependencies without a requirement.

# Testing and deployment

Run `npm run check` and `npm run build` after changes. Verify real browser rendering at desktop and mobile widths, all content routes, internal links, search, post filters (when shown), keyboard dismissal/focus behavior, and reduced motion. Pushing to `main` deploys to GitHub Pages (`https://meritozh.github.io/website/`) through `.github/workflows/deploy.yml`; pushes to other branches only run check and build. CI passes `SITE_URL` and `BASE_PATH` from `actions/configure-pages`, and `astro.config.mjs` falls back to `https://puxin.me` at `/` locally. To reproduce the Pages build locally, run `SITE_URL=https://meritozh.github.io BASE_PATH=/website npm run build`. If a custom domain is added in the repository's Pages settings, the base path becomes `/` automatically; also update `src/site.ts`.

# Security considerations

There are no credentials, data-collection forms, analytics, or dynamic APIs. External links open with `rel="noreferrer"`. Do not introduce secrets into content or client-side search data. The search index contains only public entry metadata.
