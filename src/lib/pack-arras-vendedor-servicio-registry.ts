import {
  PACK_ARRAS_VENDEDOR_SERVICIO_BLOQUES,
  type PackArrasVendedorServicioBloque,
} from '@/lib/pack-arras-vendedor-servicio-content'
import { PACK_ARRAS_VENDEDOR_PRECIO } from '@/lib/pack-arras-vendedor-ciudad-data'

export type PackArrasVendedorServicioMeta = {
  precio: number
  bloques: PackArrasVendedorServicioBloque[]
  nav: { id: string; label: string }[]
  sectionId: string
  eyebrow: string
  heading: string
  introSuffix: string
  idPrefix: string
  overlayProductLabel: string
  ctaLabel: string
  ctaCierre: string
}

export function getPackArrasVendedorServicioMeta(): PackArrasVendedorServicioMeta {
  const bloques = PACK_ARRAS_VENDEDOR_SERVICIO_BLOQUES
  const precio = PACK_ARRAS_VENDEDOR_PRECIO

  return {
    precio,
    bloques,
    nav: bloques.map((b) => ({ id: b.id, label: b.kicker })),
    sectionId: 'como-funciona-pack-arras-vendedor',
    eyebrow: 'Qué incluye el Pack Arras Plus Vendedor',
    heading: 'Cómo funciona el Pack Arras Vendedor, paso a paso',
    introSuffix:
      'gestor asignado, arras redactadas para vendedor, revisión documental y despacho Les Corts sin suplemento',
    idPrefix: 'pack-arras-vendedor-paso',
    overlayProductLabel: 'PACK ARRAS VENDEDOR · INMONEST',
    ctaLabel: 'Contratar pack vendedor',
    ctaCierre: '¿Listo para vender con arras y documentación en',
  }
}