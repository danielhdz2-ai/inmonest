import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SeoLandingEnhanceBlock from '@/components/SeoLandingEnhanceBlock'
import GestoriaCrossSellServiciosClave from '@/components/GestoriaCrossSellServiciosClave'
import { SEO_ENHANCE_TITLE } from '@/lib/seo-landing-enhancement'
import Link from 'next/link'
import Navbar from '@/components/NavbarServer'
import WhatsAppButton from '@/components/WhatsAppButton'
import StickyMobileContratoCta from '@/components/StickyMobileContratoCta'
import { MobileDockSpacer } from '@/components/ui/MobileDockSpacer'
import GestoriaHeroFullBleed from '@/components/GestoriaHeroFullBleed'
import { GestoriaImageBanner, GestoriaCtaBanner } from '@/components/ui/GestoriaImageBanner'
import { getServicioImages } from '@/lib/gestoria-images'
import GestoriaPanelShowcase from '@/components/GestoriaPanelShowcase'
import GestoriaTramiteOnlineNote from '@/components/GestoriaTramiteOnlineNote'
import GestoriaAlquilerModulosCompletos, {
  GestoriaAlquilerTramiteOnlineSection,
} from '@/components/GestoriaAlquilerModulosCompletos'
import { servicioSlugToAlquilerVariant } from '@/lib/alquiler-contrato-servicio-registry'
import GestoriaArrasModulosCompletos, {
  GestoriaArrasTramiteOnlineSection,
} from '@/components/GestoriaArrasModulosCompletos'
import { servicioSlugToArrasVariant } from '@/lib/arras-contrato-servicio-registry'
import GestoriaDueDiligenceModulosCompletos, {
  GestoriaDueDiligenceTramiteOnlineSection,
} from '@/components/GestoriaDueDiligenceModulosCompletos'
import CompletaServiciosDetalle from '@/components/CompletaServiciosDetalle'
import GestoriaCompletaModalidadSections from '@/components/GestoriaCompletaModalidadSections'
import GestoriaTramiteOnlineSection from '@/components/GestoriaTramiteOnlineSection'
import { getAyudaCompraServicioMeta } from '@/lib/ayuda-en-la-compra-registry'
import InmonestOficinaBarcelonaSection from '@/components/InmonestOficinaBarcelonaSection'
import BarcelonaCompletaBarriosHubSection from '@/components/BarcelonaCompletaBarriosHubSection'
import GestoriaCompletaNacionalConversion from '@/components/GestoriaCompletaNacionalConversion'
import GestoriaCompletaNacionalAboveFold from '@/components/GestoriaCompletaNacionalAboveFold'
import GestoriaServicioStrikeConversion from '@/components/GestoriaServicioStrikeConversion'
import GestoriaContratoAlquilerStrikeConversion from '@/components/GestoriaContratoAlquilerStrikeConversion'
import GestoriaServicioFaqAboveFold from '@/components/GestoriaServicioFaqAboveFold'
import GestoriaGscTopTrafficTestimonios, {
  isGscTopTrafficServicio,
} from '@/components/GestoriaGscTopTrafficTestimonios'
import { servicioSlugIsDueDiligencePack } from '@/lib/due-diligence-servicio-registry'
import GestoriaLandingCiudadesGrid from '@/components/GestoriaLandingCiudadesGrid'
import GestoriaLandingExtras from '@/components/GestoriaLandingExtras'
import GestoriaBlindajeOperacion from '@/components/GestoriaBlindajeOperacion'
import ComoTrabajamosGestoria from '@/components/ComoTrabajamosGestoria'
import GestoriaCompraAcompanamientoHistorias from '@/components/GestoriaCompraAcompanamientoHistorias'
import { shouldShowGestoriaCompraHistorias } from '@/lib/gestoria-compra-historias'
import { withFirmaCertIncluido } from '@/lib/firmacert'
import { GestoriaCheckIcon } from '@/components/ui/GestoriaCheckIcon'
import { GESTORIA_SERVICIOS_ADICIONALES } from '@/lib/gestoria-servicios-adicionales'
import GestoriaContratarCtaPair from '@/components/GestoriaContratarCtaPair'
import {
  GESTORIA_NAV_SOLICITAR_LABEL_MOBILE,
  GESTORIA_SOLICITAR_HUB,
} from '@/lib/gestoria-nav'
import {
  buildGestoriaWhatsAppHref,
  gestoriaServicioWhatsAppMessage,
} from '@/lib/gestoria-contact'
import { withGestoriaIndexRobots } from '@/lib/gestoria-indexacion-tier'

const BASE_URL = 'https://inmonest.com'

interface ServiceData {
  nombre: string
  precio: number
  categoria: string
  tagline: string
  descripcion: string
  image: string
  imageAlt: string
  paraQuien: string[]
  incluye: string[]
  pasos: Array<{ num: string; titulo: string; desc: string }>
  faq: Array<{ q: string; a: string }>
  relacionados: Array<{ slug: string; nombre: string; precio: number }>
}

const SERVICIOS: Record<string, ServiceData> = {
  'arras-penitenciales': {
    nombre: 'Contrato de Arras Penitenciales',
    precio: 145,
    categoria: 'Compraventa',
    tagline: 'El estándar de oro en la compraventa de inmuebles',
    descripcion:
      'El contrato de arras penitenciales es el documento precontractual más utilizado en España para formalizar la intención de compraventa de un inmueble. Permite a cualquiera de las dos partes desistir del acuerdo: el comprador pierde la señal entregada, y el vendedor debe devolver el doble si es él quien se echa atrás. Esta doble penalización lo convierte en la herramienta de seguridad jurídica más equilibrada del mercado inmobiliario español.',
    image: '/gestoria1.jpg',
    imageAlt: 'Firma de contrato de arras penitenciales',
    paraQuien: [
      'Compradores que quieren reservar un inmueble con garantías reales',
      'Vendedores que desean asegurar la operación sin cerrarla definitivamente',
      'Cualquier operación donde aún quede financiación hipotecaria pendiente de aprobar',
      'Situaciones donde se necesiten semanas para preparar la escritura notarial',
    ],
    incluye: [
      'Redacción personalizada con datos reales de las partes',
      'Revisión de nota simple registral del inmueble',
      'Cláusulas de desistimiento y penalización estándar',
      'Condiciones suspensivas (hipoteca, licencias, etc.)',
      'Plazo de firma de escritura pública incluido',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Rellena el formulario con los datos básicos de comprador, vendedor e inmueble. Solo tarda 3 minutos.' },
      { num: '02', titulo: 'Revisión profesional', desc: 'Nuestro equipo de gestoría revisa la nota simple, confirma los datos y redacta el contrato personalizado.' },
      { num: '03', titulo: 'Recibe el documento', desc: 'En menos de 48h tienes el PDF listo para firmar digitalmente. Incluimos guía de firma para ambas partes.' },
    ],
    faq: [
      {
        q: '¿Qué pasa si el banco no aprueba la hipoteca?',
        a: 'Depende de si incluiste una cláusula suspensiva por financiación. Nuestro contrato la incorpora por defecto: si el banco deniega la hipoteca, el comprador recupera la señal sin penalización.',
      },
      {
        q: '¿Cuánto suele ser la señal de arras?',
        a: 'Habitualmente entre el 5 % y el 10 % del precio de venta. No hay cantidad mínima legal, aunque por debajo del 5 % pierde fuerza disuasoria para el vendedor.',
      },
      {
        q: '¿Las arras penitenciales son lo mismo que las confirmatorias?',
        a: 'No. Las penitenciales permiten desistir con penalización económica. Las confirmatorias obligan al cumplimiento del contrato y abren la puerta a exigir cumplimiento forzoso.',
      },
      {
        q: '¿Necesito notario para las arras?',
        a: 'No. El contrato de arras es válido con firma privada entre las partes. Solo la escritura de compraventa definitiva requiere notario.',
      },
    ],
    relacionados: [
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  'arras-confirmatorias': {
    nombre: 'Contrato de Arras Confirmatorias',
    precio: 145,
    categoria: 'Compraventa',
    tagline: 'El contrato más vinculante: ambas partes se comprometen sin marcha atrás',
    descripcion:
      'El contrato de arras confirmatorias es el más exigente jurídicamente en la compraventa de inmuebles. A diferencia de las arras penitenciales, no permite que ninguna de las partes desista pagando una penalización: si una parte incumple, la otra puede exigir el cumplimiento forzoso del contrato ante los tribunales o resolver el contrato y exigir daños y perjuicios. Es el contrato ideal cuando ambas partes tienen la certeza absoluta de querer cerrar la operación y no necesitan margen de desistimiento.',
    image: '/gestoria3.jpg',
    imageAlt: 'Firma de contrato de arras confirmatorias',
    paraQuien: [
      'Comprador y vendedor que han confirmado todo y quieren el máximo compromiso',
      'Operaciones donde la financiación ya está aprobada por el banco',
      'Casos en que se quiere disuadir cualquier intento de marcha atrás',
      'Vendedores que ya han rechazado otras ofertas en favor de este comprador',
    ],
    incluye: [
      'Redacción personalizada con datos reales de las partes',
      'Cláusulas de obligación de cumplimiento para ambas partes',
      'Condiciones de resolución e indemnización por incumplimiento',
      'Revisión de nota simple registral del inmueble',
      'Plazo para otorgamiento de escritura pública',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Completa el formulario con los datos del comprador, vendedor e inmueble. Tardas menos de 5 minutos.' },
      { num: '02', titulo: 'Redacción personalizada', desc: 'Nuestro equipo de gestoría revisa los datos registrales y redacta el contrato adaptado a tu operación específica.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes el PDF firmable digitalmente con instrucciones para ambas partes. Sin desplazamientos ni notaría.' },
    ],
    faq: [
      {
        q: '¿Qué ocurre si una de las partes incumple?',
        a: 'La parte cumplidora puede exigir cumplimiento forzoso del contrato judicialmente, o resolverlo y reclamar daños y perjuicios. No existe la opción de "pagar y marcharse" como en las arras penitenciales.',
      },
      {
        q: '¿Cuándo es mejor elegir arras confirmatorias frente a penitenciales?',
        a: 'Cuando ambas partes tienen absoluta certeza de querer cerrar la venta, la financiación ya está garantizada y no queda ningún condicionante externo que pueda impedirla.',
      },
      {
        q: '¿Se pueden incluir condiciones suspensivas?',
        a: 'Sí, aunque es menos habitual. Si el contrato incluye una condición suspensiva (por ejemplo, aprobación de hipoteca), el incumplimiento de esa condición puede resolver el contrato sin penalización.',
      },
      {
        q: '¿Cuánto dura el plazo habitual hasta escritura?',
        a: 'Normalmente entre 30 y 90 días desde la firma de las arras. Nuestro contrato incluye el plazo acordado y las consecuencias de su incumplimiento.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  'contrato-alquiler': {
    nombre: 'Contrato de Alquiler de Vivienda (LAU)',
    precio: 145,
    categoria: 'Alquiler',
    tagline: 'El contrato de alquiler más completo, adaptado a la Ley de Vivienda 2026',
    descripcion:
      'El contrato de alquiler de vivienda habitual está regulado por la Ley de Arrendamientos Urbanos (LAU) y la Ley de Vivienda de 2023 con sus actualizaciones de 2026. Un contrato mal redactado puede suponer años de problemas: cláusulas nulas, actualizaciones de renta incorrectas, imposibilidad de recuperar el piso o disputas por la fianza. Nuestro equipo jurídico redacta contratos personalizados que protegen al propietario y cumplen con todos los derechos del inquilino exigidos por ley.',
    image: '/gestoria7.jpg',
    imageAlt: 'Contrato de alquiler de vivienda entre particulares',
    paraQuien: [
      'Propietarios que van a alquilar su piso por primera vez',
      'Arrendadores que tienen contratos antiguos y quieren actualizarlos',
      'Inquilinos que quieren revisar las condiciones antes de firmar',
      'Cualquier alquiler de vivienda habitual de larga duración en España',
    ],
    incluye: [
      'Adaptado a la Ley de Vivienda 2026 y LAU vigente',
      'Cláusulas de actualización de renta (IPC limitado)',
      'Fianza legal y garantías adicionales opcionales',
      'Anexo de inventario de mobiliario y estado del inmueble',
      'Régimen de obras, mascotas y subarrendamiento',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita los datos del propietario, inquilino, piso y condiciones económicas. El formulario es guiado y claro.' },
      { num: '02', titulo: 'Redacción personalizada', desc: 'Nuestros gestores redactan un contrato a medida, verificando que todas las cláusulas cumplen la legislación vigente.' },
      { num: '03', titulo: 'Listo para firmar', desc: 'Recibes el contrato PDF en 48h, firmable digitalmente. El inventario de mobiliario se incluye como anexo.' },
    ],
    faq: [
      {
        q: '¿Cuánto puede actualizarse el alquiler cada año?',
        a: 'Desde 2024, los grandes tenedores están limitados al IPC negociado (máx. 3 %). Para pequeños propietarios, el límite es el IPC + 2 %. Nuestro contrato incorpora la fórmula correcta según tu caso.',
      },
      {
        q: '¿Cuánto tiempo dura el contrato de alquiler mínimo?',
        a: 'La LAU establece una duración mínima de 5 años para personas físicas y 7 para personas jurídicas, con prórrogas tácitas anuales. Puedes acordar duraciones superiores pero no inferiores.',
      },
      {
        q: '¿Qué fianza es obligatoria?',
        a: 'Una mensualidad de renta como fianza legal mínima. Adicionalmente, propietario e inquilino pueden acordar garantías adicionales (hasta 2 mensualidades según la LAU).',
      },
      {
        q: '¿El contrato sirve si el piso está en zona tensionada?',
        a: 'Sí. Adaptamos el contrato a la regulación específica de zonas tensionadas (Barcelona, Madrid, Cataluña, etc.) donde aplican límites adicionales de precio.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
    ],
  },

  'rescision-alquiler': {
    nombre: 'Contrato de Rescisión de Alquiler',
    precio: 120,
    categoria: 'Rescisión y fianzas',
    tagline: 'Cierra el alquiler sin conflictos: llaves, estado y fianza en un solo documento',
    descripcion:
      'Cuando termina un contrato de alquiler, la mayoría de los conflictos surgen por la falta de documentación del estado del piso en el momento de la entrega de llaves. Sin un acta de rescisión correctamente firmada, el propietario puede tener dificultades para retener parte de la fianza por daños, y el inquilino no tiene garantías de que se le devuelva íntegramente. Nuestro contrato de rescisión documenta el estado real del inmueble, liquida la fianza y cierra definitivamente la relación arrendaticia.',
    image: '/gestoria5.jpg',
    imageAlt: 'Entrega de llaves y rescisión de contrato de alquiler',
    paraQuien: [
      'Propietarios que recuperan su piso al finalizar el contrato',
      'Inquilinos que quieren garantías de devolución íntegra de la fianza',
      'Situaciones donde hay desacuerdo sobre el estado del inmueble',
      'Rescisión anticipada de mutuo acuerdo entre propietario e inquilino',
    ],
    incluye: [
      'Acta de estado del inmueble con descripción detallada',
      'Acuerdo de liquidación y devolución de fianza',
      'Cláusula de renuncia mutua a reclamaciones futuras',
      'Fecha de entrega de llaves y lectura de contadores',
      'Desglose opcional de conceptos descontados de la fianza',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el documento', desc: 'Facilita los datos del contrato original, fecha de salida y acuerdo sobre la fianza. Proceso guiado en 5 minutos.' },
      { num: '02', titulo: 'Redacción del acta', desc: 'Elaboramos el acta de rescisión con todos los detalles del estado del inmueble y la liquidación económica acordada.' },
      { num: '03', titulo: 'Cierre sin disputas', desc: 'Ambas partes firman digitalmente. El documento protege legalmente a propietario e inquilino frente a reclamaciones posteriores.' },
    ],
    faq: [
      {
        q: '¿En qué plazo debe devolver la fianza el propietario?',
        a: 'La LAU establece un plazo máximo de un mes desde la entrega de llaves. Si el propietario no devuelve la fianza en ese plazo, el inquilino puede reclamar la fianza más el interés legal del dinero.',
      },
      {
        q: '¿Puede el propietario retener parte de la fianza?',
        a: 'Sí, si hay daños que superan el desgaste normal por uso, facturas de suministros pendientes o rentas impagadas. Nuestro documento detalla con precisión qué se retiene y por qué, evitando reclamaciones posteriores.',
      },
      {
        q: '¿Qué pasa si el inquilino se marcha antes de que acabe el contrato?',
        a: 'Si hay mutuo acuerdo, nuestro documento regula también la rescisión anticipada: posibles penalizaciones, devolución proporcional y condiciones de salida pactadas.',
      },
      {
        q: '¿Este documento vale para recuperar la fianza depositada en el organismo autonómico?',
        a: 'El acta de rescisión es el documento previo necesario. Para recuperar la fianza del organismo público (Incasol, IVIMA, etc.) necesitas además el formulario oficial de tu comunidad autónoma, que también gestionamos.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
    ],
  },

  'alquiler-habitaciones': {
    nombre: 'Contrato de Alquiler de Habitación',
    precio: 145,
    categoria: 'Alquiler',
    tagline: 'Alquila habitaciones en piso compartido con todas las garantías jurídicas',
    descripcion:
      'El alquiler de habitaciones dentro de una vivienda no queda plenamente amparado por la LAU (que protege la vivienda habitual completa), sino que se rige por el Código Civil y los pactos entre las partes. Esa flexibilidad puede convertirse en un problema si el contrato no está bien redactado: convivencia conflictiva, disputas sobre zonas comunes, fianzas no devueltas o inquilinos que se niegan a marcharse. Nuestro equipo redacta contratos de habitación que regulan con precisión cada aspecto, protegiendo tanto al propietario como al inquilino desde el primer día.',
    image: '/gestoria6.jpg',
    imageAlt: 'Contrato de alquiler de habitación en piso compartido',
    paraQuien: [
      'Propietarios que alquilan habitaciones de su vivienda habitual',
      'Gestores de coliving o pisos compartidos con varios inquilinos',
      'Inquilinos que quieren revisar condiciones antes de firmar',
      'Situaciones de sustitución de habitante o incorporación de nuevo compañero',
    ],
    incluye: [
      'Regulación de uso de zonas comunes (cocina, baño, salón)',
      'Normas de convivencia y prohibiciones pactadas',
      'Fianza, condiciones de devolución y estado inicial',
      'Duración, prórrogas y condiciones de salida anticipada',
      'Cláusula de sustitución de habitante si procede',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita datos del propietario, inquilino, habitación y normas de la vivienda. El formulario es guiado y rápido.' },
      { num: '02', titulo: 'Redacción personalizada', desc: 'Nuestros gestores adaptan el contrato a tu situación: número de habitantes, zonas comunes, duración pactada y fianza.' },
      { num: '03', titulo: 'Listo para firmar', desc: 'Recibes el PDF en 48h, firmable digitalmente por todas las partes. Incluye inventario de la habitación como anexo.' },
    ],
    faq: [
      {
        q: '¿Los contratos de habitación se rigen por la LAU?',
        a: 'No directamente. La LAU protege el arrendamiento de vivienda habitual completa. El alquiler de habitaciones se rige por el Código Civil (art. 1542 y siguientes) y los acuerdos entre partes, con más libertad pero también más riesgo sin contrato escrito.',
      },
      {
        q: '¿Cuánta fianza debo pedir por una habitación?',
        a: 'No hay mínimo legal fijado, pero lo habitual es una mensualidad. Nuestro contrato incluye la cláusula de fianza y el procedimiento de devolución para evitar conflictos al finalizar.',
      },
      {
        q: '¿Puedo poner normas de convivencia en el contrato?',
        a: 'Sí, y es muy recomendable. El contrato puede incluir normas sobre uso de zonas comunes, horarios de silencio, invitados, mascotas o limpieza. Todo lo que se regule en el contrato es exigible legalmente.',
      },
      {
        q: '¿Qué ocurre si el inquilino se niega a marcharse?',
        a: 'Sin contrato escrito, el proceso de desahucio es más complejo. Con nuestro contrato, la fecha de fin y las condiciones de salida quedan claras, lo que facilita enormemente cualquier reclamación legal.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'alquiler-local-comercial', nombre: 'Alquiler Local Comercial', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  'alquiler-local-comercial': {
    nombre: 'Contrato de Alquiler de Local Comercial',
    precio: 145,
    categoria: 'Alquiler',
    tagline: 'Protege tu negocio con un contrato adaptado a la LAU empresarial',
    descripcion:
      'El alquiler de locales comerciales se rige por el Título III de la LAU (uso distinto de vivienda), donde la libertad de pactos entre las partes es mucho mayor que en el alquiler residencial. Sin embargo, esa libertad puede ser un arma de doble filo: sin cláusulas bien redactadas, el arrendatario puede quedarse sin derecho de traspaso, sin derecho de tanteo ante una venta, con rentas que escalan muy por encima del IPC o con obligaciones de obra injustas. Nuestro equipo jurídico protege tanto al propietario del local como al empresario que va a desarrollar allí su actividad.',
    image: '/gestoria2.jpg',
    imageAlt: 'Firma de contrato de alquiler de local comercial',
    paraQuien: [
      'Propietarios de locales comerciales o bajos que quieren arrendar',
      'Empresarios, autónomos y pymes que van a abrir un negocio',
      'Operaciones con obras iniciales o adaptaciones del local',
      'Arrendamientos con renta variable o ligada a facturación',
    ],
    incluye: [
      'Régimen LAU para uso distinto de vivienda',
      'Actualización de renta libre o por IPC según pacto',
      'Régimen de obras, mejoras y estado inicial del local',
      'Derecho de tanteo y retracto ante venta del local',
      'Garantías adicionales (aval bancario, depósito)',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita los datos del propietario, arrendatario, local y condiciones económicas. Incluye la actividad que vas a desarrollar.' },
      { num: '02', titulo: 'Revisión por gestor experto', desc: 'Nuestros gestores verifican la compatibilidad del uso con la licencia, redactan el contrato y lo adaptan a las condiciones pactadas.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes el PDF firmable con todas las cláusulas específicas para actividades comerciales. Sin letra pequeña.' },
    ],
    faq: [
      {
        q: '¿Cuánto tiempo dura mínimo un contrato de local comercial?',
        a: 'No hay duración mínima legal para locales comerciales, a diferencia del alquiler de vivienda. La duración es la que acuerden las partes. Lo más habitual es 1 a 5 años con opción de prórroga.',
      },
      {
        q: '¿Puede el arrendatario traspasar el negocio?',
        a: 'Sí, salvo que el contrato lo prohíba expresamente. Si el contrato permite el traspaso, el propietario tiene derecho de tanteo (adquirirlo en iguales condiciones). Nuestro contrato regula este derecho con precisión.',
      },
      {
        q: '¿Quién paga las obras del local?',
        a: 'Depende de lo pactado. Es habitual que el inquilino realice obras de adaptación al inicio. Nuestro contrato regula quién paga las obras, si se amortiza en la renta y qué pasa con las mejoras al finalizar el contrato.',
      },
      {
        q: '¿Puede el propietario subir la renta libremente?',
        a: 'En locales comerciales, la actualización de renta es libre y se rige por lo pactado en el contrato. Si no se pacta nada, se aplica el IPC. Nuestro contrato especifica la fórmula exacta de actualización para evitar sorpresas.',
      },
    ],
    relacionados: [
      { slug: 'alquiler-habitaciones', nombre: 'Alquiler de Habitación', precio: 145 },
      { slug: 'alquiler-garaje-trastero', nombre: 'Garaje o Trastero', precio: 130 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  'alquiler-opcion-compra': {
    nombre: 'Contrato de Alquiler con Opción a Compra',
    precio: 145,
    categoria: 'Compraventa',
    tagline: 'Alquila ahora, compra cuando quieras: el contrato más versátil del mercado',
    descripcion:
      'El alquiler con opción a compra es un contrato doble: por un lado regula el arrendamiento de la vivienda durante un período determinado; por otro, otorga al inquilino el derecho exclusivo e irrevocable de adquirirla en ese plazo a un precio previamente pactado, descontando todo o parte de las rentas abonadas. Es la solución ideal para compradores que aún no tienen financiación hipotecaria definitiva pero quieren asegurarse la propiedad, y para vendedores que quieren generar ingresos durante el proceso de venta sin renunciar a ella.',
    image: '/gestoria4.jpg',
    imageAlt: 'Firma de contrato de alquiler con opción a compra',
    paraQuien: [
      'Futuros compradores que aún no tienen financiación aprobada',
      'Vendedores que quieren ingresos por alquiler mientras no se cierra la venta',
      'Familias que necesitan un período de adaptación antes de comprar',
      'Operaciones donde se quiere asegurar el precio de compra futuro hoy',
    ],
    incluye: [
      'Contrato de arrendamiento + derecho de opción integrados',
      'Precio de compra fijado y plazo máximo para ejercitar la opción',
      'Descuento de rentas en el precio final de compra',
      'Prima de opción (señal) y condiciones de devolución',
      'Penalización por no ejercitar la opción en plazo',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita datos de comprador, vendedor, inmueble, renta mensual, precio de compra y plazo de la opción.' },
      { num: '02', titulo: 'Revisión jurídica completa', desc: 'Nuestros gestores verifican la nota simple, redactan el doble contrato y calculan el descuento de rentas sobre el precio final.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes el PDF con los dos contratos integrados (arrendamiento + opción), listo para firma digital de ambas partes.' },
    ],
    faq: [
      {
        q: '¿Puedo deducirme el alquiler del precio de compra?',
        a: 'Sí, es una de las ventajas clave. El contrato puede establecer que el 100 % o un porcentaje pactado de cada mensualidad se descuente del precio final de compra. Nuestro contrato especifica exactamente la fórmula de descuento.',
      },
      {
        q: '¿Qué pasa si decido no comprar al final?',
        a: 'Pierdes la prima de opción (señal inicial pactada) pero no las rentas de alquiler. El arrendamiento continúa o finaliza según los términos del contrato. El vendedor recupera la plena disposición del inmueble.',
      },
      {
        q: '¿El precio de compra puede cambiar durante el período de alquiler?',
        a: 'No. Una vez firmado, el precio de compra queda fijado e inalterable. Esa certeza sobre el precio futuro es precisamente el valor de la opción de compra.',
      },
      {
        q: '¿Necesito notario para ejercitar la opción de compra?',
        a: 'Cuando llega el momento de comprar, sí es necesaria escritura notarial de compraventa, como en cualquier transmisión inmobiliaria. La opción en sí se ejerce mediante comunicación fehaciente al vendedor dentro del plazo pactado.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
    ],
  },

  'prestamo-particulares': {
    nombre: 'Contrato de Préstamo entre Particulares',
    precio: 130,
    categoria: 'Financiación',
    tagline: 'Formaliza el préstamo de capital privado con plena validez jurídica y fiscal',
    descripcion:
      'Un préstamo entre particulares —sea entre familiares, amigos o socios— sin contrato escrito puede convertirse en una fuente de conflictos devastadores: reclamaciones por incumplimiento sin pruebas, obligaciones fiscales incumplidas (Hacienda puede considerar el dinero como una donación encubierta sujeta al Impuesto de Donaciones), o disputas sobre intereses y plazos de devolución. Nuestro contrato regula el importe, los plazos, los intereses pactados y las consecuencias del impago, con plena validez ante juzgados y ante la Agencia Tributaria.',
    image: '/gestoria3.jpg',
    imageAlt: 'Firma de contrato de préstamo entre particulares',
    paraQuien: [
      'Familiares o amigos que prestan o reciben dinero de forma privada',
      'Inversores privados que financian proyectos o negocios',
      'Préstamos para compra o reforma de inmueble entre conocidos',
      'Comunidades de propietarios que necesitan financiación temporal',
    ],
    incluye: [
      'Importe, plazos de devolución y cuotas detalladas',
      'Tipo de interés remuneratorio o préstamo sin interés (0 %)',
      'Cláusulas de vencimiento anticipado por impago',
      'Garantías opcionales (aval personal, hipoteca, prenda)',
      'Nota fiscal: tributación correcta ante la AEAT incluida',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita los datos del prestamista, prestatario, importe, plazo e interés pactado. El formulario es guiado y confidencial.' },
      { num: '02', titulo: 'Redacción y revisión fiscal', desc: 'Nuestros gestores redactan el contrato y verifican que el tratamiento fiscal sea correcto para ambas partes ante Hacienda.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes el PDF con el contrato de préstamo, instrucciones de firma y nota fiscal con las obligaciones tributarias.' },
    ],
    faq: [
      {
        q: '¿Un préstamo entre familiares tiene que tributar?',
        a: 'Sí. Hacienda puede considerarlo una donación encubierta y liquidar el Impuesto de Donaciones si no existe contrato escrito. Con nuestro contrato, el préstamo tributa correctamente por el Impuesto de Transmisiones Patrimoniales (cuota cero si es sin interés) y queda documentado para cualquier comprobación.',
      },
      {
        q: '¿Puede ser un préstamo sin intereses?',
        a: 'Sí, un préstamo a tipo 0 % es perfectamente válido jurídicamente. Hay que declararlo igualmente en la AEAT, pero no genera cuota a pagar. Nuestro contrato lo regula correctamente para que Hacienda no lo cuestione.',
      },
      {
        q: '¿Qué pasa si el prestatario no devuelve el dinero?',
        a: 'Con el contrato firmado tienes título ejecutivo para reclamar judicialmente. Puedes iniciar un procedimiento monitorio y, si no hay oposición, obtener embargo de bienes. Sin contrato escrito la reclamación es mucho más compleja.',
      },
      {
        q: '¿Puedo incluir garantías adicionales como hipoteca o aval?',
        a: 'Sí. El contrato puede incluir garantías personales (aval de un tercero), garantías reales (prenda sobre bienes muebles) o incluso hipoteca sobre inmueble si las partes lo acuerdan. Te informamos de la mejor opción según el importe.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'alquiler-opcion-compra', nombre: 'Alquiler con Opción a Compra', precio: 145 },
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
    ],
  },

  'alquiler-garaje-trastero': {
    nombre: 'Contrato de Alquiler de Garaje o Trastero',
    precio: 130,
    categoria: 'Alquiler',
    tagline: 'El contrato más ágil y económico para alquilar tu plaza de garaje o trastero',
    descripcion:
      'El alquiler de garajes y trasteros está excluido del régimen de la LAU en sus aspectos de vivienda habitual, lo que significa que las partes tienen total libertad de pactos pero también más exposición a conflictos si no hay contrato escrito: uso del espacio, vehículos permitidos, responsabilidad por daños o robos, duración mínima y devolución de la fianza. Nuestro contrato es sencillo, económico y cubre todos los puntos que habitualmente generan disputas entre propietario e inquilino.',
    image: '/gestoria5.jpg',
    imageAlt: 'Contrato de alquiler de plaza de garaje o trastero',
    paraQuien: [
      'Propietarios de plazas de garaje que quieren alquilarlas',
      'Propietarios de trasteros o almacenes de uso privado',
      'Comunidades de propietarios con espacios sin uso',
      'Inquilinos que quieren garantías de uso exclusivo y devolución de fianza',
    ],
    incluye: [
      'Descripción del espacio y vehículos u objetos permitidos',
      'Duración, prórrogas y condiciones de salida anticipada',
      'Fianza y procedimiento detallado de devolución',
      'Responsabilidad por daños, robos y siniestros',
      'Normas de acceso y uso del espacio común del garaje',
      'Entrega en PDF firmable digitalmente en 24h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Facilita los datos del propietario, arrendatario, ubicación de la plaza o trastero y renta mensual. Solo 3 minutos.' },
      { num: '02', titulo: 'Redacción en 24h', desc: 'Por la sencillez del contrato, nuestro equipo lo entrega en 24h. Incluye fianza, normas de uso y responsabilidad.' },
      { num: '03', titulo: 'Firma digital', desc: 'Ambas partes firman el PDF digitalmente. Queda registro electrónico de la fecha y voluntad de las partes.' },
    ],
    faq: [
      {
        q: '¿Qué pasa si alguien daña mi vehículo en el garaje?',
        a: 'Depende del tipo de garaje y del contrato de arrendamiento. Nuestro contrato incluye una cláusula de responsabilidad que especifica qué daños cubre el arrendador y cuáles son responsabilidad del arrendatario o del seguro correspondiente.',
      },
      {
        q: '¿Es obligatorio pedir fianza por un garaje?',
        a: 'No es obligatorio legalmente, pero es muy recomendable. Lo habitual es una mensualidad de renta. Nuestro contrato incluye la cláusula de fianza con plazo máximo de devolución.',
      },
      {
        q: '¿Puedo alquilar una plaza de garaje que no tiene escritura propia?',
        a: 'Sí. Muchas plazas son parte indivisible del inmueble principal. En ese caso, el contrato regula el derecho de uso de la plaza sin necesidad de que tenga referencia catastral independiente.',
      },
      {
        q: '¿Qué ocurre si el inquilino del garaje no paga?',
        a: 'Con contrato escrito puedes iniciar un procedimiento de desahucio o monitorio. Sin contrato, la reclamación es mucho más difícil. Por eso, incluso para importes pequeños, siempre recomendamos firmar.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'alquiler-habitaciones', nombre: 'Alquiler de Habitación', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  'acompanamiento-reserva-arras': {
    nombre: 'Acompañamiento Reserva hasta Arras',
    precio: 424,
    categoria: 'Servicios Premium',
    tagline: 'Asesoramiento jurídico completo desde la reserva hasta el contrato de arras',
    descripcion:
      'Comprar un inmueble es una de las decisiones más importantes de tu vida. Desde la firma del contrato de reserva hasta el contrato de arras, hay múltiples pasos críticos donde un error puede costarte miles de euros: contratos mal redactados, cargas ocultas en el registro, problemas urbanísticos o cláusulas abusivas. Nuestro servicio premium te acompaña con asesoramiento jurídico especializado en cada etapa, revisando toda la documentación y protegiendo tus intereses en todo momento.',
    image: '/gestoria1.jpg',
    imageAlt: 'Asesoramiento jurídico en compraventa de inmuebles',
    paraQuien: [
      'Compradores que quieren seguridad jurídica total en su compra',
      'Personas que van a comprar su primera vivienda y necesitan orientación',
      'Operaciones con agencias inmobiliarias donde quieres verificar todos los contratos',
      'Compras donde detectas cláusulas dudosas o necesitas opinión experta',
    ],
    incluye: [
      'Revisión completa del contrato de reserva con la agencia o particular',
      'Análisis exhaustivo de nota simple registral: cargas, hipotecas, embargos',
      'Revisión de documentación urbanística: cédula, licencias, ITE',
      'Redacción personalizada del contrato de arras (penitenciales o confirmatorias)',
      'Asesoramiento telefónico y email durante todo el proceso',
      'Atención prioritaria · Entrega en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el servicio', desc: 'Facilítanos los datos básicos de la operación y la documentación que tengas hasta el momento.' },
      { num: '02', titulo: 'Revisión jurídica completa', desc: 'Nuestro equipo legal analiza el contrato de reserva, la nota registral y la documentación urbanística. Te informamos de cualquier riesgo detectado.' },
      { num: '03', titulo: 'Acompañamiento personalizado', desc: 'Te asesoramos en cada paso: negociación de cláusulas, preparación del contrato de arras y resolución de dudas hasta la firma.' },
    ],
    faq: [
      {
        q: '¿Qué incluye exactamente el servicio?',
        a: 'Revisión del contrato de reserva, análisis completo de la nota registral, revisión urbanística del inmueble, redacción del contrato de arras personalizado y asesoramiento continuo durante todo el proceso hasta la firma de arras.',
      },
      {
        q: '¿En qué me ayuda revisar la nota registral?',
        a: 'La nota registral revela cargas ocultas como hipotecas, embargos, usufructos o servidumbres que pueden afectar gravemente a tu compra. Nuestro análisis identifica estos riesgos y te explica cómo resolverlos antes de firmar arras.',
      },
      {
        q: '¿Puedo contratar este servicio si ya firmé la reserva?',
        a: 'Sí, aunque lo ideal es contratarlo antes. Si ya firmaste la reserva, revisaremos el contrato y te asesoraremos sobre posibles cláusulas problemáticas y los siguientes pasos hasta las arras.',
      },
      {
        q: '¿Este servicio incluye el contrato de arras?',
        a: 'Sí, incluye la redacción completa y personalizada del contrato de arras (penitenciales o confirmatorias según tu caso), adaptado a los datos de tu operación y con todas las garantías jurídicas.',
      },
    ],
    relacionados: [
      { slug: 'compra-completa-reserva-escritura', nombre: 'Servicio Completo de Compra', precio: 687 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
    ],
  },

  'compra-completa-reserva-escritura': {
    nombre: 'Servicio Completo de Compra: Reserva a Escritura',
    precio: 687,
    categoria: 'Servicios Premium',
    tagline: 'El servicio más completo de gestoría inmobiliaria: te acompañamos desde la reserva hasta la escritura',
    descripcion:
      'Comprar una vivienda implica meses de trámites, documentación compleja y riesgos legales en cada etapa. La mayoría de compradores firman contratos sin entender las cláusulas, aceptan honorarios abusivos de agencias, o descubren problemas registrales cuando ya es tarde. Nuestro servicio integral te protege en todo el proceso: revisamos contratos con agencias, analizamos documentación registral y urbanística, coordinamos con la notaría y te asesoramos hasta que firmes la escritura. Es como tener un gestor experto inmobiliario de confianza a tu lado en cada paso.',
    image: '/gestoria4.jpg',
    imageAlt: 'Servicio completo de gestoría para compraventa de vivienda',
    paraQuien: [
      'Compradores que quieren la máxima tranquilidad durante todo el proceso',
      'Personas que van a comprar con agencia y quieren revisar todos los contratos',
      'Operaciones complejas con hipoteca, obras pendientes o documentación irregular',
      'Compradores que valoran su tiempo y prefieren delegar la gestión legal',
    ],
    incluye: [
      'Gestión completa del proceso: revisión de reserva, arras y preparación de escritura',
      'Revisión de contratos con agencias inmobiliarias y notas de encargo',
      'Análisis de honorarios de agencia: verificación de cumplimiento legal',
      'Análisis exhaustivo de documentación registral: cargas, titularidad, hipotecas',
      'Revisión de documentación urbanística completa: ITE, cédula, licencias',
      'Coordinación con notaría para preparación de escritura',
      'Asesoramiento prioritario: email, teléfono y WhatsApp',
      'Seguimiento continuo hasta el día de la firma ante notario',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el servicio', desc: 'Nos proporcionas los datos de la operación y toda la documentación disponible: reserva, nota registral, contratos de agencia, etc.' },
      { num: '02', titulo: 'Auditoría jurídica completa', desc: 'Revisamos contratos, documentación registral, urbanística y honorarios de agencia. Identificamos riesgos y cláusulas abusivas.' },
      { num: '03', titulo: 'Acompañamiento hasta escritura', desc: 'Te asesoramos en cada etapa: negociación con agencia, firma de arras, coordinación con notaría y preparación de la escritura. Estamos contigo hasta el final.' },
    ],
    faq: [
      {
        q: '¿Qué diferencia hay con el servicio de Acompañamiento Reserva-Arras?',
        a: 'Este servicio es más completo: incluye todo lo anterior PLUS revisión de contratos con agencias, notas de encargo, honorarios, coordinación con notaría y acompañamiento hasta la firma de la escritura pública. Es el servicio premium total.',
      },
      {
        q: '¿Revisáis los honorarios que me cobra la agencia?',
        a: 'Sí, verificamos que los honorarios de la agencia cumplen la normativa, que no hay cláusulas abusivas en la nota de encargo y que los importes son razonables según el mercado. Te asesoramos si detectamos irregularidades.',
      },
      {
        q: '¿Coordinais con la notaría?',
        a: 'Sí, nos encargamos de coordinar con la notaría para la preparación de la escritura, verificamos el borrador y nos aseguramos de que todos los documentos estén listos para el día de la firma.',
      },
      {
        q: '¿Cuánto dura el servicio?',
        a: 'Desde que lo contratas hasta que firmas la escritura ante notario. Habitualmente el proceso de compra dura entre 2 y 4 meses. Estamos contigo durante todo ese tiempo con asesoramiento continuo.',
      },
      {
        q: '¿Puedo contratar este servicio si ya firmé la reserva o las arras?',
        a: 'Sí, te incorporamos al proceso en la fase en que estés. Revisaremos lo ya firmado para identificar riesgos y te acompañaremos en los pasos restantes hasta escritura.',
      },
    ],
    relacionados: [
      { slug: 'ayuda-en-la-compra', nombre: 'Ayuda en la compra', precio: 495 },
      { slug: 'acompanamiento-reserva-arras', nombre: 'Acompañamiento Reserva-Arras', precio: 424 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
    ],
  },

  'compra-completa-parking-trastero': {
    nombre: 'Compra Completa Parking o Trastero',
    precio: 295,
    categoria: 'Servicios Premium',
    tagline: 'Gestor asignado desde la reserva hasta notaría, ITP y registro',
    descripcion:
      'Comprar una plaza de parking o un trastero parece sencillo, pero los problemas aparecen cuando no se verifica la nota simple, las servidumbres de acceso, la deuda de comunidad o el ITP. Un gestor inmobiliario de Inmonest te acompaña en todo el proceso: reserva, arras, negociación, tramitación, notaría, liquidación del impuesto e inscripción registral.',
    image: '/gestoria9.jpg',
    imageAlt: 'Compra de parking o trastero con gestoría inmobiliaria',
    paraQuien: [
      'Compradores de plaza de parking o trastero entre particulares',
      'Quien compra un garaje vinculado o independiente de una vivienda',
      'Personas que quieren evitar errores en el ITP o en la inscripción registral',
      'Compradores que valoran tener un gestor experto en anejos a su lado',
    ],
    incluye: [
      'Gestor inmobiliario asignado durante todo el proceso',
      'Contrato de reserva de compra adaptado al inmueble',
      'Redacción y revisión de contrato de arras',
      'Asesoramiento en negociación con el vendedor',
      'Verificación de nota simple registral y cargas',
      'Comprobación de servidumbres y cuota de comunidad',
      'Coordinación con notaría para la escritura pública',
      'Liquidación del ITP y gestión de inscripción registral',
    ],
    pasos: [
      { num: '01', titulo: 'Primera consulta', desc: 'Tu gestor analiza la operación: tipo de inmueble, precio, vendedor y documentación disponible.' },
      { num: '02', titulo: 'Reserva y arras', desc: 'Redactamos reserva y arras adaptadas a parking o trastero. Te asesoramos en la negociación.' },
      { num: '03', titulo: 'Tramitación y notaría', desc: 'Verificamos cargas, coordinamos con comunidad y vendedor, y preparamos la escritura.' },
      { num: '04', titulo: 'ITP y registro', desc: 'Liquidamos el impuesto y gestionamos la inscripción del inmueble a tu nombre en el Registro.' },
    ],
    faq: [
      {
        q: '¿Cuánto cuesta el servicio completo?',
        a: '295€ IVA incluido. Tarifa plana por acompañamiento integral desde la reserva hasta la inscripción registral.',
      },
      {
        q: '¿Incluye la liquidación del ITP?',
        a: 'Sí. Te guiamos en el cálculo y presentación del Impuesto de Transmisiones Patrimoniales. El importe del impuesto lo abona el comprador aparte del precio de compra.',
      },
      {
        q: '¿Puedo contratar si ya firmé las arras?',
        a: 'Sí. Podemos incorporarnos en la fase en que estés y acompañarte en los trámites restantes hasta notaría, ITP y registro.',
      },
      {
        q: '¿Sirve para parking vinculado a un piso?',
        a: 'Sí. Tanto para plazas independientes como anejas a una vivienda. Verificamos la concordancia registral y la cuota de participación en la comunidad.',
      },
    ],
    relacionados: [
      { slug: 'arras-parking-garage', nombre: 'Arras Parking/Garaje', precio: 145 },
      { slug: 'compra-completa-reserva-escritura', nombre: 'Compra Completa Vivienda', precio: 687 },
      { slug: 'revision-correccion-arras', nombre: 'Revisión + Corrección Arras', precio: 120 },
    ],
  },

  'pack-revision-reserva-alquiler': {
    nombre: 'Pack Revisión y Redacción: Reserva + Contrato de Alquiler',
    precio: 169,
    categoria: 'Alquiler',
    tagline: 'Dos contratos esenciales en un solo servicio integral',
    descripcion: 'Servicio completo que incluye la revisión jurídica del contrato de reserva que vas a firmar y la redacción personalizada del contrato de alquiler LAU definitivo. Ideal para inquilinos que quieren seguridad desde el primer paso y ahorrarse problemas posteriores.',
    image: '/gestoria2.jpg',
    imageAlt: 'Revisión y redacción de contratos de alquiler',
    paraQuien: [
      'Inquilinos que van a reservar un piso y firmar contrato de alquiler',
      'Personas que quieren revisar la reserva antes de entregar dinero',
      'Casos donde la inmobiliaria o propietario ofrece su propio contrato',
      'Alquileres donde se prefiere tener todo revisado por un gestor experto',
    ],
    incluye: [
      'Revisión completa del contrato de reserva que te ofrezcan',
      'Redacción del contrato de alquiler LAU personalizado',
      'Adaptado a la Ley de Vivienda 2026',
      'Cláusulas de actualización de renta y fianza',
      'Condiciones suspensivas de protección al inquilino',
      'Entrega de ambos documentos en PDF firmable en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Envía el contrato de reserva', desc: 'Súbenos el contrato de reserva que te han dado. Nuestro equipo lo revisa en detalle.' },
      { num: '02', titulo: 'Revisión y redacción', desc: 'Analizamos cláusulas abusivas y redactamos tu contrato de alquiler personalizado.' },
      { num: '03', titulo: 'Recibes ambos documentos', desc: 'En 48h tienes el informe de revisión de la reserva y tu contrato de alquiler listo para firmar.' },
    ],
    faq: [
      {
        q: '¿Puedo contratar solo la revisión de la reserva?',
        a: 'Sí, pero este pack ahorra 20€ frente a contratar ambos servicios por separado. Es la opción más completa para tener todo cubierto desde el principio.',
      },
      {
        q: '¿Qué pasa si la reserva tiene cláusulas abusivas?',
        a: 'Te indicamos qué cláusulas son problemáticas, te explicamos por qué y te sugerimos modificaciones que puedes solicitar antes de firmar.',
      },
      {
        q: '¿El contrato de alquiler incluye cláusulas de actualización de renta?',
        a: 'Sí, está adaptado a la Ley de Vivienda 2026 con límites de subida según la zona tensionada o no. Todo según normativa vigente.',
      },
      {
        q: '¿Cuánto tiempo tengo para usar el contrato de alquiler?',
        a: 'El contrato es tuyo de por vida. Puedes usarlo cuando lo necesites, sin caducidad ni límite de tiempo.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
      { slug: 'alquiler-habitaciones', nombre: 'Alquiler de Habitación', precio: 145 },
    ],
  },

  'arras-parking-garage': {
    nombre: 'Contrato de Arras para Compraventa de Parking o Garaje',
    precio: 145,
    categoria: 'Compraventa',
    tagline: 'Asegura la compra de tu plaza de parking o garaje con garantías',
    descripcion: 'Contrato de arras específicamente adaptado para la compraventa de plazas de parking o garajes. Incluye cláusulas especiales sobre acceso, uso, cargas, servidumbres y verificación registral. Protege tanto a comprador como vendedor en este tipo particular de inmuebles.',
    image: '/gestoria5.jpg',
    imageAlt: 'Contrato de arras para parking',
    paraQuien: [
      'Compradores de plazas de parking o garajes',
      'Vendedores que quieren formalizar la reserva con seguridad',
      'Operaciones de compraventa de parkings en comunidades',
      'Casos donde se requiere verificar acceso y servidumbres',
    ],
    incluye: [
      'Redacción personalizada para parking o garaje',
      'Revisión de nota simple registral',
      'Cláusulas de desistimiento adaptadas al inmueble',
      'Verificación de cargas y servidumbres de paso',
      'Comprobación de acceso y uso permitido',
      'Entrega en PDF firmable digitalmente en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Solicita el contrato', desc: 'Completa el formulario con los datos del parking/garaje, comprador y vendedor.' },
      { num: '02', titulo: 'Revisión registral', desc: 'Verificamos la nota registral, cargas, servidumbres y situación legal del inmueble.' },
      { num: '03', titulo: 'Entrega del contrato', desc: 'Recibes el contrato personalizado en PDF firmable en menos de 48h.' },
    ],
    faq: [
      {
        q: '¿Es diferente a las arras de una vivienda?',
        a: 'Sí, incluye cláusulas específicas sobre acceso, uso compartido de zonas comunes, servidumbres de paso y limitaciones de uso típicas de parkings.',
      },
      {
        q: '¿Se revisa la situación registral del parking?',
        a: 'Sí, verificamos la nota simple para confirmar titularidad, cargas, hipotecas y cualquier anotación que pueda afectar a la compra.',
      },
      {
        q: '¿Qué pasa si el parking tiene cargas o hipotecas?',
        a: 'Incluimos cláusulas que obligan al vendedor a cancelar las cargas antes de la escritura, protegiendo así al comprador.',
      },
      {
        q: '¿Se puede desistir de la compra?',
        a: 'Sí, con las mismas condiciones que unas arras penitenciales: el comprador pierde la señal, el vendedor devuelve el doble.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'arras-confirmatorias', nombre: 'Arras Confirmatorias', precio: 145 },
      { slug: 'alquiler-garaje-trastero', nombre: 'Alquiler Garaje/Trastero', precio: 130 },
    ],
  },

  'revision-alquiler': {
    nombre: 'Revisión de Contrato de Alquiler',
    precio: 120,
    categoria: 'Revisiones',
    tagline: 'Protege tus derechos antes de firmar el alquiler',
    descripcion:
      '¿Tu casero o la agencia te ha entregado un contrato de alquiler? Lo revisamos en 24 horas para detectar cláusulas abusivas, fianzas ilegales, subidas de renta contrarias a la LAU o condiciones que perjudican al inquilino. Informe claro con lo que debes negociar o eliminar antes de firmar.',
    image: '/familia2.jpg',
    imageAlt: 'Revisión de contrato de alquiler LAU',
    paraQuien: [
      'Inquilinos que van a firmar un contrato LAU propuesto por el propietario',
      'Personas que alquilan por primera vez y no saben qué cláusulas son legales',
      'Inquilinos con contrato en zona tensionada o con garantías adicionales',
      'Quien detecta condiciones confusas sobre fianza, obras o rescisión',
    ],
    incluye: [
      'Revisión de cláusulas conforme a LAU y Ley de Vivienda 2026',
      'Detección de fianzas o garantías ilegales',
      'Análisis de subidas de renta y gastos repercutidos',
      'Informe en PDF con cláusulas a negociar',
      'Entrega en 24 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Envías el contrato', desc: 'Sube el PDF del borrador de alquiler que te han entregado.' },
      { num: '02', titulo: 'Revisión LAU', desc: 'Tu gestor verifica fianza, duración, subidas de renta y cláusulas abusivas.' },
      { num: '03', titulo: 'Informe para negociar', desc: 'Recibes recomendaciones concretas antes de firmar y entregar la fianza.' },
    ],
    faq: [
      {
        q: '¿Las cláusulas abusivas son nulas aunque las firme?',
        a: 'Sí. Las cláusulas contrarias a la LAU o Ley de Vivienda son nulas de pleno derecho, pero es mejor eliminarlas antes para evitar conflictos.',
      },
      {
        q: '¿Y si el propietario se niega a cambiar el contrato?',
        a: 'Puedes firmar sabiendo qué cláusulas son nulas, o buscar otro piso. Un casero que impone condiciones ilegales es señal de alerta.',
      },
      {
        q: '¿Puedo usar el informe si voy a juicio?',
        a: 'Sí. El informe es un dictamen jurídico válido como prueba en reclamaciones por cláusulas abusivas.',
      },
      {
        q: '¿Revisáis contratos de habitación?',
        a: 'Este servicio cubre alquiler LAU de vivienda. Para habitación en piso compartido, consulta nuestro contrato de alquiler de habitación.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato de Alquiler LAU', precio: 145 },
      { slug: 'pack-revision-reserva-alquiler', nombre: 'Pack Reserva + Alquiler', precio: 169 },
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
    ],
  },

  ...GESTORIA_SERVICIOS_ADICIONALES,
}

export function generateStaticParams() {
  return Object.keys(SERVICIOS).map((servicio) => ({ servicio }))
}

export const dynamicParams = false


export async function generateMetadata({
  params,
}: {
  params: Promise<{ servicio: string }>
}): Promise<Metadata> {
  const { servicio } = await params
  const data = SERVICIOS[servicio]
  if (!data) return {}
  const seoTitle =
    servicio === 'contrato-alquiler'
      ? `Contrato de Alquiler LAU 【${data.precio}€】 Ley Vivienda 2026 · Entrega 48h`
      : servicio === 'arras-penitenciales'
        ? `Contrato arras penitenciales 【${data.precio}€】 · 48h · Entre particulares`
        : servicio === 'alquiler-temporada'
          ? `Contrato alquiler temporada 【${data.precio}€】 · Causa LAU · 48h`
          : servicio === 'pack-arras-revision-documental'
        ? `Pack Arras Plus Comprador 【${data.precio}€】 Arras + Revisión Documental`
        : servicio === 'ayuda-en-la-compra'
          ? `Ayuda en la compra 【${data.precio}€】 Gestor online hasta escritura`
        : servicio === 'pack-arras-plus-vendedor'
          ? `Pack Arras Plus Vendedor 【${data.precio}€】 Arras + Documentación para Escritura`
          : servicio === 'pack-due-diligence-precompra'
            ? `Due Diligence Pre-Compra 【${data.precio}€】 Informe documental · 100 % online`
            : servicio === 'venta-completa-reserva-escritura'
              ? `Vender piso sin comisiones 【${data.precio}€】 hasta escritura`
              : servicio === 'compra-completa-reserva-escritura'
                ? `Comprar piso sin agencia 【${data.precio}€】 hasta escritura`
                : servicio === 'rescision-alquiler'
                  ? `Rescisión alquiler y fianza 【${data.precio}€】 acta LAU`
                  : servicio === 'contrato-compraventa'
                    ? `Contrato compraventa privado 【${data.precio}€】 particulares`
                    : `${data.nombre} — Gestoría inmobiliaria`
  const seoDescription =
    servicio === 'contrato-alquiler'
      ? `Contrato alquiler LAU por gestoría inmobiliaria online. ${data.precio}€ IVA incl., Ley Vivienda 2026, entrega 48 h. Contrata online o WhatsApp — toda España.`
      : servicio === 'arras-penitenciales'
        ? `Arras penitenciales redactadas por gestor: ${data.precio}€ IVA incl., nota simple revisada, entrega 48 h. Contrata o escribe por WhatsApp.`
        : servicio === 'alquiler-temporada'
          ? `Alquiler por temporada con causa acreditada. ${data.precio}€ IVA incl., sin prórroga LAU automática. Gestor asignado · 48 h · WhatsApp.`
          : servicio === 'pack-arras-revision-documental'
        ? `Arras penitenciales + revisión documental completa para compradores entre particulares. ${data.precio}€ IVA incl. Informe en 3-5 días.`
        : servicio === 'ayuda-en-la-compra'
          ? `Arras, revisión documental y gestor online durante tu compra (particular, agencia o banco). ${data.precio}€ IVA incl. Hasta escritura.`
        : servicio === 'pack-arras-plus-vendedor'
          ? `Arras penitenciales + recopilación y análisis documental para vendedores particulares. ${data.precio}€ IVA incl. Informe en 3-5 días.`
          : servicio === 'pack-due-diligence-precompra'
            ? `Auditoría documental tras arras: registro, comunidad, urbanismo e ITE. ${data.precio}€ IVA incl. Informe en 3–5 días. Trámite 100 % online con gestor asignado.`
            : servicio === 'venta-completa-reserva-escritura'
              ? `Vendes de particular a particular con comprador ya encontrado. Gestor asignado: contratos, documentación y notaría. ${data.precio}€ IVA incl. 0 % comisión sobre el precio del piso.`
              : servicio === 'compra-completa-reserva-escritura'
                ? `Compras a un particular con precio acordado. Due diligence, arras con hipoteca y acompañamiento hasta escritura. ${data.precio}€ IVA incl. Sin comisión de captación.`
                : servicio === 'rescision-alquiler'
                  ? `Acta de rescisión, entrega de llaves y liquidación de fianza conforme a LAU. ${data.precio}€ IVA incl. Evita conflictos al finalizar el alquiler. Entrega 48 h.`
                  : servicio === 'contrato-compraventa'
                    ? `Contrato privado de compraventa entre particulares: precio, pagos, entrega y garantías. ${data.precio}€ IVA incl. Gestoría online en 48 h.`
                    : `${data.tagline}. Redactado por gestores especializados. Desde ${data.precio} €. Entrega en 48h.`
  const ogDeliveryLine =
    servicio === 'pack-due-diligence-precompra'
      ? `${data.precio} € · Informe en 3–5 días · 100 % online`
      : `${data.precio} € · Entrega en 48h.`

  // Overrides SEO (Bloque 2): title/description únicos por servicio thin o canibalizado
  const enhance = SEO_ENHANCE_TITLE[`/gestoria/${servicio}`]

  return withGestoriaIndexRobots(`/gestoria/${servicio}`, {
    title: enhance?.title ?? seoTitle,
    description: enhance?.description ?? seoDescription,
    alternates: { canonical: `${BASE_URL}/gestoria/${servicio}` },
    openGraph: {
      title: enhance ? data.nombre : `${data.nombre}`,
      description: `${data.tagline}. ${ogDeliveryLine}`,
      url: `${BASE_URL}/gestoria/${servicio}`,
      type: 'website',
      siteName: 'Inmonest',
      locale: 'es_ES',
    },
  })
}

export default async function ServicioGestoriaPage({
  params,
}: {
  params: Promise<{ servicio: string }>
}) {
  const { servicio } = await params
  const data = SERVICIOS[servicio]
  if (!data) notFound()

  const visuals = getServicioImages(servicio)
  const waMessage = gestoriaServicioWhatsAppMessage(servicio, data.nombre)
  const waHref = buildGestoriaWhatsAppHref(waMessage)

  const schemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.nombre,
    description: data.tagline,
    url: `${BASE_URL}/gestoria/${servicio}`,
    provider: { '@type': 'Organization', name: 'Inmonest', url: BASE_URL },
    areaServed: { '@type': 'Country', name: 'España' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: String(data.precio),
    },
  })

  const faqSchemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  })

  const breadcrumbJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Gestoría', item: `${BASE_URL}/gestoria` },
      { '@type': 'ListItem', position: 3, name: data.nombre, item: `${BASE_URL}/gestoria/${servicio}` },
    ],
  })

  const incluye = withFirmaCertIncluido(data.incluye)
  const alquilerVariant = servicioSlugToAlquilerVariant(servicio)
  const alquilerPanelId =
    alquilerVariant === 'temporada'
      ? 'panel-gestoria-temporada'
      : alquilerVariant === 'habitacion'
        ? 'panel-gestoria-habitacion'
        : 'panel-gestoria-lau'
  const arrasVariant = servicioSlugToArrasVariant(servicio)
  const arrasPanelId =
    arrasVariant === 'confirmatorias' ? 'panel-gestoria-arras-confirmatorias' : 'panel-gestoria-arras'
  const dueDiligencePack = servicioSlugIsDueDiligencePack(servicio)
  const dueDiligencePanelId = 'panel-gestoria-due-diligence'
  const ventaCompletaPack = servicio === 'venta-completa-reserva-escritura'
  const compraCompletaPack = servicio === 'compra-completa-reserva-escritura'
  const ayudaCompraPack = servicio === 'ayuda-en-la-compra'
  const completaPack = ventaCompletaPack || compraCompletaPack
  const showTramiteOnlineNote = Boolean(
    alquilerVariant || arrasVariant || dueDiligencePack || completaPack || ayudaCompraPack,
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaJson }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson }} />
      <Navbar />
      <WhatsAppButton />

      <GestoriaHeroFullBleed
        imageSrc={visuals.hero.src}
        imageAlt={visuals.hero.alt}
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Gestoría', href: '/gestoria' },
          { label: 'Servicios', href: '/servicios' },
          { label: data.nombre },
        ]}
      >
        <div className="max-w-3xl">
          <span className="mb-5 inline-block rounded-full border border-gold-400/40 bg-gold-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-200">
            {data.categoria}
          </span>
          <h1 className="mb-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{data.nombre}</h1>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{data.tagline}</p>
          {showTramiteOnlineNote ? (
            <GestoriaTramiteOnlineNote variant="hero-dark" className="mb-5 max-w-xl" />
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-3xl font-bold text-gold-400 sm:text-4xl">{data.precio} €</span>
            <span className="text-xs text-white/55">IVA incluido</span>
            <span className="hidden text-sm text-white/60 sm:inline">
              {dueDiligencePack || ayudaCompraPack
                ? '· Informe en 3–5 días · 100 % online'
                : '· Entrega en 48h · PDF firmable'}
            </span>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <GestoriaContratarCtaPair
              variant="hero-light"
              primaryHref={`/gestoria/solicitar/${servicio}`}
              primaryLabel={`Solicitar ahora — ${data.precio} €`}
            />
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </GestoriaHeroFullBleed>

      {ayudaCompraPack ? (
        <>
          <GestoriaTramiteOnlineSection
            ciudad="toda España"
            panelAnchorId="panel-gestoria-demo"
            tipo="ayuda-compra"
          />
          <CompletaServiciosDetalle
            meta={getAyudaCompraServicioMeta()}
            lugarNombre="toda España"
            solicitarHref={`/gestoria/solicitar/${servicio}`}
            modalidadOverlay="100 % online · gestor asignado · acompañamiento hasta notaría"
            tarifaDescripcion="Sin comisión sobre el precio del piso. Gestor real por WhatsApp, email y teléfono hasta la escritura pública. Válido comprando a particular, con agencia o a un banco."
          />
          <div id="panel-gestoria-demo" className="scroll-mt-24">
            <GestoriaPanelShowcase servicioLabel="ayuda en la compra" />
          </div>
        </>
      ) : null}

      {completaPack ? (
        <GestoriaCompletaNacionalAboveFold
          modo={ventaCompletaPack ? 'venta' : 'compra'}
          precio={data.precio}
          solicitarHref={`/gestoria/solicitar/${servicio}`}
        />
      ) : null}

      {completaPack ? (
        <GestoriaServicioFaqAboveFold
          title={
            ventaCompletaPack
              ? 'Preguntas frecuentes: vender sin comisiones hasta escritura'
              : 'Preguntas frecuentes: comprar piso con gestor hasta escritura'
          }
          faqs={data.faq}
        />
      ) : null}

      {servicio === 'rescision-alquiler' || servicio === 'contrato-compraventa' ? (
        <GestoriaServicioStrikeConversion servicio={servicio} />
      ) : null}

      {servicio === 'contrato-alquiler' ? <GestoriaContratoAlquilerStrikeConversion /> : null}

      <GestoriaGscTopTrafficTestimonios servicio={servicio} />

      {servicio === 'rescision-alquiler' || servicio === 'contrato-compraventa' ? (
        <GestoriaServicioFaqAboveFold
          title={
            servicio === 'rescision-alquiler'
              ? 'Preguntas frecuentes sobre rescisión de alquiler y fianza'
              : 'Preguntas frecuentes sobre contrato de compraventa privado'
          }
          faqs={data.faq}
        />
      ) : null}

      {alquilerVariant ? (
        <GestoriaAlquilerTramiteOnlineSection
          ciudadNombre="toda España"
          panelAnchorId={alquilerPanelId}
          variant={alquilerVariant}
        />
      ) : null}
      {arrasVariant ? (
        <GestoriaArrasTramiteOnlineSection
          ciudadNombre="toda España"
          panelAnchorId={arrasPanelId}
          variant={arrasVariant}
        />
      ) : null}
      {dueDiligencePack ? (
        <GestoriaDueDiligenceTramiteOnlineSection
          ciudadNombre="toda España"
          panelAnchorId={dueDiligencePanelId}
        />
      ) : null}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 space-y-16">

        {/* ── DESCRIPCIÓN + CTA ─────────────────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">¿Qué es el {data.nombre.toLowerCase()}?</h2>
            <p className="text-gray-600 leading-relaxed text-[1.05rem]">{data.descripcion}</p>

            <div>
              <h3 className="font-semibold text-gray-800 mb-3">¿Para quién es este contrato?</h3>
              <ul className="space-y-2">
                {data.paraQuien.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                    <GestoriaCheckIcon className="mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tarjeta CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-cream-100 border border-gold-300 rounded-2xl p-6 space-y-4">
              <p className="text-sm text-gold-700 font-medium uppercase tracking-wide">{data.categoria}</p>
              <h3 className="text-xl font-bold text-gray-900">{data.nombre}</h3>
              <div>
                <p className="text-4xl font-bold text-gold-500">{data.precio} €</p>
                <p className="text-xs text-gray-500 mt-1">IVA incluido</p>
              </div>
              <ul className="space-y-2">
                {incluye.slice(0, 4).map((inc, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <GestoriaCheckIcon className="mt-0.5" />
                    {inc}
                  </li>
                ))}
              </ul>
              <GestoriaContratarCtaPair
                variant="stack"
                primaryHref={`/gestoria/solicitar/${servicio}`}
                primaryLabel={`Contratar — ${data.precio} €`}
              />
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-emerald-500/60 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold py-2.5 px-4 rounded-xl transition-colors text-sm"
              >
                WhatsApp — gestor en 24 h
              </a>
              <Link
                href="#gestor-daniel"
                className="block w-full text-center border border-gold-500 text-gold-600 hover:bg-cream-100 font-medium py-2.5 px-4 rounded-xl transition-colors text-sm"
              >
                Hablar con Daniel
              </Link>
            </div>
          </div>
        </section>

        {alquilerVariant ? (
          <GestoriaAlquilerModulosCompletos
            variant={alquilerVariant}
            ciudadNombre="toda España"
            solicitarHref={`/gestoria/solicitar/${servicio}`}
            panelAnchorId={alquilerPanelId}
            partes={{ tramiteOnline: false }}
          />
        ) : null}

        {arrasVariant ? (
          <GestoriaArrasModulosCompletos
            variant={arrasVariant}
            ciudadNombre="toda España"
            solicitarHref={`/gestoria/solicitar/${servicio}`}
            panelAnchorId={arrasPanelId}
            partes={{ tramiteOnline: false }}
          />
        ) : null}

        {dueDiligencePack ? (
          <GestoriaDueDiligenceModulosCompletos
            ciudadNombre="toda España"
            solicitarHref={`/gestoria/solicitar/${servicio}`}
            panelAnchorId={dueDiligencePanelId}
            partes={{ tramiteOnline: false }}
          />
        ) : null}

        {completaPack ? (
          <>
            <GestoriaCompletaModalidadSections
              modo={ventaCompletaPack ? 'venta' : 'compra'}
              lugarNombre="toda España"
              solicitarHref={`/gestoria/solicitar/${servicio}`}
              tramiteOnlineOverride={
                ventaCompletaPack
                  ? {
                      titulo: 'Tu venta completa en toda España sin ir a ninguna oficina',
                    }
                  : {
                      titulo: 'Tu compra completa en toda España sin ir a ninguna oficina',
                    }
              }
            />
            <CompletaServiciosDetalle
              modo={ventaCompletaPack ? 'venta' : 'compra'}
              lugarNombre="toda España"
              solicitarHref={`/gestoria/solicitar/${servicio}`}
            />
            <GestoriaCompletaNacionalConversion modo={ventaCompletaPack ? 'venta' : 'compra'} />
            <div id="panel-gestoria-demo" className="scroll-mt-24">
              <GestoriaPanelShowcase servicioLabel={data.nombre.toLowerCase()} />
            </div>
            {ventaCompletaPack ? (
              <>
                <BarcelonaCompletaBarriosHubSection modo="venta" />
                <InmonestOficinaBarcelonaSection
                  backHref="/gestoria/venta-completa-reserva-escritura/barcelona"
                  backLabel="← Venta completa Barcelona (hub)"
                />
              </>
            ) : (
              <>
                <BarcelonaCompletaBarriosHubSection modo="compra" />
                <InmonestOficinaBarcelonaSection
                  backHref="/gestoria/compra-completa-reserva-escritura/barcelona"
                  backLabel="← Compra completa Barcelona (hub)"
                />
              </>
            )}
          </>
        ) : null}

        {arrasVariant === 'penitenciales' ? (
          <GestoriaLandingCiudadesGrid landingId="contrato-arras" />
        ) : null}

        {/* ── QUÉ INCLUYE ──────────────────────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">¿Qué incluye el servicio?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {incluye.map((inc, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <GestoriaCheckIcon size="md" className="mt-0.5" />
                <span className="text-gray-700 text-sm">{inc}</span>
              </div>
            ))}
          </div>
        </section>

        <GestoriaBlindajeOperacion servicioSlug={servicio} />

        {!completaPack && !ayudaCompraPack ? (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cómo funciona</h2>
            <div
              className={`grid grid-cols-1 gap-6 ${data.pasos.length >= 5 ? 'sm:grid-cols-2 lg:grid-cols-5' : 'sm:grid-cols-3'}`}
            >
              {data.pasos.map((paso) => (
                <div key={paso.num} className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <span className="text-5xl font-black text-gold-500/20 absolute top-4 right-5 leading-none">
                    {paso.num}
                  </span>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{paso.titulo}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{paso.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <ComoTrabajamosGestoria servicioSlug={servicio} servicioNombre={data.nombre} />

        {shouldShowGestoriaCompraHistorias(servicio) ? <GestoriaCompraAcompanamientoHistorias /> : null}

        <GestoriaLandingExtras
          servicio={servicio}
          servicioNombre={data.nombre}
          whatsappMessage={waMessage}
          phase="contact"
        />

        {!alquilerVariant && !arrasVariant && !dueDiligencePack && !completaPack && !ayudaCompraPack ? (
          <GestoriaPanelShowcase servicioLabel={data.nombre.toLowerCase()} />
        ) : null}

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {ayudaCompraPack
              ? 'Preguntas frecuentes sobre Ayuda en la compra'
              : 'Preguntas frecuentes'}
          </h2>
          <div className="space-y-4">
            {data.faq.map((item, i) => (
              <details key={i} className="group border border-gray-200 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-medium text-gray-800 hover:bg-gray-50 transition-colors">
                  {item.q}
                  <span className="text-gold-500 shrink-0 text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        <GestoriaCrossSellServiciosClave exclude={[servicio]} className="my-10 rounded-2xl border border-gold-200" />

        <GestoriaLandingExtras
          servicio={servicio}
          servicioNombre={data.nombre}
          skipTestimonios={isGscTopTrafficServicio(servicio)}
          phase="footer"
          relacionados={data.relacionados.map((rel) => ({
            slug: rel.slug,
            href: `/gestoria/${rel.slug}`,
            nombre: rel.nombre,
            precio: rel.precio,
          }))}
        />

        <SeoLandingEnhanceBlock path={`/gestoria/${servicio}`} />

        <GestoriaCtaBanner
          eyebrow="Contratar online"
          title={<>¿Listo para solicitar tu {data.nombre.toLowerCase()}?</>}
          description={
            ayudaCompraPack
              ? 'Tu gestor empieza en 24 h: contratos, documentación del piso y acompañamiento hasta la escritura. 495 € IVA incluido, sin comisión sobre el precio del piso.'
              : 'En menos de 48h tienes el documento listo para firmar. Redactado por expertos, sin plantillas genéricas.'
          }
          primaryHref={`/gestoria/solicitar/${servicio}`}
          primaryLabel={`Solicitar — ${data.precio} € (IVA incl.)`}
          secondaryHref={GESTORIA_SOLICITAR_HUB}
          secondaryLabel={GESTORIA_NAV_SOLICITAR_LABEL_MOBILE}
          imageSrc={visuals.cta.src}
          imageAlt={visuals.cta.alt}
          imagePosition={visuals.imagePosition}
        />
      </div>
      <MobileDockSpacer />
      <StickyMobileContratoCta
        ciudad="España"
        ciudadSlug="gestoria"
        servicio={
          alquilerVariant
            ? 'alquiler'
            : arrasVariant
              ? 'arras'
              : dueDiligencePack
                ? 'due-diligence'
                : 'gestoria'
        }
        whatsappMessage={waMessage}
      />
    </>
  )
}
