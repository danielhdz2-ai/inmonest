import type { Metadata } from 'next'
import Link from 'next/link'
import GestoriaGuiaPageLayout from '@/components/GestoriaGuiaPageLayout'
import GestorContactBanner from '@/components/GestorContactBanner'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/gestoria/ayuda-en-la-compra-particular'

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: `Ayuda en la compra a un particular — gestoría desde ${precioLabel('ayuda-en-la-compra')} | Inmonest`,
  description:
    'Compras piso a un particular sin agencia: revisión documental, arras y acompañamiento hasta escritura. Gestor asignado por WhatsApp y teléfono.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Ayuda en la compra entre particulares',
    description: 'Gestoría online para compradores: no buscamos piso, blindamos la operación.',
    url: `${BASE_URL}${PATH}`,
    type: 'article',
  },
})

export default function AyudaEnLaCompraParticularPage() {
  return (
    <GestoriaGuiaPageLayout
      badge="Comprador · vendedor particular"
      title="Ayuda en la compra cuando el vendedor también es particular"
      lead={`Negocias tú el precio con el propietario; Inmonest revisa papeles, redacta arras y te acompaña hasta notaría por ${precioLabel('ayuda-en-la-compra')} — sin comisión sobre el precio del inmueble.`}
      imageSrc="/gestoria10.jpg"
      imageAlt="Ayuda en la compra de vivienda a un particular"
      breadcrumbLabel="Ayuda compra particular"
      heroActions={[
        { href: '/gestoria/solicitar/ayuda-en-la-compra', label: `Contratar — ${precioLabel('ayuda-en-la-compra')}` },
        { href: '/gestoria/comprar-piso-sin-agencia', label: 'Hub comprar sin agencia', variant: 'secondary' },
      ]}
      servicio="ayuda-en-la-compra"
      servicioNombre="Ayuda en la compra a particular"
      whatsappMessage="Hola Daniel, compro piso a un particular y necesito ayuda en la compra"
      ctaTitle="Empieza antes de entregar señal"
      ctaDescription="Nota simple, comunidad, ITE y coherencia entre lo que te dicen y lo que consta en registro."
      ctaPrimaryHref="/gestoria/solicitar/ayuda-en-la-compra"
      ctaPrimaryLabel={`Solicitar — ${precioLabel('ayuda-en-la-compra')}`}
      ctaImageSrc="/gestoria10.jpg"
      ctaImageAlt="Servicio ayuda en la compra"
      relacionados={[
        {
          slug: 'comprar-piso-sin-agencia',
          href: '/gestoria/comprar-piso-sin-agencia',
          nombre: 'Comprar sin agencia',
          precio: 495,
        },
        {
          slug: 'pack-due-diligence-precompra',
          href: '/gestoria/pack-due-diligence-precompra',
          nombre: 'Due diligence',
          precio: 350,
        },
      ]}
      belowHero={
        <GestorContactBanner
          title="¿Compras a un particular? Habla con Daniel"
          subtitle="Te dice qué pedir al vendedor antes de arras y si te conviene ayuda en la compra o compra integral."
          whatsappMessage="Hola Daniel, compro a un particular y tengo dudas documentales"
          imagePosition="right"
        />
      }
    >
      <section className="prose prose-gray max-w-none">
        <h2>Por ciudad</h2>
        <p>
          <Link href="/barcelona/comprar-piso-sin-agencia">Barcelona</Link>,{' '}
          <Link href="/madrid/comprar-piso-sin-agencia">Madrid</Link>,{' '}
          <Link href="/valencia/comprar-piso-sin-agencia">Valencia</Link>,{' '}
          <Link href="/malaga/comprar-piso-sin-agencia">Málaga</Link>.
        </p>
        <p>
          Comparativa arras:{' '}
          <Link href="/gestoria/arras-penitenciales-vs-confirmatorias">
            penitenciales vs confirmatorias
          </Link>
          .
        </p>
      </section>
    </GestoriaGuiaPageLayout>
  )
}