import Link from 'next/link'
import {
  buildGestoriaWhatsAppHref,
  gestoriaServicioWhatsAppMessage,
  GESTORIA_PHONE_HREF,
} from '@/lib/gestoria-contact'
import { getPrecioServicio } from '@/lib/gestoria-catalogo'

const CONTRATOS = [
  {
    slug: 'contrato-alquiler',
    label: 'Alquiler LAU',
    hint: 'Vivienda habitual · Ley 2026',
    precioKey: 'contrato-alquiler',
    fallback: 145,
  },
  {
    slug: 'arras-penitenciales',
    label: 'Arras penitenciales',
    hint: 'Señal compraventa entre particulares',
    precioKey: 'arras-penitenciales',
    fallback: 145,
  },
  {
    slug: 'alquiler-temporada',
    label: 'Alquiler temporada',
    hint: 'Causa acreditada · sin prórroga LAU',
    precioKey: 'alquiler-temporada',
    fallback: 165,
  },
  {
    slug: 'pack-arras-revision-documental',
    label: 'Pack Arras Plus comprador',
    hint: 'Arras + revisión documental',
    precioKey: 'pack-arras-revision-documental',
    fallback: 450,
  },
  {
    slug: 'pack-arras-plus-vendedor',
    label: 'Pack Arras Plus vendedor',
    hint: 'Arras + documentación para escritura',
    precioKey: 'pack-arras-plus-vendedor',
    fallback: 450,
  },
] as const

export default function GestoriaHomeContratosVentaSection() {
  return (
    <section className="border-b border-gold-300/40 bg-forest-900 px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-gold-400 mb-2">
          Contratos con gestor · 48 h
        </p>
        <h2 className="text-center text-2xl font-bold mb-2 md:text-3xl">Contrata o pregunta por WhatsApp</h2>
        <p className="text-center text-sm text-white/75 max-w-xl mx-auto mb-8">
          Pago online con Stripe o habla con el gestor antes de pagar. Mismo precio en web — sin comisión sobre el piso.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONTRATOS.map((item) => {
            const precio = getPrecioServicio(item.precioKey) ?? item.fallback
            const wa = buildGestoriaWhatsAppHref(
              gestoriaServicioWhatsAppMessage(item.slug, item.label),
            )
            return (
              <li
                key={item.slug}
                className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm"
              >
                <span className="text-base font-bold text-white">{item.label}</span>
                <span className="mt-1 text-xs text-white/65">{item.hint}</span>
                <p className="mt-3 text-2xl font-bold text-gold-400">
                  {precio} € <span className="text-xs font-normal text-white/50">IVA incl.</span>
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href={`/gestoria/solicitar/${item.slug}`}
                    className="rounded-xl bg-gold-500 py-2.5 text-center text-sm font-bold text-gray-900 hover:bg-gold-400"
                  >
                    Contratar ahora
                  </Link>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/30 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/10"
                  >
                    WhatsApp
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 text-center text-sm text-white/70">
          ¿Prefieres llamar?{' '}
          <a href={GESTORIA_PHONE_HREF} className="font-semibold text-gold-300 underline">
            745 022 862
          </a>
          {' · '}
          <Link href="/gestoria/contrato-alquiler" className="text-gold-300 underline">
            Ver LAU nacional
          </Link>
          {' · '}
          <Link href="/gestoria/arras-penitenciales" className="text-gold-300 underline">
            Ver arras
          </Link>
        </p>
      </div>
    </section>
  )
}