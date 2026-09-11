'use client';
import { usePathname } from 'next/navigation';
import { FiPhone, FiArrowUpRight } from 'react-icons/fi';
import { business } from '@/data/light';
export default function FloatingContact() {
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  return <a href={business.phoneHref} className="mobile-book"><FiPhone /> CALL TO BOOK YOUR VISIT <FiArrowUpRight /></a>;
}
