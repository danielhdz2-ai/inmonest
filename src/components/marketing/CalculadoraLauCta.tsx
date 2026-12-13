import Link from 'next/link'
import { precioLabel } from '@/lib/gestoria-precios-ui'

export default function CalculadoraLauCta() {
  const precio = precioLabel('contrato-alquiler')

  return (
    <div className="mt-6 rounded-xl border-2 border-gold-400 bg-gold-50 p-5 shadow-sm">
      <p className="text-base font-bold text-gray-900 mb-1">
        Redactamos tu contrato LAU por {precio}
      </p>
      <p className="text-sm text-gray-700 mb-4">
        ¿Ya tienes piso e inquilino? Gestor asignado, entrega en 48 h y una ronda de cambios incluida.
      </p>
      <Link
        href="/gestoria/solicitar/contrato-alquiler"
        className="block w-full bg-gold-600 hover:bg-gold-700 text-white font-bold py-3.5 rounded-lg text-center transition-colors"
      >
        Contratar contrato LAU
      </Link>
    </div>
  )
}