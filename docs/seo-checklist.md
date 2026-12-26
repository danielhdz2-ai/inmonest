# SEO — Checklist operativa (inmonest.com)

> Última revisión: diciembre 2026. Acompaña a `docs/seo-indexacion.md`.
> Objetivo: pasar de una web que Google rastrea sin indexar a **gestoría indexada con CTR**.

## 1. Google Search Console (semanal)

- [ ] **Rendimiento → Consultas**: filtrar marca vs. no marca (Inmonest / gestoría inmobiliaria).
- [ ] Revisar CTR de páginas con > 200 impresiones y CTR < 2 % → reescribir title/description (Bloque 3).
- [ ] **Cobertura**: no usar solo el total «Sin indexar» (~5k incluye `/pisos` histórico). Ver
      `docs/seo-sanear-gsc.md` y `npm run gsc:resumen-cobertura` tras exportar CSV de GSC.
- [ ] **Rendimiento** filtrado por URL que contiene `/gestoria/` (KPI real de negocio).
- [ ] **Sitemaps**: `/sitemap.xml` y los 4 sub-sitemaps en estado «Correcto».
- [ ] **Inspección de URL**: 5 landings de gestoría por semana; anotar estado y canónica elegida.
- [ ] **Core Web Vitals**: sin URLs «Pobres» en móvil.

## 2. GA4 + GTM (eventos)

En `GTM-57Q8NRVN` se empujan al `dataLayer` (solo con consentimiento de analítica):

| Evento | Cuándo | Parámetros |
| --- | --- | --- |
| `cta_solicitar_click` | clic en cualquier enlace `/gestoria/solicitar/*` | `link_url`, `link_text`, `page_path` |
| `cta_contratar_click` | clic en enlaces con texto «contratar» | `link_url`, `link_text`, `page_path` |
| `wa_click` | clic en WhatsApp (`wa.me`) | `wa_source`, `link_url`, `page_path` |
| `phone_click` | clic en `tel:` | `link_url`, `page_path` |
| `form_start` | primer campo rellenado en formulario de lead | `form_id`, `service_key` |
| `generate_lead` | envío del formulario de lead | `service_key`, `value`, `currency` |
| `begin_checkout` | redirección a Stripe | `service_key`, `value`, `currency`, `items` |
| `calculadora_uso` | primera interacción con calculadora (1×/sesión) | `calculadora` |
| `calculadora_slider_change` | movimiento de slider en calculadora | `calculadora` |
| `calculadora_ahorro_calculate` | resultado calculadora de ahorro | `precio_venta_eur`, `ahorro_eur` |
| `lead_captured` | email enviado desde calculadora de ahorro | `lead_source`, `lead_value` |

Configurar en GA4 como **conversiones**: `generate_lead`, `begin_checkout`, `wa_click`, `phone_click`,
`calculadora_ahorro_calculate`.

### UTMs internos (usar siempre al enlazar desde el blog, guías o emails a landings)

| Campaña | `utm_source` | `utm_medium` | Ejemplo |
| --- | --- | --- | --- |
| Blog → landing servicio | `blog` | `internal` | `/gestoria/contrato-alquiler?utm_source=blog&utm_medium=internal&utm_campaign=guia-lau` |
| Hub → landing ciudad (bloques destacados) | `hub` | `internal` | `...?utm_source=hub&utm_medium=internal&utm_campaign=ciudades` |
| Newsletter / email | `email` | `newsletter` | `...?utm_source=email&utm_medium=newsletter&utm_campaign=diciembre-2026` |
| WhatsApp saliente | `whatsapp` | `social` | `...?utm_source=whatsapp&utm_medium=social&utm_campaign=lau-arras` |

Nombre de campaña: `tema-mes` en minúsculas con guiones. No usar UTMs en enlaces internos de
navegación principal (canibalizan sesiones y ensucian GSC).

## 3. Bing Webmaster Tools

- [ ] Verificación `msvalidate.01` presente en `<head>` de todas las páginas (ya en `layout.tsx`).
- [ ] Importar sitemap index o enviar `/sitemap.xml`.
- [ ] Activar **IndexNow** si procede (ver skill `seo-bing`).

## 4. Marca (verificación mensual)

- [ ] Google muestre «Inmonest» como sitio de marca (sitelinks y knowledge panel básico).
- [ ] Favicon visible en móvil (≥ 48 px: `favicon.ico` 48×48, `favicon-32.png`, `icon-192x192.png`, `apple-icon.png`).
- [ ] NAP idéntico en web, Google Business Profile y redes: teléfono `745 02 28 62`
      (`+34 745 228 622`), email `hola@inmonest.com`, dirección `Calle de Mejía Lequerica, 42, Barcelona`.
- [ ] Páginas de confianza actualizadas: `/sobre-nosotros`, `/opiniones`, metodología de trabajo.
- [ ] JSON-LD `Organization` + `WebSite` sin errores en Rich Results Test (`OrganizationSchema.tsx`).

## 5. Publicación de una landing nueva (antes de desplegar)

1. `npx tsc --noEmit` sin errores.
2. Verificar `metadata` (title ≤ 60, description ≤ 155, canonical autorreferente).
3. Verificar que `isGestoriaPathIndexable(path)` es `true` y que la URL aparece en
   `/sitemap-gestoria.xml` tras el deploy.
4. Comprobar 200 en producción con `curl -I https://inmonest.com/<ruta>` (sin redirección, sin noindex).
5. Alta en GSC: solicitar indexación (cuota ≈ 10/día) solo tras 200 confirmado.
6. Añadir enlace desde al menos 2 páginas existentes (hub ciudad, hub servicio, blog).

## 6. Pedidos de indexación (GSC) — lote semanal

Usar el orden de prioridad de `scripts/seo/export-indexacion-prioridad.mjs` y
`scripts/gestoria-urls-para-indexar.txt`. Recordar: «solicitada» ≠ «indexada»; la cuota es baja.
