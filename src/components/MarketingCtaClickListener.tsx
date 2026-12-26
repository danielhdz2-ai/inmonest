'use client'

import { useEffect } from 'react'
import { trackMarketingLinkClick, trackPhoneClick } from '@/lib/gtm-marketing-cta'

/**
 * Registra en GTM clics en enlaces Contratar, Solicitar, WhatsApp y llamadas (delegación).
 * El botón flotante WA dispara su propio wa_click en onClick; evitamos duplicar.
 */
export default function MarketingCtaClickListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a')
      if (!anchor || !anchor.href) return

      const href = anchor.getAttribute('href') || ''

      if (href.startsWith('tel:')) {
        trackPhoneClick(anchor)
        return
      }

      const isFloatingWa = anchor.getAttribute('aria-label') === 'Contactar por WhatsApp'
      if (isFloatingWa && href.includes('wa.me')) return

      const isSolicitar = href.includes('/gestoria/solicitar/')
      const isWa = href.includes('wa.me') || href.includes('api.whatsapp.com')
      const isContratar = /contratar/i.test(
        (anchor.getAttribute('aria-label') || anchor.textContent || '').trim(),
      )

      if (!isSolicitar && !isWa && !isContratar) return

      trackMarketingLinkClick(anchor)
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
