import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ResenasGoogle from '@/components/inicio/ResenasGoogle'
import Button, { type ButtonVariant } from '@/components/ui/Button'
import Carrusel, { type Diapositiva } from '@/components/ui/Carrusel'
import ModeloCard from '@/components/ui/ModeloCard'
import {
  getModelos,
  getPaginaComonuevos,
  getPaginaFinanciamiento,
  getPaginaInicio,
  getPaginaRefacciones,
} from '@/lib/sanity/queries'
import { metadataPagina } from '@/lib/seo'
import { TEXTOS_INICIO } from '@/lib/textos'
import type { Modelo } from '@/types'

// Página de Inicio (4 dic 2026). Orden acordado: portada de campañas, cuatro accesos, bienvenida, cuatro modelos al azar,
// franja negra con planes, servicio y Comonuevos, y reseñas de Google. En móvil, la campaña y los accesos se ven sin bajar. Todo lo
// editable está en "Página: Inicio" (Sanity); sin imágenes de portada, la página empieza en los accesos. Sin bloque de
// mapa (probado y descartado): el pie de página ya trae dirección, teléfonos y el enlace a Contacto.

const TITULO_PESTANA = 'Toyota Cuautitlán | Concesionario Oficial'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaInicio()
  const base = metadataPagina({
    titulo: 'Toyota Cuautitlán',
    ruta: '/',
    descripcion:
      p?.seoDescripcion ||
      'Concesionario oficial Toyota en Cuautitlán Izcalli. Conoce los modelos, cotiza, pide una prueba de manejo y agenda tu servicio.',
    // Las imágenes de portada son campañas que vencen: para compartir solo se usa la propia o la general del sitio.
    imagenUrl: p?.seoImagen?.asset?.url,
    noIndex: p?.noIndex,
  })
  // La plantilla de título del layout no se aplica a la página de Inicio: se escribe completo.
  return {
    ...base,
    title: TITULO_PESTANA,
    ...(base.openGraph && { openGraph: { ...base.openGraph, title: TITULO_PESTANA } }),
  }
}

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'
const h2 = 'text-[clamp(28px,4vw,44px)] font-semibold tracking-[-.02em] text-black leading-[1.05]'
const parrafo = 'text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]'
const boton = 'px-5 max-desktop:px-4 py-2.5 text-base'

const ACCESOS: { texto: string; href: string; variant: ButtonVariant }[] = [
  { texto: 'Cotizar', href: '/cotizacion?origen=inicio', variant: 'primary' },
  { texto: 'Prueba de manejo', href: '/prueba-de-manejo?origen=inicio', variant: 'secondary' },
  { texto: 'Cita de servicio', href: '/postventa/cita-de-servicio?origen=inicio', variant: 'secondary' },
  { texto: 'Planes', href: '/financiamiento/planes-y-arrendamientos', variant: 'secondary' },
]

// Nombres cortos de las categorías del catálogo, para que quepan en una o dos líneas en móvil.
const CATEGORIAS_CORTAS = [
  { texto: 'Sedanes', valor: 'Sedanes & Hatchbacks' },
  { texto: 'SUV', valor: "Suv's & Minivans" },
  { texto: 'Pickup', valor: "Pickup's & Comerciales" },
  { texto: 'Híbridos', valor: 'Híbridos Eléctricos (HEV y PHEV)' },
  { texto: 'GR', valor: 'Toyota Gazoo Racing' },
]

// Cuatro modelos al azar: uno de cada categoría (sin Gazoo Racing, por pedido de Raúl) y un segundo SUV, que es la
// categoría con más modelos y nunca la otra motorización del mismo auto. De menor a mayor precio. El sorteo ocurre cuando
// la página se regenera (como máximo cada hora, ver app/layout.tsx), no en cada visita: la página sigue siendo estática.
const SIN_SORTEO = 'Toyota Gazoo Racing'
const CON_DOS = "Suv's & Minivans"
const familia = (m: Modelo) => m.nombre.replace(/ P?HEV$/, '')
const alAzar = <T,>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)]

function sortearModelos(modelos: Modelo[]): Modelo[] {
  const disponibles = modelos.filter((m) => m.categoria && m.categoria !== SIN_SORTEO && m.imagenTarjeta?.asset?.url)
  const categorias = [...new Set(disponibles.map((m) => m.categoria))]
  const elegidos = categorias.map((c) => alAzar(disponibles.filter((m) => m.categoria === c)))
  const yaSalieron = new Set(elegidos.map(familia))
  const segundos = disponibles.filter((m) => m.categoria === CON_DOS && !yaSalieron.has(familia(m)))
  if (segundos.length) elegidos.push(alAzar(segundos))
  return elegidos.slice(0, 4).sort((a, b) => (a.precioDesde ?? 0) - (b.precioDesde ?? 0))
}

type ImgRef = { asset?: { url?: string } } | null | undefined
type DiapositivaSanity = { _key: string; desktop: string; mobile: string; alt?: string; enlace?: string }
type Columna = {
  titulo: string
  texto: string
  foto: string
  boton: string
  href: string
  otro?: { texto: string; href: string }
}

export default async function Home() {
  const [p, modelos, planes, refacciones, comonuevos] = await Promise.all([
    getPaginaInicio(),
    getModelos(),
    getPaginaFinanciamiento(),
    getPaginaRefacciones(),
    getPaginaComonuevos(),
  ])
  // Cada texto vacío usa el de siempre.
  const t = Object.fromEntries(
    Object.entries(TEXTOS_INICIO).map(([clave, valor]) => [clave, p?.[clave] || valor]),
  ) as typeof TEXTOS_INICIO

  const diapositivas: Diapositiva[] = (p?.portada ?? []).map((d: DiapositivaSanity) => ({
    id: d._key,
    desktop: d.desktop,
    mobile: d.mobile,
    alt: d.alt || 'Promoción de Toyota Cuautitlán',
    enlace: d.enlace,
  }))
  const sorteados = sortearModelos(modelos)

  const foto = (propia: string | undefined, hero: ImgRef, respaldo: string) => propia || hero?.asset?.url || respaldo
  const columnas: Columna[] = [
    {
      titulo: t.planesTitulo,
      texto: t.planesTexto,
      foto: foto(p?.planesImagen, planes?.heroMobile, '/images/financiamiento/financiamiento-hero-mobile.webp'),
      boton: 'Ver planes',
      href: '/financiamiento/planes-y-arrendamientos',
    },
    {
      titulo: t.servicioTitulo,
      texto: t.servicioTexto,
      foto: foto(p?.servicioImagen, refacciones?.heroMobile, '/images/postventa/refacciones-hero-mobile.webp'),
      boton: 'Precios de servicio',
      href: '/postventa/precios',
      otro: { texto: 'Refacciones', href: '/postventa/refacciones' },
    },
    {
      titulo: t.comonuevosTitulo,
      texto: t.comonuevosTexto,
      foto: foto(p?.comonuevosImagen, comonuevos?.heroMobile, '/images/comonuevos/comonuevos-hero-mobile.webp'),
      boton: 'Conoce Comonuevos',
      href: '/seminuevos/comonuevos',
    },
  ]

  return (
    <div className="bg-background text-foreground antialiased">
      {diapositivas.length > 0 && <Carrusel diapositivas={diapositivas} etiqueta="Campañas de Toyota Cuautitlán" />}

      <section id="accesos" aria-label="Accesos rápidos" className="bg-white pt-4 desktop:pt-6">
        <div className={contenedor}>
          <ul className="grid grid-cols-4 max-desktop:grid-cols-2 gap-3 max-desktop:gap-2">
            {ACCESOS.map((a) => (
              <li key={a.href} className="flex">
                <Button
                  href={a.href}
                  variant={a.variant}
                  className={`w-full text-center px-2 py-3 text-base ${a.variant === 'primary' ? 'border-[1.5px] border-transparent' : ''}`}
                >
                  {a.texto}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="bienvenida" className="bg-white py-12 max-desktop:py-8">
        <div className={`${contenedor} text-center`}>
          {/* Mismo estilo que los demás títulos de Inicio: en mayúsculas y negro intenso pesaba demasiado. */}
          <h1 className={h2}>{t.bienvenidaTitulo}</h1>
          <p className={`mx-auto mt-4 max-w-3xl ${parrafo}`}>
            <strong className="font-semibold">{t.bienvenidaDestacado} </strong>
            {t.bienvenidaTexto}
          </p>
        </div>
      </section>

      <section id="modelos" className="bg-toyota-gray py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          <h2 className={h2}>{t.modelosTitulo}</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {CATEGORIAS_CORTAS.map((c) => (
              <li key={c.valor}>
                <Link
                  href={`/modelos?categoria=${encodeURIComponent(c.valor)}`}
                  className="inline-block px-4 py-1.5 text-sm font-semibold border bg-white text-foreground border-gray-200 transition-colors hover:border-toyota-red hover:text-toyota-red"
                >
                  {c.texto}
                </Link>
              </li>
            ))}
          </ul>

          {sorteados.length > 0 && (
            // En móvil se deslizan hacia el lado; en escritorio, en fila.
            <ul className="mt-8 grid grid-cols-4 max-lg:grid-cols-2 gap-6 max-desktop:flex max-desktop:gap-4 max-desktop:overflow-x-auto max-desktop:snap-x max-desktop:snap-mandatory max-desktop:-mx-4 max-desktop:px-4 max-desktop:scroll-px-4 max-desktop:[scrollbar-width:none]">
              {sorteados.map((m) => (
                <li
                  key={m._id}
                  className="flex flex-col [&>a]:h-full max-desktop:w-[80%] max-desktop:max-w-[320px] max-desktop:shrink-0 max-desktop:snap-start"
                >
                  <ModeloCard modelo={m} nivel="h3" sinCategoria />
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 text-center">
            <Button href="/modelos" variant="secondary" className={boton}>
              Ver todos los modelos
            </Button>
          </div>
        </div>
      </section>

      {/* Franja negra (única de la página): mismo patrón que las ventajas con imagen de Comonuevos */}
      <section id="servicios" className="bg-toyota-dark py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          <h2 className={`${h2.replace('text-black', 'text-white')} text-balance`}>{t.franjaTitulo}</h2>
          <ul className="mt-12 max-desktop:mt-9 grid grid-cols-3 max-desktop:grid-cols-1 gap-x-10 gap-y-10">
            {columnas.map((c) => (
              <li key={c.titulo} className="flex flex-col gap-3">
                <div className="relative mb-2 aspect-[16/9]">
                  <Image src={c.foto} alt="" fill sizes="(max-width: 880px) 100vw, 400px" className="object-cover" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight">{c.titulo}</h3>
                <p className="flex-1 text-[clamp(16px,1.2vw,18px)] text-white leading-[1.7]">{c.texto}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Button href={c.href} variant="invert-black" className={boton}>
                    {c.boton}
                  </Button>
                  {c.otro && (
                    <Link href={c.otro.href} className="py-2 text-base font-semibold text-white hover:underline">
                      {c.otro.texto} →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="resenas" className="bg-toyota-gray py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          <h2 className={`${h2} text-center mb-4`}>{t.resenasTitulo}</h2>
          <ResenasGoogle />
        </div>
      </section>
    </div>
  )
}
