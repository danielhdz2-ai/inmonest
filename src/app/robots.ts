import { MetadataRoute } from 'next'

const BASE_URL = 'https://inmonest.com'

/** Rutas privadas o sin valor SEO: no rastrear. El resto del sitio público queda abierto. */
const PUBLIC_DISALLOW = [
  '/api/img-proxy',
  '/pisos',
  '/publicar-anuncio',
  '/publicar',
  '/api/',
  '/mi-cuenta/',
  '/mis-documentos',
  '/login',
  '/registro',
  '/auth/',
  '/admin/',
  '/gestoria/ciudades',
  '/gestoria/gracias',
  '/gestoria/error',
  '/gestoria/carga-documentos',
  '/publicar/',
  '/debug/',
  '/gestoria-indexacion-report.json',
  '/urls-prioritarias.txt',
  '/urls-prioritarias.csv',
]

/** Crawlers de búsqueda e IA: acceso explícito al contenido de marketing/gestoría. */
const AI_AND_SEARCH_AGENTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'cohere-ai',
  'meta-externalagent',
  'Amazonbot',
  'FacebookBot',
  'Bytespider',
] as const

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_AND_SEARCH_AGENTS.map((userAgent) => ({
        userAgent,
        allow: '/' as const,
        disallow: PUBLIC_DISALLOW,
      })),
      {
        userAgent: '*',
        allow: ['/'],
        disallow: PUBLIC_DISALLOW,
      },
    ],
    // Sitemap index + 4 sub-sitemaps por tipo (ver docs/seo-indexacion.md)
    sitemap: [
      `${BASE_URL}/sitemap.xml`,
      `${BASE_URL}/sitemap-gestoria.xml`,
      `${BASE_URL}/sitemap-ciudades.xml`,
      `${BASE_URL}/sitemap-blog.xml`,
      `${BASE_URL}/sitemap-estaticas.xml`,
    ],
  }
}