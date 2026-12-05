import { defineArrayMember, defineField, defineType } from 'sanity'
import { noIndexField, seoImagenField } from './camposSeo'

// Página de Inicio (documento único, sin lista: ver sanity/structure.ts), 4 dic 2026. Orden de la página: portada de
// campañas, cuatro accesos, bienvenida, modelos destacados, planes, servicio y Comonuevos, y reseñas de Google.
// Cada texto vacío usa el de siempre (lib/textos.ts, TEXTOS_INICIO). Cada foto vacía de los bloques usa la portada de
// la página a la que lleva. Los modelos se sortean solos (app/page.tsx). Sin guion largo (—) en ningún texto.

const texto = (name: string, title: string, group: string, description?: string) =>
  defineField({ name, title, group, type: 'string', ...(description && { description }) })

const parrafo = (name: string, title: string, group: string, description?: string) =>
  defineField({ name, title, group, type: 'text', rows: 3, ...(description && { description }) })

const foto = (name: string, title: string, group: string, description: string) =>
  defineField({ name, title, group, type: 'image', options: { hotspot: true }, description })

export const paginaInicioType = defineType({
  name: 'paginaInicio',
  title: 'Página: Inicio',
  type: 'document',
  groups: [
    { name: 'portada', title: 'Portada', default: true },
    { name: 'bienvenida', title: 'Bienvenida' },
    { name: 'bloques', title: 'Secciones' },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    defineField({
      name: 'portada',
      title: 'Imágenes de la portada (de 1 a 4)',
      description:
        'Campañas que salen arriba de todo, en este orden. Con una sola no hay botones; con dos o más avanzan solas y se pueden deslizar.',
      type: 'array',
      group: 'portada',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'diapositiva',
          title: 'Imagen de portada',
          fields: [
            defineField({
              name: 'imagenDesktop',
              title: 'Imagen para computadora (1920 × 680 px)',
              type: 'image',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'imagenMobile',
              title: 'Imagen para celular (1600 × 1200 px)',
              type: 'image',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'alt',
              title: 'Descripción de la imagen',
              description:
                'Lo que dice la campaña, en una frase. La lee Google y quien usa lector de pantalla. Ejemplo: Corolla con bono de contado',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'enlace',
              title: 'A dónde lleva al tocarla (opcional)',
              description:
                'Una página del sitio empieza con / (ejemplo: /modelos/corolla o /promociones). Una dirección externa empieza con https://',
              type: 'string',
              validation: (r) =>
                r.custom((valor) =>
                  !valor || /^(\/(?!\/)|https:\/\/)\S*$/.test(valor) ? true : 'Debe empezar con / o con https://',
                ),
            }),
          ],
          preview: { select: { title: 'alt', subtitle: 'enlace', media: 'imagenDesktop' } },
        }),
      ],
    }),

    texto('bienvenidaTitulo', 'Título principal', 'bienvenida'),
    texto('bienvenidaDestacado', 'Frase en negrita', 'bienvenida'),
    parrafo('bienvenidaTexto', 'Texto que sigue a la frase en negrita', 'bienvenida'),

    texto(
      'modelosTitulo',
      'Sección de modelos: título',
      'bloques',
      'Las 4 tarjetas se sortean solas (un sedán o hatchback, dos SUV y una pickup, sin GR) y cambian aproximadamente cada hora.',
    ),
    texto('franjaTitulo', 'Franja negra: título', 'bloques', 'Encabeza las tres columnas: Planes, Servicio y Comonuevos.'),
    texto('planesTitulo', 'Planes: título', 'bloques'),
    parrafo('planesTexto', 'Planes: texto', 'bloques'),
    foto('planesImagen', 'Planes: foto (opcional)', 'bloques', 'Vacía usa la portada de "Planes y Arrendamientos".'),
    texto('servicioTitulo', 'Servicio y refacciones: título', 'bloques'),
    parrafo('servicioTexto', 'Servicio y refacciones: texto', 'bloques'),
    foto('servicioImagen', 'Servicio y refacciones: foto (opcional)', 'bloques', 'Vacía usa la portada de "Refacciones".'),
    texto('comonuevosTitulo', 'Comonuevos: título', 'bloques'),
    parrafo('comonuevosTexto', 'Comonuevos: texto', 'bloques'),
    foto('comonuevosImagen', 'Comonuevos: foto (opcional)', 'bloques', 'Vacía usa la portada de "Comonuevos".'),
    texto('resenasTitulo', 'Reseñas de Google: título', 'bloques'),

    defineField({
      name: 'seoDescripcion',
      title: 'Descripción para Google y para compartir (máx. 160 caracteres)',
      description: 'Sin precio ni año. Es el texto que sale junto al enlace en WhatsApp y Google.',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (r) => r.max(160),
    }),
    seoImagenField('seo'),
    noIndexField('seo'),
  ],
  preview: { prepare: () => ({ title: 'Página: Inicio' }) },
})
