import Link from 'next/link'
import { buildGestoriaWhatsAppHref, gestoriaServicioWhatsAppMessage } from '@/lib/gestoria-contact'

/** Enlaces de venta cruzada — insertar en páginas con tráfico GSC hacia servicios con pocas impresiones. */
const SERVICIOS = [
  {
    slug: 'contrato-alquiler',
    label: 'Alquiler LAU',
    precio: '145 €',
    href: '/gestoria/solicitar/contrato-alquiler',
  },
  {
    slug: 'arras-penitenciales',
    label: 'Arras penitenciales',
    precio: '145 €',
    href: '/gestoria/solicitar/arras-penitenciales',
  },
  {
    slug: 'arras-confirmatorias',
    label: 'Arras confirmatorias',
    precio: '145 €',
    href: '/gestoria/solicitar/arras-confirmatorias',
  },
  {
    slug: 'alquiler-temporada',
    label: 'Alquiler temporada',
    precio: '165 €',
    href: '/gestoria/solicitar/alquiler-temporada',
  },
  {
    slug: 'pack-arras-revision-documental',
    label: 'Pack Arras Plus comprador',
    precio: '450 €',
    href: '/gestoria/solicitar/pack-arras-revision-documental',
  },
  {
    slug: 'pack-arras-plus-vendedor',
    label: 'Pack Arras Plus vendedor',
    precio: '450 €',
    href: '/gestoria/solicitar/pack-arras-plus-vendedor',
  },
  {
    slug: 'ayuda-en-la-compra',
    label: 'Ayuda en la compra',
    precio: '495 €',
    href: '/gestoria/solicitar/ayuda-en-la-compra',
  },
  {
    slug: 'venta-completa-reserva-escritura',
    label: 'Venta integral hasta escritura',
    precio: '687 €',
    href: '/gestoria/solicitar/venta-completa-reserva-escritura',
  },
  {
    slug: 'compra-completa-reserva-escritura',
    label: 'Compra integral hasta escritura',
    precio: '687 €',
    href: '/gestoria/solicitar/compra-completa-reserva-escritura',
  },
] as const

type Props = {
  /** Slugs a excluir (p. ej. el servicio de la página actual) */
  exclude?: string[]
  className?: string
}

export default function GestoriaCrossSellServiciosClave({ exclude = [], className = '' }: Props) {
  const items = SERVICIOS.filter((s) => !exclude.includes(s.slug))
  return (
    <section className={`border-y border-gold-200 bg-cream-50 px-4 py-10 ${className}`}>
      <div className="mx-auto max-w-5xl">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Contratos y packs Inmonest</h2>
        <p className="text-sm text-gray-600 mb-5">Precio cerrado · gestor en 24 h · contrata online o WhatsApp</p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => {
            const wa = buildGestoriaWhatsAppHref(gestoriaServicioWhatsAppMessage(s.slug, s.label))
            return (
              <li key={s.slug} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
                <span className="text-sm font-semibold text-gray-900">{s.label}</span>
                <span className="text-xs text-gold-700 mt-0.5">{s.precio} IVA incl.</span>
                <div className="mt-2 flex flex-col gap-1.5 flex-1 justify-end">
                  <Link href={s.href} className="text-center text-xs font-bold text-white bg-gold-600 rounded-lg py-2 hover:bg-gold-700">
                    Contratar
                  </Link>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-xs font-semibold text-emerald-800 border border-emerald-300 rounded-lg py-1.5 hover:bg-emerald-50"
                  >
                    WhatsApp
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}