import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AlquilerHabitacionBarrioBarcelonaLanding from '@/components/AlquilerHabitacionBarrioBarcelonaLanding'
import {
  BARCELONA_HABITACION_BARRIO_SLUGS,
  barcelonaHabitacionBarrioMetaDescription,
  barcelonaHabitacionBarrioMetaTitle,
  barcelonaHabitacionBarrioOgTitle,
  getBarcelonaHabitacionBarrio,
} from '@/lib/barcelona-alquiler-habitacion-barrios'
import { getCiudadImage } from '@/lib/gestoria-images'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'
import { barcelonaBarrioStaticParams } from '@/lib/sitemap-crawl-budget'

const BASE_URL = 'https://inmonest.com'

export const dynamicParams = false

export function generateStaticParams() {
  return barcelonaBarrioStaticParams(BARCELONA_HABITACION_BARRIO_SLUGS)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ barrio: string }>
}): Promise<Metadata> {
  const { barrio } = await params
  const cfg = getBarcelonaHabitacionBarrio(barrio)
  if (!cfg) return {}

  const path = `/barcelona/contrato-alquiler-habitacion/${barrio}`

  const metaDescription = barcelonaHabitacionBarrioMetaDescription(cfg.nombre)

  return withGestoriaIndexRobots(path, {
    title: barcelonaHabitacionBarrioMetaTitle(cfg.nombre),
    description: metaDescription,
    keywords: cfg.meta.keywords,
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: barcelonaHabitacionBarrioOgTitle(cfg.nombre, barrio),
      description: metaDescription,
      url: `${BASE_URL}${path}`,
      type: 'website',
      siteName: 'Inmonest',
      locale: 'es_ES',
      images: [
        {
          url: `${BASE_URL}${getCiudadImage('barcelona').src}`,
          width: 1200,
          height: 630,
          alt: `Contrato alquiler habitación ${cfg.nombre} Barcelona`,
        },
      ],
    },
  })
}

export const revalidate = 2592000

export default async function ContratoAlquilerHabitacionBarrioBarcelonaPage({
  params,
}: {
  params: Promise<{ barrio: string }>
}) {
  const { barrio } = await params
  const cfg = getBarcelonaHabitacionBarrio(barrio)
  if (!cfg) notFound()

  return <AlquilerHabitacionBarrioBarcelonaLanding config={cfg} />
}
