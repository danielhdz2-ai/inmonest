import {
  GESTORIA_INDEXAR_PRIORIDAD_ALTA,
  GESTORIA_INDEXAR_PRIORIDAD_MEDIA,
} from '@/lib/gestoria-indexar-urls'
import { LANDINGS_POR_CIUDAD } from '@/lib/gestoria-ciudades-inventario'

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

const PRIORIDAD_SITEMAP = new Set([
  ...GESTORIA_INDEXAR_PRIORIDAD_ALTA,
  ...GESTORIA_INDEXAR_PRIORIDAD_MEDIA,
])

/** IDs de LANDINGS_POR_CIUDAD que entran en sitemap (sin silos noindex ni cola infinita). */
export const SITEMAP_LANDING_IDS = new Set([
  'contrato-arras',
  'contrato-alquiler',
  'contratos-inmobiliarios',
  'gestoria-hub',
  'venta-completa',
  'compra-completa',
  'pack-arras-documental',
  'alquiler-temporada',
])

/** Rutas /gestoria/servicio/ciudad de landings incluidas en el inventario acotado del sitemap. */
const SITEMAP_GESTORIA_LANDING_CIUDAD_PATHS = new Set(
  LANDINGS_POR_CIUDAD.filter((landing) => SITEMAP_LANDING_IDS.has(landing.id)).flatMap((landing) =>
    landing.ciudades.map((ciudad) => landing.href(ciudad)),
  ),
)

const BCN_BARRIO_PREFIX =
  /^\/barcelona\/(contrato-alquiler|contrato-arras|venta-completa|compra-completa|alquiler-temporada|contrato-alquiler-habitacion|pack-arras-comprador|pack-arras-vendedor)\/([^/]+)/

export function shouldIncludeBarcelonaBarrioInSitemap(path: string): boolean {
  const match = path.match(BCN_BARRIO_PREFIX)
  if (!match) return true
  return SITEMAP_BCN_BARRIOS.has(match[2])
}

/**
 * Landings profundas /gestoria/servicio/ciudad: lista de prioridad GSC o inventario
 * explícito (pack-arras, venta/compra completa, etc.). Evita miles de silos no listados.
 */
export function shouldIncludeGestoriaDeepPathInSitemap(path: string): boolean {
  if (!path.startsWith('/gestoria/')) return true
  const depth = path.split('/').filter(Boolean).length
  if (depth <= 2) return true
  if (PRIORIDAD_SITEMAP.has(path)) return true
  return SITEMAP_GESTORIA_LANDING_CIUDAD_PATHS.has(path)
}

export function shouldIncludePathInSitemap(path: string): boolean {
  if (!shouldIncludeBarcelonaBarrioInSitemap(path)) return false
  if (!shouldIncludeGestoriaDeepPathInSitemap(path)) return false
  return true
}

/** Pregenera en build todos los barrios con contenido (evita 404 con dynamicParams: false). */
export function barcelonaBarrioStaticParams(barrioSlugs: readonly string[]) {
  return barrioSlugs.map((barrio) => ({ barrio }))
}