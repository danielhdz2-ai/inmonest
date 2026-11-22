import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AlquilerTemporadaBarrioBarcelonaLanding from '@/components/AlquilerTemporadaBarrioBarcelonaLanding'
import {
  BARCELONA_TEMPORADA_BARRIO_SLUGS,
  getBarcelonaTemporadaBarrio,
} from '@/lib/barcelona-alquiler-temporada-barrios'
import { getCiudadImage } from '@/lib/gestoria-images'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'
import { barcelonaBarrioStaticParams } from '@/lib/sitemap-crawl-budget'

const BASE_URL = 'https://inmonest.com'

export const dynamicParams = false

export function generateStaticParams() {
  return barcelonaBarrioStaticParams(BARCELONA_TEMPORADA_BARRIO_SLUGS)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ barrio: string }>
}): Promise<Metadata> {
  const { barrio } = await params
  const cfg = getBarcelonaTemporadaBarrio(barrio)
  if (!cfg) return {}

  const path = `/barcelona/alquiler-temporada/${barrio}`

  return withGestoriaIndexRobots(path, {
    title: cfg.meta.title,
    description: cfg.meta.description,
    keywords: cfg.meta.keywords,
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: cfg.meta.ogTitle,
      description: cfg.meta.ogDescription,
      url: `${BASE_URL}${path}`,
      type: 'website',
      siteName: 'Inmonest',
      locale: 'es_ES',
      images: [
        {
          url: `${BASE_URL}${getCiudadImage('barcelona').src}`,
          width: 1200,
          height: 630,
          alt: `Contrato alquiler temporada ${cfg.nombre} Barcelona`,
        },
      ],
    },
  })
}

export const revalidate = 2592000

export default async function AlquilerTemporadaBarrioBarcelonaPage({
  params,
}: {
  params: Promise<{ barrio: string }>
}) {
  const { barrio } = await params
  const cfg = getBarcelonaTemporadaBarrio(barrio)
  if (!cfg) notFound()

  return <AlquilerTemporadaBarrioBarcelonaLanding config={cfg} />
}
