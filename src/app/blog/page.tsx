import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageIntro, BookingBanner } from '@/components/light/Sections';
import JournalSection from '@/components/light/JournalSection';
import { getPublishedPosts } from '@/lib/publicContent';
import { isContentPreview, previewPosts, type PreviewSearchParams } from '@/lib/contentPreview';
import PreviewNotice from '@/components/light/PreviewNotice';
export async function generateMetadata({ searchParams }: { searchParams: PreviewSearchParams }): Promise<Metadata> {
  return pageMetadata({ title: "The Journal | Style & Grooming", description: "Haircut inspiration, fade maintenance and beard care advice from Light Barbershop in Centereach, NY. Explore the latest stories from our grooming journal.", path: "/blog", image: "/light/fade-detail.webp", preview: await isContentPreview(searchParams) });
}

export default async function JournalPage({ searchParams }: { searchParams: PreviewSearchParams }) { const preview = await isContentPreview(searchParams); const posts = preview ? previewPosts : await getPublishedPosts(); return <main id="main"><PageIntro eyebrow="NOTES FROM THE CHAIR" title="The art of" emphasis="looking yourself." description="Thoughtful advice. Fresh perspectives. The Light journal." image="/light/fade-detail.webp" />{preview && <PreviewNotice exitHref="/blog" />}<JournalSection full posts={posts} preview={preview} /><BookingBanner /></main>; }
