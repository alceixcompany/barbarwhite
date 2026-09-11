import Image from 'next/image';
export default function BrandMark({ compact = false }: { compact?: boolean; dark?: boolean }) {
  return <span className={`light-brand ${compact ? 'light-brand-compact' : ''}`}>
    <Image src="/light/light-logo.webp" alt="" width={64} height={78} className="light-brand-emblem" priority />
    <span className="light-brand-type"><strong>LIGHT</strong><span>BARBERSHOP</span></span>
  </span>;
}
