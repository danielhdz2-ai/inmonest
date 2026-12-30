import { GESTORIA_TRAMITE_ONLINE_DESC, GESTORIA_TRAMITE_ONLINE_HERO } from '@/lib/gestoria-tramite-online'

export type TramiteOnlineSectionTipo =
  | 'lau'
  | 'temporada'
  | 'habitacion'
  | 'arras-penitenciales'
  | 'arras-confirmatorias'
  | 'due-diligence'
  | 'venta-completa'
  | 'compra-completa'
  | 'ayuda-compra'
  | 'pack-arras-documental'
  | 'pack-arras-vendedor'

export type TramiteOnlinePunto = { titulo: string; desc: string }

export type TramiteOnlineSectionContent = {
  titulo: string
  hero: string
  desc: string
  puntos: TramiteOnlinePunto[]
  imagenAlt: string
  overlaySubtitulo: string
}

const PUNTOS_BASE: TramiteOnlinePunto[] = [
  {
    titulo: 'Panel mi-cuenta/contratos',
    desc: 'Sube documentos, consulta el progreso y descarga el PDF cuando esté listo.',
  },
  {
    titulo: 'Gestor con teléfono directo',
    desc: 'Un gestor inmobiliario asignado en menos de 24 h — WhatsApp, llamada o videollamada.',
  },
  {
    titulo: 'Firma digital FIRMACERT',
    desc: 'Contrato firmable con firma electrónica avanzada (eIDAS) incluida en el precio.',
  },
  {
    titulo: 'Sin desplazamientos',
    desc: 'Todo el trámite desde casa: contratación, documentación, revisión y entrega.',
  },
]

export function getTramiteOnlineSectionContent(
  tipo: TramiteOnlineSectionTipo,
  ciudad: string,
): TramiteOnlineSectionContent {
  switch (tipo) {
    case 'arras-penitenciales':
      return {
        titulo: `Tu contrato de arras penitenciales en ${ciudad} sin ir a ninguna oficina`,
        hero:
          'Trámite 100 % online para blindar la señal: panel de expediente, gestor asignado y borrador de arras en 48 h — sin desplazamientos.',
        desc: 'Subes nota simple, datos de comprador y vendedor, y condiciones de la compraventa al panel. Tu gestor revisa coherencia registral, redacta las arras y te guía hasta la firma digital.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Nota simple, DNI, precio pactado y señal: todo centralizado con checklist de arras.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Resuelve dudas de hipoteca, plazo a escritura y cláusulas antes de firmar la señal.',
          },
          {
            titulo: 'Firma digital FIRMACERT',
            desc: 'Arras firmables con firma electrónica avanzada (eIDAS) incluida en el precio.',
          },
          {
            titulo: 'Sin desplazamientos',
            desc: 'Contratación, documentación, borrador y entrega del PDF desde casa.',
          },
        ],
        imagenAlt: `Contrato de arras penitenciales online en ${ciudad} — panel y gestor`,
        overlaySubtitulo: `${ciudad} · gestor asignado · expediente de arras`,
      }

    case 'arras-confirmatorias':
      return {
        titulo: `Tus arras confirmatorias en ${ciudad} sin ir a ninguna oficina`,
        hero:
          'Trámite 100 % online para formalizar el compromiso de compraventa: panel, gestor y redacción de arras confirmatorias en 48 h.',
        desc: 'Documentación, borrador y revisiones por WhatsApp o videollamada. Tu gestor adapta el contrato a la obligación de ir a escritura y a las condiciones suspensivas pactadas.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Expediente de compraventa con documentos de inmueble y partes en un solo sitio.',
          },
          ...PUNTOS_BASE.slice(1, 3),
          {
            titulo: 'Sin desplazamientos',
            desc: 'Todo el proceso de arras confirmatorias online hasta el PDF firmable.',
          },
        ],
        imagenAlt: `Arras confirmatorias online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor asignado · panel de expediente`,
      }

    case 'temporada':
      return {
        titulo: `Inmonest tramita tu contrato de temporada en ${ciudad} — particulares`,
        hero: GESTORIA_TRAMITE_ONLINE_HERO,
        desc: 'Causa de temporalidad, duración y documentación en el panel. Tu gestor redacta el contrato válido fuera del LAU habitual con el mismo flujo online.',
        puntos: PUNTOS_BASE,
        imagenAlt: `Alquiler por temporada online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor asignado · panel de expediente`,
      }

    case 'habitacion':
      return {
        titulo: `Inmonest tramita tu contrato de habitación en ${ciudad} — particulares`,
        hero: GESTORIA_TRAMITE_ONLINE_HERO,
        desc: GESTORIA_TRAMITE_ONLINE_DESC,
        puntos: PUNTOS_BASE,
        imagenAlt: `Contrato de alquiler de habitación online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor asignado · panel de expediente`,
      }

    case 'venta-completa':
      return {
        titulo: `Tu venta completa en ${ciudad} sin ir a ninguna oficina`,
        hero:
          'Trámite 100 % online desde que tienes comprador hasta escritura: panel de expediente, gestor asignado y contratos profesionales — sin comisión sobre el precio del piso.',
        desc: 'Subes documentación, revisamos reserva y arras, verificamos certificados para notaría y coordinamos la firma. Opción presencial en Barcelona (Les Corts) sin suplemento.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Expediente de venta con checklist, borradores y mensajes con tu gestor.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Un gestor inmobiliario en menos de 24 h — WhatsApp, llamada o videollamada.',
          },
          {
            titulo: 'Reserva, arras y camino a notaría',
            desc: 'Redacción o revisión de contratos y documentación catalana/autonómica incluida en 687 €.',
          },
          {
            titulo: 'Online o despacho Barcelona',
            desc: 'Todo desde casa o cita en Carrer de Mejía Lequerica 44 (Les Corts) si lo prefieres.',
          },
        ],
        imagenAlt: `Venta completa online en ${ciudad} — panel y gestor`,
        overlaySubtitulo: `${ciudad} · gestor asignado · pack reserva a escritura`,
      }

    case 'ayuda-compra':
      return {
        titulo: `Ayuda en la compra en ${ciudad}: gestor online hasta escritura`,
        hero:
          'Trámite 100 % online para compradores: revisamos y redactamos contratos, recabamos documentación y te acompañamos con vendedor, agencia, banco y notaría — tarifa plana 495 €.',
        desc: 'Trabajamos para que cumplas con las garantías que te corresponden, que entiendas cada borrador y que no te pierdas entre plazos de hipoteca, gestorías bancarias y papeles del vendedor.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Subes PDFs, ves el estado del expediente y hablas con tu gestor en un solo sitio.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Asignado en 24 h — WhatsApp, llamada o videollamada durante toda la compra.',
          },
          {
            titulo: 'Contratos y documentación',
            desc: 'Arras, reserva y revisión del inmueble (comunidad, ITE, registro) incluidas.',
          },
          {
            titulo: 'Seguimiento a todos los actores',
            desc: 'Vendedor, intermediarios, gestorías del banco y minuta de notaría: un interlocutor de tu lado.',
          },
        ],
        imagenAlt: `Ayuda en la compra online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor comprador · hasta escritura`,
      }

    case 'compra-completa':
      return {
        titulo: `Tu compra completa en ${ciudad} sin ir a ninguna oficina`,
        hero:
          'Trámite 100 % online como comprador particular: due diligence, arras blindadas, seguimiento hipoteca y coordinación hasta escritura — tarifa plana 687 €.',
        desc: 'Revisamos nota simple y comunidad antes de la señal, redactamos o corregimos arras y te acompañamos hasta notaría. Presencial en Les Corts (Barcelona) con cita previa.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Sube PDFs, consulta el estado y habla con tu gestor en un solo sitio.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Asignado en 24 h para resolver dudas de hipoteca, plazos y documentación.',
          },
          {
            titulo: 'Due diligence incluida',
            desc: 'Análisis registral y de edificio antes de entregar señal elevada.',
          },
          {
            titulo: 'Online o despacho Barcelona',
            desc: 'Mismo precio online o con cita en Mejía Lequerica 44.',
          },
        ],
        imagenAlt: `Compra completa online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor asignado · pack compra completa`,
      }

    case 'pack-arras-vendedor':
      return {
        titulo: `Pack Arras Vendedor en ${ciudad} con gestor asignado — online o en Les Corts`,
        hero:
          'Trámite 100 % online para vender a particular: arras penitenciales redactadas, revisión documental y expediente vendedor — tarifa plana 450 € IVA incluido.',
        desc: 'Panel mi-cuenta/contratos, gestor con teléfono directo en 24 h y firma digital. Cita presencial en Les Corts sin suplemento.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Sube nota simple, actas y docs del comprador; sigue arras y checklist vendedor.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Asignado en menos de 24 h — WhatsApp, llamada o videollamada.',
          },
          {
            titulo: 'Arras vendedor + revisión',
            desc: 'Redacción de arras en 48 h y alertas documentales antes de la señal.',
          },
          {
            titulo: 'Online o despacho Barcelona',
            desc: 'Mismo precio online o en Mejía Lequerica 44 (Les Corts).',
          },
        ],
        imagenAlt: `Pack Arras Vendedor online en ${ciudad}`,
        overlaySubtitulo: `${ciudad} · gestor asignado · pack vendedor 450 €`,
      }

    case 'pack-arras-documental':
      return {
        titulo: `Tu Pack Arras Plus en ${ciudad} con gestor asignado — online o en Les Corts`,
        hero:
          'Trámite 100 % online como comprador particular: arras penitenciales redactadas, auditoría documental e informe antes de la señal — tarifa plana 450 € IVA incluido.',
        desc: 'Panel mi-cuenta/contratos, gestor con teléfono directo en 24 h y firma digital cuando proceda. También puedes reservar cita presencial en nuestro despacho de Les Corts (Barcelona) sin suplemento.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Sube PDFs del vendedor, consulta el estado de arras e informe documental en un solo sitio.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Asignado en menos de 24 h — WhatsApp, llamada o videollamada; no call center.',
          },
          {
            titulo: 'Arras + informe documental',
            desc: 'Redacción de arras en 48 h y auditoría registral/comunidad en 3–5 días laborables.',
          },
          {
            titulo: 'Online o despacho Barcelona',
            desc: 'Mismo precio online o con cita en Carrer de Mejía Lequerica 44 (Les Corts).',
          },
        ],
        imagenAlt: `Pack Arras Plus online en ${ciudad} — panel y gestor`,
        overlaySubtitulo: `${ciudad} · gestor asignado · pack arras + documentación`,
      }

    case 'due-diligence':
      return {
        titulo: `Tu due diligence pre-compra en ${ciudad} sin ir a ninguna oficina`,
        hero:
          'Trámite 100 % online para verificar el inmueble antes de escriturar: panel de expediente, gestor asignado e informe ejecutivo — sin desplazamientos.',
        desc: 'Subes arras, nota simple, actas de comunidad y documentación técnica al panel. Tu gestor audita registros, urbanismo, edificio e informe; te asesora por teléfono, WhatsApp y email hasta la firma en notaría.',
        puntos: [
          {
            titulo: 'Panel mi-cuenta/contratos',
            desc: 'Expediente due diligence con checklist, documentos y estado de la revisión en un solo sitio.',
          },
          {
            titulo: 'Gestor con teléfono directo',
            desc: 'Un gestor inmobiliario asignado en menos de 24 h — WhatsApp, llamada o videollamada.',
          },
          {
            titulo: 'Informe ejecutivo en PDF',
            desc: 'Hallazgos, riesgos y recomendaciones antes de ir a notaría, incluidos en la tarifa plana.',
          },
          {
            titulo: 'Sin desplazamientos',
            desc: 'Contratación, documentación, auditoría y asesoramiento desde casa en toda España.',
          },
        ],
        imagenAlt: `Due diligence pre-compra online en ${ciudad} — panel y gestor`,
        overlaySubtitulo: `${ciudad} · gestor asignado · expediente due diligence`,
      }

    case 'lau':
    default:
      return {
        titulo: `Inmonest tramita tu contrato de alquiler en ${ciudad} — particulares`,
        hero: GESTORIA_TRAMITE_ONLINE_HERO,
        desc: GESTORIA_TRAMITE_ONLINE_DESC,
        puntos: PUNTOS_BASE,
        imagenAlt: `Gestoría inmobiliaria online en ${ciudad} — panel y gestor`,
        overlaySubtitulo: `${ciudad} · gestor asignado · panel de expediente`,
      }
  }
}
