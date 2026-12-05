import type { ReactNode } from 'react'

// Armazón de las páginas con formulario (Cotización, Prueba de manejo y Cita de servicio): encabezado centrado y sin
// portada, para que el formulario se vea de inmediato, sobre una franja gris.

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'

export default function MarcoSolicitud({
  textos,
  bajoIntro,
  children,
}: {
  textos: { titulo: string; introDestacado: string; intro: string }
  bajoIntro?: ReactNode // en el encabezado, bajo el texto (Cita de servicio: botones de teléfono y WhatsApp)
  children: ReactNode
}) {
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
          {bajoIntro}
        </div>
      </section>

      <section id="formulario" className="bg-toyota-gray border-t border-[#E8E8E8] py-12 max-desktop:py-8">
        <div className={contenedor}>{children}</div>
      </section>
    </div>
  )
}
