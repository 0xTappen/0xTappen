import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const manifestPath = path.join(ROOT, 'migration-manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error('Missing migration-manifest.json');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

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

let failures = 0;

for (const expected of manifest.articles) {
  const targetFile = path.join(ROOT, expected.sourcePath);
  if (!fs.existsSync(targetFile)) {
    console.error(`[FAIL] Missing migrated article: ${expected.sourcePath}`);
    failures++;
    continue;
  }

  const raw = fs.readFileSync(targetFile, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const actualHash = sha256(body.replace(/\r\n/g, '\n').trim());

  if (actualHash !== expected.bodySha256) {
    console.error(`[FAIL] Body hash mismatch for ${expected.slug}`);
    failures++;
  }

  if (data.title !== expected.frontmatter.title) {
    console.error(`[FAIL] Title mismatch for ${expected.slug}: "${data.title}" != "${expected.frontmatter.title}"`);
    failures++;
  }

  if (Boolean(data.draft) !== Boolean(expected.draft)) {
    console.error(`[FAIL] Draft status mismatch for ${expected.slug}`);
    failures++;
  }

  for (const imgRef of expected.imageRefs) {
    if (imgRef.startsWith('/')) {
      const assetPath = path.join(ROOT, 'public', imgRef.slice(1));
      if (!fs.existsSync(assetPath)) {
        console.error(`[FAIL] Missing referenced image for ${expected.slug}: ${imgRef}`);
        failures++;
      }
    }
  }
}

// Verify portfolio data records exist
const portfolioTs = fs.readFileSync(path.join(ROOT, 'src/data/portfolio.ts'), 'utf8');
for (const requiredSymbol of [
  'Website HIMPENAS (ITSB)',
  'Native CTF Platform',
  'Caesar Cipher CLI',
  'GZCTF Discord Webhooks',
  'Universitas Teknokrat Indonesia',
  'SMKN 1 Bandar Lampung',
  'Telkom Akses Lampung',
  'Tenesys',
  'LaosCTF 2025',
  'randomwinz37@gmail.com',
]) {
  if (!portfolioTs.includes(requiredSymbol)) {
    console.error(`[FAIL] Missing expected portfolio record: ${requiredSymbol}`);
    failures++;
  }
}

if (failures > 0) {
  console.error(`Migration verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(
  `Migration parity verified: ${manifest.articles.length} articles (exact SHA-256 body match), all referenced assets, and core portfolio records intact.`
);
