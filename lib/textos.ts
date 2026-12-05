// Textos generales del sitio que se editan en Sanity (21 nov 2026), con el texto de siempre como respaldo: si el
// campo está vacío o el documento no existe, la página se ve igual que antes. Los nombres de las llaves son
// los mismos que los de los campos de Sanity.
//
//  - Textos legales y de cierre de la página de modelo: documento "Configuración del sitio" (iguales en los 24
//    modelos, un solo lugar para editarlos). Ver sanity/schemaTypes/configuracionType.ts.
//  - Textos de la página de Promociones: documento "Página: Promociones".
//
// Sin guion largo (—) en ningún texto, ver SISTEMA-DE-DISENO.md sección 6.

export const TEXTOS_LEGALES = {
  legalPreciosModelo:
    'Precios y especificaciones sujetos a cambio sin previo aviso. Consulta disponibilidad, equipamiento y precio vigente con un asesor Toyota.',
  legalRendimiento:
    '**IMPORTANTE: los valores de rendimiento de combustible son informativos y se obtuvieron en condiciones controladas de laboratorio. El rendimiento real puede variar según condiciones de manejo, infraestructura, climatología y otros factores.',
  legalPromociones: 'Aplican restricciones. Consulta términos, condiciones y modelos participantes con tu asesor Toyota.',
  // Aviso de los formularios: "<antes> <enlace>." (el enlace va subrayado). Sin URL en Sanity, lleva a la página del sitio.
  privacidadAntes: 'Al dar clic en “Enviar” aceptas nuestro',
  privacidadEnlace: 'aviso de privacidad',
  privacidadUrl: '/aviso-de-privacidad',
}

export const TEXTOS_MODELO = {
  modeloCtaIntermedioTitulo: '¿Listo para dar el siguiente paso?',
  modeloCtaIntermedioApoyo: 'Un asesor de Toyota Cuautitlán te contacta hoy.',
  // "{modelo}" se reemplaza por el nombre del modelo (ej. "Corolla Cross").
  modeloCtaFinalTitulo: '¿Listo para estrenar tu {modelo}?',
  modeloCtaFinalApoyo: 'Un asesor te contactará a la brevedad.',
  modeloBotonCotizar: 'Solicitar Cotización',
  modeloVersionesTitulo: 'Elige tu versión',
  modeloVersionesFicha: 'Para más detalles de cada versión consulta la ficha técnica.',
  modeloSimilaresTitulo: 'Descubre otras opciones',
}

export const TEXTOS_PROMOCIONES = {
  titulo: 'Promociones',
  apoyo: 'Aprovecha la oferta vigente en Toyota Cuautitlán.',
  sinPromoTexto: 'Por ahora no hay una promoción vigente.',
  sinPromoBoton: 'Conoce nuestros modelos',
  botonInteres: 'Me interesa esta promoción',
  formTitulo: 'Hablemos de tu próximo Toyota',
  formApoyo: 'Déjanos tus datos y te contactamos con los detalles de la promoción y tu cotización.',
}

// Página de Cita de servicio (/postventa/cita-de-servicio): documento "Página: Cita de servicio". Los servicios son los que compartió la agencia
// (2 dic 2026; Hojalatería y pintura la confirmó Raúl el mismo día; el 4 dic acortó dos nombres y quitó la venta de
// refacciones, que tiene su propia página); una lista vacía en Sanity usa estos.
export const TEXTOS_CITA = {
  titulo: 'Cita de servicio',
  introDestacado: 'Cuida tu Toyota con quien lo conoce.',
  intro: 'Agenda como prefieras: llámanos, escríbenos por WhatsApp o llena el formulario.',
  // Primera línea de la tarjeta del formulario.
  formularioTexto: 'Déjanos tus datos y un asesor te contactará para asignar fecha y horario.',
  // Renglón que se abre para ver la lista.
  serviciosTitulo: 'Conoce lo que ofrece nuestro taller',
}

export const SERVICIOS_TALLER = [
  'Mantenimientos kilometrados',
  'Servicio de garantía',
  'Reparaciones en general',
  'Hojalatería y pintura',
  'Diagnóstico',
  'Servicio de valet',
  'Seguimiento con historial',
  'Afinaciones',
  'Estética con nanotecnología',
]

// Respaldo de los textos de /cotizacion y /prueba-de-manejo: documentos "Página: Cotización" y "Página: Prueba de manejo".
export const TEXTOS_COTIZACION = {
  titulo: 'Cotización',
  introDestacado: 'Estás a un paso de tu próximo Toyota.',
  intro: 'Elige el modelo y la versión que te interesan, déjanos tus datos y un asesor te contactará con tu cotización.',
}

export const TEXTOS_PRUEBA = {
  titulo: 'Prueba de manejo',
  introDestacado: 'Siente tu próximo Toyota al volante.',
  intro: 'Elige el modelo que quieres manejar, déjanos tus datos y un asesor te contactará para acordar tu prueba.',
  // Se muestra en Prueba de manejo y en Cotización (al marcar la casilla). Los autos de prueba cambian cada mes.
  avisoAuto:
    'El auto de prueba está sujeto a disponibilidad. Tu asesor te confirmará el modelo y la hora, o te propondrá una opción similar.',
}

// Sección de contacto de /postventa/refacciones: texto de apoyo y entrega a domicilio, junto a la tarjeta del área.
export const TEXTOS_REFACCIONES = {
  contactoTexto:
    'Llama o escríbenos con los datos de tu vehículo y la pieza que buscas, y un asesor de refacciones te atenderá.',
  entregaTitulo: 'Entrega a domicilio',
  entregaTexto: 'Pregunta a tu asesor si aplica para tu pedido.',
}

type Fuente = Record<string, unknown> | null | undefined

// Mezcla el documento de Sanity con el respaldo: un campo vacío o con solo espacios usa el texto de siempre.
export function conRespaldo<T extends Record<string, string>>(respaldo: T, fuente: Fuente): T {
  const salida = { ...respaldo }
  for (const k of Object.keys(respaldo) as (keyof T)[]) {
    const v = fuente?.[k as string]
    if (typeof v === 'string' && v.trim()) salida[k] = v.trim() as T[keyof T]
  }
  return salida
}

export const textosLegales = (c: Fuente) => conRespaldo(TEXTOS_LEGALES, c)
export const textosModelo = (c: Fuente) => conRespaldo(TEXTOS_MODELO, c)
export const textosPromociones = (p: Fuente) => conRespaldo(TEXTOS_PROMOCIONES, p)
export const textosCita = (p: Fuente) => conRespaldo(TEXTOS_CITA, p)

// Lista de servicios de Sanity sin renglones vacíos; vacía = la de siempre.
export function serviciosTaller(p: Fuente): string[] {
  const v = p?.servicios
  const lista = Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim() !== '').map((x) => x.trim()) : []
  return lista.length ? lista : SERVICIOS_TALLER
}
export const textosCotizacion = (p: Fuente) => conRespaldo(TEXTOS_COTIZACION, p)
export const textosPrueba = (p: Fuente) => conRespaldo(TEXTOS_PRUEBA, p)

// Página de Inicio: documento "Página: Inicio". Los nombres de las llaves son los de los campos de Sanity.
export const TEXTOS_INICIO = {
  bienvenidaTitulo: 'Pasión por servir',
  bienvenidaDestacado: 'En Toyota Cuautitlán estamos para atenderte.',
  bienvenidaTexto:
    'Conoce los modelos, maneja el que te interesa y arma tu plan de pago con un asesor que te escucha y resuelve tus dudas. Tómate el tiempo que necesites: queremos que elijas con toda confianza.',
  modelosTitulo: 'Encuentra tu Toyota',
  franjaTitulo: 'Te acompañamos en cada etapa',
  planesTitulo: 'Un plan a tu medida',
  planesTexto:
    'Compra a crédito o elige un arrendamiento. Un asesor te ayuda a encontrar la opción que va contigo.',
  servicioTitulo: 'Servicio y refacciones',
  servicioTexto:
    'Mantén tu Toyota como el primer día en nuestro taller, con técnicos de la marca y piezas originales.',
  comonuevosTitulo: 'Comonuevos',
  comonuevosTexto: 'Seminuevos Toyota certificados, con más de 160 puntos de inspección y el respaldo de la agencia.',
  resenasTitulo: 'Nuestros clientes opinan',
}
