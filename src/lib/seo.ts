import { profile } from '../data/profile';

interface PageMetadata {
  description: string;
}

export const pages: Readonly<Record<string, PageMetadata | undefined>> = {
  '/': {
    description: profile.introduction,
  },
  '/about/': {
    description:
      'Meet Matthew Marberry, a Senior Software Engineer based in the Atlanta area, and find his professional profiles and résumé.',
  },
  '/experience/': {
    description:
      'Explore Matthew Marberry’s engineering career, including platform modernization, staged releases, and technical leadership.',
  },
  '/work/': {
    description:
      'Read Matthew Marberry’s engineering case studies on platform architecture, data integrity, incident response, and applied AI.',
  },
  '/blog/': {
    description:
      'Read Matthew Marberry’s articles on building, operating, and evolving software.',
  },
  '/contact/': {
    description:
      'Contact Matthew Marberry by email or LinkedIn, browse his GitHub, or download his résumé.',
  },
  '/projects/': {
    description:
      'Explore Matthew Marberry’s independent projects, including Stratyra and the source code behind this Astro portfolio.',
  },
};

export function getRoutePath(pathname: string, base: string) {
  const root = base.replace(/\/?$/, '/');
  const path =
    root !== '/' && pathname.startsWith(root)
      ? pathname.slice(root.length - 1)
      : pathname;

  return path.replace(/\/?$/, '/');
}

export function canonicalUrl(path: string, site: URL | undefined) {
  if (!site)
    throw new Error('Set the Astro site URL before building metadata.');
  return new URL(path, site).href;
}

export function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function isIndexableBuild() {
  return (
    process.env.PORTFOLIO_INDEXABLE === '1' &&
    import.meta.env.PROD &&
    import.meta.env.BASE_URL === '/'
  );
}
