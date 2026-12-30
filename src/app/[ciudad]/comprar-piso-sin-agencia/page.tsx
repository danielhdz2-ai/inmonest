import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ParticularesGestoriaCiudadLanding from '@/components/ParticularesGestoriaCiudadLanding'
import {
  CIUDADES_PORTAL_EXTENDIDAS_SLUGS,
  getCiudadPortalNombre,
  isCiudadPortalActiva,
} from '@/lib/ciudades-portal'
import { getAlquilerParticularesCiudadDatos } from '@/lib/alquiler-particulares-ciudad-datos'
import { getPortalMercadoGenerico } from '@/lib/portal-ciudad-generic'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'

const MERCADO_VENTA: Record<
  string,
  { precio_m2: string; tiempo_venta: string; tendencia: string }
> = {
  madrid: { precio_m2: '4.200 €/m²', tiempo_venta: '45 días', tendencia: 'subiendo +8 % anual' },
  barcelona: { precio_m2: '4.500 €/m²', tiempo_venta: '50 días', tendencia: 'subiendo +10 % anual' },
  valencia: { precio_m2: '2.400 €/m²', tiempo_venta: '55 días', tendencia: 'subiendo +12 % anual' },
  sevilla: { precio_m2: '2.100 €/m²', tiempo_venta: '65 días', tendencia: 'estable +4 % anual' },
  malaga: { precio_m2: '3.100 €/m²', tiempo_venta: '40 días', tendencia: 'subiendo +15 % anual' },
  bilbao: { precio_m2: '3.300 €/m²', tiempo_venta: '60 días', tendencia: 'subiendo +6 % anual' },
  zaragoza: { precio_m2: '1.900 €/m²', tiempo_venta: '70 días', tendencia: 'estable +3 % anual' },
  alicante: { precio_m2: '2.200 €/m²', tiempo_venta: '50 días', tendencia: 'subiendo +9 % anual' },
}

export function generateStaticParams() {
  return CIUDADES_PORTAL_EXTENDIDAS_SLUGS.map((ciudad) => ({ ciudad }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ciudad: string }>
}): Promise<Metadata> {
  const { ciudad } = await params
  if (!isCiudadPortalActiva(ciudad)) return {}
  const nombre = getCiudadPortalNombre(ciudad) ?? ciudad
  const path = `/${ciudad}/comprar-piso-sin-agencia`
  return withGestoriaIndexRobots(path, {
    title: `Comprar piso en ${nombre} sin agencia — ayuda legal desde ${precioLabel('ayuda-en-la-compra')} | Inmonest`,
    description: `Compra vivienda en ${nombre} entre particulares sin comisiones de agencia. Due diligence, arras y compra integral hasta escritura. Gestoría online Inmonest.`,
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: `Comprar piso en ${nombre} sin agencia inmobiliaria`,
      description: `Ayuda en la compra, arras y servicio integral. Sin portal de anuncios.`,
      url: `${BASE_URL}${path}`,
      locale: 'es_ES',
      type: 'article',
      siteName: 'Inmonest',
    },
  })
}

export default async function ComprarPisoSinAgenciaCiudadPage({
  params,
}: {
  params: Promise<{ ciudad: string }>
}) {
  const { ciudad } = await params
  if (!isCiudadPortalActiva(ciudad)) notFound()
  const nombre = getCiudadPortalNombre(ciudad) ?? ciudad
  const datos = getAlquilerParticularesCiudadDatos(ciudad)
  const generic = getPortalMercadoGenerico(ciudad)
  const venta = MERCADO_VENTA[ciudad] ?? {
    precio_m2: generic.precio_m2,
    tiempo_venta: 'Variable',
    tendencia: generic.tendencia_venta,
  }

  const faqs = [
    {
      q: `¿Inmonest me busca pisos en ${nombre}?`,
      a: 'No. Somos gestoría: tú encuentras el piso y nosotros blindamos reserva, arras, documentación y camino a escritura.',
    },
    {
      q: '¿Cuál es la diferencia entre ayuda en la compra y compra integral?',
      a: `La ayuda en la compra (${precioLabel('ayuda-en-la-compra')}) cubre asesoramiento y revisión documental clave antes de arras. La compra integral incluye gestor asignado hasta escritura.`,
    },
    {
      q: '¿Puedo comprar sin pagar comisión al vendedor por agencia?',
      a: 'Sí, si negocias directamente con el propietario. Nuestro fee es de gestoría fija, no un porcentaje sobre el precio del piso.',
    },
    ...datos.faq.filter((f) => !f.q.includes('portal')),
  ]

  return (
    <ParticularesGestoriaCiudadLanding
      ciudad={ciudad}
      nombre={nombre}
      precioMedio={datos.precio_medio}
      barrios={datos.barrios}
      intro={datos.descripcion_seo}
      faqs={faqs}
      variant="comprar-piso-sin-agencia"
      mercado={{
        precio_venta: venta.precio_m2,
        precio_alquiler: datos.precio_medio,
        precio_m2: venta.precio_m2,
        tendencia_venta: venta.tendencia,
        tendencia_alquiler: generic.tendencia_alquiler,
        descripcion: `Comprar en ${nombre} entre particulares implica verificar cargas, licencias y condiciones del inmueble antes de entregar señal. Inmonest no intermedia en la búsqueda; formalizamos la operación con revisión legal y contratos.`,
      }}
    />
  )
}