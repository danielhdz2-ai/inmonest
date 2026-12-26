import { gtmPush } from '@/components/GTMProvider'

function linkLabel(anchor: HTMLAnchorElement): string {
  return (anchor.getAttribute('aria-label') || anchor.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120)
}

/** Delegación global: Contratar, Solicitar (/gestoria/solicitar/) y WhatsApp (wa.me). */
export function trackMarketingLinkClick(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute('href') || ''
  const page_path = typeof window !== 'undefined' ? window.location.pathname : ''
  const link_text = linkLabel(anchor)

  if (href.includes('wa.me') || href.startsWith('https://api.whatsapp.com')) {
    gtmPush({
      event: 'wa_click',
      wa_source: 'link',
      link_url: href,
      link_text,
      page_path,
    })
    return
  }

  if (href.includes('/gestoria/solicitar/')) {
    gtmPush({
      event: 'cta_solicitar_click',
      link_url: href,
      link_text,
      page_path,
    })
    return
  }

  if (/contratar/i.test(link_text)) {
    gtmPush({
      event: 'cta_contratar_click',
      link_url: href,
      link_text,
      page_path,
    })
  }
}

/** Clic en tel: (llamada) — evento GA4 `phone_click`. */
export function trackPhoneClick(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute('href') || ''
  gtmPush({
    event: 'phone_click',
    link_url: href,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
  })
}