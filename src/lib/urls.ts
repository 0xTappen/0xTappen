/**
 * Base-aware URL helpers for static GitHub Pages deployment
 * Works identically for root base (`/`) and repository subpath (`/0xTappen/`).
 */

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function isExternalUrl(url: string): boolean {
  return (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('//') ||
    url.startsWith('mailto:') ||
    url.startsWith('tel:')
  );
}

/**
 * Prepend configured Astro base path to internal routes and public asset paths.
 * Preserves external URLs, mailto:, tel:, and pure hash fragments (`#section`).
 * Avoids double-prepending if path already starts with base.
 */
export function withBase(path: string): string {
  if (!path) return getBasePath();
  if (isExternalUrl(path) || path.startsWith('#')) {
    return path;
  }

  const base = getBasePath();
  const normalizedBase = base === '/' ? '' : base.replace(/\/$/, '');

  if (normalizedBase && (path === normalizedBase || path.startsWith(`${normalizedBase}/`))) {
    return path;
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Build base-aware internal page URL with trailing slash policy (preserving query/hash).
 */
export function routeUrl(path: string): string {
  if (!path || isExternalUrl(path) || path.startsWith('#')) return path;

  const [pathAndQuery, hash] = path.split('#');
  const [pathname, query] = pathAndQuery.split('?');

  let normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const hasFileExtension = /\.(html|xml|json|txt|webmanifest|png|jpe?g|webp|svg|ico|css|js|pdf)$/i.test(
    normalized
  );
  if (normalized !== '/' && !normalized.endsWith('/') && !hasFileExtension) {
    normalized = `${normalized}/`;
  }

  const full = withBase(normalized);
  const withQuery = query ? `${full}?${query}` : full;
  return hash ? `${withQuery}#${hash}` : withQuery;
}

/**
 * Build absolute canonical URL from Astro.site + base-aware path.
 */
export function canonicalUrl(path: string, site?: URL): string {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://0xtappen.github.io';
  if (isExternalUrl(path)) return path;
  const resolved = routeUrl(path);
  return `${origin}${resolved.startsWith('/') ? resolved : `/${resolved}`}`;
}
