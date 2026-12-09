import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeroImage from '@/components/PageHeroImage'
import GestorContactBanner from '@/components/GestorContactBanner'
import { BlogGestorExpedientePanel } from '@/components/blog/BlogGestorExpedientePanel'
import { BlogServiciosGrid } from '@/components/blog/BlogServiciosGrid'
import { GestoriaCtaBanner } from '@/components/ui/GestoriaImageBanner'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'
const SLUG = 'actualidad-vivienda-espana-diciembre-2026'
const FECHA = '2026-12-09'
const DESCRIPTION =
  'Actualidad vivienda diciembre 2026: precios en máximos, alquiler en zonas tensionadas, compraventas récord y qué hacer si vendes o compras entre particulares. Gestoría Inmonest.'

export const metadata: Metadata = {
  title: 'Actualidad vivienda España — diciembre 2026',
  description: DESCRIPTION,
  keywords:
    'actualidad vivienda 2026, mercado inmobiliario España diciembre, precios vivienda subida, alquiler zona tensionada, compraventa particulares, gestoría inmobiliaria online',
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: 'Actualidad del mercado inmobiliario en España (diciembre 2026)',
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
    q: '¿Subirán más los precios de la vivienda en 2027?',
    a: 'Los últimos informes sectoriales (Tinsa, portales y estadística oficial) anticipan crecimiento moderado pero positivo mientras la oferta no cubra la demanda. No es previsión personalizada: cada operación depende de barrio, estado del inmueble y financiación.',
  },
  {
    q: '¿Las zonas tensionadas obligan a bajar el alquiler?',
    a: 'Depende de declaración municipal, ámbito territorial y contrato firmado. La LAU y la Ley de Vivienda marcan límites a nuevos contratos en ámbitos declarados; conviene revisar el borrador antes de prorrogar o firmar.',
  },
  {
    q: '¿Tiene sentido comprar entre particulares con precios altos?',
    a: 'Sí para muchos hogares con hipoteca aprobada, pero el margen de error en arras y documentación es menor: un fallo en comunidad o cédula duele más cuando el metro cuadrado está en techo histórico.',
  },
  {
    q: '¿Qué servicios de Inmonest encajan con este contexto?',
    a: 'Alquiler: LAU, habitación y temporada. Compraventa: revisión de arras, due diligence, pack comprador y pack vendedor o venta completa hasta escritura.',
  },
  {
    q: '¿Puedo hablar con un gestor antes de contratar?',
    a: 'Sí. Llamada o WhatsApp (L–V 9:00–19:00). Te orientamos sin compromiso según seas comprador, vendedor o casero.',
  },
] as const

export default function ActualidadViviendaEspanaDiciembre2026Page() {
  const articleSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Actualidad del mercado inmobiliario en España — diciembre 2026',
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
              Actualidad · 9 dic 2026
            </span>
            <span className="text-xs text-gray-400">14 min lectura</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Cierre 2026 del mercado inmobiliario: precios en techo, alquiler tenso y compraventas entre particulares sin pausa
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Las últimas publicaciones de Tinsa, analistas de portales y prensa económica describen un año de{' '}
            <strong>subidas de dos dígitos en venta</strong>, rentas que rozaron máximos en casi todas las capitales y
            más de <strong>700.000 compraventas</strong> en carrera, con desaceleración al final del ejercicio. Repasamos
            qué implica para ti si vendes, compras o alquilas — y cómo blindar contratos con{' '}
            <strong>gestoría inmobiliaria online</strong>, no con titulares virales.
          </p>
        </header>

        <PageHeroImage
          src="/mercado1.jpg"
          alt="Mercado de la vivienda en España — actualidad diciembre 2026"
          className="mb-10"
          aspect="banner"
          priority
        />

        <article className="prose prose-gray max-w-none">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-5 mb-8 rounded-r not-prose">
            <h2 className="text-base font-bold text-gray-900 mt-0 mb-3">Fuentes sectoriales (síntesis)</h2>
            <p className="text-sm text-gray-700 mb-2">
              Datos referenciados: informe IMIE Tinsa (IV trimestre), análisis de idealista/news sobre cierre de ejercicio,
              cobertura EFE y estadística de compraventas (INE / notarios). Cifras redondeadas; consulta la fuente original
              para series completas.
            </p>
            <p className="text-sm text-gray-700 mb-0">
              Este artículo no es asesoramiento fiscal ni inversión. Antes de firmar arras, LAU o prórrogas por &quot;la
              ley nueva&quot;, valida tu caso con un gestor.
            </p>
          </div>

          <h2>Venta: el precio medio ya habla de &quot;post-burbuja&quot; en ritmo, no en magnitud</h2>
          <p>
            Tinsa sitúa el valor medio de vivienda nueva y usada en torno a <strong>2.090 €/m²</strong> en el cierre del
            último trimestre publicado, con un <strong>+13,1 % interanual</strong> y un <strong>+3,5 % trimestral</strong>{' '}
            — el crecimiento nominal más intenso en casi dos décadas. Madrid capital supera el <strong>+20 %</strong> en
            variación anual en muchas series; Alicante, Málaga, Murcia o Castellón encabezan subidas trimestrales fuertes
            en costa y empleo.
          </p>
          <p>
            ¿Traducción práctica? Si vendes <em>sin agencia</em>, el comprador llega más educado y más asustado: pedirá
            descuentos por cualquier anomalía documental. Si compras, pagar de más por metro cuadrado amplifica el coste de
            una deuda de comunidad oculta o una ITE desfavorable.
          </p>

          <PageHeroImage
            src="/contratodearras.jpg"
            alt="Contrato de arras en mercado de precios altos"
            className="my-8"
            aspect="wide"
            objectPosition="center"
          />

          <h2>Alquiler: techo de renta y lista de zonas tensionadas</h2>
          <p>
            Los boletines de idealista describen un alquiler con <strong>+5,2 %</strong> acumulado en once meses y casi
            todas las capitales marcando récords en algún momento del año. La cartografía de <strong>zonas tensionadas</strong>{' '}
            supera ya los 300 municipios, con extensiones al País Vasco, Navarra o Galicia además del eje catalán.
          </p>
          <p>
            En consulta vemos el mismo patrón: propietarios que quieren &quot;actualizar&quot; contratos citando prensa, e
            inquilinos que firman anexos sin comparar con la LAU vigente. Diciembre es buen momento para revisar si tu
            contrato es realmente LAU, habitación (Código Civil) o temporada con causa acreditada (
            <Link href="/blog/regulacion-alquiler-temporada-habitaciones-2026">guía 2026</Link>).
          </p>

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

          <h2>Compraventas: volumen histórico, fin de año más frío</h2>
          <p>
            Entre notarios e INE se habla de <strong>más de 600.000 operaciones</strong> en diez meses y perspectiva de
            superar <strong>700.000</strong> en el año — cifras que recuerdan 2007 en ritmo, aunque con financiación más
            supervisada. La segunda mitad del año muestra <strong>desaceleración</strong>: precios altos + menos stock en
            venta + parte de la demanda que sale del alquiler hacia la compra.
          </p>
          <p>
            Para particulares, el mensaje no es &quot;esperar a que baje&quot;, sino &quot;no firmar arras ligeras&quot;: con
            tipos de referencia más estables, quien compra sigue activo; quien vende no debería regalar miles en comisión de
            agencia si ya tiene comprador (
            <Link href="/gestoria/pack-arras-plus-vendedor/barcelona">pack vendedor Barcelona</Link>,{' '}
            <Link href="/barcelona/pack-arras-vendedor/eixample">por barrios</Link>).
          </p>

          <BlogGestorExpedientePanel
            whatsappMessage="Hola Daniel, sigo la actualidad de vivienda diciembre 2026 y necesito revisar arras o contrato de alquiler"
            title="¿Tienes señal o borrador encima de la mesa?"
            body="Envía el PDF por WhatsApp o contrata revisión online. Te decimos si el precio del mercado amplifica un riesgo documental concreto en tu operación."
          />

          <h2>Oferta nueva: el cuello de botella que explica todo lo demás</h2>
          <p>
            Los analistas insisten: construcción en torno a <strong>100.000 viviendas/año</strong> frente a un mercado de
            compraventa mucho mayor y un alquiler que pierde stock. Buena parte de las ventas son pisos que salían del
            mercado del alquiler; cuando ese recurso se agota, la competencia en compra puede enfriarse sin que los precios
            caigan en bloque — solo moderen el ritmo de subida (escenarios del <strong>+5 % al +10 %</strong> para el
            ejercicio entrante en informes como el de Tinsa).
          </p>
          <p>
            Políticamente, la vivienda seguirá en el centro del debate (acceso juvenil, migración, hogares pequeños). Para
            tu operación concreta importan más el <strong>barrio</strong>, la <strong>comunidad</strong> y el{' '}
            <strong>contrato</strong> que el titular del telediario.
          </p>

          <PageHeroImage
            src="/gestor-experto-oficina.jpg"
            alt="Gestor inmobiliario Inmonest — compraventa y alquiler"
            className="my-8 max-w-lg mx-auto"
            aspect="standard"
            objectPosition="center top"
          />

          <h2>Checklist diciembre 2026: cinco movimientos útiles</h2>
          <ol>
            <li>
              <strong>Vendedor con comprador:</strong> no firmes arras del comprador sin revisión; equilibra penitenciales (
              <Link href="/gestoria/arras-penitenciales">arras penitenciales</Link>).
            </li>
            <li>
              <strong>Comprador:</strong> nota simple y comunidad <em>antes</em> de la señal (
              <Link href="/gestoria/pack-due-diligence-precompra">due diligence</Link>).
            </li>
            <li>
              <strong>Casero:</strong> auditoría de LAU / habitación / temporada (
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
                  'LAU 2026 con IRAV, fianza INCASÒL si toca, inventario y cláusulas al día en zonas tensionadas.',
              },
              {
                slug: 'revision-correccion-arras',
                descripcion:
                  'Comprador con precios en techo: revisión independiente del borrador del vendedor antes de transferir señal.',
              },
              {
                slug: 'pack-arras-plus-vendedor',
                descripcion:
                  'Vendedor sin agencia: arras redactadas + revisión documental (450 €). Ideal si cierras antes de fin de año.',
              },
              {
                slug: 'venta-completa-reserva-escritura',
                descripcion:
                  'Pack hasta escritura (687 €): de reserva a notaría con gestor y documentación catalana o estatal.',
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

          <h2>Lecturas relacionadas</h2>
          <ul>
            <li>
              <Link href="/blog/actualidad-vivienda-espana-octubre-2026">Actualidad octubre 2026</Link>
            </li>
            <li>
              <Link href="/blog/errores-comprar-piso-entre-particulares-2026">10 errores al comprar entre particulares</Link>
            </li>
            <li>
              <Link href="/blog/inmonest-gestoria-inmobiliaria-particulares-sin-agencia">Qué es Inmonest</Link>
            </li>
            <li>
              <Link href="/calculadora-gastos-compra">Calculadora gastos compra</Link>
            </li>
          </ul>

          <h2>Preguntas frecuentes</h2>
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}

          <div className="not-prose mt-12 p-6 bg-gray-900 text-white rounded-2xl">
            <h2 className="text-xl font-bold mb-2 text-white">¿Quieres que un gestor lea tu caso?</h2>
            <p className="text-white/80 text-sm mb-4">
              LAU desde {precioLabel('contrato-alquiler')} · Pack vendedor {precioLabel('pack-arras-plus-vendedor')} ·
              Panel de cliente tras contratar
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
            </div>
          </div>
        </article>

        <GestorContactBanner
          title="Actualidad que importa: tu contrato"
          subtitle="Te ayudamos a interpretar el mercado y a cerrar operaciones seguras. Sin comisión sobre precio de venta ni renta."
          whatsappMessage="Hola Daniel, leo la actualidad vivienda diciembre 2026 y quiero revisar mi operación"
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