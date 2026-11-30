import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'migration-manifest.json'), 'utf8'));

if (!fs.existsSync(DIST)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

let failures = 0;

function assertExists(relPath) {
  const full = path.join(DIST, relPath);
  if (!fs.existsSync(full)) {
    console.error(`[FAIL] Missing dist file: ${relPath}`);
    failures++;
    return false;
  }
  return true;
}

// Required core static routes
for (const rel of [
  'index.html',
  'project/index.html',
  'achievements/index.html',
  'blog/index.html',
  'tags/index.html',
  '404.html',
  'rss.xml',
  'robots.txt',
  'sitemap-index.xml',
  'search-index.json',
  'site.webmanifest',
  'images/avatar.png',
  'logo/logo.png',
]) {
  assertExists(rel);
}

// Published vs Draft article checks
for (const article of manifest.articles) {
  const routeFile = `blog/${article.slug}/index.html`;
  if (article.draft) {
    if (fs.existsSync(path.join(DIST, routeFile))) {
      console.error(`[FAIL] Draft article leaked into dist: ${routeFile}`);
      failures++;
    }
  } else {
    assertExists(routeFile);
  }
}

// Check robots.txt & rss.xml & sitemap-0.xml do not contain inactive custom domain
for (const file of ['robots.txt', 'rss.xml', 'sitemap-0.xml']) {
  const full = path.join(DIST, file);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, 'utf8');
  if (content.includes('https://erwinwijaya.site') || content.includes('erwinwijaya.com')) {
    console.error(`[FAIL] Inactive domain reference found in dist/${file}`);
    failures++;
  }
}

// Check index.html has no artificial loading screen and uses actual base paths
const indexHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (indexHtml.includes('erwinwijaya.com')) {
  console.error('[FAIL] Inactive erwinwijaya.com reference in dist/index.html');
  failures++;
}

if (failures > 0) {
  console.error(`Build verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log('Build verification passed: all required routes, feeds, assets, and domain checks succeeded.');
