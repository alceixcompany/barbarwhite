import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import './home-v2.css';
import './theme-pages.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import ReduxProvider from '@/components/ReduxProvider';
import { SITE_URL, SEO_CONFIG, getBarbershopSchema, pageMetadata } from '@/lib/seo';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#e5ded3',
  colorScheme: 'light',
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
      <body className={`${manrope.variable} ${cormorant.variable} ${display.variable} ${inter.variable}`}>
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
