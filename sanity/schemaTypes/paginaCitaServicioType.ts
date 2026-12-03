import { defineArrayMember, defineField, defineType } from 'sanity'
import { noIndexField, seoImagenField } from './camposSeo'

// Página /cita-de-servicio (documento único, sin lista: ver sanity/structure.ts), 2 dic 2026. Hoy es una página
// provisional con un formulario de muestra; aquí se editan sus textos y la lista de servicios del taller (la que
// compartió la agencia). Cada campo vacío usa el texto de siempre (lib/textos.ts, TEXTOS_CITA y SERVICIOS_TALLER).
// Las etiquetas del formulario NO van aquí: el formulario se revisa aparte. Toda página nueva nace con
// `seoDescripcion`, `seoImagen` y `noIndex` (ver camposSeo.ts). Sin guion largo (—) en ningún texto.

export const paginaCitaServicioType = defineType({
  name: 'paginaCitaServicio',
  title: 'Página: Cita de servicio',
  type: 'document',
  groups: [
    { name: 'textos', title: 'Textos de la página', default: true },
    { name: 'servicios', title: 'Servicios del taller' },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título de la página',
      description: 'Ejemplo: Agenda tu cita de servicio',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'apoyo',
      title: 'Línea bajo el título',
      description: 'Ejemplo: Servicio certificado Toyota. Te confirmaremos tu cita por teléfono.',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'serviciosTitulo',
      title: 'Título de la lista de servicios',
      description: 'Ejemplo: Nuestro taller ofrece:',
      type: 'string',
      group: 'servicios',
    }),
    defineField({
      name: 'servicios',
      title: 'Servicios que ofrece el taller',
      description:
        'Uno por renglón, en el orden en que se muestran (en dos columnas). Si la lista está vacía se usan los servicios de siempre. Agrega solo servicios que la agencia haya confirmado.',
      type: 'array',
      group: 'servicios',
      of: [defineArrayMember({ type: 'string' })],
    }),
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
  preview: { prepare: () => ({ title: 'Página: Cita de servicio' }) },
})
