import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import VentaCompletaCiudadLanding from '@/components/VentaCompletaCiudadLanding'
import { VENTA_COMPLETA_CIUDADES, buildVentaCompletaMetadata } from '@/lib/venta-completa-ciudad-data'

const config = VENTA_COMPLETA_CIUDADES.bilbao

export const metadata = buildVentaCompletaMetadata(config)

export const revalidate = 2592000

export default function VentaCompletaBilbaoPage() {
  return (
    <>
      <VentaCompletaCiudadLanding config={config} />
      <SeoLandingEnhanceBlock path="/gestoria/venta-completa-reserva-escritura/bilbao" />
    </>
  )
}
