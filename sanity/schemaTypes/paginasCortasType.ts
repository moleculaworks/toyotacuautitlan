import { defineField, defineType } from 'sanity'
import { noIndexField, seoImagenField } from './camposSeo'

// Páginas con pocos textos editables (21 nov 2026): el catálogo /modelos (solo su descripción para Google) y
// /promociones (textos de la página y de su formulario). Son documentos únicos (sin lista, ver
// sanity/structure.ts). Cuando /modelos gane más textos editables, se agregan aquí mismo, o se pasa a su propio
// archivo como las demás páginas de sección. Toda página nueva nace con `seoDescripcion`, `seoImagen` y
// `noIndex` (ver camposSeo.ts). Sin guion largo (—) en ningún texto.

const seoDescripcion = (group?: string) =>
  defineField({
    name: 'seoDescripcion',
    title: 'Descripción para Google y para compartir (máx. 160 caracteres)',
    description: 'Sin precio ni año. Es el texto que sale junto al enlace en WhatsApp y Google.',
    type: 'text',
    rows: 2,
    validation: (r) => r.max(160),
    ...(group && { group }),
  })

export const paginaModelosType = defineType({
  name: 'paginaModelos',
  title: 'Página: Modelos (catálogo)',
  type: 'document',
  fields: [seoDescripcion(), seoImagenField(), noIndexField()],
  preview: { prepare: () => ({ title: 'Página: Modelos (catálogo)' }) },
})

// Cada campo vacío usa el texto de siempre (lib/textos.ts). Los textos legales de la página (leyenda de
// restricciones, aviso de privacidad) NO van aquí: se editan en "Configuración del sitio", pestaña "Textos legales".
export const paginaPromocionesType = defineType({
  name: 'paginaPromociones',
  title: 'Página: Promociones',
  type: 'document',
  groups: [
    { name: 'textos', title: 'Textos de la página', default: true },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título de la página',
      description: 'Ejemplo: Promociones',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'apoyo',
      title: 'Línea bajo el título (cuando hay una promoción vigente)',
      description: 'Ejemplo: Aprovecha la oferta vigente en Toyota Cuautitlán.',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'sinPromoTexto',
      title: 'Mensaje cuando no hay promoción vigente',
      description: 'Ejemplo: Por ahora no hay una promoción vigente.',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'sinPromoBoton',
      title: 'Botón del mensaje sin promoción (lleva al catálogo de modelos)',
      description: 'Ejemplo: Conoce nuestros modelos',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'botonInteres',
      title: 'Botón de celular que baja al formulario',
      description: 'Solo se ve en celular y tableta. Ejemplo: Me interesa esta promoción',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'formTitulo',
      title: 'Título del formulario',
      description: 'Ejemplo: Hablemos de tu próximo Toyota',
      type: 'string',
      group: 'textos',
    }),
    defineField({
      name: 'formApoyo',
      title: 'Frase bajo el título del formulario',
      description: 'Ejemplo: Déjanos tus datos y te contactamos con los detalles de la promoción y tu cotización.',
      type: 'text',
      rows: 2,
      group: 'textos',
    }),
    seoDescripcion('seo'),
    seoImagenField('seo'),
    noIndexField('seo'),
  ],
  preview: { prepare: () => ({ title: 'Página: Promociones' }) },
})
