'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPlus, FiX } from 'react-icons/fi';
import type { GalleryContent } from '@/lib/publicContent';
const LOOK_POSITIONS: Record<string, string> = { 'look-buzz-fade-line': '80% 60%', 'look-curly-mid-fade': 'center 62%' };
export default function Lookbook({ full = false, items, home = false, preview = false }: { full?: boolean; items: GalleryContent[]; home?: boolean; preview?: boolean }) {
  const looks = items.map(item => ({ image: item.src, title: item.title, category: item.tag, position: LOOK_POSITIONS[item.id] || (item.src.includes('barbershop-hero') ? '75% center' : 'center'), illustrative: item.illustrative }));
  const categories = ['All', ...new Set(looks.map(item => item.category))];
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = selected !== null;
  const visible = filter === 'All' ? looks : looks.filter(item => item.category === filter);
  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    modal?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { modal?.close(); document.body.style.overflow = previous; };
  }, [isOpen]);
  const current = selected === null ? null : visible[selected];
  function move(direction: number) { setSelected(index => index === null ? null : (index + direction + visible.length) % visible.length); }
  return <section className={`light-lookbook light-section ${home ? 'home-lookbook' : ''}`} id="lookbook"><div className="light-container"><div className="section-heading"><div><p className="light-eyebrow"><span /> THE LOOKBOOK</p><h2>A little inspiration.<br /><em>A lot of character.</em></h2></div><div className="section-heading-aside"><p>Fresh perspectives on timeless style.<br />Find a look that feels like you.</p>{!full && <Link href={preview ? "/gallery?preview=1" : "/gallery"} className="light-text-link dark-link">Explore the lookbook <FiArrowUpRight /></Link>}</div></div>
    {!home && <div className="lookbook-filters" role="group" aria-label="Filter lookbook">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>}
    <div className="lookbook-grid">{visible.length === 0 && <p className="public-empty">Fresh inspiration is on its way. Check back soon.</p>}{visible.map((item, index) => <button key={item.title} className="lookbook-item" onClick={() => setSelected(index)} aria-label={`View ${item.title}`}><Image src={item.image} alt={item.title} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw" style={{ objectPosition: item.position }} /><span className="lookbook-plus"><FiPlus /></span><span className="lookbook-caption"><small>{item.category}</small><strong>{item.title}</strong></span></button>)}</div>
    {looks.some(item => item.illustrative) && <p className="lookbook-note">An editorial collection of style and atmosphere. Illustrative images are included.</p>}
    <dialog ref={dialog} className="lightbox" aria-label={current?.title || 'Lookbook image'} onCancel={() => setSelected(null)} onClick={e => {if(e.target === e.currentTarget) setSelected(null);}} onKeyDown={e => {if(e.key === 'ArrowRight') move(1);if(e.key === 'ArrowLeft') move(-1);}}>
      {current && <div className="lightbox-content"><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image" autoFocus><FiX /></button><div className="lightbox-image"><Image src={current.image} alt={current.title} fill sizes="(max-width: 760px) 90vw, 75vw" /></div><div className="lightbox-bottom"><button onClick={() => move(-1)} aria-label="Previous image"><FiArrowLeft /></button><p>{current.title}<small>{(selected ?? 0) + 1} / {visible.length}</small></p><button onClick={() => move(1)} aria-label="Next image"><FiArrowRight /></button></div></div>}
    </dialog>
  </div></section>;
}
