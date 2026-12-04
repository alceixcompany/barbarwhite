'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiMapPin, FiMenu, FiPhone, FiX } from 'react-icons/fi';
import BrandMark from './BrandMark';
import { business, navigation } from '@/data/light';
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 35);
    scroll(); window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => { if(e.key === 'Escape') {setOpen(false); toggle.current?.focus();} };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);
  if (pathname.startsWith('/admin')) return null;
  return <><a className="skip-link" href="#main">Skip to content</a>
    <header className={`light-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-is-open' : ''}`}>
      <div className="light-topbar"><div className="light-container"><a href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin /> CENTEREACH, NEW YORK</a><span>CLASSIC CRAFT. MODERN CHARACTER.</span><a href={business.phoneHref}><FiPhone /> {business.phone}</a></div></div>
      <div className="light-nav light-container">
        <Link href="/" aria-label="Light Barbershop home" onClick={() => setOpen(false)}><BrandMark /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.href} href={item.href} className={pathname === item.href ? 'active' : ''} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}</nav>
        <div className="nav-cta"><a className="light-button nav-directions" href={business.maps} target="_blank" rel="noopener noreferrer"><FiMapPin /> Directions</a><a className="light-button nav-book" href={business.phoneHref}><FiPhone /> Call now</a></div>
        <button ref={toggle} className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <FiX /> : <FiMenu />}</button>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}<FiArrowUpRight /></Link>)}<a href={business.phoneHref} className="light-button">Call to book <FiPhone /></a></nav>}
    </header>
  </>;
}
