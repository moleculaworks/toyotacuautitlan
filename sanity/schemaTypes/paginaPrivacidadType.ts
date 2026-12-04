import { defineArrayMember, defineField, defineType } from 'sanity'
import { noIndexField, seoImagenField } from './camposSeo'

// Página /aviso-de-privacidad (3 dic 2026, documento único). El contenido vacío usa el texto de lib/aviso-privacidad.ts.
// Es un texto legal: cambiarlo solo con la versión que entregue la agencia.

export const paginaPrivacidadType = defineType({
  name: 'paginaPrivacidad',
  title: 'Página: Aviso de privacidad',
  type: 'document',
  groups: [
    { name: 'textos', title: 'Textos de la página', default: true },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    defineField({ name: 'titulo', title: 'Título de la página', type: 'string', group: 'textos' }),
    defineField({ name: 'razonSocial', title: 'Razón social (bajo el título)', type: 'string', group: 'textos' }),
    defineField({
      name: 'contenido',
      title: 'Texto del aviso',
      description: 'Usa "Apartado" para los encabezados (I, II, III, IV). Es un texto legal: pega la versión que entregue la agencia.',
      type: 'array',
      group: 'textos',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Párrafo', value: 'normal' },
            { title: 'Apartado', value: 'h2' },
          ],
          lists: [],
          marks: {
            decorators: [{ title: 'Negrita', value: 'strong' }],
            annotations: [
              {
                name: 'link',
                title: 'Enlace',
                type: 'object',
                fields: [
                  {
                    name: 'href',
                    title: 'Dirección (https://, mailto: o tel:)',
                    type: 'url',
                    validation: (r) => r.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
                  },
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'seoDescripcion',
      title: 'Descripción para Google y para compartir (máx. 160 caracteres)',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (r) => r.max(160),
    }),
    seoImagenField('seo'),
    noIndexField('seo'),
  ],
  preview: { prepare: () => ({ title: 'Página: Aviso de privacidad' }) },
})
