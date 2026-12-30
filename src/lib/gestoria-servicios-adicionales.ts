import { getPrecioServicio } from '@/lib/gestoria-catalogo'

export type GestoriaServiceLandingData = {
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

const p = (slug: string, fallback: number) => getPrecioServicio(slug) ?? fallback

/** Landings genéricas /gestoria/[servicio] — servicios del catálogo aún no definidos en page.tsx */
export const GESTORIA_SERVICIOS_ADICIONALES: Record<string, GestoriaServiceLandingData> = {
  'reserva-compra': {
    nombre: 'Contrato de Reserva de Compra',
    precio: p('reserva-compra', 120),
    categoria: 'Compraventa',
    tagline: 'Bloquea el inmueble 48–72h mientras preparas las arras definitivas',
    descripcion:
      'La reserva de compra es el primer paso para asegurar un piso entre particulares sin firmar aún las arras. Fija un plazo breve, consigna una señal simbólica y establece condiciones claras de devolución si la operación no continúa. Es la herramienta ideal cuando necesitas tiempo para revisar documentación, solicitar la hipoteca o coordinar con el vendedor antes del compromiso firme.',
    image: '/contrato3.jpg',
    imageAlt: 'Contrato de reserva de compra de vivienda',
    paraQuien: [
      'Compradores que han encontrado piso y quieren apartarlo unos días',
      'Operaciones donde la hipoteca aún no está aprobada',
      'Quien negocia con el vendedor y necesita plazo para la due diligence',
      'Compradores que quieren evitar que entren otras ofertas mientras cierran detalles',
    ],
    incluye: [
      'Bloqueo jurídico del inmueble durante 48–72 horas',
      'Importe y condiciones de la señal de reserva',
      'Plazo máximo para firmar arras o desistir',
      'Condiciones de devolución de la señal para ambas partes',
      'PDF firmable en 24 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Indica los datos', desc: 'Comprador, vendedor, inmueble, precio acordado e importe de la señal de reserva.' },
      { num: '02', titulo: 'Redacción personalizada', desc: 'Tu gestor adapta plazos, condiciones resolutorias y cláusulas de devolución a tu operación.' },
      { num: '03', titulo: 'Firma y bloqueo', desc: 'Recibes el PDF en 24h. Al firmar, el inmueble queda reservado mientras preparas las arras.' },
    ],
    faq: [
      {
        q: '¿Reserva y arras son lo mismo?',
        a: 'No. La reserva es un paso previo más ligero: bloquea el inmueble unos días. Las arras implican un compromiso mayor y una señal más elevada, con penalizaciones si alguien se echa atrás.',
      },
      {
        q: '¿Qué pasa si no consigo la hipoteca en el plazo?',
        a: 'Si incluimos cláusula suspensiva por financiación, recuperas la señal sin penalización. Es la condición más habitual en reservas de compra.',
      },
      {
        q: '¿Cuánto suele ser la señal de reserva?',
        a: 'Habitualmente entre 500 € y 3.000 €, según el precio del inmueble y lo acordado con el vendedor. Debe quedar reflejado en el contrato.',
      },
      {
        q: '¿Puedo pasar de reserva a arras con vosotros?',
        a: 'Sí. Muchos clientes contratan primero la reserva y después las arras penitenciales o confirmatorias. Tu gestor mantiene coherencia entre ambos documentos.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'acompanamiento-reserva-arras', nombre: 'Acompañamiento Reserva-Arras', precio: 424 },
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
    ],
  },

  'alquiler-temporada': {
    nombre: 'Contrato de Alquiler por Temporada',
    precio: p('alquiler-temporada', 165),
    categoria: 'Alquiler',
    tagline: 'Alquiler temporal con causa justificada, fuera del régimen LAU de vivienda habitual',
    descripcion:
      'El alquiler por temporada aplica cuando el inquilino necesita la vivienda por un periodo determinado y por una causa concreta: trabajo temporal, estudios, reforma de su domicilio habitual o estancia profesional. A diferencia del alquiler LAU de vivienda habitual, no genera prórrogas automáticas ni la protección de permanencia del inquilino. Requiere redacción cuidadosa para que la causa de temporalidad quede acreditada y el contrato sea válido.',
    image: '/contrato6.jpg',
    imageAlt: 'Contrato de alquiler por temporada',
    paraQuien: [
      'Propietarios que alquilan por meses a trabajadores o estudiantes',
      'Inquilinos en estancia temporal por motivos laborales o académicos',
      'Arrendamientos de 3 a 11 meses con causa de temporalidad clara',
      'Quien quiere evitar las prórrogas obligatorias de la LAU',
    ],
    incluye: [
      'Duración del contrato y causa de temporalidad especificada',
      'Cláusulas exentas de prórroga automática LAU',
      'Renta, fianza y gastos de comunidad detallados',
      'Condiciones de entrega y devolución del inmueble',
      'PDF firmable en 48 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Describe tu caso', desc: 'Indica duración, motivo de la temporalidad, renta y datos de propietario e inquilino.' },
      { num: '02', titulo: 'Redacción especializada', desc: 'Tu gestor redacta el contrato con la causa de temporalidad y cláusulas válidas ante un posible conflicto LAU.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes el PDF listo para firmar con guía para ambas partes.' },
    ],
    faq: [
      {
        q: '¿Cuándo es válido un alquiler de temporada?',
        a: 'Cuando existe una causa real y temporal: traslado laboral, estudios, reforma del domicilio habitual, etc. No basta con poner "temporal" en el contrato sin motivo acreditado.',
      },
      {
        q: '¿Puede el inquilino quedarse después del plazo?',
        a: 'Si el contrato está bien redactado y la causa es válida, no hay prórroga automática. Si se demuestra que era un alquiler LAU disfrazado, el inquilino podría reclamar protección.',
      },
      {
        q: '¿Es lo mismo que alquiler de habitación?',
        a: 'No. La habitación se rige por el Código Civil. La temporada es alquiler de vivienda completa por periodo limitado con causa específica.',
      },
      {
        q: '¿Incluye inventario y fianza?',
        a: 'Sí, detallamos fianza, forma de pago, inventario de muebles si los hay y estado del inmueble en la entrega.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato Alquiler LAU', precio: 145 },
      { slug: 'alquiler-habitaciones', nombre: 'Alquiler Habitación', precio: 145 },
      { slug: 'reserva-alquiler', nombre: 'Reserva de Alquiler', precio: 61 },
    ],
  },

  'reserva-alquiler': {
    nombre: 'Contrato de Reserva de Alquiler',
    precio: p('reserva-alquiler', 61),
    categoria: 'Alquiler',
    tagline: 'Apartar el piso con señal mientras se firma el contrato LAU definitivo',
    descripcion:
      'Has visitado el piso, te gusta y quieres asegurarlo antes de que entre otro candidato. El contrato de reserva de alquiler fija una señal, un plazo para firmar el arrendamiento definitivo y las condiciones de devolución si alguna parte desiste. Evita malentendidos sobre renta, fianza y fecha de entrada mientras el propietario prepara el contrato LAU o tú revisas el borrador.',
    image: '/contrato5.jpg',
    imageAlt: 'Reserva de alquiler de vivienda',
    paraQuien: [
      'Inquilinos que quieren bloquear un piso en mercados con mucha demanda',
      'Propietarios que han elegido inquilino y quieren compromiso antes del LAU',
      'Operaciones donde falta revisar el contrato definitivo o el aval',
      'Quien necesita unos días para entregar documentación al propietario',
    ],
    incluye: [
      'Importe de la señal y forma de pago',
      'Plazo máximo para firma del contrato de alquiler',
      'Condiciones de devolución si el inquilino o propietario desiste',
      'Datos del inmueble, renta acordada y fecha prevista de entrada',
      'PDF firmable en 24 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Datos de la reserva', desc: 'Propietario, inquilino, dirección, renta, fianza prevista e importe de la señal.' },
      { num: '02', titulo: 'Redacción del documento', desc: 'Plazos, condiciones de devolución y compromiso de firma del LAU en fechas concretas.' },
      { num: '03', titulo: 'Firma y entrega', desc: 'PDF en 24h. Tras firmar, el piso queda reservado hasta la fecha límite acordada.' },
    ],
    faq: [
      {
        q: '¿La señal de reserva se descuenta de la fianza?',
        a: 'Depende de lo que acordéis. Lo habitual es que la señal se impute al primer mes o a la fianza si se firma el contrato. Lo dejamos escrito con claridad.',
      },
      {
        q: '¿Puedo revisar el contrato LAU antes de firmar la reserva?',
        a: 'Recomendable. Si ya tienes borrador, combina reserva con nuestro pack revisión + alquiler o la revisión de contrato por separado.',
      },
      {
        q: '¿Qué pasa si el propietario encuentra otro inquilino?',
        a: 'Si firmáis reserva válida, el propietario debe devolver la señal y, según el contrato, puede haber penalización por incumplimiento.',
      },
      {
        q: '¿Incluye el contrato LAU definitivo?',
        a: 'No, este servicio es solo la reserva. El contrato LAU completo es un servicio aparte que puedes contratar después.',
      },
    ],
    relacionados: [
      { slug: 'contrato-alquiler', nombre: 'Contrato Alquiler LAU', precio: 145 },
      { slug: 'pack-revision-reserva-alquiler', nombre: 'Pack Reserva + Alquiler', precio: 169 },
      { slug: 'revision-alquiler', nombre: 'Revisión Alquiler', precio: 120 },
    ],
  },

  'liquidacion-fianza': {
    nombre: 'Liquidación de Fianza',
    precio: p('liquidacion-fianza', 120),
    categoria: 'Rescisión y fianzas',
    tagline: 'Documento claro para devolver la fianza sin conflictos entre propietario e inquilino',
    descripcion:
      'Al finalizar un alquiler, la devolución de la fianza es una de las mayores fuentes de conflicto. Propietarios e inquilinos discuten reparaciones, limpieza, pintura o meses pendientes. Un documento de liquidación de fianza desglosa cada concepto, valora los daños con criterios objetivos y fija el importe neto a devolver y el plazo. Reduce reclamaciones y deja constancia firmada de lo acordado.',
    image: '/gestoria6.jpg',
    imageAlt: 'Liquidación de fianza de alquiler',
    paraQuien: [
      'Propietarios que van a devolver la fianza al inquilino',
      'Inquilinos que quieren constancia escrita de lo descontado',
      'Operaciones con pequeños daños o reparaciones a valorar',
      'Quien cierra alquiler junto con acta de rescisión',
    ],
    incluye: [
      'Desglose de conceptos descontados de la fianza',
      'Valoración de daños con importes concretos',
      'Importe bruto de fianza, deducciones y neto a devolver',
      'Plazo de devolución y forma de pago',
      'PDF firmable en 24 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Indica importes', desc: 'Fianza depositada, reparaciones, limpieza, rentas pendientes u otros conceptos a descontar.' },
      { num: '02', titulo: 'Redacción del documento', desc: 'Tu gestor estructura la liquidación con criterios claros y lenguaje neutro para ambas partes.' },
      { num: '03', titulo: 'Firma y cierre', desc: 'PDF en 24h. Al firmar, queda constancia del acuerdo de devolución.' },
    ],
    faq: [
      {
        q: '¿Es obligatorio hacer liquidación por escrito?',
        a: 'No es obligatorio legalmente, pero es muy recomendable. Evita reclamaciones posteriores y acelera la devolución si ambos están de acuerdo.',
      },
      {
        q: '¿Puedo descontar pintura o limpieza?',
        a: 'Solo si hay daños más allá del desgaste normal por uso. La liquidación debe reflejar conceptos razonables; lo revisamos según la LAU.',
      },
      {
        q: '¿Incluye acta de entrega del piso?',
        a: 'Este servicio es la liquidación económica. Si necesitas acta de estado del inmueble, combínalo con rescisión de alquiler.',
      },
      {
        q: '¿Qué plazo hay para devolver la fianza?',
        a: 'La LAU da un mes desde la entrega de llaves si no hay discrepancia. Con liquidación firmada, el plazo acordado queda documentado.',
      },
    ],
    relacionados: [
      { slug: 'rescision-alquiler', nombre: 'Rescisión de Alquiler', precio: 120 },
      { slug: 'contrato-alquiler', nombre: 'Contrato Alquiler LAU', precio: 145 },
      { slug: 'revision-alquiler', nombre: 'Revisión Alquiler', precio: 120 },
    ],
  },

  'venta-completa-reserva-escritura': {
    nombre: 'Servicio Completo de Venta: Reserva a Escritura',
    precio: p('venta-completa-reserva-escritura', 687),
    categoria: 'Servicios Premium',
    tagline: 'Vende entre particulares con gestor asignado desde la reserva hasta notaría',
    descripcion:
      'Vender tu piso sin agencia no significa ir solo. Este servicio premium asigna un gestor inmobiliario que te acompaña en todo el proceso: redacta reserva y arras, te ayuda a recabar documentación, coordina con el comprador y con la notaría, y resuelve dudas hasta la escritura. Ahorras comisiones de agencia manteniendo la seguridad jurídica de una operación bien documentada.',
    image: '/keys.jpg',
    imageAlt: 'Venta de vivienda entre particulares con gestoría',
    paraQuien: [
      'Propietarios que venden sin inmobiliaria y quieren acompañamiento experto',
      'Vendedores que no dominan la documentación registral o urbanística',
      'Operaciones con hipoteca pendiente de cancelar en el vendedor',
      'Quien valora un interlocutor único por WhatsApp hasta la firma',
    ],
    incluye: [
      'Gestor personalizado asignado durante todo el proceso',
      'Estudio inicial de la operación y documentación disponible',
      'Redacción de contrato de reserva y contrato de arras',
      'Ayuda para recabar certificados, nota simple, IBI y comunidad',
      'Asesoramiento continuo hasta la firma de escritura',
      'Coordinación con notaría y compradores',
    ],
    pasos: [
      { num: '01', titulo: 'Contrata el servicio', desc: 'Cuéntanos tu caso: precio, comprador, estado de la documentación y plazos previstos.' },
      { num: '02', titulo: 'Documentación y contratos', desc: 'Tu gestor revisa la operación, redacta reserva y arras, y te guía para completar la documentación.' },
      { num: '03', titulo: 'Hasta escritura', desc: 'Seguimiento continuo con comprador y notaría hasta el día de la firma.' },
    ],
    faq: [
      {
        q: '¿Incluye encontrar comprador?',
        a: 'No. Inmonest no es una agencia inmobiliaria. Te acompañamos cuando ya tienes comprador o estás negociando con uno.',
      },
      {
        q: '¿Qué diferencia hay con asesoramiento arras-venta?',
        a: 'La venta completa empieza antes de las arras (reserva incluida). El asesoramiento arras-venta es para quien ya firmó arras y necesita ayuda hasta escritura.',
      },
      {
        q: '¿Cuánto dura el servicio?',
        a: 'Desde que lo contratas hasta la escritura. Habitualmente entre 1 y 3 meses según hipoteca del comprador y notaría.',
      },
      {
        q: '¿Puedo contratar si ya tengo comprador y solo necesito contratos?',
        a: 'Sí. Adaptamos el servicio a la fase en la que estés: reserva, arras o preparación de escritura.',
      },
    ],
    relacionados: [
      { slug: 'asesoramiento-arras-venta', nombre: 'Asesoramiento Arras-Venta', precio: 350 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'reserva-compra', nombre: 'Reserva de Compra', precio: 120 },
    ],
  },

  'revision-correccion': {
    nombre: 'Revisión + Corrección de Contrato',
    precio: p('revision-correccion', 120),
    categoria: 'Revisiones',
    tagline: 'Análisis del borrador y versión corregida lista para negociar',
    descripcion:
      'Más allá de detectar problemas, este servicio entrega una versión corregida del contrato con las cláusulas ajustadas y argumentos legales para negociar con la otra parte. Ideal cuando ya tienes un borrador — de agencia, banco o la contraparte — y necesitas no solo un informe, sino un documento mejorado que puedas presentar en la mesa de negociación.',
    image: '/gestoria14.jpg',
    imageAlt: 'Revisión y corrección de contrato inmobiliario',
    paraQuien: [
      'Compradores o inquilinos con borrador que quieren proponer cambios concretos',
      'Propietarios que reciben contrato desequilibrado y necesitan contrapropuesta',
      'Operaciones donde hay poco margen de tiempo antes de firmar',
      'Quien ya contrató revisión simple y necesita la versión corregida',
    ],
    incluye: [
      'Análisis completo de cláusulas y riesgos legales',
      'Informe de puntos críticos a negociar',
      'Versión corregida del contrato en PDF',
      'Argumentos legales para defender los cambios',
      'Asesoramiento por email · Entrega en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Envía el borrador', desc: 'Sube el PDF del contrato que quieres revisar y corregir (arras, alquiler, compraventa, etc.).' },
      { num: '02', titulo: 'Análisis y redacción', desc: 'Tu gestor identifica cláusulas problemáticas y prepara la versión corregida.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'Recibes informe, contrato corregido y guía para negociar con la otra parte.' },
    ],
    faq: [
      {
        q: '¿Qué diferencia hay con la revisión simple?',
        a: 'La revisión simple (60€) entrega informe de riesgos. Esta incluye además la versión corregida del contrato y argumentos para negociar.',
      },
      {
        q: '¿Sirve para cualquier tipo de contrato?',
        a: 'Sí: arras, alquiler LAU, compraventa privada, préstamo entre particulares, etc. Si es muy específico, tu gestor te lo confirmará al recibir el borrador.',
      },
      {
        q: '¿La otra parte está obligada a aceptar los cambios?',
        a: 'No. Entregamos una propuesta jurídicamente sólida; la negociación final es entre las partes.',
      },
      {
        q: '¿Puedo pedir solo correcciones puntuales?',
        a: 'Sí. Indica en el formulario qué cláusulas te preocupan y priorizamos esas secciones en la corrección.',
      },
    ],
    relacionados: [
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
      { slug: 'revision-alquiler', nombre: 'Revisión Alquiler', precio: 120 },
      { slug: 'revision-correccion-arras', nombre: 'Corrección Arras', precio: 120 },
    ],
  },

  'revision-correccion-arras': {
    nombre: 'Revisión + Corrección de Contrato de Arras',
    precio: p('revision-correccion-arras', 120),
    categoria: 'Revisiones',
    tagline: 'Revisión especializada de arras con versión corregida antes de entregar la señal',
    descripcion:
      'Las arras concentran el mayor riesgo económico de la compraventa: penitenciales, plazos, cargas ocultas y datos registrales incorrectos pueden costarte miles de euros. Este servicio combina revisión experta del borrador de arras con una versión corregida y argumentos para negociar con el vendedor o su agencia antes de firmar.',
    image: '/contratodearras.jpg',
    imageAlt: 'Revisión y corrección de contrato de arras',
    paraQuien: [
      'Compradores a punto de firmar arras con borrador del vendedor o agencia',
      'Quien detecta cláusulas confusas sobre penitenciales o plazos',
      'Operaciones con hipoteca pendiente que necesitan cláusula suspensiva clara',
      'Compradores que quieren proponer cambios concretos, no solo un informe',
    ],
    incluye: [
      'Análisis de cláusulas penitenciales vs confirmatorias',
      'Verificación de coherencia con nota simple registral',
      'Detección de cargas, plazos abusivos y condiciones resolutorias',
      'Versión corregida del contrato de arras',
      'Argumentos legales para negociar · Entrega en 48h',
    ],
    pasos: [
      { num: '01', titulo: 'Envía el borrador de arras', desc: 'PDF del contrato propuesto, precio acordado e importe de la señal si lo conoces.' },
      { num: '02', titulo: 'Auditoría y corrección', desc: 'Revisión registral, cláusulas críticas y redacción de la versión mejorada.' },
      { num: '03', titulo: 'Negocia con seguridad', desc: 'Informe, contrato corregido y guía para presentar cambios al vendedor.' },
    ],
    faq: [
      {
        q: '¿Necesito aportar la nota simple?',
        a: 'Recomendable. Si la aportas, verificamos que titular, cargas y descripción coinciden con el contrato.',
      },
      {
        q: '¿Qué pasa si el vendedor no acepta cambios?',
        a: 'Al menos sabrás qué riesgos asumes al firmar. Muchas cláusulas abusivas son impugnables, pero mejor negociar antes.',
      },
      {
        q: '¿Incluye redacción de arras desde cero?',
        a: 'No. Para redactar arras nuevas, contrata arras penitenciales o confirmatorias. Este servicio parte de un borrador existente.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: '48 horas laborables desde que recibimos el borrador completo.',
      },
    ],
    relacionados: [
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'pack-due-diligence-precompra', nombre: 'Due Diligence', precio: 350 },
    ],
  },

  'pack-due-diligence-precompra': {
    nombre: 'Pack Due Diligence Pre-Compra',
    precio: p('pack-due-diligence-precompra', 350),
    categoria: 'Servicios Premium',
    tagline: 'Verificación documental completa tras arras y antes de escriturar',
    descripcion:
      'Ya firmaste arras y ahora necesitas certeza antes de escriturar. El pack due diligence revisa actas de comunidad, derramas pendientes, ITE del edificio, nota registral actualizada e información urbanística. Detectamos problemas ocultos — deudas con la comunidad, obras ilegales, cargas no declaradas — antes de que sea tarde. Informe ejecutivo en PDF en 3–5 días laborables.',
    image: '/gestoria1.jpg',
    imageAlt: 'Due diligence pre-compra de vivienda',
    paraQuien: [
      'Compradores que ya firmaron arras y quieren verificar todo antes de escritura',
      'Operaciones en edificios antiguos o con comunidad de propietarios',
      'Quien sospecha derramas, obras sin licencia o cargas no reflejadas en arras',
      'Compradores que no quieren sorpresas a última hora en notaría',
    ],
    incluye: [
      'Revisión de actas de comunidad (últimos 2 años)',
      'Análisis de derramas pendientes o aprobadas',
      'Verificación del ITE del edificio si aplica',
      'Nota registral actualizada y coherencia con la operación',
      'Información urbanística y licencias cuando esté disponible',
      'Informe ejecutivo PDF en 3–5 días laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Primera llamada con tu gestor', desc: 'Preparamos la operación: precio, arras, plazos y documentación disponible.' },
      { num: '02', titulo: 'Contratas el servicio', desc: '350 € IVA incluido. Se abre tu expediente due diligence en el panel online.' },
      { num: '03', titulo: 'Documentación en el expediente', desc: 'Subes arras, nota simple, actas y certificados; el gestor te indica qué falta.' },
      { num: '04', titulo: 'Auditoría completa', desc: 'Revisión de arras, registro, urbanismo, actas vecinales, ITE y aptitud técnica del edificio.' },
      { num: '05', titulo: 'Informe y asesoramiento', desc: 'Informe PDF y soporte por teléfono, email y WhatsApp hasta escritura.' },
    ],
    faq: [
      {
        q: '¿Cuándo debo contratar due diligence?',
        a: 'Idealmente justo después de firmar arras y antes de escriturar. También sirve si estás a punto de arras y quieres verificar antes de la señal.',
      },
      {
        q: '¿Sustituye a un gestor experto?',
        a: 'Es un servicio de verificación documental especializado en compraventa entre particulares. Casos muy litigiosos pueden requerir asesoramiento jurídico externo adicional.',
      },
      {
        q: '¿Qué pasa si encontráis problemas graves?',
        a: 'El informe detalla riesgos y opciones: negociar con vendedor, resolver antes de escritura o desistir si hay cláusula que lo permita.',
      },
      {
        q: '¿Incluye visita física al inmueble?',
        a: 'No incluye visita técnica in situ. Nos centramos en documentación legal, registral, comunidad e urbanística.',
      },
    ],
    relacionados: [
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
      { slug: 'pack-arras-revision-documental', nombre: 'Pack Arras Plus', precio: 450 },
      { slug: 'compra-completa-reserva-escritura', nombre: 'Compra Completa', precio: 687 },
    ],
  },

  'pack-arras-revision-documental': {
    nombre: 'Pack Arras Plus Comprador',
    precio: p('pack-arras-revision-documental', 450),
    categoria: 'Servicios Premium',
    tagline: 'Arras penitenciales + revisión documental integral para compradores entre particulares',
    descripcion:
      'Comprar de particular sin agencia implica firmar arras y revisar decenas de documentos por tu cuenta. El Pack Arras Plus Comprador une lo esencial en un solo servicio: redactamos tu contrato de arras penitenciales con cláusulas de protección real y, en paralelo, auditamos toda la documentación del inmueble — comunidad, derramas, ITE, nota registral, certificados y coherencia urbanística. Ideal si quieres arras seguras y un informe completo antes de comprometer la señal definitiva.',
    image: '/gestoria10.jpg',
    imageAlt: 'Pack arras y revisión documental para compradores particulares',
    paraQuien: [
      'Compradores entre particulares que van a firmar arras y quieren documentación verificada',
      'Quien busca arras + informe documental completo en un solo pack (450 €)',
      'Operaciones sin agencia donde nadie revisa comunidad, ITE o cargas por ti',
      'Compradores que prefieren este pack frente a contratar arras y revisión por separado',
    ],
    incluye: [
      'Redacción de contrato de arras penitenciales personalizado (PDF en 48h)',
      'Revisión de actas de comunidad (últimos 2 años)',
      'Análisis de derramas pendientes, deudas de IBI y suministros',
      'Verificación del ITE y certificados obligatorios si aplican',
      'Nota registral actualizada y coherencia con la operación',
      'Información urbanística, licencias y informe documental PDF en 3-5 días',
    ],
    pasos: [
      { num: '01', titulo: 'Contrata y cuéntanos la operación', desc: 'Datos de comprador, vendedor, inmueble, precio y documentación disponible.' },
      { num: '02', titulo: 'Arras + auditoría documental', desc: 'Redactamos las arras mientras tu gestor solicita y analiza la documentación completa.' },
      { num: '03', titulo: 'Firma con informe en mano', desc: 'Recibes arras listas para firmar e informe con riesgos, hallazgos y recomendaciones.' },
    ],
    faq: [
      {
        q: '¿En qué se diferencia del Pack Due Diligence Pre-Compra?',
        a: 'El Due Diligence (350 €) es solo la auditoría documental, normalmente tras firmar arras. Este pack (450 €) incluye además la redacción de arras penitenciales y la revisión documental completa en un único servicio para particulares.',
      },
      {
        q: '¿Incluye arras confirmatorias?',
        a: 'El pack incluye arras penitenciales, el estándar más equilibrado entre comprador y vendedor. Si necesitas confirmatorias, indícalo al contratar y tu gestor lo valora.',
      },
      {
        q: '¿Cuándo debo contratarlo?',
        a: 'Lo ideal es antes de firmar arras o justo cuando negocias la señal. Así firmas con cláusulas correctas y conoces los riesgos documentales del inmueble.',
      },
      {
        q: '¿Sustituye al servicio de compra completa (687 €)?',
        a: 'No. Este pack cubre arras + revisión documental hasta la señal. Si quieres un gestor online contigo hasta escritura, mira Ayuda en la compra (495 €). La compra completa (687 €) es el acompañamiento más exhaustivo, también con agencias y honorarios.',
      },
    ],
    relacionados: [
      { slug: 'ayuda-en-la-compra', nombre: 'Ayuda en la compra', precio: 495 },
      { slug: 'pack-arras-plus-vendedor', nombre: 'Pack Arras Plus Vendedor', precio: 450 },
      { slug: 'arras-penitenciales', nombre: 'Solo Arras', precio: 145 },
      { slug: 'pack-due-diligence-precompra', nombre: 'Due Diligence', precio: 350 },
      { slug: 'compra-completa-reserva-escritura', nombre: 'Compra Completa', precio: 687 },
    ],
  },

  'ayuda-en-la-compra': {
    nombre: 'Ayuda en la compra',
    precio: p('ayuda-en-la-compra', 495),
    categoria: 'Servicios Premium',
    tagline:
      'Tu gestor online durante la compra: arras, revisión de papeles y acompañamiento hasta escritura — particular, agencia o banco',
    descripcion:
      'Comprar vivienda suele ser una montaña rusa de papeles: la reserva, las arras, la comunidad de vecinos, la hipoteca, la notaría… y cada operación cambia si compras a un particular, con una inmobiliaria o a un piso de un fondo o banco. Ayuda en la compra es para ti si ya estás en trámites y quieres a alguien de confianza al otro lado de la pantalla. Trabajamos para que cumplas con las garantías que te corresponden como comprador: revisamos y redactamos los contratos, recabamos y analizamos la documentación del inmueble, y estamos pendientes del vendedor, de los intermediarios, de las gestorías del banco y de la notaría hasta que firmes la escritura pública. Unimos lo esencial del Pack Arras Plus con el acompañamiento del servicio de compra completa, a un precio intermedio de 495 €, 100 % online en toda España.',
    image: '/gestoria10.jpg',
    imageAlt: 'Acompañamiento online para compradores de vivienda',
    paraQuien: [
      'Compradores entre particulares que quieren arras seguras y alguien que revise el piso antes de la señal',
      'Quien compra con agencia y quiere entender reservas, arras y documentación sin firmar a ciegas',
      'Compradores de vivienda de banco o fondo (REO) con plazos y papeles propios de la entidad',
      'Personas en plena compra que prefieren un gestor asignado por WhatsApp, email o teléfono',
    ],
    incluye: [
      'Gestor inmobiliario asignado durante toda la compra (100 % online)',
      'Redacción de contrato de arras penitenciales personalizado (PDF en 48h)',
      'Revisión de actas de comunidad (últimos 2 años), derramas, IBI y suministros',
      'Verificación del ITE, nota registral y certificados obligatorios si aplican',
      'Revisión y explicación en lenguaje claro de borradores (reserva, arras, nota de encargo con agencia)',
      'Orientación en cada fase: señal, arras, financiación y preparación de escritura',
      'Seguimiento continuo por email, teléfono y WhatsApp hasta la firma ante notario',
      'Informe documental PDF con hallazgos y recomendaciones en 3-5 días',
    ],
    pasos: [
      {
        num: '01',
        titulo: 'Contratas y asignamos gestor',
        desc: 'Pago online, expediente en el panel y primera conversación en menos de 24 h.',
      },
      {
        num: '02',
        titulo: 'Contratos a tu favor',
        desc: 'Redactamos o revisamos reserva y arras; te explicamos cada cláusula antes de firmar.',
      },
      {
        num: '03',
        titulo: 'Documentación del piso',
        desc: 'Recabamos y revisamos comunidad, ITE, registro y certificados. Informe en 3–5 días.',
      },
      {
        num: '04',
        titulo: 'Seguimiento activo',
        desc: 'Pendientes de vendedor, agencia, banco y gestorías hasta la pre-escritura.',
      },
      {
        num: '05',
        titulo: 'Escritura pública',
        desc: 'Revisión orientativa de la minuta notarial y soporte el día de la firma.',
      },
    ],
    faq: [
      {
        q: '¿Qué es exactamente Ayuda en la compra?',
        a: 'Es un servicio de acompañamiento online para compradores: un gestor inmobiliario te ayuda con contratos, documentación del inmueble y seguimiento de todo el proceso hasta la escritura pública por 495 € IVA incluido. No buscamos el piso por ti; trabajamos en la parte jurídica y documental para que no vayas solo.',
      },
      {
        q: '¿Solo vale para comprar a un particular?',
        a: 'No. También si compras con inmobiliaria o a un piso de banco o fondo. Cambian los modelos de contrato y los plazos, pero nuestro papel es el mismo: revisar, redactar cuando toca, recabar papeles y estar pendientes de vendedor, intermediarios, gestorías bancarias y notaría.',
      },
      {
        q: '¿Me sirve si compro con una agencia inmobiliaria?',
        a: 'Sí, y es uno de los casos más habituales. Te ayudamos a entender la reserva, las arras y la documentación del inmueble sin sustituir a la agencia en la captación del piso, pero con criterio jurídico de tu lado y sin comisión sobre el precio de compra.',
      },
      {
        q: '¿Y si el piso es de un banco o fondo?',
        a: 'También. Las entidades suelen usar contratos tipo y plazos ajustados. Te explicamos qué firmas, qué revisar del inmueble antes de entregar dinero y coordinamos el calendario con tu gestor hasta la escritura.',
      },
      {
        q: '¿Cuánto cuesta y hay comisiones ocultas?',
        a: '495 € IVA incluido, tarifa plana. No cobramos porcentaje sobre el precio del piso ni comisión de agencia. Los gastos de notaría, registro, impuestos (ITP) y tasación hipotecaria van aparte, como en cualquier compra.',
      },
      {
        q: '¿En qué se diferencia del Pack Arras Plus (450 €)?',
        a: 'El Pack Arras Plus se centra en arras redactadas más informe documental hasta la señal. Ayuda en la compra (495 €) incluye eso y además un gestor que te acompaña online durante todo el camino hasta la escritura, con seguimiento a vendedor, banco y notaría.',
      },
      {
        q: '¿Y de la compra completa (687 €)?',
        a: 'La compra completa es el nivel más exhaustivo: auditoría más profunda de honorarios y contratos con agencia y coordinación muy intensiva con notaría. Ayuda en la compra es el punto intermedio ideal si quieres arras, documentación y gestor a distancia sin pagar 687 €.',
      },
      {
        q: '¿Qué contratos revisáis o redactáis?',
        a: 'Reserva de compra, contrato de arras (penitenciales en la práctica), borradores que te envíe el vendedor, la agencia o el banco, y revisión orientativa de la minuta de escritura. Si ya firmaste algo, podemos incorporarnos y revisar lo firmado para los pasos siguientes.',
      },
      {
        q: '¿Puedo contratar si ya firmé la reserva o las arras?',
        a: 'Sí. Te incorporamos en la fase en que estés, revisamos lo ya firmado para detectar riesgos y te acompañamos en lo que queda hasta la escritura pública.',
      },
      {
        q: '¿Gestionáis la hipoteca?',
        a: 'No somos el banco ni intermediarios hipotecarios. Sí te orientamos sobre cláusulas de financiación en las arras, plazos de tasación y documentación que suele pedir la gestoría del banco, y estamos pendientes para que no se atasco la operación.',
      },
      {
        q: '¿Estáis pendientes del vendedor y de la notaría?',
        a: 'Sí. Recordamos documentación que falte al vendedor, revisamos comunicaciones que nos envíes y, cuando el notario mande el borrador de escritura, lo revisamos en lo esencial y te preparamos para el día de la firma.',
      },
      {
        q: '¿Cuánto dura el servicio?',
        a: 'Desde que contratas hasta que firmas la escritura ante notario. En la práctica suele ser entre 2 y 4 meses según hipoteca, vendedor y notaría. Tu gestor sigue contigo todo ese tiempo.',
      },
      {
        q: '¿Es 100 % online?',
        a: 'Sí: contratación, subida de documentos, revisiones y conversaciones con tu gestor son online (WhatsApp, email, teléfono y panel). La escritura pública la firmas en notaría como en cualquier compraventa.',
      },
      {
        q: '¿Qué no incluye el servicio?',
        a: 'No incluimos la búsqueda del piso, tasación hipotecaria, honorarios de notaría/registro, ITP ni gestión registral posterior salvo orientación. No representamos a la agencia del vendedor ni al banco: vamos a tu lado como comprador.',
      },
    ],
    relacionados: [
      { slug: 'pack-arras-revision-documental', nombre: 'Pack Arras Plus Comprador', precio: 450 },
      { slug: 'compra-completa-reserva-escritura', nombre: 'Compra Completa', precio: 687 },
      { slug: 'pack-due-diligence-precompra', nombre: 'Due Diligence', precio: 350 },
      { slug: 'arras-penitenciales', nombre: 'Solo Arras', precio: 145 },
    ],
  },

  'pack-arras-plus-vendedor': {
    nombre: 'Pack Arras Plus Vendedor',
    precio: p('pack-arras-plus-vendedor', 450),
    categoria: 'Servicios Premium',
    tagline: 'Arras penitenciales + recopilación y análisis documental para vendedores particulares',
    descripcion:
      'Vender tu piso entre particulares sin agencia significa redactar arras y preparar toda la documentación para la notaría por tu cuenta. El Pack Arras Plus Vendedor lo resuelve en un solo servicio: redactamos tu contrato de arras penitenciales con cláusulas que te protegen como vendedor y te ayudamos a recabar, ordenar y analizar la documentación del inmueble — escrituras, nota simple, certificado energético, ITE, actas de comunidad, cargas y coherencia registral — para llegar a escritura sin sorpresas ni bloqueos en notaría.',
    image: '/contratodearras.jpg',
    imageAlt: 'Pack arras y documentación para vendedores particulares',
    paraQuien: [
      'Propietarios que venden entre particulares y necesitan arras bien redactadas',
      'Vendedores que quieren saber qué documentación falta antes de ir a notaría',
      'Quien busca arras + checklist documental en un solo pack (450 €)',
      'Operaciones sin agencia donde nadie te guía en comunidad, ITE o cargas del piso',
    ],
    incluye: [
      'Redacción de contrato de arras penitenciales a favor del vendedor (PDF en 48h)',
      'Ayuda para recabar escrituras, nota simple y certificado energético',
      'Revisión de actas de comunidad (últimos 2 años) y derramas pendientes',
      'Verificación del ITE, cargas registrales y deudas de IBI o suministros',
      'Checklist documental para escriturar ante notario sin retrasos',
      'Informe con riesgos, tareas pendientes y recomendaciones en 3-5 días',
    ],
    pasos: [
      { num: '01', titulo: 'Contrata y cuéntanos la venta', desc: 'Datos de vendedor, comprador, inmueble, precio y documentación que ya tengas.' },
      { num: '02', titulo: 'Arras + recopilación documental', desc: 'Redactamos las arras mientras tu gestor te indica qué documentos pedir y analiza los que subas.' },
      { num: '03', titulo: 'Firma arras con informe en mano', desc: 'Recibes arras listas para firmar e informe con lo que falta para escriturar con tranquilidad.' },
    ],
    faq: [
      {
        q: '¿En qué se diferencia del Asesoramiento Arras hasta Escritura (350 €)?',
        a: 'El asesoramiento (350 €) es para vendedores que ya firmaron arras y no incluye redacción del contrato. Este pack (450 €) incluye arras redactadas + recopilación y análisis documental antes o durante la señal.',
      },
      {
        q: '¿Y del Pack Arras Plus Comprador?',
        a: 'El pack comprador audita el inmueble para proteger al comprador antes de la señal. El pack vendedor redacta arras que te protegen a ti y prepara la documentación que necesitarás para escriturar como vendedor.',
      },
      {
        q: '¿Incluye la escritura notarial?',
        a: 'No. El pack cubre arras + documentación para llegar preparado a notaría. Si quieres acompañamiento completo hasta escritura, considera Venta Completa (687 €).',
      },
      {
        q: '¿Cuándo debo contratarlo?',
        a: 'Lo ideal es cuando tienes comprador y vas a firmar arras, o justo antes de negociar la señal. Así firmas con cláusulas correctas y sabes qué documentación necesitarás para cerrar.',
      },
    ],
    relacionados: [
      { slug: 'pack-arras-revision-documental', nombre: 'Pack Arras Plus Comprador', precio: 450 },
      { slug: 'venta-completa-reserva-escritura', nombre: 'Venta Completa', precio: 687 },
      { slug: 'asesoramiento-arras-venta', nombre: 'Asesoramiento post-arras', precio: 350 },
      { slug: 'arras-penitenciales', nombre: 'Solo Arras', precio: 145 },
    ],
  },

  'contrato-compraventa': {
    nombre: 'Contrato de Compraventa de Vivienda',
    precio: p('contrato-compraventa', 145),
    categoria: 'Compraventa',
    tagline: 'Documento privado de compraventa personalizado, listo para firmar',
    descripcion:
      'El contrato privado de compraventa formaliza la venta entre particulares antes o en lugar de ciertos pasos intermedios. Define precio, forma de pago, fecha de entrega, garantías y saneamiento por vicios ocultos. A diferencia de las arras, puede estructurarse como compraventa directa cuando las partes quieren un documento más completo sin esperar a la escritura notarial.',
    image: '/contrato4.jpg',
    imageAlt: 'Contrato privado de compraventa de vivienda',
    paraQuien: [
      'Compradores y vendedores que quieren un contrato privado completo',
      'Operaciones entre particulares sin agencia',
      'Casos donde se necesita documento de compraventa antes de escritura',
      'Quien busca cláusulas de protección equilibradas para ambas partes',
    ],
    incluye: [
      'Redacción personalizada con datos reales de las partes',
      'Precio, calendario de pagos y forma de entrega de llaves',
      'Garantías y saneamiento por vicios ocultos',
      'Condiciones suspensivas si aplican (hipoteca, licencias)',
      'PDF firmable en 48 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Datos de la operación', desc: 'Comprador, vendedor, inmueble, precio, pagos previstos y plazos de entrega.' },
      { num: '02', titulo: 'Redacción jurídica', desc: 'Cláusulas de protección, garantías y condiciones adaptadas a tu compraventa.' },
      { num: '03', titulo: 'Entrega en 48h', desc: 'PDF listo para firma privada con guía para ambas partes.' },
    ],
    faq: [
      {
        q: '¿Sustituye a la escritura notarial?',
        a: 'No. La escritura pública ante notario es obligatoria para inscribir la propiedad. El contrato privado complementa o anticipa compromisos entre particulares.',
      },
      {
        q: '¿Compraventa privada o arras?',
        a: 'Las arras son el estándar en España para operaciones inmobiliarias. La compraventa privada encaja en operaciones específicas; tu gestor te orienta según tu caso.',
      },
      {
        q: '¿Incluye revisión de nota simple?',
        a: 'Podemos incorporar verificación registral básica. Para auditoría completa, considera due diligence o compra completa.',
      },
      {
        q: '¿Válido para vivienda con hipoteca pendiente?',
        a: 'Sí, con cláusulas sobre cancelación de hipoteca del vendedor y aplazamiento de escritura hasta que quede libre de cargas.',
      },
    ],
    relacionados: [
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'reserva-compra', nombre: 'Reserva de Compra', precio: 120 },
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
    ],
  },

  'contrato-ilegal': {
    nombre: 'Análisis de Fraude Inmobiliario',
    precio: p('contrato-ilegal', 145),
    categoria: 'Revisiones',
    tagline: 'Detecta estafas y contratos irregulares antes de transferir dinero',
    descripcion:
      'Operaciones con señales de alerta — precios demasiado bajos, prisas por transferir, documentación incompleta o vendedores evasivos — merecen una revisión urgente antes de pagar. Este análisis verifica documentación, nota simple y coherencia de la operación para detectar indicios de fraude. Entrega urgente en 12 horas laborables.',
    image: '/contrato2.jpg',
    imageAlt: 'Análisis de fraude inmobiliario',
    paraQuien: [
      'Compradores con dudas sobre la legitimidad de una operación',
      'Quien detecta inconsistencias en DNI, titularidad o contrato',
      'Operaciones por internet o con intermediarios desconocidos',
      'Inquilinos ante contratos o fianzas sospechosas',
    ],
    incluye: [
      'Verificación de coherencia documental básica',
      'Análisis de señales de fraude habituales en el mercado',
      'Revisión de nota simple si la aportas',
      'Informe de riesgos críticos con recomendación clara',
      'Entrega urgente en 12 horas laborables',
    ],
    pasos: [
      { num: '01', titulo: 'Describe la alerta', desc: 'Cuéntanos qué te preocupa y adjunta contrato, anuncio o documentación disponible.' },
      { num: '02', titulo: 'Análisis urgente', desc: 'Tu gestor revisa coherencia, titularidad y señales de estafa conocidas.' },
      { num: '03', titulo: 'Informe en 12h', desc: 'Recibes conclusión clara: continuar, exigir más documentación o no pagar.' },
    ],
    faq: [
      {
        q: '¿Sustituye a una denuncia policial?',
        a: 'No. Si confirmamos indicios graves de estafa, te recomendamos no pagar y acudir a las autoridades.',
      },
      {
        q: '¿Qué documentación necesito?',
        a: 'Cualquier cosa que tengas: contrato, capturas del anuncio, DNI del supuesto vendedor, nota simple. Cuanto más, mejor.',
      },
      {
        q: '¿Solo para compraventa?',
        a: 'Principalmente compraventa y alquiler, pero también señales de fraude en reservas o préstamos privados.',
      },
      {
        q: '¿Es confidencial?',
        a: 'Sí. Toda la documentación se trata con confidencialidad y solo se usa para el análisis.',
      },
    ],
    relacionados: [
      { slug: 'revision-correccion-arras', nombre: 'Revisión Arras', precio: 120 },
      { slug: 'revision-alquiler', nombre: 'Revisión Alquiler', precio: 120 },
      { slug: 'pack-due-diligence-precompra', nombre: 'Due Diligence', precio: 350 },
    ],
  },

  'asesoramiento-arras-venta': {
    nombre: 'Asesoramiento Arras hasta Escritura (Vendedores)',
    precio: p('asesoramiento-arras-venta', 350),
    categoria: 'Servicios Premium',
    tagline: 'Para vendedores que ya firmaron arras: documentación y camino hasta notaría',
    descripcion:
      'Ya vendiste en arras y ahora necesitas recabar certificados, coordinar con el comprador y llegar a escritura sin errores. Este servicio asigna un gestor experto que te guía en la documentación autonómica, plazos, cancelación de hipoteca si aplica y coordinación con notaría. No incluye redacción de arras (ya firmadas), sino acompañamiento operativo y jurídico hasta la firma.',
    image: '/gestoria10.jpg',
    imageAlt: 'Asesoramiento al vendedor desde arras hasta escritura',
    paraQuien: [
      'Propietarios vendedores que ya firmaron arras con comprador',
      'Quien no sabe qué certificados debe entregar según su CCAA',
      'Vendedores con hipoteca pendiente que deben cancelar antes de escritura',
      'Operaciones entre particulares sin agencia que necesitan guía',
    ],
    incluye: [
      'Gestor experto de Inmonest asignado',
      'Listado y ayuda para recabar documentación de venta',
      'Gestión orientativa de trámites y plazos',
      'Acompañamiento desde arras hasta escritura',
      'Coordinación con notaría y compradores',
      'No incluye redacción del contrato de arras',
    ],
    pasos: [
      { num: '01', titulo: 'Activa el servicio', desc: 'Indica datos de la operación, fecha de arras y documentación que ya tienes.' },
      { num: '02', titulo: 'Plan de documentación', desc: 'Tu gestor define qué falta: nota simple, IBI, certificado energético, comunidad, etc.' },
      { num: '03', titulo: 'Hasta escritura', desc: 'Seguimiento con comprador y notaría hasta el día de la firma.' },
    ],
    faq: [
      {
        q: '¿Redactáis las arras?',
        a: 'No. Este servicio es posterior a la firma de arras. Para redactar arras, contrata arras penitenciales o venta completa.',
      },
      {
        q: '¿Diferencia con venta completa?',
        a: 'La venta completa incluye reserva, arras y todo el proceso desde el inicio. Este servicio empieza cuando ya tienes arras firmadas.',
      },
      {
        q: '¿Cuánto dura?',
        a: 'Hasta la escritura, habitualmente 1–3 meses según hipoteca del comprador y trámites.',
      },
      {
        q: '¿Ayudáis a cancelar mi hipoteca?',
        a: 'Te orientamos en plazos y coordinación con el banco. La negociación con la entidad es responsabilidad del titular.',
      },
    ],
    relacionados: [
      { slug: 'venta-completa-reserva-escritura', nombre: 'Venta Completa', precio: 687 },
      { slug: 'arras-penitenciales', nombre: 'Arras Penitenciales', precio: 145 },
      { slug: 'reserva-compra', nombre: 'Reserva de Compra', precio: 120 },
    ],
  },
}
