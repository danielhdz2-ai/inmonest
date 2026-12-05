import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import {
  authedApiLimit,
  authLimit,
  publishLimit,
  contactLimit,
  gestoriaLimit,
  ownerLeadsLimit,
  getIP,
  applyRateLimit,
} from '@/lib/rate-limit'
import {
  GESTORIA_ALQUILER_HUB,
  GESTORIA_ALQUILER_SOLICITAR,
  isPortalListingApi,
  PORTAL_CLOSED_REDIRECTS,
} from '@/lib/portal-closed'
import { resolvePortalEmbudoRedirect } from '@/lib/portal-embudo-redirects'
import { shouldIncludePathInSitemap } from '@/lib/sitemap-crawl-budget'
import {
  applyMarketingCdnHeaders,
  isMarketingCdnCacheablePath,
} from '@/lib/marketing-cdn-headers'

function withCrawlBudgetHeaders(
  request: NextRequest,
  response: NextResponse,
): NextResponse {
  const { pathname } = request.nextUrl
  if (!isMarketingCdnCacheablePath(pathname, request.method)) return response

  const noindex = !shouldIncludePathInSitemap(pathname)
  applyMarketingCdnHeaders(response, noindex ? { noindex: true } : undefined)
  return response
}

export async function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0]?.toLowerCase()
  if (host === 'www.inmonest.com') {
    const dest = request.nextUrl.clone()
    dest.hostname = 'inmonest.com'
    dest.protocol = 'https:'
    return NextResponse.redirect(dest, 308)
  }

  const { pathname } = request.nextUrl

  const userAgent = request.headers.get('user-agent') || ''
  const blockedBots = [
    'GPTBot', 'ChatGPT-User', 'CCBot', 'anthropic-ai', 'Claude-Web', 'ClaudeBot',
    'cohere-ai', 'Omgilibot', 'Omgili', 'FacebookBot', 'Bytespider',
    'PetalBot', 'SemrushBot', 'AhrefsBot', 'DotBot', 'MJ12bot',
    'BLEXBot', 'DataForSeoBot', 'Google-Extended', 'Applebot-Extended',
    'meta-externalagent', 'ImagesiftBot', 'Timpibot', 'Scrapy',
    'AwarioBot', 'SeekportBot', 'ZoominfoBot', 'serpstatbot',
    'YandexBot', 'Baiduspider', 'Amazonbot', 'Diffbot', 'YouBot',
    'FriendlyCrawler', 'MauiBot', 'PerplexityBot', 'Quora-Bot',
    'SiteAuditBot', 'VelenPublicWebCrawler', 'YisouSpider',
    'Sogou', 'Exabot', 'MegaIndex', 'rogerbot', 'ltx71', 'Pinterestbot',
    'archive.org_bot', 'ia_archiver', 'BUbiNG', 'linkdexbot', 'SeznamBot',
  ]

  if (blockedBots.some((bot) => userAgent.includes(bot))) {
    return new NextResponse('Bot not allowed', { status: 403 })
  }

  if (isPortalListingApi(pathname)) {
    return NextResponse.json({ error: 'Portal de anuncios desactivado' }, { status: 410 })
  }

  if (pathname === '/api/sitemap') {
    const url = request.nextUrl.clone()
    url.pathname = '/sitemap.xml'
    url.search = ''
    return NextResponse.redirect(url, 308)
  }

  const portalDest = PORTAL_CLOSED_REDIRECTS[pathname]
  if (portalDest) {
    const url = request.nextUrl.clone()
    url.pathname = portalDest
    url.search = ''
    return NextResponse.redirect(url, 308)
  }
  if (pathname === '/pisos' || pathname.startsWith('/pisos/')) {
    const url = request.nextUrl.clone()
    url.pathname = GESTORIA_ALQUILER_HUB
    url.search = ''
    return NextResponse.redirect(url, 308)
  }

  const portalEmbudoDest = resolvePortalEmbudoRedirect(pathname)
  if (portalEmbudoDest) {
    const url = request.nextUrl.clone()
    url.pathname = portalEmbudoDest
    url.search = ''
    return NextResponse.redirect(url, 308)
  }
  if (
    pathname === '/publicar-anuncio' ||
    pathname === '/publicar' ||
    pathname.startsWith('/publicar/')
  ) {
    const url = request.nextUrl.clone()
    url.pathname = GESTORIA_ALQUILER_SOLICITAR
    url.search = ''
    return NextResponse.redirect(url, 308)
  }
  // Mi cuenta = solo panel de gestoría (/mi-cuenta/contratos)
  if (pathname.startsWith('/mi-cuenta')) {
    const isGestoriaPanel =
      pathname === '/mi-cuenta/contratos' || pathname.startsWith('/mi-cuenta/contratos/')
    if (!isGestoriaPanel) {
      const url = request.nextUrl.clone()
      url.pathname = '/mi-cuenta/contratos'
      url.search =
        pathname === '/mi-cuenta/perfil' || pathname.startsWith('/mi-cuenta/perfil/')
          ? '?v=configuracion'
          : ''
      return NextResponse.redirect(url, 308)
    }
  }

  // ── 0.5 NORMALIZACIÓN DE URLs Y CANÓNICAS ALTERNATIVAS ────────────────────
  
  // Eliminar trailing slash (excepto para root /)
  if (pathname !== '/' && pathname.endsWith('/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(0, -1)
    return NextResponse.redirect(url, 308) // Permanent redirect
  }

  // URLs con parámetros duplicados → Redirigir a canónica sin parámetros
  // Esto soluciona el problema de Google indexando URLs con ?ciudad=, ?tipo=, etc.
  const searchParams = request.nextUrl.searchParams
  const problematicParams = ['ciudad', 'tipo', 'page', 'sort', 'utm_source', 'utm_medium', 'utm_campaign', 'fbclid', 'gclid']
  
  const hasProblematicParams = problematicParams.some(param => searchParams.has(param))
  const isApiRoute = pathname.startsWith('/api/')
  
  if (hasProblematicParams && !isApiRoute) {
    const url = request.nextUrl.clone()
    // Limpiar todos los parámetros problemáticos
    problematicParams.forEach(param => url.searchParams.delete(param))
    
    // Solo redirigir si efectivamente eliminamos parámetros
    if (url.search !== request.nextUrl.search) {
      return NextResponse.redirect(url, 301) // Permanent redirect
    }
  }

  // Enlaces cortos → formulario de reseña Google (/resena)
  if (pathname === '/reseña' || pathname === '/dejar-resena' || pathname === '/review') {
    const url = request.nextUrl.clone()
    url.pathname = '/resena'
    return NextResponse.redirect(url, 308)
  }

  // URLs basura rastreadas por bots (GSC: /$, /&)
  if (pathname === '/$' || pathname === '/&') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return NextResponse.redirect(url, 301)
  }

  const needsPhoneJunkRedirects =
    pathname.includes('34745022862') || /\/\d{9,}/.test(pathname) || /%2B3474/i.test(pathname)
  const decodedPath = needsPhoneJunkRedirects ? decodeURIComponent(pathname) : pathname

  if (needsPhoneJunkRedirects) {
  const gestoriaPhoneSlug = decodedPath.match(/^\/([a-z0-9-]+)\/\+34745022862\/?$/)
  if (gestoriaPhoneSlug) {
    const url = request.nextUrl.clone()
    url.pathname = `/gestoria/${gestoriaPhoneSlug[1]}`
    return NextResponse.redirect(url, 301)
  }
  const malformedCityPhone = decodedPath.match(/^\/([a-z0-9-]+)\/\s*(\d{9,12})\/?$/)
  if (malformedCityPhone) {
    const url = request.nextUrl.clone()
    url.pathname = `/${malformedCityPhone[1]}/contrato-alquiler`
    return NextResponse.redirect(url, 301)
  }

  // Teléfono pegado a slug gestoría (GSC: /gestoria/prestamo-particulares/ 34745022862)
  const gestoriaServicePhone = decodedPath.match(/^\/gestoria\/([a-z0-9-]+)\/(?:\+)?34745022862\/?$/)
  if (gestoriaServicePhone) {
    const url = request.nextUrl.clone()
    url.pathname = `/gestoria/${gestoriaServicePhone[1]}`
    return NextResponse.redirect(url, 301)
  }
  const gestoriaJunkPhone = decodedPath.match(/^\/gestoria\/([a-z0-9-]+)\/\s*(\d{9,12})\/?$/)
  if (gestoriaJunkPhone) {
    const url = request.nextUrl.clone()
    url.pathname = `/gestoria/${gestoriaJunkPhone[1]}`
    return NextResponse.redirect(url, 301)
  }
  if (decodedPath.match(/^\/gestoria\/\s*(\d{9,12})\/?$/)) {
    const url = request.nextUrl.clone()
    url.pathname = '/gestoria'
    url.search = ''
    return NextResponse.redirect(url, 301)
  }
  if (decodedPath.match(/^\/\s*(\d{9,12})\/?$/)) {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return NextResponse.redirect(url, 301)
  }
  }

  // ── 1. RATE LIMITING (primero para evitar spam) ───────────────────────────

  const ip = getIP(request)
  const authHeader = request.headers.get('authorization')
  const identifier = authHeader ? `user:${authHeader.split(' ')[1]?.slice(0, 10)}` : `ip:${ip}`

  // Auth endpoints (login, registro, magic link)
  // Solo aplica rate limit a POST/PUT — las visitas de página (GET) no cuentan
  if (
    (pathname.startsWith('/api/auth') || pathname.match(/\/(login|registro)/)) &&
    request.method !== 'GET'
  ) {
    const rateLimitResponse = await applyRateLimit(authLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // Publicar anuncios
  if (pathname === '/api/publicar') {
    const rateLimitResponse = await applyRateLimit(publishLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // Formularios de contacto
  if (
    pathname.includes('/contact') ||
    pathname.includes('/contacto') ||
    pathname.match(/\/api\/listings\/[^/]+\/contact/) ||
    pathname === '/api/lead-magnet/calculadora'
  ) {
    const rateLimitResponse = await applyRateLimit(contactLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // Formularios de gestoría (solicitudes y checkout)
  if (
    pathname === '/api/gestoria/solicitar' ||
    pathname === '/api/gestoria/lead' ||
    pathname === '/api/gestoria/checkout'
  ) {
    const rateLimitResponse = await applyRateLimit(gestoriaLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // Leads de propietarios
  if (pathname === '/api/owner-leads') {
    const rateLimitResponse = await applyRateLimit(ownerLeadsLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // APIs autenticadas (mensajes, favoritos, alertas, perfil)
  if (
    pathname.startsWith('/api/mensajes') ||
    pathname.startsWith('/api/favoritos') ||
    pathname.startsWith('/api/alertas') ||
    pathname.startsWith('/api/perfil')
  ) {
    const rateLimitResponse = await applyRateLimit(authedApiLimit, identifier, request)
    if (rateLimitResponse) return rateLimitResponse
  }

  // ── 2. SUPABASE AUTH + PROTECCIÓN DE RUTAS ────────────────────────────────
  //
  // Solo verificamos sesión en rutas protegidas. En páginas públicas (/pisos, /gestoria…)
  // evitamos una llamada a Supabase en cada request (gran mejora de TTFB).

  const protectedPaths = ['/mi-cuenta', '/publicar', '/admin', '/mis-documentos']
  const needsAuthCheck = protectedPaths.some((p) => pathname.startsWith(p))

  if (!needsAuthCheck) {
    return withCrawlBudgetHeaders(request, NextResponse.next({ request }))
  }

  let supabaseResponse = NextResponse.next({ request })

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value)
            )
            supabaseResponse = NextResponse.next({ request })
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    // Refresca la sesión sin bloquear rutas públicas, con timeout de seguridad
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('supabase auth timeout')), 4000)
    )
    const { data: { user } } = await Promise.race([
      supabase.auth.getUser(),
      timeout,
    ])

    // Proteger /mi-cuenta y /publicar — redirigir a login si no autenticado
    const publicPaths = ['/publicar-anuncio']
    const isProtected =
      protectedPaths.some((p) => pathname.startsWith(p)) &&
      !publicPaths.some((p) => pathname.startsWith(p))

    if (isProtected && !user) {
      const url = request.nextUrl.clone()
      const returnTo = `${pathname}${request.nextUrl.search}`
      url.pathname = '/login'
      url.search = ''
      url.searchParams.set('next', returnTo)
      return NextResponse.redirect(url)
    }
  } catch (err) {
    // No tumbamos la petición por un fallo puntual de Supabase: dejamos pasar.
    // Las páginas de /mi-cuenta y /admin verifican la sesión por su cuenta.
    console.error('[middleware] auth check failed, allowing request through:', err)
  }

  return withCrawlBudgetHeaders(request, supabaseResponse)
}

// ── CONFIGURACIÓN ──────────────────────────────────────────────────────────

export const config = {
  matcher: [
    /*
     * Match todas las rutas excepto:
     * - _next/static (archivos estáticos)
     * - _next/image (optimización de imágenes)
     * - favicon.ico
     * - public folder
     */
    '/((?!_next/static|_next/image|_next/data|favicon.ico|sw\\.js|sitemap\\.xml|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|jfif|gif|webp|avif|ico|woff2?|txt|xml|mp4|webm|json)$).*)',
  ],
}
