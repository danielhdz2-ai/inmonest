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

## Fase 2 — Tras medir 7 días en dashboard

1. Vercel → Logs: filtrar rutas con más invocaciones; añadir `noindex` puntual si alguna escapa.
2. Reducir `generateStaticParams` de barrios BCN a `SITEMAP_BCN_BARRIOS` (opcional: resto on-demand).
3. Pausar envíos masivos de indexación GSC hasta consumo &lt; 60 %.
4. Valorar `output: 'export'` solo en silos 100 % estáticos (evaluar caso a caso).

## Fase 3 — Si el negocio exige miles de URLs indexadas

- Vercel Pro, o
- landings estáticas en R2/Cloudflare + app solo en checkout/API.

## KPIs (30 días)

- ISR Writes: bajar de ~126K/mes hacia &lt;30K
- Fluid CPU: mantenerse por debajo del 70 % del límite
- Fast Origin: pendiente plana o descendente

## Constantes

Ver `src/lib/vercel-isr-config.ts`.