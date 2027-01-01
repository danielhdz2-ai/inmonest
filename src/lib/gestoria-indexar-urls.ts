import { GESTORIA_SERVICIOS } from '@/lib/gestoria-catalogo'
import { LANDINGS_POR_CIUDAD } from '@/lib/gestoria-ciudades-inventario'
import { CONTRATOS_INMOBILIARIOS_CIUDAD_SLUGS } from '@/lib/contratos-inmobiliarios-ciudades'
import { GESTORIA_HUB_CIUDAD_SLUGS } from '@/lib/gestoria-ciudad-hub-data'

export const SITE_URL = 'https://inmonest.com'

/** Hub contratos-inmobiliarios (hub + todas las ciudades) */
export const CONTRATOS_INMOBILIARIOS_INDEXAR = [
  '/contratos-inmobiliarios',
  ...CONTRATOS_INMOBILIARIOS_CIUDAD_SLUGS.map((c) => `/contratos-inmobiliarios/${c}`),
] as const

/** Hubs gestoría por ciudad (todas las páginas /gestoria/[ciudad] hub) */
const GESTORIA_HUBS = GESTORIA_HUB_CIUDAD_SLUGS

/** Núcleo + landings genéricas premium (prioridad máxima en GSC) */
export const GESTORIA_INDEXAR_PRIORIDAD_ALTA = [
  '/gestoria',
  ...CONTRATOS_INMOBILIARIOS_INDEXAR,
  '/servicios',
  '/gestoria/contrato-alquiler',
  '/gestoria/alquiler-temporada',
  '/gestoria/arras-penitenciales',
  '/gestoria/arras-confirmatorias',
  '/gestoria/comprar-piso-sin-agencia',
  '/gestoria/arras-penitenciales-vs-confirmatorias',
  '/gestoria/contrato-arrendamiento-vivienda',
  '/gestoria/ayuda-en-la-compra-particular',
  '/gestoria/compra-completa-reserva-escritura',
  '/gestoria/ayuda-en-la-compra',
  '/gestoria/venta-completa-reserva-escritura',
  '/gestoria/pack-due-diligence-precompra',
  '/gestoria/pack-arras-revision-documental',
  '/gestoria/pack-arras-plus-vendedor',
  '/gestoria/alquiler-habitaciones',
  '/gestoria/alquiler-local-comercial',
  '/gestoria/revision-alquiler',
  '/gestoria/revision-correccion-arras',
  '/gestoria/asesoramiento-arras-venta',
  '/gestoria/cuanto-cuesta-contrato-alquiler',
  '/gestoria/guia-arras-penitenciales',
  '/gestoria/acompanamiento-reserva-arras',
  '/gestoria/alquiler-garaje-trastero',
  '/gestoria/rescision-alquiler',
  '/gestoria/contrato-compraventa',
  '/gestoria/asesoramiento-arras-venta',
] as const

/** Landings por ciudad recientes o con poca visibilidad en GSC */
export const GESTORIA_INDEXAR_PRIORIDAD_MEDIA = [
  '/gestoria/alquiler-local-comercial/madrid',
  '/gestoria/alquiler-local-comercial/barcelona',
  '/gestoria/alquiler-local-comercial/valencia',
  '/gestoria/alquiler-local-comercial/sevilla',
  '/gestoria/alquiler-local-comercial/malaga',
  '/gestoria/alquiler-local-comercial/bilbao',
  '/gestoria/alquiler-local-comercial/zaragoza',
  '/gestoria/alquiler-local-comercial/alicante',
  '/gestoria/compra-completa-reserva-escritura/madrid',
  '/gestoria/compra-completa-reserva-escritura/barcelona',
  '/gestoria/compra-completa-reserva-escritura/valencia',
  '/gestoria/compra-completa-reserva-escritura/sevilla',
  '/gestoria/compra-completa-reserva-escritura/alicante',
  '/gestoria/due-diligence-precompra/madrid',
  '/gestoria/due-diligence-precompra/barcelona',
  '/gestoria/contrato-alquiler-habitacion/madrid',
  '/gestoria/contrato-alquiler-habitacion/barcelona',
  '/barcelona/contrato-alquiler-habitacion/gracia',
  '/barcelona/contrato-alquiler-habitacion/el-raval',
  '/barcelona/contrato-alquiler-habitacion/poblenou',
  '/barcelona/contrato-alquiler-habitacion/eixample',
  '/barcelona/contrato-alquiler-habitacion/sant-antoni',
  '/barcelona/contrato-alquiler-habitacion/sants',
  '/barcelona/contrato-alquiler-habitacion/montjuic',
  '/barcelona/contrato-alquiler-habitacion/sarria',
  '/barcelona/contrato-alquiler-habitacion/la-barceloneta',
  '/barcelona/contrato-alquiler-habitacion/les-corts',
  '/barcelona/contrato-alquiler-habitacion/hostafrancs',
  '/barcelona/contrato-alquiler-habitacion/pedralbes',
  '/barcelona/contrato-alquiler-habitacion/el-clot',
  '/barcelona/contrato-alquiler-habitacion/horta',
  '/barcelona/contrato-alquiler-habitacion/sant-andreu',
  '/barcelona/contrato-alquiler-habitacion/ciutat-vella',
  '/barcelona/contrato-alquiler-habitacion/diagonal-mar',
  '/barcelona/contrato-alquiler-habitacion/vila-olimpica',
  '/barcelona/pack-arras-vendedor/eixample',
  '/barcelona/pack-arras-vendedor/gracia',
  '/barcelona/pack-arras-vendedor/sants',
  '/barcelona/pack-arras-vendedor/les-corts',
  '/barcelona/pack-arras-vendedor/sant-antoni',
  '/barcelona/pack-arras-vendedor/poblenou',
  '/barcelona/pack-arras-vendedor/sarria',
  '/barcelona/pack-arras-vendedor/el-raval',
  '/barcelona/pack-arras-vendedor/montjuic',
  '/barcelona/pack-arras-vendedor/pedralbes',
  '/barcelona/pack-arras-vendedor/horta-guinardo',
  '/barcelona/pack-arras-vendedor/sant-andreu',
  '/barcelona/pack-arras-vendedor/barceloneta',
  '/gestoria/castellon',
  '/castellon/contrato-arras',
  '/castellon/contrato-alquiler',
  '/contratos-inmobiliarios/castellon',
  '/gestoria/due-diligence-precompra/castellon',
  '/gestoria/venta-completa-reserva-escritura/madrid',
  '/gestoria/venta-completa-reserva-escritura/valencia',
  '/madrid/contrato-alquiler',
  '/madrid/contrato-arras',
  '/barcelona/comprar-piso-sin-agencia',
  '/barcelona/arras-confirmatorias',
  '/barcelona/alquiler-temporada-estudiantes',
  '/madrid/comprar-piso-sin-agencia',
  '/madrid/arras-confirmatorias',
  '/valencia/comprar-piso-sin-agencia',
  '/valencia/arras-confirmatorias',
  '/malaga/comprar-piso-sin-agencia',
  '/malaga/arras-confirmatorias',
  '/barcelona/contrato-alquiler',
  '/barcelona/contrato-alquiler/eixample',
  '/barcelona/contrato-alquiler/gracia',
  '/barcelona/contrato-alquiler/sants',
  '/barcelona/contrato-alquiler/poblenou',
  '/barcelona/contrato-alquiler/les-corts',
  '/barcelona/contrato-alquiler/sarria',
  '/barcelona/contrato-alquiler/horta',
  '/barcelona/contrato-alquiler/ciutat-vella',
  '/barcelona/contrato-alquiler/sant-andreu',
  '/barcelona/contrato-alquiler/montjuic',
  '/barcelona/contrato-alquiler/diagonal-mar',
  '/barcelona/contrato-alquiler/nou-barris',
  '/barcelona/contrato-alquiler/el-clot',
  '/barcelona/contrato-alquiler/vila-olimpica',
  '/barcelona/contrato-alquiler/la-marina',
  '/barcelona/contrato-alquiler/el-raval',
  '/barcelona/contrato-alquiler/sant-antoni',
  '/barcelona/contrato-alquiler/la-barceloneta',
  '/barcelona/contrato-alquiler/hostafrancs',
  '/barcelona/contrato-alquiler/pedralbes',
  '/hospitalet-llobregat/contrato-arras',
  '/hospitalet-llobregat/contrato-alquiler',
  '/cornella-llobregat/contrato-arras',
  '/cornella-llobregat/contrato-alquiler',
  '/barcelona/contrato-arras/eixample',
  '/barcelona/contrato-arras/gracia',
  '/barcelona/contrato-arras/sants',
  '/barcelona/contrato-arras/poblenou',
  '/barcelona/contrato-arras/les-corts',
  '/barcelona/contrato-arras/sarria',
  '/barcelona/contrato-arras/horta',
  '/barcelona/contrato-arras/sant-andreu',
  '/barcelona/contrato-arras/ciutat-vella',
  '/barcelona/contrato-arras/diagonal-mar',
  '/barcelona/contrato-arras/nou-barris',
  '/barcelona/contrato-arras/el-clot',
  '/barcelona/contrato-arras/vila-olimpica',
  '/barcelona/contrato-arras/montjuic',
  '/barcelona/contrato-arras/la-marina',
  '/barcelona/contrato-arras/el-raval',
  '/barcelona/contrato-arras/sant-antoni',
  '/barcelona/contrato-arras/la-barceloneta',
  '/barcelona/contrato-arras/hostafrancs',
  '/barcelona/contrato-arras/pedralbes',
  '/blog/decretos-vivienda-alquiler-septiembre-2026',
  '/blog/regulacion-alquiler-temporada-habitaciones-2026',
  '/valencia/contrato-alquiler',
  '/sevilla/contrato-alquiler',
  '/bilbao/contrato-alquiler',
  '/gestoria/contrato-alquiler-habitacion/malaga',
  '/gestoria/contrato-alquiler-habitacion/sevilla',
  '/gestoria/contrato-alquiler-habitacion/zaragoza',
  '/gestoria/due-diligence-precompra/bilbao',
  '/gestoria/due-diligence-precompra/coruna',
  '/gestoria/compra-completa-reserva-escritura/malaga',
  '/gestoria/madrid/agencias',
  '/asturias/contrato-alquiler',
  '/castellon/contrato-alquiler',
  '/barcelona/contrato-alquiler/sants',
] as const

function gestoriaLandingsPorCiudad(): string[] {
  return LANDINGS_POR_CIUDAD.flatMap((landing) => {
    if (!landing.href('madrid').startsWith('/gestoria/')) return []
    return landing.ciudades.map((c) => landing.href(c))
  })
}

function gestoriaCatalogoPublico(): string[] {
  return Object.entries(GESTORIA_SERVICIOS)
    .filter(([, svc]) => !svc.interno)
    .map(([slug]) => `/gestoria/${slug}`)
    .filter((path) => path !== '/gestoria/contrato-alquiler-barcelona')
}

/** Todas las URLs gestoría indexables (sin duplicados) */
export function getGestoriaUrlsParaIndexar(): string[] {
  const paths = new Set<string>([
    ...GESTORIA_INDEXAR_PRIORIDAD_ALTA,
    ...GESTORIA_INDEXAR_PRIORIDAD_MEDIA,
    ...GESTORIA_HUBS.map((c) => `/gestoria/${c}`),
    ...gestoriaLandingsPorCiudad(),
    ...gestoriaCatalogoPublico(),
  ])
  return [...paths].sort()
}

export function getGestoriaUrlsCompletasParaIndexar(): string[] {
  return getGestoriaUrlsParaIndexar().map((path) => `${SITE_URL}${path}`)
}

export function getGestoriaPrioridadAltaCompletas(): string[] {
  return GESTORIA_INDEXAR_PRIORIDAD_ALTA.map((path) => `${SITE_URL}${path}`)
}

/** Enlaces internos destacados (home + /gestoria) */
export const GESTORIA_ENLACES_INDEXACION = [
  {
    href: '/gestoria/comprar-piso-sin-agencia',
    title: 'Comprar piso sin agencia',
    description: 'Ayuda en la compra, arras y compra integral entre particulares.',
    badge: 'Compradores',
  },
  {
    href: '/gestoria/ayuda-en-la-compra-particular',
    title: 'Ayuda compra a un particular',
    description: `Gestoría cuando compras al propietario directamente.`,
    badge: 'Long-tail',
  },
  {
    href: '/barcelona/comprar-piso-sin-agencia',
    title: 'Comprar sin agencia Barcelona',
    description: 'Due diligence y arras en el mercado catalán.',
    badge: 'BCN',
  },
  {
    href: '/barcelona/pack-arras-vendedor',
    title: 'Pack vendedor Barcelona (barrios)',
    description: 'Arras + documentación por distrito.',
    badge: 'BCN',
  },
  {
    href: '/gestoria/barcelona',
    title: 'Gestoría inmobiliaria Barcelona',
    description: 'LAU, arras y venta/compra completa 687 €. Particulares sin comisión de agencia.',
    badge: 'Hub BCN',
  },
  {
    href: '/gestoria/madrid',
    title: 'Gestoría inmobiliaria Madrid',
    description: 'LAU, arras y venta/compra completa 687 €. Particulares sin comisión.',
    badge: 'Hub MAD',
  },
  {
    href: '/gestoria/valencia',
    title: 'Gestoría inmobiliaria Valencia',
    description: 'Contratos LAU, arras y packs 687 € en la Comunitat Valenciana.',
    badge: 'Hub VLC',
  },
  {
    href: '/contratos-inmobiliarios/madrid',
    title: 'Contratos inmobiliarios Madrid',
    description: 'Arras, LAU y gestoría para particulares en Madrid.',
    badge: 'Captación',
  },
  {
    href: '/contratos-inmobiliarios/barcelona',
    title: 'Contratos inmobiliarios Barcelona',
    description: 'Normativa catalana, INCASÒL y arras entre particulares.',
    badge: 'Captación',
  },
  {
    href: '/contratos-inmobiliarios/valencia',
    title: 'Contratos inmobiliarios Valencia',
    description: 'LAU, fianza Generalitat y compraventa sin agencia.',
    badge: 'Captación',
  },
  {
    href: '/contratos-inmobiliarios/sevilla',
    title: 'Contratos inmobiliarios Sevilla',
    description: 'AVRA, arras andaluzas y alquiler LAU en Andalucía.',
    badge: 'Captación',
  },
  {
    href: '/gestoria/castellon',
    title: 'Gestoría Castellón',
    description: 'Hub Grao, Plana y litoral. Arras, LAU y due diligence.',
    badge: 'Nuevo',
  },
  {
    href: '/contratos-inmobiliarios/castellon',
    title: 'Contratos inmobiliarios Castellón',
    description: 'Arras, LAU y compraventa entre particulares en Castelló.',
    badge: 'Nuevo',
  },
  {
    href: '/castellon/contrato-arras',
    title: 'Contrato arras Castellón',
    description: 'Arras penitenciales con plazo a notaría. 145€.',
    badge: 'Nuevo',
  },
  {
    href: '/gestoria/due-diligence-precompra/castellon',
    title: 'Due diligence Castellón',
    description: 'Revisión documental antes de la señal. 350€.',
    badge: 'Nuevo',
  },
  {
    href: '/gestoria/alquiler-local-comercial/madrid',
    title: 'Alquiler local comercial Madrid',
    description: 'Contrato LAU empresarial. Desde 145€. Entrega 48h.',
    badge: 'Nuevo',
  },
  {
    href: '/gestoria/alquiler-local-comercial/valencia',
    title: 'Alquiler local comercial Valencia',
    description: 'Locales en Ruzafa, centro y polígonos.',
    badge: 'Nuevo',
  },
  {
    href: '/gestoria/compra-completa-reserva-escritura',
    title: 'Asesoría compra de piso',
    description: '687€ fijos. Sin comisión de agencia.',
    badge: 'Premium',
  },
  {
    href: '/gestoria/compra-completa-reserva-escritura/madrid',
    title: 'Compra piso Madrid',
    description: 'Reserva a escritura con gestor asignado.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/compra-completa-reserva-escritura/barcelona',
    title: 'Compra piso Barcelona',
    description: 'Normativa catalana y documentación registral.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-due-diligence-precompra',
    title: 'Due diligence precompra',
    description: 'Revisión legal antes de firmar arras.',
    badge: 'Premium',
  },
  {
    href: '/gestoria/pack-arras-revision-documental',
    title: 'Pack Arras Plus + documentación',
    description: 'Arras penitenciales y revisión documental completa para particulares.',
    badge: 'Premium',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/madrid',
    title: 'Pack Arras Plus Madrid',
    description: 'Arras + documentación para compradores particulares en Madrid.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/barcelona',
    title: 'Pack Arras Plus Barcelona',
    description: 'Arras y revisión documental en compraventa entre particulares.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/valencia',
    title: 'Pack Arras Plus Valencia',
    description: 'Pack arras + auditoría documental en la Comunitat Valenciana.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/sevilla',
    title: 'Pack Arras Plus Sevilla',
    description: 'Arras + documentación para compradores particulares en Andalucía.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/malaga',
    title: 'Pack Arras Plus Málaga',
    description: 'Arras y revisión documental en la Costa del Sol.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/zaragoza',
    title: 'Pack Arras Plus Zaragoza',
    description: 'Pack arras + auditoría documental en Aragón.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/bilbao',
    title: 'Pack Arras Plus Bilbao',
    description: 'Arras + documentación para compradores particulares en Bizkaia.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/coruna',
    title: 'Pack Arras Plus A Coruña',
    description: 'Pack arras + auditoría documental en Galicia.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/valladolid',
    title: 'Pack Arras Plus Valladolid',
    description: 'Arras y revisión documental en Castilla y León.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/murcia',
    title: 'Pack Arras Plus Murcia',
    description: 'Pack arras + auditoría documental en la Región de Murcia.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/pack-arras-revision-documental/pamplona',
    title: 'Pack Arras Plus Pamplona',
    description: 'Arras + documentación para compradores particulares en Navarra.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/due-diligence-precompra/valencia',
    title: 'Due diligence Valencia',
    description: 'Compraventa en la Comunitat Valenciana.',
    badge: 'Ciudad',
  },
  {
    href: '/gestoria/contrato-alquiler-habitacion/madrid',
    title: 'Alquiler habitación Madrid',
    description: 'Coliving y pisos compartidos. LAU 2026.',
    badge: 'Ciudad',
  },
] as const
