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
  // Aviso de los formularios: "<antes> <enlace>." (el enlace va subrayado). Sin URL, el enlace queda en "#".
  privacidadAntes: 'Al dar clic en “Enviar” aceptas nuestro',
  privacidadEnlace: 'aviso de privacidad',
  privacidadUrl: '#',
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
