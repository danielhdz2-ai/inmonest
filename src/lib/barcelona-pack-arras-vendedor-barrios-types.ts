import type { DueDiligenceFaqItem } from '@/lib/due-diligence-ciudad-faq'

export type BarcelonaPackArrasVendedorBarrioConfig = {
  slug: string
  nombre: string
  distrito: string
  testimoniosLanding: string
  precioEjemploPiso: number
  meta: {
    title: string
    description: string
    keywords: string
    ogTitle: string
    ogDescription: string
  }
  hero: {
    badge: string
    h1: string
    lead: string
  }
  mercado: {
    titulo: string
    intro: string
    precioOrientativo: string
    perfilComprador: string
    riesgoVendedor: string
  }
  paraVendedor: {
    titulo: string
    intro: string
    bullets: string[]
  }
  guiaBarrio: {
    titulo: string
    parrafos: string[]
  }
  contenidoUnico: {
    tituloSeccion: string
    lead: string
    escenarioLocal: string
    erroresEvitados: Array<{ titulo: string; detalle: string }>
  }
  riesgosBarrio: Array<{ titulo: string; desc: string }>
  casosBarrio: Array<{
    titulo: string
    perfil: string
    situacion: string
    resultado: string
    ahorro: string
  }>
  faqs: DueDiligenceFaqItem[]
}