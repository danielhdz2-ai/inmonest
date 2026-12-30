/**
 * Overrides SEO por URL para landings de gestoría con contenido duplicado o thin (Bloque 2).
 * Fuente única de title/description/H1/intro/FAQ/diferenciación; los componentes pintan
 * este bloque solo cuando la ruta existe en el mapa y el schema FAQPage se genera de las mismas `faqs`.
 *
 * Precios y nombres legales: revisar con TODO si cambia normativa.
 * No poner aquí promesas legales que no se puedan cumplir.
 */

export type SeoEnhanceFaq = { q: string; a: string }

export type SeoEnhanceParams = {
  /** <title> sin el sufijo " | Inmonest" del layout (50-60 caracteres en total) */
  title: string
  /** meta description 140-155 caracteres */
  description: string
  /** H1 de la landing (coherencia del bloque SEO) */
  h1: string
  /** Lead diferencial: 3-6 frases sobre normativa local y cómo se presta el servicio */
  intro?: string[]
  /** Puntos clave por ciudad/servicio */
  bullets?: { label: string; text: string }[]
  /** FAQ visible + FAQPage schema. Máximo 5 por landing. */
  faqs: SeoEnhanceFaq[]
  /** Etiqueta de ciudad / servicio para encabezado del módulo */
  ciudad?: string
}

export const SEO_ENHANCE_TITLE: Record<string, SeoEnhanceParams> = {
  '/gestoria/zaragoza': {
    title: 'Gestoría inmobiliaria Zaragoza | LAU, arras y compra 145 €',
    description:
      'Contratos LAU, arras y compraventa entre particulares en Zaragoza. Gestor asignado, precio cerrado desde 145 € y entrega en 48 h. Sin comisión de agencia.',
    h1: 'Gestoría inmobiliaria en Zaragoza para particulares',
    ciudad: 'Zaragoza',
    intro: [
      'Zaragoza concentra la mayor parte de la demanda inmobiliaria de Aragón. Zonas como el centro, Delicias, Universidad o Actur mueven cada mes alquileres y compraventas entre particulares donde no hay agencia: propietario e inquilino, o comprador y vendedor, cierran el acuerdo y necesitan un contrato LAU o unas arras redactados sin errores.',
      'En Inmonest redactamos tus contratos con gestor asignado, precio cerrado desde 145 € IVA incluido y entrega orientativa en 48 h. No cobramos comisión de agencia ni publicamos anuncios: trabajamos sobre el acuerdo que ya tienes.',
    ],
    bullets: [
      {
        label: 'Normativa de Aragón',
        text: 'El contrato LAU se rige por la Ley 12/2023 de Vivienda y la LAU. La fianza de alquiler se deposita en el INAGA/Suelo de Aragón en el plazo de 30 días desde la firma del contrato (TODO: confirmar trámite vigente con el gestor antes de citar plazos en publicidad).',
      },
      {
        label: 'ITP y plusvalía en Zaragoza',
        text: 'En compraventa entre particulares, el ITP autonómico de Aragón lo liquida el comprador en 30 días hábiles; la plusvalía municipal del Ayuntamiento de Zaragoza la paga el vendedor. Nuestra revisión documental verifica cargas, recibos de comunidad e IBI.',
      },
      {
        label: 'Documentación habitual',
        text: 'DNI/NIE de las partes, nota simple registral vigente, certificado de eficiencia energética, referencia catastral, recibos de IBI y comunidad y último recibo de alquiler si el piso estaba arrendado.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un contrato de alquiler LAU en Zaragoza?',
        a: 'El contrato LAU adaptado a la Ley 12/2023 cuesta 145 € IVA incluido, con gestor asignado y entrega orientativa en 48 h.',
      },
      {
        q: '¿Es necesario notario para las arras en Zaragoza?',
        a: 'No. Las arras penitenciales se firman en documento privado y son válidas. Solo necesitas notaría para la escritura de compraventa final.',
      },
      {
        q: '¿Dónde se deposita la fianza de alquiler en Aragón?',
        a: 'La fianza se deposita en el organismo autonómico de Aragón con competencia en depósitos de alquiler. Te indicamos el trámite y el plazo en la guía que acompaña al contrato.',
      },
      {
        q: '¿Atendéis también la zona metropolitana de Zaragoza?',
        a: 'Sí. Trabajamos online en toda la provincia y en España: los contratos son igual de válidos en Delicias, Actur, Universidad o cualquier municipio de Aragón.',
      },
    ],
  },

  '/gestoria/arras-confirmatorias': {
    title: 'Contrato de arras confirmatorias 2026 | 145 € en 48 h',
    description:
      'Contrato de arras confirmatorias redactado por gestor: 145 € IVA incl., entrega en 48 h. Obliga a comprar y vender y blinda la señal ante incumplimientos.',
    h1: 'Contrato de arras confirmatorias entre particulares',
    intro: [
      'Las arras confirmatorias son la modalidad de arras que obliga a ambas partes a cumplir la compraventa: si el comprador se echa atrás o el vendedor se niega a vender, la parte perjudicada no se limita a quedarse o devolver la señal, sino que puede exigir el cumplimiento forzoso o la indemnización por daños.',
      'Se usan cuando comprador y vendedor quieren blindar la operación con señal y renunciar a desistir pagando o devolviendo la señal. El contrato fija precio, plazo hasta notaría, forma de pago del resto y consecuencias del incumplimiento.',
    ],
    bullets: [
      {
        label: 'Cuándo elegirlas',
        text: 'Cuando el comprador tiene financiación confirmada o aval y el vendedor quiere garantía de que la firma en notaría se celebrará. Frente a penitenciales, aquí no hay desistimiento: se exige cumplir o indemnizar.',
      },
      {
        label: 'Qué incluye el contrato',
        text: 'Identificación de las partes y del inmueble con referencia catastral, precio total, señal entregada (habitualmente 5-10 %), plazo máximo hasta escritura y cláusula de incumplimiento.',
      },
      {
        label: 'ITP e hipoteca',
        text: 'La señal no sustituye al ITP, que el comprador liquida tras la escritura. Si hay hipoteca viva, el contrato incluye el compromiso del vendedor de cancelarla y obtener el certificado de deuda cero antes de la firma.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un contrato de arras confirmatorias?',
        a: '145 € IVA incluido. Se entrega en PDF firmable en 48 h con revisión de cláusulas incluida.',
      },
      {
        q: '¿Qué diferencia hay entre arras confirmatorias y penitenciales?',
        a: 'Las penitenciales permiten arrepentirse perdiendo o devolviendo el doble de la señal; las confirmatorias obligan a cumplir y permiten exigir el cumplimiento o indemnización por daños.',
      },
      {
        q: '¿Qué porcentaje de señal se entrega en arras confirmatorias?',
        a: 'Es libre entre las partes: en la práctica suele ser del 5 % al 10 % del precio de compraventa. Debe figurar expresamente en el contrato.',
      },
      {
        q: '¿Sirven si el piso tiene hipoteca pendiente?',
        a: 'Sí. El contrato deja constancia de la carga y del compromiso del vendedor de cancelarla y obtener el certificado de deuda cero antes de la escritura.',
      },
    ],
  },

  '/gestoria/alquiler-local-comercial': {
    title: 'Contrato de alquiler de local comercial | 145 €, 48 h',
    description:
      'Redactamos el contrato de arrendamiento de local comercial a medida: renta, plazo, obras, traspaso y garantías. 145 € IVA incluido y entrega en 48 h.',
    h1: 'Contrato de alquiler de local comercial',
    intro: [
      'El arrendamiento de un local comercial se rige por la Ley de Arrendamientos Urbanos en su título para uso distinto de vivienda, con la libertad de pactos como norma principal: no hay la prórroga forzosa de vivienda y casi todo lo que importa depende de lo que quede escrito.',
      'Nuestro contrato cubre renta y actualización, plazo y prórroga, obras y licencias de actividad, quién paga las reparaciones, garantía adicional, traspaso o cesión, y qué ocurre si el inquilino deja de pagar o cierra el negocio.',
    ],
    bullets: [
      {
        label: 'Normativa aplicable',
        text: 'LAU (arrendamiento para uso distinto de vivienda) y Código Civil. Si el local se destina a negocio no se aplican los límites de zona tensionada ni la prórroga de vivienda. El ITP por arrendamiento lo liquida el inquilino en algunas comunidades (TODO: comprobar el tipo autonómico aplicable).',
      },
      {
        label: 'Puntos que suelen fallar',
        text: 'La cláusula de obras sin permiso del arrendador, la falta de previsión de la licencia de actividad y la ausencia de garantía adicional (fianza más aval) son los tres errores más frecuentes en locales.',
      },
      {
        label: 'Qué necesitamos',
        text: 'Datos del arrendador e inquilino, referencia catastral y superficie del local, uso autorizado, renta y forma de pago, plazo, y si hay traspaso o aval bancario.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un contrato de alquiler de local comercial?',
        a: '145 € IVA incluido, con redacción a medida y entrega en 48 h laborables.',
      },
      {
        q: '¿Se aplica la Ley de Vivienda al alquiler de un local?',
        a: 'No. La Ley 12/2023 regula vivienda. En locales rige la LAU en su título de uso distinto de vivienda, con libertad de pactos en plazo y renta.',
      },
      {
        q: '¿Qué fianza se pide en un local comercial?',
        a: 'Habitualmente dos mensualidades (una como fianza legal y otra como garantía adicional) más, si se pacta, aval bancario. Depende de la negociación y debe figurar en el contrato.',
      },
      {
        q: '¿Puedo incluir una cláusula de traspaso?',
        a: 'Sí, si el arrendador lo autoriza. El contrato redacta la cesión de derechos y obligaciones con las condiciones económicas pactadas.',
      },
    ],
  },

  '/gestoria/alquiler-garaje-trastero': {
    title: 'Contrato de alquiler de garaje o trastero | 130 € en 48 h',
    description:
      'Contrato de alquiler de plaza de garaje o trastero entre particulares: 130 € IVA incl. y entrega en 48 h. Renta, acceso, normas de uso y fianza clara.',
    h1: 'Contrato de alquiler de garaje o trastero entre particulares',
    intro: [
      'El arrendamiento de una plaza de garaje o de un trastero se rige por el Código Civil por ser un arrendamiento distinto de vivienda: no se aplica la LAU residencial ni la prórroga forzosa, y la libertad de pactos manda. Un contrato escrito evita que el propietario no pueda recuperar la plaza o que el inquilino no sepa qué puede guardar.',
      'Incluimos referencia catastral y dirección del aparcamiento, normas de apertura y cierre, si la plaza es cubierta o descubierta, estado y seguro.',
    ],
    bullets: [
      {
        label: 'Qué debe quedar claro',
        text: 'Si el alquiler es de plaza libre o vinculada a un piso (no se puede separar), el horario de acceso, si la comunidad cobra cuota y la prohibición de subarrendar sin permiso.',
      },
      {
        label: 'Fianza',
        text: 'En arrendamientos de garaje no existe la fianza legal obligatoria de la LAU: se pacta una cantidad y un plazo de devolución. Lo habitual es una mensualidad.',
      },
      {
        label: 'Trámites locales',
        text: 'Algunas comunidades autónomas gravan el arrendamiento de plazas de garaje con ITP/TPO (TODO: confirmar con la comunidad autónoma donde esté la plaza).',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta el contrato de alquiler de garaje o trastero?',
        a: '130 € IVA incluido, sin importar la ciudad, con entrega en 48 h.',
      },
      {
        q: '¿Se aplica la LAU de vivienda a una plaza de garaje?',
        a: 'No. Se rige por el Código Civil como arrendamiento distinto de vivienda: la duración, la renta y las reglas de uso se pactan libremente.',
      },
      {
        q: '¿Hace falta fianza legal?',
        a: 'No hay fianza legal obligatoria; suele pactarse una mensualidad devolvable tras la entrega de llaves y el control del espacio.',
      },
      {
        q: '¿Sirve si el garaje está en otra ciudad?',
        a: 'Sí. El contrato es un PDF firmable válido en toda España; no requiere presencia física.',
      },
    ],
  },

  '/gestoria/liquidacion-fianza': {
    title: 'Liquidación de fianza de alquiler | Cierre de contrato 120 €',
    description:
      'Documento de liquidación de fianza al terminar el alquiler: devolución exacta, deducciones justificadas y acta de entrega de llaves. 120 € IVA incl. en 48 h.',
    h1: 'Liquidación de fianza de alquiler',
    intro: [
      'Al terminar el alquiler, el propietario dispone de un plazo legal para devolver la fianza (en la LAU, un mes desde la entrega de llaves). Si hay que restar desperfectos o recibos pendientes, la liquidación debe detallar cada importe para que el inquilino lo entienda y, si procede, lo reclame.',
      'Preparamos la liquidación con el desglose de la fianza, los recibos pendientes, las deducciones por reparación o limpieza y el acta de entrega de llaves. Sirve tanto si eres propietario como inquilino y deja por escrito la conformidad antes de cerrar el contrato.',
    ],
    bullets: [
      {
        label: 'Plazo legal',
        text: 'La LAU prevé la devolución en el plazo de un mes desde la entrega de llaves. Si el propietario no devuelve la fianza puede reclamarse judicialmente; la liquidación firmada facilita el acuerdo.',
      },
      {
        label: 'Qué se puede deducir',
        text: 'Importes por daños o reparaciones justificados, facturas de suministros pendientes y rentas impagadas. No es válido retener la fianza por el desgaste normal de uso.',
      },
      {
        label: 'Comunidad autónoma',
        text: 'Si la fianza estaba depositada en el organismo autonómico competente, el propietario debe comunicar la devolución al organismo para recuperar el depósito (TODO: revisar el trámite por CCAA).',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta la liquidación de fianza?',
        a: '120 € IVA incluido, con el desglose completo y guía para reclamar la fianza si la devolución no es conforme.',
      },
      {
        q: '¿Qué plazo tiene el propietario para devolver la fianza?',
        a: 'Según la LAU, un mes desde la entrega de llaves. Si había fianza depositada en el organismo autonómico, el propietario debe agilizar la salida.',
      },
      {
        q: '¿Qué gastos pueden descontarse de la fianza?',
        a: 'Reparaciones por daños comprobados, suministros impagados y rentas pendientes, siempre con factura o justificante. El desgaste por uso normal no se descuenta.',
      },
      {
        q: '¿Sirve la liquidación como prueba si el inquilino no está de acuerdo?',
        a: 'Sí. Al llevar el desglose firmado por ambas partes y el acta, queda constancia de lo pactado y de lo que siga en disputa.',
      },
    ],
  },

  '/gestoria/madrid/agencias': {
    title: 'Contratos para agencias en Madrid | 110 € por contrato · 4–5 h',
    description:
      'Gestoría inmobiliaria para agencias en Madrid: redacción de contratos LAU y arras con revisión legal. 110 € por contrato y entrega estimada en 4–5 h.',
    h1: 'Contratos de arras y alquiler para agencias inmobiliarias en Madrid',
    ciudad: 'Madrid',
    intro: [
      'Las agencias de Madrid necesitan sacar contratos rápido sin que se les escape una cláusula. Como gestoría no competimos con tu comisión: redactamos y revisamos los contratos de arras y LAU para que los cierres el mismo día con respaldo legal de un gestor especializado.',
      'El precio para agencias es de 110 € por contrato y la entrega orientativa es de 4 a 5 horas laborables. La agencia mantiene su mandato de venta o alquiler y recibe el documento en PDF firmable listo para el cliente.',
    ],
    bullets: [
      {
        label: 'Zonas de Madrid',
        text: 'Trabajamos con agencias de Salamanca, Chamberí, Retiro, Chamartín o Vallecas: cada operación entra con nota simple, IEE/ITE y certificado energético revisados antes de redactar.',
      },
      {
        label: 'Servicios para agencias',
        text: 'Arras penitenciales y confirmatorias, contrato LAU adaptado a zona tensionada cuando aplique, rescisión de alquiler y liquidación de fianza (TODO: confirmar precio b2b vigente con el equipo comercial antes de modificarlo en la web).',
      },
      {
        label: 'Por qué externalizar la redacción',
        text: 'Evitas que un comercial redacte contratos con plantillas antiguas y te aseguras de incluir IEE/ITE, plusvalía y las cláusulas de la Ley 12/2023 que revisan los notarios en Madrid.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un contrato para una agencia inmobiliaria en Madrid?',
        a: '110 € por contrato, con entrega estimada de 4–5 horas laborables y revisión de gestor especializado.',
      },
      {
        q: '¿Emitís factura a nombre de la agencia?',
        a: 'Sí. Emitimos factura a nombre de la agencia con IVA desglosado y datos fiscales de la operación.',
      },
      {
        q: '¿Qué diferencia hay entre el precio de agencia y el de particular?',
        a: 'El precio de agencia (110 €) está pensado para volumen y clientes recurrentes; el precio al particular depende del servicio (desde 145 €).',
      },
      {
        q: '¿Trabajáis con agencias fuera de Madrid?',
        a: 'Sí, en toda España. En Madrid tenemos equipo propio de gestores que conoce la normativa municipal y autonómica.',
      },
    ],
  },

  '/gestoria/due-diligence-precompra/malaga': {
    title: 'Due diligence precompra en Málaga | Revisión documental 350 €',
    description:
      'Revisión documental antes de firmar arras en Málaga y Costa del Sol: cargas, comunidad, urbanismo, IBI y nota simple. Informe en 3–5 días por 350 € IVA incl.',
    h1: 'Due diligence precompra en Málaga y la Costa del Sol',
    ciudad: 'Málaga',
    intro: [
      'En la Costa del Sol el comprador suele negociar con un vendedor particular o con promotora y apenas tiene tiempo para revisar la documentación con calma antes de entregar la señal. Una vez firmadas las arras, corregir cargas, deudas de comunidad o una licencia antigua cuesta mucho más caro.',
      'Hacemos la revisión documental antes de la firma: nota simple actualizada, referencia catastral y recibos pendientes, actas de comunidad, IBI y, cuando exista, licencia urbanística y certificación de eficiencia energética.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Málaga',
        text: 'Cargas y embargos en el Registro de la Propiedad, superficie frente a catastro, estado de la urbanización en Marbella, Fuengirola o Torremolinos y deudas de comunidad que pueden acabar afectando al piso.',
      },
      {
        label: 'Normativa local',
        text: 'El Ayuntamiento de Málaga exige certificado de eficiencia energética vigente y, en edificios de más de 50 años, informe de evaluación del edificio. En vivienda usada la plusvalía municipal la paga el vendedor.',
      },
      {
        label: 'Plazo y precio',
        text: '350 € IVA incluido, informe completo en 3–5 días laborables y sin comisión de agencia. El Pack Arras Plus (450 €) agrupa arras y revisión documental.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta la due diligence antes de comprar en Málaga?',
        a: '350 € IVA incluido por el informe documental, con entrega estimada en 3–5 días laborables.',
      },
      {
        q: '¿Cuánto tiempo tengo antes de firmar las arras?',
        a: 'Depende de lo pactado; lo habitual es reservar las arras y pedir la revisión antes de entregar la señal. Si ya has firmado, revisamos igualmente antes de la escritura.',
      },
      {
        q: '¿Revisáis también la licencia de obra o de primera ocupación?',
        a: 'Sí. En obra nueva pedimos la licencia y la declaración de obra nueva; en usada, la licencia urbanística si el inmueble la requiere.',
      },
      {
        q: '¿Atendéis la Costa del Sol?',
        a: 'Sí. Revisamos compraventas en Málaga capital, Marbella, Estepona, Torremolinos, Benalmádena y el resto de la provincia, siempre online.',
      },
    ],
  },

  '/gestoria/due-diligence-precompra/valencia': {
    title: 'Due diligence precompra en Valencia | Revisión documental 350 €',
    description:
      'Revisión documental antes de firmar arras en Valencia: cargas, IBI, comunidad, cédula de habitabilidad y urbanismo. Informe en 3–5 días por 350 € IVA incluido.',
    h1: 'Due diligence precompra en Valencia y área metropolitana',
    ciudad: 'Valencia',
    intro: [
      'En Valencia el comprador particular se enfrenta a la documentación de la Comunitat Valenciana: cédula de habitabilidad, certificado energético, IBI y, en algunos barrios, expedientes de protección urbanística. Revisar antes de firmar las arras evita pagar una señal sobre un piso con cargas o problemas de comunidad.',
      'Nuestra revisión documental cubre Registro de la Propiedad, catastro, deudas de comunidad, IBI, licencias municipales pendientes, cédula y normativa autonómica, con un informe claro de los riesgos a resolver antes de la escritura.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Valencia',
        text: 'Nota simple y cargas registrales, referencia catastral, actas de la comunidad, deudas de IBI, cédula de habitabilidad y, si existe, licencia de obra o cambio de uso.',
      },
      {
        label: 'Normativa valenciana',
        text: 'El impuesto de transmisiones patrimoniales lo liquida el comprador en la Comunitat Valenciana y la plusvalía municipal la paga el vendedor en el Ayuntamiento de Valencia.',
      },
      {
        label: 'Precio y plazos',
        text: '350 € IVA incluido, con informe en 3–5 días laborables. Si vas a firmar arras y quieres revisión documental a la vez, el Pack Arras Plus cuesta 450 €.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta la revisión documental antes de comprar en Valencia?',
        a: '350 € IVA incluido por el informe completo, con entrega en 3–5 días laborables.',
      },
      {
        q: '¿Qué es la cédula de habitabilidad de la Comunitat Valenciana y la necesito?',
        a: 'Es la certificación de que la vivienda cumple los requisitos de habitabilidad. En vivienda usada suele pedirse; en obra nueva se sustituye por la certificación final de obra o primera ocupación.',
      },
      {
        q: '¿La revisión sirve si compro de promotora?',
        a: 'Sí. En obra nueva revisamos la licencia de primera ocupación, el seguro decenal, las calidades del contrato y la declaración de obra nueva.',
      },
      {
        q: '¿Puedo contratar la revisión después de firmar arras?',
        a: 'Sí. Si ya has entregado la señal, el informe sirve para negociar, pedir garantías adicionales o decidir antes de la escritura.',
      },
    ],
  },

  '/gestoria/compra-completa-reserva-escritura/madrid': {
    title: 'Comprar piso entre particulares en Madrid | 687 € hasta escritura',
    description:
      'Asesoría de compra de piso en Madrid sin comisión de agencia: due diligence, reserva, arras con hipoteca y acompañamiento hasta escritura por 687 € IVA incl.',
    h1: 'Comprar piso entre particulares en Madrid con gestor asignado',
    ciudad: 'Madrid',
    intro: [
      'Comprar piso entre particulares en Madrid —sin agencia que se lleve un 3-5 %— exige ordenar mucha documentación en poco tiempo: nota simple, IEE/ITE del edificio, certificado energético, recibos de comunidad y la reserva para que nadie te adelante.',
      'En este servicio un gestor te acompaña desde la reserva hasta la escritura: revisa la documentación del vendedor, prepara la reserva y las arras (también con hipoteca), coordina con tu banco y la notaría, y te indica cada paso antes de firmar.',
    ],
    bullets: [
      {
        label: 'Madrid en la práctica',
        text: 'En edificios de más de 50 años el IEE/ITE condiciona la venta; la plusvalía municipal es del vendedor y el ITP lo liquida el comprador en la Comunidad de Madrid tras la escritura. Verificamos estos documentos antes de que entregues la señal.',
      },
      {
        label: 'Qué incluye',
        text: 'Análisis documental y registral, redacción de contrato de reserva y arras, cláusula suspensiva de hipoteca si financia tu banco, coordinación de notaría y acompañamiento hasta escritura.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido, sin comisión sobre el precio de compra. Frente a una comisión del 3-5 % en un piso de 400.000 €, el ahorro puede superar los 10.000 €.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta comprar piso en Madrid con Inmonest?',
        a: '687 € IVA incluido por todo el proceso desde la reserva hasta la escritura, sin comisión de agencia.',
      },
      {
        q: '¿Incluye la revisión de la documentación del piso?',
        a: 'Sí. Revisamos nota simple, cargas, IEE/ITE, certificado energético, recibos de comunidad e IBI antes de que firmes la reserva o las arras.',
      },
      {
        q: '¿Qué pasa si necesito hipoteca?',
        a: 'El contrato de arras incluye cláusula suspensiva de financiación: si el banco no concede la hipoteca en el plazo pactado, recuperas la señal.',
      },
      {
        q: '¿Me acompañan a la notaría?',
        a: 'El gestor coordina la cita, revisa el borrador con antelación y te explica cada documento antes de la firma.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/valladolid': {
    title: 'Vender piso entre particulares en Valladolid | 687 € hasta escritura',
    description:
      'Venta entre particulares en Valladolid sin comisión de agencia: reserva, arras, documentación y acompañamiento hasta escritura por 687 € IVA incluido.',
    h1: 'Vender tu piso en Valladolid entre particulares, sin agencia',
    ciudad: 'Valladolid',
    intro: [
      'Si ya tienes comprador en Valladolid —por tu entorno, un anuncio propio o una inmobiliaria que solo te presenta parte—, no necesitas pagar una comisión de agencia del 3-5 %. Necesitas que la reserva, las arras y la documentación lleguen a notaría sin errores ni cambios de última hora.',
      'Nuestro servicio de venta completa te asigna un gestor: redactamos reserva y arras, revisamos la documentación del piso (nota simple, IBI, comunidad, certificado energético), coordinamos la notaría y te acompañamos hasta la escritura.',
    ],
    bullets: [
      {
        label: 'Castilla y León',
        text: 'En Valladolid el ITP autonómico lo liquida el comprador tras la escritura, la plusvalía municipal la paga el vendedor en el Ayuntamiento y la documentación registral se consulta en el Registro de la Propiedad de Valladolid (TODO: confirmar tipos y tiempos vigentes con el gestor local).',
      },
      {
        label: 'Qué incluye el servicio',
        text: 'Redacción de reserva y arras, recopilación de documentos del vendedor, revisión de titularidad y cargas, coordinación con notaría y acompañamiento hasta la firma.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido, precio fijo. Frente a una comisión del 3-5 % sobre un piso de 150.000 €, el ahorro puede superar los 4.000 €.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta vender un piso entre particulares en Valladolid con Inmonest?',
        a: '687 € IVA incluido por todo el proceso, desde la reserva hasta la escritura, sin comisión sobre el precio de venta.',
      },
      {
        q: '¿Tengo que encontrar comprador yo?',
        a: 'Sí. Inmonest es gestoría, no agencia: acompañamos la operación cuando ya tienes un comprador particular interesado.',
      },
      {
        q: '¿Qué documentos necesito del piso?',
        a: 'Nota simple, escritura anterior, IBI, recibos de comunidad, certificado energético y, si hay hipoteca, certificado de deuda. Te ayudamos a pedirlos.',
      },
      {
        q: '¿Se puede contratar si ya he firmado arras?',
        a: 'Sí. Podemos continuar el proceso desde la fase en la que estés, siempre que aún no hayas escriturado.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/bilbao': {
    title: 'Vender piso entre particulares en Bilbao | 687 € hasta escritura',
    description:
      'Vende tu piso en Bilbao sin comisión de agencia: reserva, arras, documentación y coordinación con notaría hasta la escritura. 687 € IVA incluido.',
    h1: 'Vender tu piso en Bilbao entre particulares, sin agencia',
    ciudad: 'Bilbao',
    intro: [
      'En Bilbao la operación entre particulares está marcada por el Derecho Foral vasco y por la fiscalidad local. Si ya tienes comprador, el siguiente paso es ordenar la documentación y blindar la reserva y las arras antes de que el comprador cambie de opinión.',
      'Un gestor asignado te acompaña desde la reserva hasta la escritura: redactamos los contratos, revisamos la nota simple y la comunidad, preparamos la documentación que pedirá la notaría y controlamos los plazos del vendedor.',
    ],
    bullets: [
      {
        label: 'Bizkaia',
        text: 'La compraventa se perfecciona ante notario como en el resto de España, pero los tributos locales de Bizkaia siguen normativa foral; la plusvalía municipal la liquida el Ayuntamiento de Bilbao (TODO: revisar plazos del impuesto foral con el gestor de Bizkaia).',
      },
      {
        label: 'Notaría y Registro',
        text: 'La notaría se elige libremente; la inscripción en el Registro de la Propiedad de Bilbao la gestionamos con la notaría. El certificado de eficiencia energética es obligatorio antes de publicitar la venta.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido, sin comisión de agencia. Si el comprador ya trae hipoteca, coordinamos con su banco las fechas de firma.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta vender entre particulares en Bilbao con Inmonest?',
        a: '687 € IVA incluido por todo el proceso, con reserva, arras, acompañamiento y coordinación con la notaría.',
      },
      {
        q: '¿Tengo que pagar comisión de agencia?',
        a: 'No. Si ya tienes comprador particular, Inmonest cobra un precio fijo de gestoría y no comisión sobre el precio de venta.',
      },
      {
        q: '¿Qué normativa foral afecta a la venta en Bizkaia?',
        a: 'La compraventa se perfecciona ante notario como en el resto de España, pero los tributos locales de Bizkaia siguen normativa foral. Te asesoramos sobre la plusvalía municipal de Bilbao.',
      },
      {
        q: '¿Me acompañan a la notaría?',
        a: 'El gestor coordina la cita y te indica cada documento; la firma presencial es sencilla y no necesita agencia inmobiliaria.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/coruna': {
    title: 'Vender piso entre particulares en A Coruña | 687 € hasta escritura',
    description:
      'Vende tu piso en A Coruña sin agencia: redacción de reserva y arras, revisión de documentación y acompañamiento hasta la escritura. 687 € IVA incluido.',
    h1: 'Vender tu piso en A Coruña entre particulares, sin agencia',
    ciudad: 'A Coruña',
    intro: [
      'En A Coruña hay un mercado entre particulares muy activo en barrios como Ensanche, Pescaría o Monte Alto. Cuando ya tienes comprador, la diferencia entre una venta tranquila y un problema está en la documentación y en las arras: plazo, señal y consecuencias deben quedar claras desde el primer día.',
      'Te asignamos un gestor que prepara la reserva y las arras, ordena la nota simple, recibos de IBI y comunidad, certificado energético y la documentación que pedirá la notaría, y coordina la firma contigo y con el comprador.',
    ],
    bullets: [
      {
        label: 'Galicia',
        text: 'El ITP autonómico lo liquida el comprador tras la escritura; la plusvalía municipal la paga el vendedor en el Ayuntamiento de A Coruña. El Registro de la Propiedad de A Coruña emite la nota simple que revisamos antes de la reserva.',
      },
      {
        label: 'Qué incluye el servicio',
        text: 'Redacción de reserva y arras, revisión de titularidad y cargas, guía documental para el vendedor, coordinación con la notaría y acompañamiento hasta la firma.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido frente a una comisión de agencia del 3-5 %. En un piso de 180.000 €, el ahorro supera los 5.000 €.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta vender un piso entre particulares en A Coruña?',
        a: '687 € IVA incluido por todo el proceso, desde la reserva hasta la escritura, sin comisión de agencia.',
      },
      {
        q: '¿Se encargan de la documentación del vendedor?',
        a: 'Te damos la lista exacta de documentos y te ayudamos a solicitar nota simple, IBI, certificado energético y certificado de deuda si hay hipoteca.',
      },
      {
        q: '¿Qué ocurre si el comprador se echa atrás tras firmar arras?',
        a: 'Depende de las arras pactadas: en penitenciales el vendedor retiene la señal; en confirmatorias puede exigirse el cumplimiento o indemnización.',
      },
      {
        q: '¿Atendéis el resto de Galicia?',
        a: 'Sí. Trabajamos online en Santiago, Vigo, Ferrol y cualquier municipio de Galicia, con contratos válidos en toda España.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/barcelona': {
    title: 'Vender piso entre particulares en Barcelona | 687 € hasta escritura',
    description:
      'Venta entre particulares en Barcelona sin comisión de agencia: reserva, arras, documentación y coordinación con notaría hasta la escritura. 687 € IVA incluido.',
    h1: 'Vender tu piso en Barcelona entre particulares, sin agencia',
    ciudad: 'Barcelona',
    intro: [
      'En Barcelona vender entre particulares —sin una agencia que se lleve el 3-5 %— pasa por revisar la documentación catalana: acreditación de la eficiencia energética, certificado de la ITE del edificio si lo requiere y, en zonas tensionadas, las reglas de la Agencia de Vivienda de Cataluña para el alquiler. Nuestro equipo trabaja a diario con operaciones en la ciudad.',
      'Con el servicio de venta completa un gestor te acompaña desde la reserva hasta la escritura: redactamos reserva y arras, revisamos la nota simple y la comunidad, preparamos la documentación para la notaría y te acompañamos el día de la firma.',
    ],
    bullets: [
      {
        label: 'Cataluña',
        text: 'El ITP autonómico lo liquida el comprador tras la escritura; la plusvalía municipal la paga el vendedor en el Ayuntamiento de Barcelona. El Registro de la Propiedad de Barcelona emite la nota simple que revisamos antes de la reserva.',
      },
      {
        label: 'Qué incluye el servicio',
        text: 'Redacción de reserva y arras, revisión de titularidad y cargas, guía documental, coordinación con notaría y acompañamiento hasta la firma.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido. Frente a una comisión del 3-5 % sobre un piso de 400.000 €, el ahorro puede superar los 10.000 €.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta vender un piso entre particulares en Barcelona?',
        a: '687 € IVA incluido por todo el proceso, desde la reserva hasta la escritura, sin comisión de agencia.',
      },
      {
        q: '¿El inmueble está en zona tensionada, afecta a la venta?',
        a: 'La zona tensionada regula el precio del alquiler, no el precio de venta. Si vendes con inquilino conviene revisar su contrato; te lo indicamos antes de firmar.',
      },
      {
        q: '¿Qué documentos catalanes se piden en la venta?',
        a: 'Certificado de eficiencia energética vigente, ITE del edificio si la exige la ordenanza municipal, nota simple, recibos de IBI y comunidad y referencia catastral.',
      },
      {
        q: '¿Trabajáis en toda el área metropolitana de Barcelona?',
        a: 'Sí. También en Hospitalet, Badalona, Sabadell, Terrassa y el resto de la provincia, siempre online.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/valencia': {
    title: 'Vender piso entre particulares en Valencia | 687 € hasta escritura',
    description:
      'Venta entre particulares en Valencia sin comisión de agencia: reserva, arras, cédula de habitabilidad y acompañamiento hasta la escritura. 687 € IVA incluido.',
    h1: 'Vender tu piso en Valencia entre particulares, sin agencia',
    ciudad: 'Valencia',
    intro: [
      'Si ya tienes comprador en Valencia, el objetivo es que la venta llegue a notaría sin sustos: cédula de habitabilidad en vivienda usada, certificado energético, nota simple e IBI. Nosotros revisamos esa documentación antes de la reserva para que el comprador no se eche atrás en el último momento.',
      'Un gestor asignado redacta la reserva y las arras, revisa la titularidad y las cargas, te guía para reunir la documentación y coordina con la notaría hasta la firma de la escritura.',
    ],
    bullets: [
      {
        label: 'Comunitat Valenciana',
        text: 'El ITP autonómico lo liquida el comprador tras la escritura; la plusvalía municipal la paga el vendedor en el Ayuntamiento de Valencia.',
      },
      {
        label: 'Qué incluye el servicio',
        text: 'Redacción de reserva y arras, revisión de titularidad y cargas, guía documental, coordinación con notaría y acompañamiento hasta la firma.',
      },
      {
        label: 'Precio cerrado',
        text: '687 € IVA incluido frente a una comisión de agencia del 3-5 % sobre el precio de venta.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta vender un piso entre particulares en Valencia?',
        a: '687 € IVA incluido por todo el proceso, desde la reserva hasta la escritura, sin comisión de agencia.',
      },
      {
        q: '¿Se encargan de la cédula de habitabilidad?',
        a: 'Te indicamos cómo solicitarla si la vivienda es usada y revisamos que conste antes de la venta, ya que suele pedirse para la compraventa.',
      },
      {
        q: '¿Qué ocurre si el comprador se echa atrás tras firmar arras?',
        a: 'Depende de las arras pactadas: en penitenciales el vendedor retiene la señal; en confirmatorias puede exigirse el cumplimiento o indemnización.',
      },
      {
        q: '¿Atendéis el área metropolitana de Valencia?',
        a: 'Sí. Trabajamos online en Valencia, Torrent, Mislata, Burjassot, Sagunto y el resto de la provincia.',
      },
    ],
  },

  '/gestoria/pack-arras-revision-documental/valladolid': {
    title: 'Pack Arras Plus Valladolid | Arras + revisión documental 450 €',
    description:
      'Compra piso de particular en Valladolid con arras penitenciales y revisión documental (ITE, comunidad, nota simple, cédula). 450 € IVA incl. y entrega en 3–5 días.',
    h1: 'Arras penitenciales y revisión documental en Valladolid',
    ciudad: 'Valladolid',
    intro: [
      'Comprar a un particular en Valladolid —en Parquesol, Delicias, Huerta del Rey o el centro— obliga a revisar la documentación del vendedor antes de entregar la señal. El Pack Arras Plus redacta las arras penitenciales y audita en un mismo encargo nota simple, comunidad, ITE e IBI.',
      'El paquete cuesta 450 € IVA incluido (frente a los 145 € + 350 € contratados por separado) y el informe se entrega en 3–5 días laborables. Si el comprador viene de otra provincia, el proceso es 100 % online.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Valladolid',
        text: 'Nota simple del Registro de la Propiedad de Valladolid, referencia catastral, actas de comunidad y derramas, recibos de IBI y, en edificios antiguos, ITE/IEE y certificado energético.',
      },
      {
        label: 'Qué incluye el pack',
        text: 'Redacción de contrato de arras penitenciales adaptado a la operación, revisión documental con informe de riesgos y cláusulas de plazo y financiación si hay hipoteca.',
      },
      {
        label: 'Sin comisión de agencia',
        text: 'Precio cerrado de 450 € IVA incl. Frente a una comisión del 3-5 % sobre un piso de 150.000 € (4.500–7.500 €), el ahorro es evidente.',
      },
    ],
    faqs: [
      {
        q: '¿Qué incluye el Pack Arras Plus en Valladolid?',
        a: 'Contrato de arras penitenciales redactado y revisión documental completa del inmueble (nota simple, comunidad, ITE, IBI y certificado energético) por 450 € IVA incluido.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: 'El informe documental se entrega en 3–5 días laborables; las arras se redactan en 48 h.',
      },
      {
        q: '¿Puedo contratar solo la revisión documental?',
        a: 'Sí. La due diligence precompra se contrata por 350 € IVA incluido; el pack sale mejor de precio si además quieres las arras.',
      },
      {
        q: '¿Qué pasa si en la revisión aparece una carga o derrama pendiente?',
        a: 'El informe lo detalla para que negocies con el vendedor antes de firmar o incluyas una cláusula que obligue a cancelarla antes de la escritura.',
      },
    ],
  },

  '/gestoria/pack-arras-revision-documental/bilbao': {
    title: 'Pack Arras Plus Bilbao | Arras + revisión documental Bizkaia 450 €',
    description:
      'Compra de particular en Bilbao con arras penitenciales y revisión documental adaptada a Bizkaia: nota simple, comunidad, ITE y normativa foral. 450 € IVA incl.',
    h1: 'Arras penitenciales y revisión documental en Bilbao',
    ciudad: 'Bilbao',
    intro: [
      'En Bilbao muchas compraventas entre particulares se cierran con un borrador de arras del vendedor, plazos muy cortos y sin cláusula de financiación. El Pack Arras Plus une la redacción de unas arras equilibradas con la revisión documental del inmueble antes de que entregues la señal.',
      'El precio es de 450 € IVA incluido y el informe se entrega en 3–5 días laborables. Conocemos las particularidades del mercado de Bizkaia y la documentación técnica que suelen pedir las notarías.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Bilbao',
        text: 'Nota simple del Registro de la Propiedad de Bilbao, cargas, deudas de comunidad y derramas en edificios del Ensanche, ITE/IEE, certificado energético y recibos de IBI.',
      },
      {
        label: 'Normativa foral',
        text: 'En Bizkaia la compraventa se perfecciona ante notario, pero los tributos locales siguen normativa foral. Revisamos que las arras recojan la plusvalía municipal y los plazos reales de financiación (TODO: confirmar con el gestor de Bizkaia los plazos forales vigentes).',
      },
      {
        label: 'Qué incluye el pack',
        text: 'Arras penitenciales redactadas, revisión documental con informe de riesgos, cláusula suspensiva de hipoteca si financia tu banco y coordinación para resolver incidencias antes de la firma.',
      },
    ],
    faqs: [
      {
        q: '¿Qué incluye el Pack Arras Plus en Bilbao?',
        a: 'Arras penitenciales redactadas y revisión documental completa (nota simple, comunidad, ITE, IBI y certificado energético) por 450 € IVA incluido.',
      },
      {
        q: '¿La revisión cubre la normativa foral de Bizkaia?',
        a: 'Sí. Comprobamos los documentos técnicos y la fiscalidad local aplicable a la transmisión en Bizkaia y te indicamos qué debe constar en las arras.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: 'Las arras se redactan en 48 h y el informe documental se entrega en 3–5 días laborables.',
      },
      {
        q: '¿Sirve si compro en Getxo, Barakaldo o Santurtzi?',
        a: 'Sí. Trabajamos en Bilbao y todo el Gran Bilbao; el encargo es 100 % online.',
      },
    ],
  },

  '/gestoria/pack-arras-revision-documental/coruna': {
    title: 'Pack Arras Plus A Coruña | Arras + revisión documental 450 €',
    description:
      'Compra de particular en A Coruña con arras penitenciales y revisión documental: nota simple, comunidad, ITE, IBI y certificado energético. 450 € IVA incl.',
    h1: 'Arras penitenciales y revisión documental en A Coruña',
    ciudad: 'A Coruña',
    intro: [
      'En A Coruña las compraventas entre particulares se concentran en barrios como el Ensanche, Pescaría, Monte Alto o los Rosales. El Pack Arras Plus agrupa dos gestorías en un solo encargo: redacción de arras penitenciales y revisión de la documentación del inmueble antes de la señal.',
      'Precio cerrado de 450 € IVA incluido (frente a 495 € contrátandolo por separado) e informe en 3–5 días laborables. También atendemos compradores que vienen de fuera de Galicia.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en A Coruña',
        text: 'Nota simple del Registro de la Propiedad de A Coruña, referencia catastral, actas de comunidad y derramas, recibos de IBI, ITE/IEE y certificado energético.',
      },
      {
        label: 'Galicia',
        text: 'El ITP autonómico lo liquida el comprador tras la escritura y la plusvalía municipal la paga el vendedor en el Ayuntamiento de A Coruña. Revisamos que las arras lo reflejen.',
      },
      {
        label: 'Qué incluye el pack',
        text: 'Arras penitenciales redactadas a medida, informe documental de riesgos, cláusula de financiación hipotecaria si la necesitas y guía de trámites hasta la notaría.',
      },
    ],
    faqs: [
      {
        q: '¿Qué incluye el Pack Arras Plus en A Coruña?',
        a: 'Arras penitenciales redactadas y revisión documental completa del inmueble por 450 € IVA incluido.',
      },
      {
        q: '¿Cuánto ahorro frente a contratar los servicios por separado?',
        a: 'El pack cuesta 450 € frente a 495 € (145 € arras + 350 € revisión documental), y todo lo coordina el mismo gestor.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: 'Arras en 48 h e informe documental en 3–5 días laborables.',
      },
      {
        q: '¿Atendéis el resto de Galicia?',
        a: 'Sí. Trabajamos online en Santiago, Vigo, Ferrol, Lugo y cualquier municipio de Galicia.',
      },
    ],
  },

  '/gestoria/pack-arras-revision-documental/barcelona': {
    title: 'Pack Arras Plus Barcelona | Arras + revisión documental 450 €',
    description:
      'Compra entre particulares en Barcelona con arras penitenciales y revisión documental: nota simple, comunidad, ITE, IBI y eficiencia energética. 450 € IVA incl.',
    h1: 'Arras penitenciales y revisión documental en Barcelona',
    ciudad: 'Barcelona',
    intro: [
      'Comprar un piso de particular en Barcelona —en el Eixample, Gràcia, Sants o Poblenou— exige revisar la documentación catalana con calma antes de entregar la señal: nota simple, comunidad, ITE del edificio y certificado de eficiencia energética. El Pack Arras Plus reúne la redacción de las arras y la revisión documental en un solo encargo.',
      'Precio cerrado de 450 € IVA incluido, con informe en 3–5 días laborables y arras en 48 h. Un gestor asignado coordina todo hasta la firma.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Barcelona',
        text: 'Nota simple del Registro de la Propiedad de Barcelona, cargas, deudas de comunidad y derramas, ITE del edificio (obligatoria en edificios antiguos), IBI y certificado de eficiencia energética.',
      },
      {
        label: 'Cataluña',
        text: 'El ITP autonómico lo liquida el comprador tras la escritura; la plusvalía municipal la paga el vendedor en el Ayuntamiento de Barcelona. Si el piso se vende con inquilino, revisamos también su contrato.',
      },
      {
        label: 'Qué incluye el pack',
        text: 'Arras penitenciales redactadas a medida, informe documental de riesgos, cláusula de financiación hipotecaria si la necesitas y acompañamiento en los pasos hasta la notaría.',
      },
    ],
    faqs: [
      {
        q: '¿Qué incluye el Pack Arras Plus en Barcelona?',
        a: 'Arras penitenciales redactadas y revisión documental completa del inmueble por 450 € IVA incluido.',
      },
      {
        q: '¿Revisáis la ITE del edificio?',
        a: 'Sí. En edificios de cierta antigüedad la ITE condiciona la venta; la revisamos junto con el certificado energético y las actas de la comunidad.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: 'Arras en 48 h e informe documental en 3–5 días laborables.',
      },
      {
        q: '¿Trabajáis en el área metropolitana de Barcelona?',
        a: 'Sí. También en Hospitalet, Badalona, Sabadell, Terrassa y el resto de la provincia.',
      },
    ],
  },

  '/gestoria/pack-arras-revision-documental/valencia': {
    title: 'Pack Arras Plus Valencia | Arras + revisión documental 450 €',
    description:
      'Compra de particular en Valencia con arras penitenciales y revisión documental: nota simple, comunidad, cédula de habitabilidad, ITE e IBI. 450 € IVA incluido.',
    h1: 'Arras penitenciales y revisión documental en Valencia',
    ciudad: 'Valencia',
    intro: [
      'En Valencia la compraventa entre particulares suele requerir cédula de habitabilidad en vivienda usada, certificado energético, nota simple y revisión de las actas de comunidad. El Pack Arras Plus aúna la redacción de las arras penitenciales y la revisión documental antes de que entregues la señal.',
      'Precio cerrado de 450 € IVA incluido, informe en 3–5 días laborables y arras en 48 h. Si el piso está en Ruzafa, el Cabanyal o la zona de la Malvarrosa, revisamos también la documentación urbanística disponible.',
    ],
    bullets: [
      {
        label: 'Qué revisamos en Valencia',
        text: 'Nota simple del Registro de la Propiedad de Valencia, cargas, deudas de comunidad, IBI, cédula de habitabilidad, certificado energético y licencias urbanísticas cuando existan.',
      },
      {
        label: 'Comunitat Valenciana',
        text: 'El ITP lo liquida el comprador tras la escritura y la plusvalía municipal la paga el vendedor en el Ayuntamiento de Valencia.',
      },
      {
        label: 'Qué incluye el pack',
        text: 'Arras penitenciales redactadas a medida, informe documental de riesgos, cláusula de financiación hipotecaria y guía de trámites hasta la notaría.',
      },
    ],
    faqs: [
      {
        q: '¿Qué incluye el Pack Arras Plus en Valencia?',
        a: 'Arras penitenciales redactadas y revisión documental completa del inmueble por 450 € IVA incluido.',
      },
      {
        q: '¿Revisáis la cédula de habitabilidad?',
        a: 'Sí. En vivienda usada suele pedirse para la compraventa; comprobamos que esté vigente o te indicamos cómo solicitarla.',
      },
      {
        q: '¿Cuánto tarda la entrega?',
        a: 'Arras en 48 h e informe documental en 3–5 días laborables.',
      },
      {
        q: '¿Atendéis el área metropolitana de Valencia?',
        a: 'Sí. Trabajamos online en Valencia, Torrent, Mislata, Burjassot y el resto de la provincia.',
      },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/sevilla': {
    title: 'Vender piso Sevilla sin agencia | 687 € hasta escritura',
    description:
      'Ya tienes comprador en Sevilla: arras, documentación andaluza y notaría. 687 € IVA incl., 0 % comisión sobre el precio. Gestor asignado online.',
    h1: 'Vender en Sevilla entre particulares — 687 € hasta escritura',
    ciudad: 'Sevilla',
    intro: [
      'En Sevilla (Triana, Nervión, Macarena, Los Remedios) la venta entre particulares exige arras bien redactadas, nota simple sin cargas sorpresa y coordinación con notaría.',
      '687 € precio cerrado: sin comisión del 3-5 % de una agencia sobre el precio del piso.',
    ],
    bullets: [
      { label: 'Precio', text: '687 € IVA incluido frente a miles en comisión de inmobiliaria.' },
      { label: 'Incluye', text: 'Reserva, arras, revisión documental y acompañamiento hasta escritura.' },
    ],
    faqs: [
      { q: '¿Cuánto cuesta vender sin agencia en Sevilla?', a: '687 € IVA incluido por todo el trámite con gestor, sin % sobre la venta.' },
      { q: '¿Trabajáis solo si ya tengo comprador?', a: 'Sí. No captamos ni publicamos anuncios; formalizamos la operación que ya tienes cerrada.' },
    ],
  },

  '/gestoria/venta-completa-reserva-escritura/santander': {
    title: 'Vender piso Santander | 687 € sin comisión agencia',
    description:
      'Venta entre particulares en Cantabria: contratos, documentación y notaría. 687 € IVA incl. Gestor online en Santander y Cantabria.',
    h1: 'Vender tu piso en Santander sin comisión de agencia',
    ciudad: 'Santander',
    intro: ['687 € hasta escritura cuando ya tienes comprador en Santander o Cantabria.'],
    bullets: [{ label: 'Precio cerrado', text: '687 € IVA incluido, 0 % sobre el precio de venta.' }],
    faqs: [
      { q: '¿Cuánto cuesta?', a: '687 € IVA incluido por el servicio completo hasta escritura.' },
    ],
  },

  '/gestoria/compra-completa-reserva-escritura/valencia': {
    title: 'Comprar piso Valencia sin agencia | 687 € con gestor',
    description:
      'Compras de particular en Valencia: due diligence, arras e hipoteca hasta escritura. 687 € IVA incl., sin comisión de captación.',
    h1: 'Comprar en Valencia entre particulares — gestor hasta escritura',
    ciudad: 'Valencia',
    intro: ['Revisión documental, arras con cláusula de hipoteca y coordinación notarial en la Comunitat Valenciana.'],
    bullets: [{ label: '687 €', text: 'Precio cerrado frente a comisión de agencia al comprador o vendedor.' }],
    faqs: [
      { q: '¿Incluye revisión del piso antes de arras?', a: 'Sí. Due diligence y contratos dentro del pack de 687 €.' },
    ],
  },

  '/gestoria/compra-completa-reserva-escritura/sevilla': {
    title: 'Comprar piso Sevilla particular | 687 € hasta escritura',
    description:
      'Compraventa entre particulares en Sevilla con gestor: documentación, arras y notaría. 687 € IVA incl.',
    h1: 'Comprar en Sevilla de particular con gestor inmobiliario',
    ciudad: 'Sevilla',
    intro: ['Formalizamos la compra que ya has negociado, con revisión previa a la señal.'],
    bullets: [],
    faqs: [{ q: '¿Precio?', a: '687 € IVA incluido, sin comisión sobre el precio del inmueble.' }],
  },

  '/gestoria/venta-completa-reserva-escritura': {
    title: 'Vender piso sin agencia 687 € | Hasta escritura',
    description:
      'Venta integral entre particulares en España: arras, documentación y notaría. 687 € IVA incl., 0 % comisión. Contrata o WhatsApp.',
    h1: 'Vender sin comisión de agencia hasta escritura',
    intro: ['Para vendedores que ya tienen comprador. Gestor asignado, precio cerrado.'],
    bullets: [{ label: '687 €', text: 'Frente al 3-5 % de comisión inmobiliaria.' }],
    faqs: [{ q: '¿Publicáis anuncios?', a: 'No. Solo gestoría y contratos de la operación acordada.' }],
  },

  '/gestoria/compra-completa-reserva-escritura': {
    title: 'Comprar piso sin agencia 687 € | Gestor hasta escritura',
    description:
      'Compra integral de particular: revisión, arras e hipoteca hasta notaría. 687 € IVA incl. Toda España.',
    h1: 'Comprar de particular con gestor hasta escritura',
    intro: ['Due diligence, arras y acompañamiento notarial en un solo precio.'],
    bullets: [],
    faqs: [{ q: '¿Cuánto cuesta?', a: '687 € IVA incluido, sin comisión de captación.' }],
  },

  '/gestoria/ayuda-en-la-compra': {
    title: 'Ayuda en la compra 495 € | Gestor online hasta escritura',
    description:
      'Acompañamiento online para compradores: arras, revisión de papeles y seguimiento hasta notaría. Particular, agencia o banco. 495 € IVA incl.',
    h1: 'Ayuda en la compra — no vayas solo al proceso',
    intro: [
      'Comprar casa genera muchas dudas. Te asignamos un gestor que te explica cada paso a distancia, revise la documentación del piso y te acompañe hasta la escritura.',
    ],
    bullets: [
      {
        label: '495 €',
        text: 'Entre el Pack Arras Plus (450 €) y la compra completa (687 €): arras, informe y gestor contigo todo el camino.',
      },
    ],
    faqs: [
      {
        q: '¿Solo entre particulares?',
        a: 'No. También si compras con inmobiliaria o a un piso de banco o fondo: te ayudamos a entender los contratos y la documentación de tu operación.',
      },
      {
        q: '¿Es 100 % online?',
        a: 'Sí. Hablas con tu gestor por WhatsApp, email o teléfono y subes documentos al panel. La escritura la firmas en notaría como siempre.',
      },
    ],
  },

  '/gestoria/contrato-alquiler': {
    title: 'Contrato alquiler LAU 145 € | Ley Vivienda 2026 · 48 h',
    description:
      'Contrato de alquiler larga duración redactado por gestor. 145 € IVA incl., inventario, fianza y entrega 48 h. Contratar o WhatsApp.',
    h1: 'Contrato de alquiler LAU — vivienda habitual',
    intro: ['Vivienda habitual con prórrogas LAU. Gestor asignado en toda España.'],
    bullets: [{ label: '145 €', text: 'IVA incluido, sin comisión sobre la renta.' }],
    faqs: [
      { q: '¿Cuánto cuesta el contrato LAU?', a: '145 € IVA incluido con entrega orientativa en 48 h.' },
      { q: '¿Temporada o LAU?', a: 'Este servicio es alquiler de larga duración (LAU). Para meses acotados, alquiler temporada 165 €.' },
    ],
  },

  '/gestoria/alquiler-temporada': {
    title: 'Contrato alquiler temporada 165 € | Sin prórroga LAU',
    description:
      'Alquiler temporal con causa acreditada. 165 € IVA incl., gestor en 48 h. Estudiantes, obra o traslado laboral. España.',
    h1: 'Contrato de alquiler por temporada',
    intro: ['Fuera del régimen de vivienda habitual cuando la causa es real y documentada.'],
    bullets: [],
    faqs: [
      { q: '¿Precio?', a: '165 € IVA incluido.' },
      { q: '¿Diferencia con LAU?', a: 'La temporada no genera prórroga de 5 años si está bien redactada.' },
    ],
  },

  '/gestoria/pack-arras-revision-documental': {
    title: 'Pack Arras Plus comprador 450 € | Arras + documentos',
    description:
      'Arras penitenciales y revisión documental completa para compradores. 450 € IVA incl. Informe 3-5 días. España.',
    h1: 'Pack Arras Plus para compradores',
    intro: ['Señal segura + auditoría de comunidad, ITE, nota simple y cargas.'],
    bullets: [{ label: '450 €', text: 'Mejor precio que arras + due diligence por separado.' }],
    faqs: [{ q: '¿Para quién?', a: 'Compradores entre particulares antes de entregar la señal definitiva.' }],
  },

  '/gestoria/pack-arras-plus-vendedor': {
    title: 'Pack Arras Plus vendedor 450 € | Arras + papeles escritura',
    description:
      'Arras a favor del vendedor y checklist documental hasta notaría. 450 € IVA incl. Gestor online.',
    h1: 'Pack Arras Plus para vendedores',
    intro: ['Recopilación y revisión de documentos que el comprador pedirá antes de escriturar.'],
    bullets: [],
    faqs: [{ q: '¿Precio?', a: '450 € IVA incluido.' }],
  },

  '/gestoria/arras-penitenciales': {
    title: 'Arras penitenciales 145 € | Contrato en 48 h',
    description:
      'Contrato de arras entre particulares con nota simple revisada. 145 € IVA incl. Contratar online o WhatsApp.',
    h1: 'Contrato de arras penitenciales',
    intro: ['La modalidad más usada en compraventa entre particulares en España.'],
    bullets: [],
    faqs: [{ q: '¿Cuánto cuesta?', a: '145 € IVA incluido.' }],
  },

  '/gestoria/pack-arras-plus-vendedor/madrid': {
    title: 'Pack Arras vendedor Madrid 450 € | Documentación + arras',
    description:
      'Vendes en Madrid de particular: arras y revisión documental para el comprador. 450 € IVA incl.',
    h1: 'Pack Arras Plus vendedor en Madrid',
    ciudad: 'Madrid',
    intro: [],
    bullets: [],
    faqs: [{ q: '¿Precio?', a: '450 € IVA incluido.' }],
  },

  '/gestoria/pack-arras-revision-documental/madrid': {
    title: 'Pack Arras comprador Madrid 450 € | Arras + informe',
    description:
      'Compras en Madrid: arras penitenciales y due diligence en un pack. 450 € IVA incl.',
    h1: 'Pack Arras Plus comprador en Madrid',
    ciudad: 'Madrid',
    intro: [],
    bullets: [],
    faqs: [{ q: '¿Precio en Madrid?', a: '450 € IVA incluido, arras + informe documental.' }],
  },
}
