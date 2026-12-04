import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FiArrowUpRight, FiCheck, FiMapPin, FiNavigation, FiPhone, FiStar } from 'react-icons/fi';
import { business, servicePrices, treatments } from '@/data/light';

/* Light Barbershop — homepage v2 (Lodi-style structure, numbered editorial sections, warm cream + espresso). */

const marqueeItems = ['Skin fades', 'Tapers', 'Scissor cuts', 'Beard trims', 'Line-ups', 'Hot towel shaves', 'Kids cuts', 'Walk-ins welcome'];

export function LxLabel({ index, children }: { index: string; children: ReactNode }) {
  return <p className="lx-label"><span>{index}</span><i aria-hidden="true" />{children}</p>;
}

export function LxHero() {
  return <section className="lx-hero" aria-labelledby="lx-hero-title">
    <div className="lx-hero-media" aria-hidden="true">
      <Image src="/light/barbershop-hero.webp" alt="" fill priority sizes="100vw" className="lx-hero-photo" />
    </div>
    <div className="lx-hero-shade" aria-hidden="true" />
    <div className="lx-wrap lx-hero-inner">
      <div className="lx-hero-copy">
        <p className="lx-pill"><span className="lx-dot" aria-hidden="true" /> Walk-ins welcome · Centereach, NY</p>
        <h1 id="lx-hero-title">A cut above.<br /><em>A style that’s yours.</em></h1>
        <p className="lx-hero-lead">Fresh cuts, clean fades and hot-towel finishes on Middle Country Road — your neighborhood barbershop since 2005.</p>
        <div className="lx-actions">
          <a className="lx-btn lx-btn-red" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call now</a>
          <a className="lx-btn lx-btn-light" href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Get directions</a>
        </div>
      </div>
      <div className="lx-hero-badge" aria-label="Haircuts from 20 dollars">
        <svg viewBox="0 0 200 200" aria-hidden="true" className="lx-badge-ring">
          <defs><path id="lx-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
          <text><textPath href="#lx-ring">CLASSIC CRAFT · MODERN CHARACTER · EST. 2005 · </textPath></text>
        </svg>
        <strong>$20</strong><span>haircuts</span>
      </div>
    </div>
    <div className="lx-wrap lx-hero-facts">
      <a href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /> {business.address}, {business.locality}</a>
      <a href={business.phoneHref}><FiPhone aria-hidden="true" /> {business.phone}</a>
      <span><FiCheck aria-hidden="true" /> No appointment needed</span>
    </div>
  </section>;
}

export function LxMarquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return <div className="lx-marquee" aria-hidden="true"><div>{row.map((item, i) => <span key={`${item}-${i}`}>{item}</span>)}</div></div>;
}

export function LxAbout() {
  return <section className="lx-section lx-about" id="our-story"><div className="lx-wrap lx-about-grid">
    <div className="lx-about-media">
      <div className="lx-arch"><Image src="/light/our-story-haircut.png" alt="Textured haircut with a clean fade and neatly trimmed beard at Light Barbershop" fill sizes="(max-width: 860px) 100vw, 45vw" /></div>
      <div className="lx-since"><strong>2005</strong><span>Serving Centereach</span></div>
    </div>
    <div>
      <LxLabel index="01">About the shop</LxLabel>
      <h2>Old-school soul.<br /><em>New-school style.</em></h2>
      <p className="lx-lead">A great haircut is personal — so every cut at Light starts with a conversation.</p>
      <p className="lx-body">How you wear your hair, how you spend your days, what makes you feel like yourself. We bring traditional barbering together with a fresh eye for modern style: clean cuts, considered details and a welcoming chair to take a little time out.</p>
      <ul className="lx-checks">
        {['Skin fades, tapers & scissor cuts', 'Beard shaping & precision line-ups', 'Hot towel & traditional shave rituals', 'Kids cuts — same care, same chair'].map(item => <li key={item}><FiCheck aria-hidden="true" />{item}</li>)}
      </ul>
      <Link href="/about" className="lx-link">Get to know Light <FiArrowUpRight aria-hidden="true" /></Link>
    </div>
  </div></section>;
}

export function LxServices() {
  const [combo, cut, ...rest] = servicePrices;
  return <section className="lx-section lx-services" id="services"><div className="lx-wrap">
    <div className="lx-head">
      <div><LxLabel index="02">Services &amp; prices</LxLabel><h2>Good grooming.<br /><em>Honest prices.</em></h2></div>
      <p>Walk in or call ahead. Not sure what suits you? Sit down and we’ll figure it out together.</p>
    </div>
    <div className="lx-menu">
      <div className="lx-board" aria-label="Price list in US dollars">
        <div className="lx-feature-prices">
          {[combo, cut].map(item => <div key={item.title} className="lx-feature-price"><span>{item.title}</span><strong>${item.price}</strong></div>)}
        </div>
        <dl className="lx-price-list">
          {rest.map(item => <div key={item.title}><dt>{item.title}</dt><dd>${item.price}</dd></div>)}
        </dl>
        <p className="lx-note">Call for current hours &amp; pricing.</p>
      </div>
      <div className="lx-cards">
        {treatments.map(item => <article key={item.id} className="lx-card">
          <div className="lx-card-img"><Image src={item.image} alt={item.title} fill sizes="(max-width: 860px) 100vw, 22vw" /></div>
          <div className="lx-card-copy"><span>{item.category}</span><h3>{item.title}</h3><p>{item.description}</p>
            <a href={business.phoneHref} className="lx-link">Book this service <FiArrowUpRight aria-hidden="true" /></a></div>
        </article>)}
      </div>
    </div>
  </div></section>;
}

export function LxSectionHead({ index, label }: { index: string; label: string }) {
  return <div className="lx-wrap lx-section-tag"><LxLabel index={index}>{label}</LxLabel></div>;
}

export function LxTrust() {
  return <section className="lx-trust"><div className="lx-wrap lx-trust-grid">
    <div><LxLabel index="04">Built on trust</LxLabel><h2>Your neighbors<br /><em>already know.</em></h2></div>
    <div className="lx-trust-card">
      <div className="lx-stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <FiStar key={i} />)}</div>
      <p>Two decades of regulars on Middle Country Road. See what Centereach says about Light on Google — and leave a review after your next cut.</p>
      <a className="lx-btn lx-btn-dark" href={business.maps} target="_blank" rel="noopener noreferrer">Read our Google reviews <FiArrowUpRight aria-hidden="true" /></a>
    </div>
  </div></section>;
}

export function LxVisit() {
  return <section className="lx-section lx-visit" id="visit"><div className="lx-wrap lx-visit-grid">
    <div>
      <LxLabel index="06">Visit</LxLabel>
      <h2>Find your chair.<br /><em>Find your Light.</em></h2>
      <div className="lx-visit-rows">
        <a href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /><div><span>Come find us</span><strong>{business.address}</strong><small>{business.locality} · Get directions</small></div></a>
        <a href={business.phoneHref}><FiPhone aria-hidden="true" /><div><span>Let’s talk</span><strong>{business.phone}</strong><small>Call for appointments, current hours &amp; pricing</small></div></a>
        <div><FiCheck aria-hidden="true" /><div><span>Walk-ins</span><strong>Always welcome</strong><small>Busy day? Call ahead and we’ll tell you the wait.</small></div></div>
      </div>
    </div>
    <div className="lx-map">
      <iframe title="Map: Light Barbershop, 2433 Middle Country Road, Centereach, NY" src="https://www.google.com/maps?q=2433+Middle+Country+Road+Centereach+NY+11720&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a className="lx-btn lx-btn-red" href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Open in Google Maps</a>
    </div>
  </div></section>;
}

export function LxFinal() {
  return <section className="lx-final"><div className="lx-wrap">
    <LxLabel index="07">Your next cut</LxLabel>
    <h2>Slow down. Sit back.<br /><em>Leave sharp.</em></h2>
    <p>A familiar chair and a fresh perspective — from the first word to the hot-towel finish, this is your time.</p>
    <div className="lx-actions">
      <a className="lx-btn lx-btn-light" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call {business.phone}</a>
      <a className="lx-btn lx-btn-ghost" href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Get directions</a>
    </div>
  </div></section>;
}
