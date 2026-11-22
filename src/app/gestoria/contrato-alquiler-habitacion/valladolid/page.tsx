import AlquilerHabitacionCiudadLanding from '@/components/AlquilerHabitacionCiudadLanding'
import {
  ALQUILER_HABITACION_CIUDADES,
  buildAlquilerHabitacionMetadata,
} from '@/lib/alquiler-habitacion-ciudad-data'

const config = ALQUILER_HABITACION_CIUDADES.valladolid

export const metadata = buildAlquilerHabitacionMetadata(config)

export const revalidate = 2592000

export default function ContratoAlquilerHabitacionValladolidPage() {
  return <AlquilerHabitacionCiudadLanding config={config} />
}
