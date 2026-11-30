import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/portfolio';
import { getAllTagsFromPosts, getPublishedPosts } from '../lib/blog';
import { routeUrl } from '../lib/urls';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const tags = getAllTagsFromPosts(posts);

  const items = [
    ...posts.map((post) => ({
      type: 'article' as const,
      title: post.data.title,
      subtitle: post.data.summary,
      tags: post.data.tags,
      url: routeUrl(`/blog/${post.id}`),
    })),
    ...PROJECTS.map((project) => ({
      type: 'project' as const,
      title: project.title,
      subtitle: project.description,
      tags: project.tags,
      url: routeUrl('/project'),
    })),
    ...tags.map((tag) => ({
      type: 'tag' as const,
      title: `#${tag.label}`,
      subtitle: `${tag.count} ${tag.count === 1 ? 'article' : 'articles'}`,
      tags: [tag.label],
      url: routeUrl(`/blog/?tag=${encodeURIComponent(tag.key)}`),
    })),
    { type: 'section' as const, title: 'All Projects', subtitle: `${PROJECTS.length} repositories & demos`, url: routeUrl('/project') },
    { type: 'section' as const, title: 'Profile & Toolkit', subtitle: 'DFIR bio, education & core stack', url: routeUrl('/#profile') },
    { type: 'section' as const, title: 'Selected Work & Writing', subtitle: 'Featured projects & latest writeups', url: routeUrl('/#work') },
    { type: 'section' as const, title: 'Track Record', subtitle: 'Experience & honors', url: routeUrl('/#track-record') },
    { type: 'section' as const, title: 'Honors & Achievements', subtitle: 'All CTF Awards & Recognitions', url: routeUrl('/achievements') },
    { type: 'section' as const, title: 'Contact', subtitle: 'Email, GitHub & LinkedIn', url: routeUrl('/#contact') },
    { type: 'section' as const, title: 'Tags Directory', subtitle: 'Browse all blog topics', url: routeUrl('/tags') },
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
