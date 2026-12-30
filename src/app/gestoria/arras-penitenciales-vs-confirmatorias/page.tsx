import type { Metadata } from 'next'
import Link from 'next/link'
import GestoriaGuiaPageLayout from '@/components/GestoriaGuiaPageLayout'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'
const PATH = '/gestoria/arras-penitenciales-vs-confirmatorias'

export const metadata: Metadata = withGestoriaIndexRobots(PATH, {
  title: 'Arras penitenciales vs confirmatorias — cuándo usar cada una | Inmonest',
  description:
    'Diferencias entre arras penitenciales y confirmatorias en compraventa: desistimiento, penalizaciones y cumplimiento forzoso. Contratos desde 145 €.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Arras penitenciales vs confirmatorias',
    description: 'Comparativa legal práctica para compradores y vendedores particulares.',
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
      name: '¿Puedo desistir con arras penitenciales?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Las arras penitenciales permiten desistir perdiendo la señal (comprador) o devolviendo el doble (vendedor), según quién incumpla.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué aportan las arras confirmatorias?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Obligan al cumplimiento del contrato de compraventa. Si una parte se niega a escriturar, la otra puede exigir el cumplimiento o indemnización además de las arras.',
      },
    },
  ],
}

export default function ArrasPenitencialesVsConfirmatoriasPage() {
  return (
    <GestoriaGuiaPageLayout
      jsonLd={faqSchema}
      badge="Guía compraventa"
      title="Arras penitenciales vs confirmatorias: ¿cuál encaja con tu operación?"
      lead="Ambas cuestan lo mismo en Inmonest (145 € IVA incl.), pero el nivel de compromiso legal no es el mismo. Elige según cuánta certeza necesitas antes de la escritura."
      imageSrc="/contrato1.jpg"
      imageAlt="Comparativa arras penitenciales y confirmatorias"
      breadcrumbLabel="Penitenciales vs confirmatorias"
      heroActions={[
        { href: '/gestoria/solicitar/arras-penitenciales', label: 'Penitenciales — 145€' },
        { href: '/gestoria/solicitar/arras-confirmatorias', label: 'Confirmatorias — 145€', variant: 'secondary' },
      ]}
      servicio="arras-penitenciales"
      servicioNombre="Contrato de arras"
      whatsappMessage="Hola Daniel, no sé si necesito arras penitenciales o confirmatorias"
      ctaTitle="Redacción en 48 h con cláusulas a medida"
      ctaDescription="Gestoría online: nota simple, condiciones suspensivas y guía de firma."
      ctaPrimaryHref="/gestoria/solicitar/arras-confirmatorias"
      ctaPrimaryLabel="Solicitar arras — 145€"
      ctaImageSrc="/contrato1.jpg"
      ctaImageAlt="Contrato de arras personalizado"
      relacionados={[
        {
          slug: 'arras-vs-reserva-compra',
          href: '/gestoria/arras-vs-reserva-compra',
          nombre: 'Arras vs reserva',
          precio: 145,
        },
        {
          slug: 'revision-correccion-arras',
          href: '/gestoria/revision-correccion-arras',
          nombre: 'Revisión de arras',
          precio: 95,
        },
      ]}
    >
      <section className="mb-12 overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-md rounded-lg text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left">Criterio</th>
              <th className="px-4 py-3 text-left">Penitenciales</th>
              <th className="px-4 py-3 text-left">Confirmatorias</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            <tr>
              <td className="px-4 py-3 font-medium">Efecto principal</td>
              <td className="px-4 py-3">Penalización económica si desistes</td>
              <td className="px-4 py-3">Obligación de cumplir la compraventa</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Uso habitual</td>
              <td className="px-4 py-3">Operaciones estándar entre particulares</td>
              <td className="px-4 py-3">Máxima seguridad; poco margen de marcha atrás</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Ciudad (ejemplo)</td>
              <td className="px-4 py-3">
                <Link href="/barcelona/contrato-arras">Arras Barcelona</Link>
              </td>
              <td className="px-4 py-3">
                <Link href="/barcelona/arras-confirmatorias">Confirmatorias Barcelona</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </GestoriaGuiaPageLayout>
  )
}