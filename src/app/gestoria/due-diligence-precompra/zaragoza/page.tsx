import DueDiligenceCiudadLanding from '@/components/DueDiligenceCiudadLanding'
import { DUE_DILIGENCE_CIUDADES, buildDueDiligenceMetadata } from '@/lib/due-diligence-ciudad-data'

const config = DUE_DILIGENCE_CIUDADES.zaragoza

export const metadata = buildDueDiligenceMetadata(config)

export const revalidate = 2592000

export default function DueDiligenceZaragozaPage() {
  return <DueDiligenceCiudadLanding config={config} />
}
