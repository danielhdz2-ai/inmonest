import Link from 'next/link'
import { buildGestoriaWhatsAppHref, gestoriaWhatsAppMessageForPath } from '@/lib/gestoria-contact'
import { precioLabel } from '@/lib/gestoria-precios-ui'

type Props = {
  ciudad: string
  nombre: string
}

export default function AlquilerParticularesTopBanner({ ciudad, nombre }: Props) {
  const precio = precioLabel('contrato-alquiler', ciudad)
  const waHref = buildGestoriaWhatsAppHref(
    `${gestoriaWhatsAppMessageForPath(`/${ciudad}/alquiler-particulares`)} Ya tengo inquilino; no busco piso, quiero contrato LAU.`,
  )

  return (
    <div className="bg-gold-500 text-forest-950 border-b border-gold-600/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm sm:text-base font-semibold leading-snug">
          ¿Ya tienes inquilino en {nombre}? Contrato LAU {precio}
        </p>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href="/gestoria/solicitar/contrato-alquiler"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-forest-900 text-white text-sm font-bold hover:bg-forest-800 transition-colors"
          >
            Contratar LAU
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#25d366] text-white text-sm font-bold hover:bg-[#1ebe5d] transition-colors"
          >
            WhatsApp gestoría
          </a>
        </div>
      </div>
    </div>
  )
}