import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageIntro, Story, ValuesStrip, Experience, BookingBanner } from '@/components/light/Sections';
import { getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: "Our Story | Centereach, NY", description: "Discover Light Barbershop: traditional barbering, modern haircuts and personal grooming in Centereach, NY. Find us at 2433 Middle Country Road.", path: "/about" });

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Our Story', path: '/about' }]);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageIntro
        eyebrow="THE STORY OF LIGHT"
        title="Rooted in craft."
        emphasis="Made for you."
        description="Good haircuts start with good conversations."
      />
      <Story full />
      <ValuesStrip />
      <Experience />
      <BookingBanner />
    </main>
  );
}
