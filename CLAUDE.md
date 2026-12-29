# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Company website for **App Deco Studio** — an iOS/indie app development studio. Currently being migrated from a static HTML/CSS site to Next.js. Will also host an iOS/indie dev blog.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production (static export → out/)
npm run lint     # Run ESLint
npm start        # Serve production build
```

No test suite is configured yet.

## Architecture

**Static export:** `next.config.ts` sets `output: 'export'` and `images.unoptimized: true`, which means Next.js generates a fully static site into `out/`. There is no server-side rendering — avoid features that require a Node.js server (server actions, API routes, etc.).

**Routing:** Uses the Next.js App Router (`app/` directory):
- `/` → `app/page.tsx` — landing page with Hero, About, Apps, Blog, Contact sections
- `/blog` → `app/blog/page.tsx` — full post listing
- `/blog/[slug]` → `app/blog/[slug]/page.tsx` — individual post (uses `generateStaticParams`)

**Components:** Shared components live in `components/`:
- `Nav.tsx` — client component with hamburger menu for mobile
- `AppCard.tsx`, `BlogCard.tsx`, `Footer.tsx` — server components

**Blog:** Posts are Markdown files in `content/posts/` with YAML frontmatter (`title`, `date`, `description`, `author`, `tags`). `lib/posts.ts` provides `getAllPosts()` and `getPostBySlug()` using `gray-matter`. Note: `gray-matter` parses YAML dates as `Date` objects — `toDateString()` in `lib/posts.ts` normalises them to `YYYY-MM-DD` strings. Blog posts render via `react-markdown` + `remark-gfm` + `rehype-raw`. Prose styling is via the `.blog-content` class in `globals.css`.

**App list:** `public/apps.json` is served at `https://appdeco.ca/apps.json`, a machine-readable list of the studio's apps. It's separate from `lib/apps.ts`, which feeds the site's own pages, and Sunwise is left out of it on purpose. Each entry in `apps` has:
- `id` — the app's bundle identifier, unique in the file
- `name`
- `subtitle` — one plain line in English on what the app does (not the App Store subtitle)
- `localizedSubtitles` — that line in other languages, keyed by language code. When you change a `subtitle`, change its translations too
- `iconURL` — `https://appdeco.ca/images/apps/<app>-<n>.png`
- `appStoreID` — a number, not a string

The icons are in `public/images/apps/`: the App Store icon at 192 × 192 px, square and opaque. When an icon changes, add it under the next number (`soka-2.png`), point `iconURL` at it and leave the old file in place, because an icon already downloaded from a URL isn't downloaded again. `scripts/check-apps-json.mjs`, which `scripts/verify.sh` runs, checks the file.

**Styling:** Tailwind CSS v4 via PostCSS. Brand colors are defined in `@theme` in `app/globals.css`:
- `brand-dark` (`#15130e`) — background
- `brand-card` (`#1e1a10`) — card/section backgrounds
- `brand-cream` (`#f9eed3`) — body text
- `brand-gold` (`#987a2b`) — accents, CTAs
- `brand-gold-light` (`#b89540`) — hover states

**Font:** Poppins (400, 600) loaded via `next/font/google`, sets `--font-poppins` CSS variable. Referenced via `@theme inline` in `globals.css`.

**Deployment:** Firebase Hosting (`app-deco-studio` project). `firebase.json` points to `out/` with `cleanUrls: true`. Existing shortlink redirects (`/soka`, `/classifier`, `/ceramispace`, `/pokemon`) are preserved in `firebase.json`. GitHub Actions workflows in `.github/workflows/` handle PR previews and production deploys on merge to `main`.

**Path alias:** `@/*` maps to the repository root.
