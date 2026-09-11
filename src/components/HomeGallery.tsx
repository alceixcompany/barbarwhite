import Lookbook from '@/components/light/Lookbook';
import type { GalleryContent } from '@/lib/publicContent';
export default function HomeGallery({ items, preview = false }: { items: GalleryContent[]; preview?: boolean }) {
  const selected = [...items].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order).slice(0, 3);
  return <Lookbook items={selected} home preview={preview} />;
}
