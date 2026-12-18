import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeroImage from '@/components/PageHeroImage'
import GestorContactBanner from '@/components/GestorContactBanner'
import { BlogContactoBanner } from '@/components/blog/BlogContactoBanner'
import { BlogGestorExpedientePanel } from '@/components/blog/BlogGestorExpedientePanel'
import { BlogServiciosGrid } from '@/components/blog/BlogServiciosGrid'
import { GestoriaCtaBanner } from '@/components/ui/GestoriaImageBanner'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'
const SLUG = 'actualidad-vivienda-espana-diciembre-2026-guia-completa'
const FECHA = '2026-12-18'
const DESCRIPTION =
  'Actualidad vivienda España diciembre 2026: el BCE sube tipos al 2,75 %, las compraventas caen un 22,4 %, los precios suben un 11,9 % y el alquiler llega a 15,2 €/m² con un 10 % menos de oferta. Qué hacer si compras, vendes o alquilas.'

export const metadata: Metadata = {
  title: 'Actualidad vivienda España diciembre 2026: BCE, precios y alquiler — guía completa',
  description: DESCRIPTION,
  keywords:
    'actualidad vivienda España diciembre 2026, BCE sube tipos 2,75, euríbor 3,314, compraventas caen 22,4, precios vivienda 11,9, alquiler 15,2 euros m2, oferta alquiler cae 10, alquiler temporada 34%, zonas tensionadas 2026, gestoría inmobiliaria online, contrato alquiler 145, contrato habitación 145, arras penitenciales, due diligence',
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: 'Actualidad vivienda España — diciembre 2026 (guía completa)',
    description: DESCRIPTION,
    url: `${BASE_URL}/blog/${SLUG}`,
    locale: 'es_ES',
    type: 'article',
    siteName: 'Inmonest',
    publishedTime: FECHA,
    images: [`${BASE_URL}/mercado1.jpg`],
  },
}

const FAQ = [
  {
    q: '¿Por qué caen las compraventas si los precios siguen subiendo?',
    a: 'Porque la demanda topa con la capacidad de pago: el precio medio exige más del 30 % de la renta neta en muchas capitales y el BCE volvió a subir tipos el 17 de diciembre hasta el 2,75 %. Menos compradores solventes se traducen en menos operaciones, pero la oferta sigue escasa (-9 % en venta en el tercer trimestre) y los precios apenas ceden.',
  },
  {
    q: '¿La subida de tipos del BCE hará bajar el precio de la vivienda en 2027?',
    a: 'Los analistas hablan de moderación, no de desplome: idealista prevé menos de 700.000 compraventas y subidas de un solo dígito; BBVA Research estima +6,2 % en 2027; UCI apunta a +0,44 % con caídas locales en mercados tensionados. Cada operación depende de barrio, estado, financiación y documentación.',
  },
  {
    q: '¿Qué hago si me toca revisar la hipoteca variable en enero?',
    a: 'El euríbor a 12 meses cerró noviembre en el 3,314 % y en un préstamo de 250.000 € a 25 años la cuota puede subir alrededor de 120 €/mes (≈1.440 €/año). Compara oferta de subrogación o novación con tipo fijo antes de que llegue la revisión y consulta tu caso con un especialista.',
  },
  {
    q: '¿Tiene sentido firmar arras ahora?',
    a: 'Sí, si son arras bien hechas: con cláusula de condición suspensiva de hipoteca, plazo realista a escritura y penitenciales equilibradas. El riesgo no es el mercado: es firmar un borrador del vendedor sin revisar nota simple, comunidad, cargas o ITE.',
  },
  {
    q: '¿Qué precios tienen los servicios Inmonest en diciembre de 2026?',
    a: `Tarifa plana, sin comisión sobre el precio del piso: contrato de alquiler LAU ${precioLabel('contrato-alquiler')} IVA incl., contrato de alquiler de habitación ${precioLabel('alquiler-habitaciones')} IVA incl., arras penitenciales ${precioLabel('arras-penitenciales')}, revisión y corrección de arras ${precioLabel('revision-correccion-arras')}, due diligence ${precioLabel('pack-due-diligence-precompra')} y compra o venta completa hasta escritura ${precioLabel('compra-completa-reserva-escritura')}.`,
  },
  {
    q: '¿Puedo hablar con un gestor antes de contratar?',
    a: 'Sí. Llamada o WhatsApp (L–V 9:00–19:00). Te orientamos sin compromiso según seas comprador, vendedor o casero.',
  },
] as const

const ARTICULOS_RELACIONADOS = [
  {
    href: '/blog/actualidad-vivienda-espana-diciembre-2026',
    titulo: 'Cierre 2026 del mercado inmobiliario: precios en techo y compraventas sin pausa',
  },
  {
    href: '/blog/errores-comprar-piso-entre-particulares-2026',
    titulo: '10 errores al comprar piso entre particulares (guía 2026)',
  },
  {
    href: '/blog/decretos-vivienda-alquiler-septiembre-2026',
    titulo: 'Decretos vivienda 2026: prórroga LAU, habitaciones y temporada',
  },
  {
    href: '/blog/lau-actualizacion-renta-irav-2026',
    titulo: 'Actualización renta alquiler LAU 2026: IRAV y fin del RDL 8/2026',
  },
  {
    href: '/blog/regulacion-alquiler-temporada-habitaciones-2026',
    titulo: 'Temporada y habitaciones 2026: regulación, Cataluña y contratos',
  },
  {
    href: '/blog/revision-contrato-arras-antes-firmar',
    titulo: 'Revisión del contrato de arras antes de firmar: checklist legal',
  },
  {
    href: '/blog/inmonest-gestoria-inmobiliaria-particulares-sin-agencia',
    titulo: 'Qué es Inmonest: gestoría inmobiliaria para particulares sin agencia',
  },
  {
    href: '/blog/contratar-gestoria-inmobiliaria-online-inmonest-2026',
    titulo: 'Contratar gestoría inmobiliaria online — guía Inmonest 2026',
  },
] as const

const FUENTES = [
  {
    nombre: 'El Mundo (17 dic 2026)',
    texto:
      'Compraventas de vivienda de octubre: 52.172 frente a 67.222 un año antes (-22,4 %), mayor caída interanual desde septiembre de 2023; obra nueva -17,7 % y segunda mano -23,6 % (datos INE).',
    href: 'https://www.elmundo.es/economia/vivienda/2026/12/17/6b2292b6e9cf4a473c8b458b.html',
  },
  {
    nombre: 'idealista/news (17 dic 2026)',
    texto:
      'BCE sube tipos 25 pb hasta el 2,75 %; euríbor por encima del 3 %; los notarios estiman ~683.000 compraventas en 2026; caída acumulada del 5,7 % hasta octubre.',
    href: 'https://www.idealista.com/news/inmobiliario/vivienda/2026/12/17/929589-el-bce-sube-los-tipos-al-2-75-y-anade-presion-a-la-vivienda-menos-demanda-e',
  },
  {
    nombre: 'Construnews (11 dic 2026)',
    texto:
      'Euríbor a 12 meses en noviembre: 3,314 % (+1,097 puntos interanual). IPV del tercer trimestre (INE): vivienda libre +11,9 % interanual; segunda mano +12,1 %; nueva +10,4 %.',
    href: 'https://construnews.com/vivienda/euribor-precios-alquiler-asequible-pulso-vivienda-espana-diciembre-2026/',
  },
  {
    nombre: 'idealista/news (11 dic 2026)',
    texto:
      'Balance 2026 y previsiones 2027: alquiler en 15,2 €/m² (+6 % anual); oferta permanente -10 % en un año; alquiler de temporada +7 % y ya supone el 34 % del mercado; solo 7 capitales ganaron stock en venta.',
    href: 'https://www.idealista.com/news/inmobiliario/vivienda/2026/12/11/928534-2026-cierra-con-la-compraventa-en-retirada-y-el-alquiler-sin-oferta-analisis-del',
  },
  {
    nombre: 'La Razón / BBVA Research (15 dic 2026)',
    texto:
      'Precio de la vivienda +11,7 % en 2026, +6,2 % en 2027 y +3,9 % en 2028; déficit acumulado de 934.000 viviendas en 2028; 166.000 visados en 2027.',
    href: 'https://www.larazon.es/economia/bbva-research-preve-que-el-precio-de-la-vivienda-suba-un-6-2-en-2027-y-que-el-deficit-alcance-las-934-000-viviendas-en-2028_202612156b211d1d086add055febd811.html',
  },
  {
    nombre: 'RTVE (17 dic 2026)',
    texto:
      'FAI estima un cierre 2026 con caída del 15–20 % de operaciones por falta de solvencia de las familias y precios que no bajan.',
    href: 'https://www.rtve.es/noticias/20261217/mercado-inmobiliario-frena-espanoles-falta-solvencia-para-comprar-casas/17360969.shtml',
  },
  {
    nombre: 'Infobae / EFE — UCI (15 dic 2026)',
    texto:
      'Previsión 2027: compraventas -4,21 %, precios +0,44 %, rentas +4,6 %. Cuando un piso sale del alquiler habitual, su destino es venta (49,9 %), temporada (13,2 %) o turístico (6,8 %).',
    href: 'https://www.infobae.com/espana/agencias/2026/12/15/uci-preve-un-2027-de-menos-operaciones-y-mayor-selectividad-en-el-mercado-residencial/',
  },
] as const

const INDICADORES = [
  ['Compraventas de vivienda, octubre 2026', '52.172 (-22,4 % interanual)', 'INE'],
  ['Acumulado 2026 hasta octubre', '-5,7 % interanual', 'INE'],
  ['Previsión compraventas cierre 2026', '~683.000 (mínimo en 3 años)', 'Notarios'],
  ['Precios vivienda libre, Q3 2026', '+11,9 % interanual (nueva +10,4 %, usada +12,1 %)', 'IPV / INE'],
  ['Euríbor 12 meses, noviembre 2026', '3,314 % (+1,097 puntos interanual)', 'Banco de España'],
  ['BCE, 17 dic 2026', 'Tipos al 2,75 % (+25 pb)', 'BCE'],
  ['Alquiler, noviembre 2026', '15,2 €/m² (+6 % interanual)', 'idealista'],
  ['Oferta de alquiler permanente', '-10 % interanual; temporada +7 % (34 % del mercado)', 'idealista'],
  ['Esfuerzo hipotecario medio', '30 % de la renta; Palma 50 %, Madrid 38 %, Barcelona 33 %', 'idealista'],
  ['Previsión precios 2027', '+0,44 % (UCI) a +6,2 % (BBVA Research)', 'UCI, BBVA'],
] as const

export default function ActualidadViviendaEspanaDiciembre2026GuiaCompletaPage() {
  const articleSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Actualidad vivienda España diciembre 2026: BCE, precios, compraventas y alquiler',
    description: DESCRIPTION,
    author: {
      '@type': 'Person',
      name: 'Daniel Hernández',
      jobTitle: 'Gestor inmobiliario',
      worksFor: { '@type': 'Organization', name: 'Inmonest', url: BASE_URL },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Inmonest',
      url: BASE_URL,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
    },
    datePublished: FECHA,
    dateModified: FECHA,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/blog/${SLUG}` },
    image: `${BASE_URL}/mercado1.jpg`,
    articleSection: 'Actualidad inmobiliaria',
  })

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: 'Actualidad diciembre 2026', item: `${BASE_URL}/blog/${SLUG}` },
    ],
  })

  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />

      <main className="max-w-3xl mx-auto px-4 py-12 text-gray-800">
        <nav aria-label="Navegación" className="text-sm text-gray-500 mb-8">
          <ol className="flex flex-wrap gap-1">
            <li>
              <Link href="/" className="hover:underline">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true" className="mx-1">
              /
            </li>
            <li>
              <Link href="/blog" className="hover:underline">
                Blog
              </Link>
            </li>
            <li aria-hidden="true" className="mx-1">
              /
            </li>
            <li aria-current="page" className="text-gray-700">
              Actualidad diciembre 2026
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="text-xs font-semibold uppercase tracking-wide bg-red-100 text-red-900 px-3 py-1 rounded-full">
              Actualidad · 18 dic 2026
            </span>
            <span className="text-xs text-gray-400">22 min lectura</span>
            <span className="text-xs font-semibold bg-gold-100 text-gold-800 px-3 py-1 rounded-full">
              Guía informativa y práctica
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Actualidad vivienda España diciembre 2026: el BCE sube tipos, las compraventas caen un 22,4 % y el alquiler se queda sin oferta
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            La semana del 17 de diciembre ha dejado tres titulares que van a marcar 2027: el BCE sube tipos al{' '}
            <strong>2,75 %</strong>, el INE confirma que las compraventas cayeron un <strong>22,4 %</strong> en octubre y el
            alquiler cierra noviembre en <strong>15,2 €/m²</strong> con la oferta permanente un <strong>10 %</strong> más baja
            que hace un año. Repasamos qué dicen los datos, qué previsiones hay para 2027 y qué deberías hacer — o evitar — si
            compras, vendes o alquilas en las próximas semanas.
          </p>
        </header>

        <PageHeroImage
          src="/mercado1.jpg"
          alt="Actualidad del mercado inmobiliario en España — diciembre 2026"
          className="mb-10"
          aspect="banner"
          priority
        />

        <article className="prose prose-gray max-w-none">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-5 mb-8 rounded-r not-prose">
            <h2 className="text-base font-bold text-gray-900 mt-0 mb-3">Resumen ejecutivo en 30 segundos</h2>
            <ul className="text-sm text-gray-700 space-y-1.5 mb-0">
              <li>
                <strong>BCE:</strong> tipos al 2,75 % (+25 pb) el 17 de diciembre. Euríbor a 12 meses en torno al 3,31 %; la
                cuota de una hipoteca variable media puede subir unos 1.440 €/año.
              </li>
              <li>
                <strong>Compraventas:</strong> 52.172 en octubre, un 22,4 % menos interanual (INE). Los notarios prevén unas
                683.000 operaciones en el año.
              </li>
              <li>
                <strong>Precios:</strong> vivienda libre +11,9 % interanual en el tercer trimestre (IPV, INE); nueva +10,4 %,
                segunda mano +12,1 %.
              </li>
              <li>
                <strong>Alquiler:</strong> 15,2 €/m² (+6 % anual), oferta permanente -10 % y la de temporada ya es el 34 % del
                mercado.
              </li>
              <li>
                <strong>Previsiones 2027:</strong> moderación, no desplome. BBVA +6,2 % de precios; UCI +0,44 % y -4,2 % en
                operaciones; idealista por debajo de 700.000 compraventas.
              </li>
              <li>
                <strong>Qué hacer:</strong> revisar arras antes de la señal, comparar hipotecas fijas y no firmar contratos de
                alquiler con plantillas desfasadas. Tarifa plana y gestor asignado en{' '}
                <Link href="/gestoria">gestoría Inmonest</Link>.
              </li>
            </ul>
          </div>

          <BlogContactoBanner
            eyebrow="¿Tienes una operación abierta?"
            title="Te leemos tu caso gratis antes de que firmes"
            description={`Llamada o WhatsApp (L–V 9:00–19:00). Arras, LAU, habitación o venta entre particulares: tarifa plana desde ${precioLabel('contrato-alquiler')} IVA incl., sin comisión sobre el precio del piso.`}
            message="Hola Daniel, leo la actualidad de vivienda de diciembre 2026 y quiero revisar mi operación con Inmonest"
            imageSrc="/familia1.jpg"
            imageAlt="Gestoría inmobiliaria Inmonest — contacto con gestor"
            imagePosition="left"
          />

          <h2 id="bce-tipos-hipotecas">1. BCE: tipos al 2,75 % y euríbor por encima del 3 %</h2>
          <p>
            El Banco Central Europeo subió los tipos <strong>25 puntos básicos</strong> en su última reunión del año y los
            situó en el <strong>2,75 %</strong>. No es un dato aislado: el euríbor a 12 meses venía encadenando repuntes y cerró
            noviembre en el <strong>3,314 %</strong>, más de un punto por encima de hace un año (3,239 % en octubre, 3,247 % en
            septiembre). Los expertos consultados por <em>idealista/news</em> no esperan otra subida inmediata del euríbor — el
            mercado ya la tenía descontada — pero sí un efecto acumulado sobre las próximas revisiones de hipotecas variables.
          </p>
          <p>
            ¿Cuánto pesa en euros? Para un préstamo de <strong>250.000 € a 25 años</strong>, el encarecimiento acumulado tras
            las últimas subidas supone alrededor de <strong>120 €/mes</strong> más, unos <strong>1.440 €/año</strong>, según los
            cálculos recogidos por <em>El Español</em>. Quien tenga una revisión en enero o febrero y no haya hecho números
            todavía debería comparar ya: las entidades siguen compitiendo por todo lo que no es variable puro (fijo, mixto,
            bonificaciones).
          </p>
          <ul>
            <li>
              <strong>Si te toca revisión:</strong> pide a tu banco la simulación de cuota con el nuevo índice antes de que
              llegue la carta y compara con una subrogación o novación a tipo fijo.
            </li>
            <li>
              <strong>Si vas a comprar:</strong> pide la preaprobación hipotecaria <em>antes</em> de firmar arras y deja la
              condición suspensiva bien redactada. Te lo revisamos en{' '}
              <Link href="/gestoria/arras-penitenciales">{precioLabel('arras-penitenciales')} (arras penitenciales)</Link>.
            </li>
            <li>
              <strong>Si vendes:</strong> un comprador con hipoteca no aprobada es un riesgo real en un mercado que se enfría.
              Revísalo en el contrato de reserva o en las arras con el{' '}
              <Link href="/gestoria/pack-arras-plus-vendedor">{precioLabel('pack-arras-plus-vendedor')} (pack vendedor)</Link>.
            </li>
          </ul>

          <GestoriaCtaBanner
            className="my-10 not-prose"
            eyebrow="Hipoteca + compraventa"
            title="Firma arras con condición de hipoteca y plazo realista"
            description={`Arras penitenciales redactadas por gestor desde ${precioLabel('arras-penitenciales')} IVA incl., o revisión del borrador del vendedor por ${precioLabel('revision-correccion-arras')}. Sin comisión sobre el precio del piso.`}
            primaryHref="/gestoria/solicitar/arras-penitenciales"
            primaryLabel="Contratar arras penitenciales"
            secondaryHref="/gestoria/revision-correccion-arras"
            secondaryLabel="Revisar arras del vendedor"
            imageSrc="/contratodearras.jpg"
            imageAlt="Contrato de arras penitenciales con condición de hipoteca"
            imagePosition="right"
          />

          <h2 id="compraventas-caida">2. Compraventas: la mayor caída en tres años</h2>
          <p>
            El INE publicó esta semana la estadística de transmisiones de octubre: <strong>52.172 compraventas de vivienda</strong>,
            frente a 67.222 el mismo mes de 2025. Es un <strong>descenso del 22,4 %</strong>, el mayor en tres años. Por tipo,
            la obra nueva cayó un <strong>17,7 %</strong> y la segunda mano un <strong>23,6 %</strong>; por territorios, Madrid
            encabeza los descensos (-21 %), según <em>idealista</em>, por la retirada de parte del inversor y de particulares
            que ya no llegan al precio.
          </p>
          <p>
            En el acumulado del año hasta octubre las operaciones retroceden un 5,7 % (INE), y los notarios van más lejos:
            prevén cerrar 2026 con unas <strong>683.000 compraventas</strong>, la cifra más baja en tres años, frente a un 2025
            que fue uno de los mejores de la serie histórica. La patronal FAI estima una caída anual de entre el 15 y el 20 %, y
            la explica con una frase clara: <em>falta de solvencia</em>; los compradores retrasan la compra o se desplazan a
            periferias cada vez más lejanas.
          </p>
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Último dato</th>
                <th>Fuente</th>
              </tr>
            </thead>
            <tbody>
              {INDICADORES.slice(0, 6).map(([ind, val, fuente]) => (
                <tr key={ind}>
                  <td>{ind}</td>
                  <td>{val}</td>
                  <td>{fuente}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            La lectura para particulares es doble. En los grandes mercados el vendedor empieza a ceder: el 11 % de los
            anuncios rebajó su precio en el tercer trimestre, con una rebaja media del 6 % (en Madrid y Valencia lo hizo el
            16 %). En cambio, solo siete capitales ganaron oferta en venta y en las ciudades medianas el stock sigue cayendo:
            si encuentras la casa adecuada, no puedes permitirte dejar pasar la operación por una revisión documental floja.
          </p>

          <PageHeroImage
            src="/contratodearras.jpg"
            alt="Revisión de documentación en una compraventa entre particulares"
            className="my-8"
            aspect="wide"
            objectPosition="center"
          />

          <BlogContactoBanner
            eyebrow="Comprador o vendedor entre particulares"
            title="Antes de transferir la señal, revisa nota simple, comunidad y cargas"
            description={`Due diligence precompra ${precioLabel('pack-due-diligence-precompra')} · Pack Arras Plus comprador ${precioLabel('pack-arras-revision-documental')} · Pack vendedor ${precioLabel('pack-arras-plus-vendedor')} · Compra o venta completa hasta escritura ${precioLabel('compra-completa-reserva-escritura')}.`}
            message="Hola Daniel, quiero contratar una revisión de arras o due diligence (actualidad vivienda dic 2026)"
            imageSrc="/interior1.jpg"
            imageAlt="Due diligence precompra y revisión documental Inmonest"
            imagePosition="right"
          />

          <h2 id="precios-vivienda">3. Precios: la subida se modera, pero no toca techo</h2>
          <p>
            El Índice de Precios de la Vivienda (IPV) del tercer trimestre confirma un <strong>+11,9 % interanual</strong> en
            vivienda libre: tres décimas menos que en el segundo trimestre, pero el octavo trimestre consecutivo por encima del
            11 %. La segunda mano sube un 12,1 % y la nueva un 10,4 %, con un repunte de 3 puntos frente al trimestre anterior.
            En términos trimestrales, el +2,7 % general deja ver que el ritmo se enfría poco a poco.
          </p>
          <p>
            Otras referencias del sector apuntan a un cierre de 2026 todavía fuerte: Tinsa sitúa el valor medio en torno a
            2.090 €/m² con un +13,1 % anual; BBVA Research estima un <strong>+11,7 %</strong> para el conjunto del año y una
            moderación a <strong>+6,2 %</strong> en 2027 y <strong>+3,9 %</strong> en 2028, con un precio medio que superaría
            los 2.600 €/m² en 2028 y un esfuerzo de adquisición de 6,9 años de sueldo del hogar.
          </p>
          <p>
            Los datos que más pesan en el día a día de una operación particular, sin embargo, no son los agregados. Son cuatro:{' '}
            <strong>el barrio</strong>, <strong>el estado del inmueble</strong>, <strong>la comunidad de propietarios</strong> y{' '}
            <strong>la financiación</strong>. Pagar de más por metro cuadrado amplifica el coste de una derrama oculta, una
            ITE desfavorable o una deuda de comunidad no informada. Comprar barato no compensa firmar arras sin revisar.
          </p>

          <BlogGestorExpedientePanel
            whatsappMessage="Hola Daniel, leo la actualidad de vivienda diciembre 2026 y quiero que un gestor revise mi operación"
            title="¿Tienes una señal o un borrador encima de la mesa?"
            body="Sube el PDF a tu panel de cliente o envíalo por WhatsApp. Te decimos qué cláusulas cambiar antes de que transfieras dinero y cómo encaja el plazo de hipoteca con tu banco."
          />

          <h2 id="alquiler-sin-oferta">4. Alquiler: 15,2 €/m², oferta permanente -10 % y temporada al 34 %</h2>
          <p>
            El alquiler cierra noviembre en <strong>15,2 €/m²</strong>, un 6 % más que hace un año, según idealista. El
            problema no es solo el precio: la <strong>oferta de alquiler permanente cae un 10 %</strong> en un año, mientras la
            de temporada sube un 7 % y ya representa el <strong>34 % del mercado</strong>. En las ciudades con control de precios
            la oferta permanente ha bajado en todas salvo Girona: San Sebastián (-52 %), A Coruña y Bilbao (-41 %) y Barcelona
            (-22 %). En Barcelona, la regulación catalana ha reducido la oferta de temporada un 37 % sin que ese ajuste se
            traduzca en más alquiler permanente.
          </p>
          <p>
            UCI añade un dato revelador sobre el destino de los pisos que dejan el alquiler habitual: el <strong>49,9 %</strong>{' '}
            se pone a la venta, el 13,2 % pasa a temporada, el 6,8 % a turístico y el 5 % a uso propio. Bajo ese trasvase está,
            según la entidad, la inseguridad jurídica y los cambios regulatorios constantes, no el miedo al impago. La
            consecuencia es que quien busca alquilar largo plazo compite por menos pisos y quien quiere alquilar el suyo tiene
            que hacerlo con un contrato bien redactado: una plantilla de 2018 puede costarle caro.
          </p>
          <ul>
            <li>
              <strong>Casero con vivienda completa:</strong> contrato LAU actualizado a la Ley de Vivienda 2026 por{' '}
              <Link href="/gestoria/contrato-alquiler">{precioLabel('contrato-alquiler')} IVA incl.</Link>
            </li>
            <li>
              <strong>Piso compartido:</strong> el alquiler de habitación se rige por el Código Civil, no por la LAU; lo
              redactamos por <Link href="/gestoria/contrato-alquiler-habitacion">{precioLabel('alquiler-habitaciones')} IVA incl.</Link>
            </li>
            <li>
              <strong>Temporada o estancias cortas:</strong> contrato con causa de temporalidad acreditada por{' '}
              <Link href="/gestoria/alquiler-temporada">{precioLabel('alquiler-temporada')} IVA incl.</Link>
            </li>
            <li>
              <strong>Ya tienes contrato firmado:</strong> revisión independiente antes de prorrogar por{' '}
              <Link href="/gestoria/revision-alquiler">{precioLabel('revision-alquiler')} IVA incl.</Link>
            </li>
          </ul>

          <GestoriaCtaBanner
            className="my-10 not-prose"
            eyebrow="Alquiler · LAU actualizada"
            title="Contrato de alquiler con gestor, no con plantilla de 2018"
            description={`Desde ${precioLabel('contrato-alquiler')} IVA incl.: fianza, renta, IRAV, zona tensionada si aplica e inventario. Panel online + gestor asignado.`}
            primaryHref="/gestoria/solicitar/contrato-alquiler"
            primaryLabel="Contratar LAU"
            secondaryHref="/gestoria/contrato-alquiler"
            secondaryLabel="Ver qué incluye"
            imageSrc="/gestoria-expertos-calle.jpg"
            imageAlt="Gestoría Inmonest — contrato de alquiler LAU"
            imagePosition="left"
          />

          <h2 id="previsiones-2027">5. Previsiones 2027: moderación, no desplome</h2>
          <p>
            Los principales análisis coinciden en el escenario pero no en la intensidad. <strong>BBVA Research</strong> prevé
            que el precio de la vivienda suba un <strong>6,2 %</strong> en 2027 y un 3,9 % en 2028, con una caída de las
            compraventas del 8,3 % en 2026 y prácticamente planas (-0,5 %) en 2027; un déficit acumulado de{' '}
            <strong>934.000 viviendas</strong> en 2028 y 166.000 visados de obra nueva en 2027, insuficientes para corregir el
            desequilibrio. <strong>Idealista</strong> habla de compraventas por debajo de 700.000 operaciones y subidas de un
            solo dígito, con "moderación, no desplome". Y <strong>UCI</strong> es más prudente: precios +0,44 %, compraventas
            -4,21 % y rentas +4,6 %, con un 2027 de "menor rotación y mayor selectividad".
          </p>
          <p>
            La clave estructural es el cuello de botella de la oferta: se crean unos 215.000 hogares al año y la construcción
            ronda las 100.000 viviendas anuales. Mientras no se cierre esa brecha, un enfriamiento de la demanda ralentiza las
            subidas y puede provocar rebajas puntuales en las capitales con más esfuerzo hipotecario, pero no un desplome
            general. Hay además una incertidumbre política abierta tras las elecciones de noviembre: el nuevo Ejecutivo y la
            Ley del Suelo podrían cambiar las reglas del alquiler y del suelo a lo largo de 2027.
          </p>

          <PageHeroImage
            src="/gestor-experto-oficina.jpg"
            alt="Gestor inmobiliario Inmonest — compraventa y alquiler"
            className="my-8 max-w-lg mx-auto"
            aspect="standard"
            objectPosition="center top"
          />

          <BlogContactoBanner
            eyebrow="¿Vendes o alquilas en 2027?"
            title="Planifica ahora para no vender con prisa ni alquilar a ciegas"
            description="Te preparamos reserva, arras, LAU o habitación y paseamos tu operación hasta la firma. Primera consulta sin compromiso."
            message="Hola Daniel, quiero planificar mi venta o alquiler para 2027 con Inmonest"
            imageSrc="/familia2.jpg"
            imageAlt="Familia asesorada por Inmonest — venta o alquiler"
            imagePosition="left"
          />

          <h2 id="checklist-diciembre">6. Checklist diciembre 2026: cinco movimientos útiles</h2>
          <ol>
            <li>
              <strong>Vendedor con comprador:</strong> no firmes arras del comprador sin revisión; equilibra penitenciales (
              <Link href="/gestoria/arras-penitenciales">arras penitenciales</Link>) y exige preaprobación hipotecaria.
            </li>
            <li>
              <strong>Comprador:</strong> nota simple y comunidad <em>antes</em> de la señal (
              <Link href="/gestoria/pack-due-diligence-precompra">due diligence</Link>).
            </li>
            <li>
              <strong>Casero:</strong> auditoría de LAU, habitación o temporada (
              {precioLabel('revision-alquiler')} revisión).
            </li>
            <li>
              <strong>Inquilino con prórroga:</strong> lee{' '}
              <Link href="/blog/decretos-vivienda-alquiler-septiembre-2026">decretos y prórrogas</Link> antes de firmar anexos.
            </li>
            <li>
              <strong>Operación en Barcelona:</strong> packs por barrio para vendedores (
              <Link href="/barcelona/pack-arras-vendedor/pedralbes">Pedralbes</Link>,{' '}
              <Link href="/barcelona/pack-arras-vendedor/montjuic">Montjuïc</Link>, etc.).
            </li>
          </ol>

          <BlogServiciosGrid
            title="Contrata servicios Inmonest (precio cerrado y panel)"
            intro="El mercado no espera: estos módulos cubren alquiler, compra y venta entre particulares sin comisión sobre el precio del inmueble."
            items={[
              {
                slug: 'contrato-alquiler',
                descripcion:
                  'LAU 2026 con IRAV, fianza, inventario y cláusulas al día en zonas tensionadas. Para propietarios e inquilinos que alquilan sin agencia.',
              },
              {
                slug: 'alquiler-habitaciones',
                descripcion:
                  'Contrato de alquiler de habitación adaptado al Código Civil: zonas comunes, convivencia y fianza. Habitación 145 € IVA incl.',
              },
              {
                slug: 'revision-correccion-arras',
                descripcion:
                  'Comprador con precios en techo: revisión independiente del borrador del vendedor antes de transferir la señal.',
              },
              {
                slug: 'pack-arras-plus-vendedor',
                descripcion:
                  'Vendedor sin agencia: arras redactadas + revisión documental. Ideal si cierras antes de fin de año.',
              },
            ]}
          />

          <GestoriaCtaBanner
            className="my-10 not-prose"
            eyebrow="Compraventa · Sin comisión de agencia"
            title="Vende o compra entre particulares con gestoría, no con suerte"
            description="Arras, due diligence, venta completa o revisión LAU. Contratas online, subes documentos al panel y hablas con Daniel Hernández o el equipo Inmonest."
            primaryHref="/gestoria"
            primaryLabel="Ver catálogo gestoría"
            secondaryHref="/gestoria/solicitar/revision-correccion-arras"
            secondaryLabel="Revisar arras ahora"
            imageSrc="/businessman-checking-documents-table.jpg"
            imageAlt="Revisión documental compraventa Inmonest"
            imagePosition="right"
          />

          <h2 id="fuentes">7. Fuentes de este artículo</h2>
          <p>
            Este artículo se ha elaborado a partir de las noticias y estadísticas publicadas entre el 11 y el 18 de diciembre
            de 2026. Las cifras están redondeadas y son las disponibles en el cierre de este texto; consulta siempre la fuente
            original para series completas.
          </p>
          <ul>
            {FUENTES.map((f) => (
              <li key={f.href}>
                <a href={f.href} target="_blank" rel="noopener noreferrer">
                  {f.nombre}
                </a>{' '}
                — {f.texto}
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500">
            Este artículo no es asesoramiento fiscal ni de inversión. Antes de firmar arras, LAU o prórrogas por "la ley
            nueva", valida tu caso con un gestor.
          </p>

          <h2 id="faq">8. Preguntas frecuentes</h2>
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}

          <h2 id="lecturas">Lecturas relacionadas</h2>
          <ul>
            {ARTICULOS_RELACIONADOS.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>{a.titulo}</Link>
              </li>
            ))}
            <li>
              <Link href="/calculadora-gastos-compra">Calculadora de gastos de compra</Link>
            </li>
            <li>
              <Link href="/calculadora-gastos-alquiler">Calculadora de gastos de alquiler</Link>
            </li>
          </ul>

          <div className="not-prose mt-12 p-6 bg-gray-900 text-white rounded-2xl">
            <h2 className="text-xl font-bold mb-2 text-white">¿Quieres que un gestor lea tu caso?</h2>
            <p className="text-white/80 text-sm mb-4">
              LAU desde {precioLabel('contrato-alquiler')} · Habitación {precioLabel('alquiler-habitaciones')} · Pack vendedor{' '}
              {precioLabel('pack-arras-plus-vendedor')} · Panel de cliente tras contratar
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/gestoria/solicitar/pack-arras-plus-vendedor"
                className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-gray-900 font-semibold px-5 py-2.5 rounded-lg text-sm"
              >
                Pack vendedor
              </Link>
              <Link
                href="/gestoria/solicitar/contrato-alquiler"
                className="inline-flex items-center justify-center border border-white/30 hover:bg-white/10 px-5 py-2.5 rounded-lg text-sm"
              >
                Contratar LAU
              </Link>
              <Link
                href="/gestoria/solicitar/alquiler-habitaciones"
                className="inline-flex items-center justify-center border border-white/30 hover:bg-white/10 px-5 py-2.5 rounded-lg text-sm"
              >
                Contratar habitación
              </Link>
            </div>
          </div>
        </article>

        <GestorContactBanner
          title="Actualidad que importa: tu contrato"
          subtitle="Te ayudamos a interpretar el mercado y a cerrar operaciones seguras. Sin comisión sobre precio de venta ni renta."
          whatsappMessage="Hola Daniel, leo la actualidad vivienda diciembre 2026 (guía completa) y quiero revisar mi operación"
          imagePosition="left"
        />

        <p className="mt-8 text-center">
          <Link href="/blog" className="text-sm text-amber-600 hover:text-amber-700 font-semibold">
            ← Volver al blog
          </Link>
        </p>
      </main>
    </>
  )
}
