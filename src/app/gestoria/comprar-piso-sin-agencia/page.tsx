import type { Metadata } from 'next'
import Link from 'next/link'
import GestoriaGuiaPageLayout from '@/components/GestoriaGuiaPageLayout'
import GestorContactBanner from '@/components/GestorContactBanner'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/gestoria/comprar-piso-sin-agencia'

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: `Comprar piso sin agencia — ayuda legal desde ${precioLabel('ayuda-en-la-compra')} | Inmonest`,
  description:
    'Compra vivienda entre particulares sin comisiones de agencia. Due diligence, arras confirmatorias o penitenciales y compra integral hasta escritura. Gestoría online.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Comprar piso sin agencia inmobiliaria',
    description: 'Gestoría para compradores particulares: revisión documental, arras y servicio integral.',
    url: `${BASE_URL}${PATH}`,
    type: 'article',
  },
})

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Inmonest me busca pisos en venta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Somos gestoría: tú encuentras el piso y nosotros revisamos documentación, redactamos contratos y te acompañamos hasta escritura si contratas el servicio integral.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta comprar sin agencia con Inmonest?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `La ayuda en la compra parte de ${precioLabel('ayuda-en-la-compra')}. Arras desde 145 € y compra integral desde ${precioLabel('compra-completa-reserva-escritura')}. Sin porcentaje sobre el precio del inmueble.`,
      },
    },
  ],
}

export default function ComprarPisoSinAgenciaGestoriaPage() {
  return (
    <GestoriaGuiaPageLayout
      jsonLd={faqSchema}
      badge="Compradores particulares"
      title="Comprar piso sin agencia: gestoría desde la reserva hasta la escritura"
      lead="Encuentras tú el piso; nosotros blindamos la parte jurídica con precio cerrado. Sin portal de anuncios ni comisiones del 3–5 % de una inmobiliaria."
      imageSrc="/gestoria1.jpg"
      imageAlt="Ayuda en la compra de vivienda entre particulares"
      breadcrumbLabel="Comprar sin agencia"
      heroActions={[
        { href: '/gestoria/solicitar/ayuda-en-la-compra', label: `Ayuda en la compra — ${precioLabel('ayuda-en-la-compra')}` },
        {
          href: '/gestoria/solicitar/compra-completa-reserva-escritura',
          label: `Compra integral — ${precioLabel('compra-completa-reserva-escritura')}`,
          variant: 'secondary',
        },
      ]}
      servicio="ayuda-en-la-compra"
      servicioNombre="Compra entre particulares"
      whatsappMessage="Hola Daniel, quiero comprar piso sin agencia y necesito ayuda legal"
      ctaTitle="Empieza con revisión documental antes de firmar arras"
      ctaDescription="Nota simple, cargas, licencias y condiciones del vendedor revisadas por gestoría especializada."
      ctaPrimaryHref="/gestoria/solicitar/ayuda-en-la-compra"
      ctaPrimaryLabel={`Solicitar ayuda — ${precioLabel('ayuda-en-la-compra')}`}
      ctaImageSrc="/promo1.png"
      ctaImageAlt="Servicio de ayuda en la compra"
      belowHero={
        <GestorContactBanner
          title="Contacta con Daniel — compra entre particulares"
          subtitle="Te orienta sobre reserva, due diligence, arras y compra integral. Teléfono 745 022 862 y WhatsApp directo."
          whatsappMessage="Hola Daniel, quiero comprar piso sin agencia y necesito información"
          imagePosition="left"
        />
      }
      relacionados={[
        {
          slug: 'arras-penitenciales',
          href: '/gestoria/arras-penitenciales',
          nombre: 'Arras penitenciales',
          precio: 145,
          descripcion: 'Señal con penalización por desistimiento.',
        },
        {
          slug: 'arras-confirmatorias',
          href: '/gestoria/arras-confirmatorias',
          nombre: 'Arras confirmatorias',
          precio: 145,
          descripcion: 'Máximo compromiso antes de escritura.',
        },
        {
          slug: 'pack-due-diligence-precompra',
          href: '/gestoria/pack-due-diligence-precompra',
          nombre: 'Due diligence',
          precio: 295,
          descripcion: 'Auditoría documental previa a arras.',
        },
      ]}
    >
      <section className="mb-12 prose prose-gray max-w-none">
        <h2>Servicios recomendados según tu fase</h2>
        <ol>
          <li>
            <strong>Has visto un piso</strong> →{' '}
            <Link href="/gestoria/solicitar/reserva-compra">reserva de compra</Link> o due diligence.
          </li>
          <li>
            <strong>Documentación OK</strong> →{' '}
            <Link href="/gestoria/arras-penitenciales-vs-confirmatorias">arras penitenciales o confirmatorias</Link>.
          </li>
          <li>
            <strong>Hasta escritura</strong> →{' '}
            <Link href="/gestoria/compra-completa-reserva-escritura">compra integral</Link> con gestor asignado.
          </li>
        </ol>
        <h3>Por ciudad</h3>
        <p>
          <Link href="/gestoria/ayuda-en-la-compra-particular">Ayuda en la compra a un particular</Link> (mismo
          servicio, enfoque long-tail).
        </p>
        <p>
          Landings locales (mismo servicio, contexto de mercado):{' '}
          <Link href="/barcelona/comprar-piso-sin-agencia">Barcelona</Link>,{' '}
          <Link href="/madrid/comprar-piso-sin-agencia">Madrid</Link>,{' '}
          <Link href="/valencia/comprar-piso-sin-agencia">Valencia</Link>,{' '}
          <Link href="/malaga/comprar-piso-sin-agencia">Málaga</Link>.
        </p>
      </section>
    </GestoriaGuiaPageLayout>
  )
}