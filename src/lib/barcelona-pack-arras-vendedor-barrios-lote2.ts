import type { BarcelonaPackArrasVendedorBarrioConfig } from '@/lib/barcelona-pack-arras-vendedor-barrios-types'

type Seed = {
  slug: string
  nombre: string
  distrito: string
  precioEjemploPiso: number
  titleHook: string
  metaDesc: string
  keywords: string
  ogTitle: string
  badge: string
  h1: string
  lead: string
  mercadoIntro: string
  precioM2: string
  perfil: string
  riesgoV: string
  guiaP1: string
  guiaP2: string
  escenario: string
  error1: { t: string; d: string }
  error2: { t: string; d: string }
  riesgo1: { t: string; d: string }
  riesgo2: { t: string; d: string }
  casoTitulo: string
  casoSit: string
  casoRes: string
  faqQ: string
  faqA: string
}

function fromSeed(s: Seed): BarcelonaPackArrasVendedorBarrioConfig {
  return {
    slug: s.slug,
    nombre: s.nombre,
    distrito: s.distrito,
    testimoniosLanding: `pack-arras-vendedor-barrio-${s.slug}`,
    precioEjemploPiso: s.precioEjemploPiso,
    meta: {
      title: s.titleHook,
      description: s.metaDesc,
      keywords: s.keywords,
      ogTitle: s.ogTitle,
      ogDescription: s.metaDesc.slice(0, 160),
    },
    hero: { badge: s.badge, h1: s.h1, lead: s.lead },
    mercado: {
      titulo: `Vender de particular en ${s.nombre} (${s.distrito})`,
      intro: s.mercadoIntro,
      precioOrientativo: s.precioM2,
      perfilComprador: s.perfil,
      riesgoVendedor: s.riesgoV,
    },
    paraVendedor: {
      titulo: `Pack Arras Plus Vendedor en ${s.nombre}`,
      intro: `En ${s.nombre} el comprador suele presionar con plazos y borradores redactados por su abogado. El pack pone arras equilibradas y documentación lista antes de la señal — 450 €, sin comisión de agencia.`,
      bullets: [
        'Arras penitenciales redactadas para vendedor en 48 h',
        'Nota simple, comunidad, cédula Generalitat e ITE si aplica',
        'Informe de alertas antes de firmar señal',
        'Gestor Daniel Hernández — online o despacho Les Corts',
        '450 € IVA incl. · sin % sobre el precio de venta',
      ],
    },
    guiaBarrio: {
      titulo: `Guía Pack Arras Vendedor en ${s.nombre}, Barcelona`,
      parrafos: [s.guiaP1, s.guiaP2],
    },
    contenidoUnico: {
      tituloSeccion: `Vender en ${s.nombre} sin regalar el 3–5 % a una agencia`,
      lead: `En ${s.nombre} cada edificio tiene su historial de derramas, licencias y compradores exigentes. Un PDF genérico no protege al vendedor particular.`,
      escenarioLocal: s.escenario,
      erroresEvitados: [
        { titulo: s.error1.t, detalle: s.error1.d },
        { titulo: s.error2.t, detalle: s.error2.d },
      ],
    },
    riesgosBarrio: [
      { titulo: s.riesgo1.t, desc: s.riesgo1.d },
      { titulo: s.riesgo2.t, desc: s.riesgo2.d },
    ],
    casosBarrio: [
      {
        titulo: s.casoTitulo,
        perfil: `Vendedor particular · ${s.nombre}`,
        situacion: s.casoSit,
        resultado: s.casoRes,
        ahorro: 'Comisión de agencia evitada en fase arras',
      },
    ],
    faqs: [
      { q: s.faqQ, a: s.faqA },
      {
        q: `¿El pack vendedor en ${s.nombre} revisa el borrador de arras del comprador?`,
        a: 'Sí. Corregimos cláusulas desequilibradas, penitenciales y plazos irrealistas antes de que firmes la señal.',
      },
      {
        q: `¿Puedo pasar a venta completa 687 € después del pack en ${s.nombre}?`,
        a: 'Sí. Si quieres gestor hasta escritura, escalamos sin repetir todo el trabajo ya hecho en arras y documentación.',
      },
    ],
  }
}

const SEEDS: Seed[] = [
  {
    slug: 'montjuic',
    nombre: 'Montjuïc',
    distrito: 'Sants-Montjuïc',
    precioEjemploPiso: 278_000,
    titleHook: 'Pack Arras Vendedor Montjuïc Barcelona — 450€',
    metaDesc:
      'Vende piso en Montjuïc o Poble-sec con pack arras vendedor: arras redactadas, ITE si aplica y revisión documental. Particulares sin comisión de agencia.',
    keywords:
      'vender piso montjuic barcelona, pack arras vendedor montjuic, gestoria venta poble sec, arras vendedor sants montjuic',
    ogTitle: 'Montjuïc: Pack Arras Vendedor 450 €',
    badge: 'Montjuïc · Vendedor',
    h1: 'Montjuïc y Poble-sec: vende con comprador encontrado y arras que no te penalizan si el banco tarda',
    lead:
      'Vivienda con vistas y fincas en ladera: compradores con hipoteca condicionada y peritos exigentes. Redactamos arras del vendedor y checklist documental antes de la señal.',
    mercadoIntro:
      'Entre Poble-sec y la montaña hay operaciones entre particulares con preaprobaciones hipotecarias ajustadas. El vendedor no debe asumir el retraso del banco del comprador.',
    precioM2: '3.100 – 3.700 €/m²',
    perfil: 'Primer hogar y compradores que priorizan zona bien comunicada.',
    riesgoV: 'Arras con plazo fijo a escritura sin margen para tasación hipotecaria.',
    guiaP1:
      'Vender en Montjuïc implica explicar bien el estado del edificio en ladera y posibles actuaciones de comunidad en fachadas.',
    guiaP2:
      'Por 450 € sustituyes honorarios de agencia en la fase de señal; gestor online o cita en despacho Les Corts.',
    escenario:
      'Comprador con hipoteca que exige arras en 10 días y escritura en 35; el banco anuncia 6 semanas para desembolso.',
    error1: { t: 'Fecha de escritura impracticable', d: 'Calendario con suspensiva si la hipoteca no se firma en plazo.' },
    error2: { t: 'Omisión de ITE del edificio', d: 'Revisión antes de fijar precio y arras.' },
    riesgo1: { t: 'Comunidad con obras en ascensor', d: 'Certificado de deudas y actas previas a la señal.' },
    riesgo2: { t: 'Plusvalía y datos del vendedor', d: 'Checklist para no frenar notaría por sorpresas fiscales.' },
    casoTitulo: 'Poble-sec: retardo hipotecario del comprador',
    casoSit: 'El banco retrasó la firma; el comprador reclamó devolución íntegra de arras.',
    casoRes: 'Cláusula suspensiva ampliada; escritura al mes sin penitencial contra vendedor.',
    faqQ: '¿El pack vendedor cubre ventas en Poble-sec además de Montjuïc?',
    faqA: 'Sí. Mismo distrito Sants-Montjuïc; adaptamos documentación y arras al edificio concreto.',
  },
  {
    slug: 'pedralbes',
    nombre: 'Pedralbes',
    distrito: 'Les Corts / Sarrià-Sant Gervasi',
    precioEjemploPiso: 620_000,
    titleHook: 'Pack Arras Vendedor Pedralbes — venta particular 450€',
    metaDesc:
      'Vende piso o ático en Pedralbes con pack arras vendedor: arras penitenciales equilibradas, parking y trastero en contrato. 450 € sin % sobre precio.',
    keywords:
      'vender piso pedralbes barcelona, pack arras vendedor pedralbes, gestoria venta alta gama barcelona',
    ogTitle: 'Pedralbes: Pack Arras Vendedor',
    badge: 'Pedralbes · Alta gama',
    h1: 'Pedralbes: vende con comprador privado sin ceder en penitenciales ni olvidar anejos en arras',
    lead:
      'Ticket alto, compradores con abogado propio y due diligence estricta. Dossier vendedor y arras que reflejan plaza, trastero y finca registral real.',
    mercadoIntro:
      'En Pedralbes es habitual vender conjunto vivienda + parking. Los compradores comparan Sarrià y Diagonal; exigen documentación impecable.',
    precioM2: '6.500 – 8.500 €/m²',
    perfil: 'Familias y compradores sin hipoteca o con financiación internacional.',
    riesgoV: 'Firmar arras del comprador con penitencial 100 % contra el vendedor.',
    guiaP1:
      'Un piso de 600.000 € puede costar 18.000–30.000 € de comisión inmobiliaria; el pack arras vendedor cubre la fase legal crítica por 450 €.',
    guiaP2:
      'Despacho Inmonest en Les Corts, a minutos de Pedralbes, para firma presencial si lo prefieres.',
    escenario:
      'Venta de ático con dos plazas de parking: borrador del comprador solo describe la vivienda habitual.',
    error1: { t: 'Anejos fuera del contrato', d: 'Arras con referencias registrales de parking y trastero.' },
    error2: { t: 'Señal desproporcionada', d: 'Orientamos % de arras según mercado Pedralbes.' },
    riesgo1: { t: 'Derramas en fincas de pocas viviendas', d: 'Actas y certificado de deudas antes de la señal.' },
    riesgo2: { t: 'Comprador que pide gran descuento final', d: 'Informe documental previo para negociar con datos.' },
    casoTitulo: 'Pedralbes: dos plazas en finca registral',
    casoSit: 'Borrador ignoraba plazas vinculadas al piso principal.',
    casoRes: 'Arras Inmonest con tres inmuebles y precio desglosado; escritura sin sorpresas.',
    faqQ: '¿Incluye revisión si el comprador de Pedralbes trae perito?',
    faqA: 'Sí. Anticipamos lo que el perito pedirá: comunidad, cargas, CEE y coherencia catastro-registro.',
  },
  {
    slug: 'horta-guinardo',
    nombre: 'Horta-Guinardó',
    distrito: 'Horta-Guinardó',
    precioEjemploPiso: 318_000,
    titleHook: 'Pack Arras Vendedor Horta-Guinardó 450 €',
    metaDesc:
      'Vende en Horta, El Carmel o Guinardó entre particulares: pack arras vendedor con arras en 48 h, cédula Generalitat y gestor online o Les Corts.',
    keywords:
      'vender piso horta guinardo, pack arras vendedor horta barcelona, gestoria venta el carmel',
    ogTitle: 'Horta-Guinardó: Pack Arras Vendedor',
    badge: 'Horta-Guinardó',
    h1: 'Horta-Guinardó: cierra venta entre vecinos sin arras copiadas de internet',
    lead:
      'Barrio familiar con muchas ventas boca a boba. El comprador suele traer modelo de arras de internet; como vendedor necesitas penitenciales y plazos adaptados a cataluña.',
    mercadoIntro:
      'Fincas en ladera, terrazas y comunidades activas. Compradores piden estado del edificio y licencias de terraza.',
    precioM2: '3.400 – 4.100 €/m²',
    perfil: 'Familias del distrito y compradores que suben desde Nou Barris.',
    riesgoV: 'Arras genéricas que no mencionan terraza o habitación sin licencia.',
    guiaP1:
      'Vender en Horta-Guinardó con comprador ya elegido es habitual; el error es firmar arras desequilibradas por confianza vecinal.',
    guiaP2:
      'El pack vendedor profesionaliza la operación sin necesidad de agencia captadora.',
    escenario:
      'Vendedor y comprador son conocidos; usan PDF de arras penitenciales descargado sin adaptar a Generalitat.',
    error1: { t: 'Penitenciales solo contra vendedor', d: 'Redactamos arras equilibradas para operación local.' },
    error2: { t: 'Terraza sin reflejar en descripción', d: 'Coherencia registro-plano antes de señal.' },
    riesgo1: { t: 'Obra en fachada aprobada', d: 'Certificado de deudas con derrama visible.' },
    riesgo2: { t: 'Cédula caducada', d: 'Validación habitabilidad antes de firma.' },
    casoTitulo: 'Horta: arras de confianza corregidas',
    casoSit: 'Modelo descargado dejaba al vendedor sin protección si el comprador desistía.',
    casoRes: 'Arras Inmonest con penitencial simétrica; venta cerrada en un mes.',
    faqQ: '¿Cuánto cuesta vender en Horta sin agencia en fase arras?',
    faqA: '450 € IVA incluido por el pack vendedor: arras + revisión documental, sin porcentaje sobre el precio del piso.',
  },
  {
    slug: 'sant-andreu',
    nombre: 'Sant Andreu',
    distrito: 'Sant Andreu',
    precioEjemploPiso: 305_000,
    titleHook: 'Pack Arras Vendedor Sant Andreu Barcelona — 450€',
    metaDesc:
      'Vende piso en Sant Andreu o La Sagrera con pack arras vendedor: arras penitenciales, comunidad y cédula. Gestoría Inmonest sin comisión.',
    keywords:
      'vender piso sant andreu barcelona, pack arras vendedor sant andreu, gestoria venta la sagrera',
    ogTitle: 'Sant Andreu: Pack Arras Vendedor',
    badge: 'Sant Andreu · Particular',
    h1: 'Sant Andreu: vende rápido pero con arras que no te dejan colgado si falla la hipoteca del comprador',
    lead:
      'Renovación del barrio y buena conexión con Sagrera: compradores jóvenes con hipoteca. Blindamos plazos y documentación de comunidad antes de la señal.',
    mercadoIntro:
      'Mercado dinámico entre particulares. Muchas operaciones con comprador que aún no tiene hipoteca firmada.',
    precioM2: '3.200 – 3.850 €/m²',
    perfil: 'Primera vivienda y parejas que compran sin agencia.',
    riesgoV: 'Señal elevada sin cláusula si el comprador no obtiene financiación.',
    guiaP1:
      'En Sant Andreu el ritmo de venta es ágil; el vendedor debe equilibrar prisa y protección jurídica en arras.',
    guiaP2:
      '450 € frente a miles en comisión por un piso de unos 300.000 € en el distrito.',
    escenario:
      'Comprador con preconcedida condicionada a tasación inferior al precio acordado.',
    error1: { t: 'Precio fijo sin revisión por tasación', d: 'Mecanismo de ajuste o resolución si tasación baja.' },
    error2: { t: 'Comunidad con deudas', d: 'Certificado al día antes de arras.' },
    riesgo1: { t: 'Reforma reciente sin cédula actualizada', d: 'Revisión Generalitat post-obra.' },
    riesgo2: { t: 'Arras firmadas en efectivo sin trazabilidad', d: 'Formas de pago seguras en contrato.' },
    casoTitulo: 'La Sagrera: tasación por debajo del precio',
    casoSit: 'El banco tasó 12.000 € menos; el comprador pidió bajar precio tras firmar arras.',
    casoRes: 'Cláusula de revisión pactada en arras Inmonest; acuerdo sin juicio.',
    faqQ: '¿Puedo vender en Sant Andreu si el comprador va con broker hipotecario?',
    faqA: 'Sí. Ajustamos plazos a calendario banco + tasación + firma de hipoteca.',
  },
  {
    slug: 'barceloneta',
    nombre: 'Barceloneta',
    distrito: 'Ciutat Vella',
    precioEjemploPiso: 348_000,
    titleHook: 'Pack Arras Vendedor Barceloneta — 450 € vendedor',
    metaDesc:
      'Vende piso en la Barceloneta entre particulares: pack arras vendedor con arras redactadas, ITE, comunidad y normativa Generalitat. Inmonest Barcelona.',
    keywords:
      'vender piso barceloneta, pack arras vendedor barceloneta barcelona, gestoria venta ciutat vella',
    ogTitle: 'Barceloneta: Pack Arras Vendedor',
    badge: 'Barceloneta · Mar',
    h1: 'Barceloneta: vende con arras sólidas en un barrio donde el comprador negocia duro',
    lead:
      'Fincas marineras rehabilitadas y turismo residual en finca. El comprador suele pedir descuentos por ruido, comunidad o estado del edificio: documentación clara y arras equilibradas.',
    mercadoIntro:
      'Compradores locales e inversores. Exigen transparencia en actividades turísticas vecinas y estado constructivo.',
    precioM2: '3.800 – 4.600 €/m²',
    perfil: 'Inversores, segundas residencias y familias que buscan playa urbana.',
    riesgoV: 'Ocultar régimen turístico de vecinos o obras de fachada marina.',
    guiaP1:
      'Vender en Barceloneta sin agencia es viable si el comprador ya está; la fase arras es donde se pierde dinero con borradores malos.',
    guiaP2:
      'Pack vendedor con conocimiento de Ciutat Vella y tramitación catalana.',
    escenario:
      'Comprador pide 20.000 € de descuento por actividad turística en planta baja no mencionada en anuncio.',
    error1: { t: 'Arras sin anexo de situación de finca', d: 'Transparencia en actas y estatutos relevantes.' },
    error2: { t: 'Cédula y CEE desactualizados', d: 'Checklist pre-señal para evitar renegociación.' },
    riesgo1: { t: 'ITE edificios históricos', d: 'Estado del edificio documentado antes de arras.' },
    riesgo2: { t: 'Plazo corto por “urgencia” del comprador', d: 'Arras con calendario realista a notaría.' },
    casoTitulo: 'Barceloneta: actividad en bajo comercial',
    casoSit: 'Comprador amenazaba romper trato por local turístico en planta baja.',
    casoRes: 'Anexo descriptivo en arras + certificado comunidad; precio mantenido con transparencia.',
    faqQ: '¿El pack vendedor sirve para pisos pequeños en la Barceloneta?',
    faqA: 'Sí. Mismo precio 450 € para estudios y pisos completos vendidos entre particulares.',
  },
]

export const BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE2 = SEEDS.map((s) => s.slug) as readonly string[]

export const BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE2 = Object.fromEntries(
  SEEDS.map((s) => [s.slug, fromSeed(s)]),
) as Record<string, BarcelonaPackArrasVendedorBarrioConfig>