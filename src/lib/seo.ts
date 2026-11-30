import { SITE_AUTHOR, SITE_TITLE } from '../data/portfolio';
import { canonicalUrl, withBase } from './urls';

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
  noindex?: boolean;
}

export function buildJsonLdPerson(site?: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_AUTHOR.name,
    alternateName: SITE_AUTHOR.handle,
    url: canonicalUrl('/', site),
    description: SITE_AUTHOR.bio,
    sameAs: [SITE_AUTHOR.github, SITE_AUTHOR.linkedin, SITE_AUTHOR.tenesys],
  };
}

export function buildJsonLdArticle(
  opts: {
    title: string;
    description: string;
    path: string;
    date: Date;
    author?: string;
    image?: string;
    tags?: string[];
  },
  site?: URL
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date.toISOString(),
    author: {
      '@type': 'Person',
      name: opts.author || SITE_AUTHOR.name,
    },
    publisher: {
      '@type': 'Person',
      name: SITE_TITLE,
    },
    mainEntityOfPage: canonicalUrl(opts.path, site),
    ...(opts.image ? { image: canonicalUrl(withBase(opts.image), site) } : {}),
    ...(opts.tags && opts.tags.length > 0 ? { keywords: opts.tags.join(', ') } : {}),
  };
}
