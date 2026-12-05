#!/usr/bin/env node
/**
 * Evita regresiones que disparan ISR/CPU en Vercel Hobby.
 * - revalidate en marketing >= 7 días (604800)
 * - marketing sin force-dynamic
 * - cualquier generateStaticParams en marketing → dynamicParams false
 * - barcelona/[barrio] usa barcelonaBarrioStaticParams + dynamicParams false
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const APP = join(ROOT, 'src', 'app')
const MIN_REVALIDATE_SEC = 604_800

const SKIP_DIR = /(?:^|\/)(api|mi-cuenta|admin|\(auth\)|auth|turbo|debug-session|resena|pisos)(?:\/|$)/
const MARKETING_FILE = /(?:^|\/)src\/app\//

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, acc)
    else if (/(page|layout|route)\.(tsx|ts)$/.test(name)) acc.push(p)
  }
  return acc
}

function isMarketingRel(rel) {
  const norm = rel.replace(/\\/g, '/')
  if (!MARKETING_FILE.test(norm)) return false
  const afterApp = norm.split('src/app/')[1] ?? ''
  return !SKIP_DIR.test(afterApp)
}

const files = walk(APP)
let failed = false

for (const file of files) {
  const rel = relative(ROOT, file)
  if (!isMarketingRel(rel)) continue

  const src = readFileSync(file, 'utf8')
  const srcNoComments = src.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')
  const relPosix = rel.replace(/\\/g, '/')

  if (/export\s+const\s+dynamic\s*=\s*['"]force-dynamic['"]/.test(srcNoComments)) {
    failed = true
    console.error(`❌ force-dynamic en marketing: ${relPosix}`)
  }

  const revalMatch = src.match(/export\s+const\s+revalidate\s*=\s*([\d_]+)/)
  if (revalMatch) {
    const n = Number(revalMatch[1].replace(/_/g, ''))
    if (n > 0 && n < MIN_REVALIDATE_SEC) {
      failed = true
      console.error(
        `❌ revalidate=${n} (< ${MIN_REVALIDATE_SEC}s) en ${relPosix}`,
      )
    }
  }
}

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  if (!isMarketingRel(rel)) continue
  const src = readFileSync(file, 'utf8')
  const hasStaticParams = /export\s+function\s+generateStaticParams/.test(src)
  if (!hasStaticParams) continue
  if (!/export\s+const\s+dynamicParams\s*=\s*false/.test(src)) {
    failed = true
    console.error(`❌ generateStaticParams sin dynamicParams=false: ${rel}`)
  }
}

const bcnBarrioPages = files.filter((f) =>
  /barcelona[/\\][^/\\]+[/\\]\[barrio\][/\\]page\.tsx$/.test(f.replace(/\\/g, '/')),
)

for (const file of bcnBarrioPages) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  const src = readFileSync(file, 'utf8')
  if (!/barcelonaBarrioStaticParams/.test(src)) {
    failed = true
    console.error(`❌ Falta barcelonaBarrioStaticParams en ${rel}`)
  }
  if (!/export\s+const\s+dynamicParams\s*=\s*false/.test(src)) {
    failed = true
    console.error(`❌ Falta dynamicParams = false en ${rel}`)
  }
}

if (failed) {
  console.error('\nCorrige antes de merge/deploy (ver docs/VERCEL_CONSUMO_SANEAR.md).')
  process.exit(1)
}

console.log('✅ audit-vercel-isr: OK (marketing ISR + barrios BCN pregen)')
process.exit(0)