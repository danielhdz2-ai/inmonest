/**
 * Overrides de title/description para los hubs estáticos /gestoria/madrid y /gestoria/barcelona
 * (Bloque 2). El resto de hubs lee de `SEO_ENHANCE_TITLE` en `seo-landing-enhancement.ts`.
 */
export const CITY_HUB_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  '/gestoria/madrid': {
    title: 'Gestoría inmobiliaria Madrid | particulares · LAU, arras y compra 145 €',
    description:
      'Gestoría inmobiliaria para particulares en Madrid: contrato LAU 145 €, arras 145 €, compra o venta completa 687 €. IEE/ITE, plusvalía y notaría. Sin agencia.',
  },
  '/gestoria/barcelona': {
    title: 'Gestoría inmobiliaria Barcelona | particulares · LAU, arras 145 €',
    description:
      'Gestoría inmobiliaria para particulares en Barcelona: LAU adaptado a zona tensionada 145 €, arras 145 € y compra o venta completa 687 €. 48 h y sin agencia.',
  },
}
