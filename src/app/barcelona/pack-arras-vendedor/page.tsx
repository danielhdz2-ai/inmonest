import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/NavbarServer'
import WhatsAppButton from '@/components/WhatsAppButton'
import BarcelonaPackArrasVendedorBarriosHub from '@/components/BarcelonaPackArrasVendedorBarriosHub'
import GestorContactBanner from '@/components/GestorContactBanner'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/barcelona/pack-arras-vendedor'

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: 'Pack Arras Plus Vendedor Barcelona por barrios — 450 € | Inmonest',
  description:
    'Vende en Barcelona sin agencia: arras a tu favor y revisión documental por barrio. Hub con enlaces a Poblenou, Eixample, Gràcia y más.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Pack arras vendedor Barcelona',
    url: `${BASE_URL}${PATH}`,
    type: 'website',
    siteName: 'Inmonest',
    locale: 'es_ES',
  },
})

export default function BarcelonaPackArrasVendedorHubPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-20">
        <section className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-gold-600 text-sm font-bold uppercase tracking-wide mb-2">Vendedores particulares</p>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            Pack Arras Plus Vendedor en Barcelona
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            Arras penitenciales redactadas a tu favor y ayuda documental (450 € IVA incl.). Elige tu barrio o
            contrata el{' '}
            <Link href="/gestoria/pack-arras-plus-vendedor/barcelona" className="text-gold-700 font-semibold underline">
              hub gestoría Barcelona
            </Link>
            .
          </p>
          <Link
            href="/gestoria/solicitar/pack-arras-plus-vendedor"
            className="inline-flex bg-gold-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-gold-600 transition-colors text-sm"
          >
            Contratar pack vendedor
          </Link>
        </section>
        <BarcelonaPackArrasVendedorBarriosHub />
        <GestorContactBanner
          title="¿Vendes sin agencia en Barcelona? Daniel te orienta"
          subtitle="Pack vendedor vs venta integral 687 €: te lo aclaramos por teléfono o WhatsApp."
          whatsappMessage="Hola Daniel, vendo en Barcelona sin agencia y necesito el pack vendedor"
          imagePosition="left"
        />
      </main>
      <WhatsAppButton />
    </>
  )
}