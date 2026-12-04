import type { Metadata } from 'next'
import CitaForm from '@/components/forms/CitaForm'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getConfiguracion, getPaginaCitaServicio } from '@/lib/sanity/queries'
import { serviciosTaller, textosCita, textosLegales } from '@/lib/textos'

// Página provisional (formulario de muestra, sin enviar datos). Los textos y la lista de servicios del taller se
// editan en Sanity ("Página: Cita de servicio"); lo escrito en lib/textos.ts es el respaldo. Las etiquetas del
// formulario se revisan aparte.
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaCitaServicio()
  return metadataPagina({
    titulo: 'Cita de Servicio',
    ruta: '/cita-de-servicio',
    descripcion:
      p?.seoDescripcion || 'Agenda tu cita de servicio en Toyota Cuautitlán. Mantenimiento, garantía, revisión y más.',
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

export default async function CitaPage() {
  const [pagina, configuracion] = await Promise.all([getPaginaCitaServicio(), getConfiguracion()])
  const legales = textosLegales(configuracion)
  const t = textosCita(pagina)
  const servicios = serviciosTaller(pagina)

  return (
    <div className="bg-[#F5F5F5] min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-foreground">{t.titulo}</h1>
          <p className="mt-2 text-gray-500">{t.apoyo}</p>
        </div>

        <div className="bg-white border border-[#E8E8E8] p-6 sm:p-8">
          <CitaForm privacidad={{ antes: legales.privacidadAntes, enlace: legales.privacidadEnlace, url: legales.privacidadUrl }} />
        </div>

        <div className="mt-6 bg-white border border-[#E8E8E8] p-4">
          <h2 className="text-sm font-semibold text-foreground mb-3">{t.serviciosTitulo}</h2>
          <ul className="grid grid-cols-2 gap-2">
            {servicios.map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-toyota-red flex-shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
