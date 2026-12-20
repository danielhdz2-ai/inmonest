import type { Metadata } from 'next'
import { isGestoriaSolicitarPath } from '@/lib/gestoria-checkout-seo'
import { isMarketingPathIndexable, isPortalLegacyPath, PORTAL_LEGACY_ROBOTS } from '@/lib/portal-legacy-seo'
import { shouldIncludePathInSitemap } from '@/lib/sitemap-crawl-budget'

/**
 * Rutas gestoría con noindex explícito (excepciones puntuales).
 * Las landings ciudad × servicio se indexan por defecto; solo añade aquí páginas
 * que deban seguir accesibles pero fuera del índice.
 */
export const GESTORIA_NOINDEX_CITY_PATHS = new Set<string>([
  // Portal de acceso post-pago — noindex en metadata de la página; reservado por si se enlaza mal
])

/**
 * Silo financiación (nov 2026): accesible, indexable y follow.
 * Ya NO lleva noindex: Google puede indexar el hub y las landings ciudad; el silo queda
 * solo fuera del sitemap de gestoría y de los grids de navegación (crawl budget).
 */
export function isPrestamoParticularesPath(path: string): boolean {
  return path === '/gestoria/prestamo-particulares' || path.startsWith('/gestoria/prestamo-particulares/')
}

/** Alias legacy → compra-completa (301 en next.config + redirect en page). */
export function isAsesoriaCompraLegacyPath(path: string): boolean {
  return path === '/gestoria/asesoria-compra-piso' || path.startsWith('/gestoria/asesoria-compra-piso/')
}

export function isGestoriaPathIndexable(path: string): boolean {
  if (isGestoriaSolicitarPath(path)) return false
  if (isAsesoriaCompraLegacyPath(path)) return false
  if (!isMarketingPathIndexable(path)) return false
  if (!shouldIncludePathInSitemap(path)) return false
  return !GESTORIA_NOINDEX_CITY_PATHS.has(path)
}

export function gestoriaRobotsForPath(path: string): Metadata['robots'] {
  if (isPortalLegacyPath(path)) return PORTAL_LEGACY_ROBOTS
  return isGestoriaPathIndexable(path)
    ? { index: true, follow: true }
    : { index: false, follow: true }
}

export function withGestoriaIndexRobots(path: string, metadata: Metadata): Metadata {
  return { ...metadata, robots: gestoriaRobotsForPath(path) }
}
