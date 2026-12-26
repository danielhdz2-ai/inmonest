import { buildSitemapXml } from '@/lib/sitemap-xml'

/** ISR 7 días — ver src/lib/vercel-isr-config.ts */
export const revalidate = 604_800

export function GET() {
  return new Response(buildSitemapXml('estaticas'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=604800',
    },
  })
}
