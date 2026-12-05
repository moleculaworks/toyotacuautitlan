import { defineField, defineType } from 'sanity'
import { camposFotoEncabezado } from './camposFoto'
import { noIndexField, seoImagenField } from './camposSeo'

// Páginas /cotizacion y /prueba-de-manejo (2 dic 2026): son un solo formulario con dos puertas. Aquí solo se editan el
// título y la frase de entrada de cada una (y, en Prueba de manejo, el aviso del auto de prueba), la foto del encabezado
// y lo de Google y compartir. Cada campo vacío usa el texto de siempre
// (lib/textos.ts). Las etiquetas del formulario viven en el código. Documentos únicos (sin lista, ver structure.ts).
// Sin guion largo (—) en ningún texto.

const paginaFormulario = (name: string, title: string, ejemploTitulo: string, extra: ReturnType<typeof defineField>[] = []) =>
  defineType({
    name,
    title,
    type: 'document',
    groups: [
      { name: 'textos', title: 'Textos de la página', default: true },
      { name: 'foto', title: 'Foto del encabezado' },
      { name: 'seo', title: 'Google y compartir' },
    ],
    fields: [
      defineField({ name: 'titulo', title: 'Título de la página', description: `Ejemplo: ${ejemploTitulo}`, type: 'string', group: 'textos' }),
      defineField({ name: 'introDestacado', title: 'Frase de entrada: inicio en negrita', type: 'string', group: 'textos' }),
      defineField({ name: 'intro', title: 'Frase de entrada: texto que sigue', type: 'text', rows: 3, group: 'textos' }),
      ...extra,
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
    preview: { prepare: () => ({ title }) },
  })

export const paginaCotizacionType = paginaFormulario('paginaCotizacion', 'Página: Cotización', 'Cotización')
export const paginaPruebaManejoType = paginaFormulario('paginaPruebaManejo', 'Página: Prueba de manejo', 'Prueba de manejo', [
  defineField({
    name: 'avisoAuto',
    title: 'Aviso sobre el auto de prueba',
    description:
      'Se muestra bajo la lista de modelos en Prueba de manejo y, en Cotización, al marcar la casilla de prueba. Vacío = el texto de siempre.',
    type: 'text',
    rows: 3,
    group: 'textos',
  }),
])
