import Image from 'next/image'
import Link from 'next/link'
import GestorContactBanner from '@/components/GestorContactBanner'
import {
  EQUIPO_HERO_PROTOCOLOS_SIZE,
  EQUIPO_PORQUE_PROTOCOLOS_SIZE,
  EQUIPO_EXITO_NOTARIA_SIZES,
  EQUIPO_IMAGENES,
  EQUIPO_NOTARIA_GALERIA,
  GESTORIA_COMPRA_INTEGRAL_HREF,
  MISSION_PILLARS,
  SELLOS_EQUIPO,
  equipoExitoSizeForSrc,
} from '@/lib/equipo-inmonest'
import { GESTOR_BANNER_DANIEL } from '@/lib/gestores-inmonest'
import { precioLabel } from '@/lib/gestoria-precios-ui'
import { GESTORIA_PHONE_DISPLAY, GESTORIA_PHONE_HREF } from '@/lib/gestoria-contact'
import TrackedContactLink from '@/components/TrackedContactLink'
import EquipoNotariaFotoContenida from '@/components/EquipoNotariaFotoContenida'

const mobileCtaRow =
  'flex flex-col sm:flex-row flex-wrap gap-3 [&_a]:w-full sm:[&_a]:w-auto [&_a]:min-h-11 [&_a]:justify-center'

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

          <div className="relative order-1 lg:order-2 flex min-h-0 items-center justify-center bg-black py-6 sm:py-8 lg:min-h-[min(88vh,820px)] lg:py-0">
            <div className="relative flex w-full max-w-[min(100vw,610px)] items-center justify-center px-3 sm:px-4 lg:h-full lg:max-w-none lg:px-0">
              <Image
                src={EQUIPO_IMAGENES.duoProtocolos}
                alt="Daniel Hernández y María José Herrera, fundadores de Inmonest, ante archivos de protocolo notarial"
                width={EQUIPO_HERO_PROTOCOLOS_SIZE.width}
                height={EQUIPO_HERO_PROTOCOLOS_SIZE.height}
                priority
                quality={88}
                className="h-auto w-full max-h-[min(62vh,640px)] max-w-[min(100%,610px)] object-contain object-center sm:max-h-[min(68vh,720px)] lg:max-h-full lg:w-[610px] lg:max-w-[610px]"
                sizes="(max-width: 640px) min(100vw, 610px), 610px"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-black to-transparent lg:hidden"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 sm:w-24 lg:block lg:w-28 bg-gradient-to-r from-black to-transparent"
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
      <section className="py-10 sm:py-16 md:py-20 bg-white border-y border-gold-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
          <div className="min-w-0 order-2 lg:order-1">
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

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end w-full">
            <Image
              src={EQUIPO_IMAGENES.duoProtocolosLandscape}
              alt="Daniel Hernández y María José Herrera, fundadores de Inmonest, ante archivos de protocolo notarial"
              width={EQUIPO_PORQUE_PROTOCOLOS_SIZE.width}
              height={EQUIPO_PORQUE_PROTOCOLOS_SIZE.height}
              quality={85}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[min(100%,1024px)] max-h-[min(52vw,280px)] sm:max-h-none object-contain rounded-2xl shadow-lg ring-1 ring-black/5"
              sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 90vw, 560px"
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

      {/* Éxitos notaría — tres en fila (móvil: una debajo de otra), foto entera + texto */}
      <section className="py-10 sm:py-14 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 text-center px-1">
            Operaciones que llegan a notaría
          </h2>
          <p className="text-center text-gray-500 text-sm sm:text-[15px] mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-1">
            Particulares que cierran compraventa con contratos preparados por nuestro equipo — sin
            intermediarios que se queden con miles de euros en comisión. En cada foto hay un comprador
            al que hemos ayudado a escriturar con garantías y trato transparente.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
            {EQUIPO_NOTARIA_GALERIA.map((item) => (
              <figure key={item.src} className="flex flex-col h-full max-w-lg mx-auto w-full md:max-w-none">
                <EquipoNotariaFotoContenida
                  src={item.src}
                  alt={item.alt}
                  size={equipoExitoSizeForSrc(item.src)}
                  layout="gallery"
                />
                <figcaption className="mt-4 text-left">
                  <p className="text-sm font-bold text-gray-900 mb-2">{item.titulo}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.texto}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Vocación + servicio al comprador — bloques apilados, imagen y texto en dos columnas */}
      <section className="py-10 sm:py-14 md:py-16 bg-cream-50 border-t border-gold-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
          <EquipoNotariaFotoContenida
            src={EQUIPO_IMAGENES.exitoNotaria3}
            alt="Daniel con compradores en notaría tras preparar la compraventa"
            size={EQUIPO_EXITO_NOTARIA_SIZES.exito3}
            layout="feature"
          />
          <div className="min-w-0">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">Nuestra vocación</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
              Un servicio inmobiliario justo, claro y transparente
            </h2>
            <p className="text-gray-800 font-medium mb-4">
              En Inmonest esto es vocación, no solo una transacción.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              <strong className="font-semibold text-gray-800">Cuidar al comprador</strong> significa
              anticipar riesgos en registros, comunidad y contratos; decirte qué está incluido en el
              precio fijo y qué depende de notaría o impuestos. Sin letra pequeña ni comisión oculta
              sobre el precio del piso.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
              Te acompañamos hasta que la escritura pública quede firmada: nuestra medida de éxito es
              que consigas escriturar con todas las garantías y un trato cercano en cada llamada.
            </p>
            <ul className="space-y-3 text-sm text-gray-700 border-l-2 border-gold-400/80 pl-4">
              <li>Honorarios transparentes: precio fijo acordado al empezar</li>
              <li>Trato honesto a vendedor y comprador en todo el proceso</li>
              <li>Coordinación con banco, gestoría y notaría hasta el cierre</li>
            </ul>
            <div className={`mt-8 ${mobileCtaRow}`}>
              <Link
                href="/gestoria"
                className="inline-flex rounded-full bg-gold-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gold-700 transition-colors"
              >
                Empezar ahora
              </Link>
              <Link
                href="/gestoria/comprar-piso-sin-agencia"
                className="inline-flex rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-white transition-colors"
              >
                Comprar sin agencia
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 md:py-16 bg-white border-t border-gold-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
          <EquipoNotariaFotoContenida
            src={EQUIPO_IMAGENES.exitoNotaria2}
            alt="Equipo y clientes en reunión previa a la firma en notaría"
            size={EQUIPO_EXITO_NOTARIA_SIZES.exito2}
            layout="feature"
          />
          <div className="min-w-0">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">Servicio al cliente</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-2 leading-snug">
              Contigo en cada fase
            </h2>
            <p className="text-gray-900 font-semibold mb-4">
              Profesionalidad que se nota en las reuniones y en el día a día
            </p>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              En mesa vemos papeles, plazos y ofertas. Si compras, sales sabiendo el siguiente paso —
              no con más dudas que cuando entraste. Eso es gestoría inmobiliaria con garantías, no solo
              un PDF enviado por correo.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Antes de notaría repasamos arras, hipoteca, certificados y fechas con el banco y el
              vendedor. Muchas operaciones se rompen por silencio: nuestro trabajo incluye esas llamadas
              que evitan llegar al protocolo con una carpeta a medias — y al comprador sin protección.
            </p>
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
      <section className="py-10 sm:py-16 md:py-20 bg-cream-50 border-t border-gold-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="order-2 lg:order-1 min-w-0">
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">
              Acompañamiento de compra
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Del primer contacto con el piso a las llaves en tu mano
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              Comprar entre particulares no significa ir a ciegas. Revisamos documentación, te
              orientamos en arras y reserva, coordinamos con la parte vendedora y te acompañamos hasta
              la firma en notaría — con el mismo trato que ves en la foto: cercano, claro y sin presión
              de agencia.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-sm sm:text-base">
              Nuestro servicio de compra integral cubre la gestoría completa de la operación: due
              diligence, contratos, comunicación entre partes y seguimiento del expediente en panel
              de cliente. Precio cerrado, sin comisión sobre el precio del inmueble.
            </p>
            <div className={mobileCtaRow}>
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
          <div className="order-1 lg:order-2 w-full">
            <EquipoNotariaFotoContenida
              src={EQUIPO_IMAGENES.danielEntregaLlavesCompra}
              alt="Daniel Hernández entrega las llaves a compradores tras el cierre con gestoría Inmonest"
              size={EQUIPO_EXITO_NOTARIA_SIZES.llaves}
              layout="feature"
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