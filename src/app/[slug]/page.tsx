import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowUpRight, FiInstagram, FiMapPin, FiPhone, FiPlus } from 'react-icons/fi';
import { business, hours, servicePrices } from '@/data/light';
import { getLocalPage, localPages } from '@/data/localPages';
import { LxBarber, LxFinal, LxLabel } from '@/components/light/HomeV2';
import { SITE_URL, getBarbershopSchema, getBreadcrumbSchema, pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return localPages.map(page => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLocalPage((await params).slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}`, image: page.image });
}

const formatDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function LocalLandingPage({ params }: Props) {
  const page = getLocalPage((await params).slug);
  if (!page) notFound();

  const url = `${SITE_URL}/${page.slug}`;
  const shop = getBarbershopSchema();
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      dateModified: page.updated,
      about: { '@id': shop['@id'] },
      primaryImageOfPage: `${SITE_URL}${page.image}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${page.h1.replace(/,$/, '')}`,
      serviceType: page.keyword,
      provider: { '@id': shop['@id'] },
      areaServed: page.kind === 'area' ? page.eyebrow.replace(/^Serving /, '') : 'Centereach, NY',
      offers: servicePrices.map(item => ({ '@type': 'Offer', name: item.detail ? `${item.title}: ${item.detail}` : item.title, price: String(item.price), priceCurrency: 'USD' })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
    },
    getBreadcrumbSchema([{ name: page.kind === 'area' ? 'Areas we serve' : 'Services', path: page.kind === 'area' ? '/contact' : '/services' }, { name: page.short, path: `/${page.slug}` }]),
  ];
  const areas = localPages.filter(item => item.kind === 'area' && item.slug !== page.slug);
  const services = localPages.filter(item => item.kind === 'service' && item.slug !== page.slug);

  return (
    <main id="main" className="lx-home lx-local">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      <section className="lx-hero lx-local-hero" aria-labelledby="lx-local-title">
        <div className="lx-hero-media" aria-hidden="true"><Image src={page.image} alt="" fill priority sizes="100vw" className="lx-hero-photo" /></div>
        <div className="lx-hero-wash" aria-hidden="true" />
        <div className="lx-wrap">
          <nav className="lx-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={page.kind === 'area' ? '/contact' : '/services'}>{page.kind === 'area' ? 'Areas we serve' : 'Services'}</Link><span aria-hidden="true">/</span><span aria-current="page">{page.short}</span></nav>
          <LxLabel>{page.eyebrow}</LxLabel>
          <h1 id="lx-local-title">{page.h1}<br /><em>{page.emphasis}</em></h1>
          <p className="lx-hero-lead">{page.lead}</p>
          <div className="lx-actions">
            <a className="lx-btn lx-btn-ig" href={business.instagram} target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" /> Message on Instagram</a>
            <a className="lx-btn lx-btn-ink" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call Now</a>
            <a className="lx-btn lx-btn-outline" href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /> Get Directions</a>
          </div>
          <p className="lx-updated">Last updated {formatDate(page.updated)}</p>
        </div>
      </section>

      <section className="lx-strip" aria-label="Shop at a glance"><div className="lx-wrap lx-strip-grid">
        <a href={business.maps} target="_blank" rel="noopener noreferrer"><span>Address</span><strong>{business.address}</strong><small>{business.locality}</small></a>
        <a href={business.phoneHref}><span>Phone</span><strong>{business.phone}</strong><small>{hours.short}</small></a>
        <div><span>Haircuts</span><strong>From $25</strong><small>Cut &amp; beard $45</small></div>
        <a href={business.instagram} target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{business.instagramHandle}</strong><small>DM us · walk-ins welcome</small></a>
      </div></section>

      <section className="lx-section"><div className="lx-wrap lx-local-grid">
        <article className="lx-local-article">
          {page.sections.map(section => <section key={section.h2} className="lx-local-block">
            <h2>{section.h2}</h2>
            {section.body.map(text => <p key={text} className="lx-body">{text}</p>)}
            {section.bullets && <ul className="lx-local-list">{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
          </section>)}
        </article>
        <aside className="lx-local-aside">
          <div className="lx-board" aria-label="Price list in US dollars">
            <div className="lx-board-head"><h3>Price list</h3><span>USD</span></div>
            <dl>{servicePrices.map(item => <div key={item.title} className={item.detail ? 'lx-price-full' : undefined}><dt>{item.title}{item.detail && <small>{item.detail}</small>}</dt><dd>${item.price}</dd></div>)}</dl>
            <p className="lx-note">Open 7 days, 8 AM – 7 PM · Walk-ins welcome.</p>
            <a className="lx-btn lx-btn-ink lx-btn-block" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call {business.phone}</a>
          </div>
        </aside>
      </div></section>

      <section className="lx-section lx-steps-band"><div className="lx-wrap">
        <LxLabel>How a visit works</LxLabel>
        <h2>From the door to the <em>finish.</em></h2>
        <ol className="lx-steps">
          <li><strong>Walk in or call</strong><span>No appointment needed. Busy day? Call {business.phone} and we’ll tell you the wait.</span></li>
          <li><strong>Talk it through</strong><span>Show a photo or tell us how you wear your hair. We’ll suggest what suits your texture and routine.</span></li>
          <li><strong>The cut</strong><span>Clippers, scissors and razor work at an unhurried pace, with a sharp line-up to finish.</span></li>
          <li><strong>Leave sharp</strong><span>Quick styling tips so it looks right at home — and a rough idea of when to come back.</span></li>
        </ol>
      </div></section>

      <section className="lx-section lx-services"><div className="lx-wrap"><LxBarber /></div></section>

      <section className="lx-section"><div className="lx-wrap lx-faq-grid">
        <div><LxLabel>Questions</LxLabel><h2>Before you <em>stop in.</em></h2></div>
        <div className="lx-faq">{page.faqs.map(faq => <details key={faq.q}><summary>{faq.q}<FiPlus aria-hidden="true" /></summary><p>{faq.a}</p></details>)}</div>
      </div></section>

      <section className="lx-section lx-visit"><div className="lx-wrap lx-visit-grid">
        <div>
          <LxLabel>Visit the shop</LxLabel>
          <h2>Stop in.<br /><em>Walk out sharp.</em></h2>
          <dl className="lx-visit-list">
            <div><dt>Address</dt><dd><strong>{business.address}</strong><span>{business.locality}</span></dd></div>
            <div><dt>Phone</dt><dd><strong>{business.phone}</strong><span>Call ahead or just walk in</span></dd></div>
            <div><dt>Hours</dt><dd><strong>{hours.summary}</strong><span>Monday – Sunday · {hours.range}</span></dd></div>
          </dl>
          <div className="lx-related">
            <p>Also near you</p>
            <ul>{areas.map(item => <li key={item.slug}><Link href={`/${item.slug}`}>{item.short} <FiArrowUpRight aria-hidden="true" /></Link></li>)}</ul>
            <p>Popular services</p>
            <ul>{services.map(item => <li key={item.slug}><Link href={`/${item.slug}`}>{item.short} in Centereach <FiArrowUpRight aria-hidden="true" /></Link></li>)}</ul>
          </div>
        </div>
        <div className="lx-map"><iframe title={`Map: Light Barbershop, ${business.address}, ${business.locality}`} src="https://www.google.com/maps?q=LIGHT+BARBERSHOP,+2433+Middle+Country+Rd,+Centereach,+NY+11720&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div></section>

      <LxFinal index="" />
    </main>
  );
}
