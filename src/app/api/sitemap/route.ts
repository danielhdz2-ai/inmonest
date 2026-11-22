import { NextResponse } from 'next/server'
/** 7 días — ver src/lib/vercel-isr-config.ts */
export const revalidate = 604_800

/** Legacy: antes servía miles de /pisos/* — ahora redirige al sitemap de gestoría. */
export async function GET(request: Request) {
  const url = new URL('/sitemap.xml', request.url)
  return NextResponse.redirect(url, 308)
}
