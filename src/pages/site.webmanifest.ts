import type { APIRoute } from 'astro';
import { SITE_AUTHOR, SITE_DESCRIPTION, SITE_TITLE } from '../data/portfolio';
import { routeUrl, withBase } from '../lib/urls';

export const GET: APIRoute = () => {
  const manifest = {
    name: SITE_TITLE,
    short_name: SITE_AUTHOR.handle,
    description: SITE_DESCRIPTION,
    icons: [
      {
        src: withBase('/android-chrome-192x192.png'),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: withBase('/android-chrome-512x512.png'),
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: withBase('/favicon-32x32.png'),
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: withBase('/favicon-16x16.png'),
        sizes: '16x16',
        type: 'image/png',
      },
    ],
    theme_color: '#FF6B35',
    background_color: '#FFF5E6',
    start_url: routeUrl('/'),
    display: 'standalone',
    orientation: 'portrait-primary',
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
};
