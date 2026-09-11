import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { HomeHero, ValuesStrip, Story, ServiceSection, Experience, Visit, BookingBanner } from '@/components/light/Sections';
import HomeGallery from '@/components/HomeGallery';
import HomeBlog from '@/components/HomeBlog';
import PreviewNotice from '@/components/light/PreviewNotice';
import { isContentPreview, previewGallery, previewPosts, type PreviewSearchParams } from '@/lib/contentPreview';
import { getPublishedGallery, getPublishedPosts } from '@/lib/publicContent';

export async function generateMetadata({ searchParams }: { searchParams: PreviewSearchParams }): Promise<Metadata> {
  return pageMetadata({ title: "Light Barbershop | Haircuts & Fades in Centereach, NY", description: "Haircuts, skin fades, beard grooming and traditional shaves in Centereach, NY. Visit Light Barbershop on Middle Country Road. Call (516) 274-2415.", path: "/", preview: await isContentPreview(searchParams) });
}

export default async function Home({ searchParams }: { searchParams: PreviewSearchParams }) {
  const preview = await isContentPreview(searchParams);
  const [gallery, posts] = preview ? [previewGallery, previewPosts] : await Promise.all([getPublishedGallery(), getPublishedPosts()]);
  return (
    <main id="main">
      <HomeHero />
      {preview && <PreviewNotice />}
      <ValuesStrip />
      <Story />
      <ServiceSection />
      <Experience />
      <HomeGallery items={gallery} preview={preview} />
      <HomeBlog posts={posts} preview={preview} />
      <BookingBanner />
      <Visit />
    </main>
  );
}
