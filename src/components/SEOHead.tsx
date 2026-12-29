import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
}

const SITE_URL = 'https://www.healthveta.online';

function buildCanonicalUrl(path?: string): string {
  if (!path || path === '/') {
    return `${SITE_URL}/`;
  }
  if (path.startsWith('/')) {
    return `${SITE_URL}${path}`;
  }
  return `${SITE_URL}/${path}`;
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

export function SEOHead({ title, description, path = '/' }: SEOHeadProps) {
  const canonicalUrl = buildCanonicalUrl(path);

  useEffect(() => {
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertLinkTag('canonical', canonicalUrl);

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:site_name', 'HealthVeta');

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
  }, [title, description, canonicalUrl]);

  return null;
}
