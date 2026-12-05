import { defineArrayMember, defineField, defineType } from 'sanity'
import { camposFotoEncabezado } from './camposFoto'
import { noIndexField, seoImagenField } from './camposSeo'

// Página /postventa/cita-de-servicio (documento único, sin lista: ver sanity/structure.ts), rehecha el 4 dic 2026.
// Aquí se editan sus textos y la lista de servicios del taller (la que compartió la agencia). Cada campo vacío usa el
// texto de siempre (lib/textos.ts, TEXTOS_CITA y SERVICIOS_TALLER). Los campos y las opciones del formulario NO van
// aquí (components/forms/CitaForm.tsx y lib/validations/cita.ts). Toda página nueva nace con
// `seoDescripcion`, `seoImagen` y `noIndex` (ver camposSeo.ts). Sin guion largo (—) en ningún texto.

export const paginaCitaServicioType = defineType({
  name: 'paginaCitaServicio',
  title: 'Página: Cita de servicio',
  type: 'document',
  groups: [
    { name: 'textos', title: 'Textos de la página', default: true },
    { name: 'servicios', title: 'Servicios del taller' },
    { name: 'foto', title: 'Foto del encabezado' },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título de la página',
      description: 'Ejemplo: Cita de servicio',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'introDestacado',
      title: 'Frase en negrita bajo el título',
      description: 'Ejemplo: Cuida tu Toyota con quien lo conoce.',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'intro',
      title: 'Texto que sigue a la frase en negrita',
      description:
        'Ejemplo: Agenda como prefieras: llámanos, escríbenos por WhatsApp o llena el formulario. Debajo salen los botones y el horario de citas, que se editan en "Página: Contacto" (tarjeta de Servicio).',
      type: 'text',
      rows: 2,
      group: 'textos',
    }),
    defineField({
      name: 'formularioTexto',
      title: 'Primera línea del formulario',
      description: 'Ejemplo: Déjanos tus datos y un asesor te contactará para asignar fecha y horario.',
      type: 'text',
      rows: 2,
      group: 'textos',
    }),
    defineField({
      name: 'serviciosTitulo',
      title: 'Título de la lista de servicios',
      description: 'Es el renglón que se toca para ver la lista. Ejemplo: Conoce lo que ofrece nuestro taller',
      type: 'string',
      group: 'servicios',
    }),
    defineField({
      name: 'servicios',
      title: 'Servicios que ofrece el taller',
      description:
        'Se muestran arriba, al abrir ese renglón, en dos columnas y en este orden. Si la lista está vacía se usan los servicios de siempre. Agrega solo servicios que la agencia haya confirmado.',
      type: 'array',
      group: 'servicios',
      of: [defineArrayMember({ type: 'string' })],
    }),
    ...camposFotoEncabezado('foto'),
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
