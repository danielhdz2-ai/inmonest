import Link from 'next/link'

const STRIP_CIUDADES = new Set(['barcelona', 'madrid', 'valencia', 'malaga', 'sevilla', 'bilbao'])

type Props = {
  ciudadSlug: string
  ciudadNombre: string
}

export default function CiudadHubParticularesSinAgenciaStrip({ ciudadSlug, ciudadNombre }: Props) {
  if (!STRIP_CIUDADES.has(ciudadSlug)) return null

  return (
    <section className="py-10 bg-amber-50/80 border-t border-amber-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Particulares sin agencia en {ciudadNombre}
        </h3>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href={`/${ciudadSlug}/comprar-piso-sin-agencia`} className="text-gold-700 hover:underline">
            Comprar sin agencia
          </Link>
          <Link href={`/${ciudadSlug}/arras-confirmatorias`} className="text-gold-700 hover:underline">
            Arras confirmatorias
          </Link>
          <Link href={`/${ciudadSlug}/vender-piso`} className="text-gold-700 hover:underline">
            Vender sin comisión
          </Link>
          <Link href="/gestoria/comprar-piso-sin-agencia" className="text-gold-700 hover:underline">
            Hub compra España
          </Link>
          {ciudadSlug === 'barcelona' && (
            <>
              <Link href="/barcelona/alquiler-temporada-estudiantes" className="text-gold-700 hover:underline">
                Temporada estudiantes (Poblenou)
              </Link>
              <Link href="/gestoria/pack-arras-plus-vendedor/barcelona" className="text-gold-700 hover:underline">
                Pack arras vendedor
              </Link>
              <Link href="/barcelona/pack-arras-vendedor" className="text-gold-700 hover:underline">
                Pack vendedor por barrio
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  )
}