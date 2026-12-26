/**
 * Rutina de saneamiento GSC: sitemaps, rendimiento, inventario gestoría, IndexNow.
 *
 *   npm run gsc:sanear
 *   npm run gsc:sanear -- --skip-fetch
 *
 * Requiere token OAuth (npm run gsc:auth) con scope webmasters (lectura + envío sitemaps).
 * IndexNow opcional: INDEXNOW_KEY en .env.local
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { config as loadDotenv } from 'dotenv'
import { spawnSync } from 'child_process'
import {
  DEFAULT_GSC_SITE,
  getAuthenticatedClient,
  getSearchConsole,
  resolveSiteUrl,
  siteFromEnv,
} from './gsc-client'
import { SITE_URL } from '../../src/lib/gestoria-indexar-urls'

const dir = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(dir, '../..')
loadDotenv({ path: path.join(root, '.env.local') })

const OUT = path.join(dir, 'output/gsc-sanear-report.json')

const SITEMAP_FEEDS = [
  '/sitemap.xml',
  '/sitemap-gestoria.xml',
  '/sitemap-ciudades.xml',
  '/sitemap-blog.xml',
  '/sitemap-estaticas.xml',
] as const

function runNpm(script: string): { ok: boolean; output: string } {
  const r = spawnSync('npm', ['run', script], {
    cwd: root,
    shell: true,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  })
  return { ok: r.status === 0, output: (r.stdout ?? '') + (r.stderr ?? '') }
}

async function submitSitemaps(siteUrl: string) {
  const auth = await getAuthenticatedClient()
  const sc = getSearchConsole(auth)
  const submitted: { feedpath: string; ok: boolean; error?: string }[] = []

  for (const feed of SITEMAP_FEEDS) {
    const feedpath = feed.startsWith('http') ? feed : `https://inmonest.com${feed}`
    try {
      await sc.sitemaps.submit({ siteUrl, feedpath })
      submitted.push({ feedpath, ok: true })
      console.log(`   ✅ Sitemap enviado: ${feedpath}`)
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      submitted.push({ feedpath, ok: false, error: msg.slice(0, 200) })
      console.log(`   ⚠️  ${feedpath}: ${msg.slice(0, 120)}`)
    }
  }

  const { data } = await sc.sitemaps.list({ siteUrl })
  const entries = (data.sitemap ?? []).map((s) => ({
    path: s.path,
    lastSubmitted: s.lastSubmitted,
    lastDownloaded: s.lastDownloaded,
    isPending: s.isPending,
    warnings: s.warnings,
    errors: s.errors,
  }))

  return { submitted, listed: entries }
}

async function submitIndexNowPendientes(): Promise<{ sent: boolean; count: number }> {
  const listaPath = path.join(root, 'scripts/gestoria-sin-indexar.txt')
  if (!fs.existsSync(listaPath)) return { sent: false, count: 0 }

  const urls = fs
    .readFileSync(listaPath, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('https://'))
    .slice(0, 100)

  const key = process.env.INDEXNOW_KEY?.trim()
  if (!key || !urls.length) {
    return { sent: false, count: 0 }
  }

  const body = {
    host: 'inmonest.com',
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList: urls,
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  })

  console.log(`   IndexNow: ${res.status} (${urls.length} URLs)`)
  return { sent: res.ok, count: urls.length }
}

async function main() {
  const skipFetch = process.argv.includes('--skip-fetch')
  console.log('\n🧹 GSC — Saneamiento inmonest.com\n')

  const sitemap = await submitSitemaps(await resolveSiteUrl(await getAuthenticatedClient(), siteFromEnv() ?? DEFAULT_GSC_SITE))

  const steps: { step: string; ok: boolean }[] = []

  if (!skipFetch) {
    console.log('\n📈 Rendimiento (28d página + query)…')
    steps.push({ step: 'gsc:fetch page', ok: runNpm('gsc:fetch').ok })
    steps.push({ step: 'gsc:fetch queries', ok: runNpm('gsc:fetch:queries').ok })
    steps.push({ step: 'gsc:gestoria:analyze', ok: runNpm('gsc:gestoria:analyze').ok })
  }

  console.log('\n📋 Inventario gestoría vs export CSV…')
  steps.push({ step: 'gsc:indexacion', ok: runNpm('gsc:indexacion').ok })
  steps.push({ step: 'gsc:resumen-cobertura', ok: runNpm('gsc:resumen-cobertura').ok })
  steps.push({ step: 'gsc:export-prioridad', ok: runNpm('gsc:export-prioridad').ok })

  console.log('\n📡 IndexNow (pendientes)…')
  const indexNow = await submitIndexNowPendientes()

  const report = {
    generadoEn: new Date().toISOString(),
    siteUrl: await resolveSiteUrl(await getAuthenticatedClient(), siteFromEnv() ?? DEFAULT_GSC_SITE),
    sitemaps: sitemap,
    steps,
    indexNow,
    notaUiManual:
      'La retirada temporal del prefijo https://inmonest.com/pisos/ solo está en la UI de GSC (no hay API). Ver docs/seo-sanear-gsc.md paso 4.',
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2), 'utf8')
  console.log(`\n✅ Informe: ${path.relative(root, OUT)}\n`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})