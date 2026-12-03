import SolicitudBloque, { type ModeloCotizacion } from '@/components/forms/SolicitudBloque'
import { getConfiguracion, getModelosCotizacion, getPaginaFormulario } from '@/lib/sanity/queries'
import { textosLegales, textosPrueba } from '@/lib/textos'

// Página compartida por /cotizacion y /prueba-de-manejo (2 dic 2026): encabezado centrado y sin
// portada para que el formulario se vea de inmediato. El formulario es el único contacto de la página (sin teléfono ni
// WhatsApp, a propósito).

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'
export type Parametros = { [clave: string]: string | string[] | undefined }
const uno = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function PaginaSolicitud({
  tipo,
  textos,
  params,
}: {
  tipo: 'cotizacion' | 'prueba'
  textos: { titulo: string; introDestacado: string; intro: string }
  params: Parametros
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
    <div className="bg-background text-foreground antialiased">
      <section id="encabezado" className="bg-white pt-12 pb-8 max-desktop:pt-8 max-desktop:pb-6">
        <div className={`${contenedor} text-center`}>
          <h1 className="text-[clamp(32px,4.5vw,56px)] font-black tracking-[-.02em] leading-none text-black uppercase">
            {textos.titulo}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">
            <strong className="font-semibold">{textos.introDestacado} </strong>
            {textos.intro}
          </p>
        </div>
      </section>

      <section id="formulario" className="bg-toyota-gray border-t border-[#E8E8E8] py-12 max-desktop:py-8">
        <div className={contenedor}>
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
        </div>
      </section>
    </div>
  )
}
