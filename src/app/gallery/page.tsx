import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageIntro, BookingBanner } from '@/components/light/Sections';
import Lookbook from '@/components/light/Lookbook';
import { getPublishedGallery } from '@/lib/publicContent';
import { isContentPreview, previewGallery, type PreviewSearchParams } from '@/lib/contentPreview';
import PreviewNotice from '@/components/light/PreviewNotice';
import { getBreadcrumbSchema } from '@/lib/seo';

export async function generateMetadata({ searchParams }: { searchParams: PreviewSearchParams }): Promise<Metadata> {
  return pageMetadata({ title: "Haircut & Grooming Lookbook", description: "Explore an editorial collection of haircut inspiration, beard grooming and barbering style from Light Barbershop in Centereach, New York.", path: "/gallery", image: "/light/haircut-craft-dark.webp", preview: await isContentPreview(searchParams) });
}

export default async function GalleryPage({ searchParams }: { searchParams: PreviewSearchParams }) {
  const preview = await isContentPreview(searchParams);
  const gallery = preview ? previewGallery : await getPublishedGallery();
  const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Lookbook', path: '/gallery' }]);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageIntro
        eyebrow="A WORLD OF CHARACTER"
        title="Style speaks."
        emphasis="Make it yours."
        description="An editorial collection of cuts, craft and atmosphere."
        image="/light/haircut-craft-dark.webp"
      />
      {preview && <PreviewNotice exitHref="/gallery" />}
      <Lookbook full items={gallery} />
      <BookingBanner />
    </main>
  );
}
