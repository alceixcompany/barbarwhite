import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageIntro, ServiceSection, BookingBanner } from '@/components/light/Sections';
import Questions from '@/components/light/Questions';
import { getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: "Haircuts, Fades & Shaves in Centereach", description: "Explore haircuts, skin fades, beard trims and traditional shaves at Light Barbershop in Centereach, NY. Call (516) 274-2415 for pricing and availability.", path: "/services", image: "/light/grooming-ritual-dark.webp" });

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Services', path: '/services' }]);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageIntro
        eyebrow="CRAFTED AROUND YOU"
        title="The details make"
        emphasis="the difference."
        description="From a fresh cut to the finishing touch. Find your signature."
        image="/light/grooming-ritual-dark.webp"
      />
      <ServiceSection full />
      <Questions />
      <BookingBanner />
    </main>
  );
}
