import Image from 'next/image'
import Link from 'next/link'
import { GESTORIA_PHONE_DISPLAY, GESTORIA_PHONE_HREF, GESTORIA_PHONE_WA } from '@/lib/gestoria-contact'

type BlogContactoBannerProps = {
  eyebrow: string
  title: string
  description: string
  message: string
  imageSrc: string
  imageAlt: string
  imagePosition?: 'left' | 'right'
}

/** Banner de contacto para artículos del blog: WhatsApp, llamada y catálogo. */
export function BlogContactoBanner({
  eyebrow,
  title,
  description,
  message,
  imageSrc,
  imageAlt,
  imagePosition = 'left',
}: BlogContactoBannerProps) {
  const waHref = `https://wa.me/${GESTORIA_PHONE_WA}?text=${encodeURIComponent(message)}`

  return (
    <aside className="not-prose my-10 rounded-3xl border-2 border-gold-400 bg-gradient-to-br from-cream-50 via-white to-gold-50 overflow-hidden shadow-md">
      <div
        className={`grid grid-cols-1 sm:grid-cols-[minmax(0,220px)_1fr] ${
          imagePosition === 'right' ? 'sm:grid-cols-[1fr_minmax(0,220px)]' : ''
        }`}
      >
        <div className={`relative min-h-[180px] bg-gray-100 ${imagePosition === 'right' ? 'sm:order-2' : ''}`}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 640px) 100vw, 220px"
          />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gold-700 mb-2">{eyebrow}</p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug mb-2">{title}</h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5">{description}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              Contactar por WhatsApp
            </a>
            <a
              href={GESTORIA_PHONE_HREF}
              className="inline-flex items-center justify-center rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-gray-900 hover:bg-gold-600 transition-colors"
            >
              Llamar — {GESTORIA_PHONE_DISPLAY}
            </a>
            <Link
              href="/gestoria"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
            >
              Ver servicios y precios
            </Link>
          </div>
        </div>
      </div>
    </aside>
  )
}
