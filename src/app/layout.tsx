import type { Metadata, Viewport } from 'next';
import { Big_Shoulders_Display, Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import './home-v2.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import ReduxProvider from '@/components/ReduxProvider';
import { SITE_URL, SEO_CONFIG, getBarbershopSchema, pageMetadata } from '@/lib/seo';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const display = Big_Shoulders_Display({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--font-display', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0f0f11',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  ...pageMetadata({ title: 'Light Barbershop | Haircuts & Fades in Centereach, NY', description: SEO_CONFIG.shortDescription, path: '/' }),
  metadataBase: new URL(SITE_URL),
  applicationName: SEO_CONFIG.name,
  authors: [{ name: SEO_CONFIG.name, url: SITE_URL }],
  creator: SEO_CONFIG.name,
  publisher: SEO_CONFIG.name,
  category: 'Barbershop',
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/light/icon.png', sizes: '192x192', type: 'image/png' }], apple: '/light/icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const barbershopSchema = getBarbershopSchema();

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable} ${display.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(barbershopSchema).replace(/</g, '\\u003c') }}
        />
        <ReduxProvider>
          <Header />
          {children}
          <Footer />
          <FloatingContact />
        </ReduxProvider>
      </body>
    </html>
  );
}
