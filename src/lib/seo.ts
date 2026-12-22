import type { Metadata } from 'next';
import { business, treatments } from '@/data/light';

// lightbarbershop.com is the confirmed live domain. Production builds fall back to it when
// NEXT_PUBLIC_LIGHT_SITE_URL is not set in Vercel; preview and local builds stay non-indexable.
const PRODUCTION_ORIGIN = 'https://lightbarbershop.com';
const configuredOrigin = process.env.NEXT_PUBLIC_LIGHT_SITE_URL?.trim()
  || (process.env.VERCEL_ENV === 'production' ? PRODUCTION_ORIGIN : undefined);
export const SITE_URL = new URL(configuredOrigin || 'http://localhost:3000').origin;
export const IS_INDEXABLE = process.env.NODE_ENV === 'production'
  && Boolean(configuredOrigin)
  && new URL(SITE_URL).protocol === 'https:'
  && !['localhost', '127.0.0.1'].includes(new URL(SITE_URL).hostname)
  && process.env.VERCEL_ENV !== 'preview';

export const SEO_CONFIG = {
  name: 'Light Barbershop',
  tagline: 'Classic Craft. Modern Character.',
  shortDescription:
    'Haircuts, skin fades, beard grooming and traditional shaves in Centereach, NY. Visit Light Barbershop on Middle Country Road. Call (516) 274-2415.',
  fullDescription:
    'Light Barbershop offers classic haircuts, skin fades, beard trims, line-ups and traditional shaves at 2433 Middle Country Road in Centereach, NY.',
  phone: business.phone,
  phoneHref: business.phoneHref,
  address: {
    street: '2433 Middle Country Road',
    city: 'Centereach',
    state: 'NY',
    postalCode: '11720',
    country: 'US',
  },
  mapsUrl: business.maps,
  keywords: [
    'barbershop centereach ny',
    'barber centereach',
    'best barber long island',
    'men haircuts centereach',
    'skin fade centereach',
    'beard trim 11720',
    'hot towel shave centereach ny',
    'traditional barbershop new york',
    'middle country road barber',
    'light barbershop',
    'mens grooming centereach',
    'haircut centereach 11720',
  ],
  images: {
    hero: '/light/barbershop-hero.webp',
    craft: '/light/haircut-craft-dark.webp',
    grooming: '/light/grooming-ritual-dark.webp',
    portrait: '/light/style-portrait.webp',
    icon: '/light/icon.png',
  },

};

export function getBarbershopSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    priceRange: '$',
    foundingDate: '2005',
    '@id': `${SITE_URL}/#barbershop`,
    name: SEO_CONFIG.name,
    alternateName: 'Light Barbershop Centereach',
    url: SITE_URL,
    logo: `${SITE_URL}${SEO_CONFIG.images.icon}`,
    image: [
      `${SITE_URL}${SEO_CONFIG.images.hero}`,
      `${SITE_URL}${SEO_CONFIG.images.craft}`,
      `${SITE_URL}${SEO_CONFIG.images.grooming}`,
      `${SITE_URL}${SEO_CONFIG.images.portrait}`,
    ],
    description: SEO_CONFIG.fullDescription,
    telephone: business.phoneHref.replace('tel:', ''),
    hasMap: SEO_CONFIG.mapsUrl,
    geo: { '@type': 'GeoCoordinates', latitude: 40.8585726, longitude: -73.0976868 },
    sameAs: [SEO_CONFIG.mapsUrl, 'https://www.instagram.com/light_barbershop34/'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SEO_CONFIG.address.street,
      addressLocality: SEO_CONFIG.address.city,
      addressRegion: SEO_CONFIG.address.state,
      postalCode: SEO_CONFIG.address.postalCode,
      addressCountry: SEO_CONFIG.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '19:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Light Barbershop Grooming Services',
      itemListElement: treatments.map((t) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.title,
          description: t.description,
          category: t.category,
        },
      })),
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      })),
    ],
  };
}

export const defaultRobots: Metadata['robots'] = {
  index: IS_INDEXABLE,
  follow: IS_INDEXABLE,
  googleBot: { index: IS_INDEXABLE, follow: IS_INDEXABLE, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
};

export function pageMetadata({ title, description, path, image = SEO_CONFIG.images.hero, article, preview = false }: {
  title: string; description: string; path: string; image?: string; preview?: boolean;
  article?: { publishedTime?: string; modifiedTime?: string; author?: string };
}): Metadata {
  // SEO: brand suffix is dropped when the full title would exceed ~65 chars (Google truncates) (ALCEIX)
  const withBrand = `${title} | ${SEO_CONFIG.name}`;
  const fullTitle = title.includes(SEO_CONFIG.name) || withBrand.length > 65 ? title : withBrand;
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: path },
    robots: preview ? { index: false, follow: false, googleBot: { index: false, follow: false } } : defaultRobots,
    openGraph: {
      title: fullTitle, description, url: path, siteName: SEO_CONFIG.name, locale: 'en_US',
      images: [{ url: image, alt: `${title} — editorial illustration` }],
      ...(article ? { type: 'article' as const, publishedTime: article.publishedTime, modifiedTime: article.modifiedTime, authors: [article.author || SEO_CONFIG.name] } : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}
