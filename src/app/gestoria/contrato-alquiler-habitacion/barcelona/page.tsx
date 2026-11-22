import AlquilerHabitacionCiudadLanding from '@/components/AlquilerHabitacionCiudadLanding'
import {
  ALQUILER_HABITACION_CIUDADES,
  buildAlquilerHabitacionMetadata,
} from '@/lib/alquiler-habitacion-ciudad-data'

const config = ALQUILER_HABITACION_CIUDADES.barcelona

export const metadata = buildAlquilerHabitacionMetadata(config)

export const revalidate = 2592000

export default function ContratoAlquilerHabitacionBarcelonaPage() {
  return <AlquilerHabitacionCiudadLanding config={config} />
}
