'use client';
import { usePathname } from 'next/navigation';
import { FiNavigation, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { business } from '@/data/light';
const whatsappHref = 'https://wa.me/15162742415?text=' + encodeURIComponent('Hi! I would like to book a haircut at Light Barbershop.');

export default function FloatingContact() {
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  return <>
  <a className="lx-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message Light Barbershop on WhatsApp"><FaWhatsapp aria-hidden="true" /></a>
  <nav className="mobile-book-bar" aria-label="Quick contact">
    <a href={business.phoneHref}><FiPhone aria-hidden="true" /> Call now</a>
    <a href={business.maps} target="_blank" rel="noopener noreferrer"><FiNavigation aria-hidden="true" /> Directions</a>
  </nav>
  </>;
}
