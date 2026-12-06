import GestoriaTramiteOnlineSection from '@/components/GestoriaTramiteOnlineSection'
import PackArrasVendedorServiciosDetalle from '@/components/PackArrasVendedorServiciosDetalle'
import GestoriaDespachoBarcelonaTramiteSection from '@/components/GestoriaDespachoBarcelonaTramiteSection'
import { getPackArrasVendedorDespachoContent } from '@/lib/gestoria-tramite-despacho-section-content'

type Props = {
  lugarNombre: string
  solicitarHref: string
  panelAnchorId?: string
  mapAnchorId?: string
  showDespachoBarcelona?: boolean
  headingPasosOverride?: string
}

export default function GestoriaPackArrasVendedorModulosCompletos({
  lugarNombre,
  solicitarHref,
  panelAnchorId = 'panel-gestoria-pack-arras-vendedor',
  mapAnchorId = 'despacho-barcelona-vendedor',
  showDespachoBarcelona = true,
  headingPasosOverride,
}: Props) {
  const despachoContent = getPackArrasVendedorDespachoContent(lugarNombre)

  return (
    <>
      <GestoriaTramiteOnlineSection ciudad={lugarNombre} panelAnchorId={panelAnchorId} tipo="pack-arras-vendedor" />
      <PackArrasVendedorServiciosDetalle
        lugarNombre={lugarNombre}
        solicitarHref={solicitarHref}
        headingOverride={headingPasosOverride}
      />
      {showDespachoBarcelona ? (
        <GestoriaDespachoBarcelonaTramiteSection
          modo="venta"
          lugarNombre={lugarNombre}
          solicitarHref={solicitarHref}
          mapAnchorId={mapAnchorId}
          contentOverride={despachoContent}
        />
      ) : null}
    </>
  )
}