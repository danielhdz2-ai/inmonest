# Sanear Google Search Console tras el cierre del portal de pisos

> Diciembre 2026 · `inmonest.com` es **gestoría**, no portal de anuncios.

## 1. Por qué los números de GSC «mienten»

En **Indexación → Páginas** verás ~**5.500** URLs «sin indexar» y ~**750** indexadas. Eso **no** significa que tengáis 5.500
landings de gestoría rotas.

| Motivo GSC (ejemplo) | Páginas (aprox.) | Qué es en la práctica |
| --- | ---: | --- |
| **Bloqueada por robots.txt** | ~2.850 | Fichas antiguas `/pisos/*` que Google **ya conocía**. Hoy `Disallow: /pisos` en `robots.txt` → Google deja de rastrearlas pero **siguen en el informe** hasta que caduquen del gráfico (meses). **Es ruido histórico intencional.** |
| **Rastreada: actualmente sin indexar** | ~2.240 | Mezcla: embudos viejos, landings finas, programmatic antiguo y **gestoría nueva** que Google aún no prioriza. Aquí sí hay trabajo de contenido y enlazado. |
| **Página con redirección** | ~250 | `/pisos/...` → `/gestoria/contrato-alquiler`, `/:ciudad/alquiler-particulares` → `/:ciudad/contrato-alquiler`, etc. **Correcto**; GSC las cuenta aparte. |
| **Excluida por noindex** | ~114 | Checkout (`/gestoria/solicitar/*`), legado portal, rutas privadas. Revisar que no haya gestoría buena con noindex por error. |
| **404** | ~40 | URLs rotas internas o enlaces viejos → corregir con 301 en `seo-redirects.ts` / middleware. |

**Referencia de tamaño real del sitio gestoría (código, dic. 2026):**

- URLs en sitemap (gestoría + ciudades + blog + estáticas): **~400**
- Inventario marketing indexable (`collectIndexableMarketingPaths`): **~360**

El objetivo de negocio no es bajar el total GSC a 400 de golpe (imposible), sino **medir gestoría aparte** y **no gastar cuota** en URLs de portal muerto.

## 2. Qué ya hace el sitio (no tocar sin motivo)

1. **`/pisos` y `/pisos/*`** → 308 a `/gestoria/contrato-alquiler` (middleware).
2. **`robots.txt`** → `Disallow: /pisos`, `/publicar`, `/publicar-anuncio`.
3. **Embudos por ciudad** (`/madrid/alquiler-particulares`, `…/pisos-particulares-sin-comision`, …) → 301 a landings de gestoría.
4. **Sitemap** → solo gestoría, ciudades, blog y corporativas; **sin** fichas `/pisos/*`.
5. **`/api/sitemap`** → 308 al sitemap actual (antes listaba miles de pisos).

Quitar el `Disallow` de `/pisos` **empeoraría** el informe: Google volvería a rastrear redirecciones en masa.

## 3. Cómo ver «números reales» de gestoría

### A. Rendimiento (lo más fiable día a día)

1. GSC → **Rendimiento** → **+ Añadir filtro**.
2. **Página** → contiene → `inmonest.com/gestoria/`
3. Repetir para `inmonest.com/contratos-inmobiliarios/` y `inmonest.com/blog/` si quieres tráfico editorial.

Ahí ves clics e impresiones **solo del negocio actual**, sin el ruido del portal.

### B. Inventario vs GSC (script del repo)

```bash
# Export: Indexación → Páginas → (cualquier motivo) → Exportar
# Guardar como scripts/gsc-coverage-urls.csv  (o varios CSV y concatenar)

npm run gsc:resumen-cobertura    # clasifica portal vs gestoría vs blog
npm run gsc:indexacion           # gestoría: sin indexar / 404 / pendientes
npm run gsc:audit                # comprueba HTTP en producción de las URLs del export
```

Salida del resumen: `scripts/seo/output/gsc-cobertura-resumen.json` con totales por **bucket** (`portal_fichas_pisos`, `gestoria`, …).

### C. KPI semanal (sustituye mirar solo el gráfico gris)

| Métrica | Fuente | Objetivo orientativo |
| --- | --- | --- |
| URLs gestoría con impresiones (90 d) | `npm run gsc:gestoria:analyze` | Subir mes a mes |
| URLs inventario sin impresiones | `audit-index-gsc.mjs` | Bajar con contenido + enlaces |
| 404 gestoría en export | `gsc:indexacion` | → 0 |
| Indexadas (gestoría en sitemap) | Muestra manual / export filtrado | Acercarse a ~300–500 a medio plazo |

El gráfico **Indexadas / Sin indexar** de la portada de Indexación **bajará solo lentamente** (3–9 meses) a medida que Google olvide `/pisos/*`.

## 4. Plan de saneamiento en GSC (orden recomendado)

### Paso 1 — Confirmar técnica (una vez)

- [ ] `https://inmonest.com/robots.txt` incluye `Disallow: /pisos`.
- [ ] `curl -I https://inmonest.com/pisos/cualquier-id` → **308** a gestoría (no 404).
- [ ] Sitemap sin URLs `/pisos/` (inspeccionar XML o `scripts/audit-gestoria-sitemap.mjs`).
- [ ] Reenviar solo `https://inmonest.com/sitemap.xml` en GSC → Sitemaps.

### Paso 2 — Clasificar el export (mensual)

1. En cada fila de motivos con volumen (**robots.txt**, **redirección**, **sin indexar**, **404**), abrir el drilldown y **Exportar**.
2. Unir CSV en `scripts/gsc-coverage-urls.csv` (o pasar varios archivos al script).
3. Ejecutar `npm run gsc:resumen-cobertura` y anotar % `portal_fichas_pisos` vs `gestoria`.
4. **Automático (cuenta OAuth del repo):** `npm run gsc:sanear` envía los 5 sitemaps a GSC, refresca
   rendimiento, cruza inventario y escribe `scripts/seo/output/gsc-sanear-report.json`.
4. Para filas `gestoria` con 404 → `npm run gsc:audit` y corregir redirects en código.

### Paso 3 — Validaciones GSC (cuando el código ya está desplegado)

Solo en categorías **del sitio** (no en «Sistemas de Google»):

- **Página con redirección** → «Validar corrección» si todas van a destino 200 de gestoría.
- **404** → arreglar en producción → validar.
- **Noindex** → revisar lista; las de portal/checkout son OK; gestoría indexable no debe aparecer aquí.

No valides «Rastreada sin indexar» en bloque: Google decide caso a caso.

### Paso 4 — Retirada temporal (opcional, solo búsqueda)

GSC → **Retirada de URLs** → **Retirada temporal** → prefijo:

`https://inmonest.com/pisos/`

- Oculta resultados en Google **~6 meses**.
- **No borra** las filas del informe de Indexación al instante.
- Útil si aún aparecen fichas antiguas en SERP; no sustituye robots + 308.

### Paso 5 — Indexación (solo gestoría, cuota baja)

Usar `npm run gsc:export-prioridad` y `scripts/gestoria-urls-para-indexar.txt`. **No** gastar cuota en `/pisos/*`.

## 5. Qué NO hacer

- No indexar ni enlazar `/pisos` desde navegación, sitemap o blog.
- No quitar `Disallow: /pisos` «para que GSC cuadre».
- No interpretar las **~2.850 bloqueadas por robots** como fallo: es la huella del portal cerrado.
- No forzar el gráfico total a ~400; usad **Rendimiento filtrado** + **resumen por buckets**.

## 6. Documentos relacionados

- `docs/seo-indexacion.md` — robots, sitemaps, canónicas.
- `docs/seo-checklist.md` — rutina semanal.
- `scripts/seo/README-GSC.md` — OAuth y scripts.