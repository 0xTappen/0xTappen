# 0xTappen.github.io

Personal portfolio, DFIR notes, and CTF writeups built with [Astro](https://astro.build), Tailwind CSS, TypeScript, and MDX.

Live at: [https://0xtappen.github.io/](https://0xtappen.github.io/)

## Project Structure

```text
├── public/               # Static assets (images, favicons, logos)
├── src/
│   ├── components/       # UI, layout, and MDX components
│   ├── content/blog/     # MDX writeups and articles
│   ├── data/             # Portfolio profile, projects, and awards
│   ├── layouts/          # Base and article layouts
│   ├── pages/            # Routes, RSS feed, and search index
│   ├── sections/         # Homepage sections
│   └── styles/           # Global and prose styles
└── astro.config.mjs
```

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build production static site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run check` | Run Astro and TypeScript checks |

## Writing Posts

Add a new folder under `src/content/blog/<slug>/blog.mdx` with frontmatter (`title`, `date`, `tags`, `summary`) and optional `featured` / `draft` flags.
