import Link from 'next/link'
import PackArrasVendedorCiudadLanding from '@/components/PackArrasVendedorCiudadLanding'
import BarcelonaPackArrasVendedorBarriosHub from '@/components/BarcelonaPackArrasVendedorBarriosHub'
import InmonestOficinaBarcelonaSection from '@/components/InmonestOficinaBarcelonaSection'
import type { BarcelonaPackArrasVendedorBarrioConfig } from '@/lib/barcelona-pack-arras-vendedor-barrios-types'
import {
  BARCELONA_PACK_ARRAS_VENDEDOR_BASE,
  buildPackArrasVendedorBarrioViewConfig,
  listBarcelonaPackArrasVendedorBarrios,
} from '@/lib/barcelona-pack-arras-vendedor-barrios'

function BarrioPackVendedorSeoBlocks({ config }: { config: BarcelonaPackArrasVendedorBarrioConfig }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-gray-50 border border-gray-200 p-5">
          <h3 className="font-bold text-gray-900 text-sm mb-2">Precio zona</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{config.mercado.precioOrientativo}</p>
        </div>
        <div className="rounded-xl bg-gray-50 border border-gray-200 p-5">
          <h3 className="font-bold text-gray-900 text-sm mb-2">Perfil comprador</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{config.mercado.perfilComprador}</p>
        </div>
        <div className="rounded-xl bg-gray-50 border border-gray-200 p-5">
          <h3 className="font-bold text-gray-900 text-sm mb-2">Riesgo vendedor</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{config.mercado.riesgoVendedor}</p>
        </div>
      </section>

      <section id="para-vendedor" className="scroll-mt-24">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">{config.paraVendedor.titulo}</h2>
        <p className="text-gray-600 mb-5 leading-relaxed">{config.paraVendedor.intro}</p>
        <ul className="space-y-3">
          {config.paraVendedor.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-gray-700">
              <span className="text-gold-500 font-bold mt-0.5">✓</span>
              {b}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border-2 border-dashed border-gold-400/60 bg-white p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-600 mb-2">Solo en {config.nombre}</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">{config.contenidoUnico.tituloSeccion}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">{config.contenidoUnico.lead}</p>
        <p className="text-gray-600 leading-relaxed mb-6 italic border-l-4 border-gold-500 pl-4">
          {config.contenidoUnico.escenarioLocal}
        </p>
        <ul className="space-y-4">
          {config.contenidoUnico.erroresEvitados.map((e) => (
            <li key={e.titulo} className="rounded-xl bg-cream-50 border border-gold-200/50 p-4">
              <p className="font-semibold text-gray-900 text-sm">{e.titulo}</p>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{e.detalle}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">{config.guiaBarrio.titulo}</h2>
        {config.guiaBarrio.parrafos.map((p) => (
          <p key={p.slice(0, 40)} className="text-gray-600 leading-relaxed mb-4">
            {p}
          </p>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Riesgos locales en {config.nombre}</h2>
        <ul className="space-y-3">
          {config.riesgosBarrio.map((r) => (
            <li key={r.titulo} className="rounded-lg border border-gray-200 p-4">
              <p className="font-semibold text-gray-900 text-sm">{r.titulo}</p>
              <p className="text-sm text-gray-600 mt-1">{r.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Otros barrios — Pack Vendedor</p>
        <div className="flex flex-wrap gap-2">
          {listBarcelonaPackArrasVendedorBarrios()
            .filter((b) => b.slug !== config.slug)
            .map((b) => (
              <Link
                key={b.slug}
                href={`${BARCELONA_PACK_ARRAS_VENDEDOR_BASE}/${b.slug}`}
                className="text-sm px-3 py-1.5 rounded-full border border-gray-200 hover:border-gold-500 text-gray-700 hover:text-gold-700 transition-colors"
              >
                {b.nombre}
              </Link>
            ))}
          <Link
            href="/gestoria/pack-arras-plus-vendedor/barcelona"
            className="text-sm px-3 py-1.5 rounded-full border border-gold-300 bg-cream-50 text-gold-800 font-medium"
          >
            Hub vendedor Barcelona
          </Link>
        </div>
      </section>
    </div>
  )
}

type Props = {
  config: BarcelonaPackArrasVendedorBarrioConfig
}

export default function PackArrasVendedorBarrioBarcelonaLanding({ config }: Props) {
  const merged = buildPackArrasVendedorBarrioViewConfig(config)
  const pagePath = `${BARCELONA_PACK_ARRAS_VENDEDOR_BASE}/${config.slug}`
  const lugarModulos = `${config.nombre}, Barcelona`

  return (
    <>
      <PackArrasVendedorCiudadLanding
        config={merged}
        pagePath={pagePath}
        breadcrumbHub={{
          name: 'Pack Arras Vendedor Barcelona',
          path: '/gestoria/pack-arras-plus-vendedor/barcelona',
        }}
        includeBarcelonaLocalBusiness
        barrioNombre={config.nombre}
        barrioSlug={config.slug}
        showBarrioFaqAboveFold
        showModulosIlustrados
        lugarModulos={lugarModulos}
        barrioSeoContent={<BarrioPackVendedorSeoBlocks config={config} />}
      />
      <BarcelonaPackArrasVendedorBarriosHub />
      <InmonestOficinaBarcelonaSection
        backHref="/gestoria/pack-arras-plus-vendedor/barcelona"
        backLabel="← Pack Arras Vendedor Barcelona (hub)"
      />
    </>
  )
}