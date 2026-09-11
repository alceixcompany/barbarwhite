import type { MetadataRoute } from 'next';
import { SEO_CONFIG } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_CONFIG.name,
    short_name: 'Light Barber',
    description: SEO_CONFIG.shortDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#0f0f11',
    theme_color: '#0f0f11',
    icons: [
      {
        src: '/light/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
