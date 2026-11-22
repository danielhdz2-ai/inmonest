/**
 * Tiempos de revalidación ISR — landings SEO (contenido estático entre deploys).
 * Objetivo: reducir ISR writes / Fluid CPU en Vercel Hobby sin crons.
 */
export const REVALIDATE_MARKETING_SEC = 2_592_000 // 30 días
export const REVALIDATE_SITEMAP_SEC = 604_800 // 7 días