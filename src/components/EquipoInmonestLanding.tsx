import Image from 'next/image'
import Link from 'next/link'
import GestorContactBanner from '@/components/GestorContactBanner'
import {
  EQUIPO_HERO_PROTOCOLOS_SIZE,
  EQUIPO_PORQUE_PROTOCOLOS_SIZE,
  EQUIPO_IMAGENES,
  GESTORIA_COMPRA_INTEGRAL_HREF,
  MISSION_PILLARS,
  SELLOS_EQUIPO,
} from '@/lib/equipo-inmonest'
import { GESTOR_BANNER_DANIEL } from '@/lib/gestores-inmonest'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { GESTORIA_PHONE_DISPLAY, GESTORIA_PHONE_HREF } from '@/lib/gestoria-contact'
import TrackedContactLink from '@/components/TrackedContactLink'

export default function EquipoInmonestLanding() {
  const compraIntegralPrecio = precioLabel('compra-completa-reserva-escritura')

  return (
    <main className="min-h-screen bg-white">
      {/* Hero: negro + foto vertical a tamaño nativo (sin ampliar) + difuminado en el borde */}
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-[1280px] lg:grid-cols-[minmax(0,1fr)_610px] lg:items-stretch lg:min-h-[min(88vh,820px)]">
          <div className="relative z-20 flex items-center px-4 sm:px-10 lg:px-12 py-14 sm:py-16 lg:py-20 order-2 lg:order-1">
            <div className="max-w-xl">
              <p className="text-gold-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                Fundadores de Inmonest · quiénes somos
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
                Gestoría inmobiliaria para particulares:{' '}
                <span className="text-gold-300">equitativa, económica y con garantías</span>
              </h1>
              <p className="text-lg text-white/75 leading-relaxed mb-8">
                Daniel Hernández y María José Herrera fundaron Inmonest para que compradores y vendedores
                puedan cerrar operaciones sin depender de las malas prácticas de las agencias: comisiones
                abusivas, presión comercial y contratos genéricos. Gestoría y abogacía inmobiliaria al
                servicio del popular.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/gestoria/solicitar"
                  className="inline-flex items-center justify-center rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-white hover:bg-gold-600 transition-colors"
                >
                  Solicitar gestoría
                </Link>
                <TrackedContactLink
                  event="click_phone"
                  city="gestoria"
                  href={GESTORIA_PHONE_HREF}
                  className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Llamar — {GESTORIA_PHONE_DISPLAY}
                </TrackedContactLink>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 flex min-h-[420px] items-center justify-center bg-black lg:min-h-[min(88vh,820px)]">
            <div className="relative flex w-full max-w-[610px] items-center justify-center lg:h-full lg:max-w-none">
              <Image
                src={EQUIPO_IMAGENES.duoProtocolos}
                alt="Daniel Hernández y María José Herrera, fundadores de Inmonest, ante archivos de protocolo notarial"
                width={EQUIPO_HERO_PROTOCOLOS_SIZE.width}
                height={EQUIPO_HERO_PROTOCOLOS_SIZE.height}
                priority
                quality={92}
                className="h-auto w-full max-h-[min(72vh,820px)] max-w-[610px] object-contain object-center lg:max-h-full lg:w-[610px] lg:max-w-[610px]"
                sizes="(max-width: 610px) 100vw, 610px"
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-24 lg:w-28 bg-gradient-to-r from-black to-transparent"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>

      {/* Misión */}
      <section className="py-16 bg-cream-50 border-b border-gold-200/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 text-center">
            Salir del modelo de agencia, sin renunciar a seguridad jurídica
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 text-sm md:text-base leading-relaxed">
            Ayudamos a particulares en alquiler LAU, arras, compra y venta entre particulares con
            precio transparente y acompañamiento humano en cada fase.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {MISSION_PILLARS.map((p) => (
              <article
                key={p.title}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:border-gold-300/60 transition-colors"
              >
                <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Daniel */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[3/4] max-h-[520px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={EQUIPO_IMAGENES.daniel}
              alt="Daniel Hernández — gestor administrativo y agente inmobiliario"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-2">Fundador · operaciones</p>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Daniel Hernández</h2>
            <p className="text-gold-700 font-semibold mb-4">
              Gestor administrativo y agente inmobiliario · más de 20 años en el sector
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Daniel coordina el día a día de la gestoría: contratos de arras y alquiler, revisión
              documental, comunicación con compradores y vendedores, y seguimiento hasta notaría. Su
              prioridad es que entiendas cada cláusula y que nadie te presione como en una inmobiliaria
              tradicional.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="relative h-14 w-28">
                <Image src={SELLOS_EQUIPO.api.src} alt={SELLOS_EQUIPO.api.alt} fill className="object-contain" />
              </div>
              <div className="relative h-14 w-36">
                <Image
                  src={SELLOS_EQUIPO.consejoGestores.src}
                  alt={SELLOS_EQUIPO.consejoGestores.alt}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <blockquote className="border-l-4 border-gold-500 pl-4 text-gray-700 italic text-sm leading-relaxed">
              «Para mí lo esencial es el trato: explicar, escuchar y estar cuando firmas. La gestoría
              inmobiliaria bien hecha es la que te permite comprar o vender sin miedo y sin pagar
              comisiones que no aportan valor.»
            </blockquote>
          </div>
        </div>
      </section>

      {/* María José */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-2">
              Fundadora · asesoría jurídica
            </p>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">María José Herrera</h2>
            <p className="text-gold-700 font-semibold mb-4">Abogada especializada en derecho inmobiliario</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              María José refuerza la parte legal de cada operación: cláusulas de arras y compraventa,
              riesgos registrales, alquileres complejos y coordinación con la normativa autonómica.
              Junto con Daniel, ustedes tienen gestión práctica y criterio jurídico en el mismo equipo.
            </p>
            <div className="relative h-16 w-44 mb-6">
              <Image src={SELLOS_EQUIPO.icab.src} alt={SELLOS_EQUIPO.icab.alt} fill className="object-contain object-left" />
            </div>
            <Link
              href="/gestoria"
              className="text-gold-700 font-semibold text-sm hover:underline"
            >
              Ver servicios de gestoría →
            </Link>
          </div>
          <div className="relative aspect-[3/4] max-h-[520px] rounded-2xl overflow-hidden shadow-xl order-1 lg:order-2">
            <Image
              src={EQUIPO_IMAGENES.mariaJose}
              alt="María José Herrera — abogada inmobiliaria Inmonest"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Por qué fundamos Inmonest */}
      <section className="py-16 md:py-20 bg-white border-y border-gold-100">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">
              Por qué creamos Inmonest
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Salir de la dinámica de las agencias convencionales — y ofrecer un servicio justo
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Un gestor inmobiliario y una abogada inmobiliaria, unidos para que compradores y vendedores
              tengan las mismas garantías que una gran inmobiliaria, sin comisiones abusivas ni malas
              praxis del sector.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Inmonest nació para que puedas comprar, vender o alquilar con precio transparente,
              contratos pensados para tu caso y acompañamiento hasta notaría. La ética, la moral y la
              transparencia no son eslóganes: son la base de cada expediente.
            </p>
            <ul className="flex flex-wrap gap-2 mb-8">
              {['Ética', 'Transparencia', 'Equidad comprador y vendedor'].map((label) => (
                <li
                  key={label}
                  className="rounded-full bg-cream-50 border border-gold-200/80 px-4 py-1.5 text-xs font-semibold text-gold-800"
                >
                  {label}
                </li>
              ))}
            </ul>
            <Link href="/sobre-nosotros" className="text-gold-700 font-semibold text-sm hover:underline">
              Misión y datos de Inmonest →
            </Link>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src={EQUIPO_IMAGENES.duoProtocolosLandscape}
              alt="Daniel Hernández y María José Herrera, fundadores de Inmonest, ante archivos de protocolo notarial"
              width={EQUIPO_PORQUE_PROTOCOLOS_SIZE.width}
              height={EQUIPO_PORQUE_PROTOCOLOS_SIZE.height}
              quality={92}
              className="h-auto w-full max-w-[1024px] rounded-2xl shadow-lg ring-1 ring-black/5"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      {/* Daniel en oficina — servicio y atención */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={EQUIPO_IMAGENES.danielOficina}
              alt="Daniel Hernández atendiendo a clientes de gestoría inmobiliaria"
              fill
              className="object-cover object-[52%_8%]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Atención que marca la diferencia</h2>
            <p className="text-white/75 leading-relaxed mb-4">
              En Inmonest no delegamos tu expediente en un call center. Hablas con gestoría real:
              resolvemos dudas sobre reserva, arras, LAU o escritura antes de que muevas un euro de más.
            </p>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex gap-2">
                <span className="text-gold-400 font-bold">✓</span> Compradores: due diligence, arras y compra integral.
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400 font-bold">✓</span> Vendedores: documentación, pack arras y venta hasta notaría.
              </li>
              <li className="flex gap-2">
                <span className="text-gold-400 font-bold">✓</span> Propietarios e inquilinos: contratos LAU, temporada y habitación.
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/gestoria/comprar-piso-sin-agencia"
                className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold hover:bg-gold-600 transition-colors"
              >
                Comprar sin agencia
              </Link>
              <Link
                href="/vender-piso-sin-agencia"
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Vender sin agencia
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Éxitos notaría */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Operaciones que llegan a notaría</h2>
          <p className="text-center text-gray-500 text-sm mb-10 max-w-xl mx-auto">
            Particulares que cierran compraventa con contratos preparados por nuestro equipo — sin
            intermediarios que se queden con miles de euros en comisión.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                src: EQUIPO_IMAGENES.exitoNotaria1,
                alt: 'Firma y asesoramiento en operación inmobiliaria',
              },
              {
                src: EQUIPO_IMAGENES.exitoNotaria2,
                alt: 'Reunión de compraventa ante notaría',
              },
              {
                src: EQUIPO_IMAGENES.exitoNotaria3,
                alt: 'Compradores reciben las llaves tras firmar en notaría con Inmonest',
              },
            ].map((img) => (
              <div key={img.src} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className={
                    img.src === EQUIPO_IMAGENES.exitoNotaria3
                      ? 'object-cover object-[36%_center]'
                      : 'object-cover object-center'
                  }
                  sizes="33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <GestorContactBanner
        title="¿Hablamos de tu compra, venta o alquiler?"
        subtitle="Daniel y el equipo te orientan sin compromiso. Teléfono y WhatsApp directos."
        whatsappMessage="Hola Daniel, quiero conocer los servicios de gestoría de Inmonest"
        imagePosition="right"
        imageSrc={GESTOR_BANNER_DANIEL.src}
        imageAlt={GESTOR_BANNER_DANIEL.alt}
        imageClassName="object-cover object-[52%_12%]"
      />

      {/* Acompañamiento de compra */}
      <section className="py-16 md:py-20 bg-cream-50 border-t border-gold-100">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">
              Acompañamiento de compra
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Del primer contacto con el piso a las llaves en tu mano
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Comprar entre particulares no significa ir a ciegas. Revisamos documentación, te
              orientamos en arras y reserva, coordinamos con la parte vendedora y te acompañamos hasta
              la firma en notaría — con el mismo trato que ves en la foto: cercano, claro y sin presión
              de agencia.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Nuestro servicio de compra integral cubre la gestoría completa de la operación: due
              diligence, contratos, comunicación entre partes y seguimiento del expediente en panel
              de cliente. Precio cerrado, sin comisión sobre el precio del inmueble.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={GESTORIA_COMPRA_INTEGRAL_HREF}
                className="inline-flex items-center justify-center rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-white hover:bg-gold-600 transition-colors"
              >
                Compra integral — {compraIntegralPrecio}
              </Link>
              <Link
                href="/gestoria/solicitar/compra-completa-reserva-escritura"
                className="inline-flex items-center justify-center rounded-full border-2 border-gold-500/80 px-6 py-3 text-sm font-semibold text-gold-700 hover:bg-white transition-colors"
              >
                Solicitar acompañamiento
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] max-h-[560px] rounded-2xl overflow-hidden shadow-xl order-1 lg:order-2">
            <Image
              src={EQUIPO_IMAGENES.danielEntregaLlavesCompra}
              alt="Daniel Hernández entrega las llaves a compradores tras el cierre con gestoría Inmonest"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-cream-50 text-center px-4 border-t border-gold-100/80">
        <p className="text-sm text-gray-500 mb-4">¿Buscabas la página corporativa anterior?</p>
        <Link href="/sobre-nosotros" className="text-gold-700 font-semibold hover:underline">
          Sobre nosotros (misión y datos) →
        </Link>
      </section>
    </main>
  )
}