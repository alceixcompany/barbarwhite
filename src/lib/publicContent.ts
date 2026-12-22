import { cache } from 'react';
import { MEDIA_PATH } from '@/lib/imageUpload';

// Premium dark-studio versions of two uploaded gallery photos (background replaced).
const STUDIO_OVERRIDES: Record<string, string> = {
  'f680accb-1f03-41a2-8197-ab7b7248145c': '/light/look-curly-fade.webp',
  'd07b3dad-04cd-4100-bf4e-240fd40b5fb7': '/light/look-textured-beard.webp',
};
function studioOverride(src: string) {
  const hit = Object.keys(STUDIO_OVERRIDES).find(id => src.includes(id));
  return hit ? STUDIO_OVERRIDES[hit] : src;
}
import { unstable_rethrow } from 'next/navigation';
import type { BlogPost } from '@/data/blogPosts';
export type GalleryContent = { id: string; src: string; title: string; tag: string; description: string; order: number; featured: boolean; illustrative: boolean };
type Value = { stringValue?: string; booleanValue?: boolean; integerValue?: string; doubleValue?: number; timestampValue?: string; arrayValue?: { values?: Value[] }; mapValue?: { fields?: Record<string, Value> } };
function unpack(value: Value): unknown {
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('arrayValue' in value) return (value.arrayValue?.values || []).map(unpack);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue?.fields || {}).map(([k, v]) => [k, unpack(v)]));
  return null;
}
// Real client cuts supplied by the shop. Shown ahead of the items managed in the admin panel.
const shopLook = (id: string, title: string, description: string, order: number): GalleryContent => ({ id, src: `/light/${id}.webp`, title, tag: 'Haircuts', description, order, featured: true, illustrative: false });
const SHOP_LOOKS: GalleryContent[] = [
  shopLook('look-highlighted-crop-beard', 'Highlighted crop & beard fade', 'Textured, highlighted top with a mid fade blended into the beard.', -5),
  shopLook('look-curly-mid-fade', 'Curly top, mid fade', 'Defined curls over a smooth mid fade.', -4),
  shopLook('look-buzz-fade-line', 'Buzz fade with line', 'Short buzz cut with a high fade and a razored line.', -3),
  shopLook('look-blonde-textured-taper', 'Blonde textured taper', 'Messy blonde-tipped texture with a low taper.', -2),
  shopLook('look-curls-hard-part', 'Long curls & hard part', 'Longer curls with a carved part and a clean taper.', -1),
];
export const readPublishedCollection = cache(async (collection: string): Promise<Array<Record<string, unknown> & { id: string }>> => {
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!project || !apiKey) return [];
  try {
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents:runQuery?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: collection }], where: { fieldFilter: { field: { fieldPath: 'isActive' }, op: 'EQUAL', value: { booleanValue: true } } } } }), cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(String(response.status));
    const rows = await response.json() as Array<{ document?: { name: string; fields?: Record<string, Value> } }>;
    return rows.flatMap(({ document }) => document ? [{ ...Object.fromEntries(Object.entries(document.fields || {}).map(([k, v]) => [k, unpack(v)])), id: document.name.split('/').pop() || '' }] : []);
  } catch (error) {
    unstable_rethrow(error);
    console.warn(`Published ${collection} content is temporarily unavailable.`);
    // Never substitute starter content for hidden or deleted database records.
    return [];
  }
});
export const getPublishedPosts = cache(async (): Promise<BlogPost[]> => {
  const items = await readPublishedCollection('haberler');
  return items.filter(item => typeof item.title === 'string' && typeof item.slug === 'string').map(item => ({
    modifiedDate: typeof item.updatedAt === 'string' ? item.updatedAt : undefined, slug: String(item.slug), title: String(item.title), category: String(item.category || 'The journal'), readTime: String(item.readTime || '3 min read'), excerpt: String(item.excerpt || item.description || ''), image: safeImage(String(item.imageUrl || item.image || '')), publishedDate: String(item.publishedDate || item.createdAt || '').slice(0, 10), publishedAt: String(item.publishedDate || item.createdAt || '').slice(0, 10), paragraphs: String(item.content || '').split(/\n\s*\n/).filter(Boolean), tips: [], featured: item.featured === true, illustrative: item.illustrative === true, author: String(item.author || 'Light Barbershop'),
  })).sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
});
export const getPublishedPost = cache(async (slug: string) => (await getPublishedPosts()).find(post => post.slug === slug));
export async function getPublishedGallery(): Promise<GalleryContent[]> {
  const [items, categories] = await Promise.all([readPublishedCollection('gallery_items'), readPublishedCollection('gallery_categories')]);
  const activeCategories = new Map(categories.map(category => [category.id, String(category.name)]));
  const managed = items.filter(item => activeCategories.has(String(item.categoryId))).map(item => ({ id: item.id, src: studioOverride(safeImage(String(item.imageUrl || ''))), title: String(item.title || ''), tag: activeCategories.get(String(item.categoryId)) || '', description: String(item.description || ''), order: Number(item.order || 0), featured: item.isFeatured === true, illustrative: item.illustrative === true })).sort((a, b) => a.order - b.order);
  return [...SHOP_LOOKS, ...managed];
}
export function safeImage(src: string) {
  return MEDIA_PATH.test(src) || src.startsWith('/light/') || /^https:\/\//i.test(src) ? src : '/light/barbershop-hero.webp';
}
