import Image from 'next/image'
import Link from 'next/link'
import { EQUIPO_IMAGENES, EQUIPO_PORQUE_PROTOCOLOS_SIZE } from '@/lib/equipo-inmonest'
import { GESTOR_DANIEL_HERNANDEZ, GESTOR_MARIA_JOSE_HERRERA } from '@/lib/gestores-inmonest'

export default function HomeEquipoFundadores() {
  return (
    <section className="bg-white border-b border-gold-100" aria-labelledby="home-equipo-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">
            Fundadores y gestores
          </p>
          <h2 id="home-equipo-heading" className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
            Daniel Hernández y María José Herrera
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
            Gestoría inmobiliaria y abogacía inmobiliaria en el mismo equipo: trato directo, precio cerrado y sin
            comisiones de agencia.
          </p>
          <Link href="/quienes-somos" className="text-gold-700 font-semibold text-sm hover:underline">
            Quiénes somos — conoce al equipo →
          </Link>
        </header>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start mb-16 md:mb-20">
          <article className="grid sm:grid-cols-[minmax(0,200px)_1fr] gap-5 items-start">
            <div className="relative aspect-[3/4] max-w-[220px] mx-auto sm:mx-0 w-full rounded-2xl overflow-hidden shadow-md">
              <Image
                src={EQUIPO_IMAGENES.daniel}
                alt={GESTOR_DANIEL_HERNANDEZ.nombre}
                fill
                className="object-cover object-top"
                sizes="220px"
              />
            </div>
            <div>
              <p className="text-gold-600 text-[10px] font-bold uppercase tracking-widest mb-1">
                Fundador · operaciones
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{GESTOR_DANIEL_HERNANDEZ.nombre}</h3>
              <p className="text-gold-700 text-sm font-semibold mb-3">
                Gestor administrativo y agente inmobiliario · +20 años
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Contratos, arras, compra y venta entre particulares y seguimiento hasta notaría. API y colegiado en
                gestoría administrativa.
              </p>
            </div>
          </article>

          <article className="grid sm:grid-cols-[minmax(0,200px)_1fr] gap-5 items-start">
            <div className="relative aspect-[3/4] max-w-[220px] mx-auto sm:mx-0 w-full rounded-2xl overflow-hidden shadow-md sm:order-2">
              <Image
                src={EQUIPO_IMAGENES.mariaJose}
                alt={GESTOR_MARIA_JOSE_HERRERA.nombre}
                fill
                className="object-cover object-top"
                sizes="220px"
              />
            </div>
            <div className="sm:order-1">
              <p className="text-gold-600 text-[10px] font-bold uppercase tracking-widest mb-1">
                Fundadora · asesoría jurídica
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{GESTOR_MARIA_JOSE_HERRERA.nombre}</h3>
              <p className="text-gold-700 text-sm font-semibold mb-3">Abogada especializada en derecho inmobiliario</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Cláusulas de arras y compraventa, riesgos registrales y normativa autonómica junto con la gestión
                operativa de Inmonest.
              </p>
            </div>
          </article>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center pt-10 border-t border-gold-100">
          <div>
            <p className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-3">Por qué creamos Inmonest</p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4 leading-snug">
              Salir de las malas prácticas de las agencias y ofrecer un servicio justo
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Compradores y vendedores merecen las mismas garantías que en una gran inmobiliaria, con ética,
              transparencia y precio cerrado — sin comisión sobre el precio del piso.
            </p>
            <ul className="flex flex-wrap gap-2">
              {['Ética', 'Transparencia', 'Equidad'].map((label) => (
                <li
                  key={label}
                  className="rounded-full bg-cream-50 border border-gold-200/80 px-3 py-1 text-xs font-semibold text-gold-800"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Image
              src={EQUIPO_IMAGENES.duoProtocolosLandscape}
              alt="Daniel Hernández y María José Herrera, fundadores de Inmonest"
              width={EQUIPO_PORQUE_PROTOCOLOS_SIZE.width}
              height={EQUIPO_PORQUE_PROTOCOLOS_SIZE.height}
              quality={90}
              className="h-auto w-full max-w-[min(100%,1024px)] rounded-2xl shadow-md ring-1 ring-black/5"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>
        </div>
      </div>
    </section>
  )
}