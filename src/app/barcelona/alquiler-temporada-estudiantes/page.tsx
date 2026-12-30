import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/NavbarServer'
import WhatsAppButton from '@/components/WhatsAppButton'
import GestoriaLandingSeo from '@/components/GestoriaLandingSeo'
import { gestoriaLandingBreadcrumbs } from '@/lib/gestoria-ciudad-schema'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { getAlquilerTemporadaPrecio } from '@/lib/alquiler-temporada-ciudad-data'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/barcelona/alquiler-temporada-estudiantes'
const precio = getAlquilerTemporadaPrecio()

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: `Alquiler temporada estudiantes Barcelona (Poblenou) — contrato desde ${precioLabel('alquiler-temporada')} | Inmonest`,
  description:
    'Contrato de alquiler de temporada para estudiantes y prácticas en Barcelona: foco Poblenou, campus UPF y zonas universitarias. Gestoría online, sin agencia.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Alquiler temporada estudiantes Barcelona · Poblenou',
    description: 'Estancias por curso o prácticas con contrato de temporada blindado.',
    url: `${BASE_URL}${PATH}`,
    locale: 'es_ES',
    type: 'article',
    siteName: 'Inmonest',
  },
})

const faqs = [
  {
    q: '¿Puedo alquilar por un curso académico en Poblenou?',
    a: 'Sí, si el contrato es de temporada (estancia inferior a doce meses con causa justificada). Redactamos cláusulas de duración, fianza y uso conforme a la normativa catalana.',
  },
  {
    q: '¿Inmonest publica habitaciones para estudiantes?',
    a: 'No. Somos gestoría: tú encuentras piso o habitación y formalizamos el contrato de temporada o de habitación.',
  },
  {
    q: '¿Qué zona cubre esta landing?',
    a: 'Poblenou (campus Mar, UPF Ciutadella cercana), con enlaces a contratos por barrio y habitación coliving.',
  },
]

export default function BarcelonaTemporadaEstudiantesPage() {
  return (
    <>
      <GestoriaLandingSeo
        pagePath={PATH}
        pageTitle="Alquiler temporada estudiantes en Barcelona (Poblenou)"
        description="Contrato de temporada para estudiantes y prácticas; foco Poblenou sin comisiones de agencia."
        servicioNombre="Alquiler de temporada"
        ciudadNombre="Barcelona"
        precioEuros={precio}
        faqs={faqs}
        breadcrumbs={gestoriaLandingBreadcrumbs(
          { name: 'Barcelona', path: '/gestoria/barcelona' },
          { name: 'Temporada estudiantes' },
        )}
      />
      <Navbar />
      <main>
        <section className="relative bg-slate-900 text-white">
          <div className="absolute inset-0 opacity-35">
            <Image src="/gestoria1.jpg" alt="" fill className="object-cover" priority sizes="100vw" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 py-24">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-wide mb-2">
              Estudiantes · prácticas · Erasmus
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Alquiler de temporada en Barcelona para estudiantes
            </h1>
            <p className="text-lg text-white/85 max-w-2xl leading-relaxed">
              Zona de referencia: <strong className="text-white">Poblenou</strong> y entorno universitario (UPF Mar,
              acceso Ciutadella). Formaliza contrato de temporada o habitación con gestoría online —{' '}
              {precioLabel('alquiler-temporada')} IVA incl.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/gestoria/solicitar/alquiler-temporada"
                className="bg-gold-500 hover:bg-gold-600 text-white font-bold px-6 py-3 rounded-xl text-sm"
              >
                Pedir contrato temporada — {precioLabel('alquiler-temporada')}
              </Link>
              <Link
                href="/barcelona/alquiler-temporada/poblenou"
                className="border border-white/40 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-xl text-sm"
              >
                Guía Poblenou (barrio)
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 py-12 prose prose-gray">
          <h2>Por qué Poblenou para temporada universitaria</h2>
          <p>
            Muchas estancias de máster, prácticas en empresas del distrito tecnológico y coliving se concentran en
            Poblenou y Sant Martí. Un contrato de temporada bien redactado evita que tu alquiler se interprete como
            vivienda habitual sin las garantías LAU adecuadas.
          </p>
          <ul>
            <li>
              <Link href="/barcelona/alquiler-temporada/poblenou">Alquiler temporada Poblenou</Link>
            </li>
            <li>
              <Link href="/barcelona/contrato-alquiler-habitacion/poblenou">Habitación Poblenou (LAU)</Link>
            </li>
            <li>
              <Link href="/barcelona/alquiler-temporada">Hub temporada Barcelona</Link>
            </li>
          </ul>
        </section>

        <section className="bg-gray-50 py-12">
          <div className="max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Preguntas frecuentes</h2>
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border rounded-xl p-4">
                <summary className="font-semibold cursor-pointer">{f.q}</summary>
                <p className="mt-3 text-sm text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <WhatsAppButton />
    </>
  )
}