import Link from 'next/link'
import { precioLabel } from '@/lib/gestoria-precios-ui'

export function BlogArrasPenitencialesCta() {
  const precio = precioLabel('arras-penitenciales')

  return (
    <div className="not-prose my-10 rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-cream-50 to-gold-50/80 p-6 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Arras penitenciales con gestor Inmonest</h2>
      <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-5">
        Redacción personalizada, cláusulas equilibradas y gestor asignado. Precio cerrado:{' '}
        <strong className="text-forest-900">{precio}</strong> IVA incluido.
      </p>
      <Link
        href="/gestoria/arras-penitenciales"
        className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-gray-900 font-bold px-6 py-3.5 rounded-xl transition-colors"
      >
        Contratar arras penitenciales — {precio}
      </Link>
    </div>
  )
}