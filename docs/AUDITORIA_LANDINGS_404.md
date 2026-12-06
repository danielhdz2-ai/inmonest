# Auditoría landings (404 Barcelona barrios)

## Causa

Las rutas `/barcelona/{servicio}/[barrio]` usan `dynamicParams = false` y `generateStaticParams()` filtraba solo **8 barrios** (`SITEMAP_BCN_BARRIOS` antiguo). El contenido y los enlaces internos existían para **24 barrios** → el resto devolvía **404** (ej. `/barcelona/contrato-alquiler-habitacion/vila-olimpica`).

## Sitemap

Tres URLs del sitemap respondían **308** (redirección permanente), no 200:

- `/gestoria/contrato-arras` → `/gestoria/arras-penitenciales`
- `/gestoria/granada` → `/granada/contrato-alquiler`
- `/gestoria/palma` → `/gestoria/mallorca`

`collectIndexableMarketingPaths()` ahora canonicaliza esas rutas.

## Comprobar en producción

```bash
npm run audit:landings-live
```

Tras el despliegue, las ~69 URLs de barrio BCN extra deberían pasar a **200**.