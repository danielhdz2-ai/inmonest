import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import PackArrasDocumentalCiudadLanding from '@/components/PackArrasDocumentalCiudadLanding'
import {
  PACK_ARRAS_DOCUMENTAL_CIUDADES,
  buildPackArrasDocumentalMetadata,
} from '@/lib/pack-arras-documental-ciudad-data'

const config = PACK_ARRAS_DOCUMENTAL_CIUDADES.valladolid

export const metadata = buildPackArrasDocumentalMetadata(config)

export const revalidate = 2592000

export default function PackArrasDocumentalValladolidPage() {
  return (
    <>
      <PackArrasDocumentalCiudadLanding config={config} />
      <SeoLandingEnhanceBlock path="/gestoria/pack-arras-revision-documental/valladolid" />
    </>
  )
}
