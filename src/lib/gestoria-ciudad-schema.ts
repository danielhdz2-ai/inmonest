import { ORGANIZATION_SCHEMA_ID } from '@/lib/organization-schema'
import { GESTOR_DANIEL_HERNANDEZ } from '@/lib/gestores-inmonest'
import {
  buildGestoriaAggregateRatingSchema,
  buildGestoriaReviewSchema,
} from '@/lib/gestoria-reviews-schema'
import { buildInmonestBarcelonaLocalBusinessSchema } from '@/lib/inmonest-barcelona-local-business-schema'

const BASE_URL = 'https://inmonest.com'

/** Fecha visible y dateModified en schema (contenido legal YMYL). */
export const GESTORIA_LANDING_CONTENT_REVISED = '2026-03-01'

export type GestoriaLandingBreadcrumb = {
  name: string
  path?: string
}

export type GestoriaHowToStep = { name: string; text: string }

export type GestoriaLandingSeoInput = {
  pagePath: string
  pageTitle: string
  description: string
  servicioNombre: string
  ciudadNombre: string
  precioEuros?: number
  faqs: ReadonlyArray<{ q: string; a: string }>
  breadcrumbs: ReadonlyArray<GestoriaLandingBreadcrumb>
  /** Solo true en páginas dedicadas a opiniones; evita duplicar markup en landings. */
  includeAggregateRating?: boolean
  /** HowTo JSON-LD (p. ej. 5 pasos venta/compra completa). */
  howTo?: { name: string; steps: ReadonlyArray<GestoriaHowToStep> }
  /** Despacho Mejía Lequerica 44 en schema. */
  includeBarcelonaLocalBusiness?: boolean
  barrioNombreForLocalBusiness?: string
  /** ItemList de URLs relacionadas (p. ej. otros barrios). */
  itemList?: { name: string; items: ReadonlyArray<{ name: string; url: string }> }
}

export function gestoriaLandingBreadcrumbs(
  ...tail: ReadonlyArray<GestoriaLandingBreadcrumb>
): GestoriaLandingBreadcrumb[] {
  return [{ name: 'Inicio', path: '/' }, { name: 'Gestoría', path: '/gestoria' }, ...tail]
}

export function buildGestorPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/#daniel-hernandez`,
    name: GESTOR_DANIEL_HERNANDEZ.nombre,
    jobTitle: 'Gestor administrativo y agente inmobiliario · fundador de Inmonest',
    worksFor: { '@id': ORGANIZATION_SCHEMA_ID },
    image: `${BASE_URL}${GESTOR_DANIEL_HERNANDEZ.foto}`,
    knowsAbout: [
      'Contratos de arras penitenciales',
      'Contratos de arrendamiento LAU',
      'Compraventa entre particulares',
      'Due diligence inmobiliaria',
    ],
  }
}

export function buildBreadcrumbListSchema(breadcrumbs: ReadonlyArray<GestoriaLandingBreadcrumb>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      ...(crumb.path ? { item: `${BASE_URL}${crumb.path}` } : {}),
    })),
  }
}

/** Schema estándar oro: WebPage + Person + Service + FAQ + Breadcrumb. */
export function buildGestoriaLandingSchemas(input: GestoriaLandingSeoInput) {
  const pageUrl = `${BASE_URL}${input.pagePath}`
  const includeRating = input.includeAggregateRating === true

  const provider: Record<string, unknown> = {
    '@type': 'LegalService',
    '@id': ORGANIZATION_SCHEMA_ID,
    name: 'Inmonest',
    url: BASE_URL,
    telephone: '+34745022862',
    founder: [
      { '@id': `${BASE_URL}/#daniel-hernandez` },
      { '@id': `${BASE_URL}/#maria-jose-herrera` },
    ],
  }
  if (includeRating) {
    provider.aggregateRating = buildGestoriaAggregateRatingSchema()
    provider.review = buildGestoriaReviewSchema({ nested: true })
  }

  const service: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: `${input.servicioNombre} en ${input.ciudadNombre}`,
    description: input.description,
    url: pageUrl,
    provider,
    areaServed: {
      '@type': 'City',
      name: input.ciudadNombre,
      containedInPlace: { '@type': 'Country', name: 'España' },
    },
  }
  if (input.precioEuros != null) {
    service.offers = {
      '@type': 'Offer',
      price: String(input.precioEuros),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: pageUrl,
      priceValidUntil: '2026-12-31',
    }
  }

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: input.pageTitle,
      description: input.description,
      dateModified: GESTORIA_LANDING_CONTENT_REVISED,
      inLanguage: 'es-ES',
      about: { '@id': `${pageUrl}#service` },
    },
    buildGestorPersonSchema(),
    service,
  ]

  if (input.faqs.length > 0) schemas.push(buildFaqSchema(input.faqs))
  if (input.breadcrumbs.length > 0) schemas.push(buildBreadcrumbListSchema(input.breadcrumbs))
  if (input.howTo && input.howTo.steps.length > 0) {
    schemas.push(buildHowToSchema(input.howTo.name, input.howTo.steps, pageUrl))
  }
  if (input.includeBarcelonaLocalBusiness) {
    schemas.push(buildInmonestBarcelonaLocalBusinessSchema(input.barrioNombreForLocalBusiness))
  }
  if (input.itemList && input.itemList.items.length > 0) {
    schemas.push(buildItemListSchema(input.itemList.name, input.itemList.items, pageUrl))
  }

  return schemas
}

export function buildItemListSchema(
  name: string,
  items: ReadonlyArray<{ name: string; url: string }>,
  pageUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: pageUrl,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
    })),
  }
}

export function buildHowToSchema(
  name: string,
  steps: ReadonlyArray<GestoriaHowToStep>,
  pageUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description: name,
    url: pageUrl,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  }
}

export function howToStepsFromCompletaBloques(
  bloques: ReadonlyArray<{ titulo: string; intro: string }>,
  label: string,
): { name: string; steps: GestoriaHowToStep[] } {
  return {
    name: label,
    steps: bloques.map((b) => ({ name: b.titulo, text: b.intro })),
  }
}

export function buildLegalServiceSchema(
  ciudad: string,
  slug: string,
  options?: { path?: string; name?: string }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: options?.name ?? `Inmonest Gestoría Inmobiliaria ${ciudad}`,
    url: options?.path ?? `${BASE_URL}/gestoria/${slug}`,
    telephone: '+34745022862',
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      addressLocality: ciudad,
      addressCountry: 'ES',
    },
    areaServed: {
      '@type': 'City',
      name: ciudad,
    },
  }
}

export function buildServiceOfferSchema(
  nombre: string,
  ciudad: string,
  precio: number,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${nombre} ${ciudad}`,
    provider: { '@type': 'Organization', name: 'Inmonest' },
    areaServed: ciudad,
    offers: {
      '@type': 'Offer',
      price: String(precio),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
  }
}

export function buildFaqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}
