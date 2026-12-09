import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { LxHero, LxStrip, LxAbout, LxServices, LxSectionHead, LxTrust, LxVisit, LxFinal } from '@/components/light/HomeV2';
import HomeGallery from '@/components/HomeGallery';
import HomeBlog from '@/components/HomeBlog';
import PreviewNotice from '@/components/light/PreviewNotice';
import { isContentPreview, previewGallery, previewPosts, type PreviewSearchParams } from '@/lib/contentPreview';
import { getPublishedGallery, getPublishedPosts } from '@/lib/publicContent';

export async function generateMetadata({ searchParams }: { searchParams: PreviewSearchParams }): Promise<Metadata> {
  return pageMetadata({ title: "Light Barbershop | Haircuts & Fades in Centereach, NY", description: "Haircuts, skin fades, beard grooming and traditional shaves in Centereach, NY. $25 haircuts, open 7 days 8 AM–7 PM, walk-ins welcome. Visit Light Barbershop on Middle Country Road. Call (516) 274-2415.", path: "/", preview: await isContentPreview(searchParams) });
}

export default async function Home({ searchParams }: { searchParams: PreviewSearchParams }) {
  const preview = await isContentPreview(searchParams);
  const [gallery, posts] = preview ? [previewGallery, previewPosts] : await Promise.all([getPublishedGallery(), getPublishedPosts()]);
  return (
    <main id="main" className="lx-home">
      <LxHero />
      {preview && <PreviewNotice />}
      <LxStrip />
      <LxAbout />
      <LxServices />
      <div className="lx-slot lx-slot-dark">
        <LxSectionHead index="03" label="The work" light />
        <HomeGallery items={gallery} preview={preview} />
      </div>
      <LxTrust />
      <div className="lx-slot">
        <LxSectionHead index="05" label="From the chair" />
        <HomeBlog posts={posts} preview={preview} />
      </div>
      <LxVisit />
      <LxFinal />
    </main>
  );
}
