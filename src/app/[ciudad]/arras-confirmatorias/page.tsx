import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ContratoArrasCiudadPremium from '@/components/ContratoArrasCiudadPremium'
import { CONTRATO_ARRAS_PREMIUM, getContratoArrasPremiumConfig } from '@/lib/contrato-arras-premium-config'
import { getCiudadImage } from '@/lib/gestoria-images'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'
import { precioLabel } from '@/lib/gestoria-precios-ui'

const BASE_URL = 'https://inmonest.com'

const CIUDADES_ARRAS_CONFIRMATORIAS = Object.keys(CONTRATO_ARRAS_PREMIUM).filter((slug) => slug !== 'bilbao')

export function generateStaticParams() {
  return CIUDADES_ARRAS_CONFIRMATORIAS.map((ciudad) => ({ ciudad }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ciudad: string }>
}): Promise<Metadata> {
  const { ciudad } = await params
  const cfg = getContratoArrasPremiumConfig(ciudad)
  if (!cfg) return {}
  const path = `/${ciudad}/arras-confirmatorias`
  return withGestoriaIndexRobots(path, {
    title: `Arras confirmatorias en ${cfg.nombre} — contrato vinculante ${precioLabel('arras-confirmatorias')} | Inmonest`,
    description: `Contrato de arras confirmatorias en ${cfg.nombre}: obliga al cumplimiento de la compraventa. Redacción gestoría online en 48 h. Particulares sin agencia.`,
    keywords: [
      `arras confirmatorias ${cfg.nombre}`,
      `contrato arras confirmatorias ${cfg.nombre}`,
      'compraventa entre particulares',
    ],
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: `Arras confirmatorias ${cfg.nombre}`,
      description: cfg.meta.ogDescription,
      url: `${BASE_URL}${path}`,
      type: 'website',
      siteName: 'Inmonest',
      locale: 'es_ES',
      images: [
        {
          url: `${BASE_URL}${getCiudadImage(ciudad).src}`,
          width: 1200,
          height: 630,
          alt: `Arras confirmatorias en ${cfg.nombre}`,
        },
      ],
    },
  })
}

export const revalidate = 2592000

export default async function ArrasConfirmatoriasCiudadPage({
  params,
}: {
  params: Promise<{ ciudad: string }>
}) {
  const { ciudad } = await params
  const cfg = getContratoArrasPremiumConfig(ciudad)
  if (!cfg) notFound()

  return <ContratoArrasCiudadPremium config={cfg} arrasVariant="confirmatorias" />
}