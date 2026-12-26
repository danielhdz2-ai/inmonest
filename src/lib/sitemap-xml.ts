import { buildSitemapIndex, getSitemapGroups } from '@/app/sitemap-uris'

export type SitemapGroup = 'gestoria' | 'ciudades' | 'blog' | 'estaticas'

export const SITEMAP_GROUP_FILES: Record<SitemapGroup, string> = {
  estaticas: 'sitemap-estaticas.xml',
  gestoria: 'sitemap-gestoria.xml',
  ciudades: 'sitemap-ciudades.xml',
  blog: 'sitemap-blog.xml',
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** XML de un sitemap de tipo (formato urlset estándar de sitemaps.org). */
export function buildSitemapXml(group: SitemapGroup): string {
  const entries = getSitemapGroups()[group]
  const urls = entries
    .map((entry) => {
      const lastMod = entry.lastModified ? new Date(entry.lastModified).toISOString() : undefined
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(entry.url)}</loc>`,
        lastMod ? `    <lastmod>${lastMod}</lastmod>` : '',
        entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>` : '',
        entry.priority != null ? `    <priority>${entry.priority.toFixed(2)}</priority>` : '',
        '  </url>',
      ].filter(Boolean)
      return lines.join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

/** Sitemap index /sitemap.xml apuntando a los 4 sub-sitemaps por tipo. */
export function buildSitemapIndexXml(): string {
  const entries = buildSitemapIndex()
  const body = entries
    .map((entry) => {
      const lastMod = entry.lastModified ? new Date(entry.lastModified).toISOString() : undefined
      const lines = [
        '  <sitemap>',
        `    <loc>${escapeXml(entry.url)}</loc>`,
        lastMod ? `    <lastmod>${lastMod}</lastmod>` : '',
        '  </sitemap>',
      ].filter(Boolean)
      return lines.join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`
}
