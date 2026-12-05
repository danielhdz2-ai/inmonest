import type { NextResponse } from 'next/server'
import { REVALIDATE_MARKETING_SEC } from '@/lib/vercel-isr-config'

/** Cache compartida edge (Vercel + futuro proxy Cloudflare). */
const SHARED =
  `public, s-maxage=${REVALIDATE_MARKETING_SEC}, stale-while-revalidate=${REVALIDATE_MARKETING_SEC}`

/** Ráfagas absorbidas en Cloudflare sin tocar origen (TTL corto). */
const CF_BURST = 'public, max-age=120'

const BYPASS_PREFIXES = [
  '/api/',
  '/mi-cuenta',
  '/admin',
  '/mis-documentos',
  '/login',
  '/registro',
  '/debug-session',
] as const

export function isMarketingCdnCacheablePath(pathname: string, method: string): boolean {
  if (method !== 'GET' && method !== 'HEAD') return false
  return !BYPASS_PREFIXES.some((p) => pathname === p || pathname.startsWith(p))
}

export function applyMarketingCdnHeaders(
  response: NextResponse,
  options?: { noindex?: boolean },
): void {
  response.headers.set('Cache-Control', SHARED)
  response.headers.set('CDN-Cache-Control', SHARED)
  response.headers.set('Vercel-CDN-Cache-Control', SHARED)
  response.headers.set('Cloudflare-CDN-Cache-Control', CF_BURST)
  if (options?.noindex) {
    response.headers.set('X-Robots-Tag', 'noindex, follow')
  }
}