'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight } from 'react-icons/fi';
import BrandMark from './BrandMark';
import { business, navigation } from '@/data/light';
import { localPages } from '@/data/localPages';
export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  return <footer className="light-footer"><div className="light-container">
    <div className="footer-main"><div className="footer-brand"><Link href="/" aria-label="Light Barbershop home"><BrandMark /></Link><p>Good hair. Great company.<br />A little time, just for you.</p></div>
      <div><p className="footer-label">EXPLORE</p><nav aria-label="Footer navigation">{navigation.slice(1).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav></div>
      <div><p className="footer-label">FIND YOUR CHAIR</p><a href={business.maps} target="_blank" rel="noopener noreferrer">{business.address}<br />{business.locality} <FiArrowUpRight className="inline-icon" /></a><a className="footer-phone" href={business.phoneHref}>{business.phone}</a><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram {business.instagramHandle}</a></div>
      <div className="footer-areas"><p className="footer-label">AREAS &amp; SERVICES</p><nav aria-label="Areas and services">{localPages.map(page => <Link key={page.slug} href={`/${page.slug}`}>{page.short}</Link>)}</nav></div>
      <div className="footer-note"><p className="footer-label">LOOK SHARP. FEEL YOURSELF.</p><p>Your next great haircut<br />starts with a conversation.</p><a className="light-text-link" href={business.phoneHref}>Let’s make it happen <FiArrowUpRight /></a></div>
    </div><div className="footer-bottom"><div><span>© {new Date().getFullYear()} Light Barbershop. All rights reserved.</span><p className="footer-credit"><a href="https://www.alceix.com/" target="_blank" rel="nofollow noopener">Created by Alceix Group Limited</a></p></div><span>CENTEREACH, NY <i /> EST. 2005</span><a href="#main">Back to top ↑</a></div>
  </div></footer>;
}
