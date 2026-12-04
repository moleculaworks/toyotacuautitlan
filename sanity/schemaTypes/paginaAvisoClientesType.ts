import { defineArrayMember, defineField, defineType } from 'sanity'
import { noIndexField, seoImagenField } from './camposSeo'

// Página /aviso-clientes (documento único, sin lista: ver sanity/structure.ts), 21 nov 2026. Apoya la campaña contra
// el fraude por suplantación de la agencia: consejos, canales oficiales y datos de pago (sin franja final de reportes:
// recepción no tiene un proceso definido para recibirlos). Los contactos (tarjetas de
// Ventas, Servicio y Atención a clientes) salen del directorio de "Página: Contacto" y las redes sociales de
// "Configuración del sitio": no se repiten aquí, para que el sitio nunca diga cosas distintas. Cada campo vacío usa el texto
// de siempre (lib/aviso-clientes.ts). Los datos de pago son sensibles para el fraude: revisarlos con cuidado antes
// de publicar y actualizar la fecha de verificación cada vez que se revisen. Sin guion largo (—) en ningún texto,
// ver SISTEMA-DE-DISENO.md sección 6.

export const paginaAvisoClientesType = defineType({
  name: 'paginaAvisoClientes',
  title: 'Página: Aviso a clientes',
  type: 'document',
  groups: [
    { name: 'portada', title: 'Portada', default: true },
    { name: 'consejos', title: 'Consejos' },
    { name: 'canales', title: 'Canales oficiales' },
    { name: 'pago', title: 'Datos de pago' },
    { name: 'seo', title: 'Google y compartir' },
  ],
  fields: [
    // ---- Portada ----
    defineField({ name: 'heroTitulo', title: 'Título de la portada', type: 'string', group: 'portada' }),
    defineField({
      name: 'heroSubtitulo',
      title: 'Subtítulo de la portada',
      description: 'Un salto de línea parte el texto en dos renglones (unos 30 caracteres por renglón).',
      type: 'text',
      rows: 2,
      group: 'portada',
    }),
    defineField({
      name: 'heroDesktop',
      title: 'Imagen de portada, escritorio (1920 × 680 px, WebP)',
      description: 'Opcional. Si está vacía se usa una imagen provisional.',
      type: 'image',
      group: 'portada',
    }),
    defineField({
      name: 'heroMobile',
      title: 'Imagen de portada, móvil (1600 × 1200 px, WebP)',
      description: 'Opcional. Encuadre más vertical, no la misma imagen reducida.',
      type: 'image',
      group: 'portada',
    }),
    defineField({ name: 'heroAlt', title: 'Texto alternativo de la portada', type: 'string', group: 'portada' }),
    defineField({
      name: 'introDestacado',
      title: 'Párrafo introductorio: primera frase en negrita',
      type: 'string',
      group: 'portada',
    }),
    defineField({ name: 'intro', title: 'Párrafo introductorio', type: 'text', rows: 4, group: 'portada' }),

    // ---- Consejos ----
    defineField({ name: 'consejosTitulo', title: 'Título de la sección de consejos', type: 'string', group: 'consejos' }),
    defineField({
      name: 'consejos',
      title: 'Consejos',
      description: 'Se muestran en 3 columnas (lo ideal son 3 consejos). Cada uno lleva un ícono de marca. Vacío = los tres de siempre.',
      type: 'array',
      group: 'consejos',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'consejo',
          fields: [
            defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'texto', title: 'Texto', type: 'text', rows: 3, validation: (r) => r.required() }),
            defineField({
              name: 'icono',
              title: 'Ícono',
              type: 'string',
              description:
                'Íconos de marca ya dibujados (components/ui/HighlightIcon.tsx). Los íconos propios de esta página están por dibujar; mientras tanto se usan los más cercanos.',
              options: {
                list: [
                  { title: 'Confianza (candado)', value: 'confianza' },
                  { title: 'Seguridad (escudo con palomita)', value: 'seguridad' },
                  { title: 'Atención (audífonos con micrófono)', value: 'atencion' },
                  { title: 'Sello de garantía (respaldo)', value: 'sello' },
                  { title: 'Protección (escudo con auto)', value: 'proteccion' },
                  { title: 'Tranquilidad', value: 'tranquilidad' },
                ],
              },
            }),
          ],
          preview: { select: { title: 'titulo', subtitle: 'texto' } },
        }),
      ],
    }),

    // ---- Canales oficiales ----
    defineField({ name: 'canalesTitulo', title: 'Título de la sección de canales', type: 'string', group: 'canales' }),
    defineField({
      name: 'canalesTexto',
      title: 'Frase bajo el título de canales',
      description: 'Ejemplo: Cualquier sitio web, perfil o número que no esté publicado en este sitio podría ser fraudulento. Las tarjetas de contacto se editan en "Página: Contacto".',
      type: 'text',
      rows: 2,
      group: 'canales',
    }),

    // ---- Datos de pago ----
    defineField({ name: 'pagoTitulo', title: 'Título de la franja oscura', type: 'string', group: 'pago' }),
    defineField({
      name: 'pagoAviso',
      title: 'Aviso bajo el título',
      description: 'Ejemplo: No deposites a cuentas enviadas por llamadas o mensajes no verificados.',
      type: 'string',
      group: 'pago',
    }),
    defineField({ name: 'pagoRazonSocial', title: 'Razón social (a nombre de quién se paga)', type: 'string', group: 'pago' }),
    defineField({ name: 'pagoBanco', title: 'Banco', type: 'string', group: 'pago' }),
    defineField({
      name: 'pagoRfc',
      title: 'RFC',
      type: 'string',
      group: 'pago',
      validation: (r) => r.regex(/^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i, { name: 'RFC' }).error('Revisa el RFC: 12 o 13 caracteres, sin espacios.'),
    }),
    defineField({
      name: 'pagoCuenta',
      title: 'Número de cuenta (solo dígitos)',
      type: 'string',
      group: 'pago',
      validation: (r) => r.regex(/^\d{6,20}$/, { name: 'dígitos' }).error('Solo dígitos, sin espacios ni guiones.'),
    }),
    defineField({
      name: 'pagoClabe',
      title: 'CLABE (18 dígitos, sin espacios)',
      description: 'El sitio la muestra agrupada (3, 3, 11 y 1 dígitos) y copia los 18 dígitos juntos.',
      type: 'string',
      group: 'pago',
      validation: (r) => r.regex(/^\d{18}$/, { name: '18 dígitos' }).error('La CLABE tiene exactamente 18 dígitos, sin espacios.'),
    }),
    defineField({
      name: 'pagoVerificadoEl',
      title: 'Fecha en que se verificaron estos datos',
      description: 'Se muestra como "Datos verificados al ...". Actualízala cada vez que alguien confirme que los datos siguen vigentes.',
      type: 'date',
      group: 'pago',
    }),
    defineField({
      name: 'pagoNota',
      title: 'Advertencia bajo los datos',
      description: 'Ejemplo: Cualquier sitio web, perfil o número distinto a los oficiales podría ser fraudulento.',
      type: 'text',
      rows: 3,
      group: 'pago',
    }),

    // ---- Google y compartir ----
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
  preview: { prepare: () => ({ title: 'Página: Aviso a clientes' }) },
})
