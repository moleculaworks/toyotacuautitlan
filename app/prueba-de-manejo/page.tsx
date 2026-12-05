import type { Metadata } from 'next'
import { fotoDeEncabezado } from '@/components/forms/MarcoSolicitud'
import PaginaSolicitud, { type Parametros } from '@/components/forms/PaginaSolicitud'
import { getPaginaFormulario } from '@/lib/sanity/queries'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { textosPrueba } from '@/lib/textos'

// Segunda puerta del formulario de Cotización. Dirección: /prueba-de-manejo?modelo=<slug>&origen=<etiqueta> (la usa
// "Manéjalo"). Textos editables en Sanity ("Página: Prueba de manejo"). El formulario aún no envía datos.
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaFormulario('paginaPruebaManejo')
  return metadataPagina({
    titulo: 'Prueba de manejo',
    ruta: '/prueba-de-manejo',
    descripcion: p?.seoDescripcion || 'Agenda tu prueba de manejo en Toyota Cuautitlán. Elige el modelo y un asesor te contactará.',
    imagenUrl: imagenParaCompartir(p),
    recorteAbajo: !p?.seoImagen?.asset?.url, // la propia se recorta al centro, la foto de móvil desde abajo
    noIndex: p?.noIndex,
  })
}

export default async function PruebaDeManejoPage({ searchParams }: { searchParams: Promise<Parametros> }) {
  const [params, pagina] = await Promise.all([searchParams, getPaginaFormulario('paginaPruebaManejo')])
  return <PaginaSolicitud tipo="prueba" textos={textosPrueba(pagina)} params={params} foto={fotoDeEncabezado(pagina)} />
}
