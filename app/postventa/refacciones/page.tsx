import type { Metadata } from 'next'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { getConfiguracion, getPaginaContacto, getPaginaRefacciones } from '@/lib/sanity/queries'
import { contactoDeDepartamento, datosContacto, departamentoPorClave } from '@/lib/contacto'
import SectionHero from '@/components/ui/SectionHero'
import BotonContacto from '@/components/ui/BotonContacto'
import IconoGenerico from '@/components/ui/IconoGenerico'
import HighlightIcon, { TAMANO_ICONO_BENEFICIOS } from '@/components/ui/HighlightIcon'

// Los textos, el contacto y las ventajas se editan en Sanity ("Página: Refacciones", documento único).
// Se actualiza sola al publicar en Sanity, sin deploy (aviso en app/api/revalidate; respaldo en app/layout.tsx).
// Las imágenes de public/images/postventa/ son el respaldo si no hay una subida en Sanity.

export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaRefacciones()
  return metadataPagina({
    titulo: 'Refacciones',
    ruta: '/postventa/refacciones',
    descripcion: p?.seoDescripcion ||
      'Consulta y cotiza refacciones originales Toyota en Toyota Cuautitlán.',
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

const HERO_DESKTOP = '/images/postventa/refacciones-hero-desktop.webp'
const HERO_MOBILE = '/images/postventa/refacciones-hero-mobile.webp'

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'
const h2 = 'text-[clamp(28px,4vw,44px)] font-semibold tracking-[-.02em] text-black leading-[1.05]'

type Canal = { _key: string; tipo: 'telefono' | 'whatsapp'; titulo: string; texto: string; boton: string }
type Ventaja = { _key: string; titulo: string; texto: string; icono?: string }

export default async function RefaccionesPage() {
  const [p, contactoPagina, configuracion] = await Promise.all([getPaginaRefacciones(), getPaginaContacto(), getConfiguracion()])
  if (!p) notFound()

  // Teléfono, extensiones y WhatsApp salen de la tarjeta "Refacciones" del directorio de "Página: Contacto" (2 dic 2026),
  // no se repiten aquí. Sin WhatsApp en esa tarjeta, la tarjeta de WhatsApp no se muestra.
  const area = contactoDeDepartamento(departamentoPorClave(contactoPagina?.departamentos, 'refacciones'), datosContacto(configuracion))
  const canales: Canal[] = (p.canales ?? []).filter((c: Canal) => c.tipo === 'telefono' || !!area.whatsapp)
  const ventajas: Ventaja[] = p.ventajas ?? []

  return (
    <div className="bg-background text-foreground antialiased">
      <SectionHero
        titulo={p.heroTitulo}
        subtitulo={p.heroSubtitulo}
        imagenDesktop={p.heroDesktop?.asset?.url || HERO_DESKTOP}
        imagenMobile={p.heroMobile?.asset?.url || HERO_MOBILE}
        alt={p.heroAlt || p.heroTitulo}
      />

      <section id="intro" className="bg-white py-10 max-desktop:pt-0">
        <div className={contenedor}>
          <div className="desktop:hidden w-7 h-[2px] bg-toyota-red mb-5 mx-auto" />
          <p className="text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">
            {p.introDestacado && <strong className="font-semibold">{p.introDestacado} </strong>}
            {p.intro}
          </p>
        </div>
      </section>

      <section id="contacto" className="bg-white border-t border-[#E8E8E8] pt-12 pb-20 max-desktop:pt-10 max-desktop:pb-[52px]">
        <div className={contenedor}>
          <h2 className={h2}>{p.contactoTitulo}</h2>
          <div className="mt-10 max-desktop:mt-8 grid grid-cols-2 max-desktop:grid-cols-1 gap-6">
            {canales.map((c) => (
              <div key={c._key} className="border border-[#E8E8E8] bg-white p-8 max-desktop:p-6 flex flex-col">
                <h3 className="text-lg font-semibold text-foreground tracking-tight">{c.titulo}</h3>
                <p className="mt-3 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">{c.texto}</p>
                {/* El número con su ícono es el botón (BotonContacto, el mismo que usa Contacto). El texto del botón de
                    Sanity se conserva solo para lectores de pantalla. */}
                {/* `gap-3` como en la tarjeta de Contacto: la línea "También Ext." sube 4 px y queda a 8 px del botón. */}
                <div className="mt-auto pt-6 flex flex-col gap-3">
                  <BotonContacto
                    tipo={c.tipo}
                    numero={c.tipo === 'whatsapp' ? area.whatsapp! : area.telefono}
                    extensiones={c.tipo === 'telefono' ? area.extensiones : undefined}
                    accion={c.boton}
                    contexto="Refacciones"
                  />
                  {/* Con varias extensiones, el teléfono lleva debajo la línea "También Ext. ..."; la tarjeta de WhatsApp
                      reserva el mismo espacio (invisible) para que los dos botones queden a la misma altura. */}
                  {c.tipo === 'whatsapp' && area.extensiones.length > 1 && (
                    <p aria-hidden="true" className="invisible text-center text-base -mt-1">
                      .
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ventajas" className="bg-toyota-gray py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          <h2 className={h2}>{p.ventajasTitulo}</h2>
          <div className="mt-12 max-desktop:mt-9 grid grid-cols-4 max-desktop:grid-cols-2 max-sm:grid-cols-1 gap-x-10 gap-y-10">
            {ventajas.map((v) => (
              <div key={v._key} className="flex flex-col gap-3">
                {v.icono ? (
                  <HighlightIcon nombre={v.icono} size={TAMANO_ICONO_BENEFICIOS} />
                ) : (
                  <IconoGenerico size={TAMANO_ICONO_BENEFICIOS} />
                )}
                <h3 className="text-lg font-semibold text-foreground tracking-tight">{v.titulo}</h3>
                <p className="text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">{v.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
