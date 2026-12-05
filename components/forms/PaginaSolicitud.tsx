import MarcoSolicitud, { type FotoEncabezado } from '@/components/forms/MarcoSolicitud'
import SolicitudBloque, { type ModeloCotizacion } from '@/components/forms/SolicitudBloque'
import { getConfiguracion, getModelosCotizacion, getPaginaFormulario } from '@/lib/sanity/queries'
import { textosLegales, textosPrueba } from '@/lib/textos'

// Página compartida por /cotizacion y /prueba-de-manejo (2 dic 2026). El formulario es el único contacto de la página
// (sin teléfono ni WhatsApp, a propósito).

export type Parametros = { [clave: string]: string | string[] | undefined }
const uno = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function PaginaSolicitud({
  tipo,
  textos,
  params,
  foto,
}: {
  tipo: 'cotizacion' | 'prueba'
  textos: { titulo: string; introDestacado: string; intro: string }
  params: Parametros
  foto?: FotoEncabezado
}) {
  // El aviso del auto de prueba vive en "Página: Prueba de manejo" y lo usan las dos puertas.
  const [modelosSanity, configuracion, paginaPrueba] = await Promise.all([
    getModelosCotizacion(),
    getConfiguracion(),
    getPaginaFormulario('paginaPruebaManejo'),
  ])
  const modelos = (modelosSanity as ModeloCotizacion[]).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  const legales = textosLegales(configuracion)

  return (
    <MarcoSolicitud textos={textos} foto={foto}>
      {/* `key`: si se llega desde otro botón estando ya en la página, el formulario toma la nueva selección. */}
      <SolicitudBloque
        key={`${tipo}-${uno(params.modelo)}-${uno(params.version)}`}
        tipo={tipo}
        modelos={modelos}
        modeloInicial={uno(params.modelo)}
        versionInicial={uno(params.version)}
        origen={(uno(params.origen) ?? 'directo').slice(0, 80)}
        legalPrecios={legales.legalPreciosModelo}
        avisoAuto={textosPrueba(paginaPrueba).avisoAuto}
        privacidad={{ antes: legales.privacidadAntes, enlace: legales.privacidadEnlace, url: legales.privacidadUrl }}
      />
    </MarcoSolicitud>
  )
}
