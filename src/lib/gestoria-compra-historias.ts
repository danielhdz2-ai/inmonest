import { servicioSlugIsDueDiligencePack } from '@/lib/due-diligence-servicio-registry'

/** Slugs de landings de gestoría donde mostramos historias de acompañamiento de compra. */
const COMPRA_ACOMPANAMIENTO_SLUGS = new Set([
  'compra-completa-reserva-escritura',
  'ayuda-en-la-compra',
  'pack-due-diligence-precompra',
  'reserva-compra',
  'pack-arras-revision-documental',
  'pack-arras-plus-comprador',
])

export function shouldShowGestoriaCompraHistorias(servicioSlug: string): boolean {
  if (COMPRA_ACOMPANAMIENTO_SLUGS.has(servicioSlug)) return true
  if (servicioSlugIsDueDiligencePack(servicioSlug)) return true
  return false
}