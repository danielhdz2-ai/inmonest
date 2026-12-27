/**
 * Falla el CI si alguna landing comercial del inventario llevaría noindex.
 * Ejecutar tras cambios en sitemap-crawl-budget o LANDINGS_POR_CIUDAD.
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

// Compilar vía tsx en CI; en local: npx tsx scripts/seo/verify-gestoria-indexable.mjs
const { LANDINGS_POR_CIUDAD } = require('../../src/lib/gestoria-ciudades-inventario.ts')
const { getGestoriaUrlsParaIndexar } = require('../../src/lib/gestoria-indexar-urls.ts')
const {
  shouldIncludePathInSitemap,
  isGestoriaLandingPathIndexable,
} = require('../../src/lib/sitemap-crawl-budget.ts')
const { isGestoriaPathIndexable } = require('../../src/lib/gestoria-indexacion-tier.ts')

const landingPaths = LANDINGS_POR_CIUDAD.flatMap((l) => l.ciudades.map((c) => l.href(c)))
const gestoriaPaths = getGestoriaUrlsParaIndexar()

const all = [...new Set([...landingPaths, ...gestoriaPaths])]
const blocked = all.filter((path) => !shouldIncludePathInSitemap(path) || !isGestoriaPathIndexable(path))

if (blocked.length) {
  console.error(`❌ ${blocked.length} rutas gestoría/contrato bloqueadas para indexación:`)
  blocked.slice(0, 40).forEach((p) => console.error(`  - ${p}`))
  if (blocked.length > 40) console.error(`  … y ${blocked.length - 40} más`)
  process.exit(1)
}

const sample = landingPaths.filter((p) => p.startsWith('/gestoria/') && p.split('/').length > 3)
const notInSet = sample.filter((p) => !isGestoriaLandingPathIndexable(p))
if (notInSet.length) {
  console.error(`❌ ${notInSet.length} landings /gestoria/.../ciudad fuera del set indexable`)
  notInSet.slice(0, 20).forEach((p) => console.error(`  - ${p}`))
  process.exit(1)
}

console.log(`✅ ${all.length} rutas gestoría/contratos pasan shouldIncludePathInSitemap + isGestoriaPathIndexable`)