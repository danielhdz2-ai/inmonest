import { LANDINGS_POR_CIUDAD } from '@/lib/gestoria-ciudades-inventario'
import { getGestoriaUrlsParaIndexar } from '@/lib/gestoria-indexar-urls'

/**
 * Barrios BCN con landing completa (todas las rutas /barcelona/.../[barrio]).
 * Debe coincidir con los slugs definidos en los módulos barcelona-*-barrios.
 */
export const SITEMAP_BCN_BARRIOS = new Set([
  'barceloneta',
  'ciutat-vella',
  'diagonal-mar',
  'eixample',
  'el-born',
  'el-carmel',
  'el-clot',
  'el-raval',
  'gracia',
  'horta',
  'horta-guinardo',
  'hostafrancs',
  'la-barceloneta',
  'la-marina',
  'les-corts',
  'montjuic',
  'nou-barris',
  'pedralbes',
  'poblenou',
  'sant-andreu',
  'sant-antoni',
  'sants',
  'sarria',
  'vila-olimpica',
])

/** Todas las landings comerciales por ciudad (arras, LAU, temporada, packs, etc.). */
export const SITEMAP_LANDING_IDS = new Set(LANDINGS_POR_CIUDAD.map((landing) => landing.id))

/**
 * Rutas de marketing gestoría/contratos que deben indexarse (sitemap + sin noindex).
 * Fuente única: inventario de landings + lista de URLs gestoría para GSC.
 */
function buildIndexableMarketingPaths(): Set<string> {
  const paths = new Set<string>([
    ...getGestoriaUrlsParaIndexar(),
    ...LANDINGS_POR_CIUDAD.flatMap((landing) => landing.ciudades.map((c) => landing.href(c))),
  ])
  return paths
}

const INDEXABLE_MARKETING_PATHS = buildIndexableMarketingPaths()

const BCN_BARRIO_PREFIX =
  /^\/barcelona\/(contrato-alquiler|contrato-arras|venta-completa|compra-completa|alquiler-temporada|contrato-alquiler-habitacion|pack-arras-comprador|pack-arras-vendedor)\/([^/]+)/

export function shouldIncludeBarcelonaBarrioInSitemap(path: string): boolean {
  const match = path.match(BCN_BARRIO_PREFIX)
  if (!match) return true
  return SITEMAP_BCN_BARRIOS.has(match[2])
}

/**
 * Landings /gestoria/servicio/ciudad y rutas del inventario comercial.
 */
export function shouldIncludeGestoriaDeepPathInSitemap(path: string): boolean {
  if (!path.startsWith('/gestoria/')) return true
  const depth = path.split('/').filter(Boolean).length
  if (depth <= 2) return true
  return INDEXABLE_MARKETING_PATHS.has(path)
}

export function shouldIncludePathInSitemap(path: string): boolean {
  if (!shouldIncludeBarcelonaBarrioInSitemap(path)) return false
  if (INDEXABLE_MARKETING_PATHS.has(path)) return true
  if (!path.startsWith('/gestoria/')) return true
  const depth = path.split('/').filter(Boolean).length
  if (depth <= 2) return true
  return false
}

/** Comprueba que una ruta de landing comercial está en la lista blanca de indexación. */
export function isGestoriaLandingPathIndexable(path: string): boolean {
  return INDEXABLE_MARKETING_PATHS.has(path)
}

/** Pregenera en build todos los barrios con contenido (evita 404 con dynamicParams: false). */
export function barcelonaBarrioStaticParams(barrioSlugs: readonly string[]) {
  return barrioSlugs.map((barrio) => ({ barrio }))
}