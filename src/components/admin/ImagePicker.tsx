'use client';
import Image from 'next/image';
import { useState } from 'react';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { messageFor } from './useCollection';
export const assets = [{ src: '/light/barbershop-hero.webp', title: 'Salon atmosferi' }, { src: '/light/haircut-craft.webp', title: 'Kesim ustalığı' }, { src: '/light/style-portrait.webp', title: 'Modern klasik' }, { src: '/light/grooming-ritual.webp', title: 'Bakım ritüeli' }, { src: '/light/fade-detail.webp', title: 'Fade ayrıntısı' }, { src: '/light/beard-ritual.webp', title: 'Sakal bakımı' }];
export default function ImagePicker({ value, onChange, onBusy }: { value: string; onChange: (value: string) => void; onBusy: (value: boolean) => void }) {
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  async function upload(file?: File) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type) || file.size > 8 * 1024 * 1024) { setError('JPEG, PNG, WebP veya AVIF seçin. En fazla 8 MB.'); return; }
    setBusy(true); onBusy(true); setError('');
    try { const extension = file.type.split('/')[1]; const location = ref(storage, `editorial/${crypto.randomUUID()}.${extension}`); await uploadBytes(location, file, { contentType: file.type }); onChange(await getDownloadURL(location)); } catch (e) { setError(messageFor(e)); } finally { setBusy(false); onBusy(false); }
  }
  return <fieldset className="admin-image-picker"><legend>Kapak görseli</legend><div className="admin-asset-grid">{assets.map(asset => <button key={asset.src} type="button" onClick={() => onChange(asset.src)} aria-label={asset.title} aria-pressed={value === asset.src}><Image src={asset.src} alt={asset.title} width={160} height={100} /><span>{asset.title}</span></button>)}</div><label>Görsel adresi<input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder="/light/... veya https://..." required /></label><label className="admin-upload">{busy ? 'Görsel yükleniyor…' : 'Bilgisayardan görsel yükle'}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={e => upload(e.target.files?.[0])} /></label><small>Hazır görseller temsilidir. Kendi fotoğraflarınızı yüklediğinizde temsilî görsel seçeneğini kapatabilirsiniz.</small>{error && <p className="admin-error" role="alert">{error}</p>}</fieldset>;
}
