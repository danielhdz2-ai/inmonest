import PackArrasVendedorCiudadLanding from '@/components/PackArrasVendedorCiudadLanding'
import { PACK_ARRAS_VENDEDOR_CIUDADES, buildPackArrasVendedorMetadata as buildMetadata } from '@/lib/pack-arras-vendedor-ciudad-data'

const config = PACK_ARRAS_VENDEDOR_CIUDADES.salamanca

export const metadata = buildMetadata(config)

export const revalidate = 2592000

export default function PackArrasVendedorSalamancaPage() {
  return <PackArrasVendedorCiudadLanding config={config} />
}
