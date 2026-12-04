import { defineField, defineType } from 'sanity'

// Configuración del sitio (documento único, sin lista: ver sanity/structure.ts).
// Hoy solo guarda los datos de contacto que ya son DEFINITIVOS (10 nov 2026): teléfono, los dos WhatsApp
// y la dirección. Horario, correo, redes, extensiones y otros números siguen en revisión: se agregan
// aquí cuando estén definidos. Lo leen el menú (teléfono y WhatsApp) y los datos estructurados para Google.
// Desde el 21 nov 2026 también guarda los textos legales (iguales en todo el sitio) y los textos de cierre de la
// página de modelo (iguales en los 24 modelos). Cada campo vacío usa el texto de siempre (lib/textos.ts).
// Sin guion largo (—) en ningún texto, ver SISTEMA-DE-DISENO.md sección 6.

export const configuracionType = defineType({
  name: 'configuracion',
  title: 'Configuración del sitio',
  type: 'document',
  groups: [
    { name: 'contacto', title: 'Contacto', default: true },
    { name: 'legales', title: 'Textos legales' },
    { name: 'cierresModelo', title: 'Página de modelo' },
    { name: 'barraAviso', title: 'Barra de aviso' },
  ],
  fields: [
    defineField({
      name: 'telefono',
      group: 'contacto',
      title: 'Teléfono principal (10 dígitos, sin espacios ni guiones)',
      description: 'Ejemplo: 5558706655. El sitio lo muestra como "55 5870 6655" y arma solo el enlace de llamada.',
      type: 'string',
      validation: (r) =>
        r.required().regex(/^\d{10}$/, { name: '10 dígitos' }).error('Escribe exactamente 10 dígitos, sin espacios ni guiones.'),
    }),
    defineField({
      name: 'whatsappVentas',
      group: 'contacto',
      title: 'WhatsApp de Ventas (10 dígitos, sin espacios ni guiones)',
      description: 'Ejemplo: 5536728897. El sitio arma solo el enlace de WhatsApp (con la lada 52).',
      type: 'string',
      validation: (r) =>
        r.required().regex(/^\d{10}$/, { name: '10 dígitos' }).error('Escribe exactamente 10 dígitos, sin espacios ni guiones.'),
    }),
    defineField({
      name: 'whatsappServicio',
      group: 'contacto',
      title: 'WhatsApp de Servicio (10 dígitos, sin espacios ni guiones)',
      description: 'Ejemplo: 5545844859. El sitio arma solo el enlace de WhatsApp (con la lada 52).',
      type: 'string',
      validation: (r) =>
        r.required().regex(/^\d{10}$/, { name: '10 dígitos' }).error('Escribe exactamente 10 dígitos, sin espacios ni guiones.'),
    }),
    defineField({
      name: 'direccion',
      group: 'contacto',
      title: 'Dirección física',
      description: 'Un salto de línea parte la dirección en dos renglones.',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'facebookUrl',
      group: 'contacto',
      title: 'Facebook',
      description: 'Dirección completa del perfil, empezando con https://. Ejemplo: https://www.facebook.com/ToyotaCuautitlan. Aparece en el pie de página y en los datos para Google.',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'instagramUrl',
      group: 'contacto',
      title: 'Instagram',
      description: 'Dirección completa del perfil, empezando con https://. Ejemplo: https://www.instagram.com/ToyotaCuautitlan. Aparece en el pie de página y en los datos para Google.',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'tiktokUrl',
      group: 'contacto',
      title: 'TikTok',
      description: 'Dirección completa del perfil, empezando con https://. Ejemplo: https://www.tiktok.com/@toyotacuautitlan. Aparece en el pie de página y en los datos para Google.',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['https'] }),
    }),

    // ---- Textos legales ----
    defineField({
      name: 'legalPreciosModelo',
      title: 'Aviso de precios y especificaciones',
      description: 'Va debajo de las versiones y precios de cada modelo (los 24). Si se deja vacío se usa el texto de siempre.',
      type: 'text',
      rows: 3,
      group: 'legales',
    }),
    defineField({
      name: 'legalRendimiento',
      title: 'Aviso de rendimiento de combustible',
      description: 'Va debajo de la tabla de rendimiento de cada modelo. Los asteriscos del inicio se escriben tal cual.',
      type: 'text',
      rows: 4,
      group: 'legales',
    }),
    defineField({
      name: 'legalPromociones',
      title: 'Leyenda de restricciones de las promociones',
      description: 'Va debajo de la imagen de la promoción en /promociones, después de la fecha de vigencia.',
      type: 'text',
      rows: 3,
      group: 'legales',
    }),
    defineField({
      name: 'privacidadAntes',
      title: 'Aviso de privacidad de los formularios: texto antes del enlace',
      description: 'Ejemplo: Al dar clic en “Enviar” aceptas nuestro',
      type: 'string',
      group: 'legales',
    }),
    defineField({
      name: 'privacidadEnlace',
      title: 'Aviso de privacidad: texto del enlace',
      description: 'La parte subrayada. Ejemplo: aviso de privacidad',
      type: 'string',
      group: 'legales',
    }),
    defineField({
      name: 'privacidadUrl',
      title: 'Aviso de privacidad: dirección del enlace',
      description: 'Déjala vacía para usar la página del sitio (/aviso-de-privacidad). Solo llénala si el aviso vive en otra dirección.',
      type: 'string',
      group: 'legales',
    }),

    // ---- Barra de aviso (bajo el menú, en todo el sitio) ----
    defineField({
      name: 'barraAvisoActiva',
      title: 'Mostrar la barra de aviso',
      description:
        'Franja negra y delgada bajo el menú, en todas las páginas (no es fija: se va al bajar). Toda la barra es un enlace. Apágala cuando termine la campaña. No aparece en la propia página Aviso a clientes.',
      type: 'boolean',
      initialValue: true,
      group: 'barraAviso',
    }),
    defineField({
      name: 'barraAvisoDestacado',
      title: 'Primeras palabras, en negrita',
      description: 'Sin punto final: el sitio pone un punto medio (·) entre las dos partes. Ejemplo: Aviso importante',
      type: 'string',
      group: 'barraAviso',
    }),
    defineField({
      name: 'barraAvisoTexto',
      title: 'Texto de la barra',
      description: 'Mantenlo corto, para que quepa en un renglón en el celular. Ejemplo: Nuestros canales oficiales',
      type: 'string',
      group: 'barraAviso',
    }),
    defineField({
      name: 'barraAvisoUrl',
      title: 'Destino del enlace',
      description: 'Ejemplo: /aviso-clientes. Si lo dejas vacío se usa esa misma página.',
      type: 'string',
      group: 'barraAviso',
    }),

    // ---- Página de modelo (los 24) ----
    defineField({
      name: 'modeloCtaIntermedioTitulo',
      title: 'Franja roja de la mitad: título',
      description: 'Ejemplo: ¿Listo para dar el siguiente paso?',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloCtaIntermedioApoyo',
      title: 'Franja roja de la mitad: texto de apoyo',
      description: 'Ejemplo: Un asesor de Toyota Cuautitlán te contacta hoy.',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloCtaFinalTitulo',
      title: 'Cierre negro del final: título',
      description: 'Escribe {modelo} donde quieras que aparezca el nombre del modelo. Ejemplo: ¿Listo para estrenar tu {modelo}?',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloCtaFinalApoyo',
      title: 'Cierre negro del final: texto de apoyo',
      description: 'Ejemplo: Un asesor te contactará a la brevedad.',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloBotonCotizar',
      title: 'Texto del botón de cotizar',
      description: 'Es el mismo botón en la franja roja y en el cierre negro. Ejemplo: Solicitar Cotización',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloVersionesTitulo',
      title: 'Título de la sección de versiones',
      description: 'Ejemplo: Elige tu versión',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloVersionesFicha',
      title: 'Frase sobre la ficha técnica',
      description: 'Va arriba de los botones de ficha técnica. Ejemplo: Para más detalles de cada versión consulta la ficha técnica.',
      type: 'string',
      group: 'cierresModelo',
    }),
    defineField({
      name: 'modeloSimilaresTitulo',
      title: 'Título de "Modelos similares"',
      description: 'Ejemplo: Descubre otras opciones',
      type: 'string',
      group: 'cierresModelo',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Configuración del sitio' }
    },
  },
})
