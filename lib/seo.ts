import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'

// Metadata común de las páginas de sección (21 nov 2026): título, descripción, imagen para compartir y noindex,
// todos editables en Sanity. Los datos vienen del documento de cada página (campos `seoDescripcion`, `seoImagen`
// y `noIndex`, ver sanity/schemaTypes/camposSeo.ts). El título de la pestaña lo completa la plantilla de
// app/layout.tsx ("%s | Toyota Cuautitlán"), pero el de Open Graph hay que escribirlo completo.

type EntradaSeo = {
  titulo: string
  descripcion: string
  ruta: string
  imagenUrl?: string | null
  noIndex?: boolean | null
}

// Sanity recorta y convierte la imagen al pedirla: así cualquier proporción sale a 1200 × 630 y en JPG, que es
// lo que mejor leen WhatsApp y Facebook.
const paraCompartir = (url: string) => `${url}?w=1200&h=630&fit=crop&fm=jpg&q=80`

export function metadataPagina({ titulo, descripcion, ruta, imagenUrl, noIndex }: EntradaSeo): Metadata {
  return {
    title: titulo,
    description: descripcion,
    // Una página con noindex tampoco sigue sus enlaces: se saca por completo del buscador.
    ...(noIndex && { robots: { index: false, follow: false } }),
    // Si la página no tiene imagen propia no se declara openGraph: hereda el general de app/layout.tsx.
    // Si la tiene, hay que repetir los datos comunes, porque un openGraph propio reemplaza al del layout.
    ...(imagenUrl && {
      openGraph: {
        siteName: 'Toyota Cuautitlán',
        locale: 'es_MX',
        type: 'website',
        title: `${titulo} | Toyota Cuautitlán`,
        description: descripcion,
        url: `${SITE_URL}${ruta}`,
        images: [{ url: paraCompartir(imagenUrl), width: 1200, height: 630, alt: titulo }],
      },
    }),
  }
}
