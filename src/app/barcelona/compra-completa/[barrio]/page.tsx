import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BarcelonaCompletaBarrioLanding from '@/components/BarcelonaCompletaBarrioLanding'
import {
  BARCELONA_COMPRA_COMPLETA_SLUGS,
  getBarcelonaCompraCompletaBarrio,
  listBarcelonaCompraCompletaBarrios,
} from '@/lib/barcelona-compra-completa-barrios'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'
import { barcelonaBarrioStaticParams } from '@/lib/sitemap-crawl-budget'

const BASE_URL = 'https://inmonest.com'

export const dynamicParams = false

export function generateStaticParams() {
  return barcelonaBarrioStaticParams(BARCELONA_COMPRA_COMPLETA_SLUGS)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ barrio: string }>
}): Promise<Metadata> {
  const { barrio } = await params
  const cfg = getBarcelonaCompraCompletaBarrio(barrio)
  if (!cfg) return {}

  const path = `/barcelona/compra-completa/${barrio}`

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
          url: `${BASE_URL}${cfg.heroImage}`,
          width: 1200,
          height: 630,
          alt: `Compra completa hasta escritura en ${cfg.nombre}, Barcelona`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: cfg.meta.ogTitle,
      description: cfg.meta.ogDescription,
      images: [`${BASE_URL}${cfg.heroImage}`],
    },
  })
}

export default async function BarcelonaCompraCompletaBarrioPage({
  params,
}: {
  params: Promise<{ barrio: string }>
}) {
  const { barrio } = await params
  const config = getBarcelonaCompraCompletaBarrio(barrio)
  if (!config) notFound()

  const otrosBarrios = listBarcelonaCompraCompletaBarrios().map((b) => ({
    slug: b.slug,
    nombre: b.nombre,
    href: `/barcelona/compra-completa/${b.slug}`,
  }))

  return <BarcelonaCompletaBarrioLanding modo="compra" config={config} otrosBarrios={otrosBarrios} />
}
