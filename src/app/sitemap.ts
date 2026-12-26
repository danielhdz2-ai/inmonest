import type { MetadataRoute } from 'next'
import { revalidate } from './sitemap-uris'
import { SITEMAP_GROUP_FILES, type SitemapGroup } from '@/lib/sitemap-xml'

/** Revalidación — ver src/lib/vercel-isr-config.ts */
export { revalidate }

/**
 * Sitemap index /sitemap.xml → sub-sitemaps por tipo:
 *   /sitemap-estaticas.xml   home, calculadoras, corporativas, agencias
 *   /sitemap-gestoria.xml    servicios /gestoria, hubs ciudad, landings ciudad×servicio (sin checkout)
 *   /sitemap-ciudades.xml    hubs /{ciudad} y /contratos-inmobiliarios/*
 *   /sitemap-blog.xml        artículos del blog
 *
 * Regla (docs/seo-indexacion.md): solo URLs 200, canónicas e indexables. Sin redirecciones,
 * sin noindex, sin parámetros/filtros y sin fichas /pisos.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date()
  return (Object.keys(SITEMAP_GROUP_FILES) as SitemapGroup[]).map((group) => ({
    url: `https://inmonest.com/${SITEMAP_GROUP_FILES[group]}`,
    lastModified: today,
  }))
}
