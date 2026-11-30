import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    pattern: '**/blog.mdx',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\/blog\.mdx$/i, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    tags: z.array(z.string().min(1)).default([]),
    summary: z.string().min(1),
    image: z.string().optional(),
    author: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
