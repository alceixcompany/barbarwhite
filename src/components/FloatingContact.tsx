'use client';
import { usePathname } from 'next/navigation';
import { FiInstagram, FiNavigation, FiPhone } from 'react-icons/fi';
import { business } from '@/data/light';

export default function FloatingContact() {
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  return <>
  <a className="lx-instagram" href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Message Light Barbershop on Instagram (${business.instagramHandle})`}><FiInstagram aria-hidden="true" /></a>
  <nav className="mobile-book-bar" aria-label="Quick contact">
    <a className="mbb-ig" href={business.instagram} target="_blank" rel="noopener noreferrer"><FiInstagram aria-hidden="true" /> Instagram</a>
    <a href={business.phoneHref}><FiPhone aria-hidden="true" /> Call</a>
    <a href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Directions</a>
  </nav>
  </>;
}
