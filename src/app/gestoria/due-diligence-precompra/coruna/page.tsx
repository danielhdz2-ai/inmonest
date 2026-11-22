import DueDiligenceCiudadLanding from '@/components/DueDiligenceCiudadLanding'
import { DUE_DILIGENCE_CIUDADES, buildDueDiligenceMetadata } from '@/lib/due-diligence-ciudad-data'

const config = DUE_DILIGENCE_CIUDADES.coruna

export const metadata = buildDueDiligenceMetadata(config)

export const revalidate = 2592000

export default function DueDiligenceCorunaPage() {
  return <DueDiligenceCiudadLanding config={config} />
}
