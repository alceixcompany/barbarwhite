import Link from 'next/link';
export default function PreviewNotice({ exitHref = '/' }: { exitHref?: string }) {
  return <aside className="content-preview-notice" aria-label="Local content preview"><span>LOCAL PREVIEW · Sample gallery & journal content</span><Link href={exitHref}>View published content ↗</Link></aside>;
}
