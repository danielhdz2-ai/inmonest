import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import VentaCompletaCiudadLanding from '@/components/VentaCompletaCiudadLanding'
import { VENTA_COMPLETA_CIUDADES, buildVentaCompletaMetadata } from '@/lib/venta-completa-ciudad-data'

const config = VENTA_COMPLETA_CIUDADES.valladolid

export const metadata = buildVentaCompletaMetadata(config)

export const revalidate = 2592000

export default function VentaCompletaValladolidPage() {
  return (
    <>
      <VentaCompletaCiudadLanding config={config} />
      <SeoLandingEnhanceBlock path="/gestoria/venta-completa-reserva-escritura/valladolid" />
    </>
  )
}
