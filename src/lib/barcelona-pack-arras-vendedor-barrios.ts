import type { PackArrasVendedorCiudadConfig } from '@/lib/pack-arras-vendedor-ciudad-data'
import { PACK_ARRAS_VENDEDOR_CIUDADES } from '@/lib/pack-arras-vendedor-ciudad-data'
import type { BarcelonaPackArrasVendedorBarrioConfig } from '@/lib/barcelona-pack-arras-vendedor-barrios-types'
import {
  BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE1,
  BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE1,
} from '@/lib/barcelona-pack-arras-vendedor-barrios-lote1'
import {
  BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE2,
  BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE2,
} from '@/lib/barcelona-pack-arras-vendedor-barrios-lote2'

export type { BarcelonaPackArrasVendedorBarrioConfig } from '@/lib/barcelona-pack-arras-vendedor-barrios-types'

export const BARCELONA_PACK_ARRAS_VENDEDOR_BASE = '/barcelona/pack-arras-vendedor'

export const BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS = [
  ...BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE1,
  ...BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE2,
] as const

export type BarcelonaPackArrasVendedorBarrioSlug = (typeof BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS)[number]

const BARRIOS: Record<string, BarcelonaPackArrasVendedorBarrioConfig> = {
  ...BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE1,
  ...BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE2,
}

export function getBarcelonaPackArrasVendedorBarrio(
  slug: string,
): BarcelonaPackArrasVendedorBarrioConfig | undefined {
  return BARRIOS[slug as BarcelonaPackArrasVendedorBarrioSlug]
}

export function listBarcelonaPackArrasVendedorBarrios(): BarcelonaPackArrasVendedorBarrioConfig[] {
  return BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS.map((s) => BARRIOS[s])
}

export function getBarcelonaPackArrasVendedorBarrioPaths(): string[] {
  return BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS.map((s) => `${BARCELONA_PACK_ARRAS_VENDEDOR_BASE}/${s}`)
}

export function buildPackArrasVendedorBarrioViewConfig(
  barrio: BarcelonaPackArrasVendedorBarrioConfig,
): PackArrasVendedorCiudadConfig {
  const city = PACK_ARRAS_VENDEDOR_CIUDADES.barcelona
  return {
    ...city,
    slug: 'barcelona',
    nombre: `${barrio.nombre}, Barcelona`,
    testimoniosLanding: barrio.testimoniosLanding,
    precioEjemploPiso: barrio.precioEjemploPiso,
    meta: barrio.meta,
    hero: barrio.hero,
    zonas: [barrio.nombre, barrio.distrito, 'Barcelona', ...city.zonas.slice(0, 4)],
    faqPrioritarias: barrio.faqs,
  }
}