import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PageIntro, Visit } from '@/components/light/Sections';
import Questions from '@/components/light/Questions';
import { getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: "Visit & Appointments | Centereach, NY", description: "Visit Light Barbershop at 2433 Middle Country Road, Centereach, NY 11720. Call (516) 274-2415 for appointments, pricing and current opening hours.", path: "/contact" });

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Visit Us', path: '/contact' }]);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageIntro
        eyebrow="LIGHT BARBERSHOP · CENTEREACH, NY"
        title="A familiar place."
        emphasis="A fresh start."
        description="Your next great haircut is just around the corner."
      />
      <Visit map />
      <Questions />
    </main>
  );
}
