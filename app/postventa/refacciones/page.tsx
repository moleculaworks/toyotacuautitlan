import type { Metadata } from 'next'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { getConfiguracion, getPaginaContacto, getPaginaRefacciones } from '@/lib/sanity/queries'
import { datosContacto, departamentoPorClave } from '@/lib/contacto'
import { conRespaldo, TEXTOS_REFACCIONES } from '@/lib/textos'
import SectionHero from '@/components/ui/SectionHero'
import TarjetaDepartamento from '@/components/contacto/TarjetaDepartamento'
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

type Ventaja = { _key: string; titulo: string; texto: string; icono?: string }

export default async function RefaccionesPage() {
  const [p, contactoPagina, configuracion] = await Promise.all([getPaginaRefacciones(), getPaginaContacto(), getConfiguracion()])
  if (!p) notFound()

  // La tarjeta de contacto sale de "Refacciones" en el directorio de "Página: Contacto" (2 dic 2026), no se repite aquí.
  const area = departamentoPorClave(contactoPagina?.departamentos, 'refacciones')
  const contacto = datosContacto(configuracion)
  const textos = conRespaldo(TEXTOS_REFACCIONES, p)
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

      {/* Mismo armado que el cierre de Seguros: texto a la izquierda y la tarjeta del área (horario, teléfono y WhatsApp,
          del directorio de "Página: Contacto") a la derecha. La entrega a domicilio va junto a la tarjeta, donde se decide cotizar. */}
      <section id="contacto" className="bg-white border-t border-[#E8E8E8] py-20 max-desktop:py-[52px]">
        <div className={`${contenedor} flex items-center justify-between gap-12 max-desktop:flex-col max-desktop:items-start max-desktop:gap-8`}>
          <div className="max-w-3xl">
            <h2 className={h2}>{p.contactoTitulo}</h2>
            <p className="mt-6 text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">{textos.contactoTexto}</p>
            <div className="mt-8 border-t border-[#E8E8E8] pt-5 flex items-center gap-4">
              <div className="shrink-0">
                <HighlightIcon nombre="entrega" size={TAMANO_ICONO_BENEFICIOS} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground tracking-tight leading-snug">{textos.entregaTitulo}</h3>
                <p className="mt-1.5 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">{textos.entregaTexto}</p>
              </div>
            </div>
          </div>
          <TarjetaDepartamento dep={area} nombreRespaldo="Refacciones" contacto={contacto} className="w-full max-w-[460px] max-desktop:max-w-none shrink-0" />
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
