import { getPrecioServicio } from '@/lib/gestoria-catalogo'
import type { CompletaServicioBloque } from '@/lib/completa-reserva-escritura-pasos-content'
import type { CompletaServicioMeta } from '@/lib/completa-reserva-escritura-registry'

export const AYUDA_COMPRA_PRECIO = getPrecioServicio('ayuda-en-la-compra') ?? 495

const P = AYUDA_COMPRA_PRECIO

export const AYUDA_COMPRA_SERVICIO_BLOQUES: CompletaServicioBloque[] = [
  {
    id: 'contratacion-gestor',
    kicker: 'Paso 1',
    titulo: 'Contratas y tu gestor entiende la compra (particular, agencia o banco)',
    intro:
      'Pagas la tarifa plana online y en menos de 24 h laborables tienes un gestor inmobiliario asignado. Le explicas si compras a un particular, con inmobiliaria o a un piso de banco o fondo, en qué fase estás y qué documentos ya tienes. Montamos un plan hasta la escritura pública sin que tengas que ir a ninguna oficina.',
    pasos: [
      'Solicitud y pago seguro: abrimos expediente en el panel mi-cuenta.',
      'Primera conversación por WhatsApp, teléfono o videollamada.',
      'Diagnóstico de fase: visita, reserva, arras pendientes, hipoteca en trámite…',
      'Calendario realista y lista de documentos a pedir al vendedor o a la entidad.',
    ],
    incluye: [
      `${P} € IVA incluido — tarifa plana comprador`,
      'Gestor con canal directo (no un bot ni un call center)',
      'Sin comisión sobre el precio del piso',
      'Online en toda España',
    ],
    imagen: '/gestoria4.jpg',
    imagenAlt: 'Contratación Ayuda en la compra con gestor asignado',
  },
  {
    id: 'contratos-garantias',
    kicker: 'Paso 2',
    titulo: 'Revisamos y redactamos los contratos para protegerte como comprador',
    intro:
      'Trabajamos para que cumplas con todas las garantías que te corresponden: redactamos tu contrato de arras penitenciales o revisamos el borrador que te pase el vendedor, la agencia o el banco. Te explicamos en lenguaje claro cláusulas de financiación, plazos, penalizaciones y condiciones suspensivas antes de que entregues la señal.',
    pasos: [
      'Análisis de reserva y arras que te hayan enviado (o redacción desde cero).',
      'Inclusión o mejora de cláusula suspensiva de hipoteca y plazo a escritura.',
      'Comprobación de que las cargas del vendedor quedan reflejadas y a su cargo.',
      'Borrador en PDF con revisiones incluidas y guía de qué firmar.',
    ],
    incluye: [
      'Arras penitenciales personalizadas (habitualmente en 48 h)',
      'Revisión de modelos de agencia o entidad financiera',
      'Asesoramiento antes de transferir dinero en concepto de señal',
      'Mismo gestor durante todo el proceso',
    ],
    imagen: '/contrato9.jpg',
    imagenAlt: 'Redacción y revisión de contratos de compra',
    invertido: true,
  },
  {
    id: 'documentacion-inmueble',
    kicker: 'Paso 3',
    titulo: 'Recabamos y revisamos la documentación del inmueble',
    intro:
      'Auditamos la casa o piso como haría el Pack Arras Plus: pedimos y analizamos nota simple, actas de comunidad, derramas, ITE, certificados y coherencia registral. Detectamos problemas antes de que se conviertan en sorpresas en notaría o después de mudarte.',
    pasos: [
      'Te indicamos qué pedir al vendedor, a la comunidad o a la agencia.',
      'Revisión de nota registral, cargas y titularidad.',
      'Análisis de deudas de comunidad, IBI y suministros pendientes.',
      'Informe PDF con hallazgos, riesgos y recomendaciones (3–5 días laborables).',
    ],
    incluye: [
      'Due diligence documental incluida en el pack 495 €',
      'Subida segura de PDFs al panel',
      'Orientación sobre qué negociar si aparece un problema',
      'Seguimiento hasta que la documentación cuadra',
    ],
    imagen: '/gestoria15.jpg',
    imagenAlt: 'Revisión documental del inmueble en compra',
  },
  {
    id: 'seguimiento-intervinientes',
    kicker: 'Paso 4',
    titulo: 'Estamos pendientes del vendedor, intermediarios, banco y gestorías',
    intro:
      'Facilitamos el proceso entre tú y el resto de actores: recordamos al vendedor los certificados que faltan, traducimos correos de la agencia, te orientamos con la hipoteca y las gestorías del banco (tasación, FEIN, provisión de fondos) y vamos cuadrando plazos hasta la pre-escritura. No sustituimos al banco ni a la inmobiliaria, pero sí evitamos que te pierdas en el laberinto.',
    pasos: [
      'Seguimiento de documentación pendiente del vendedor o de la entidad.',
      'Coordinación de hitos: señal, hipoteca, cancelación de cargas, fecha en notaría.',
      'Revisión orientativa de comunicaciones y borradores que recibas.',
      'Respuestas por WhatsApp, email y teléfono en horario laborable.',
    ],
    incluye: [
      'Acompañamiento operativo de comprador (online)',
      'Panel con estado del expediente',
      'Ayuda con plazos típicos de banco y notaría',
      'Un solo interlocutor de confianza en Inmonest',
    ],
    imagen: '/gestoria7.jpg',
    imagenAlt: 'Seguimiento compra con vendedor banco y agencia',
    invertido: true,
  },
  {
    id: 'escritura-publica',
    kicker: 'Paso 5',
    titulo: 'Escritura pública: oficial de notaría y día de la firma',
    intro:
      'Cuando el notario envíe la minuta de escritura de compraventa, la revisamos en lo esencial y te preparamos para el día de la firma: qué llevar, qué comprobar y qué preguntar. Tras la escritura cerramos el expediente en el panel y te orientamos sobre ITP y registro si lo necesitas.',
    pasos: [
      'Revisión orientativa del borrador de escritura pública.',
      'Comprobación de que precio, cargas y plazos coinciden con arras.',
      'Soporte el día de la firma ante el notario (dudas de última hora).',
      'Cierre del servicio y guía de trámites posteriores habituales.',
    ],
    incluye: [
      'Coordinación con la notaría en la medida de un servicio online',
      'Tranquilidad hasta dejar la operación firmada',
      'Sin comisión de agencia por la gestoría',
      'Compra cerrada con criterio jurídico de tu lado',
    ],
    imagen: '/gestoria6.jpg',
    imagenAlt: 'Firma de escritura pública compra de vivienda',
  },
]

export function getAyudaCompraServicioMeta(): CompletaServicioMeta {
  const bloques = AYUDA_COMPRA_SERVICIO_BLOQUES
  return {
    modo: 'compra',
    precio: P,
    bloques,
    nav: bloques.map((b) => ({ id: b.id, label: b.kicker })),
    sectionId: 'como-funciona-ayuda-en-la-compra',
    eyebrow: 'Qué incluye Ayuda en la compra',
    heading: 'Cómo funciona Ayuda en la compra con Inmonest, paso a paso',
    introSuffix:
      'arras, revisión de contratos y documentación, seguimiento a vendedor/agencia/banco y acompañamiento hasta escritura pública',
    idPrefix: 'ayuda-compra-paso',
    overlayProductLabel: 'AYUDA EN LA COMPRA · INMONEST',
    ctaLabel: 'Contratar Ayuda en la compra',
    ctaCierre: '¿Listo para comprar con gestor online hasta escritura en',
  }
}