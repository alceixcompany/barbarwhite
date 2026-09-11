import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { getPublishedPost, getPublishedPosts } from '@/lib/publicContent';
import { BookingBanner } from '@/components/light/Sections';
import JournalSection from '@/components/light/JournalSection';
import { SITE_URL, pageMetadata, getBreadcrumbSchema } from '@/lib/seo';
import { isContentPreview, previewPosts, type PreviewSearchParams } from '@/lib/contentPreview';
import PreviewNotice from '@/components/light/PreviewNotice';
type Props = { params: Promise<{ slug: string }>; searchParams: PreviewSearchParams };
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const preview = await isContentPreview(searchParams);
  const slug = (await params).slug;
  const post = preview ? previewPosts.find(item => item.slug === slug) : await getPublishedPost(slug);
  if (!post) return { title: 'Story not found', robots: { index: false, follow: false, googleBot: { index: false, follow: false } } };
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, image: post.image, preview,
    article: { publishedTime: post.publishedDate, modifiedTime: post.modifiedDate, author: post.author } });
}
export default async function JournalArticle({ params, searchParams }: Props) {
  const preview = await isContentPreview(searchParams);
  const slug = (await params).slug;
  const post = preview ? previewPosts.find(item => item.slug === slug) : await getPublishedPost(slug); if (!post) notFound();
  const related = (preview ? previewPosts : await getPublishedPosts()).filter(item => item.slug !== post.slug).slice(0, 3);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
      image: new URL(post.image, SITE_URL).href, datePublished: post.publishedDate, dateModified: post.modifiedDate || post.publishedDate,
      author: { '@type': 'Organization', name: post.author || 'Light Barbershop', url: SITE_URL },
      publisher: { '@id': `${SITE_URL}/#barbershop` }, inLanguage: 'en-US',
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` } },
    getBreadcrumbSchema([{ name: 'Journal', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
  ];
  return <main id="main"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><header className="article-header"><div className="light-container"><Link href={preview ? "/blog?preview=1" : "/blog"} className="light-text-link"><FiArrowLeft /> Back to the journal</Link><p className="light-eyebrow">{post.category} · {post.readTime}</p><h1>{post.title}</h1><p>{post.excerpt}</p><div className="article-byline">{post.author} <span> / </span><time dateTime={post.publishedDate}>{post.publishedDate ? new Date(post.publishedDate + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : ''}</time></div></div></header><div className="article-cover"><Image src={post.image} alt={post.title} fill priority sizes="100vw" /></div>{preview && <PreviewNotice exitHref="/blog" />}<article className="article-body">{post.illustrative && <p className="article-image-note">Editorial image for illustration.</p>}{post.paragraphs.map((paragraph, index) => paragraph.length < 85 && !/[.!?]$/.test(paragraph) ? <h2 key={index}>{paragraph}</h2> : <p key={index}>{paragraph}</p>)}<Link href="/contact" className="light-text-link dark-link">Plan your visit <FiArrowUpRight /></Link></article><JournalSection posts={related} preview={preview} /><BookingBanner /></main>;
}
