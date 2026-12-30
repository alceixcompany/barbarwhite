// GEO (ALCEIX): /llms.txt for generative search engines (ChatGPT, Perplexity, Gemini).
// Built only from facts already published on this site (src/data, src/lib/seo).
import { SITE_URL, SEO_CONFIG } from '@/lib/seo';
import { business, hours, servicePrices } from '@/data/light';
import { localPages } from '@/data/localPages';
import { getPublishedPosts } from '@/lib/publicContent';

export const revalidate = 86400;

export async function GET() {
  const url = (path: string) => `${SITE_URL}${path}`;
  let posts: Awaited<ReturnType<typeof getPublishedPosts>> = [];
  try { posts = await getPublishedPosts(); } catch { posts = []; }

  const area = localPages.filter(p => p.kind === 'area');
  const services = localPages.filter(p => p.kind === 'service');
  const a = SEO_CONFIG.address;

  const body = [
    `# ${SEO_CONFIG.name}`,
    '',
    `> ${SEO_CONFIG.fullDescription}`,
    '',
    '## Visit',
    `- Address: ${a.street}, ${a.city}, ${a.state} ${a.postalCode}, USA`,
    `- Phone: ${business.phone}`,
    `- Hours: ${hours.summary}, ${hours.range} (Eastern Time)`,
    `- Google Maps: ${business.maps}`,
    `- Instagram: ${business.instagram}`,
    '',
    '## Prices (USD)',
    ...servicePrices.map(s => `- ${s.title}${s.detail ? ` (${s.detail})` : ''}: $${s.price}`),
    '',
    '## Main pages',
    `- [Home](${url('/')}): ${SEO_CONFIG.shortDescription}`,
    `- [Services & prices](${url('/services')})`,
    `- [About](${url('/about')})`,
    `- [Gallery](${url('/gallery')})`,
    `- [Contact & directions](${url('/contact')})`,
    `- [The Journal (blog)](${url('/blog')})`,
    '',
    '## Services',
    ...services.map(p => `- [${p.short}](${url(`/${p.slug}`)}): ${p.description}`),
    '',
    '## Areas served',
    ...area.map(p => `- [${p.short}](${url(`/${p.slug}`)}): ${p.description}`),
    ...(posts.length ? ['', '## The Journal', ...posts.map(p => `- [${p.title}](${url(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ''}`)] : []),
    '',
    '## Optional',
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
