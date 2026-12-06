/**
 * Audita URLs de landings (sitemap + indexación + configs BCN barrio) en producción.
 * Uso: npx tsx scripts/audit-landings-live.mts [--base https://inmonest.com]
 */
import { collectIndexableMarketingPaths } from '../src/lib/sitemap-inventario.ts'
import {
  GESTORIA_INDEXAR_PRIORIDAD_ALTA,
  GESTORIA_INDEXAR_PRIORIDAD_MEDIA,
} from '../src/lib/gestoria-indexar-urls.ts'
import { getBarcelonaHabitacionBarrioPaths } from '../src/lib/barcelona-alquiler-habitacion-barrios.ts'
import { getBarcelonaAlquilerBarrioPaths } from '../src/lib/barcelona-contrato-alquiler-barrios.ts'
import { getBarcelonaArrasBarrioPaths } from '../src/lib/barcelona-contrato-arras-barrios.ts'
import { getBarcelonaTemporadaBarrioPaths } from '../src/lib/barcelona-alquiler-temporada-barrios.ts'
import { getBarcelonaVentaCompletaBarrioPaths } from '../src/lib/barcelona-venta-completa-barrios.ts'
import { getBarcelonaCompraCompletaBarrioPaths } from '../src/lib/barcelona-compra-completa-barrios.ts'
import { getBarcelonaPackArrasDocumentalBarrioPaths } from '../src/lib/barcelona-pack-arras-documental-barrios.ts'
import { SITEMAP_BCN_BARRIOS } from '../src/lib/sitemap-crawl-budget.ts'

const baseArg = process.argv.find((a) => a.startsWith('--base='))
const BASE = baseArg?.slice('--base='.length) ?? 'https://inmonest.com'

async function main() {
  const sitemapPaths = collectIndexableMarketingPaths()
  const paths = new Set<string>([
    ...sitemapPaths,
    ...GESTORIA_INDEXAR_PRIORIDAD_ALTA,
    ...GESTORIA_INDEXAR_PRIORIDAD_MEDIA,
    ...getBarcelonaHabitacionBarrioPaths(),
    ...getBarcelonaAlquilerBarrioPaths(),
    ...getBarcelonaArrasBarrioPaths(),
    ...getBarcelonaTemporadaBarrioPaths(),
    ...getBarcelonaVentaCompletaBarrioPaths(),
    ...getBarcelonaCompraCompletaBarrioPaths(),
    ...getBarcelonaPackArrasDocumentalBarrioPaths(),
  ])

  async function check(path: string) {
    const url = `${BASE}${path}`
    try {
      const res = await fetch(url, {
        redirect: 'manual',
        headers: { 'User-Agent': 'Inmonest-Landing-Audit/1.0' },
      })
      return { path, status: res.status }
    } catch (e) {
      return { path, status: -1, err: String(e) }
    }
  }

  const list = [...paths].sort()
  const CONC = 20
  const results: { path: string; status: number }[] = []
  for (let i = 0; i < list.length; i += CONC) {
    const batch = list.slice(i, i + CONC)
    results.push(...(await Promise.all(batch.map(check))))
  }

  const sitemapSet = new Set(sitemapPaths)
  const bad = results.filter((r) => r.status !== 200)
  const badSitemap = bad.filter((r) => sitemapSet.has(r.path))
  const badIndexOnly = bad.filter((r) => !sitemapSet.has(r.path))

  console.log(`Base: ${BASE}`)
  console.log(`Checked: ${results.length} URLs`)
  console.log(`OK 200: ${results.length - bad.length}`)
  console.log(`Non-200 total: ${bad.length}`)
  console.log(`Non-200 IN sitemap (${sitemapPaths.length} total): ${badSitemap.length}`)
  for (const r of badSitemap) console.log(`  [sitemap] ${r.status}\t${r.path}`)
  console.log(`Non-200 index/config (not in sitemap): ${badIndexOnly.length}`)
  for (const r of badIndexOnly) console.log(`  [other] ${r.status}\t${r.path}`)

  const bcnBarrio404 = badIndexOnly.filter((r) => /^\/barcelona\/[^/]+\/[^/]+$/.test(r.path))
  const extraBarrios = new Set(
    bcnBarrio404.map((r) => r.path.match(/^\/barcelona\/[^/]+\/([^/]+)$/)![1]),
  )
  const missingFromBuild = [...extraBarrios].filter((b) => !SITEMAP_BCN_BARRIOS.has(b))
  if (missingFromBuild.length) {
    console.log('\nBarrios con contenido pero sin build estático (dynamicParams:false):')
    console.log(missingFromBuild.sort().join(', '))
  }

  process.exit(badSitemap.length > 0 ? 1 : 0)
}

main()