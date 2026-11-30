import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export interface TagInfo {
  key: string;
  label: string;
  count: number;
  posts: BlogEntry[];
}

export const PAGE_SIZE = 6;

export function normalizeTagKey(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';
  // Strip fenced code blocks from word count weight slightly, keep prose + code balanced
  const withoutCode = body.replace(/```[\s\S]*?```/g, ' ');
  const proseWords = withoutCode.trim().split(/\s+/).filter(Boolean).length;
  const codeBlocks = (body.match(/```[\s\S]*?```/g) || []).length;
  const minutes = Math.max(1, Math.ceil((proseWords + codeBlocks * 25) / 200));
  return `${minutes} min read`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function getPublishedPosts(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', ({ data }) => !data.draft);

  // Enforce unique slugs (case-insensitive check for case-insensitive filesystems)
  const seen = new Set<string>();
  for (const entry of entries) {
    const key = entry.id.toLowerCase();
    if (seen.has(key)) {
      throw new Error(`Duplicate blog slug detected: "${entry.id}"`);
    }
    seen.add(key);
  }

  return entries.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

export function getAllTagsFromPosts(posts: BlogEntry[]): TagInfo[] {
  const map = new Map<string, { labels: Map<string, number>; posts: BlogEntry[] }>();

  for (const post of posts) {
    const seenInPost = new Set<string>();
    for (const rawTag of post.data.tags) {
      const key = normalizeTagKey(rawTag);
      if (!key || seenInPost.has(key)) continue;
      seenInPost.add(key);

      let entry = map.get(key);
      if (!entry) {
        entry = { labels: new Map(), posts: [] };
        map.set(key, entry);
      }
      entry.labels.set(rawTag, (entry.labels.get(rawTag) || 0) + 1);
      entry.posts.push(post);
    }
  }

  return [...map.entries()]
    .map(([key, value]) => {
      // Pick most frequent original casing, tie-break alphabetically
      const label = [...value.labels.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
      return {
        key,
        label,
        count: value.posts.length,
        posts: value.posts,
      };
    })
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function getRelatedPosts(current: BlogEntry, allPosts: BlogEntry[], limit = 3): BlogEntry[] {
  const currentTags = new Set(current.data.tags.map(normalizeTagKey));

  return allPosts
    .filter((p) => p.id !== current.id)
    .map((post) => {
      const shared = post.data.tags.reduce(
        (acc, t) => (currentTags.has(normalizeTagKey(t)) ? acc + 1 : acc),
        0
      );
      return { post, shared };
    })
    .filter((item) => item.shared > 0)
    .sort((a, b) => {
      if (b.shared !== a.shared) return b.shared - a.shared;
      const dateDiff = b.post.data.date.getTime() - a.post.data.date.getTime();
      if (dateDiff !== 0) return dateDiff;
      return a.post.id.localeCompare(b.post.id);
    })
    .slice(0, limit)
    .map((item) => item.post);
}
