import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../data/portfolio';
import { getPublishedPosts } from '../lib/blog';
import { routeUrl } from '../lib/urls';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();
  const site = context.site ?? new URL('https://0xtappen.github.io');

  return rss({
    title: `${SITE_TITLE} — Technical Blog & CTF Writeups`,
    description: SITE_DESCRIPTION,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: routeUrl(`/blog/${post.id}`),
      categories: post.data.tags,
    })),
    customData: '<language>en-us</language>',
  });
};
