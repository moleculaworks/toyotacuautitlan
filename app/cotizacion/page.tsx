import type { Metadata } from 'next'
import { fotoDeEncabezado } from '@/components/forms/MarcoSolicitud'
import PaginaSolicitud, { type Parametros } from '@/components/forms/PaginaSolicitud'
import { getPaginaFormulario } from '@/lib/sanity/queries'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { textosCotizacion } from '@/lib/textos'

// Direcciones: /cotizacion?modelo=<slug>&version=<slug>&origen=<etiqueta> (la usan "Cotízalo" y los botones del modelo).
// Textos editables en Sanity ("Página: Cotización"). El formulario aún no envía datos (destino por definir).
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaFormulario('paginaCotizacion')
  return metadataPagina({
    titulo: 'Cotización',
    ruta: '/cotizacion',
    descripcion: p?.seoDescripcion || 'Cotiza tu Toyota en Toyota Cuautitlán. Elige modelo y versión y un asesor te contactará.',
    imagenUrl: imagenParaCompartir(p),
    recorteAbajo: !p?.seoImagen?.asset?.url, // la propia se recorta al centro, la foto de móvil desde abajo
    noIndex: p?.noIndex,
  })
}

export default async function CotizacionPage({ searchParams }: { searchParams: Promise<Parametros> }) {
  const [params, pagina] = await Promise.all([searchParams, getPaginaFormulario('paginaCotizacion')])
  return <PaginaSolicitud tipo="cotizacion" textos={textosCotizacion(pagina)} params={params} foto={fotoDeEncabezado(pagina)} />
}
