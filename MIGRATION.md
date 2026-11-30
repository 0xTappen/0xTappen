# Migration Report — Erwin Wijaya (`0xTappen`) Portfolio V2

## 1. Source Baseline

- **Legacy Repository:** `https://github.com/0xTappen/erwinwijaya.site`
- **Branch:** `main`
- **Pinned Commit SHA:** `ef0f6f1c56b5db3f589a16caab602b111fead1b3`
- **Target Repository:** `https://github.com/0xTappen/0xTappen`
- **Machine-Readable Baseline:** `migration-manifest.json` (kept out of `dist/`).

## 2. Inventory & Parity Summary

| Category | Legacy Count | Migrated Count | Notes |
|---|---:|---:|---|
| Published Blog Articles | 10 | 10 | 100% SHA-256 body parity verified via `npm run verify:migration` |
| Draft Articles | 0 | 0 | Schema & loader enforce `draft !== true` exclusion from `dist/`, RSS, sitemap, and search index |
| Featured Articles | 5 | 5 | Preserved `featured: true` flag |
| Projects | 4 | 4 | Himpunan Web (ITSB), Native CTF Platform, Caesar Cipher CLI, GZCTF Discord Webhooks |
| Skills | 12 | 12 | Grouped into Frontend (5), Backend & Languages (4), Infrastructure (3); Next.js retained as a skill |
| Education | 2 | 2 | Universitas Teknokrat Indonesia, SMKN 1 Bandar Lampung |
| Internships | 1 | 1 | Telkom Akses Lampung |
| Organizations | 4 | 4 | Tenesys, Programming Teknokrat, Basketball Extracurricular, OSIS |
| Achievements | 4 | 4 | LaosCTF 2025, HUT Pesawaran 2025, Gematik Teknokrat 2024, LKS Lampung 2023 |
| Real Public Assets | 14 | 14 | Favicons, logo, and all 6 blog post images + local avatar (`/images/avatar.png`) |

## 3. Route Mapping

| Legacy Route | New Astro Route | Notes |
|---|---|---|
| `/` | `/` (`dist/index.html`) | Adaptive Editorial Neo-Brutalist homepage; 2.6s artificial loading screen removed |
| `/blog` | `/blog/` (`dist/blog/index.html`) | Static HTML + URL-driven All/Featured/Recent tabs, search, tag filter, pagination (6/page) |
| `/blog/[slug]` | `/blog/[slug]/` (`dist/blog/<slug>/index.html`) | Pre-rendered static HTML for all 10 published slugs |
| `/tags` | `/tags/` (`dist/tags/index.html`) | Tag directory with search, top 5 tags, counts, and `/blog/?tag=<key>` filtering |
| *(none)* | `/404.html`, `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, `/search-index.json`, `/site.webmanifest` | Added for static GitHub Pages discovery and client search |

## 4. Dependency Replacements

| Legacy Dependency / Pattern | New Implementation | Reason |
|---|---|---|
| Next.js 16 + React 19 + `next-mdx-remote` | Astro 5 + `@astrojs/mdx` + Content Collections | Zero-runtime static HTML, native MDX compilation |
| `framer-motion` + `lenis` + `LoadingScreen.tsx` | CSS transitions + `prefers-reduced-motion` | Removed artificial 2.6s delay and heavy JS hydration |
| `next-themes` | Inline pre-paint script + `src/scripts/theme.ts` | Zero-flash Light / Dark / System preference |
| `next-sitemap` | `@astrojs/sitemap` + `src/pages/robots.txt.ts` | Base-aware static sitemap & robots |
| `feed` | `@astrojs/rss` (`src/pages/rss.xml.ts`) | Native Astro RSS feed |
| `rehype-prism-plus` + `shiki` | Astro built-in Shiki dual-theme (`github-light` / `github-dark`) | Automatic light/dark syntax highlighting |
| `react-icons` + `lucide-react` | `simple-icons` + `lucide-static` SVG paths (`Icon.astro`) | Zero React runtime overhead |
| `next/font/google` (`Inter`) | Local `@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono` | Self-hosted WOFF2 fonts with zero external font dependency |

## 5. Conflicts Resolved & Obsolete Features Removed

1. **Conflicting Contact & Social URLs:**
   - Legacy `blog/page-client.tsx` and `tags/tags-client.tsx` footers hardcoded `mailto:contact@erwinwijaya.com` and `https://linkedin.com/in/erwinwijaya`.
   - `src/data/portfolio.ts` held `erwinwijaya6510@gmail.com` and `https://id.linkedin.com/in/erwin-wijaya-b68b112999`.
   - **Resolution:** Centralized all contact/social links in `src/data/portfolio.ts` using `erwinwijaya6510@gmail.com` and `https://id.linkedin.com/in/erwin-wijaya-b68b112999`, and updated `Hero.astro` email link to include `mailto:`.
2. **Inactive Custom Domain (`erwinwijaya.site` / `erwinwijaya.com`):**
   - Removed `https://erwinwijaya.site` from `next-sitemap.config.js` and replaced with dynamic `SITE_URL` + `SITE_BASE` in `astro.config.mjs`.
3. **Dummy Data Removal:**
   - Excluded `dummyPosts` from `src/data/portfolio.ts`. Latest Posts now reads directly from `getPublishedPosts()`.
4. **Unfiltered Tag Links:**
   - Legacy `/tags` cards all linked to `/blog` without filtering. Now every tag links to `/blog/?tag=<normalized-key>` and filters accurately.
5. **Dead Legal Links:**
   - Removed placeholder `Privacy`, `Terms`, and `Sitemap` links that pointed to `#home` or `/`.
6. **Boilerplate Assets Excluded:**
   - Excluded unused Next.js starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `window.svg`).

## 6. Verification Results & Limitations

- `npm run check` (`astro check && tsc --noEmit`): **Passed** (0 errors, 0 warnings, 0 hints across 35 files).
- `npm run test` (`node --test tests/*.test.mjs`): **Passed** (2/2 tests).
- `npm run verify:migration`: **Passed** (10/10 articles exact SHA-256 body match, all referenced assets & portfolio records verified).
- `npm run build` & `npm run verify:build`: **Passed** for both `SITE_BASE=/` and default `SITE_BASE=/0xTappen/` (14 static pages + feeds/manifests).
- **Unverified / Blocked:**
  - Live browser visual/responsive/keyboard/Lighthouse verification could not run because Chrome DevTools remote debugging (`DevToolsActivePort`) was not active in this environment.
  - Legacy Vercel URL (`https://web-portofolio-git-main-rommels-projects-34163fea.vercel.app/`) was not inspected due to Vercel SSO protection; all content was audited directly from the authoritative GitHub repository.
