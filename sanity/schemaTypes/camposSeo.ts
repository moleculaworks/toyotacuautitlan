import { defineField } from 'sanity'

// Campos de SEO compartidos por las páginas de sección y los modelos (21 nov 2026). La descripción para Google
// (`seoDescripcion`) se define en cada página; estos dos la acompañan. Cualquier página nueva debe llevar los tres.

// Imagen que sale cuando alguien comparte el enlace (WhatsApp, Facebook, iMessage). Opcional: sin ella, la
// página usa la imagen general del sitio. El sitio la recorta a 1200 × 630 px.
export const seoImagenField = (group?: string) =>
  defineField({
    name: 'seoImagen',
    title: 'Imagen para compartir (1200 × 630 px)',
    description:
      'Es la imagen que aparece al compartir el enlace de esta página en WhatsApp o Facebook. Opcional: si se deja vacía se usa la imagen general del sitio. Horizontal y sin texto cerca de los bordes, porque se recorta.',
    type: 'image',
    options: { hotspot: true },
    ...(group && { group }),
  })

// Interruptor para que Google no muestre una página. Pensado para casos puntuales (una página en pruebas, una
// promoción vencida). Mientras robots.ts bloquee todo el sitio no cambia nada; surte efecto con el lanzamiento.
export const noIndexField = (group?: string) =>
  defineField({
    name: 'noIndex',
    title: 'Ocultar esta página de Google (noindex)',
    description:
      'Actívalo solo si no quieres que esta página aparezca en Google. La página sigue funcionando para quien tenga el enlace. Google tarda unos días en retirarla de sus resultados.',
    type: 'boolean',
    initialValue: false,
    ...(group && { group }),
  })
