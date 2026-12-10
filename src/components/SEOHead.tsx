import { Helmet } from 'react-helmet-async';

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

export function SEOHead({ title, description, path = '/' }: SEOHeadProps) {
  const canonicalUrl = buildCanonicalUrl(path);

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="HealthVeta" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
