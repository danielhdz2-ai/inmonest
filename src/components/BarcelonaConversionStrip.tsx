import Link from 'next/link'

type BcnStripLink = {
  href: string
  label: string
  hint: string
  primary?: boolean
}

/** Rutas Barcelona que ya existen en el repo — solo enlaces, sin landings nuevas. */
const BCN_LINKS: BcnStripLink[] = [
  {
    href: '/gestoria/solicitar/contrato-alquiler',
    label: 'Pedir contrato LAU',
    hint: '145 € · 48 h',
    primary: true,
  },
  {
    href: '/barcelona/contrato-alquiler',
    label: 'Guía alquiler Barcelona',
    hint: 'Premium ciudad',
  },
  {
    href: '/gestoria/contrato-alquiler-habitacion/barcelona',
    label: 'Habitación',
    hint: '145 €',
  },
  {
    href: '/barcelona/contrato-arras/eixample',
    label: 'Arras Eixample',
    hint: 'Por barrio',
  },
  {
    href: '/gestoria/cuanto-cuesta-contrato-alquiler',
    label: 'Precios',
    hint: 'Tarifas LAU',
  },
  {
    href: '/gestoria/barcelona',
    label: 'Hub gestoría BCN',
    hint: 'Todos los servicios',
  },
]

type Variant = 'portal' | 'hub'

type Props = {
  variant?: Variant
}

export default function BarcelonaConversionStrip({ variant = 'portal' }: Props) {
  const links =
    variant === 'hub'
      ? BCN_LINKS.filter((l) => l.href !== '/gestoria/barcelona')
      : BCN_LINKS

  return (
    <section className="border-y border-gold-200/60 bg-white py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-sm text-gray-700">
          {variant === 'portal' ? (
            <>
              <strong>¿Ya tienes piso o inquilino?</strong> En Barcelona no buscamos anuncios: estos son los
              servicios que ya tenemos publicados.
            </>
          ) : (
            <>
              <strong>Accesos directos</strong> a contratos y guías Barcelona (landings ya activas).
            </>
          )}
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={
                  item.primary === true
                    ? 'inline-flex flex-col rounded-xl bg-gold-500 px-4 py-2.5 text-center text-sm font-bold text-forest-900 shadow-sm hover:bg-gold-400 transition-colors'
                    : 'inline-flex flex-col rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-center text-sm font-semibold text-gray-900 hover:border-gold-300 hover:text-gold-800 transition-colors'
                }
              >
                <span>{item.label}</span>
                <span className="text-[11px] font-normal opacity-80">{item.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}