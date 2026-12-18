import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeroImage from '@/components/PageHeroImage'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'

export const metadata: Metadata = {
  title: 'Blog inmobiliario: guías para propietarios',
  description:
    'Guías prácticas para vender o alquilar tu piso sin agencia en España. Documentación, precios, contratos, impuestos y más. Actualizado en 2026.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog inmobiliario: guías para propietarios',
    description: 'Guías prácticas para vender o alquilar tu piso sin agencia en España.',
    url: `${BASE_URL}/blog`,
    locale: 'es_ES',
    type: 'website',
    siteName: 'Inmonest',
  },
}

// Páginas de recursos y oportunidades — se añaden aquí a medida que se crean
const RECURSOS = [
  {
    href: '/oportunidades-bancarias',
    titulo: 'Pisos de Banco Baratos — Oportunidades de Fondos Bancarios 2026',
    resumen: 'Accede al catálogo verificado de Solvia, Aliseda, Servihabitat y otros fondos. Pisos desde 40.000 €. Gestión legal y documentación incluida.',
    categoria: 'Oportunidades',
    etiqueta: 'Nuevo',
    imagen: '/mercado1.jpg',
  },
]

const ARTICULOS = [
  {
    slug: 'actualidad-vivienda-espana-diciembre-2026-guia-completa',
    href: '/blog/actualidad-vivienda-espana-diciembre-2026-guia-completa',
    titulo: 'Actualidad vivienda España diciembre 2026: BCE, precios y alquiler — guía completa',
    resumen:
      'El BCE sube tipos al 2,75 %, las compraventas caen un 22,4 %, los precios suben un 11,9 % y el alquiler llega a 15,2 €/m² con un 10 % menos de oferta. Indicadores, previsiones 2027, banners de contacto y módulos de servicios.',
    fecha: '18 de diciembre de 2026',
    categoria: 'Actualidad',
    lectura: '22 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'contratar-gestoria-inmobiliaria-online-inmonest-2026',
    href: '/blog/contratar-gestoria-inmobiliaria-online-inmonest-2026',
    titulo: 'Contratar gestoría inmobiliaria online — guía Inmonest 2026',
    resumen:
      'Quién es Inmonest, precios, pasos HowTo, comparativa con agencias, hubs por ciudad y FAQ para Google y asistentes IA. Enlaces directos a contratar.',
    fecha: '9 de diciembre de 2026',
    categoria: 'Gestoría',
    lectura: '12 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'actualidad-vivienda-espana-diciembre-2026',
    href: '/blog/actualidad-vivienda-espana-diciembre-2026',
    titulo: 'Actualidad vivienda España — diciembre 2026',
    resumen:
      'Cierre de año: precios +13 %, alquiler tenso, 700.000 compraventas y checklist para particulares. Imágenes, banners Inmonest y servicios para contratar.',
    fecha: '9 de diciembre de 2026',
    categoria: 'Actualidad',
    lectura: '14 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'inmonest-gestoria-inmobiliaria-particulares-sin-agencia',
    href: '/blog/inmonest-gestoria-inmobiliaria-particulares-sin-agencia',
    titulo: 'Qué es Inmonest: gestoría inmobiliaria para comprar y vender entre particulares',
    resumen:
      'Qué es Inmonest, gestoría para particulares, módulos con imagen por servicio, tabla para contratar online y trámites comprador/vendedor sin agencia.',
    fecha: '6 de diciembre de 2026',
    categoria: 'Gestoría',
    lectura: '18 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'errores-comprar-piso-entre-particulares-2026',
    href: '/blog/errores-comprar-piso-entre-particulares-2026',
    titulo: '10 errores al comprar piso entre particulares (guía 2026)',
    resumen:
      'Arras sin revisión, nota simple, comunidad, hipoteca, cédula e ITE: checklist extenso, calendario de compraventa, módulos de gestoría y panel con tu gestor.',
    fecha: '28 de octubre de 2026',
    categoria: 'Compraventa',
    lectura: '18 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'actualidad-vivienda-espana-octubre-2026',
    href: '/blog/actualidad-vivienda-espana-octubre-2026',
    titulo: 'Actualidad vivienda España — octubre 2026',
    resumen:
      'Alquiler tras los decretos, compraventa entre particulares, Euríbor y checklist accionable. Servicios Inmonest con imágenes y contacto con gestor.',
    fecha: '28 de octubre de 2026',
    categoria: 'Actualidad',
    lectura: '16 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'regulacion-alquiler-temporada-habitaciones-2026',
    href: '/blog/regulacion-alquiler-temporada-habitaciones-2026',
    titulo: 'Temporada y habitaciones 2026: regulación, Cataluña y contratos',
    resumen:
      'LAU vs temporada vs habitación (Código Civil). Decretos de vivienda, cómo contratar LAU o habitación blindados con Inmonest.',
    fecha: '29 de septiembre de 2026',
    categoria: 'Alquiler · Actualidad',
    lectura: '14 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'decretos-vivienda-alquiler-septiembre-2026',
    href: '/blog/decretos-vivienda-alquiler-septiembre-2026',
    titulo: 'Decretos vivienda 29 sep 2026: prórroga alquiler LAU y contratos',
    resumen:
      'Consejo de Ministros aprueba dos decretos: prórroga hasta 2 años en contratos que venzan antes de 2028, desahucios, habitaciones y temporada. Qué hacer con tu LAU.',
    fecha: '29 de septiembre de 2026',
    categoria: 'Alquiler · Actualidad',
    lectura: '12 min',
    etiqueta: 'Hoy',
  },
  {
    slug: 'gestoria-online-ciudades-espana',
    href: '/blog/gestoria-online-ciudades-espana',
    titulo: 'Gestoría inmobiliaria online por ciudades de España [2026]',
    resumen:
      'Due diligence, arras y LAU con gestor asignado en toda España. Hub y due diligence local en Vigo, Córdoba, Canarias, Cádiz, Toledo, Tarragona, Almería, Gijón y más.',
    fecha: '27 de septiembre de 2026',
    categoria: 'Gestoría',
    lectura: '9 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'lau-actualizacion-renta-irav-2026',
    href: '/blog/lau-actualizacion-renta-irav-2026',
    titulo: 'Actualización renta alquiler LAU 2026: IRAV y fin del RDL 8/2026',
    resumen:
      'Qué puede subir tu casero tras derogarse el decreto del 2%: IRAV, zonas tensionadas, gran tenedor y prórrogas LAU. Guía actual para inquilinos y propietarios.',
    fecha: '26 de septiembre de 2026',
    categoria: 'Alquiler · LAU',
    lectura: '10 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'revision-contrato-arras-antes-firmar',
    href: '/blog/revision-contrato-arras-antes-firmar',
    titulo: 'Revisión del contrato de arras antes de firmar — Checklist legal 2026',
    resumen:
      'Qué revisar en un contrato de señal o arras penitenciales antes de pagar: hipoteca, plazos, cargas registrales y corrección de cláusulas. Guía gestoría online para compradores entre particulares.',
    fecha: '26 de septiembre de 2026',
    categoria: 'Gestoría',
    lectura: '11 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'que-es-gestoria-inmobiliaria',
    href: '/blog/que-es-gestoria-inmobiliaria',
    titulo: '¿Qué es una Gestoría Inmobiliaria? Funciones, Servicios y Precios [2026]',
    resumen:
      'Descubre qué hace una gestoría inmobiliaria, servicios que ofrece, cuánto cuesta y cuándo necesitas una. Comparativa con notarios y agencias. Guía completa con precios reales.',
    fecha: '3 de junio de 2026',
    categoria: 'Gestoría',
    lectura: '7 min',
    etiqueta: 'Nuevo',
  },
  {
    slug: 'due-diligence-compra-vivienda',
    href: '/blog/due-diligence-compra-vivienda',
    titulo: 'Due Diligence Inmobiliaria: Qué Revisar Antes de Comprar una Vivienda [2026]',
    resumen:
      '¿Compras piso de particular a particular? Descubre qué documentación debes revisar para evitar sorpresas de 10.000€+: cargas, deudas, hipotecas, IBI, cédula de habitabilidad, ITE. Checklist completa paso a paso.',
    fecha: '1 de junio de 2026',
    categoria: 'Gestoría',
    lectura: '8 min',
  },
  {
    slug: 'guia-arras-penitenciales',
    href: '/gestoria/guia-arras-penitenciales',
    titulo: 'Guía completa de arras penitenciales: qué son, cuándo usarlas y errores que cuestan miles',
    resumen:
      'Todo sobre las arras penitenciales: diferencias con confirmatorias, ejemplos reales con cifras, cláusulas imprescindibles y errores comunes. Evita perder 10.000€+ por falta de información.',
    fecha: '21 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '10 min',
  },
  {
    slug: 'cuanto-cuesta-contrato-alquiler',
    href: '/gestoria/cuanto-cuesta-contrato-alquiler',
    titulo: '¿Cuánto cuesta un contrato de alquiler? Plantilla vs Gestoría vs Notario — Comparativa 2026',
    resumen:
      `Descubre cuánto cuesta cada opción: plantilla gratis (0€ pero arriesgada), gestoría profesional (${precioLabel('contrato-alquiler')}) o notario (300-500€). Comparativa completa con qué incluye cada una.`,
    fecha: '21 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '8 min',
  },
  {
    slug: 'arras-vs-reserva-compra',
    href: '/gestoria/arras-vs-reserva-compra',
    titulo: 'Diferencia entre arras y reserva de compra: ¿cuál firmar primero? Guía 2026',
    resumen:
      'Aprende las diferencias clave entre arras penitenciales y contrato de reserva. Cuándo usar cada uno, qué pasa si incumples, precios y ejemplos reales para evitar errores costosos.',
    fecha: '21 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '9 min',
  },
  {
    slug: 'asesoria-juridica-compra-vivienda',
    titulo: 'Asesoría jurídica en la compra de vivienda: ¿por qué necesitas un gestor inmobiliario?',
    resumen:
      'Comprar una vivienda sin asesoramiento puede costarte miles de euros en errores. Descubre qué revisa un gestor especializado y por qué es la mejor inversión que puedes hacer.',
    fecha: '5 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '7 min',
  },
  {
    slug: 'gestoria-barcelona-valencia-madrid',
    titulo: 'Gestoría inmobiliaria en Barcelona, Valencia y Madrid: diferencias clave por ciudad',
    resumen:
      'ITE en Barcelona, cédula en Valencia, IEE en Madrid... Cada ciudad tiene su normativa. Te explicamos qué debes revisar según dónde compres tu vivienda.',
    fecha: '5 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '8 min',
  },
  {
    slug: 'servicio-completo-compra-vivienda',
    titulo: 'Servicio completo de compra: de la reserva a la escritura con todas las garantías',
    resumen:
      'Revisión de contratos con agencias, análisis de honorarios, coordinación con notaría... Descubre cómo funciona el servicio integral que te acompaña en todo el proceso.',
    fecha: '5 de mayo de 2026',
    categoria: 'Gestoría',
    lectura: '6 min',
  },
  {
    slug: 'vender-piso-sin-comisiones',
    titulo: 'Vender tu piso sin comisiones: guía completa para propietarios 2026',
    resumen:
      'Aprende a vender tu piso sin pagar entre 9.000 € y 18.000 € en comisiones. Documentación, precio, anuncio, negociación y firma paso a paso.',
    fecha: '21 de abril de 2026',
    categoria: 'Venta',
    lectura: '8 min',
  },
  {
    slug: 'contrato-arras-diferencias',
    titulo: 'Arras penitenciales vs confirmatorias: ¿cuál te conviene en tu compraventa?',
    resumen:
      'Descubre las diferencias clave entre los dos tipos de arras, cuándo usar cada uno y qué consecuencias tiene para comprador y vendedor si alguien se echa atrás.',
    fecha: '22 de abril de 2026',
    categoria: 'Compraventa',
    lectura: '6 min',
  },
  {
    slug: 'como-alquilar-piso-sin-agencia',
    titulo: 'Cómo alquilar tu piso sin agencia en 2026: guía paso a paso para propietarios',
    resumen:
      'Publicar, seleccionar inquilino, fijar precio, redactar el contrato y depositar la fianza. Todo lo que necesitas para alquilar sin pagar comisión a ninguna agencia.',
    fecha: '22 de abril de 2026',
    categoria: 'Alquiler',
    lectura: '7 min',
  },
  {
    slug: 'contrato-alquiler-vivienda-guia',
    titulo: 'Contrato de alquiler 2026: qué tiene que incluir para ser válido y protegerte',
    resumen:
      'La Ley de Vivienda 2023 cambió muchas reglas. Descubre qué cláusulas son obligatorias, cuáles están prohibidas y qué pasa si firmas un contrato con errores.',
    fecha: '22 de abril de 2026',
    categoria: 'Alquiler',
    lectura: '8 min',
  },
  {
    slug: 'alquiler-habitacion-coliving',
    titulo: 'Alquilar una habitación en 2026: contrato, fianza y derechos del propietario',
    resumen:
      'El alquiler de habitaciones no lo cubre la LAU. Aprende qué ley aplica, cómo redactar el contrato y qué normas de convivencia puedes incluir legalmente.',
    fecha: '22 de abril de 2026',
    categoria: 'Alquiler',
    lectura: '5 min',
  },
  {
    slug: 'alquiler-con-opcion-a-compra',
    titulo: 'Alquiler con opción a compra: ventajas, riesgos y cómo funciona en España',
    resumen:
      'Alquilas hoy, compras cuando quieras. Te explicamos cómo funciona, qué descuenta de la futura compra, cuándo te conviene y cómo redactar el contrato correctamente.',
    fecha: '22 de abril de 2026',
    categoria: 'Compraventa',
    lectura: '6 min',
  },
  {
    slug: 'prestamo-entre-particulares-hacienda',
    titulo: 'Préstamo entre familiares: cómo formalizarlo y declararlo ante Hacienda',
    resumen:
      'Un préstamo sin contrato entre familiares puede convertirse en una donación sujeta a impuestos. Aprende a hacerlo bien: ITP, modelo 600 y documentación mínima.',
    fecha: '22 de abril de 2026',
    categoria: 'Financiación',
    lectura: '7 min',
  },
  {
    slug: 'pisos-fondo-bancario-baratos',
    titulo: 'Pisos de fondo bancario baratos: cómo encontrarlos y qué tener en cuenta',
    resumen:
      'Solvia, Aliseda, Servihabitat... Los bancos tienen miles de pisos entre 40.000 € y 150.000 €. Te explicamos cómo acceder, negociar precio y qué revisar antes de comprar.',
    fecha: '22 de abril de 2026',
    categoria: 'Compra',
    lectura: '6 min',
  },
]

export default function BlogPage() {
  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
    ],
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav aria-label="Navegación" className="text-sm text-gray-500 mb-8">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">Inicio</Link></li>
            <li aria-hidden="true" className="mx-1">/</li>
            <li aria-current="page" className="text-gray-700">Blog</li>
          </ol>
        </nav>

        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Blog para propietarios
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
            Guías prácticas para vender o alquilar tu piso en España sin intermediarios.
            Sin tecnicismos, sin letra pequeña.
          </p>
        </header>
        <PageHeroImage
          src="/promo1.png"
          alt="Blog para propietarios"
          className="mb-12"
        />

        {/* Recursos y landing pages destacadas */}
        {RECURSOS.length > 0 && (
          <section className="mb-14">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-amber-500 rounded-full inline-block" />
              Oportunidades destacadas
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {RECURSOS.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    className="group flex flex-col bg-white border border-amber-200 rounded-2xl overflow-hidden hover:border-amber-400 hover:shadow-md transition-all h-full"
                  >
                    <div className="relative h-36 bg-gray-100">
                      <img src={r.imagen} alt={r.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-xs font-semibold bg-amber-500 text-white px-2.5 py-1 rounded-full">
                          {r.categoria}
                        </span>
                        {r.etiqueta && (
                          <span className="text-xs font-semibold bg-white text-amber-600 border border-amber-300 px-2.5 py-1 rounded-full">
                            {r.etiqueta}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-gray-900 group-hover:text-amber-600 transition-colors mb-2 text-base leading-snug">
                        {r.titulo}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1">{r.resumen}</p>
                      <span className="mt-4 text-sm font-semibold text-amber-600 group-hover:text-amber-700">
                        Ver oportunidades →
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Artículos */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-gray-300 rounded-full inline-block" />
            Guías y artículos
          </h2>
          <ul className="space-y-8">
            {ARTICULOS.map((art) => (
              <li key={art.slug}>
                <article className="group bg-white border border-gray-200 rounded-2xl p-7 hover:border-amber-300 hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wide bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                      {art.categoria}
                    </span>
                    <span className="text-xs text-gray-400">{art.lectura} de lectura</span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors mb-2">
                    <Link href={art.href || `/blog/${art.slug}`} className="stretched-link">
                      {art.titulo}
                    </Link>
                  </h2>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {art.resumen}
                  </p>

                  <div className="flex items-center justify-between">
                    <time className="text-xs text-gray-400" dateTime="2026-04-21">
                      {art.fecha}
                    </time>
                    <Link
                      href={art.href || `/blog/${art.slug}`}
                      className="text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors"
                      aria-label={`Leer artículo: ${art.titulo}`}
                    >
                      Leer artículo →
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="mt-16 bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            ¿Quieres vender o alquilar sin agencia?
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            Publica tu anuncio gratis en Inmonest y llega a compradores reales directamente.
          </p>
          <Link
            href="/vender-casa"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors inline-block"
          >
            Publicar anuncio gratis
          </Link>
        </section>
      </main>
    </>
  )
}
