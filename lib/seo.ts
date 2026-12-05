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
  // Fotos con lo importante abajo (encabezados de los formularios): se recorta desde abajo y no desde el centro.
  recorteAbajo?: boolean
}

// Sanity recorta y convierte la imagen al pedirla: así cualquier proporción sale a 1200 × 630 y en JPG, que es
// lo que mejor leen WhatsApp y Facebook.
const paraCompartir = (url: string, abajo?: boolean) => `${url}?w=1200&h=630&fit=crop${abajo ? '&crop=bottom' : ''}&fm=jpg&q=80`

// Imagen para compartir de una página (21 nov 2026), en este orden: (1) la propia, si alguien subió una en el campo
// "Imagen para compartir"; (2) el hero de MÓVIL de la página (4:3), que paraCompartir() recorta a 1200 × 630; (3) el
// hero de escritorio; (4) ninguna: la página hereda la imagen general del sitio (la de la fachada). Así, al cambiar el
// hero en el Studio, la imagen para compartir cambia sola (y como la dirección de la imagen es otra, WhatsApp y
// Facebook la descargan de nuevo). Los heros no llevan texto, por eso se pueden recortar sin riesgo.
type PaginaConImagenes = {
  seoImagen?: { asset?: { url?: string } } | null
  heroMobile?: { asset?: { url?: string } } | null
  heroDesktop?: { asset?: { url?: string } } | null
} | null | undefined

export const imagenParaCompartir = (p: PaginaConImagenes) =>
  p?.seoImagen?.asset?.url || p?.heroMobile?.asset?.url || p?.heroDesktop?.asset?.url || undefined

export function metadataPagina({ titulo, descripcion, ruta, imagenUrl, noIndex, recorteAbajo }: EntradaSeo): Metadata {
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
        images: [{ url: paraCompartir(imagenUrl, recorteAbajo), width: 1200, height: 630, alt: titulo }],
      },
    }),
  }
}
