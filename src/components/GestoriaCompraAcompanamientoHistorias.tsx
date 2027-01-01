import Image from 'next/image'
import Link from 'next/link'
import {
  EQUIPO_IMAGENES,
  GESTORIA_COMPRA_INTEGRAL_HREF,
} from '@/lib/equipo-inmonest'
import { precioLabel } from '@/lib/gestoria-precios-ui'

type Props = {
  /** Ej. «Barcelona» para matizar una frase; opcional. */
  ciudadNombre?: string
}

const NOTARIA_CIERRE = { w: 1024, h: 460 }
const NOTARIA_MESA = { w: 1599, h: 1103 }
const LLAVES = { w: 1024, h: 1536 }

function HistoriaFoto({
  src,
  alt,
  width,
  height,
}: {
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <div className="flex w-full items-center justify-center rounded-2xl bg-gray-50 p-2 ring-1 ring-black/5 shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        quality={90}
        className="h-auto w-full max-w-full object-contain rounded-xl"
        sizes="(max-width: 768px) 100vw, 520px"
      />
    </div>
  )
}

export default function GestoriaCompraAcompanamientoHistorias({ ciudadNombre }: Props) {
  const compraIntegralPrecio = precioLabel('compra-completa-reserva-escritura')
  const enCiudad = ciudadNombre ? ` en ${ciudadNombre}` : ''

  return (
    <div className="border-t border-gold-100" aria-labelledby="gestoria-compra-historias">
      <section className="py-14 sm:py-16 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">
              Acompañamiento de compra
            </p>
            <h2 id="gestoria-compra-historias" className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
              Del primer contacto con el piso a las llaves en tu mano
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              Comprar{enCiudad} entre particulares no es ir a ciegas: revisamos documentación, orientamos en reserva y
              arras, hablamos con la parte vendedora y te acompañamos hasta notaría con el mismo trato que ves en la
              foto — claro, cercano y sin presión de agencia.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
              En Inmonest lo que nos importa es el <strong className="font-semibold text-gray-800">servicio</strong> y
              ayudarte a llegar a <strong className="font-semibold text-gray-800">escritura pública</strong> para que
              el inmueble sea tuyo con garantías. Precio cerrado, sin comisión sobre el precio del piso.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={GESTORIA_COMPRA_INTEGRAL_HREF}
                className="inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-gold-600 transition-colors"
              >
                Compra integral — {compraIntegralPrecio}
              </Link>
              <Link
                href="/gestoria/solicitar/compra-completa-reserva-escritura"
                className="inline-flex items-center justify-center rounded-full border-2 border-gold-500/80 px-5 py-2.5 text-sm font-semibold text-gold-700 hover:bg-white transition-colors"
              >
                Solicitar acompañamiento
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <HistoriaFoto
              src={EQUIPO_IMAGENES.danielEntregaLlavesCompra}
              alt="Daniel Hernández de Inmonest entrega las llaves a compradores tras el cierre"
              width={LLAVES.w}
              height={LLAVES.h}
            />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white border-t border-gold-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <HistoriaFoto
            src={EQUIPO_IMAGENES.exitoNotaria3}
            alt="Compradores con las llaves tras firmar en notaría con gestoría Inmonest"
            width={NOTARIA_CIERRE.w}
            height={NOTARIA_CIERRE.h}
          />
          <div>
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">Caso real · notaría</p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4 leading-snug">
              El objetivo es que firmes tranquilo y salgas con las llaves
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              Antes de notaría repasamos arras, hipoteca, certificados y fechas con banco y vendedor. Muchas operaciones
              se rompen por silencio: nuestro trabajo incluye esas llamadas que evitan llegar al protocolo con una
              carpeta a medias.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Trato honesto a comprador y vendedor, honorarios transparentes y coordinación hasta el cierre — vocación de
              gestoría, no solo una transacción.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-cream-50 border-t border-gold-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">Servicio al cliente</p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4 leading-snug">
              Contigo en cada fase, en mesa y en el día a día
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              En reunión vemos papeles, plazos y ofertas. Tanto si compras a un particular como con intermediarios, sales
              sabiendo el siguiente paso — no con más dudas que cuando entraste.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Daniel y el equipo de Inmonest priorizan que entiendas cada hito hasta la escritura pública. Sin comisión
              del 3–5 % de una agencia; sí gestoría que responde por WhatsApp y teléfono.
            </p>
            <p className="mt-6">
              <Link href="/quienes-somos" className="text-gold-700 font-semibold text-sm hover:underline">
                Conoce al equipo fundador →
              </Link>
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <HistoriaFoto
              src={EQUIPO_IMAGENES.exitoNotaria2}
              alt="Reunión de compraventa con Daniel y clientes en despacho notarial"
              width={NOTARIA_MESA.w}
              height={NOTARIA_MESA.h}
            />
          </div>
        </div>
      </section>
    </div>
  )
}