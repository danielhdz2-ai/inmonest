import AlquilerLocalComercialCiudadLanding from '@/components/AlquilerLocalComercialCiudadLanding'
import { ALQUILER_LOCAL_COMERCIAL_CIUDADES, buildAlquilerLocalComercialMetadata as buildMetadata } from '@/lib/alquiler-local-comercial-ciudad-data'

const config = ALQUILER_LOCAL_COMERCIAL_CIUDADES['san-sebastian']

export const metadata = buildMetadata(config)

export const revalidate = 2592000

export default function AlquilerLocalComercialSanSebastianPage() {
  return <AlquilerLocalComercialCiudadLanding config={config} />
}
