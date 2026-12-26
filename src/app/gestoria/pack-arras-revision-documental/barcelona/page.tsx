import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import PackArrasDocumentalCiudadLanding from '@/components/PackArrasDocumentalCiudadLanding'
import BarcelonaPackArrasCompradorBarriosHub from '@/components/BarcelonaPackArrasCompradorBarriosHub'
import {
  PACK_ARRAS_DOCUMENTAL_CIUDADES,
  buildPackArrasDocumentalMetadata,
} from '@/lib/pack-arras-documental-ciudad-data'

const config = PACK_ARRAS_DOCUMENTAL_CIUDADES.barcelona

export const metadata = buildPackArrasDocumentalMetadata(config)

export const revalidate = 2592000

export default function PackArrasDocumentalBarcelonaPage() {
  return (
    <>
      <PackArrasDocumentalCiudadLanding config={config} showModulosIlustrados />
      <BarcelonaPackArrasCompradorBarriosHub />
      <SeoLandingEnhanceBlock path="/gestoria/pack-arras-revision-documental/barcelona" />
    </>
  )
}
