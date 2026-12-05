import { defineField } from 'sanity'

// Foto del encabezado de las páginas con formulario (5 dic 2026): fondo oscuro detrás del título. Se necesitan las dos;
// si falta una, el encabezado queda blanco. La de móvil es además la imagen para compartir (recortada desde abajo).
export const camposFotoEncabezado = (group: string) => [
  defineField({
    name: 'heroDesktop',
    title: 'Foto del encabezado, escritorio (1920 × 420 px, WebP)',
    description:
      'Fondo negro, sin texto, con lo importante a la derecha (el resto queda detrás del título). El sitio la oscurece. Opcional: se necesitan las dos fotos; si falta una, el encabezado queda blanco.',
    type: 'image',
    group,
  }),
  defineField({
    name: 'heroMobile',
    title: 'Foto del encabezado, móvil (1200 × 900 px, WebP)',
    description:
      'Fondo negro, sin texto, con lo importante en la mitad de abajo. También es la imagen que sale al compartir el enlace.',
    type: 'image',
    group,
  }),
]
