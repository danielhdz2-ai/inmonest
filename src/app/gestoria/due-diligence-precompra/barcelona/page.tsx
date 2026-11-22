import DueDiligenceCiudadLanding from '@/components/DueDiligenceCiudadLanding'
import { DUE_DILIGENCE_CIUDADES, buildDueDiligenceMetadata } from '@/lib/due-diligence-ciudad-data'

const config = DUE_DILIGENCE_CIUDADES.barcelona

export const metadata = buildDueDiligenceMetadata(config)

export const revalidate = 2592000

export default function DueDiligenceBarcelonaPage() {
  return <DueDiligenceCiudadLanding config={config} />
}
