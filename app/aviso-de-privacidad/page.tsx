import type { Metadata } from 'next'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getPaginaPrivacidad } from '@/lib/sanity/queries'
import { CONTENIDO_PRIVACIDAD, TEXTOS_PRIVACIDAD, URL_AVISO_PRIVACIDAD } from '@/lib/aviso-privacidad'
import { conRespaldo } from '@/lib/textos'

// Aviso de privacidad (3 dic 2026): documento de lectura, sin portada; encabezado como el de los formularios y el
// texto en una columna angosta. Se edita en Sanity ("Página: Aviso de privacidad"); respaldo en lib/aviso-privacidad.ts.

export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaPrivacidad()
  const t = conRespaldo(TEXTOS_PRIVACIDAD, p)
  return metadataPagina({
    titulo: t.titulo,
    ruta: URL_AVISO_PRIVACIDAD,
    descripcion: t.seoDescripcion,
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'
const parrafo = 'text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]'

const componentes: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={`mt-4 ${parrafo}`}>{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-10 border-t border-[#E8E8E8] pt-8 text-lg font-semibold text-black leading-snug">{children}</h2>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    // Los enlaces a otros sitios (como el aviso de Toyota México) abren en otra pestaña.
    link: ({ children, value }) => {
      const externo = /^https?:/.test(value?.href ?? '')
      return (
        <a
          href={value?.href}
          {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
          className="underline break-words hover:text-toyota-red"
        >
          {children}
        </a>
      )
    },
  },
}

export default async function AvisoPrivacidadPage() {
  const p = await getPaginaPrivacidad()
  const t = conRespaldo(TEXTOS_PRIVACIDAD, p)
  const contenido = p?.contenido?.length ? p.contenido : CONTENIDO_PRIVACIDAD

  return (
    <div className="bg-white text-foreground antialiased">
      <section id="encabezado" className="pt-12 pb-8 max-desktop:pt-8 max-desktop:pb-6">
        <div className={`${contenedor} text-center`}>
          <h1 className="text-[clamp(32px,4.5vw,56px)] font-black tracking-[-.02em] leading-none text-black uppercase">
            {t.titulo}
          </h1>
          <p className={`mt-4 font-semibold ${parrafo}`}>{t.razonSocial}</p>
        </div>
      </section>

      <section id="texto" className="border-t border-[#E8E8E8] pt-8 pb-20 max-desktop:pt-6 max-desktop:pb-[52px]">
        <div className={contenedor}>
          <div className="mx-auto max-w-3xl">
            <PortableText value={contenido} components={componentes} />
          </div>
        </div>
      </section>
    </div>
  )
}
