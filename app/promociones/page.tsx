import type { Metadata } from 'next'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getConfiguracion, getModelos, getPaginaPromociones, getPromociones } from '@/lib/sanity/queries'
import { textosLegales, textosPromociones } from '@/lib/textos'
import PromocionesBloque, { type PromocionVista } from '@/components/promociones/PromocionesBloque'
import Button from '@/components/ui/Button'
import type { Promocion } from '@/types'

// PROPUESTA (16 nov 2026), sin subir a git. Estructura de la página de Xalapa: la imagen de la promoción y un
// formulario, sin hero grande (la imagen es la protagonista y el formulario queda a la vista al abrir la
// página). Recibe tráfico de anuncios de Meta y la promoción cambia cada mes, así que se muestra UNA: la activa
// más reciente cuya vigencia no ha terminado. Sin promoción vigente, un mensaje breve (no se anuncia una oferta
// vencida). No hay otro medio de contacto en la página, a propósito: se busca que llenen el formulario.

// La descripción se edita en Sanity ("Página: Promociones"); el texto de abajo es el respaldo.
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaPromociones()
  return metadataPagina({
    titulo: 'Promociones',
    ruta: '/promociones',
    descripcion: p?.seoDescripcion ||
      'Aprovecha la promoción vigente en Toyota Cuautitlán. Déjanos tus datos y un asesor te contacta con los detalles y tu cotización.',
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'

// Muestra para ver el diseño mientras Sanity no tenga promociones. Quitar (USAR_MUESTRA = false) al cargar la primera.
const USAR_MUESTRA = true
const MUESTRA: PromocionVista = {
  id: 'muestra',
  titulo: 'Promoción de muestra',
  slug: 'muestra',
  imagenUrl: '/images/promociones/muestra-promocion.webp',
  vigenciaHasta: '2026-11-30',
}

// Fecha de hoy en México (AAAA-MM-DD), para no mostrar promociones vencidas.
const hoyMx = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date())

export default async function PromocionesPage() {
  const [promos, modelosSanity, paginaSanity, configuracion]: [
    Promocion[],
    { nombre: string }[],
    Awaited<ReturnType<typeof getPaginaPromociones>>,
    Awaited<ReturnType<typeof getConfiguracion>>,
  ] = await Promise.all([getPromociones(), getModelos(), getPaginaPromociones(), getConfiguracion()])

  // Textos de la página (documento "Página: Promociones") y textos legales ("Configuración del sitio"), con el
  // texto de siempre como respaldo (lib/textos.ts).
  const tp = textosPromociones(paginaSanity)
  const tl = textosLegales(configuracion)

  const hoy = hoyMx()
  // getPromociones() viene ordenada de la más reciente a la más antigua.
  const vigente = promos.find((p) => p.imagen?.asset?.url && p.vigenciaHasta && p.vigenciaHasta >= hoy)
  const promo: PromocionVista | undefined = vigente
    ? {
        id: vigente._id,
        titulo: vigente.titulo,
        slug: vigente.slug.current,
        imagenUrl: vigente.imagen!.asset.url,
        lqip: vigente.imagen!.asset.metadata?.lqip,
        vigenciaHasta: vigente.vigenciaHasta!,
        modelo: vigente.modelo?.nombre,
      }
    : USAR_MUESTRA && promos.length === 0
      ? MUESTRA
      : undefined

  // Lista alfabética de modelos (decisión de Raúl para todos los formularios).
  const modelos = modelosSanity.map((m) => m.nombre).sort((a, b) => a.localeCompare(b, 'es'))

  return (
    <div className="bg-background text-foreground antialiased">
      <section id="encabezado" className="bg-white pt-12 pb-8 max-desktop:pt-8 max-desktop:pb-6">
        <div className={contenedor}>
          <h1 className="text-[clamp(32px,4.5vw,56px)] font-black tracking-[-.02em] leading-none text-black uppercase">
            {tp.titulo}
          </h1>
          {promo && (
            <p className="mt-3 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">
              {tp.apoyo}
            </p>
          )}
        </div>
      </section>

      <section id="promocion" className="bg-[#F5F5F5] border-t border-[#E8E8E8] py-12 max-desktop:py-8">
        <div className={contenedor}>
          {promo ? (
            <PromocionesBloque
              promo={promo}
              modelos={modelos}
              textos={{
                botonInteres: tp.botonInteres,
                formTitulo: tp.formTitulo,
                formApoyo: tp.formApoyo,
                leyenda: tl.legalPromociones,
                privacidad: { antes: tl.privacidadAntes, enlace: tl.privacidadEnlace, url: tl.privacidadUrl },
              }}
            />
          ) : (
            <div className="bg-white border border-[#E8E8E8] px-8 py-14 max-desktop:px-6 max-desktop:py-10 text-center flex flex-col items-center gap-6">
              <p className="text-[clamp(18px,1.6vw,22px)] font-semibold text-black leading-[1.4]">
                {tp.sinPromoTexto}
              </p>
              <Button href="/modelos" variant="secondary" className="px-6 py-3 text-base">
                {tp.sinPromoBoton}
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
