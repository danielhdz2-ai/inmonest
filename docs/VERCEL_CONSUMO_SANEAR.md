# Sanear consumo Vercel (Hobby)

**Objetivo:** frenar ISR writes, Fluid Active CPU y Fast Origin Transfer sin perder las URLs priorizadas en GSC.

## Fase 1 — Implementada (deploy inmediato)

| Acción | Efecto esperado |
|--------|-----------------|
| `REVALIDATE_MARKETING_SEC` = 30 días en layouts `gestoria`, `blog`, `[ciudad]`, `barcelona` | ~97% menos regeneraciones ISR vs 24 h |
| Bulk `revalidate` 86400/43200 → 30 días en landings | Menos CPU y origin transfer |
| `isGestoriaPathIndexable` alineado con `shouldIncludePathInSitemap` | Google deja de rastrear landings fuera de presupuesto (sigue `follow`) |
| Middleware: `X-Robots-Tag` + `Cache-Control` largo en rutas no priorizadas | Menos hits al origen |
| Más bots bloqueados (SEO/IA, no Googlebot) | Menos lecturas ISR de terceros |
| `vercel.json` + sitemap: CDN 7–30 días | Menos transferencia edge↔origen |

## Fase 2 — Implementada (control continuo)

| Medida | Archivo |
|--------|---------|
| Barrios BCN: solo 8 prioritarios en build + `dynamicParams: false` | `sitemap-crawl-budget.ts`, `barcelona/*/page.tsx` |
| **Todas** las rutas con `generateStaticParams` → `dynamicParams: false` | `[ciudad]`, `gestoria/*/[ciudad]`, etc. |
| CI: `revalidate` ≥ 7d y sin `force-dynamic` en marketing | `scripts/audit-vercel-isr.mjs`, `.github/workflows/vercel-budget.yml` |
| Home ISR 30d; 404 sin `force-dynamic` | `src/app/page.tsx`, `not-found.tsx` |
| Maintenance **mensual** (GitHub → `/api/maintenance`) | `.github/workflows/maintenance-bot.yml` |
| Middleware sin pasar por `sitemap.xml` / `robots.txt` | `src/middleware.ts` matcher |
| Home + imágenes: caché CDN 7–30 días | `vercel.json`, `next.config.ts` `images.minimumCacheTTL` |
| Cabeceras `CDN-Cache-Control` / `Vercel-CDN-Cache-Control` en landings | `vercel.json`, `marketing-cdn-headers.ts`, middleware |
| Maintenance sin `/api/img-proxy` + lotes más pequeños | `api/maintenance/route.ts` |

Tras medir 7 días en dashboard:

1. Vercel → Logs: rutas con más invocaciones.
2. Pausar envíos masivos GSC si consumo &gt; 70 %.

## Fase 3 — Si el negocio exige miles de URLs indexadas

- Vercel Pro, o
- landings estáticas en R2/Cloudflare + app solo en checkout/API.

## KPIs (30 días)

- ISR Writes: bajar de ~126K/mes hacia &lt;30K
- Fluid CPU: mantenerse por debajo del 70 % del límite
- Fast Origin: pendiente plana o descendente

## Constantes

Ver `src/lib/vercel-isr-config.ts`.