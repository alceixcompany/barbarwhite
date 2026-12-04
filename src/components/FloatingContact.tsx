'use client';
import { usePathname } from 'next/navigation';
import { FiNavigation, FiPhone } from 'react-icons/fi';
import { business } from '@/data/light';
export default function FloatingContact() {
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  return <nav className="mobile-book-bar" aria-label="Quick contact">
    <a href={business.phoneHref}><FiPhone aria-hidden="true" /> Call now</a>
    <a href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Directions</a>
  </nav>;
}
