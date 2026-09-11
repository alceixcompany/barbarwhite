import { permanentRedirect } from 'next/navigation';
export default async function LegacyPage({params}: {params: Promise<{slug:string}>}) { permanentRedirect(`/blog/${encodeURIComponent((await params).slug)}`); }
