import PrestamoParticularesCiudadLanding from '@/components/PrestamoParticularesCiudadLanding'
import {
  PRESTAMO_PARTICULARES_CIUDADES,
  buildPrestamoParticularesMetadata,
} from '@/lib/prestamo-particulares-ciudad-data'

const config = PRESTAMO_PARTICULARES_CIUDADES.sevilla

export const metadata = buildPrestamoParticularesMetadata(config)

export const revalidate = 2592000

export default function PrestamoParticularesSevillaPage() {
  return <PrestamoParticularesCiudadLanding config={config} />
}
