import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FiArrowUpRight, FiInstagram, FiMapPin, FiNavigation, FiPhone, FiScissors, FiStar, FiWind, FiDroplet } from 'react-icons/fi';
import { business, hours, servicePrices, treatments } from '@/data/light';
import OpenStatus from './OpenStatus';

/* Light Barbershop — homepage (Lodi-style theme: warm beige, ink, olive-gold; Space Grotesk + Inter). */

export function LxLabel({ index, children, light = false }: { index?: string; children: ReactNode; light?: boolean }) {
  return <p className={`lx-label${light ? ' is-light' : ''}`}><i aria-hidden="true" />{index ? <>{index} <b>/</b> </> : null}{children}</p>;
}

export function LxHero() {
  return <section className="lx-hero" aria-labelledby="lx-hero-title">
    <div className="lx-hero-media" aria-hidden="true">
      <Image src="/light/barbershop-hero.webp" alt="" fill priority sizes="100vw" className="lx-hero-photo" />
    </div>
    <div className="lx-hero-wash" aria-hidden="true" />
    <div className="lx-wrap lx-hero-inner">
      <LxLabel>Est. 2005 · Centereach, NY</LxLabel>
      <h1 id="lx-hero-title">A cut above.<br />Clean fades.<br /><em>A style that’s yours.</em></h1>
      <p className="lx-hero-lead">Skin fades, tapers, beard work and classic cuts — done with care, one chair at a time. Haircuts from $25.</p>
      <div className="lx-actions">
        <a className="lx-btn lx-btn-ig" href={business.instagram} target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" /> Message on Instagram</a>
        <a className="lx-btn lx-btn-ink" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call Now</a>
        <a className="lx-btn lx-btn-outline" href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /> Get Directions</a>
      </div>
      <p className="lx-status"><span className="lx-dot" aria-hidden="true" /> <b>Walk-ins welcome</b><span className="lx-status-sep" aria-hidden="true" />No appointment needed<span className="lx-status-sep" aria-hidden="true" /><OpenStatus /></p>
    </div>
  </section>;
}

export function LxStrip() {
  return <section className="lx-strip" aria-label="Shop at a glance"><div className="lx-wrap lx-strip-grid">
    <a href={business.maps} target="_blank" rel="noopener noreferrer"><span>Address</span><strong>{business.address}</strong><small>{business.locality}</small></a>
    <a href={business.phoneHref}><span>Phone</span><strong>{business.phone}</strong><small>{hours.short}</small></a>
    <div><span>Haircuts</span><strong>From $25</strong><small>Kids cuts $25 · Cut &amp; beard $45</small></div>
    <a href={business.instagram} target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{business.instagramHandle}</strong><small>DM us · walk-ins welcome</small></a>
  </div></section>;
}

export function LxAbout() {
  return <section className="lx-section" id="our-story"><div className="lx-wrap lx-about-grid">
    <div>
      <LxLabel index="01">About the shop</LxLabel>
      <h2>Old-school soul,<br />new-school <em>style.</em></h2>
      <p className="lx-body">A great haircut is personal — so every cut at Light starts with a conversation. How you wear your hair, how you spend your days, what makes you feel like yourself.</p>
      <p className="lx-body">Since 2005 we’ve brought traditional barbering together with a fresh eye for modern style. Clean cuts, considered details, and a chair that’s ready when you are.</p>
      <div className="lx-stats">
        <div><strong>2005</strong><span>Serving Centereach</span></div>
        <div><strong>$25</strong><span>Classic haircut</span></div>
        <div><strong>Walk-In</strong><span>Friendly · No booking</span></div>
      </div>
      <Link href="/about" className="lx-link">Get to know Light <FiArrowUpRight aria-hidden="true" /></Link>
    </div>
    <div className="lx-about-media"><Image src="/light/barber-at-work.webp" alt="Barber finishing a skin fade with clippers at Light Barbershop" fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
  </div>
  <div className="lx-wrap"><LxBarber /></div>
  </section>;
}

const serviceIcons = [FiScissors, FiWind, FiDroplet];

export function LxServices() {
  return <section className="lx-section lx-services" id="services"><div className="lx-wrap">
    <div className="lx-head">
      <LxLabel index="02">What we do</LxLabel>
      <h2>Services, <em>sharpened.</em></h2>
      <p className="lx-body">Focused, carefully executed grooming — and prices you can see before you sit down.</p>
    </div>
    <div className="lx-cards">
      {treatments.map((item, i) => {
        const Icon = serviceIcons[i % serviceIcons.length];
        return <article key={item.id} className="lx-card">
          <div className="lx-card-img">
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 900px) 100vw, 33vw" />
            <span className="lx-icon"><Icon aria-hidden="true" /></span>
            <small>{item.id}</small>
          </div>
          <div className="lx-card-body">
            <p className="lx-card-cat">{item.category}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>;
      })}
    </div>
    <div className="lx-board lx-board-wide" aria-label="Price list in US dollars">
      <div className="lx-board-intro">
        <div className="lx-board-head"><h3>Price list</h3><span>USD</span></div>
        <p className="lx-note">Walk-ins welcome · Open 7 days, 8 AM – 7 PM.</p>
        <a className="lx-btn lx-btn-ink" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call to book</a>
      </div>
      <dl>{servicePrices.map(item => <div key={item.title} className={item.detail ? 'lx-price-full' : undefined}><dt>{item.title}{item.detail && <small>{item.detail}</small>}</dt><dd>${item.price}</dd></div>)}</dl>
    </div>
  </div></section>;
}

export function LxSectionHead({ index, label, light = false }: { index: string; label: string; light?: boolean }) {
  return <div className="lx-wrap lx-section-tag"><LxLabel index={index} light={light}>{label}</LxLabel></div>;
}

export function LxTrust() {
  return <section className="lx-section lx-trust"><div className="lx-wrap lx-trust-grid">
    <div><LxLabel index="04">Built on trust</LxLabel><h2>Your neighbors <em>already know.</em></h2></div>
    <div className="lx-trust-card">
      <div className="lx-stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <FiStar key={i} />)}</div>
      <p>Two decades of regulars on Middle Country Road. See what Centereach says about Light on Google — and leave a review after your next cut.</p>
      <a className="lx-btn lx-btn-ink" href={business.maps} target="_blank" rel="noopener noreferrer">See all reviews <FiArrowUpRight aria-hidden="true" /></a>
    </div>
  </div></section>;
}

export function LxVisit() {
  return <section className="lx-section lx-visit" id="visit"><div className="lx-wrap lx-visit-grid">
    <div>
      <LxLabel index="06">Visit the shop</LxLabel>
      <h2>Stop in.<br /><em>Walk out sharp.</em></h2>
      <dl className="lx-visit-list">
        <div><dt>Address</dt><dd><strong>{business.address}</strong><span>{business.locality}</span></dd></div>
        <div><dt>Instagram</dt><dd><strong><a href={business.instagram} target="_blank" rel="noopener noreferrer">{business.instagramHandle}</a></strong><span>Send us a DM anytime</span></dd></div>
        <div><dt>Phone</dt><dd><strong>{business.phone}</strong><span>Call ahead or just walk in</span></dd></div>
        <div><dt>Hours</dt><dd><strong>{hours.summary}</strong><ul className="lx-hours">{hours.days.map(day => <li key={day}><span>{day}</span><span>{hours.range}</span></li>)}</ul></dd></div>
        <div><dt>Walk-ins</dt><dd><strong>Welcome — no appointment needed</strong></dd></div>
      </dl>
      <div className="lx-actions">
        <a className="lx-btn lx-btn-ig" href={business.instagram} target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" /> Message on Instagram</a>
        <a className="lx-btn lx-btn-ink" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call Now</a>
        <a className="lx-btn lx-btn-outline" href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin aria-hidden="true" /> Get Directions</a>
      </div>
    </div>
    <div className="lx-map">
      <iframe title="Map: Light Barbershop, 2433 Middle Country Road, Centereach, NY" src="https://www.google.com/maps?q=LIGHT+BARBERSHOP,+2433+Middle+Country+Rd,+Centereach,+NY+11720&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  </div></section>;
}

export function LxFinal({ index = '07' }: { index?: string }) {
  return <section className="lx-final"><div className="lx-wrap">
    <LxLabel index={index || undefined} light>Your next cut</LxLabel>
    <h2>Your chair is <em>waiting.</em></h2>
    <p>Come for the cut, stay for the experience. Walk in anytime or call ahead — we’ll take it from there.</p>
    <div className="lx-actions">
      <a className="lx-btn lx-btn-ig" href={business.instagram} target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" /> Message on Instagram</a>
      <a className="lx-btn lx-btn-cream" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call {business.phone}</a>
      <a className="lx-btn lx-btn-outline-light" href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Get Directions</a>
    </div>
  </div></section>;
}

export function LxBarber() {
  return <article className="lx-barber" aria-labelledby="lx-barber-name">
    <figure className="lx-barber-art">
      <div className="lx-barber-frame">
        <Image src="/light/asim-engraving.webp" alt="Engraved portrait of Adam Light, the barber at Light Barbershop in Centereach, NY" fill sizes="(max-width: 900px) 80vw, 380px" />
      </div>
      <figcaption><strong>Adam Light</strong><em>Sharp lines, easy chair.</em></figcaption>
    </figure>
    <div className="lx-barber-copy">
      <LxLabel>Meet your barber</LxLabel>
      <h3 id="lx-barber-name">Adam Light</h3>
      <p className="lx-barber-role">Barber · Light Barbershop</p>
      <p className="lx-body">The hands behind the chair. Adam takes care of every cut at Light — skin fades, tapers, beard work and classic scissor cuts — with the same attention whether it’s your first visit or your fiftieth.</p>
      <ul className="lx-tags">{['Skin fades', 'Tapers', 'Beard & line-ups', 'Scissor cuts', 'Kids cuts'].map(tag => <li key={tag}>{tag}</li>)}</ul>
      <a className="lx-btn lx-btn-ink" href={business.phoneHref}><FiPhone aria-hidden="true" /> Call &amp; ask for Adam</a>
    </div>
  </article>;
}
