import type { Metadata } from 'next'
import CitaForm from '@/components/forms/CitaForm'
import MarcoSolicitud, { fotoDeEncabezado } from '@/components/forms/MarcoSolicitud'
import type { Parametros } from '@/components/forms/PaginaSolicitud'
import BotonContacto from '@/components/ui/BotonContacto'
import { contactoDeDepartamento, datosContacto, departamentoPorClave, soloHorarioDeCitas } from '@/lib/contacto'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getConfiguracion, getModelosCotizacion, getPaginaCitaServicio, getPaginaContacto } from '@/lib/sanity/queries'
import { serviciosTaller, textosCita, textosLegales } from '@/lib/textos'
import { aniosDeCita } from '@/lib/validations/cita'

// Dirección: /postventa/cita-de-servicio?origen=<etiqueta> (la usan los botones de Precios de servicio). Los textos y la
// lista de servicios del taller se editan en Sanity ("Página: Cita de servicio"). El formulario aún no envía datos.
// A diferencia de Cotización, aquí sí hay teléfono y WhatsApp (Raúl, 4 dic 2026). Van en el encabezado, junto al texto que
// anuncia las tres formas de agendar, para que se vean antes del formulario (en celular, debajo quedaban muy abajo).
// Números y horario de citas salen de la tarjeta de Servicio del directorio de "Página: Contacto".
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaCitaServicio()
  return metadataPagina({
    titulo: 'Cita de servicio',
    ruta: '/postventa/cita-de-servicio',
    descripcion:
      p?.seoDescripcion || 'Agenda tu cita de servicio en Toyota Cuautitlán. Mantenimiento, garantía, revisión y más.',
    imagenUrl: imagenParaCompartir(p),
    recorteAbajo: !p?.seoImagen?.asset?.url, // la propia se recorta al centro, la foto de móvil desde abajo
    noIndex: p?.noIndex,
  })
}

export default async function CitaPage({ searchParams }: { searchParams: Promise<Parametros> }) {
  const [params, pagina, configuracion, modelosSanity, contactoPagina] = await Promise.all([
    searchParams,
    getPaginaCitaServicio(),
    getConfiguracion(),
    getModelosCotizacion(),
    getPaginaContacto(),
  ])
  const servicio = soloHorarioDeCitas(departamentoPorClave(contactoPagina?.departamentos, 'servicio'))
  const contacto = contactoDeDepartamento(servicio, datosContacto(configuracion))
  const horario = servicio?.horarios?.[0]?.lineas ?? []
  const modelos = (modelosSanity as { nombre: string; slug: string }[])
    .map(({ nombre, slug }) => ({ nombre, slug }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  const legales = textosLegales(configuracion)
  const textos = textosCita(pagina)
  const origen = Array.isArray(params.origen) ? params.origen[0] : params.origen

  const lista = serviciosTaller(pagina).map((s) => (
    <li key={s} className="flex items-center gap-3 text-base text-[#1a1a1a]">
      <span className="w-1.5 h-1.5 rounded-full bg-toyota-red shrink-0" />
      {s}
    </li>
  ))

  // Escritorio: dos columnas, lo que ofrece el taller (abierto) a la izquierda y el contacto directo a la derecha.
  // Celular: primero el contacto y la lista queda en una barra que se abre, para no empujar el formulario.
  const contactoDirecto = (
    <div className="mx-auto mt-6 flex max-w-[880px] flex-col gap-5 desktop:grid desktop:grid-cols-[1fr_280px] desktop:gap-8">
      <div className="flex flex-col justify-center desktop:order-2">
        <div className="mx-auto grid w-full max-w-[600px] grid-cols-2 max-[560px]:grid-cols-1 desktop:grid-cols-1 items-start gap-3">
          <div className="flex flex-col gap-3">
            <BotonContacto tipo="telefono" numero={contacto.telefono} extensiones={contacto.extensiones} accion="Llamar" contexto="Servicio" />
          </div>
          {contacto.whatsapp && (
            <div>
              <BotonContacto tipo="whatsapp" numero={contacto.whatsapp} accion="Escribir por WhatsApp" contexto="Servicio" />
            </div>
          )}
        </div>
        {horario.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-[2.5px] text-[#555]">Horario</p>
            <ul className="mt-1 flex flex-wrap justify-center gap-x-6 text-base text-[#1a1a1a] leading-[1.7]">
              {horario.map((l) => (
                <li key={l._key}>
                  {l.dias} <span className="font-semibold">{l.horas}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="max-desktop:hidden desktop:order-1 flex flex-col justify-center border-r border-[#E8E8E8] pr-8 text-left">
        <h2 className="text-lg font-semibold text-foreground tracking-tight">{textos.serviciosTitulo}</h2>
        <div className="w-7 h-[2px] bg-toyota-red mt-3 mb-4" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3">{lista}</ul>
      </div>

      {/* Fondo gris, marco fino y flecha roja para que se note que se toca. `details` nativo: funciona sin JavaScript. */}
      <details className="group desktop:hidden mx-auto w-full max-w-[600px] border border-[#CFCFCF] bg-toyota-gray text-left transition-colors has-[summary:hover]:border-foreground">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          {textos.serviciosTitulo}
          <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="flex-shrink-0 text-toyota-red transition-transform group-open:rotate-180">
            <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <ul className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-6 gap-y-3 border-t border-[#CFCFCF] px-4 py-4">{lista}</ul>
      </details>
    </div>
  )

  return (
    <MarcoSolicitud textos={textos} bajoIntro={contactoDirecto} foto={fotoDeEncabezado(pagina)}>
      <CitaForm
        aviso={textos.formularioTexto}
        modelos={modelos}
        anios={aniosDeCita(new Date().getFullYear())}
        origen={(origen ?? 'directo').slice(0, 80)}
        privacidad={{ antes: legales.privacidadAntes, enlace: legales.privacidadEnlace, url: legales.privacidadUrl }}
      />

    </MarcoSolicitud>
  )
}
