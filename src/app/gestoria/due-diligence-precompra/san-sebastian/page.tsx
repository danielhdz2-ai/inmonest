import DueDiligenceCiudadLanding from '@/components/DueDiligenceCiudadLanding'
import { DUE_DILIGENCE_CIUDADES, buildDueDiligenceMetadata as buildMetadata } from '@/lib/due-diligence-ciudad-data'

const config = DUE_DILIGENCE_CIUDADES['san-sebastian']

export const metadata = buildMetadata(config)

export const revalidate = 2592000

export default function DueDiligenceSanSebastianPage() {
  return <DueDiligenceCiudadLanding config={config} />
}
