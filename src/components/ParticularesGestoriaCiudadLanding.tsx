import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/NavbarServer'
import WhatsAppButton from '@/components/WhatsAppButton'
import {
  buildGestoriaWhatsAppHref,
  gestoriaWhatsAppMessageForPath,
  GESTORIA_PHONE_DISPLAY,
} from '@/lib/gestoria-contact'
import LeadCaptureForm from '@/components/LeadCaptureForm'
import PageHeroImage from '@/components/PageHeroImage'
import ParticularesGestoriaServiciosCatalog from '@/components/ParticularesGestoriaServiciosCatalog'
import GestoriaAlquilerModulosCompletos, {
  GestoriaAlquilerTramiteOnlineSection,
} from '@/components/GestoriaAlquilerModulosCompletos'
import GestoriaCiudadServiciosYPanel from '@/components/GestoriaCiudadServiciosYPanel'
import { getCiudadImage } from '@/lib/gestoria-images'
import {
  getContratoAlquilerBarrioHref,
  getContratoArrasBarrioHref,
} from '@/lib/barcelona-barrio-portal-links'
import {
  getPortalLandingIntro,
  getPortalLandingLeadConfig,
  type PortalLandingVariant,
} from '@/lib/portal-landing-variant-copy'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { GESTORIA_NAV_SOLICITAR_LABEL_MOBILE, GESTORIA_SOLICITAR_HUB } from '@/lib/gestoria-nav'
import { LANDINGS_CIUDAD_PREMIUM_SLUGS } from '@/lib/landings-ciudad-premium'
import BarcelonaConversionStrip from '@/components/BarcelonaConversionStrip'
import AlquilerParticularesTopBanner from '@/components/marketing/AlquilerParticularesTopBanner'
import GestorContactBanner from '@/components/GestorContactBanner'
import GestoriaCompraAcompanamientoHistorias from '@/components/GestoriaCompraAcompanamientoHistorias'
import GestorDanielSection from '@/components/GestorDanielSection'
import { getGestorCopy } from '@/lib/gestoria-servicio-template'

const BASE_URL = 'https://inmonest.com'

export type ParticularesGestoriaCiudadProps = {
  ciudad: string
  nombre: string
  precioMedio: string
  barrios: string[]
  intro: string
  faqs: Array<{ q: string; a: string }>
  variant: PortalLandingVariant
  mercado?: {
    precio_venta: string
    precio_alquiler: string
    precio_m2: string
    tendencia_venta: string
    tendencia_alquiler: string
    descripcion: string
  }
}

const TRANSITION_FAQ = {
  q: '¿Inmonest sigue siendo un portal para buscar pisos?',
  a: 'No. Inmonest es gestoría inmobiliaria online: contratos de alquiler LAU, arras y revisión legal para particulares. Si ya has encontrado piso o eres propietario, te ayudamos a firmar con seguridad jurídica.',
}

const VARIANT_PATH: Partial<Record<PortalLandingVariant, string>> = {
  hub: '',
  'alquiler-particulares': 'alquiler-particulares',
  pisos: 'pisos',
  'alquiler-sin-agencia': 'alquiler-sin-agencia',
  'vender-piso': 'vender-piso',
  'comprar-piso-sin-agencia': 'comprar-piso-sin-agencia',
  'pisos-sin-comision': 'pisos-particulares-sin-comision',
}

function buildBreadcrumb(ciudad: string, nombre: string, variant: PortalLandingVariant) {
  const items = [
    { name: 'Inicio', item: BASE_URL },
    { name: 'Gestoría', item: `${BASE_URL}/gestoria` },
  ]
  if (variant === 'hub') {
    items.push({ name: nombre, item: `${BASE_URL}/${ciudad}` })
    return items
  }
  if (variant === 'pisos-sin-comision') {
    items.push({
      name: `Particulares ${nombre}`,
      item: `${BASE_URL}/${ciudad}/pisos-particulares-sin-comision`,
    })
    return items
  }
  const segment = VARIANT_PATH[variant]
  if (segment) {
    items.push({ name: nombre, item: `${BASE_URL}/${ciudad}/${segment}` })
  }
  return items
}

export default function ParticularesGestoriaCiudadLanding({
  ciudad,
  nombre,
  precioMedio,
  barrios,
  intro,
  faqs,
  variant,
  mercado,
}: ParticularesGestoriaCiudadProps) {
  const heroImage = getCiudadImage(ciudad)
  const contratoHref = `/${ciudad}/contrato-alquiler`
  const lead = getPortalLandingLeadConfig(variant)
  const introResolved = getPortalLandingIntro(variant, nombre, intro)
  const lauPrecio = precioLabel('contrato-alquiler', ciudad)
  const waSegment = VARIANT_PATH[variant] ?? 'alquiler-particulares'
  const waPath = variant === 'hub' ? `/${ciudad}` : `/${ciudad}/${waSegment}`
  const waHref = buildGestoriaWhatsAppHref(gestoriaWhatsAppMessageForPath(waPath))

  const isBarcelonaPortalAlquiler =
    ciudad === 'barcelona' &&
    (variant === 'alquiler-particulares' ||
      variant === 'alquiler-sin-agencia' ||
      variant === 'pisos' ||
      variant === 'pisos-sin-comision')

  const h1 = isBarcelonaPortalAlquiler
    ? `¿Buscabas pisos en Barcelona?`
    : variant === 'pisos'
      ? `Particulares en ${nombre}: contrato LAU y arras`
      : variant === 'hub'
        ? `Gestoría inmobiliaria en ${nombre} para particulares`
        : variant === 'alquiler-sin-agencia'
          ? `Alquiler sin agencia en ${nombre}`
          : variant === 'vender-piso'
            ? `Vender piso en ${nombre} sin comisión`
            : variant === 'comprar-piso-sin-agencia'
              ? `Comprar piso en ${nombre} sin agencia`
              : variant === 'pisos-sin-comision'
              ? `Pisos de particulares en ${nombre}`
              : `Alquiler entre particulares en ${nombre}`

  const h1Accent = isBarcelonaPortalAlquiler
    ? 'Hacemos el contrato LAU · desde 145 €'
    : variant === 'pisos' || variant === 'pisos-sin-comision'
      ? 'sin portal, con gestoría online'
      : variant === 'vender-piso'
        ? 'arras, venta integral y gestoría'
        : variant === 'comprar-piso-sin-agencia'
          ? 'due diligence, arras y compra integral'
          : variant === 'alquiler-sin-agencia'
          ? 'contrato LAU, temporada y habitación'
          : 'con contrato LAU blindado'

  const gestoriaBreadcrumbHref = ciudad === 'barcelona' ? '/gestoria/barcelona' : '/gestoria'

  const isCompraventaSinAgencia =
    variant === 'comprar-piso-sin-agencia' || variant === 'vender-piso'
  const danielWaCompraventa =
    variant === 'comprar-piso-sin-agencia'
      ? `Hola Daniel, quiero comprar piso en ${nombre} sin agencia y necesito información`
      : variant === 'vender-piso'
        ? `Hola Daniel, quiero vender piso en ${nombre} sin comisión de agencia y necesito información`
        : ''
  const gestorServicioKey =
    variant === 'comprar-piso-sin-agencia' ? 'ayuda-en-la-compra' : 'venta-completa-reserva-escritura'
  const gestorServicioNombre =
    variant === 'comprar-piso-sin-agencia'
      ? 'Comprar piso sin agencia'
      : variant === 'vender-piso'
        ? 'Vender piso sin agencia'
        : ''

  const faqMerged = [TRANSITION_FAQ, ...faqs.filter((f) => f.q !== TRANSITION_FAQ.q)]

  const breadcrumbJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: buildBreadcrumb(ciudad, nombre, variant).map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.item,
    })),
  })

  const faqJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqMerged.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  })

  const articleJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: h1,
    description: introResolved,
    author: { '@type': 'Organization', name: 'Inmonest', url: BASE_URL },
    publisher: { '@type': 'Organization', name: 'Inmonest', url: BASE_URL },
    dateModified: new Date().toISOString().split('T')[0],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id':
        variant === 'hub'
          ? `${BASE_URL}/${ciudad}`
          : variant === 'pisos-sin-comision'
            ? `${BASE_URL}/${ciudad}/pisos-particulares-sin-comision`
            : `${BASE_URL}/${ciudad}/${variant}`,
    },
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJson }} />

      <Navbar />

      {variant === 'alquiler-particulares' ? (
        <AlquilerParticularesTopBanner ciudad={ciudad} nombre={nombre} />
      ) : null}

      <section className="relative overflow-hidden bg-forest-900">
        <Image
          src={heroImage.src}
          alt={heroImage.alt || `Gestoría alquiler ${nombre}`}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest-900/80" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
          <nav className="flex items-center gap-1.5 text-xs text-white/40 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white/70 transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link href={gestoriaBreadcrumbHref} className="hover:text-white/70 transition-colors">
              Gestoría {ciudad === 'barcelona' ? 'Barcelona' : ''}
            </Link>
            <span>/</span>
            <span className="text-white/70">{nombre}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-gold-500/15 border border-gold-500/30 rounded-full px-3.5 py-1 mb-4">
            <span className="text-xs font-semibold text-gold-300 tracking-wide uppercase">
              {isBarcelonaPortalAlquiler ? 'No listamos anuncios · gestoría LAU' : 'Gestoría para particulares'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-3xl">
            {h1}
            <br />
            <span className="text-gold-300">{h1Accent}</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
            {introResolved}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={lead.solicitarHref}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gold-500 text-white font-semibold hover:bg-gold-600 transition-colors shadow-lg"
            >
              {variant === 'vender-piso'
                ? `Solicitar arras — ${precioLabel('arras-penitenciales')}`
                : variant === 'comprar-piso-sin-agencia'
                  ? `Ayuda en la compra — ${precioLabel('ayuda-en-la-compra')}`
                  : `Solicitar contrato alquiler — ${lauPrecio}`}
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#25d366] text-white font-semibold hover:bg-[#1ebe5d] transition-colors shadow-lg"
            >
              WhatsApp — gestor en 24 h
            </a>
            {variant === 'comprar-piso-sin-agencia' ? (
              <Link
                href="/gestoria/compra-completa-reserva-escritura"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Compra integral · {precioLabel('compra-completa-reserva-escritura')}
              </Link>
            ) : variant !== 'vender-piso' ? (
              <Link
                href={contratoHref}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Guía contrato alquiler · {nombre}
              </Link>
            ) : (
              <Link
                href={`/${ciudad}/contrato-arras`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Contrato arras · {nombre}
              </Link>
            )}
            {ciudad === 'barcelona' && (
              <Link
                href="/gestoria/barcelona"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gold-400/50 text-gold-200 font-semibold hover:bg-gold-500/10 transition-colors"
              >
                Hub gestoría Barcelona
              </Link>
            )}
            {isCompraventaSinAgencia && (
              <a
                href="#gestor-daniel"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Hablar con Daniel
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {[
              { label: 'Renta orientativa', value: precioMedio },
              { label: 'Entrega contrato', value: '48 h' },
              { label: 'Online', value: 'Toda España' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
                <p className="text-xs text-white/45 mb-0.5">{label}</p>
                <p className="text-sm font-bold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-amber-50 border-y border-amber-200/80">
        <div className="max-w-4xl mx-auto px-4 py-5 text-sm text-amber-950 leading-relaxed">
          <strong>Inmonest ya no publica ni busca anuncios.</strong>{' '}
          {variant === 'comprar-piso-sin-agencia'
            ? `Si compras en ${nombre} como particular, nuestro servicio es jurídico: due diligence, arras y compra integral — sin comisiones de agencia.`
            : variant === 'vender-piso'
              ? `Si vendes en ${nombre} como particular, te ayudamos con arras, documentación y venta integral — sin comisiones de intermediación.`
              : `Si alquilas en ${nombre} como particular, nuestro servicio es jurídico: contrato LAU, arras, revisión y panel de cliente — sin comisiones de intermediación inmobiliaria.`}
          {ciudad === 'barcelona' && (
            <>
              {' '}
              <Link
                href="/gestoria/barcelona"
                className="underline font-semibold text-amber-900 hover:text-amber-950"
              >
                Ver todos los servicios en Barcelona
              </Link>
              .
            </>
          )}
        </div>
      </section>

      {ciudad === 'barcelona' && <BarcelonaConversionStrip variant="portal" />}

      {isCompraventaSinAgencia && (
        <GestorContactBanner
          title={`Contacta con Daniel — compraventa en ${nombre}`}
          subtitle="Te explica reserva, arras, due diligence o venta integral. WhatsApp y teléfono directo. Lunes a viernes 9:00–19:00."
          whatsappMessage={danielWaCompraventa}
          imagePosition="left"
        />
      )}

      {variant === 'comprar-piso-sin-agencia' ? (
        <GestoriaCompraAcompanamientoHistorias ciudadNombre={nombre} />
      ) : null}

      {mercado &&
        (variant === 'pisos' || variant === 'vender-piso' || variant === 'comprar-piso-sin-agencia') && (
        <section className="max-w-4xl mx-auto px-4 py-10">
          <PageHeroImage
            src={heroImage.src}
            alt={`Mercado vivienda ${nombre}`}
            className="mb-8"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Precio m²', value: mercado.precio_m2 },
              { label: 'Venta media', value: mercado.precio_venta },
              { label: 'Alquiler medio', value: mercado.precio_alquiler },
              { label: 'Tendencia alquiler', value: mercado.tendencia_alquiler },
            ].map(({ label, value }) => (
              <div key={label} className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                <p className="text-xs text-amber-800 font-semibold uppercase tracking-wide mb-1">{label}</p>
                <p className="text-sm font-black text-gray-900">{value}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 leading-relaxed">{mercado.descripcion}</p>
        </section>
      )}

      <ParticularesGestoriaServiciosCatalog
        ciudad={ciudad}
        nombre={nombre}
        focus={variant === 'comprar-piso-sin-agencia' ? 'comprar' : 'default'}
      />

      {isCompraventaSinAgencia && (
        <GestorContactBanner
          title="¿No sabes qué servicio contratar primero?"
          subtitle="Daniel revisa tu caso: si solo necesitas arras, pack documental o acompañamiento hasta escritura. Llama o escribe por WhatsApp."
          whatsappMessage={danielWaCompraventa}
          imagePosition="right"
        />
      )}

      <GestoriaAlquilerTramiteOnlineSection
        ciudadNombre={nombre}
        panelAnchorId="panel-gestoria-portal-ciudad"
        variant="lau"
      />

      <GestoriaAlquilerModulosCompletos
        variant="lau"
        ciudadNombre={nombre}
        ciudadSlug={ciudad}
        solicitarHref={lead.solicitarHref}
        panelAnchorId="panel-gestoria-portal-ciudad"
        partes={{ tramiteOnline: false, panelDemo: false }}
      />

      <GestoriaCiudadServiciosYPanel
        ciudadNombre={nombre}
        ciudadSlug={ciudad}
        sectionIntro={
          variant === 'comprar-piso-sin-agencia'
            ? `En ${nombre} te acompañamos en compra entre particulares: ayuda en la compra, due diligence, arras y servicio integral hasta escritura — con precio cerrado y panel de seguimiento.`
            : variant === 'vender-piso'
              ? `En ${nombre} cubrimos venta entre particulares: arras, pack vendedor y servicio integral hasta escritura, con gestor asignado.`
              : `En ${nombre} cubrimos alquiler LAU, temporada, habitación y compraventa integral entre particulares: precio cerrado, bloques ilustrados y panel de seguimiento.`
        }
        midJourneyContact={
          isCompraventaSinAgencia
            ? {
                title: 'Antes de firmar arras, habla con Daniel',
                subtitle:
                  variant === 'comprar-piso-sin-agencia'
                    ? `Revisa contigo nota simple, reserva y qué servicio encaja: ayuda en la compra (${precioLabel('ayuda-en-la-compra')}), due diligence o compra integral. Llama al ${GESTORIA_PHONE_DISPLAY} o WhatsApp.`
                    : `Revisa contigo documentación de vendedor y packs: venta integral (687 €), pack vendedor (450 €) o solo arras. Llama al ${GESTORIA_PHONE_DISPLAY} o WhatsApp.`,
                whatsappMessage: danielWaCompraventa,
                imagePosition: 'left',
              }
            : undefined
        }
      />

      <section className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Barrios de referencia en {nombre}</h2>
          <p className="text-sm text-gray-500 mb-4 max-w-2xl">
            {variant === 'comprar-piso-sin-agencia' || variant === 'vender-piso'
              ? 'Contexto de mercado para tu compraventa (no anuncios). En Barcelona tenemos arras y packs por barrio.'
              : 'Contexto de mercado para tu contrato (no enlaces a anuncios). En Barcelona también tenemos guías LAU por barrio.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {barrios.map((barrio) => (
              <Link
                key={barrio}
                href={
                  variant === 'comprar-piso-sin-agencia' || variant === 'vender-piso'
                    ? getContratoArrasBarrioHref(ciudad, barrio)
                    : getContratoAlquilerBarrioHref(ciudad, barrio)
                }
                className="bg-white border border-gray-200 hover:border-gold-300 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gold-700 transition-colors"
              >
                {barrio}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <h2>
            {variant === 'comprar-piso-sin-agencia'
              ? 'Cómo comprar entre particulares con respaldo jurídico'
              : variant === 'vender-piso'
                ? 'Cómo vender entre particulares con respaldo jurídico'
                : 'Cómo pasar de “particular” a contrato firmado'}
          </h2>
          <ol className="space-y-3 not-prose">
            {(variant === 'comprar-piso-sin-agencia'
              ? [
                  'Encuentras piso y negocias precio sin comisión de agencia.',
                  'Contratas ayuda en la compra o pack due diligence antes de firmar arras.',
                  'Revisamos nota simple, cargas y documentación urbanística.',
                  'Acompañamiento hasta arras y, si lo necesitas, servicio de compra integral hasta escritura.',
                ]
              : variant === 'vender-piso'
                ? [
                    'Encuentras comprador por tu cuenta y acordáis precio y plazos.',
                    'Formalizas reserva y arras con contratos redactados por gestoría.',
                    'Preparamos documentación de vendedor (nota simple, ITE, etc.).',
                    'Coordinamos camino a escritura con venta integral si lo necesitas.',
                  ]
                : [
                    'Encuentras piso o inquilino por tu cuenta (Idealista, boca a boca, etc.).',
                    'Solicitas el contrato LAU en Inmonest con los datos del inmueble y las partes.',
                    'Un gestor redacta el PDF en 48 h; una ronda de cambios incluida.',
                    'Firmáis con la tranquilidad de un documento adaptado a LAU y Ley de Vivienda.',
                  ]
            ).map((step, i) => (
              <li key={step} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gold-500 text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {isCompraventaSinAgencia && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-4">
          <GestorDanielSection
            copy={getGestorCopy(gestorServicioKey, gestorServicioNombre)}
            whatsappMessage={danielWaCompraventa}
          />
        </div>
      )}

      <section className="bg-gray-50 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqMerged.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                  {q}
                  <svg
                    className="w-5 h-5 text-gray-400 shrink-0 group-open:rotate-180 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              {variant === 'vender-piso'
                ? `Arras y venta en ${nombre}`
                : variant === 'comprar-piso-sin-agencia'
                  ? `Comprar en ${nombre} con gestoría`
                  : `Contrato LAU en ${nombre}`}
            </h2>
            <p className="text-white/60 text-sm max-w-lg mx-auto">
              {variant === 'vender-piso'
                ? `${precioLabel('arras-penitenciales')} IVA incl. · Gestor experto · Trámite online`
                : variant === 'comprar-piso-sin-agencia'
                  ? `${precioLabel('ayuda-en-la-compra')} · Due diligence y compra integral disponibles`
                  : `${lauPrecio} IVA incluido · Gestor experto · Entrega en 48 h`}
            </p>
          </div>
          <LeadCaptureForm
            serviceKey={lead.serviceKey}
            price={lead.price}
            label={`${lead.labelSuffix} ${nombre} — gestoría Inmonest`}
          />
        </div>
      </section>

      {variant === 'hub' && (
        <section className="max-w-5xl mx-auto px-4 py-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-5">Guías en {nombre}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: `/${ciudad}/contrato-alquiler`, t: 'Contrato LAU', d: 'Servicio principal de alquiler' },
              { href: `/${ciudad}/contrato-arras`, t: 'Contrato de arras', d: 'Compraventa entre particulares' },
              { href: `/contratos-inmobiliarios/${ciudad}`, t: 'Contratos por ciudad', d: 'Hub de servicios' },
              ...((LANDINGS_CIUDAD_PREMIUM_SLUGS as readonly string[]).includes(ciudad)
                ? [{ href: `/${ciudad}/alquiler-temporada`, t: 'Alquiler temporada', d: 'Estancia temporal' }]
                : [{ href: '/gestoria/alquiler-temporada', t: 'Alquiler temporada', d: 'Estancia temporal' }]),
              { href: `/${ciudad}/contrato-arras`, t: 'Contrato arras', d: 'Compraventa' },
              { href: `/${ciudad}/vender-piso`, t: 'Vender piso', d: 'Gestoría vendedor' },
              { href: `/${ciudad}/comprar-piso-sin-agencia`, t: 'Comprar sin agencia', d: 'Ayuda compra y arras' },
              { href: `/${ciudad}/arras-confirmatorias`, t: 'Arras confirmatorias', d: 'Contrato vinculante' },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="border border-gray-200 rounded-xl p-5 hover:border-gold-500 transition-colors"
              >
                <h3 className="font-semibold text-gray-900">{s.t}</h3>
                <p className="text-sm text-gray-500 mt-1">{s.d}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <WhatsAppButton />
    </>
  )
}
