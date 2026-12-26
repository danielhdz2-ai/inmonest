/**
 * Clasifica un export CSV de GSC (Indexación → Páginas) en buckets portal vs gestoría.
 *
 * Uso:
 *   npm run gsc:resumen-cobertura
 *   node scripts/seo/resumen-cobertura-gsc.mjs --csv scripts/gsc-coverage-urls.csv
 *   node scripts/seo/resumen-cobertura-gsc.mjs --csv a.csv --csv b.csv
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '../..')
const require = createRequire(import.meta.url)
const outJson = path.join(__dirname, 'output/gsc-cobertura-resumen.json')

const EMBUDO =
  /\/(alquiler-particulares|alquiler-sin-agencia|pisos-particulares-sin-comision|vender-piso)\/?$/

function pathFromUrl(url) {
  try {
    return new URL(url).pathname.replace(/\/$/, '') || '/'
  } catch {
    return url.replace('https://inmonest.com', '').replace(/\/$/, '') || '/'
  }
}

/** Bucket para separar ruido histórico del portal vs gestoría actual. */
export function bucketCoveragePath(path) {
  if (path === '/pisos' || path.startsWith('/pisos/')) return 'portal_fichas_pisos'
  if (path === '/publicar' || path.startsWith('/publicar')) return 'portal_publicar'
  if (path.startsWith('/api/') || path.startsWith('/mi-cuenta') || path.startsWith('/admin')) {
    return 'privado'
  }
  if (EMBUDO.test(path) || /\/[a-z0-9-]+\/pisos\/?$/.test(path)) return 'portal_embudo_ciudad'
  if (path.startsWith('/gestoria')) return 'gestoria'
  if (path.startsWith('/contratos-inmobiliarios')) return 'contratos_inmobiliarios'
  if (path.startsWith('/blog/')) return 'blog'
  if (/^\/[a-z0-9-]+\/(contrato-alquiler|contrato-arras)(\/|$)/.test(path)) {
    return 'ciudad_servicio'
  }
  if (path.startsWith('/barcelona/')) return 'barcelona_barrio'
  return 'otro'
}

function parseCsvRows(csv) {
  const lines = csv.trim().split(/\r?\n/)
  if (lines.length < 2) return []
  return lines.slice(1).flatMap((line) => {
    const comma = line.indexOf(',https://')
    if (comma === -1) return []
    const issue = line.slice(0, comma)
    const rest = line.slice(comma + 1)
    const parts = rest.split(',')
    const url = parts[0]
    if (!url.startsWith('https://')) return []
    return [{ issue, url }]
  })
}

function parseArgs() {
  const files = []
  for (let i = 2; i < process.argv.length; i++) {
    if (process.argv[i] === '--csv' && process.argv[i + 1]) {
      files.push(process.argv[++i])
      continue
    }
  }
  if (!files.length) {
    const def = path.join(root, 'scripts/gsc-coverage-urls.csv')
    if (fs.existsSync(def)) files.push(def)
  }
  return files.map((f) => path.isAbsolute(f) ? f : path.join(root, f))
}

const csvFiles = parseArgs()
if (!csvFiles.length) {
  console.error('No hay CSV. Exporta desde GSC → Indexación → Páginas y guarda en scripts/gsc-coverage-urls.csv')
  process.exit(1)
}

const byUrl = new Map()
for (const file of csvFiles) {
  if (!fs.existsSync(file)) {
    console.warn('Omitido (no existe):', file)
    continue
  }
  const rows = parseCsvRows(fs.readFileSync(file, 'utf8'))
  console.log(`📂 ${path.relative(root, file)}: ${rows.length} filas`)
  for (const row of rows) {
    const pathname = pathFromUrl(row.url)
    const prev = byUrl.get(row.url)
    if (!prev) byUrl.set(row.url, { ...row, path: pathname, bucket: bucketCoveragePath(pathname) })
    else if (row.issue.length > prev.issue.length) byUrl.set(row.url, { ...row, path: pathname, bucket: bucketCoveragePath(pathname) })
  }
}

const rows = [...byUrl.values()]
const byBucket = {}
const byIssue = {}
const byBucketIssue = {}

for (const row of rows) {
  byBucket[row.bucket] = (byBucket[row.bucket] ?? 0) + 1
  byIssue[row.issue] = (byIssue[row.issue] ?? 0) + 1
  const key = `${row.bucket}|${row.issue}`
  byBucketIssue[key] = (byBucketIssue[key] ?? 0) + 1
}

const portalNoise =
  (byBucket.portal_fichas_pisos ?? 0) +
  (byBucket.portal_publicar ?? 0) +
  (byBucket.portal_embudo_ciudad ?? 0)

const gestoriaCore =
  (byBucket.gestoria ?? 0) +
  (byBucket.contratos_inmobiliarios ?? 0) +
  (byBucket.ciudad_servicio ?? 0) +
  (byBucket.barcelona_barrio ?? 0) +
  (byBucket.blog ?? 0)

const report = {
  generadoEn: new Date().toISOString(),
  fuentes: csvFiles.map((f) => path.relative(root, f)),
  totalUrlsUnicas: rows.length,
  portalHistorico: portalNoise,
  nucleoGestoriaYMarketing: gestoriaCore,
  porBucket: Object.fromEntries(Object.entries(byBucket).sort((a, b) => b[1] - a[1])),
  porMotivoGsc: Object.fromEntries(Object.entries(byIssue).sort((a, b) => b[1] - a[1])),
  porBucketYMotivo: Object.fromEntries(
    Object.entries(byBucketIssue).sort((a, b) => b[1] - a[1]),
  ),
  nota:
    'portalHistorico = fichas /pisos + publicar + embudos ciudad; no es deuda SEO de gestoría. El CSV suele ser muestra parcial por motivo: exporta varios drilldowns.',
}

fs.mkdirSync(path.dirname(outJson), { recursive: true })
fs.writeFileSync(outJson, JSON.stringify(report, null, 2), 'utf8')

console.log('\n📊 RESUMEN COBERTURA GSC')
console.log('========================')
console.log('URLs únicas en export:', report.totalUrlsUnicas)
console.log('Ruido portal (histórico):', report.portalHistorico)
console.log('Núcleo gestoría/marketing:', report.nucleoGestoriaYMarketing)
console.log('\nPor bucket:')
Object.entries(report.porBucket).forEach(([k, v]) => console.log(`  ${k}: ${v}`))
console.log('\n→ JSON:', path.relative(root, outJson))