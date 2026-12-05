import type { ReactNode } from 'react'
import { getImageProps } from 'next/image'

// Armazón de las páginas con formulario (Cotización, Prueba de manejo y Cita de servicio): encabezado centrado y sin
// portada, para que el formulario se vea de inmediato, sobre una franja gris.
// Con `foto` (5 dic 2026, se sube en el Studio) el título va sobre la foto oscurecida y la tarjeta se monta sobre ella. Los
// rellenos suman lo mismo que sin foto, para que el formulario empiece a la misma altura.
// Si además hay `bajoIntro` (Cita de servicio), la foto va solo detrás del título: los botones, el horario y la lista
// siguen sobre blanco y la tarjeta no se monta.

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'

export type FotoEncabezado = { desktop: string; mobile: string }

type ConFoto = { heroDesktop?: { asset?: { url?: string } }; heroMobile?: { asset?: { url?: string } } } | null

// Se necesitan las dos fotos: cada una tiene un encuadre distinto y no sirve en lugar de la otra.
export function fotoDeEncabezado(pagina: ConFoto): FotoEncabezado | undefined {
  const desktop = pagina?.heroDesktop?.asset?.url
  const mobile = pagina?.heroMobile?.asset?.url
  return desktop && mobile ? { desktop, mobile } : undefined
}

function Foto({ foto }: { foto: FotoEncabezado }) {
  const comun = { alt: '', sizes: '100vw' }
  const movil = getImageProps({ ...comun, width: 1200, height: 900, src: foto.mobile }).props.srcSet
  const { props } = getImageProps({ ...comun, width: 1920, height: 420, src: foto.desktop, loading: 'eager', fetchPriority: 'high' })

  return (
    <div aria-hidden="true" className="absolute inset-0">
      <picture>
        <source media="(max-width: 880px)" srcSet={movil} sizes={comun.sizes} />
        {/* El auto entra por la derecha (escritorio) y por abajo (móvil): al recortar se conservan esos lados. */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...props} className="h-full w-full object-cover object-right max-[880px]:object-bottom" />
      </picture>
      {/* Capa negra para que el texto no se pierda; más fuerte en móvil, donde queda encima del auto. */}
      <div className="absolute inset-0 bg-black/40 max-[880px]:bg-black/55" />
    </div>
  )
}

export default function MarcoSolicitud({
  textos,
  bajoIntro,
  foto,
  children,
}: {
  textos: { titulo: string; introDestacado: string; intro: string }
  bajoIntro?: ReactNode // en el encabezado, bajo el texto (Cita de servicio: botones de teléfono y WhatsApp)
  foto?: FotoEncabezado
  children: ReactNode
}) {
  const montada = foto && !bajoIntro // la tarjeta del formulario se monta sobre la foto

  return (
    <div className="bg-background text-foreground antialiased">
      <section
        id="encabezado"
        className={`pt-12 max-desktop:pt-8 ${
          !foto
            ? 'bg-white pb-8 max-desktop:pb-6'
            : `relative bg-toyota-dark ${montada ? 'pb-36 max-desktop:pb-24' : 'pb-20 max-desktop:pb-14'}`
        }`}
      >
        {foto && <Foto foto={foto} />}
        <div className={`${contenedor} relative text-center`}>
          <h1
            className={`text-[clamp(32px,4.5vw,56px)] font-black tracking-[-.02em] leading-none uppercase ${foto ? 'text-white' : 'text-black'}`}
          >
            {textos.titulo}
          </h1>
          <p
            className={`mx-auto mt-4 max-w-3xl text-[clamp(16px,1.2vw,18px)] leading-[1.7] ${foto ? 'text-white' : 'text-[#1a1a1a]'}`}
          >
            <strong className="font-semibold">{textos.introDestacado} </strong>
            {textos.intro}
          </p>
          {!foto && bajoIntro}
        </div>
      </section>

      {foto && bajoIntro && (
        <div className="bg-white pb-8 max-desktop:pb-6">
          <div className={`${contenedor} text-center`}>{bajoIntro}</div>
        </div>
      )}

      <section
        id="formulario"
        className={`bg-toyota-gray ${montada ? 'pb-12 max-desktop:pb-8' : 'border-t border-[#E8E8E8] py-12 max-desktop:py-8'}`}
      >
        <div className={`${contenedor} ${montada ? 'relative -mt-16 max-desktop:-mt-10' : ''}`}>{children}</div>
      </section>
    </div>
  )
}
