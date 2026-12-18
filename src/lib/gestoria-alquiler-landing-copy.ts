/**
 * Títulos y subtítulos de hero para landings de alquiler (LAU y habitación).
 * Variantes distintas por slug, mismo mensaje: trámites de redacción/revisión para particulares.
 */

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

const ALQUILER_SUBTITULOS: string[] = [
  'Inmonest tramita la redacción y revisión de tu contrato de alquiler para particulares: normativa vigente, asesoramiento en todo el proceso y garantías para propietario e inquilino.',
  'Nos encargamos del trámite completo — redacción, revisión de cláusulas y acompañamiento hasta la firma. Solo particulares, sin comisión de agencia.',
  'Redactamos y revisamos tu contrato según la normativa actual. Asesoramiento para propietarios e inquilinos que alquilan entre particulares.',
  'Gestoría de alquiler para particulares: contrato personalizado, revisión jurídica y seguimiento online hasta que firmes con tranquilidad.',
  '¿Propietario o inquilino? Inmonest realiza los trámites de redacción y revisión del contrato de alquiler, adaptado a la ley vigente.',
  'Tramitamos tu contrato de alquiler de principio a fin: redacción profesional, revisión y asesoramiento — para particulares, con protección para ambas partes.',
]

export function alquilerHabitacionHeroH1(nombre: string, slug: string): string {
  const t = HABITACION_H1[variantIndex(slug, HABITACION_H1.length)]!
  return applyNombre(t, nombre)
}

export function alquilerLauHeroH1(nombre: string, slug: string): string {
  const t = LAU_H1[variantIndex(slug, LAU_H1.length)]!
  return applyNombre(t, nombre)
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