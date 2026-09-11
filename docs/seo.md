# Light Barbershop SEO

All public pages use `src/lib/seo.ts` for unique titles, descriptions, canonical URLs, Open Graph and Twitter cards. Published Firestore articles supply their own URL, image, author and dates. The sitemap contains the six main public routes plus published articles; static pages do not claim a new modification date on every request.

The business schema uses Schema.org `HairSalon` with the supplied name, address and telephone. Unverified coordinates, opening hours, payment methods and price range were removed. Article and breadcrumb JSON-LD are included on journal detail pages. Admin pages have `noindex` for both general crawlers and Googlebot; legacy routes use permanent redirects.

## Production domain

Set `NEXT_PUBLIC_LIGHT_SITE_URL` to the confirmed HTTPS origin before building for production. Do not substitute the reference website's address. The domain is currently unconfirmed. Without this setting, URLs use localhost and indexing is disabled. Development and Vercel preview deployments are also excluded from indexing. A configured production build enables public indexing automatically; the admin area remains excluded.

This is a build-time setting for prerendered pages and robots.txt. Rebuild/redeploy after changing it.

## Verification

Production build, TypeScript and targeted ESLint passed. Browser metadata checks cover all six main pages, the four published articles, social image responses, JSON-LD, admin exclusion, sitemap and permanent redirects. Results are saved in `artifacts/seo-check.json` after the crawl passes. Configured production, missing-domain production and preview indexing behavior were also checked separately.

External Google indexing and Search Console verification require the final domain and a public deployment; local checks do not establish search rankings.

References: [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [Schema.org HairSalon](https://schema.org/HairSalon), [Google local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).
