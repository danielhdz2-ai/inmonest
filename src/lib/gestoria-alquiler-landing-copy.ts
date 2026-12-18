/**
 * Títulos y leads de hero para landings de gestoría (particulares).
 * Variantes distintas por slug, mensaje común: Inmonest tramita redacción/revisión de contratos.
 */

export type GestoriaLandingHeroKind =
  | 'habitacion'
  | 'lau'
  | 'temporada'
  | 'arras'
  | 'revision-arras'
  | 'venta-completa'
  | 'compra-completa'
  | 'due-diligence'
  | 'local-comercial'
  | 'pack-arras-comprador'
  | 'pack-arras-vendedor'

function variantIndex(slug: string, count: number): number {
  let h = 0
  for (let i = 0; i < slug.length; i++) {
    h = (h + slug.charCodeAt(i) * (i + 7)) % count
  }
  return h
}

function applyNombre(template: string, nombre: string): string {
  return template.replace(/\{nombre\}/g, nombre)
}

const HABITACION_H1: string[] = [
  'Contrato de alquiler de habitación en {nombre}: redacción y revisión para particulares',
  '¿Alquilas o alquilas habitación en {nombre}? Inmonest tramita tu contrato',
  'Trámite de contrato de habitación en {nombre} — propietarios e inquilinos particulares',
  'Redacción de contrato de habitación en {nombre} según la normativa vigente',
  'Contrato de habitación en {nombre}: gestoría de alquiler para particulares',
  'En {nombre}, tu contrato de habitación redactado y revisado por Inmonest',
  'Alquiler de habitación en {nombre}: trámites de contrato para particulares',
  'Particulares en {nombre}: contrato de habitación con redacción y asesoramiento',
]

const LAU_H1: string[] = [
  'Contrato de alquiler en {nombre}: redacción y revisión LAU para particulares',
  '¿Alquilas o alquilas piso en {nombre}? Inmonest tramita tu contrato de alquiler',
  'Trámite de contrato LAU en {nombre} — propietarios e inquilinos particulares',
  'Redacción de contrato de alquiler en {nombre} (Ley de Vivienda y LAU)',
  'Alquiler de vivienda en {nombre}: gestoría de contrato para particulares',
  'En {nombre}, tu contrato de alquiler redactado y revisado por Inmonest',
  'Contrato LAU en {nombre}: trámites de alquiler para particulares sin agencia',
  'Particulares en {nombre}: contrato de alquiler con redacción y revisión',
]

const TEMPORADA_H1: string[] = [
  'Contrato de alquiler de temporada en {nombre}: redacción para particulares',
  '¿Alquilas por temporada en {nombre}? Inmonest tramita tu contrato',
  'Trámite de contrato temporal en {nombre} — propietarios e inquilinos particulares',
  'Alquiler de temporada en {nombre}: gestoría de contrato según normativa vigente',
  'En {nombre}, contrato temporal redactado y revisado por Inmonest',
  'Particulares en {nombre}: contrato de temporada con redacción y asesoramiento',
  'Contrato temporada en {nombre}: trámites online para particulares sin agencia',
  'Redacción de contrato de alquiler temporal en {nombre} — Inmonest',
]

const ARRAS_H1: string[] = [
  'Contrato de arras en {nombre}: redacción y revisión para particulares',
  '¿Compras o vendes en {nombre}? Inmonest tramita tus arras penitenciales',
  'Trámite de arras en {nombre} — compradores y vendedores particulares',
  'Arras penitenciales en {nombre}: redacción según normativa vigente',
  'En {nombre}, tus arras redactadas y revisadas por Inmonest',
  'Particulares en {nombre}: contrato de arras con gestoría online',
  'Señal de compraventa en {nombre}: trámites de contrato para particulares',
  'Redacción de arras en {nombre} sin comisión de agencia',
]

const REVISION_ARRAS_H1: string[] = [
  'Revisión de contrato de arras en {nombre} para particulares',
  '¿Vas a firmar arras en {nombre}? Inmonest revisa y corrige el contrato',
  'Trámite de revisión de arras en {nombre} — compradores y vendedores',
  'En {nombre}, revisión y corrección de arras antes de firmar',
  'Particulares en {nombre}: revisión jurídica de tu contrato de arras',
  'Contrato de arras en {nombre}: revisión profesional por Inmonest',
  'Revisa tus arras en {nombre} con un gestor inmobiliario — particulares',
  'Corrección de arras en {nombre} según normativa vigente',
]

const VENTA_COMPLETA_H1: string[] = [
  'Venta de piso en {nombre}: Inmonest tramita hasta escritura — particulares',
  '¿Vendes en {nombre} sin agencia? Gestoría completa para particulares',
  'Trámite de venta en {nombre}: de la reserva a notaría con Inmonest',
  'Vendedor particular en {nombre}: contratos y trámites con gestor asignado',
  'En {nombre}, venta entre particulares con redacción y seguimiento legal',
  'Pack venta completa en {nombre}: sin comisión sobre el precio del piso',
  'Gestoría de venta en {nombre} para propietarios particulares',
  'Vende tu piso en {nombre} con trámites online y asesoramiento legal',
]

const COMPRA_COMPLETA_H1: string[] = [
  'Compra de piso en {nombre}: Inmonest tramita hasta escritura — particulares',
  '¿Compras en {nombre} a un particular? Gestoría completa sin agencia',
  'Trámite de compra en {nombre}: arras, revisión y camino a notaría',
  'Comprador particular en {nombre}: contratos y due diligence con gestor',
  'En {nombre}, compra entre particulares con redacción y seguimiento legal',
  'Pack compra completa en {nombre}: tarifa plana para particulares',
  'Gestoría de compra en {nombre} con asesoramiento hasta escritura',
  'Compra tu piso en {nombre} con trámites online y revisión documental',
]

const DUE_DILIGENCE_H1: string[] = [
  'Due diligence precompra en {nombre} para compradores particulares',
  '¿Compras piso de particular en {nombre}? Inmonest revisa la documentación',
  'Trámite de due diligence en {nombre} antes de firmar arras',
  'En {nombre}, revisión legal del inmueble para particulares',
  'Comprador particular en {nombre}: auditoría documental con Inmonest',
  'Revisión registral en {nombre} antes de la señal — particulares',
  'Due diligence en {nombre}: trámites de compra sin agencia',
  'Verifica el piso en {nombre} con gestoría para particulares',
]

const LOCAL_COMERCIAL_H1: string[] = [
  'Contrato de alquiler de local en {nombre}: redacción para particulares',
  '¿Alquilas o arriendas local en {nombre}? Inmonest tramita el contrato',
  'Trámite de contrato de local comercial en {nombre} — particulares',
  'Alquiler de local en {nombre}: gestoría LAU empresarial sin agencia',
  'En {nombre}, contrato de local redactado y revisado por Inmonest',
  'Particulares en {nombre}: contrato de local con redacción y asesoramiento',
  'Local comercial en {nombre}: trámites de alquiler para particulares',
  'Redacción de contrato de local en {nombre} según normativa vigente',
]

const PACK_ARRAS_COMPRADOR_H1: string[] = [
  'Pack Arras comprador en {nombre}: redacción y documentación para particulares',
  '¿Compras en {nombre}? Inmonest tramita arras más revisión documental',
  'Trámite pack arras en {nombre} — comprador particular',
  'Arras blindadas en {nombre} con informe documental — particulares',
  'En {nombre}, pack arras plus con gestor inmobiliario asignado',
  'Comprador en {nombre}: arras y due diligence en un solo trámite',
  'Pack arras comprador en {nombre} sin comisión de agencia',
  'Señal segura en {nombre}: redacción y auditoría para particulares',
]

const PACK_ARRAS_VENDEDOR_H1: string[] = [
  'Pack Arras vendedor en {nombre}: redacción para particulares',
  '¿Vendes en {nombre}? Inmonest tramita tus arras penitenciales',
  'Trámite pack arras vendedor en {nombre} — sin comisión sobre el piso',
  'Arras para vender en {nombre} con gestoría online',
  'En {nombre}, pack arras vendedor redactado por Inmonest',
  'Vendedor particular en {nombre}: arras y expediente documental',
  'Pack vendedor en {nombre}: trámites de señal para particulares',
  'Redacción de arras de venta en {nombre} — particulares',
]

const H1_BY_KIND: Record<GestoriaLandingHeroKind, string[]> = {
  habitacion: HABITACION_H1,
  lau: LAU_H1,
  temporada: TEMPORADA_H1,
  arras: ARRAS_H1,
  'revision-arras': REVISION_ARRAS_H1,
  'venta-completa': VENTA_COMPLETA_H1,
  'compra-completa': COMPRA_COMPLETA_H1,
  'due-diligence': DUE_DILIGENCE_H1,
  'local-comercial': LOCAL_COMERCIAL_H1,
  'pack-arras-comprador': PACK_ARRAS_COMPRADOR_H1,
  'pack-arras-vendedor': PACK_ARRAS_VENDEDOR_H1,
}

const GESTORIA_LEADS: string[] = [
  'Inmonest tramita los trámites de contrato para particulares: redacción, revisión y asesoramiento según la normativa vigente, con gestor asignado y seguimiento online.',
  'Nos encargamos del trámite completo — redactamos, revisamos cláusulas y te acompañamos hasta la firma. Solo particulares, sin comisión de agencia.',
  'Redacción profesional, revisión jurídica y asesoramiento en cada paso. Inmonest gestiona tu expediente online con un gestor inmobiliario dedicado.',
  '¿Comprador, vendedor, propietario o inquilino? Realizamos los trámites de contrato adaptados a la ley vigente, pensados para operaciones entre particulares.',
  'Todo el proceso online: subes documentos al panel, tu gestor responde por WhatsApp o videollamada y firmas digitalmente cuando el contrato está listo.',
  'Tramitamos tu contrato de principio a fin con garantías jurídicas — particulares, tarifa cerrada y normativa actual.',
]

const ALQUILER_SUBTITULOS: string[] = [
  'Inmonest tramita la redacción y revisión de tu contrato de alquiler para particulares: normativa vigente, asesoramiento en todo el proceso y garantías para propietario e inquilino.',
  'Nos encargamos del trámite completo — redacción, revisión de cláusulas y acompañamiento hasta la firma. Solo particulares, sin comisión de agencia.',
  'Redactamos y revisamos tu contrato según la normativa actual. Asesoramiento para propietarios e inquilinos que alquilan entre particulares.',
  'Gestoría de alquiler para particulares: contrato personalizado, revisión jurídica y seguimiento online hasta que firmes con tranquilidad.',
  '¿Propietario o inquilino? Inmonest realiza los trámites de redacción y revisión del contrato de alquiler, adaptado a la ley vigente.',
  'Tramitamos tu contrato de alquiler de principio a fin: redacción profesional, revisión y asesoramiento — para particulares, con protección para ambas partes.',
]

function variantIndexForKind(slug: string, kind: GestoriaLandingHeroKind, count: number): number {
  return variantIndex(`${kind}:${slug}`, count)
}

export function gestoriaLandingHeroH1(
  kind: GestoriaLandingHeroKind,
  nombre: string,
  slug: string,
): string {
  const variants = H1_BY_KIND[kind]
  const t = variants[variantIndexForKind(slug, kind, variants.length)]!
  return applyNombre(t, nombre)
}

export function gestoriaLandingHeroLead(kind: GestoriaLandingHeroKind, slug: string): string {
  return GESTORIA_LEADS[variantIndexForKind(slug, kind, GESTORIA_LEADS.length)]!
}

export function alquilerHabitacionHeroH1(nombre: string, slug: string): string {
  return gestoriaLandingHeroH1('habitacion', nombre, slug)
}

export function alquilerLauHeroH1(nombre: string, slug: string): string {
  return gestoriaLandingHeroH1('lau', nombre, slug)
}

export function alquilerTemporadaHeroH1(nombre: string, slug: string): string {
  return gestoriaLandingHeroH1('temporada', nombre, slug)
}

export function alquilerLandingHeroSubtitulo(slug: string): string {
  return ALQUILER_SUBTITULOS[variantIndex(slug, ALQUILER_SUBTITULOS.length)]!
}

/** Alias barrios BCN habitación */
export function barcelonaHabitacionBarrioHeroH1(nombre: string, slug: string): string {
  return alquilerHabitacionHeroH1(nombre, slug)
}

export function barcelonaHabitacionBarrioHeroSubtitulo(slug: string): string {
  return alquilerLandingHeroSubtitulo(slug)
}

/** Alias barrios BCN LAU */
export function barcelonaLauBarrioHeroH1(nombre: string, slug: string): string {
  return alquilerLauHeroH1(nombre, slug)
}

export function barcelonaLauBarrioHeroSubtitulo(slug: string): string {
  return alquilerLandingHeroSubtitulo(slug)
}