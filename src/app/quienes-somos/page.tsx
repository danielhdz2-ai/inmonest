import type { Metadata } from 'next'
import Navbar from '@/components/NavbarServer'
import WhatsAppButton from '@/components/WhatsAppButton'
import EquipoInmonestLanding from '@/components/EquipoInmonestLanding'
import { EQUIPO_IMAGENES } from '@/lib/equipo-inmonest'

const BASE_URL = 'https://inmonest.com'

export const metadata: Metadata = {
  title: 'Quiénes somos — Equipo Inmonest | Gestoría inmobiliaria para particulares',
  description:
    'Daniel Hernández y María José Herrera, fundadores de Inmonest. Gestoría y abogacía inmobiliaria para comprar y vender sin agencia, con precio transparente.',
  alternates: { canonical: `${BASE_URL}/quienes-somos` },
  openGraph: {
    title: 'Quiénes somos — Inmonest',
    description: 'Gestoría y abogacía inmobiliaria al servicio de particulares en toda España.',
    url: `${BASE_URL}/quienes-somos`,
    type: 'website',
    siteName: 'Inmonest',
    locale: 'es_ES',
    images: [
      {
        url: `${BASE_URL}${EQUIPO_IMAGENES.duo}`,
        width: 1200,
        height: 630,
        alt: 'Equipo Inmonest',
      },
    ],
  },
}

const teamSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Inmonest',
  url: BASE_URL,
  description: 'Gestoría inmobiliaria online para particulares en España.',
  founder: [
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#daniel-hernandez`,
      name: 'Daniel Hernández',
      jobTitle: 'Gestor administrativo y agente inmobiliario',
      image: `${BASE_URL}${EQUIPO_IMAGENES.daniel}`,
    },
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#maria-jose-herrera`,
      name: 'María José Herrera',
      jobTitle: 'Abogada especializada en derecho inmobiliario',
      image: `${BASE_URL}${EQUIPO_IMAGENES.mariaJose}`,
    },
  ],
}

export default function QuienesSomosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />
      <Navbar />
      <EquipoInmonestLanding />
      <WhatsAppButton />
    </>
  )
}