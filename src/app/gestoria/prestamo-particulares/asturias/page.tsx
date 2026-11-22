import PrestamoParticularesCiudadLanding from '@/components/PrestamoParticularesCiudadLanding'
import { PRESTAMO_PARTICULARES_CIUDADES, buildPrestamoParticularesMetadata as buildMetadata } from '@/lib/prestamo-particulares-ciudad-data'

const config = PRESTAMO_PARTICULARES_CIUDADES.asturias

export const metadata = buildMetadata(config)

export const revalidate = 2592000

export default function PrestamoParticularesAsturiasPage() {
  return <PrestamoParticularesCiudadLanding config={config} />
}
