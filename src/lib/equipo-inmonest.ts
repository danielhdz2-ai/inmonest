/** Fotos del equipo en /public/gestor (nombres sin espacios para URLs estables). */
export const EQUIPO_IMAGENES = {
  daniel: '/gestor/daniel-hernandez.png',
  mariaJose: '/gestor/maria-jose-herrera.png',
  duo: '/gestor/daniel-maria-jose.png',
  /** Fundadores ante protocolo — hero y bloques (vertical). */
  duoProtocolos: '/gestor/daniel-maria-jose-protocolos-vertical.jpg',
  /** Apretón de manos ante protocolo — bloque «Por qué creamos Inmonest». */
  duoProtocolosLandscape: '/gestor/daniel-maria-jose-protocolos-landscape.jpg',
  danielOficina: '/gestor/daniel-oficina.png',
  exitoNotaria1: '/gestor/exito1.jpg',
  exitoNotaria2: '/gestor/exito-notaria-2.jpeg',
  exitoNotaria3: '/gestor/exito-notaria-cierre.jpg',
  danielEntregaLlavesCompra: '/gestor/daniel-entrega-llaves-compra.jpg',
} as const

/** Píxeles nativos de la foto vertical del hero (no ampliar por encima en CSS). */
export const EQUIPO_HERO_PROTOCOLOS_SIZE = { width: 610, height: 1024 } as const
export const EQUIPO_PORQUE_PROTOCOLOS_SIZE = { width: 1024, height: 768 } as const

/** Tamaños nativos aproximados — no ampliar en CSS (object-contain). */
export const EQUIPO_EXITO_NOTARIA_SIZES = {
  exito1: { width: 1024, height: 768 },
  exito2: { width: 1599, height: 1103 },
  exito3: { width: 1024, height: 460 },
  llaves: { width: 1024, height: 1536 },
} as const

export const EQUIPO_NOTARIA_GALERIA = [
  {
    src: EQUIPO_IMAGENES.exitoNotaria1,
    alt: 'Familia y gestoría Inmonest tras cerrar la compraventa en notaría',
    titulo: 'Cuidamos al comprador desde el arranque',
    texto:
      'Revisamos documentación y contratos antes de que firmes arras: el objetivo es que compres con garantías reales, no con prisas ni letra pequeña que solo entiende un abogado.',
  },
  {
    src: EQUIPO_IMAGENES.exitoNotaria2,
    alt: 'Reunión de compraventa con Daniel y clientes en despacho notarial',
    titulo: 'Transparencia en mesa y en el día a día',
    texto:
      'Explicamos plazos, hipoteca y certificados con trato cercano. Sabes qué firmas y por qué; honorarios y alcance del servicio quedan cerrados al empezar, sin sorpresas de agencia.',
  },
  {
    src: EQUIPO_IMAGENES.exitoNotaria3,
    alt: 'Compradores con las llaves tras firmar escritura pública con Inmonest',
    titulo: 'Llegar a escriturar con éxito',
    texto:
      'Coordinamos con vendedor, banco y notaría para que el expediente llegue al protocolo completo. Esto es lo que buscamos: escritura pública firmada y llaves en tu mano, con tranquilidad.',
  },
] as const

export function equipoExitoSizeForSrc(src: string): (typeof EQUIPO_EXITO_NOTARIA_SIZES)[keyof typeof EQUIPO_EXITO_NOTARIA_SIZES] {
  if (src === EQUIPO_IMAGENES.exitoNotaria1) return EQUIPO_EXITO_NOTARIA_SIZES.exito1
  if (src === EQUIPO_IMAGENES.exitoNotaria2) return EQUIPO_EXITO_NOTARIA_SIZES.exito2
  if (src === EQUIPO_IMAGENES.exitoNotaria3) return EQUIPO_EXITO_NOTARIA_SIZES.exito3
  if (src === EQUIPO_IMAGENES.danielEntregaLlavesCompra) return EQUIPO_EXITO_NOTARIA_SIZES.llaves
  return EQUIPO_EXITO_NOTARIA_SIZES.exito1
}

export const GESTORIA_COMPRA_INTEGRAL_HREF = '/gestoria/compra-completa-reserva-escritura' as const

export const SELLOS_EQUIPO = {
  api: { src: '/sellos-confianza/api.jpg', alt: 'Agente de la Propiedad Inmobiliaria (API)' },
  consejoGestores: {
    src: '/sellos-confianza/banner-consejo.jpg',
    alt: 'Consejo General de Colegios de Gestores Administrativos',
  },
  icab: { src: '/sellos-confianza/Logo-ICAB-2023-scaled.jpg', alt: 'Il·lustre Col·legi de l\'Advocacia de Barcelona (ICAB)' },
} as const

export const MISSION_PILLARS = [
  {
    title: 'Sin comisiones de agencia',
    text: 'Precio cerrado por servicio: contratos, packs y compra o venta integral. Tú negocias; nosotros blindamos la parte jurídica.',
  },
  {
    title: 'Gestoría + derecho inmobiliario',
    text: 'Daniel (gestor administrativo y agente inmobiliario) y María José (abogada inmobiliaria) cubren operativa y defensa legal en el mismo equipo.',
  },
  {
    title: 'Trato cercano en cada trámite',
    text: 'WhatsApp, teléfono y panel de cliente. Explicamos en lenguaje claro lo que firmas antes de arras, LAU o escritura.',
  },
] as const