import { buildSitemapIndexXml } from '@/lib/sitemap-xml'

/** ISR 7 días — ver src/lib/vercel-isr-config.ts */
export const revalidate = 604_800

/** Sitemap index (Next.js `sitemap.ts` solo genera urlset, no sitemapindex). */
export function GET() {
  return new Response(buildSitemapIndexXml(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=604800',
    },
  })
}