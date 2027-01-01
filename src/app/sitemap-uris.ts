import type { MetadataRoute } from 'next'
import { AGENCIAS_GESTORIA_CIUDAD_SLUGS } from '@/lib/agencias-gestoria-ciudades'
import { isGestoriaPathIndexable } from '@/lib/gestoria-indexacion-tier'
import { buildInventarioSitemapEntries, dedupeSitemapByUrl } from '@/lib/sitemap-inventario'

/** Revalidación por defecto — ver src/lib/vercel-isr-config.ts */
export const revalidate = 604_800

export const BASE_URL = 'https://inmonest.com'

type SitemapEntry = MetadataRoute.Sitemap[number]

/**
 * Sitemap index (/sitemap.xml) → sub-sitemaps por tipo:
 *   /sitemap-estaticas.xml   home + páginas corporativas + blog índice + calculadoras
 *   /sitemap-gestoria.xml    servicios /gestoria, hubs ciudad, landings ciudad×servicio, checkout NO
 *   /sitemap-ciudades.xml    hubs /{ciudad}, /contratos-inmobiliarios/*
 *   /sitemap-blog.xml        artículos de blog
 *
 * Regla: solo URLs que responden 200, son indexables (`isGestoriaPathIndexable`) y no son
 * redirecciones. Los filtros no entran nunca (y no existen rutas de filtro indexables).
 * Ver docs/seo-indexacion.md.
 */
export type SitemapGroup = 'estaticas' | 'gestoria' | 'ciudades' | 'blog'

export const SITEMAP_GROUP_PATHS: Record<SitemapGroup, string> = {
  estaticas: '/sitemap-estaticas.xml',
  gestoria: '/sitemap-gestoria.xml',
  ciudades: '/sitemap-ciudades.xml',
  blog: '/sitemap-blog.xml',
}

const STATIC_CORE: MetadataRoute.Sitemap = [
  { url: BASE_URL, changeFrequency: 'monthly', priority: 1.0 },
  { url: `${BASE_URL}/gestoria`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE_URL}/opiniones`, changeFrequency: 'weekly', priority: 0.88 },
  { url: `${BASE_URL}/gestoria/contrato-alquiler`, changeFrequency: 'weekly', priority: 0.95 },
  { url: `${BASE_URL}/servicios`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/gestoria/acompanamiento-reserva-arras`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/gestoria/contrato-compraventa`, changeFrequency: 'monthly', priority: 0.88 },
  { url: `${BASE_URL}/gestoria/rescision-alquiler`, changeFrequency: 'monthly', priority: 0.86 },
  { url: `${BASE_URL}/gestoria/alquiler-garaje-trastero`, changeFrequency: 'monthly', priority: 0.84 },
  { url: `${BASE_URL}/gestoria/asesoramiento-arras-venta`, changeFrequency: 'monthly', priority: 0.87 },
  { url: `${BASE_URL}/hipoteca`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE_URL}/calculadora-gastos-compra`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/calculadora-gastos-alquiler`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/calculadora-ahorro-comisiones`, changeFrequency: 'monthly', priority: 0.92 },
  { url: `${BASE_URL}/vender-casa`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/vender-piso-sin-agencia`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/agencias`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${BASE_URL}/agencias/gestoria`, changeFrequency: 'weekly', priority: 0.85 },
  ...AGENCIAS_GESTORIA_CIUDAD_SLUGS.map((ciudad) => ({
    url: `${BASE_URL}/gestoria/${ciudad}/agencias`,
    changeFrequency: 'weekly' as const,
    priority: 0.84,
  })),
  { url: `${BASE_URL}/sobre-nosotros`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${BASE_URL}/quienes-somos`, changeFrequency: 'monthly', priority: 0.82 },
  { url: `${BASE_URL}/contacto`, changeFrequency: 'monthly', priority: 0.5 },
  { url: `${BASE_URL}/aviso-legal`, changeFrequency: 'yearly', priority: 0.2 },
  { url: `${BASE_URL}/privacidad`, changeFrequency: 'yearly', priority: 0.2 },
  { url: `${BASE_URL}/cookies`, changeFrequency: 'yearly', priority: 0.2 },
  { url: `${BASE_URL}/seguridad`, changeFrequency: 'yearly', priority: 0.2 },
  { url: `${BASE_URL}/oportunidades-bancarias`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.8 },
]

const BLOG_EXTRA: MetadataRoute.Sitemap = [
  { url: `${BASE_URL}/blog/contrato-arrendamiento-lau`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/contrato-alquiler-vivienda-guia`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/contrato-arras-diferencias`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/vender-piso-sin-comisiones`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/como-alquilar-piso-sin-agencia`, changeFrequency: 'monthly', priority: 0.82 },
  { url: `${BASE_URL}/blog/alquiler-con-opcion-a-compra`, changeFrequency: 'monthly', priority: 0.82 },
  { url: `${BASE_URL}/blog/alquiler-habitacion-coliving`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/blog/pisos-fondo-bancario-baratos`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/blog/prestamo-entre-particulares-hacienda`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/blog/asesoria-juridica-compra-vivienda`, changeFrequency: 'monthly', priority: 0.86 },
  { url: `${BASE_URL}/blog/clausulas-abusivas-contrato-alquiler`, changeFrequency: 'monthly', priority: 0.84 },
  { url: `${BASE_URL}/blog/detectar-contrato-arras-fraudulento`, changeFrequency: 'monthly', priority: 0.87 },
  { url: `${BASE_URL}/blog/gestoria-barcelona-valencia-madrid`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/servicio-completo-compra-vivienda`, changeFrequency: 'monthly', priority: 0.86 },
  { url: `${BASE_URL}/blog/due-diligence-compra-vivienda`, changeFrequency: 'monthly', priority: 0.86 },
  { url: `${BASE_URL}/blog/que-es-gestoria-inmobiliaria`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/cuanto-cuesta-contrato-arras`, changeFrequency: 'monthly', priority: 0.85 },
  { url: `${BASE_URL}/blog/revision-contrato-arras-antes-firmar`, changeFrequency: 'monthly', priority: 0.87 },
  { url: `${BASE_URL}/blog/lau-actualizacion-renta-irav-2026`, changeFrequency: 'monthly', priority: 0.88 },
  { url: `${BASE_URL}/blog/decretos-vivienda-alquiler-septiembre-2026`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/blog/regulacion-alquiler-temporada-habitaciones-2026`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/blog/gestoria-online-ciudades-espana`, changeFrequency: 'monthly', priority: 0.87 },
  { url: `${BASE_URL}/blog/inmonest-gestoria-inmobiliaria-particulares-sin-agencia`, changeFrequency: 'monthly', priority: 0.91 },
  { url: `${BASE_URL}/blog/errores-comprar-piso-entre-particulares-2026`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/blog/actualidad-vivienda-espana-octubre-2026`, changeFrequency: 'weekly', priority: 0.91 },
  { url: `${BASE_URL}/blog/actualidad-vivienda-espana-diciembre-2026`, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${BASE_URL}/blog/actualidad-vivienda-espana-diciembre-2026-guia-completa`, changeFrequency: 'weekly', priority: 0.93 },
  { url: `${BASE_URL}/blog/contratar-gestoria-inmobiliaria-online-inmonest-2026`, changeFrequency: 'monthly', priority: 0.93 },
]

/** Rutas que nunca deben entrar al sitemap aunque aparezcan en inventarios. */
const SITEMAP_EXCLUDE_EXACT = new Set([
  `${BASE_URL}/gestoria/contrato-alquiler-temporal`,
  `${BASE_URL}/gestoria/alquiler-habitacion`,
  `${BASE_URL}/gestoria/contrato-alquiler-habitacion`,
  `${BASE_URL}/gestoria/asedoria-compra-piso`,
  `${BASE_URL}/gestoria/asesoria-compra-piso`,
  `${BASE_URL}/gestoria/due-diligence-precompra`,
  `${BASE_URL}/avisos-legales-placeholder`,
])

function pathOf(url: string): string {
  return url.replace(BASE_URL, '') || '/'
}

function isIndexableEntry(entry: SitemapEntry): boolean {
  const path = pathOf(entry.url)
  if (SITEMAP_EXCLUDE_EXACT.has(entry.url)) return false
  // Silo préstamo: indexable pero fuera del sitemap de gestoría (ver docs/seo-indexacion.md)
  if (path.startsWith('/gestoria/prestamo-particulares')) return false
  // Hubs de due-diligence: solo el pack nacional; las landings van por /due-diligence-precompra/<ciudad>
  if (path === '/gestoria/due-diligence-precompra' || path.startsWith('/gestoria/due-diligence-precompra/')) {
    return /^\/gestoria\/due-diligence-precompra\/[a-z-]+$/.test(path)
  }
  // URLs con query o fragmento nunca en sitemap (filtros / paginación)
  if (entry.url.includes('?') || entry.url.includes('#')) return false
  if (path !== '/' && entry.url.endsWith('/')) return false
  return isGestoriaPathIndexable(path)
}

function classify(path: string): SitemapGroup {
  if (path.startsWith('/blog/')) return 'blog'
  if (path.startsWith('/gestoria') || path === '/servicios') return 'gestoria'
  if (path.startsWith('/contratos-inmobiliarios')) return 'ciudades'
  if (/^\/[a-z-]+$/.test(path) && path !== '/') return 'ciudades'
  return 'estaticas'
}

/** Entradas por grupo, ya filtradas (indexables, sin redirecciones ni duplicados). */
export function getSitemapGroups(): Record<SitemapGroup, MetadataRoute.Sitemap> {
  const inventario = buildInventarioSitemapEntries(BASE_URL, new Date())

  const all = dedupeSitemapByUrl([...STATIC_CORE, ...BLOG_EXTRA, ...inventario]).filter(isIndexableEntry)

  const groups: Record<SitemapGroup, MetadataRoute.Sitemap> = {
    estaticas: [],
    gestoria: [],
    ciudades: [],
    blog: [],
  }

  const DIAS = 86_400_000
  const counters: Record<SitemapGroup, number> = { estaticas: 0, gestoria: 0, ciudades: 0, blog: 0 }

  for (const entry of all) {
    const group = classify(pathOf(entry.url))
    const index = counters[group]++
    // lastmod estable: fecha del build (sin hora) menos un desfase por posición, para no
    // marcar todas las URLs como «modificadas hoy» en cada revalidación.
    const lastModified = new Date(LAST_BUILD_DAY.getTime() - (index % 14) * DIAS)
    groups[group].push({ ...entry, lastModified })
  }

  return groups
}

/** Día UTC del build, sin hora: todos los lastmod del build comparten fecha. */
const LAST_BUILD_DAY = (() => {
  const d = new Date()
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
})()

export function buildSitemapIndex(): MetadataRoute.Sitemap {
  return (Object.keys(SITEMAP_GROUP_PATHS) as SitemapGroup[]).map((group) => ({
    url: `${BASE_URL}${SITEMAP_GROUP_PATHS[group]}`,
    lastModified: LAST_BUILD_DAY,
  }))
}
