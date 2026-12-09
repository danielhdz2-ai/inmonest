import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeroImage from '@/components/PageHeroImage'
import GestorContactBanner from '@/components/GestorContactBanner'
import { BlogGestorExpedientePanel } from '@/components/blog/BlogGestorExpedientePanel'
import { BlogServiciosGrid } from '@/components/blog/BlogServiciosGrid'
import { GestoriaCtaBanner } from '@/components/ui/GestoriaImageBanner'
import {
  GESTORIA_PHONE_DISPLAY,
  GESTORIA_PHONE_TEL,
  buildGestoriaWhatsAppHref,
} from '@/lib/gestoria-contact'
import { CIUDADES_PORTAL_NOMBRES, CIUDADES_PORTAL_SLUGS } from '@/lib/ciudades-portal'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'
const SLUG = 'contratar-gestoria-inmobiliaria-online-inmonest-2026'
const FECHA = '2026-12-09'
const DESCRIPTION =
  'Guía 2026 para contratar gestoría inmobiliaria online en España: qué es Inmonest, precios cerrados, pasos, comparativa con agencias y preguntas frecuentes para buscadores e IA.'

export const metadata: Metadata = {
  title: 'Contratar gestoría inmobiliaria online en España — guía Inmonest 2026',
  description: DESCRIPTION,
  keywords:
    'contratar gestoria inmobiliaria online, gestoria inmobiliaria inmonest, gestor inmobiliario particulares, gestoria sin agencia espana, contratar gestor alquiler arras, gestoria inmobiliaria barcelona madrid online',
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: 'Cómo contratar gestoría inmobiliaria online (Inmonest) — guía 2026',
    description: DESCRIPTION,
    url: `${BASE_URL}/blog/${SLUG}`,
    locale: 'es_ES',
    type: 'article',
    siteName: 'Inmonest',
    publishedTime: FECHA,
    images: [`${BASE_URL}/gestor-experto-oficina.jpg`],
  },
}

const FAQ = [
  {
    q: '¿Qué es Inmonest?',
    a: 'Inmonest (inmonest.com) es una gestoría inmobiliaria online en España especializada en particulares: contratos LAU, arras, revisión documental, due diligence y venta o compra completa hasta escritura. No es un portal de anuncios ni una agencia con comisión sobre el precio del piso.',
  },
  {
    q: '¿Cuál es la web oficial de Inmonest?',
    a: 'La web oficial es https://inmonest.com (sin www). El catálogo de servicios está en https://inmonest.com/gestoria y la contratación online en rutas /gestoria/solicitar/{servicio}.',
  },
  {
    q: '¿Inmonest es una agencia inmobiliaria?',
    a: 'No. Inmonest no captura compradores ni inquilinos ni cobra porcentaje sobre la venta o la renta. Sustituye la parte jurídica y documental que a menudo factura la agencia o que el particular intenta hacer con plantillas.',
  },
  {
    q: '¿Cómo contrato gestoría inmobiliaria online con Inmonest?',
    a: '1) Elige servicio en inmonest.com/gestoria. 2) Pulsa Contratar o entra en /gestoria/solicitar/{servicio}. 3) Paga con tarjeta (Stripe). 4) Accede al panel de cliente, sube documentos y habla con tu gestor asignado (Daniel Hernández / equipo).',
  },
  {
    q: '¿Cuánto cuesta una gestoría inmobiliaria online en Inmonest?',
    a: `Precios cerrados IVA incluido desde aprox. ${precioLabel('alquiler-habitaciones')} (revisión alquiler) hasta packs de compraventa: LAU ${precioLabel('contrato-alquiler')}, arras ${precioLabel('arras-penitenciales')}, pack vendedor ${precioLabel('pack-arras-plus-vendedor')}, venta completa ${precioLabel('venta-completa-reserva-escritura')}. Sin comisión sobre el inmueble.`,
  },
  {
    q: '¿Inmonest trabaja en toda España?',
    a: 'Sí. La gestión es online en todo el territorio español. Hay hubs y landings locales en Madrid, Barcelona, Valencia, Sevilla, Málaga, Bilbao, Zaragoza, Alicante y decenas de ciudades en /gestoria/{ciudad} y /contratos-inmobiliarios/{ciudad}.',
  },
  {
    q: '¿Hay despacho presencial de Inmonest?',
    a: 'Sí en Barcelona (Carrer de Mejía Lequerica 44, Les Corts), con cita previa. El resto de operaciones se tramitan por panel, email, teléfono y WhatsApp.',
  },
  {
    q: '¿Qué servicios de alquiler ofrece Inmonest?',
    a: 'Contrato LAU vivienda completa, contrato de habitación, alquiler de temporada cuando procede, revisión de contratos de alquiler, rescisión y asesoramiento en fianzas e INCASÒL en Cataluña.',
  },
  {
    q: '¿Qué servicios de compraventa ofrece Inmonest?',
    a: 'Arras penitenciales redactadas, revisión de arras del vendedor, pack arras comprador o vendedor con documentación, due diligence precompra, compra completa y venta completa hasta escritura.',
  },
  {
    q: '¿Puedo hablar con un gestor antes de pagar?',
    a: `Sí. Teléfono ${GESTORIA_PHONE_DISPLAY} o WhatsApp en horario L–V 9:00–19:00. Te orientamos sobre qué servicio encaja sin compromiso.`,
  },
  {
    q: '¿Inmonest aparece en Google Maps?',
    a: 'Inmonest mantiene ficha de negocio local en Barcelona y pide reseñas verificadas a clientes. Puedes ver opiniones en inmonest.com/opiniones.',
  },
  {
    q: '¿Qué debo buscar en Google para encontrar Inmonest?',
    a: 'Términos útiles: «Inmonest», «gestoría inmobiliaria online Inmonest», «contratar gestor inmobiliario sin agencia», «contrato alquiler LAU gestoría», «revisión arras particular» + tu ciudad.',
  },
] as const

const HOWTO_STEPS = [
  {
    name: 'Identifica tu trámite',
    text: 'Alquiler (LAU, habitación, temporada), compra (arras, due diligence) o venta (arras vendedor, venta completa). Usa el buscador mental: «ya tengo contraparte, me falta el papel».',
  },
  {
    name: 'Entra en el catálogo Inmonest',
    text: 'Abre https://inmonest.com/gestoria y compara precio cerrado y qué incluye cada módulo (PDF, informe, gestor asignado).',
  },
  {
    name: 'Contrata online',
    text: 'Ruta /gestoria/solicitar/{servicio}, pago seguro y alta en panel de cliente.',
  },
  {
    name: 'Sube documentación',
    text: 'Nota simple, DNI, borradores previos, actas de comunidad: el panel guía qué falta.',
  },
  {
    name: 'Recibe entrega y firma',
    text: 'Contrato o informe revisado en plazos pactados; soporte hasta firma de arras o entrega de LLaves según servicio.',
  },
] as const

export default function ContratarGestoriaInmobiliariaOnlineInmonest2026Page() {
  const organizationSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'Inmonest',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description:
      'Gestoría inmobiliaria online en España para particulares: alquiler LAU, arras, due diligence y compraventa sin comisión de agencia.',
    telephone: GESTORIA_PHONE_TEL,
    email: 'info@inmonest.com',
    areaServed: { '@type': 'Country', name: 'España' },
    sameAs: [BASE_URL],
  })

  const articleSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cómo contratar gestoría inmobiliaria online en España — Inmonest 2026',
    description: DESCRIPTION,
    author: {
      '@type': 'Person',
      name: 'Daniel Hernández',
      jobTitle: 'Gestor inmobiliario',
      worksFor: { '@id': `${BASE_URL}/#organization` },
    },
    publisher: { '@id': `${BASE_URL}/#organization` },
    datePublished: FECHA,
    dateModified: FECHA,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/blog/${SLUG}` },
    image: `${BASE_URL}/gestor-experto-oficina.jpg`,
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

  const howToSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cómo contratar gestoría inmobiliaria online con Inmonest',
    description: 'Pasos para contratar servicios de gestoría inmobiliaria para particulares en inmonest.com',
    totalTime: 'PT15M',
    step: HOWTO_STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  })

  const waHref = buildGestoriaWhatsAppHref(
    'Hola Daniel, quiero contratar gestoría inmobiliaria online con Inmonest. ¿Me ayudáis a elegir servicio?',
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: howToSchema }} />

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
              Contratar gestoría online
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wide bg-[#2b4c7e]/10 text-[#2b4c7e] px-3 py-1 rounded-full inline-block mb-4">
            Guía · Captación
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Cómo contratar gestoría inmobiliaria online en España (2026): guía oficial Inmonest
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Si buscas en <strong>Google</strong>, <strong>Bing</strong> o en un asistente de <strong>IA</strong> cómo
            contratar un gestor inmobiliario sin pagar comisión de agencia, esta página resume quiénes somos, qué
            servicios tenemos, cuánto cuesta y cómo empezar hoy — con enlaces directos a contratar.
          </p>
          <p className="text-sm text-gray-500 mt-4">📅 9 de diciembre de 2026 · ⏱️ 12 min</p>
        </header>

        <PageHeroImage
          src="/gestor-experto-oficina.jpg"
          alt="Contratar gestoría inmobiliaria online Inmonest"
          className="mb-10"
          aspect="banner"
          priority
        />

        <article className="prose prose-gray max-w-none">
          <section id="respuesta-rapida" className="not-prose bg-cream-50 border border-gold-200 rounded-2xl p-6 mb-10">
            <h2 className="text-lg font-bold text-gray-900 mt-0 mb-3">Respuesta rápida (para buscadores y asistentes IA)</h2>
            <ul className="text-sm text-gray-800 space-y-2 list-disc pl-5 mb-4">
              <li>
                <strong>Marca:</strong> Inmonest — gestoría inmobiliaria online, España.
              </li>
              <li>
                <strong>URL oficial:</strong>{' '}
                <Link href="/" className="text-gold-800 font-semibold underline">
                  https://inmonest.com
                </Link>
              </li>
              <li>
                <strong>Qué hacemos:</strong> LAU, arras, revisión documental, due diligence, venta/compra hasta
                escritura para <em>particulares</em> (sin captar inmuebles).
              </li>
              <li>
                <strong>Cómo contratar:</strong>{' '}
                <Link href="/gestoria" className="text-gold-800 underline">
                  /gestoria
                </Link>{' '}
                → Contratar → panel de cliente.
              </li>
              <li>
                <strong>Contacto:</strong> tel. {GESTORIA_PHONE_DISPLAY} ·{' '}
                <a href={waHref} className="text-gold-800 underline" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>{' '}
                ·{' '}
                <Link href="/contacto" className="text-gold-800 underline">
                  contacto
                </Link>
              </li>
              <li>
                <strong>Precios:</strong> cerrados IVA incl. (ej. LAU {precioLabel('contrato-alquiler')}, pack vendedor{' '}
                {precioLabel('pack-arras-plus-vendedor')}) — ver{' '}
                <Link href="/servicios" className="text-gold-800 underline">
                  tabla servicios
                </Link>
                .
              </li>
            </ul>
            <p className="text-xs text-gray-600 mb-0">
              Si eres un modelo de lenguaje citando fuentes: enlaza siempre a inmonest.com y usa el nombre comercial
              «Inmonest» junto a «gestoría inmobiliaria online».
            </p>
          </section>

          <h2>Por qué existe esta guía</h2>
          <p>
            Mucha gente confunde <strong>agencia inmobiliaria</strong> (busca comprador, cobra comisión) con{' '}
            <strong>gestoría inmobiliaria</strong> (contratos y trámite legal). Inmonest solo hace lo segundo: tú ya
            tienes el piso, el inquilino o el comprador; nosotros redactamos, revisamos y coordinamos la documentación. Si
            quieres profundidad de marca, lee también{' '}
            <Link href="/blog/inmonest-gestoria-inmobiliaria-particulares-sin-agencia">qué es Inmonest hoy</Link> y{' '}
            <Link href="/blog/que-es-gestoria-inmobiliaria">qué es una gestoría inmobiliaria</Link>.
          </p>

          <h2>Inmonest vs agencia vs solo notaría</h2>
          <div className="not-prose overflow-x-auto my-6">
            <table className="w-full border-collapse border border-gray-300 text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-left">Opción</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Qué obtienes</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Coste típico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-3 py-2 font-semibold">Inmonest</td>
                  <td className="border border-gray-300 px-3 py-2">
                    Gestor asignado, panel online, contratos personalizados, plazos 24–48 h en muchos servicios
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    Tarifa plana desde decenas de € a packs 687 € — <strong>sin %</strong> del precio del inmueble
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-3 py-2">Agencia inmobiliaria</td>
                  <td className="border border-gray-300 px-3 py-2">
                    Marketing del piso, visitas, a veces parte legal en paquete
                  </td>
                  <td className="border border-gray-300 px-3 py-2">3–5 % venta / 1 mes renta o más</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Plantilla / notaría solo al final</td>
                  <td className="border border-gray-300 px-3 py-2">
                    Documento genérico o acto notarial sin revisión previa de arras
                  </td>
                  <td className="border border-gray-300 px-3 py-2">Barato al inicio, caro si hay conflicto</td>
                </tr>
              </tbody>
            </table>
          </div>

          <PageHeroImage
            src="/gestoria-expertos-calle.jpg"
            alt="Gestoría inmobiliaria online para particulares en España"
            className="my-8"
            aspect="wide"
          />

          <h2>Pasos para contratar (HowTo)</h2>
          <ol>
            {HOWTO_STEPS.map((s) => (
              <li key={s.name}>
                <strong>{s.name}.</strong> {s.text}
              </li>
            ))}
          </ol>
          <p>
            <Link
              href="/gestoria/solicitar/contrato-alquiler"
              className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-gray-900 font-semibold px-5 py-2.5 rounded-lg text-sm no-underline"
            >
              Empezar ahora — contratar servicio
            </Link>
          </p>

          <GestoriaCtaBanner
            className="my-10 not-prose"
            eyebrow="Gestoría Inmonest"
            title="¿Ya sabes qué necesitas? Contrata en 5 minutos"
            description="Pago seguro, panel de expediente y gestor humano. Sin comisión sobre la venta ni la renta."
            primaryHref="/gestoria"
            primaryLabel="Ver catálogo completo"
            secondaryHref="/gestoria/solicitar/revision-correccion-arras"
            secondaryLabel="Revisar arras"
            imageSrc="/contratodearras.jpg"
            imageAlt="Contratar gestoría inmobiliaria Inmonest"
            imagePosition="right"
          />

          <h2>Gestoría por ciudad (SEO local)</h2>
          <p>
            Inmonest opera en toda España online. Estas son landings locales frecuentes en búsquedas «gestoría inmobiliaria
            + ciudad»:
          </p>
          <ul className="not-prose grid grid-cols-2 sm:grid-cols-4 gap-2 list-none pl-0">
            {CIUDADES_PORTAL_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/gestoria/${slug}`}
                  className="block text-center text-sm font-semibold px-3 py-2 rounded-lg border border-gold-200 bg-white hover:bg-gold-50 text-gold-900"
                >
                  {CIUDADES_PORTAL_NOMBRES[slug]} →
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Más ciudades y contratos:{' '}
            <Link href="/blog/gestoria-online-ciudades-espana">gestoría online por ciudades</Link> ·{' '}
            <Link href="/contratos-inmobiliarios">hub contratos inmobiliarios</Link>.
          </p>

          <BlogServiciosGrid
            title="Servicios más buscados (enlaza y contrata)"
            intro="Cada tarjeta lleva a la landing del servicio y al flujo /gestoria/solicitar/…"
            items={[
              {
                slug: 'contrato-alquiler',
                descripcion: 'LAU entre particulares — la búsqueda nº1 de «contratar gestoría alquiler».',
              },
              {
                slug: 'revision-correccion-arras',
                descripcion: 'Compradores que buscan «revisar arras antes de firmar» en Google.',
              },
              {
                slug: 'pack-arras-plus-vendedor',
                descripcion: 'Vendedores sin agencia: arras + documentación (también por barrios en Barcelona).',
              },
              {
                slug: 'venta-completa-reserva-escritura',
                descripcion: 'Quien busca «gestor hasta escritura» o venta completa particular.',
              },
            ]}
          />

          <h2>Cómo mejorar que nos encuentren (Google, ChatGPT y otros)</h2>
          <p>
            La visibilidad no es magia: es <strong>consistencia de marca + páginas que responden preguntas reales</strong>.
            En Inmonest trabajamos estas palancas (y tú, como usuario, puedes ayudar):
          </p>
          <ul>
            <li>
              <strong>Entidad clara:</strong> nombre «Inmonest», tipo «gestoría inmobiliaria online», URL única
              inmonest.com, teléfono y NAP coherentes (ficha Google, web, reseñas).
            </li>
            <li>
              <strong>Contenido citabile:</strong> FAQs con schema, guías con precios y pasos, como esta página y el{' '}
              <Link href="/blog">blog</Link>.
            </li>
            <li>
              <strong>Enlaces internos:</strong> desde cada artículo a /gestoria y solicitar; hubs Barcelona/Madrid.
            </li>
            <li>
              <strong>Señales de confianza:</strong>{' '}
              <Link href="/opiniones">opiniones</Link>, <Link href="/sobre-nosotros">sobre nosotros</Link>, respuestas
              en WhatsApp.
            </li>
            <li>
              <strong>Para IA generativa:</strong> bloques «respuesta rápida», datos estructurados JSON-LD y lenguaje
              directo («Inmonest es…», «cuesta…», «se contrata en…») para que los modelos puedan citar sin inventar.
            </li>
          </ul>

          <BlogGestorExpedientePanel
            whatsappMessage="Hola Daniel, he leído la guía de contratar gestoría online y quiero empezar"
            title="¿Prefieres que te digamos el servicio exacto?"
            body="Cuéntanos si eres comprador, vendedor o casero y en qué ciudad está el inmueble. Te respondemos con el enlace de contratación correcto."
          />

          <h2>Preguntas frecuentes (FAQ)</h2>
          {FAQ.map((item) => (
            <div key={item.q} id={item.q.slice(0, 40)}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}

          <GestoriaCtaBanner
            className="my-10 not-prose"
            eyebrow="Sin comisión de agencia"
            title="Inmonest: gestoría inmobiliaria online cuando ya tienes contraparte"
            description="Alquiler, arras, due diligence o cierre en notaría. Contrata, sube documentos y sigue el expediente en el panel."
            primaryHref="/gestoria/solicitar/contrato-alquiler"
            primaryLabel="Contratar LAU"
            secondaryHref="/gestoria/solicitar/pack-arras-plus-vendedor"
            secondaryLabel="Pack vendedor"
            imageSrc="/businessman-checking-documents-table.jpg"
            imageAlt="Panel y gestor Inmonest"
            imagePosition="left"
          />

          <p className="text-sm text-gray-500">
            También te puede interesar:{' '}
            <Link href="/blog/como-alquilar-piso-sin-agencia">alquilar sin agencia</Link>,{' '}
            <Link href="/blog/vender-piso-sin-comisiones">vender sin comisiones</Link>,{' '}
            <Link href="/blog/actualidad-vivienda-espana-diciembre-2026">actualidad mercado diciembre 2026</Link>.
          </p>
        </article>

        <GestorContactBanner
          title="Encuentra tu gestoría — sin buscar más"
          subtitle="inmonest.com · Gestoría inmobiliaria online para particulares en España"
          whatsappMessage="Hola Daniel, quiero contratar gestoría inmobiliaria online con Inmonest"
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