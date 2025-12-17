import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  canonical?: string;
}

export function SEO({
  title = "Thaan Charcoal for Restaurants | Predictable Service Fuel",
  description = "Chef-grade charcoal built for restaurant stations—predictable heat, stable coal bed, and low-ash performance. Get the cost-per-cover calculator + 3-service test plan.",
  ogTitle,
  ogDescription,
  canonical = "https://thaan.com",
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      <link rel="canonical" href={canonical} />
    </Helmet>
  );
}
