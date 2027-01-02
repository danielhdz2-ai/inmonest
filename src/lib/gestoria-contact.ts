import { getCiudadPortalNombre, isCiudadPortalActiva } from '@/lib/ciudades-portal'
import { getNombreCiudad } from '@/lib/gestoria-ciudades-inventario'
import { GESTORIA_SERVICIOS } from '@/lib/gestoria-catalogo'

export const GESTORIA_PHONE_DISPLAY = '745 022 862'
export const GESTORIA_PHONE_TEL = '+34745022862'
/** Enlaces `tel:` para CTAs «Llamar» (el número solo no funciona en `<a href>`). */
export const GESTORIA_PHONE_HREF = `tel:${GESTORIA_PHONE_TEL}`
export const GESTORIA_PHONE_WA = '34745022862'

/** Texto del botón/enlace de WhatsApp en landings y módulos de contacto. */
export const GESTORIA_WHATSAPP_CTA_LABEL = 'Contacta con Daniel'

/** Copy bajo los pasos del módulo «Cómo trabajamos». */
export const GESTORIA_COMO_TRABAJAMOS_CONTACTO =
  'Teléfono y WhatsApp directos — te responde el equipo de gestoría (Daniel o María José).'

const WEB_FIRMA = '— Contacto desde la web inmonest.com'

/** Saludo estándar al abrir WhatsApp (canal a Daniel). */
export function gestoriaWhatsAppMessageToDaniel(cuerpo: string): string {
  const trimmed = cuerpo.trim()
  if (/^hola\s+daniel\b/i.test(trimmed)) return trimmed
  const body = trimmed.replace(/^[Hh]ola,?\s*/, '')
  const sentence = body.endsWith('.') ? body : `${body}.`
  return `Hola Daniel, ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`
}

/** Slug de URL → slug de catálogo (cuando la ruta no coincide con el producto). */
const PATH_SERVICIO_ALIASES: Record<string, string> = {
  'contrato-alquiler-habitacion': 'alquiler-habitaciones',
  'due-diligence-precompra': 'pack-due-diligence-precompra',
  'compra-completa': 'compra-completa-reserva-escritura',
  'venta-completa': 'venta-completa-reserva-escritura',
  'pack-arras-vendedor': 'pack-arras-plus-vendedor',
  'pack-arras-comprador': 'pack-arras-revision-documental',
  'pack-arras-documental': 'pack-arras-revision-documental',
  'asesoria-compra-piso': 'compra-completa-reserva-escritura',
  'revision-correccion-arras': 'revision-correccion-arras',
}

const SEGMENTO_SIN_CATALOGO: Record<string, string> = {
  'cuanto-cuesta-contrato-alquiler': 'Guía: cuánto cuesta el contrato de alquiler',
  'contratos-inmobiliarios': 'Contratos inmobiliarios',
  'vender-piso': 'Venta entre particulares / pack venta hasta escritura',
}

export function buildGestoriaLandingWhatsAppMessage(producto: string): string {
  return gestoriaWhatsAppMessageToDaniel(
    `Estoy interesado en recibir información sobre ${producto} (gestoría inmobiliaria Inmonest). ${WEB_FIRMA}`,
  )
}

/** @deprecated Usar buildGestoriaLandingWhatsAppMessage(resolveProductoLandingFromPath(path)) */
export const GESTORIA_WHATSAPP_MENSAJE_PREDETERMINADO = buildGestoriaLandingWhatsAppMessage(
  'los servicios de gestoría inmobiliaria',
)

export function buildGestoriaWhatsAppHref(message: string): string {
  return `https://wa.me/${GESTORIA_PHONE_WA}?text=${encodeURIComponent(message)}`
}

function formatCiudad(slug: string): string {
  return getCiudadPortalNombre(slug) ?? getNombreCiudad(slug)
}

function formatBarrio(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function nombreServicioDesdeSlug(slug: string): string | undefined {
  const canon = PATH_SERVICIO_ALIASES[slug] ?? slug
  return GESTORIA_SERVICIOS[canon]?.nombre ?? SEGMENTO_SIN_CATALOGO[slug]
}

/** Nombre del producto/servicio según la URL de la landing (para el texto de WhatsApp). */
export function resolveProductoLandingFromPath(pathname: string): string {
  const path = pathname?.split('?')[0]?.replace(/\/$/, '') || '/'
  const parts = path.split('/').filter(Boolean)

  if (parts.length === 0) return 'los servicios de gestoría inmobiliaria'

  if (parts[0] === 'gestoria' && parts.length === 1) {
    return 'los servicios de gestoría inmobiliaria'
  }

  if (parts[0] === 'calculadora-gastos-alquiler') {
    return GESTORIA_SERVICIOS['contrato-alquiler']?.nombre ?? 'Contrato de Alquiler LAU'
  }

  if (parts[0] === 'calculadora-gastos-compra' || parts[0] === 'calculadora-ahorro-comisiones') {
    return GESTORIA_SERVICIOS['compra-completa-reserva-escritura']?.nombre ?? 'Compra completa hasta escritura'
  }

  if (parts[0] === 'vender-piso-sin-agencia' || parts[0] === 'vender-casa') {
    return GESTORIA_SERVICIOS['venta-completa-reserva-escritura']?.nombre ?? 'Venta completa hasta escritura'
  }

  if (parts[0] === 'blog') {
    if (parts.length === 1) return 'los servicios de gestoría inmobiliaria (blog)'
    const titulo = parts[1].replace(/-/g, ' ')
    return `gestoría inmobiliaria relacionada con «${titulo}»`
  }

  if (parts[0] === 'contratos-inmobiliarios') {
    const base = SEGMENTO_SIN_CATALOGO['contratos-inmobiliarios']
    return parts[1] ? `${base} en ${formatCiudad(parts[1])}` : base
  }

  if (parts[0] === 'servicios' || parts[0] === 'opiniones') {
    return 'los servicios de gestoría inmobiliaria'
  }

  if (parts[0] === 'gestoria') {
    const [, a, b, c] = parts
    if (!a) return 'los servicios de gestoría inmobiliaria'

    const nombreServicio = nombreServicioDesdeSlug(a)
    if (nombreServicio) {
      if (b && b !== 'agencias') {
        return `${nombreServicio} en ${formatCiudad(b)}`
      }
      return nombreServicio
    }

    if (b === 'agencias') {
      return `gestoría inmobiliaria para agencias en ${formatCiudad(a)}`
    }

    return `gestoría inmobiliaria en ${formatCiudad(a)}`
  }

  const ciudadSlug = parts[0]
  const enCiudad = isCiudadPortalActiva(ciudadSlug) || getNombreCiudad(ciudadSlug) !== ciudadSlug
  if (enCiudad || parts.length >= 2) {
    const ciudad = formatCiudad(ciudadSlug)
    const seg = parts[1]
    if (!seg) return `gestoría inmobiliaria en ${ciudad}`

    const nombreServicio = nombreServicioDesdeSlug(seg)
    const barrio = parts[2]

    if (nombreServicio) {
      if (barrio) return `${nombreServicio} en ${formatBarrio(barrio)} (${ciudad})`
      return `${nombreServicio} en ${ciudad}`
    }

    if (seg === 'vender-piso') {
      return `${GESTORIA_SERVICIOS['venta-completa-reserva-escritura']?.nombre ?? 'Venta completa'} en ${ciudad}`
    }

    const segLabel = seg.replace(/-/g, ' ')
    if (barrio) return `${segLabel} en ${formatBarrio(barrio)} (${ciudad})`
    return `${segLabel} en ${ciudad}`
  }

  return 'los servicios de gestoría inmobiliaria'
}

/** Mensaje pre-rellenado hub ciudad (GSC «gestoría inmobiliaria [ciudad]»). */
export function gestoriaHubWhatsAppMessage(ciudadNombre: string): string {
  return buildGestoriaLandingWhatsAppMessage(`gestoría inmobiliaria en ${ciudadNombre}`)
}

/** Mensajes WA por landing de servicio (CTR / conversión GSC). */
export function gestoriaServicioWhatsAppMessage(servicioSlug: string, servicioNombre: string): string {
  const producto =
    GESTORIA_SERVICIOS[servicioSlug]?.nombre ??
    nombreServicioDesdeSlug(servicioSlug) ??
    servicioNombre
  return buildGestoriaLandingWhatsAppMessage(producto)
}

const ALLOWED_PREFIXES = [
  '/gestoria',
  '/blog',
  '/sobre-nosotros',
  '/servicios',
  '/vender-piso-sin-agencia',
  '/vender-casa',
  '/calculadora-gastos-alquiler',
  '/contratos-inmobiliarios',
  '/opiniones',
  '/agencias/gestoria',
]

const CITY_LANDING_SEGMENTS = new Set([
  'alquiler-particulares',
  'alquiler-sin-agencia',
  'vender-piso',
  'pisos',
  'pisos-particulares-sin-comision',
  'contrato-alquiler',
  'contrato-arras',
  'alquiler-temporada',
])

const CONTRACT_LANDING_PATTERN = /\/contrato-(alquiler|arras)(\/|$)/
const BARCELONA_COMPLETA_PATTERN =
  /\/barcelona\/(venta-completa|compra-completa|pack-arras-comprador|pack-arras-vendedor|pack-arras-documental|alquiler-temporada|contrato-alquiler-habitacion)(\/|$)/

const PRIVATE_PATH_PREFIXES = ['/admin', '/mi-cuenta', '/login', '/registro', '/auth', '/api']

function isCiudadLandingPath(pathname: string): boolean {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return false
  const [ciudad, segment] = parts
  if (!isCiudadPortalActiva(ciudad)) return false
  if (parts.length === 1) return true
  if (parts.length === 2 && segment) return CITY_LANDING_SEGMENTS.has(segment)
  if (parts.length === 3 && segment && CITY_LANDING_SEGMENTS.has(segment)) return true
  return false
}

/** Teléfono / WhatsApp en landings comerciales (gestoría, blog, ciudades, calculadora, home). */
export function shouldShowGestoriaPhone(pathname: string): boolean {
  if (!pathname || pathname.startsWith('/pisos')) return false
  if (PRIVATE_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return false
  }

  if (pathname === '/') return true

  if (ALLOWED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return true
  }

  if (CONTRACT_LANDING_PATTERN.test(pathname)) return true

  if (BARCELONA_COMPLETA_PATTERN.test(pathname)) return true

  if (isCiudadLandingPath(pathname)) return true

  return false
}

/** Mensaje WA con producto de la landing + firma web Inmonest. */
export function gestoriaWhatsAppMessageForPath(pathname: string): string {
  return buildGestoriaLandingWhatsAppMessage(resolveProductoLandingFromPath(pathname))
}