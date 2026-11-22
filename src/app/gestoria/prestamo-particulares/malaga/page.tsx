import PrestamoParticularesCiudadLanding from '@/components/PrestamoParticularesCiudadLanding'
import {
  PRESTAMO_PARTICULARES_CIUDADES,
  buildPrestamoParticularesMetadata,
} from '@/lib/prestamo-particulares-ciudad-data'

const config = PRESTAMO_PARTICULARES_CIUDADES.malaga

export const metadata = buildPrestamoParticularesMetadata(config)

export const revalidate = 2592000

export default function PrestamoParticularesMalagaPage() {
  return <PrestamoParticularesCiudadLanding config={config} />
}
