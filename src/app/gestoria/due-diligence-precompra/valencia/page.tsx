import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import DueDiligenceCiudadLanding from '@/components/DueDiligenceCiudadLanding'
import { DUE_DILIGENCE_CIUDADES, buildDueDiligenceMetadata } from '@/lib/due-diligence-ciudad-data'

const config = DUE_DILIGENCE_CIUDADES.valencia

export const metadata = buildDueDiligenceMetadata(config)

export const revalidate = 2592000

export default function DueDiligenceValenciaPage() {
  return (
    <>
      <DueDiligenceCiudadLanding config={config} />
      <SeoLandingEnhanceBlock path="/gestoria/due-diligence-precompra/valencia" />
    </>
  )
}
