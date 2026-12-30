import JsonLd from '@/components/JsonLd'
import { SEO_ENHANCE_TITLE } from '@/lib/seo-landing-enhancement'

export function getSeoEnhance(path: string) {
  return SEO_ENHANCE_TITLE[path]
}

/**
 * Bloque diferencial de landing (normativa local, qué revisamos, FAQ) + schema FAQPage.
 * Pensado para landings de ciudad × servicio con contenido duplicado: el texto visible
 * sale del mismo objeto que el schema, así el marcado coincide siempre con el contenido.
 */
export default function SeoLandingEnhanceBlock({ path }: { path: string }) {
  const data = SEO_ENHANCE_TITLE[path]
  if (!data) return null

  const hasFaqs = data.faqs.length > 0
  const faqSchema = hasFaqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null

  return (
    <section
      className="bg-gray-50 border-t border-gray-200 py-14"
      aria-label="Información local y preguntas frecuentes"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {faqSchema ? <JsonLd schema={faqSchema} /> : null}

        {data.intro?.length ? (
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              {data.ciudad ? `Gestoría inmobiliaria en ${data.ciudad}` : 'Información clave antes de contratar'}
            </h2>
            <div className="space-y-3 text-gray-700 leading-relaxed">
              {data.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        ) : null}

        {data.bullets?.length ? (
          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {data.bullets.map((b) => (
              <div key={b.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{b.label}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        ) : null}

        {hasFaqs ? (
          <>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
            <div className="space-y-3">
              {data.faqs.map((f) => (
                <details key={f.q} className="bg-white border border-gray-200 rounded-lg p-5 group">
                  <summary className="font-bold text-gray-900 cursor-pointer list-none">{f.q}</summary>
                  <p className="text-sm text-gray-700 mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}
