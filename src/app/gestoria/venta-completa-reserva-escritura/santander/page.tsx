import VentaCompletaCiudadLanding from '@/components/VentaCompletaCiudadLanding'
import {
  VENTA_COMPLETA_CIUDADES,
  buildVentaCompletaMetadata,
} from '@/lib/venta-completa-ciudad-data'

const config = VENTA_COMPLETA_CIUDADES.santander

export const metadata = buildVentaCompletaMetadata(config)

export const revalidate = 2592000

export default function VentaCompletaSantanderPage() {
  return <VentaCompletaCiudadLanding config={config} />
}
