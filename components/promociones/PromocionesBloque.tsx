import type { CSSProperties } from 'react'
import Image from 'next/image'
import PromocionForm from '@/components/forms/PromocionForm'
import Button from '@/components/ui/Button'

// Bloque de la página de Promociones. La página recibe tráfico de anuncios de Meta y la
// promoción cambia cada mes (en Meta y aquí), así que siempre hay una sola. Estructura de siempre: imagen de la
// promoción (completa, sin recorte) a la izquierda y formulario a la derecha; en móvil, imagen arriba, un botón que baja al formulario y
// el formulario. A propósito no hay otro medio de contacto en la página (ni WhatsApp ni teléfono): el objetivo es
// que llenen el formulario para no perder el seguimiento.

export type PromocionVista = {
  id: string
  titulo: string
  slug: string
  imagenUrl: string
  ancho: number
  alto: number
  descripcion?: string
  lqip?: string
  vigenciaHasta: string
  modelo?: string
}

// Textos editables en Sanity (ver lib/textos.ts); la página los pasa ya con su respaldo.
export type TextosPromocion = {
  botonInteres: string
  formTitulo: string
  formApoyo: string
  leyenda: string
  privacidad: { antes: string; enlace: string; url: string }
}

const fechaLarga = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

export default function PromocionesBloque({
  promo,
  modelos,
  textos,
}: {
  promo: PromocionVista
  modelos: string[]
  textos: TextosPromocion
}) {
  // La imagen se ve completa, con su proporción (lo normal es 4:5, la misma pieza de redes). En computadora su
  // ancho se calcula para que no pase de 700 px de alto: 4:5 mide 560 × 700 y una cuadrada 700 × 700.
  const columnaImagen = `min(${Math.round((700 * promo.ancho) / promo.alto)}px, 57%)`

  return (
    <div
      className="grid grid-cols-1 desktop:grid-cols-[minmax(0,var(--columna-imagen))_minmax(0,1fr)] gap-8 items-start"
      style={{ '--columna-imagen': columnaImagen } as CSSProperties}
    >
      <div className="w-full max-desktop:max-w-[560px] max-desktop:mx-auto">
        <div className="border border-[#E8E8E8] bg-white overflow-hidden">
          <Image
            src={promo.imagenUrl}
            alt={promo.descripcion || promo.titulo}
            width={promo.ancho}
            height={promo.alto}
            priority
            quality={85}
            sizes="(max-width: 600px) 100vw, 700px"
            className="block w-full h-auto"
            placeholder={promo.lqip ? 'blur' : 'empty'}
            blurDataURL={promo.lqip}
          />
        </div>

        <Button href="#solicitar" variant="primary" className="desktop:hidden mt-4 w-full text-base py-3.5">
          {textos.botonInteres}
        </Button>

        <p className="mt-4 text-sm text-[#555] leading-[1.6]">
          *Válido al {fechaLarga(promo.vigenciaHasta)}.
          <br />*{textos.leyenda}
        </p>
      </div>

      <div
        id="solicitar"
        className="scroll-mt-24 bg-white border border-[#E8E8E8] p-8 max-desktop:p-6"
      >
        <h2 className="text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-.01em] text-black leading-[1.15]">
          {textos.formTitulo}
        </h2>
        <p className="mt-2 mb-6 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.6]">
          {textos.formApoyo}
        </p>
        <PromocionForm
          modelos={modelos}
          modeloInicial={promo.modelo}
          origen={promo.slug}
          privacidad={textos.privacidad}
        />
      </div>
    </div>
  )
}
