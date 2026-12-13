import Link from 'next/link'
import { precioLabel } from '@/lib/gestoria-precios-ui'

export default function HomeServiciosDestacadosLinks() {
  const lau = precioLabel('contrato-alquiler')
  const arras = precioLabel('arras-penitenciales')
  const dd = precioLabel('pack-due-diligence-precompra')

  const links = [
    {
      href: '/gestoria/contrato-alquiler',
      title: 'Contrato de alquiler LAU',
      price: lau,
      desc: 'Propietario o inquilino',
    },
    {
      href: '/gestoria/arras-penitenciales',
      title: 'Arras penitenciales',
      price: arras,
      desc: 'Compra entre particulares',
    },
    {
      href: '/gestoria/pack-due-diligence-precompra',
      title: 'Due diligence precompra',
      price: dd,
      desc: 'Antes de la señal',
    },
  ] as const

  return (
    <section className="bg-cream-50 border-y border-gold-200/60" aria-label="Servicios destacados">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <p className="text-center text-sm font-semibold text-gray-600 mb-4">Contratar gestoría online</p>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex flex-col h-full rounded-xl border border-gold-200 bg-white px-4 py-4 shadow-sm hover:border-gold-500 hover:shadow-md transition-all"
              >
                <span className="text-base font-bold text-forest-900">{item.title}</span>
                <span className="text-gold-700 font-extrabold text-lg mt-1">{item.price}</span>
                <span className="text-xs text-gray-600 mt-1">{item.desc}</span>
                <span className="text-sm font-semibold text-gold-800 mt-3">Ver servicio →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}