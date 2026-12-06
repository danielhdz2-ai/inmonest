import { PACK_ARRAS_VENDEDOR_PRECIO } from '@/lib/pack-arras-vendedor-ciudad-data'

export type PackArrasVendedorServicioBloque = {
  id: string
  kicker: string
  titulo: string
  intro: string
  pasos: string[]
  incluye: string[]
  imagen: string
  imagenAlt: string
  invertido?: boolean
}

const P = PACK_ARRAS_VENDEDOR_PRECIO

export const PACK_ARRAS_VENDEDOR_SERVICIO_BLOQUES: PackArrasVendedorServicioBloque[] = [
  {
    id: 'llamada-gestor',
    kicker: 'Paso 1',
    titulo: 'Llamada con tu gestor: cuentas la venta y al comprador',
    intro:
      'En menos de 24 h un gestor inmobiliario real entiende tu operación en Barcelona: precio pactado, señal, plazo a escritura, si el comprador va con hipoteca y qué papeles te piden. Te orientamos antes de contratar — online, WhatsApp o cita en Les Corts.',
    pasos: [
      'Videollamada, llamada o WhatsApp: tú eliges.',
      'Repasamos si redactamos arras desde cero o revisamos el borrador del comprador.',
      'Checklist vendedor: nota simple, comunidad, cédula, ITE, cargas y derramas.',
      'Calendario: arras del vendedor en 48 h y docs listas antes de la señal.',
    ],
    incluye: [
      'Gestor con nombre y teléfono directo',
      'Asesoramiento solo para vendedor (no defendemos al comprador)',
      '100 % online o presencial en Les Corts sin suplemento',
    ],
    imagen: '/promo.png',
    imagenAlt: 'Llamada gestor Pack Arras Vendedor',
  },
  {
    id: 'contratacion',
    kicker: 'Paso 2',
    titulo: `Contratas el Pack Arras Plus Vendedor — ${P} € IVA incluido`,
    intro:
      'Tarifa plana: arras penitenciales redactadas a tu favor + revisión documental para entregar al comprador con seguridad. Sin comisión del 3–5 % de agencia sobre el precio del piso.',
    pasos: [
      'Contratación en minutos desde la web.',
      'Acceso a mi-cuenta/contratos y expediente vendedor.',
      'Plan: datos → arras → documentación → firma de señal.',
      'Factura y contrato de prestación.',
    ],
    incluye: [
      `${P} € IVA incluido — precio cerrado`,
      'Mismo gestor durante todo el pack',
      'Sin % sobre el importe de venta',
    ],
    imagen: '/gestoria11.jpg',
    imagenAlt: 'Contratación Pack Arras Vendedor Inmonest',
    invertido: true,
  },
  {
    id: 'documentacion',
    kicker: 'Paso 3',
    titulo: 'Preparas y centralizas la documentación del piso',
    intro:
      'Subes al panel nota simple, actas, certificados y datos del comprador. Checklist adaptado a Cataluña: cédula Generalitat, CEE, ITE del edificio si aplica, certificado de deudas de comunidad.',
    pasos: [
      'Datos de vendedor, comprador e inmueble.',
      'Nota simple y cancelación de cargas si procede.',
      'Certificado de deudas y actas (derramas).',
      'Cédula, CEE y licencias de reforma al día.',
    ],
    incluye: [
      'Checklist vendedor en el panel',
      'Recordatorios de lo pendiente',
      'Entrega de originales en despacho Les Corts',
    ],
    imagen: '/gestoria15.jpg',
    imagenAlt: 'Documentación venta Pack Arras Vendedor',
  },
  {
    id: 'arras-revision',
    kicker: 'Paso 4',
    titulo: 'Arras redactadas y revisión de riesgos antes de la señal',
    intro:
      'Redactamos arras penitenciales equilibradas para vendedor: importe de señal, penitenciales, plazo a escritura y condiciones si el comprador necesita hipoteca. Detectamos incoherencias en el borrador del comprador.',
    pasos: [
      'Borrador de arras vendedor en 48 h laborables.',
      'Revisión registral y de comunidad.',
      'Informe de alertas (derramas, cargas, docs pendientes).',
      'Ajustes con el comprador vía tu gestor.',
    ],
    incluye: [
      'Arras penitenciales redactadas por gestoría',
      'Informe de riesgos en PDF',
      'Orientación fiscal vendedor (ITP en compra — a cargo comprador)',
    ],
    imagen: '/contrato6.jpg',
    imagenAlt: 'Arras vendedor y revisión documental',
    invertido: true,
  },
  {
    id: 'senal-seguimiento',
    kicker: 'Paso 5',
    titulo: 'Firma de arras con soporte y camino a notaría',
    intro:
      'Acompañamos hasta que arras y documentación están alineadas. Si quieres gestor hasta escritura, puedes escalar a venta completa 687 € sin empezar de cero.',
    pasos: [
      'Entrega de arras firmables y dossier documental.',
      'Soporte en negociación de plazos o condiciones.',
      'Firma digital FIRMACERT cuando proceda.',
      'Cierre de expediente en panel o upgrade a venta completa.',
    ],
    incluye: [
      'Gestor disponible por WhatsApp hasta la señal',
      'Enlace a venta completa 687 € hasta escritura',
      'Cita en Mejía Lequerica 44 para repaso final',
    ],
    imagen: '/gestoria-expertos-calle.jpg',
    imagenAlt: 'Seguimiento Pack Arras Vendedor hasta firma',
  },
]