import type { Metadata } from 'next'
import Link from 'next/link'
import GestoriaGuiaPageLayout from '@/components/GestoriaGuiaPageLayout'
import { getContratoAlquilerPrecio } from '@/lib/gestoria-catalogo'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/gestoria/contrato-arrendamiento-vivienda'
const precio = getContratoAlquilerPrecio()

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: `Contrato de arrendamiento de vivienda (LAU) desde ${precio}€ | Inmonest`,
  description:
    'Contrato de arrendamiento de vivienda habitual adaptado a la LAU y Ley de Vivienda 2023. Redacción online en 48 h para propietarios e inquilinos particulares.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Contrato de arrendamiento de vivienda',
    description: 'Mismo servicio que contrato de alquiler LAU: gestoría online Inmonest.',
    url: `${BASE_URL}${PATH}`,
    type: 'article',
  },
})

export default function ContratoArrendamientoViviendaPage() {
  return (
    <GestoriaGuiaPageLayout
      badge="LAU · vivienda habitual"
      title="Contrato de arrendamiento de vivienda: redacción LAU en 48 horas"
      lead="Si buscabas «contrato de arrendamiento de vivienda», es el mismo servicio que nuestro contrato de alquiler LAU: cláusulas actualizadas, fianza, IPC/IRAV y panel de cliente."
      imageSrc="/gestoria1.jpg"
      imageAlt="Contrato de arrendamiento de vivienda habitual"
      breadcrumbLabel="Arrendamiento vivienda"
      heroActions={[
        { href: '/gestoria/solicitar/contrato-alquiler', label: `Contratar — ${precio}€` },
        { href: '/gestoria/contrato-alquiler', label: 'Ver landing principal', variant: 'secondary' },
      ]}
      servicio="contrato-alquiler"
      servicioNombre="Contrato de arrendamiento"
      whatsappMessage="Hola Daniel, necesito un contrato de arrendamiento de vivienda LAU"
      ctaTitle="Evita modelos genéricos de internet"
      ctaDescription="Un gestor revisa datos del inmueble, partes y cláusulas sensibles antes de entregarte el PDF."
      ctaPrimaryHref="/gestoria/solicitar/contrato-alquiler"
      ctaPrimaryLabel={`Solicitar contrato — ${precio}€`}
      ctaImageSrc="/gestoria1.jpg"
      ctaImageAlt="Contrato LAU personalizado"
      relacionados={[]}
    >
      <section className="prose prose-gray max-w-none mb-10">
        <p>
          También disponible por ciudad:{' '}
          <Link href="/barcelona/contrato-alquiler">Barcelona</Link>,{' '}
          <Link href="/madrid/contrato-alquiler">Madrid</Link>,{' '}
          <Link href="/valencia/contrato-alquiler">Valencia</Link>.
        </p>
        <p>
          Para estancias inferiores a doce meses revisa{' '}
          <Link href="/gestoria/alquiler-temporada">alquiler de temporada</Link> o, en Barcelona,{' '}
          <Link href="/barcelona/alquiler-temporada-estudiantes">temporada para estudiantes (Poblenou)</Link>.
        </p>
      </section>
    </GestoriaGuiaPageLayout>
  )
}