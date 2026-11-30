# Erwin Wijaya (`0xTappen`) — Portfolio V2

Personal portfolio and technical CTF/security publication built with **Astro**, **TypeScript**, **Tailwind CSS v4**, and **MDX**, designed in **Adaptive Editorial Neo-Brutalism** (Warm Cream `#FFF5E6`, Charcoal `#181818`, Vibrant Orange `#FF6B35`).

## Tech Stack

- **Framework:** Astro 5 (static output)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`)
- **Content:** Astro Content Collections + MDX (`remark-gfm`, `remark-math`, `rehype-katex`, Shiki dual-theme)
- **Typography:** Self-hosted `@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`
- **Search:** Build-time `/search-index.json` + Fuse.js Command Palette (`Ctrl/Cmd + K`)
- **Deployment:** GitHub Actions → GitHub Pages

## Prerequisites

- **Node.js:** 22 LTS (or >= 20)
- **npm:** 10+

## Local Development

```bash
npm ci
npm run dev
```

## Verification & Build Commands

```bash
npm run check             # Astro + TypeScript diagnostics
npm run test              # Unit tests (node --test)
npm run verify:migration  # Verify parity against migration-manifest.json
npm run build             # Build static site into dist/
npm run verify:build      # Validate dist/ routes, feeds, assets, and domains
npm run preview           # Preview built dist/ locally
```

To test a root base path (`/`) locally:

```bash
SITE_BASE=/ npm run build
```

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/                        # Favicons, logo, avatar, and blog post images
├── scripts/                       # Audit, migration parity, and dist verification scripts
├── src/
│   ├── components/                # Layout (Navbar, Footer, ThemeToggle) & shared UI
│   ├── content/blog/[slug]/       # MDX articles (blog.mdx)
│   ├── data/portfolio.ts          # Single source of truth for profile, skills, projects, experience
│   ├── layouts/                   # BaseLayout & ArticleLayout
│   ├── lib/                       # Blog queries, base-aware URL helpers, SEO JSON-LD
│   ├── pages/                     # Static routes, RSS, sitemap, robots, 404, search index
│   ├── scripts/                   # Theme, navigation, and command palette scripts
│   ├── sections/                  # Homepage editorial sections
│   └── styles/                    # Design tokens, global styles, and article prose styles
├── tests/                         # Automated tests
├── astro.config.mjs               # Site URL, base path, MDX, Shiki, and Tailwind config
└── migration-manifest.json        # Pinned legacy baseline manifest
```

## Editing Content

### Profile, Skills, Projects, Experience

Edit `src/data/portfolio.ts`. All homepage sections, footer links, and SEO metadata read from this file.

### Adding a Blog Post

1. Create a folder `src/content/blog/<your-slug>/blog.mdx`.
2. Add frontmatter:

```yaml
---
title: "Post Title"
date: 2026-01-15
tags: ["ctf", "web", "writeup"]
summary: "Concise summary of the article."
image: "/blog/your-folder/cover.png" # optional, stored under public/
author: "Erwin Wijaya"               # optional
draft: false                         # set true to exclude from production build
featured: false                      # set true to show in Featured tab
---
```

3. Run `npm run check && npm run build`.

## GitHub Pages Deployment

The included `.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages on pushes to `main` or manual dispatch.

1. In your GitHub repository, go to **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. The workflow automatically uses `actions/configure-pages` to inject `SITE_URL` and `SITE_BASE` (defaulting to `https://0xtappen.github.io/0xTappen/` for repository `0xTappen/0xTappen`, or `/` if deployed to `0xTappen.github.io`).

## Troubleshooting

- **Broken images or CSS on subpath:** Always wrap internal routes with `routeUrl()` and public asset paths with `withBase()` from `src/lib/urls.ts`.
- **404 on GitHub Pages:** Ensure `trailingSlash: 'always'` is preserved in `astro.config.mjs` and `404.astro` builds `dist/404.html`.
