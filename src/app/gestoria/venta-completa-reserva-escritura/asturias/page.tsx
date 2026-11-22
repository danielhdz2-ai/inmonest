import VentaCompletaCiudadLanding from '@/components/VentaCompletaCiudadLanding'
import {
  VENTA_COMPLETA_CIUDADES,
  buildVentaCompletaMetadata,
} from '@/lib/venta-completa-ciudad-data'

const config = VENTA_COMPLETA_CIUDADES.asturias

export const metadata = buildVentaCompletaMetadata(config)

export const revalidate = 2592000

export default function VentaCompletaAsturiasPage() {
  return <VentaCompletaCiudadLanding config={config} />
}
