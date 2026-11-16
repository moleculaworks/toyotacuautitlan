import Image from 'next/image'
import PromocionForm from '@/components/forms/PromocionForm'
import Button from '@/components/ui/Button'

// PROPUESTA (16 nov 2026): bloque de la página de Promociones. La página recibe tráfico de anuncios de Meta y la
// promoción cambia cada mes (en Meta y aquí), así que siempre hay una sola. Estructura de siempre: imagen de la
// promoción a la izquierda y formulario a la derecha; en móvil, imagen arriba, un botón que baja al formulario y
// el formulario. A propósito no hay otro medio de contacto en la página (ni WhatsApp ni teléfono): el objetivo es
// que llenen el formulario para no perder el seguimiento.

export type PromocionVista = {
  id: string
  titulo: string
  slug: string
  imagenUrl: string
  lqip?: string
  vigenciaHasta: string
  modelo?: string
}

const LEYENDA = 'Aplican restricciones. Consulta términos, condiciones y modelos participantes con tu asesor Toyota.'

const fechaLarga = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

export default function PromocionesBloque({ promo, modelos }: { promo: PromocionVista; modelos: string[] }) {
  return (
    <div className="grid grid-cols-12 max-desktop:grid-cols-1 gap-8 items-start">
      <div className="col-span-7 max-desktop:col-span-1">
        <div className="relative aspect-square border border-[#E8E8E8] bg-white overflow-hidden">
          <Image
            src={promo.imagenUrl}
            alt={promo.titulo}
            fill
            priority
            sizes="(max-width: 880px) 100vw, 700px"
            className="object-cover"
            placeholder={promo.lqip ? 'blur' : 'empty'}
            blurDataURL={promo.lqip}
          />
        </div>

        <Button href="#solicitar" variant="primary" className="desktop:hidden mt-4 w-full text-base py-3.5">
          Me interesa esta promoción
        </Button>

        <p className="mt-4 text-sm text-[#555] leading-[1.6]">
          *Válido al {fechaLarga(promo.vigenciaHasta)}.
          <br />*{LEYENDA}
        </p>
      </div>

      <div
        id="solicitar"
        className="col-span-5 max-desktop:col-span-1 scroll-mt-24 bg-white border border-[#E8E8E8] p-8 max-desktop:p-6"
      >
        <h2 className="text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-.01em] text-black leading-[1.15]">
          Hablemos de tu próximo Toyota
        </h2>
        <p className="mt-2 mb-6 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.6]">
          Déjanos tus datos y te contactamos con los detalles de la promoción y tu cotización.
        </p>
        <PromocionForm modelos={modelos} modeloInicial={promo.modelo} origen={`promocion-${promo.slug}`} />
      </div>
    </div>
  )
}
