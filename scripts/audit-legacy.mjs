import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const LEGACY_DIR = path.resolve('e:/Github/legacy-portfolio');
const TARGET_MANIFEST = path.resolve('e:/Github/0xTappen/migration-manifest.json');

function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex');
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const yamlText = match[1];
  const body = match[2];
  const data = {};
  for (const line of yamlText.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if (val === 'true') val = true;
    else if (val === 'false') val = false;
    else if (val.startsWith('[') && val.endsWith(']')) {
      try {
        val = JSON.parse(val.replace(/'/g, '"'));
      } catch {
        val = val
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
      }
    } else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return { data, body };
}

function walkFiles(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full, baseDir));
    else results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
  }
  return results;
}

const commitSha = execSync(`git -C "${LEGACY_DIR}" rev-parse HEAD`, { encoding: 'utf8' }).trim();
const blogDir = path.join(LEGACY_DIR, 'src/content/blog');
const slugs = fs.readdirSync(blogDir).filter((d) => fs.existsSync(path.join(blogDir, d, 'blog.mdx')));

const articles = slugs.map((slug) => {
  const filePath = path.join(blogDir, slug, 'blog.mdx');
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const imageRefs = [];
  if (typeof data.image === 'string' && data.image) imageRefs.push(data.image);
  for (const m of body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) imageRefs.push(m[1]);
  for (const m of body.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) imageRefs.push(m[1]);
  for (const m of body.matchAll(/<Image[^>]+src=["']([^"']+)["']/gi)) imageRefs.push(m[1]);

  const jsxTags = [...new Set([...body.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)].map((m) => m[1]))];
  const hasMath = /\$\$[\s\S]+?\$\$|\$[^$\n]+\$/.test(body);
  const headings = [...body.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => m[1].trim());

  return {
    slug,
    sourcePath: `src/content/blog/${slug}/blog.mdx`,
    frontmatter: data,
    draft: Boolean(data.draft),
    featured: Boolean(data.featured),
    bodySha256: sha256(body.replace(/\r\n/g, '\n').trim()),
    bodyLength: body.length,
    imageRefs: [...new Set(imageRefs)],
    jsxTags,
    hasMath,
    headingCount: headings.length,
  };
});

const publicAssets = walkFiles(path.join(LEGACY_DIR, 'public'));

const manifest = {
  auditedAt: new Date().toISOString(),
  sourceRepo: 'https://github.com/0xTappen/erwinwijaya.site',
  sourceBranch: 'main',
  sourceCommit: commitSha,
  routes: {
    legacy: ['/', '/blog', '/blog/[slug]', '/tags'],
    target: ['/', '/blog/', '/blog/[slug]/', '/tags/', '/404.html', '/rss.xml', '/sitemap-index.xml', '/robots.txt'],
  },
  counts: {
    totalArticles: articles.length,
    publishedArticles: articles.filter((a) => !a.draft).length,
    draftArticles: articles.filter((a) => a.draft).length,
    featuredArticles: articles.filter((a) => !a.draft && a.featured).length,
    publicAssets: publicAssets.length,
  },
  articles,
  publicAssets,
};

fs.writeFileSync(TARGET_MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log('Audit complete:', JSON.stringify(manifest.counts, null, 2));
console.log('Articles:');
for (const a of articles) {
  console.log(` - ${a.slug} | draft=${a.draft} | featured=${a.featured} | date=${a.frontmatter.date} | tags=${JSON.stringify(a.frontmatter.tags)} | jsx=${JSON.stringify(a.jsxTags)} | math=${a.hasMath} | imgs=${JSON.stringify(a.imageRefs)}`);
}
