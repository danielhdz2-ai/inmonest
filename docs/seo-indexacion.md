# SEO — Indexación y rastreo (inmonest.com)

> Estado: diciembre 2026. Aplica a todo el sitio público. Los pisos (`/pisos`, `/publicar`) están
> **cerrados**: Inmonest es gestoría inmobiliaria, no portal de anuncios.

## 1. Principio

Solo entra en el índice de Google lo que Google puede **rastrear, renderizar como 200, ver indexable y
alcanzar por enlaces internos**. Todo lo demás (checkout, filtros, páginas privadas, landings sin valor
propio, alias antiguos) se mantiene fuera de rastreo o con `noindex, follow`.

El alcance del negocio es la **gestoría**. Las landings de ciudad y de ciudad×servicio son el núcleo
(`/gestoria/*`, `/gestoria/<ciudad>/<servicio>/<ciudad>`).

## 2. robots.txt (`src/app/robots.ts`)

- `Allow: /` general y para crawlers de búsqueda/IA (GPTBot, ClaudeBot, PerplexityBot, etc.).
- `Disallow` solo de rutas sin valor SEO:
  - privadas/transaccionales: `/api/`, `/mi-cuenta/`, `/mis-documentos`, `/login`, `/registro`, `/auth/`, `/admin/`
  - checkout: `/gestoria/gracias`, `/gestoria/error`, `/gestoria/carga-documentos`
  - portal cerrado: `/pisos`, `/publicar`, `/publicar-anuncio`
  - desarrollo: `/debug/`, `*.json`, `*.txt`, `*.csv` de informes
- **No** se bloquea `/gestoria/ciudades` (hub de navegación) ni los assets (`/_next/`, `/images/`).
- `sitemap`: se anuncian el índice `/sitemap.xml` y los 4 sub-sitemaps.

## 3. Directiva de robots por URL (`src/lib/gestoria-indexacion-tier.ts`)

`isGestoriaPathIndexable(path)` es la fuente única. Si una ruta de `/gestoria/*` no es indexable:

- el middleware añade `X-Robots-Tag: noindex, follow` (`src/lib/marketing-cdn-headers.ts`), y
- la ruta queda fuera de los sitemaps.

**Cambios dic-2026:**

- `/gestoria/prestamo-particulares` y `/gestoria/prestamo-particulares/*` **dejan de llevar noindex**.
  Son indexables; solo quedan fuera del sitemap de gestoría (crawl budget) y de los grids de navegación.
- Se mantiene `noindex` para: checkout (`/gestoria/solicitar/*`), páginas de pago/gracias/error,
  alias legacy (`/gestoria/contrato-alquiler-temporal`, `/gestoria/alquiler-habitacion`, etc.), y el hub
  antiguo `/gestoria/due-diligence-precompra` sin ciudad (las landings de ciudad sí son indexables).
- Las landings ciudad×servicio (p. ej. `/gestoria/due-diligence-precompra/malaga`,
  `/gestoria/pack-arras-revision-documental/valladolid`) son indexables, pero solo las de ciudad
  válida (existe `page.tsx` o `[ciudad]` → 200).

## 4. Canónicas

- Cada página declara `alternates.canonical` autorreferente con la URL de producción, sin query y sin
  barra final (excepto `/`).
- Alias y rutas antiguas se redirigen **301/308 en un salto** (`src/lib/seo-redirects.ts`, `next.config.ts`).
  No se encadenan redirecciones ni se redirige a páginas 404.
- Canibalización Madrid: cada URL tiene un H1 y una intención distintos:

| URL | Intención |
| --- | --- |
| `/gestoria/madrid` | Hub de gestoría para particulares (servicios, FAQ, zonas) |
| `/madrid` | Landing «alquiler entre particulares» ([ciudad] dinámica) |
| `/gestoria/compra-completa-reserva-escritura/madrid` | Servicio concreto de compra completa |
| `/madrid/pisos-particulares-sin-comision` | Captación específica de búsqueda «sin comisión» |
| `/gestoria/madrid/agencias` | B2B agencias |

Las páginas de ciudad→servicio enlazan en cascada (`<ciudad>` → `/gestoria/<ciudad>` → servicios y
`/gestoria/<servicio>/<ciudad>`).

## 5. Sitemaps

`/sitemap.xml` es un **sitemap index** que apunta a:

| Sub-sitemap | Contenido |
| --- | --- |
| `/sitemap-estaticas.xml` | home, calculadoras, páginas corporativas, `/agencias`, `/gestoria/<ciudad>/agencias`, `/blog` (índice) |
| `/sitemap-gestoria.xml` | servicios `/gestoria/<servicio>`, hubs `/gestoria/<ciudad>`, landings ciudad×servicio |
| `/sitemap-ciudades.xml` | hubs `/<ciudad>`, `/contratos-inmobiliarios/*` |
| `/sitemap-blog.xml` | artículos del blog |

Reglas de generación (`src/app/sitemap-uris.ts`):

- Solo URLs **200**, **indexables** (`isGestoriaPathIndexable`) y sin query/fragmento.
- Se excluyen explícitamente alias redirigidos y rutas noindex.
- `lastmod` es la fecha del build (sin hora) menos un desfase por posición: no cambia en cada request.
- `revalidate = 604800` (7 días) en rutas XML; `robots.ts` anuncia los cinco ficheros.

## 6. Enlazado interno y 404

- Los "links para indexar" salen siempre de `src/lib/gestoria-indexar-urls.ts` y de los componentes de
  navegación. Si una landing nueva no tiene enlaces internos, no se rastrea con regularidad.
- Rutas cerradas (`/pisos`, `/publicar-anuncio`) se redirigen a destinos 200 (`/gestoria/contrato-alquiler`,
  `/gestoria`) en middleware/next.config; no deben enlazarse desde navegación principal.
- Enlaces internos relevantes a `/gestoria/*` se revisan al cambiar un slug: un 404 interno gasta crawl
  budget y aparece en el informe de Cobertura de GSC.

## 7. Operación mensual (GSC)

1. **Cobertura → Páginas**: separar «Rastreada: actualmente sin indexar» (contenido thin → Bloque 2) de
   «Excluida» (noindex/intencional) y de «Alternativa con etiqueta canónica correcta».
2. **Sitemaps**: comprobar que cada sub-sitemap aparece como «Correcto» y con el nº de URLs esperado.
3. **Inspección de URL** en 5 landings nuevas por semana: Estado, «Crawled/Indexed», «Canonical elegida»
   y «Referencia de sitemap».
4. Solicitar indexación (≈10/día) solo de URLs 200 de los índices de alta prioridad.

## 8. Checklist rápida para una landing nueva

- [ ] `page.tsx` con `metadata` (title ≤ 60, description ≤ 155) y `alternates.canonical` autorreferente.
- [ ] Un solo `<h1>` y contenido propio ≥ 500-600 palabras (no plantilla copiada idéntica).
- [ ] Schema `Service`/`FAQPage`/`BreadcrumbList` con datos reales de la página.
- [ ] Precio cerrado visible y CTA a `/gestoria/solicitar/<servicio>`.
- [ ] Enlazada desde 2+ páginas relevantes (hub ciudad, hub servicio, blog).
- [ ] `isGestoriaPathIndexable(path) === true` y aparece en `/sitemap-gestoria.xml` (o sub-sitemap correcto).
- [ ] Responde 200 en producción y **no** redirige.
