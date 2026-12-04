import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/publicContent';
import { localPages } from '@/data/localPages';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  // Omit dates for static pages; request time is not a content update.
  const pages: MetadataRoute.Sitemap = ['', '/services', '/contact', '/about', '/gallery', '/blog'].map(path => ({
    url: `${SITE_URL}${path}`, changeFrequency: 'monthly', priority: path ? 0.8 : 1,
  }));
  const local: MetadataRoute.Sitemap = localPages.map(page => ({ url: `${SITE_URL}/${page.slug}`, lastModified: new Date(`${page.updated}T12:00:00Z`), changeFrequency: 'monthly', priority: page.slug === 'barbershop-centereach-ny' ? 0.9 : 0.8 }));
  return [...pages, ...local, ...posts.map(post => {
    const date = post.modifiedDate || post.publishedDate;
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      ...(date && Number.isFinite(Date.parse(date)) ? { lastModified: new Date(date) } : {}),
      changeFrequency: 'monthly' as const, priority: 0.7,
    };
  })];
}
