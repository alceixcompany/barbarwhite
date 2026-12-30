import Image from 'next/image';
import Link from 'next/link';
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiCheck, FiInstagram, FiMapPin, FiPhone, FiScissors, FiTarget, FiCoffee } from 'react-icons/fi';
import { business, servicePrices, treatments } from '@/data/light';

export function HomeHero() {
  return <section className="light-hero light-hero-with-price">
    <Image src="/light/barbershop-hero.webp" alt="Classic leather barber chair surrounded by warm brass mirrors and dark wood" fill priority sizes="100vw" className="hero-photo" />
    <div className="hero-shade" />
    <div className="light-container hero-content"><p className="light-eyebrow"><span /> THE ART OF BARBERING · EST. 2005</p>
      <h1>A cut above.<br />A style that’s<br /><em>yours.</em></h1>
      <p className="hero-price">$25 HAIRCUTS</p>
      <p className="hero-description">Classic craftsmanship. Modern confidence.<br />Your neighborhood barbershop in Centereach, NY.</p>
      <p className="hero-walk-ins"><FiCheck aria-hidden="true" /> WALK-ins welcome</p>
      <div className="hero-actions"><a className="light-button" href={business.phoneHref}>Book your visit <FiArrowUpRight /></a><Link className="light-button light-button-outline" href="/services">Explore our services <FiArrowRight /></Link></div>
    </div>
    <div className="hero-side-note">PRECISION. TRADITION. CHARACTER.</div>
    <div className="hero-bottom light-container"><a href="#our-story"><span className="scroll-circle"><FiArrowDown /></span> DISCOVER LIGHT</a><span>YOUR CHAIR IS WAITING.<i /> CENTEREACH, NY</span></div>
  </section>;
}

export function PageIntro({ eyebrow, title, emphasis, description, image = '/light/barbershop-hero.webp' }: { eyebrow: string; title: string; emphasis: string; description: string; image?: string }) {
  return <section className="light-page-hero"><Image src={image} alt="Timeless barbering atmosphere in warm gold and charcoal tones" fill priority sizes="100vw" className="hero-photo" /><div className="hero-shade" /><div className="light-container"><p className="light-eyebrow"><span />{eyebrow}</p><h1>{title}<br /><em>{emphasis}</em></h1><p>{description}</p></div></section>;
}

export function ValuesStrip() {
  return <section className="values-strip" aria-label="The Light experience"><div className="light-container">{[
    { icon: FiScissors, title: 'Crafted with precision', detail: 'EVERY CUT. EVERY DETAIL.' },
    { icon: FiTarget, title: 'Made for your style', detail: 'CLASSIC ROOTS. MODERN EDGE.' },
    { icon: FiCoffee, title: 'More than a haircut', detail: 'YOUR TIME TO UNWIND.' },
  ].map(({ icon: Icon, title, detail }) => <div className="value-item" key={title}><Icon /><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div></section>;
}

export function Story({ full = false }: { full?: boolean }) {
  return <section id="our-story" className="light-story light-section"><div className="light-container story-grid">
    <div className="story-visual"><div className="story-image"><Image src={full ? '/light/haircut-craft-dark.webp' : '/light/barber-at-work.webp'} alt={full ? 'A barber carefully shaping a scissor cut' : 'Textured haircut with a clean fade and neatly trimmed beard'} fill sizes="(max-width: 760px) 100vw, 45vw" /></div><div className="story-stamp"><FiScissors /><span>THE LIGHT STANDARD</span><strong>Since 2005</strong><span>A TRADITION OF CRAFT</span></div><span className="image-index">01 / A CRAFT WORTH CARING ABOUT</span></div>
    <div className="story-copy"><p className="light-eyebrow"><span /> OUR STORY</p><h2>Old-school soul.<br /><em>New-school style.</em></h2><p className="story-lead">A great haircut is personal.<br />So is the way we do things.</p><p>At Light, we believe the best barbershop experience starts with listening. How you wear your hair. How you spend your days. What makes you feel like yourself.</p><p>We bring together traditional barbering and a fresh eye for modern style. Clean cuts, considered details, and a welcoming place to take a little time out.</p>
      <div className="story-signature"><span>Look sharp. Feel yourself.</span><FiScissors /></div>
      {full ? <p>Find us on Middle Country Road in Centereach. Whether you have a look in mind or want a fresh perspective, pull up a chair. Let’s find your next signature.</p> : <Link href="/about" className="light-text-link dark-link">Get to know Light <FiArrowUpRight /></Link>}
    </div>
  </div></section>;
}

export function ServiceSection({ full = false }: { full?: boolean }) {
  return <section id="services" className="light-services light-section"><div className="light-container"><div className="section-heading"><div><p className="light-eyebrow"><span /> THE SERVICE MENU</p><h2>Good grooming.<br /><em>No compromises.</em></h2></div><div className="section-heading-aside"><p>Your style, in good hands. Thoughtful barbering<br className="desktop-break" /> from the first consultation to the final detail.</p>{!full && <Link href="/services" className="light-text-link">Discover our services <FiArrowUpRight /></Link>}</div></div>
    <dl className="service-prices" aria-label="Service prices in US dollars">
      {servicePrices.map(service => <div className="service-price" key={service.title}><dt>{service.title}{service.detail && <small style={{ display: 'block' }}>{service.detail}</small>}</dt><dd>${service.price}</dd></div>)}
    </dl>
    <div className="treatment-grid">{treatments.map(item => <article key={item.id} className="treatment-card"><div className="treatment-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 760px) 100vw, 33vw" /><span>{item.id}</span><div className="treatment-image-shade" /><p>{item.category}</p></div><div className="treatment-copy"><h3>{item.title}</h3><p>{item.description}</p>{full && <ul>{item.details.map(detail => <li key={detail}><FiCheck /> {detail}</li>)}</ul>}<a href={business.phoneHref} className="light-text-link">Book this service <FiArrowUpRight /></a></div></article>)}</div>
    <div className="service-footnote"><span>Not sure what suits you? We’ll figure it out together.</span><a href={business.phoneHref}>Call for availability <FiArrowUpRight /></a></div>
  </div></section>;
}

export function Experience() {
  return <section className="light-experience"><div className="experience-image"><Image src="/light/grooming-ritual-dark.webp" alt="A traditional shaving brush, hot towels and grooming tools on a walnut counter" fill sizes="(max-width: 760px) 100vw, 55vw" /></div><div className="experience-copy"><p className="light-eyebrow"><span /> THE LIGHT EXPERIENCE</p><h2>Slow down.<br />Sit back.<br /><em>Leave sharp.</em></h2><p>A familiar chair. A fresh perspective. From the first conversation to the finishing touch, this is your moment.</p><a href={business.phoneHref} className="light-text-link dark-link">Make time for yourself <FiArrowUpRight /></a><span className="experience-number" aria-hidden="true">LB</span></div></section>;
}

export function Visit({ map = false }: { map?: boolean }) {
  return <section id="visit" className="light-visit light-section"><div className="light-container"><div className="visit-grid"><div><p className="light-eyebrow"><span /> YOUR NEXT GREAT HAIRCUT</p><h2>Find your chair.<br /><em>Find your Light.</em></h2><p className="visit-description">Right here in Centereach.<br />Come for the cut. Stay for the experience.</p><a href={business.phoneHref} className="light-button">Call to book a visit <FiArrowUpRight /></a></div>
    <div className="visit-details"><a href={business.maps} target="_blank" rel="noopener noreferrer" className="visit-row"><FiMapPin /><div><span>COME FIND US</span><h3>{business.address}<br />{business.locality}</h3><p>Get directions <FiArrowUpRight /></p></div></a><a href={business.instagram} target="_blank" rel="noopener noreferrer" className="visit-row"><FiInstagram /><div><span>MESSAGE US</span><h3>{business.instagramHandle}</h3><p>DM us on Instagram <FiArrowUpRight /></p></div></a><a href={business.phoneHref} className="visit-row"><FiPhone /><div><span>LET’S TALK</span><h3>{business.phone}</h3><p>Open daily 8 AM – 7 PM · Call for appointments & pricing <FiArrowUpRight /></p></div></a></div>
  </div>{map && <div className="visit-map"><iframe title="Find Light Barbershop at 2433 Middle Country Road, Centereach, NY" src="https://www.google.com/maps?q=LIGHT+BARBERSHOP,+2433+Middle+Country+Rd,+Centereach,+NY+11720&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a href={business.maps} className="light-button" target="_blank" rel="noopener noreferrer">Open in Google Maps <FiArrowUpRight /></a></div>}
  </div></section>;
}

export function BookingBanner() {
  return <section className="booking-banner"><Image src="/light/barbershop-hero.webp" alt="A classic barber chair ready for your next visit" fill sizes="100vw" /><div className="booking-shade" /><div className="light-container"><p className="light-eyebrow">A LITTLE TIME. A WHOLE NEW FEELING.</p><h2>Your best look<br /><em>starts here.</em></h2><a className="light-button" href={business.phoneHref}>Take a seat <FiArrowUpRight /></a></div></section>;
}
