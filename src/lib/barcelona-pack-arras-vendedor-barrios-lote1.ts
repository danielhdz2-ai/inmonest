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
    slug: 'eixample',
    nombre: 'Eixample',
    distrito: 'Eixample',
    precioEjemploPiso: 420_000,
    titleHook: 'Pack Arras Vendedor Eixample — arras + docs 450€',
    metaDesc:
      'Vende piso de particular en el Eixample: arras penitenciales redactadas, revisión documental (cédula, ITE, comunidad). Pack vendedor 450 € Inmonest Barcelona.',
    keywords:
      'pack arras vendedor eixample, vender piso particular eixample, gestoria venta eixample barcelona, arras penitenciales vendedor eixample',
    ogTitle: 'Eixample: Pack Arras Vendedor — 450 €',
    badge: 'Vendedor · Ensanche',
    h1: 'Eixample: vende tu finca modernista con arras redactadas y documentación blindada',
    lead:
      'Ya tienes comprador en Dreta, Esquerra o Sant Antoni. Redactamos arras a tu favor y revisamos derramas, ITE y cédula antes de que firmes la señal — 450 €, sin comisión de agencia.',
    mercadoIntro:
      'En el Eixample las ventas entre particulares son rápidas; el comprador suele traer borrador de arras de su abogado. Como vendedor necesitas equilibrio en penitenciales y plazo a escritura.',
    precioM2: '4.500 – 6.200 €/m²',
    perfil: 'Compradores con hipoteca, familias y operaciones en 3–5 semanas.',
    riesgoV: 'Firmar arras del comprador sin revisar derramas de fachada o ITE pendiente.',
    guiaP1:
      'Vender en cuadrícula modernista implica comunidades grandes y normativa Generalitat estricta. El pack vendedor entrega arras propias y dossier coherente con lo que el comprador auditará.',
    guiaP2:
      'A 450 € sustituyes la comisión inmobiliaria en la fase crítica: gestor que conoce operaciones en el Ensanche y despacho en Les Corts.',
    escenario:
      'Propietario a punto de firmar arras del comprador con penitencial 100 % a favor del comprador y sin plazo si la hipoteca cae.',
    error1: { t: 'Penitenciales solo contra el vendedor', d: 'Redactamos arras equilibradas o corregimos el borrador ajeno.' },
    error2: { t: 'Señal sin certificado de deudas', d: 'Preparamos comunidad y actas antes de fijar importe de arras.' },
    riesgo1: { t: 'ITE o derrama no comunicada', d: 'Cruzamos actas con lo que declararás en notaría.' },
    riesgo2: { t: 'Cédula caducada', d: 'Validamos habitabilidad antes de que el comprador pida descuento.' },
    casoTitulo: 'Dreta: arras del comprador corregidas',
    casoSit: 'Borrador con plazo de 15 días a escritura y sin mención a derrama aprobada.',
    casoRes: 'Arras nuevas con 45 días, penitenciales 50/50 y anexo documental de comunidad.',
    faqQ: '¿Qué documentos prepara el vendedor en el Eixample?',
    faqA: 'Nota simple, certificado de deudas, cédula, CEE, ITE del edificio si aplica y licencias de reforma.',
  },
  {
    slug: 'gracia',
    nombre: 'Gràcia',
    distrito: 'Gràcia',
    precioEjemploPiso: 355_000,
    titleHook: 'Pack Arras Vendedor Gràcia Barcelona 450€',
    metaDesc:
      'Vender piso en Gràcia sin agencia: pack arras vendedor con revisión documental, arras en 48 h y gestor online o Les Corts. 450 € IVA incl.',
    keywords: 'vender piso gracia particular, pack arras vendedor gracia, gestoria venta gracia',
    ogTitle: 'Gràcia: vender con Pack Arras Vendedor',
    badge: 'Gràcia · Particular',
    h1: 'Gràcia: vende con comprador encontrado sin pagar comisión de inmobiliaria',
    lead:
      'En plazas y fincas bajas el comprador pide plazos cortos. Redactamos arras y revisamos patios, obras y comunidad antes de la señal.',
    mercadoIntro: 'Gràcia mezcla vivienda familiar y pisos turísticos regularizados. Los compradores piden actas y reformas documentadas.',
    precioM2: '4.000 – 4.800 €/m²',
    perfil: 'Jóvenes profesionales y familias que compran sin agencia.',
    riesgoV: 'Obras en patios comunes sin acta reflejada en arras.',
    guiaP1: 'Muchas fincas tienen reformas antiguas sin licencia final visible; el comprador lo usará para negociar.',
    guiaP2: 'El pack vendedor alinea arras + documentación con lo que exige la normativa catalana.',
    escenario: 'Vendedor con reserva verbal y comprador que envía arras a las 48 h sin revisar estatutos.',
    error1: { t: 'Plazo imposible a notaría', d: 'Ajustamos calendario realista con tu agenda y la del comprador.' },
    error2: { t: 'Importe de señal desproporcionado', d: 'Orientamos % de arras según precio en Gràcia.' },
    riesgo1: { t: 'Certificado energético antiguo', d: 'Detectamos CEE caducado antes de la visita del comprador.' },
    riesgo2: { t: 'VPO u ocupación en edificio', d: 'Revisamos nota simple y actas si hay alertas urbanísticas.' },
    casoTitulo: 'Vila de Gràcia: señal renegociada',
    casoSit: 'Comprador exigía 40.000 € de señal con penitencial total contra vendedor.',
    casoRes: 'Arras Inmonest con 25.000 € y penitenciales simétricas; venta cerrada en 3 semanas.',
    faqQ: '¿Puedo vender en Gràcia si el comprador ya tiene abogado?',
    faqA: 'Sí. Redactamos arras propias o auditamos su borrador y preparamos tu documentación vendedor.',
  },
  {
    slug: 'sants',
    nombre: 'Sants',
    distrito: 'Sants-Montjuïc',
    precioEjemploPiso: 298_000,
    titleHook: 'Pack Arras Vendedor Sants — 450 € gestoría',
    metaDesc:
      'Vende en Sants o Badal con arras redactadas y revisión documental. Pack vendedor 450 € para particulares. Online o despacho Barcelona.',
    keywords: 'vender piso sants, pack arras vendedor sants barcelona',
    ogTitle: 'Sants: Pack Arras Vendedor 450€',
    badge: 'Sants · Vendedor',
    h1: 'Sants: arras y documentación listas cuando el comprador va con hipoteca',
    lead:
      'Zona de alta rotación entre particulares. Blindamos plazos si el comprador necesita financiación y entregamos docs que el banco pedirá.',
    mercadoIntro: 'En Sants muchas operaciones son primer hogar con hipoteca; el retraso del banco no puede penalizarte en arras.',
    precioM2: '3.200 – 3.900 €/m²',
    perfil: 'Compradores jóvenes con aprobación hipotecaria condicionada.',
    riesgoV: 'Arras sin cláusula si la hipoteca del comprador no se formaliza.',
    guiaP1: 'Como vendedor debes protegerte cuando el comprador usa banco: plazos y condiciones suspensivas bien redactadas.',
    guiaP2: '450 € frente a miles en comisión de agencia por un piso de ~300.000 € en Sants.',
    escenario: 'Comprador con preaprobación que pide arras en 7 días a escritura en 30 sin margen bancario.',
    error1: { t: 'Escritura vinculada a fecha fija', d: 'Incluimos margen por tasación y firma de hipoteca.' },
    error2: { t: 'Falta certificado deudas comunidad', d: 'Lo gestionamos antes de firma de arras.' },
    riesgo1: { t: 'Plusvalía y datos fiscales', d: 'Orientamos qué documentos entregar al comprador.' },
    riesgo2: { t: 'Piso con carga de hipoteca a cancelar', d: 'Coordinamos nota simple y provisión con tu banco.' },
    casoTitulo: 'Badal: hipoteca del comprador alargada',
    casoSit: 'El banco retrasó 3 semanas; el comprador amenazaba con penitencial.',
    casoRes: 'Cláusula suspensiva ampliada sin penalizar al vendedor; escritura al mes siguiente.',
    faqQ: '¿El pack incluye redactar las arras si vendo en Sants?',
    faqA: 'Sí. Arras penitenciales redactadas en 48 h y revisión documental incluida.',
  },
  {
    slug: 'les-corts',
    nombre: 'Les Corts',
    distrito: 'Les Corts',
    precioEjemploPiso: 365_000,
    titleHook: 'Pack Arras Vendedor Les Corts Barcelona 450€',
    metaDesc:
      'Vende en Les Corts o Pedralbes bajo con pack vendedor: arras, nota simple, comunidad. Despacho Inmonest en el propio distrito.',
    keywords: 'vender piso les corts, pack arras vendedor les corts',
    ogTitle: 'Les Corts: Pack Arras Vendedor',
    badge: 'Les Corts · Despacho local',
    h1: 'Les Corts: vende con gestoría a 5 minutos de tu piso (despacho Mejía Lequerica)',
    lead:
      'Operaciones en Zona Universitaria y entornos de Diagonal. Mismo pack online o cita presencial en nuestro despacho del barrio.',
    mercadoIntro: 'Compradores exigentes y pisos con parking y trastero. La documentación de anejos debe constar en arras.',
    precioM2: '3.800 – 5.000 €/m²',
    perfil: 'Familias y inversores locales con due diligence estricta.',
    riesgoV: 'Omitir plaza de parking en contrato de arras.',
    guiaP1: 'En Les Corts es habitual vender plaza y trastero aparte; lo reflejamos en arras y nota simple.',
    guiaP2: 'Ventaja única: puedes firmar presencialmente donde trabajamos cada día.',
    escenario: 'Venta de piso + parking con comprador que solo menciona vivienda en borrador de arras.',
    error1: { t: 'Referencia catastral incompleta', d: 'Incluimos anejos registrales en arras.' },
    error2: { t: 'Comunidad con obras de ascensor', d: 'Certificado de deudas y acta antes de señal.' },
    riesgo1: { t: 'IBI y plusvalía', d: 'Checklist fiscal vendedor para no retrasar notaría.' },
    riesgo2: { t: 'Comprador internacional', d: 'Plazos NIE y hipoteca en arras equilibradas.' },
    casoTitulo: 'Zona universitaria: parking incluido en arras',
    casoSit: 'Borrador del comprador ignoraba plaza en finca registral.',
    casoRes: 'Arras Inmonest con dos inmuebles y precio desglosado.',
    faqQ: '¿Dónde está el despacho si vendo en Les Corts?',
    faqA: 'Carrer de Mejía Lequerica 44, Les Corts. Cita previa sin suplemento sobre los 450 €.',
  },
  {
    slug: 'sant-antoni',
    nombre: 'Sant Antoni',
    distrito: 'Eixample',
    precioEjemploPiso: 332_000,
    titleHook: 'Pack Arras Vendedor Sant Antoni — vender sin agencia',
    metaDesc:
      'Vende en Sant Antoni (mercado, Ronda) con pack arras vendedor 450 €: arras redactadas y revisión documental catalana.',
    keywords: 'vender piso sant antoni barcelona, pack arras vendedor sant antoni',
    ogTitle: 'Sant Antoni: Pack Arras Vendedor',
    badge: 'Sant Antoni · Particular',
    h1: 'Sant Antoni: cierra la venta antes de que el comprador busque otra opción en el Eixample',
    lead:
      'Mercado dinámico tras la renovación del barrio. Arras rápidas pero jurídicamente sólidas para no perder al comprador ni la señal.',
    mercadoIntro: 'Muchas ventas tras reforma integral; compradores revisan licencias y vecinos de alquiler turístico en finca.',
    precioM2: '3.800 – 4.500 €/m²',
    perfil: 'Compradores que comparan Sant Antoni con Eixample Esquerre.',
    riesgoV: 'Reforma reciente sin certificado final en documentación.',
    guiaP1: 'El comprador profesional pedirá licencia de obras y final de obra; conviene adelantarlo.',
    guiaP2: 'Pack vendedor con foco en plazos cortos típicos del barrio.',
    escenario: 'Vendedor con dos compradores en espera y riesgo de firmar arras desequilibradas por prisa.',
    error1: { t: 'Prisa sin revisión legal', d: '48 h para arras revisadas sin ceder en penitenciales.' },
    error2: { t: 'No declarar alquiler turístico vecino', d: 'Transparencia en actas si afecta al comprador.' },
    riesgo1: { t: 'Cédula tras reforma', d: 'Verificamos habitabilidad post-obra.' },
    riesgo2: { t: 'Señal en efectivo mal documentada', d: 'Arras con forma de pago trazable.' },
    casoTitulo: 'Ronda Sant Antoni: dos compradores',
    casoSit: 'Segundo comprador ofrecía más pero ya había reserva verbal.',
    casoRes: 'Arras con el primer comprador en 48 h; operación cerrada sin agencia.',
    faqQ: '¿Cuánto tarda el pack vendedor en Sant Antoni?',
    faqA: 'Gestor en 24 h, arras en 48 h laborables una vez tengamos datos y documentación base.',
  },
  {
    slug: 'poblenou',
    nombre: 'Poblenou',
    distrito: 'Sant Martí',
    precioEjemploPiso: 388_000,
    titleHook: 'Pack Arras Vendedor Poblenou — 450€',
    metaDesc:
      'Vende loft o piso en Poblenou 22@ con pack arras vendedor: arras penitenciales y docs para compradores exigentes.',
    keywords: 'vender piso poblenou, pack arras vendedor poblenou barcelona',
    ogTitle: 'Poblenou: Pack Arras Vendedor',
    badge: 'Poblenou · 22@',
    h1: 'Poblenou: vende tu loft o vivienda en 22@ con arras que resisten la auditoría del comprador',
    lead:
      'Compradores tech y familias piden licencias de cambio de uso y comunidades con obras. Preparamos dossier vendedor profesional.',
    mercadoIntro: 'Mezcla de naves rehabilitadas y fincas tradicionales. La documentación urbanística es el punto de fricción.',
    precioM2: '4.000 – 5.200 €/m²',
    perfil: 'Compradores con asesor legal externo o due diligence.',
    riesgoV: 'Cambio de uso o superficie sin reflejar en registro.',
    guiaP1: 'En Poblenou muchas operaciones chocan con discrepancias entre plano, catastro y realidad.',
    guiaP2: 'El pack anticipa lo que el comprador pedirá en 22@ y el Poblenou cerca del mar.',
    escenario: 'Loft con planta baja comercial y vivienda en planta superior con una sola escritura confusa.',
    error1: { t: 'Arras sin descripción registral precisa', d: 'Alineamos finca registral con lo que se vende.' },
    error2: { t: 'ITE industrial olvidada', d: 'Revisamos edificio y plazos de obra de fachada.' },
    riesgo1: { t: 'Comunidad con locales en planta baja', d: 'Actas y estatutos revisados antes de señal.' },
    riesgo2: { t: 'Comprador que pide gran descuento', d: 'Informe previo para negociar con datos.' },
    casoTitulo: '22@: discrepancia catastral',
    casoSit: 'Comprador amenazaba bajar 25.000 € por m² en catastro.',
    casoRes: 'Informe documental + arras con anexo descriptivo; acuerdo en precio original.',
    faqQ: '¿Sirve el pack si vendo un loft en Poblenou?',
    faqA: 'Sí. Adaptamos checklist a cambio de uso, CEE y comunidad mixta vivienda-locales.',
  },
  {
    slug: 'sarria',
    nombre: 'Sarrià',
    distrito: 'Sarrià-Sant Gervasi',
    precioEjemploPiso: 485_000,
    titleHook: 'Pack Arras Vendedor Sarrià — venta particular 450€',
    metaDesc:
      'Vende piso o casa en Sarrià con pack arras vendedor: arras redactadas, comunidad y documentación premium. 450 € sin comisión.',
    keywords: 'vender piso sarria barcelona, pack arras vendedor sarria',
    ogTitle: 'Sarrià: Pack Arras Vendedor',
    badge: 'Sarrià · Alta gama',
    h1: 'Sarrià: vende con comprador privado sin regalar miles en comisión inmobiliaria',
    lead:
      'Operaciones de mayor ticket con compradores que traen abogado y perito. Arras sólidas y dossier impecable antes de la señal.',
    mercadoIntro: 'Vivienda unifamiliar adosada y pisos señoriales. Los compradores auditan comunidad y cargas con lupa.',
    precioM2: '5.000 – 7.000 €/m²',
    perfil: 'Compradores alto poder adquisitivo, a menudo sin hipoteca.',
    riesgoV: 'Subestimar derramas en fincas señoriales con pocas viviendas.',
    guiaP1: 'En Sarrià el error caro es firmar arras del comprador sin límite de penalidad si él desiste.',
    guiaP2: '450 € frente a 14.000–24.000 € de comisión típica en un piso de 480.000 €.',
    escenario: 'Casa con jardín y anejo en finca registral compleja; comprador pide 60 días a escritura.',
    error1: { t: 'Penitencial baja si comprador desiste', d: 'Equilibramos señal y penitenciales en sarrià.' },
    error2: { t: 'No revelar servidumbre o paso', d: 'Nota simple y título revisados antes de arras.' },
    riesgo1: { t: 'Obra en muros medianeros', d: 'Licencias y conflictos de vecindad en informe.' },
    riesgo2: { t: 'Plusvalía municipal', d: 'Orientación para no sorprender al comprador.' },
    casoTitulo: 'Sarrià centre: penitenciales equilibradas',
    casoSit: 'Borrador con 10 % señal y devolución simple si comprador desiste sin coste.',
    casoRes: 'Arras con penitencial 50/50 y plazo 75 días a escritura.',
    faqQ: '¿El pack vendedor cubre casas y pisos en Sarrià?',
    faqA: 'Sí. Mismo precio 450 € para vivienda habitual en el barrio o adyacente (Sant Gervasi).',
  },
  {
    slug: 'el-raval',
    nombre: 'El Raval',
    distrito: 'Ciutat Vella',
    precioEjemploPiso: 265_000,
    titleHook: 'Pack Arras Vendedor El Raval — 450 €',
    metaDesc:
      'Vende en El Raval entre particulares: pack arras vendedor con arras redactadas, cédula, comunidad y gestor online o Les Corts.',
    keywords: 'vender piso raval barcelona, pack arras vendedor el raval',
    ogTitle: 'El Raval: Pack Arras Vendedor',
    badge: 'Raval · Ciutat Vella',
    h1: 'El Raval: vende con seguridad jurídica en un mercado de compradores exigentes',
    lead:
      'Fincas antiguas, protección patrimonial y compradores que negocian fuerte. Arras del vendedor y documentación que evita sorpresas en notaría.',
    mercadoIntro: 'Mezcla de rehabilitación del Consorcio y pisos de particulares. Compradores piden ITE y estado de comunidad.',
    precioM2: '3.000 – 3.800 €/m²',
    perfil: 'Inversores y primer hogar con financiación ajustada.',
    riesgoV: 'Firmar arras sin conocer cargas o protección del edificio.',
    guiaP1: 'Vender en Raval requiere transparencia en estado del edificio y cargas urbanísticas.',
    guiaP2: 'El pack vendedor te pone al mismo nivel que un comprador con abogado, por 450 €.',
    escenario: 'Piso en finca con actuación del Consorcio; comprador pide descuento no previsto en arras.',
    error1: { t: 'Arras sin mención a actuación urbanística', d: 'Describimos situación legal conocida en anexo.' },
    error2: { t: 'Comunidad con deudas ocultas', d: 'Certificado de deudas antes de la señal.' },
    riesgo1: { t: 'Cédula o habitabilidad', d: 'Revisión Generalitat antes de firmar.' },
    riesgo2: { t: 'Comprador que retrasa hipoteca', d: 'Plazos realistas en arras vendedor.' },
    casoTitulo: 'Raval Gau: deuda de comunidad',
    casoSit: 'Comprador encontró deuda en acta no entregada por vendedor anterior administrador.',
    casoRes: 'Regularización documentada; arras con certificado al día y venta cerrada.',
    faqQ: '¿Puedo vender en El Raval si el comprador es inversor?',
    faqA: 'Sí. Preparamos arras y docs que resisten due diligence de inversor profesional.',
  },
]

export const BARCELONA_PACK_ARRAS_VENDEDOR_BARRIO_SLUGS_LOTE1 = SEEDS.map((s) => s.slug) as readonly string[]

export const BARCELONA_PACK_ARRAS_VENDEDOR_BARRIOS_LOTE1 = Object.fromEntries(
  SEEDS.map((s) => [s.slug, fromSeed(s)]),
) as Record<string, BarcelonaPackArrasVendedorBarrioConfig>