import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('migration-manifest.json has valid baseline counts', () => {
  const manifest = JSON.parse(fs.readFileSync(path.resolve('migration-manifest.json'), 'utf8'));
  assert.equal(manifest.counts.totalArticles, 10);
  assert.equal(manifest.counts.publishedArticles, 10);
  assert.equal(manifest.counts.draftArticles, 0);
  assert.equal(manifest.counts.featuredArticles, 5);
  assert.ok(manifest.sourceCommit && manifest.sourceCommit.length === 40);
});

test('portfolio.ts does not contain dummyPosts or dead erwinwijaya.com email', () => {
  const src = fs.readFileSync(path.resolve('src/data/portfolio.ts'), 'utf8');
  assert.equal(src.includes('dummyPosts'), false);
  assert.equal(src.includes('erwinwijaya.com'), false);
  assert.equal(src.includes('randomwinz37@gmail.com'), true);
});
