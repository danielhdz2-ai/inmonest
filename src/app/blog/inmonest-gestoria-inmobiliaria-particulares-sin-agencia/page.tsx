import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeroImage from '@/components/PageHeroImage'
import { BlogGestorExpedientePanel } from '@/components/blog/BlogGestorExpedientePanel'
import { BlogServiciosGrid } from '@/components/blog/BlogServiciosGrid'
import GestorContactBanner from '@/components/GestorContactBanner'
import { GestoriaCtaBanner } from '@/components/ui/GestoriaImageBanner'
import { GESTORIA_CTA_BANNERS } from '@/lib/gestoria-images'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'
const PRECIO_LAU = precioLabel('contrato-alquiler')
const PRECIO_ARRAS = precioLabel('arras-penitenciales')
const PRECIO_REVISION_ARRAS = precioLabel('revision-correccion-arras')
const PRECIO_REVISION_ALQUILER = precioLabel('revision-alquiler')
const PRECIO_PACK_COMPRADOR = precioLabel('pack-arras-revision-documental')
const PRECIO_PACK_VENDEDOR = precioLabel('pack-arras-plus-vendedor')
const PRECIO_DD = precioLabel('pack-due-diligence-precompra')
const PRECIO_COMPRA_COMPLETA = precioLabel('compra-completa-reserva-escritura')
const PRECIO_VENTA_COMPLETA = precioLabel('venta-completa-reserva-escritura')

const SLUG = 'inmonest-gestoria-inmobiliaria-particulares-sin-agencia'

const SERVICIOS_COMPRADOR = [
  {
    slug: 'arras-penitenciales',
    descripcion: 'Arras redactadas o corregidas con condición de hipoteca y plazo a escritura. Para compradores que ya tienen precio con el vendedor.',
  },
  {
    slug: 'revision-correccion-arras',
    descripcion: 'Revisión independiente del borrador del vendedor antes de transferir la señal. Informe de riesgos y propuesta de cláusulas.',
  },
  {
    slug: 'pack-arras-revision-documental',
    descripcion: 'Pack Arras Plus comprador: arras + auditoría documental (nota simple, comunidad, ITE, cédula). Un solo precio cerrado.',
  },
  {
    slug: 'pack-due-diligence-precompra',
    descripcion: 'Due diligence precompra con informe ejecutivo. Ideal si el importe de señal es alto o el edificio es complejo.',
  },
  {
    slug: 'compra-completa-reserva-escritura',
    descripcion: 'Gestor asignado desde reserva hasta notaría: contratos, documentación y coordinación con el vendedor.',
  },
  {
    slug: 'acompanamiento-reserva-arras',
    descripcion: 'Acompañamiento desde la reserva verbal hasta arras firmadas con seguridad jurídica.',
  },
] as const

const SERVICIOS_VENDEDOR = [
  {
    slug: 'arras-penitenciales',
    descripcion: 'Arras penitenciales redactadas para vendedor: señal, plazos y penitenciales equilibradas frente al comprador.',
  },
  {
    slug: 'pack-arras-plus-vendedor',
    descripcion: 'Arras + revisión documental y checklist hacia notaría. Sin comisión sobre el precio de venta.',
  },
  {
    slug: 'venta-completa-reserva-escritura',
    descripcion: 'Venta completa hasta escritura con gestor, panel online y opción de cita en despacho Barcelona.',
  },
  {
    slug: 'asesoramiento-arras-venta',
    descripcion: 'Asesoramiento puntual en arras y documentación cuando ya tienes comprador particular.',
  },
] as const

const SERVICIOS_ALQUILER = [
  {
    slug: 'contrato-alquiler',
    descripcion: 'Contrato LAU 2026 para vivienda completa entre particulares (propietario–inquilino).',
  },
  {
    slug: 'alquiler-habitaciones',
    descripcion: 'Alquiler de habitación con contrato adaptado al Código Civil, no LAU copiado.',
  },
  {
    slug: 'revision-alquiler',
    descripcion: 'Revisión del borrador del casero o inquilino antes de firmar o prorrogar.',
  },
] as const

const CONTRATAR_DIRECTO = [
  { slug: 'arras-penitenciales', label: 'Arras penitenciales' },
  { slug: 'revision-correccion-arras', label: 'Revisión de arras' },
  { slug: 'pack-arras-revision-documental', label: 'Pack Arras Plus comprador' },
  { slug: 'pack-arras-plus-vendedor', label: 'Pack Arras Plus vendedor' },
  { slug: 'pack-due-diligence-precompra', label: 'Due diligence precompra' },
  { slug: 'compra-completa-reserva-escritura', label: 'Compra completa hasta escritura' },
  { slug: 'venta-completa-reserva-escritura', label: 'Venta completa hasta escritura' },
  { slug: 'contrato-alquiler', label: 'Contrato alquiler LAU' },
  { slug: 'alquiler-habitaciones', label: 'Contrato habitación' },
] as const

export const metadata: Metadata = {
  title: 'Qué es Inmonest: gestoría inmobiliaria para comprar y vender entre particulares',
  description:
    'Inmonest es gestoría inmobiliaria online para particulares: arras, compraventa sin agencia, due diligence y acompañamiento hasta notaría. Trámites para compradores y vendedores en España.',
  keywords:
    'inmonest que es, gestoria inmobiliaria particulares, comprar piso entre particulares, vender piso sin agencia, tramites compraventa particular, gestoria online espana',
  alternates: { canonical: `${BASE_URL}/blog/${SLUG}` },
  openGraph: {
    title: 'Inmonest: gestoría inmobiliaria para particulares sin comisión de agencia',
    description:
      'Guía completa: qué hace Inmonest, qué trámites cubrimos para compradores y vendedores que negocian directamente, y cómo funciona el servicio online con gestor asignado.',
    url: `${BASE_URL}/blog/${SLUG}`,
    type: 'article',
    siteName: 'Inmonest',
    locale: 'es_ES',
  },
}

export default function InmonestGestoriaParticularesBlogPage() {
  const schemaArticle = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Qué es Inmonest y qué trámites cubre la gestoría inmobiliaria para particulares',
    description:
      'Explicación de Inmonest como gestoría inmobiliaria online y listado de trámites para compradores y vendedores entre particulares sin agencia.',
    author: { '@type': 'Organization', name: 'Inmonest' },
    publisher: { '@type': 'Organization', name: 'Inmonest', url: BASE_URL },
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    url: `${BASE_URL}/blog/${SLUG}`,
    inLanguage: 'es-ES',
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaArticle }} />
      <main className="min-h-screen bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-gold-500">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gold-500">
            Blog
          </Link>
          <span>/</span>
          <span className="text-gold-500 font-semibold">Inmonest y gestoría para particulares</span>
        </nav>

        <header className="mb-12">
          <div className="inline-block bg-gold-100 text-gold-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Gestoría · Sin agencia
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Qué es Inmonest: gestoría inmobiliaria para comprar y vender entre particulares
          </h1>
          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            Si ya has encontrado piso o comprador y no quieres pagar el 3–5&nbsp;% de una inmobiliaria, necesitas
            alguien que se ocupe de la <strong>parte legal y documental</strong>. Eso es lo que hace{' '}
            <strong>Inmonest</strong>: gestoría inmobiliaria online con gestor humano asignado, panel de expediente y
            opción presencial en Barcelona — no buscamos anuncios ni cobramos comisión sobre el precio del inmueble.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <span>📅 Actualizado: 6 de diciembre de 2026</span>
            <span>⏱️ Lectura: 18 minutos</span>
          </div>
        </header>

        <PageHeroImage
          src="/gestor-experto-oficina.jpg"
          alt="Gestor inmobiliario Inmonest asesorando compraventa entre particulares"
          className="mb-12"
          aspect="banner"
          priority
          objectPosition="center top"
        />

        <div className="prose prose-lg max-w-none text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-4">Qué es Inmonest hoy</h2>
          <p>
            <strong>Inmonest</strong> nació como portal de pisos y evolucionó hacia{' '}
            <strong>gestoría inmobiliaria para particulares</strong>. Nuestro trabajo no es enseñarte anuncios ni
            intermediar en el precio: es que firmes <strong>contratos al día de la ley</strong>, que revises la
            documentación antes de entregar señal y que llegues a notaría sin sorpresas de comunidad, cargas registrales
            o cláusulas abusivas en las arras. Trabajamos en toda España de forma online; en Barcelona también puedes
            acudir al despacho de Les Corts (Carrer de Mejía Lequerica 44) con cita previa, mismo precio que el trámite
            digital.
          </p>
          <p>
            Cada cliente tiene un <strong>gestor inmobiliario asignado</strong> (nombre, teléfono y WhatsApp directo, sin
            call center). Subes documentos al panel <em>mi-cuenta/contratos</em>, sigues el estado del expediente y
            recibes PDFs de contratos listos para firmar. No somos notaría — la escritura pública la autoriza el notario
            — ni despacho de abogados de litigios, aunque redactamos y revisamos contratos con criterio jurídico
            inmobiliario habitual en compraventas entre particulares.
          </p>

          <PageHeroImage
            src="/gestoria-expertos-calle.jpg"
            alt="Gestoría inmobiliaria online con gestor asignado"
            className="my-10"
            aspect="wide"
          />

          <BlogGestorExpedientePanel
            whatsappMessage="Hola Daniel, leo el artículo de Inmonest y necesito gestoría para comprar o vender entre particulares"
            title="¿Compras o vendes sin agencia? Habla con tu gestor"
            body="Primera consulta sin compromiso. Tras contratar, abres expediente en el panel: subes nota simple, actas y borradores de arras; tu gestor entrega PDF o informe. Online en toda España o cita en Les Corts (Barcelona)."
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Gestoría inmobiliaria para particulares: en qué se diferencia de una agencia
          </h2>
          <p>
            Una <strong>agencia inmobiliaria</strong> suele cobrar un porcentaje del precio de venta o del año de
            alquiler a cambio de captar, enseñar pisos y cerrar operaciones. Una{' '}
            <strong>gestoría inmobiliaria</strong> cobra <strong>tarifas planas</strong> por servicio (contrato de
            arras, revisión documental, pack hasta escritura…) y no sustituye al vendedor ni al comprador en la
            negociación comercial: te equipa legalmente cuando tú ya has cerrado el trato con la otra parte.
          </p>
          <ul>
            <li>
              <strong>Particulares que compran</strong>: necesitan arras con condición de hipoteca, due diligence,
              revisión de nota simple y acompañamiento hasta escritura.
            </li>
            <li>
              <strong>Particulares que venden</strong>: necesitan arras redactadas a su favor, certificados de comunidad,
              cédula, energético y coordinación con el comprador sin regalar miles en comisión.
            </li>
            <li>
              <strong>Propietarios que alquilan</strong> (aunque este artículo se centra en compraventa): contrato LAU,
              habitaciones, temporada, según el caso — también lo hacemos desde {PRECIO_LAU} en muchas ciudades.
            </li>
          </ul>

          <PageHeroImage
            src="/promo.png"
            alt="Gestoría inmobiliaria Inmonest — particulares sin comisión de agencia"
            className="my-10 max-w-2xl mx-auto"
            aspect="standard"
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Trámites para compradores entre particulares (sin agencia)
          </h2>
          <p>
            Cuando compras a un particular, tú eres quien debe verificar que el piso es vendible, que no hay deudas
            ocultas y que las arras no te atan sin red. Estos son los trámites que más solicitamos en Inmonest para
            compradores:
          </p>

          <BlogServiciosGrid
            title="Módulos para compradores — contratar online con imagen y precio"
            intro="Cada tarjeta es un servicio real del catálogo Inmonest: pulsas «Contratar online», pagas la tarifa plana y tu gestor abre expediente en el panel."
            items={[...SERVICIOS_COMPRADOR]}
          />

          <div className="not-prose my-10">
            <GestoriaCtaBanner
              eyebrow="Comprador particular"
              title={`Compra con arras seguras — desde ${PRECIO_PACK_COMPRADOR}`}
              description="Pack Arras Plus comprador: arras redactadas + revisión documental antes de la señal. Sin comisión sobre el precio del piso."
              primaryHref="/gestoria/solicitar/pack-arras-revision-documental"
              primaryLabel="Contratar Pack Arras comprador"
              secondaryHref="/gestoria/compra-completa-reserva-escritura"
              secondaryLabel={`Compra completa ${PRECIO_COMPRA_COMPLETA}`}
              imageSrc={GESTORIA_CTA_BANNERS.dueDiligence.src}
              imageAlt={GESTORIA_CTA_BANNERS.dueDiligence.alt}
              imagePosition="right"
            />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">1. Reserva y arras penitenciales</h3>
          <p>
            Tras acordar precio, se firma <strong>contrato de arras</strong> o señal. Redactamos o corregimos las arras
            con cláusula suspensiva de hipoteca, plazo realista a escritura y penitenciales equilibradas. Desde{' '}
            <Link href="/gestoria/arras-penitenciales">{PRECIO_ARRAS}</Link>. Guía:{' '}
            <Link href="/gestoria/guia-arras-penitenciales">arras penitenciales</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">2. Revisión del borrador de arras del vendedor</h3>
          <p>
            Si el vendedor te pasa un contrato hecho por su abogado, lo revisamos cláusula a cláusula antes de que
            transfieras dinero. <Link href="/gestoria/revision-correccion-arras">{PRECIO_REVISION_ARRAS}</Link>. Más
            contexto en{' '}
            <Link href="/blog/revision-contrato-arras-antes-firmar">revisión de arras antes de firmar</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">3. Due diligence y Pack Arras Plus comprador</h3>
          <p>
            Auditoría de <strong>nota simple</strong>, cargas, actas de comunidad, derramas, ITE, cédula de
            habitabilidad, licencias de reforma y coherencia catastral. Informe ejecutivo para decidir si firmas, negocias
            o te retiras. <Link href="/gestoria/due-diligence-precompra">Due diligence</Link> desde {PRECIO_DD}; pack
            arras + documentación desde{' '}
            <Link href="/gestoria/pack-arras-revision-documental">{PRECIO_PACK_COMPRADOR}</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">4. Compra completa hasta escritura</h3>
          <p>
            Acompañamiento de reserva a notaría: mismos bloques anteriores integrados, gestor durante meses, checklist
            fiscal y coordinación con el vendedor.{' '}
            <Link href="/gestoria/compra-completa-reserva-escritura">{PRECIO_COMPRA_COMPLETA}</Link>. Artículo relacionado:{' '}
            <Link href="/blog/servicio-completo-compra-vivienda">servicio completo de compra</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">5. Otros trámites comprador</h3>
          <ul>
            <li>
              <Link href="/gestoria/acompanamiento-reserva-arras">Acompañamiento desde la reserva</Link> hasta arras.
            </li>
            <li>
              <Link href="/gestoria/pack-due-diligence-precompra">Pack due diligence precompra</Link> en ciudades
              concretas.
            </li>
            <li>
              Landings por ciudad: <Link href="/contratos-inmobiliarios">contratos inmobiliarios</Link>,{' '}
              <Link href="/gestoria/barcelona">gestoría Barcelona</Link>,{' '}
              <Link href="/gestoria/madrid">Madrid</Link>, <Link href="/gestoria/valencia">Valencia</Link>.
            </li>
          </ul>

          <PageHeroImage
            src="/dallas-penner-Ea9u3lvwcCg-unsplash.jpg"
            alt="Revisión documental antes de comprar piso entre particulares"
            className="my-10"
            aspect="wide"
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Trámites para vendedores entre particulares (sin agencia)
          </h2>
          <p>
            El vendedor particular suele tener comprador ya encontrado (Idealista, boca a boca, conocidos). Su riesgo
            es firmar arras del comprador sin asesoría, entregar documentación incompleta o retrasar notaría por
            certificados caducados. En Inmonest cubrimos:
          </p>

          <BlogServiciosGrid
            title="Módulos para vendedores — sin comisión inmobiliaria"
            intro="Vendes tú el piso; nosotros redactamos arras, revisamos documentación y te orientamos hasta la señal o hasta escritura si contratas venta completa."
            items={[...SERVICIOS_VENDEDOR]}
          />

          <div className="not-prose my-10">
            <GestoriaCtaBanner
              eyebrow="Vendedor particular"
              title={`Pack Arras Vendedor — ${PRECIO_PACK_VENDEDOR} IVA incl.`}
              description="Arras penitenciales redactadas + checklist documental para entregar al comprador. En Barcelona: landings por barrio con contenido local."
              primaryHref="/gestoria/solicitar/pack-arras-plus-vendedor"
              primaryLabel="Contratar pack vendedor"
              secondaryHref="/barcelona/pack-arras-vendedor/eixample"
              secondaryLabel="Pack vendedor Eixample"
              imageSrc={GESTORIA_CTA_BANNERS.ventaCompleta.src}
              imageAlt={GESTORIA_CTA_BANNERS.ventaCompleta.alt}
              imagePosition="left"
            />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">1. Arras penitenciales redactadas para vendedor</h3>
          <p>
            Contrato donde el importe de señal, plazos y penitenciales protegen al vendedor si el comprador no cumple o
            la hipoteca cae. Mismo servicio base:{' '}
            <Link href="/gestoria/arras-penitenciales">{PRECIO_ARRAS}</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">2. Pack Arras Plus Vendedor (450 €)</h3>
          <p>
            Arras + revisión de nota simple, comunidad y checklist hacia notaría. Sin comisión sobre tu precio de venta.
            Hub: <Link href="/gestoria/pack-arras-plus-vendedor">Pack Arras Vendedor</Link> ({PRECIO_PACK_VENDEDOR}).
            En Barcelona también por barrio, por ejemplo{' '}
            <Link href="/barcelona/pack-arras-vendedor/eixample">Pack vendedor Eixample</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">3. Venta completa hasta escritura</h3>
          <p>
            Gestor asignado desde arras o reserva hasta firma: documentación catalana o autonómica, certificados,
            coordinación con comprador y notaría.{' '}
            <Link href="/gestoria/venta-completa-reserva-escritura">{PRECIO_VENTA_COMPLETA}</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">4. Asesoramiento en venta y arras</h3>
          <p>
            <Link href="/gestoria/asesoramiento-arras-venta">Asesoramiento arras y venta</Link>,{' '}
            <Link href="/gestoria/pack-arras-plus-vendedor">pack plus vendedor</Link> y artículo{' '}
            <Link href="/blog/vender-piso-sin-comisiones">vender piso sin comisiones</Link>.
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">Documentación que el vendedor suele preparar</h3>
          <ul>
            <li>Nota simple actualizada y, si aplica, cancelación de hipoteca.</li>
            <li>Certificado de deudas de la comunidad y actas con derramas aprobadas.</li>
            <li>Cédula de habitabilidad y certificado energético (CEE).</li>
            <li>ITE del edificio cuando la normativa autonómica lo exige (p. ej. Cataluña).</li>
            <li>IBI, recibos de suministros y licencias de obra reformada.</li>
            <li>DNI/NIE de vendedor y datos fiscales para la provisión del comprador.</li>
          </ul>

          <PageHeroImage
            src="/gestor-experto-oficina.jpg"
            alt="Despacho gestoría Inmonest Les Corts Barcelona"
            className="my-10 max-w-lg mx-auto"
            aspect="standard"
            objectPosition="center top"
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Si también alquilas (propietario o inquilino)</h2>
          <p>
            Aunque este artículo prioriza compraventa, muchos clientes llegan a Inmonest por{' '}
            <strong>alquiler entre particulares</strong>. Los módulos habituales:
          </p>

          <BlogServiciosGrid
            title="Alquiler entre particulares — contratar con imagen"
            intro="LAU para piso completo, habitación bajo Código Civil o revisión de borradores. Mismo flujo: contratas, panel y gestor."
            items={[...SERVICIOS_ALQUILER]}
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Cómo es el proceso con Inmonest (online y presencial)</h2>
          <ol>
            <li>
              <strong>Primera llamada o WhatsApp</strong>: explicas si compras o vendes, ciudad del inmueble, precio y
              plazos. En menos de 24 h te asignamos gestor.
            </li>
            <li>
              <strong>Contratas el servicio</strong> en la web ({' '}
              <Link href="/gestoria/solicitar/contrato-alquiler">solicitar contrato</Link> / packs correspondientes).
              Precio cerrado, IVA incluido.
            </li>
            <li>
              <strong>Panel y documentación</strong>: subes PDFs, recibes checklist y borradores.
            </li>
            <li>
              <strong>Entrega de contratos e informes</strong>: arras en ~48 h laborables; informes documentales en días
              siguientes según servicio.
            </li>
            <li>
              <strong>Seguimiento hasta firma</strong> o, si contratas compra/venta completa, hasta escritura en notaría.
            </li>
          </ol>
          <p>
            El trámite es <strong>100 % online</strong>; si prefieres revisar papeles en persona en Barcelona, reservas
            cita en Les Corts sin suplemento sobre la tarifa del servicio.
          </p>

          <PageHeroImage
            src="/gestoria11.jpg"
            alt="Trámite online gestoría inmobiliaria — panel de cliente Inmonest"
            className="my-10"
            aspect="wide"
          />

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4" id="contratar-servicio">
            Comprar el servicio directamente (checkout online)
          </h2>
          <p>
            No hace falta llamar para contratar: elige servicio, paga online y en minutos tienes expediente. Precios con
            IVA incluido publicados en la web. Si dudas, usa WhatsApp del bloque de gestor arriba antes de pagar.
          </p>

          <div className="not-prose overflow-x-auto my-8">
            <table className="w-full border-collapse border border-gray-200 text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">Servicio</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">Precio desde</th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">Acción</th>
                </tr>
              </thead>
              <tbody>
                {CONTRATAR_DIRECTO.map((row) => (
                  <tr key={row.slug} className="odd:bg-white even:bg-gray-50">
                    <td className="border border-gray-200 px-4 py-3">
                      <Link href={`/gestoria/${row.slug}`} className="font-semibold text-gold-800 hover:underline">
                        {row.label}
                      </Link>
                    </td>
                    <td className="border border-gray-200 px-4 py-3 text-gray-700">{precioLabel(row.slug)}</td>
                    <td className="border border-gray-200 px-4 py-3">
                      <Link
                        href={`/gestoria/solicitar/${row.slug}`}
                        className="inline-flex rounded-lg bg-gold-500 px-4 py-2 text-xs font-bold text-gray-900 hover:bg-gold-600 transition-colors"
                      >
                        Contratar ahora →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="not-prose flex flex-wrap gap-3 my-6">
            <Link
              href="/gestoria/solicitar/contrato-alquiler"
              className="inline-flex rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-white hover:bg-forest-800 transition-colors"
            >
              Ir al asistente de contratación
            </Link>
            <Link
              href="/gestoria"
              className="inline-flex rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
            >
              Ver catálogo completo
            </Link>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Preguntas frecuentes</h2>
          <h3 className="text-xl font-semibold">¿Inmonest sigue siendo un portal para buscar pisos?</h3>
          <p>
            No. Inmonest es <strong>gestoría inmobiliaria</strong>. Si entras buscando anuncios, en muchas rutas te
            redirigimos a información de contratos y servicios. Nuestro valor es legal y documental, no de captación de
            inmuebles.
          </p>
          <h3 className="text-xl font-semibold">¿Puedo usar Inmonest si la otra parte tiene abogado?</h3>
          <p>
            Sí. Revisamos sus borradores o redactamos los nuestros; cada parte puede tener asesor. Nosotros defendemos tu
            posición (comprador o vendedor), no la de la contraparte.
          </p>
          <h3 className="text-xl font-semibold">¿Cuánto ahorro respecto a una agencia?</h3>
          <p>
            En una venta de 300.000 €, una agencia al 3 % serían 9.000 €. Un pack de arras o venta completa Inmonest son
            cientos de euros fijos. El ahorro es mayor cuanto mayor sea el precio del piso — por eso muchos particulares
            encuentran comprador ellos mismos y delegan solo la gestoría.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Empieza por aquí</h2>
          <p>
            Explora el catálogo en <Link href="/gestoria">Gestoría Inmonest</Link>, consulta{' '}
            <Link href="/servicios">todos los servicios</Link> o lee{' '}
            <Link href="/blog/que-es-gestoria-inmobiliaria">qué es una gestoría inmobiliaria</Link>. Si ya tienes claro
            el trámite, entra en <Link href="/gestoria/solicitar/contrato-alquiler">solicitar contrato</Link> (también
            arras y packs desde el formulario de servicio).
          </p>

          <div className="mt-12 p-6 bg-cream-50 border border-gold-200 rounded-2xl not-prose">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-700 mb-2">Resumen</p>
            <p className="text-gray-800 leading-relaxed">
              <strong>Inmonest</strong> = gestoría inmobiliaria online para particulares que compran o venden sin
              agencia. Trámites clave: arras, revisión de contratos, due diligence, packs 450 € y acompañamiento hasta
              escritura. Gestor humano, panel digital y despacho en Barcelona. Sin comisión sobre el precio del piso.
            </p>
            <Link
              href="/gestoria"
              className="inline-block mt-4 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-forest-900 hover:bg-gold-400 transition-colors"
            >
              Ver servicios de gestoría →
            </Link>
          </div>
        </div>
      </article>

      <GestorContactBanner
        title="Cuéntanos si compras o vendes entre particulares"
        subtitle="Te orientamos al servicio correcto (arras, pack 450 €, compra o venta completa). Sin comisión sobre el precio del inmueble."
        whatsappMessage="Hola Daniel, quiero contratar gestoría Inmonest para comprar o vender entre particulares"
        imagePosition="left"
      />

      <p className="max-w-4xl mx-auto px-4 pb-16 text-center">
        <Link href="/blog" className="text-sm text-gold-700 hover:underline font-semibold">
          ← Volver al blog
        </Link>
      </p>
      </main>
    </>
  )
}