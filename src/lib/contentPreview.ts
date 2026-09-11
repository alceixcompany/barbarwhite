import starter from '@/data/starter-content.json';
import { blogPosts } from '@/data/blogPosts';
import type { GalleryContent } from '@/lib/publicContent';
export type PreviewSearchParams = Promise<{ preview?: string }>;
export async function isContentPreview(searchParams?: PreviewSearchParams) {
  return process.env.NODE_ENV === 'development' && (await searchParams)?.preview === '1';
}
export const previewPosts = blogPosts;
export const previewGallery: GalleryContent[] = starter.gallery_items.map(item => ({ id: item.id, src: item.imageUrl, title: item.title, tag: item.categoryName, description: item.description, order: item.order, featured: item.isFeatured, illustrative: item.illustrative }));
