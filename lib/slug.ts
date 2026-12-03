// "LE CVT Bi-Tono" -> "le-cvt-bi-tono". Identificador de versión en la dirección de Cotización, generado del nombre
// (decisión de septiembre de 2026: sin campo nuevo en Sanity).
export const aSlug = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
