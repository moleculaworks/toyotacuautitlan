import Link from 'next/link'
import Image from 'next/image'
import type { Modelo } from '@/types'

// `nivel`: h2 en el catálogo; h3 donde las tarjetas van bajo un título de sección (Inicio). Se ven igual.
// `sinCategoria`: quita la etiqueta de categoría de encima de la foto (Inicio, donde se veía saturado).
type Props = { modelo: Modelo; nivel?: 'h2' | 'h3'; sinCategoria?: boolean }

export default function ModeloCard({ modelo, nivel: Titulo = 'h2', sinCategoria = false }: Props) {
  return (
    <Link
      href={`/modelos/${modelo.slug.current}`}
      className="group bg-white overflow-hidden border border-[#E8E8E8]"
    >
      <div className="relative aspect-[16/9] bg-toyota-gray">
        {modelo.imagenTarjeta?.asset?.url ? (
          <Image
            src={modelo.imagenTarjeta.asset.url}
            alt={modelo.nombre}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            placeholder={modelo.imagenTarjeta.asset.metadata?.lqip ? 'blur' : 'empty'}
            blurDataURL={modelo.imagenTarjeta.asset.metadata?.lqip}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm">
            Sin imagen
          </div>
        )}
        {modelo.categoria && !sinCategoria && (
          <span className="absolute top-3 left-3 bg-white border border-[#AAA] text-[10px] font-semibold tracking-[2px] px-2 py-[3px] text-[#777] uppercase">
            {modelo.categoria}
          </span>
        )}
      </div>

      <div className="p-4">
        <Titulo className="text-[clamp(20px,2.5vw,26px)] font-semibold tracking-[-.02em] leading-none text-foreground group-hover:text-toyota-red transition-colors">
          {modelo.nombre}
        </Titulo>
        {modelo.descripcionCorta && (
          <p className="mt-1 text-sm text-[#555] line-clamp-2">{modelo.descripcionCorta}</p>
        )}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#888]">Desde</p>
            <p className="text-lg font-semibold text-foreground">
              {modelo.precioDesde
                ? `$${modelo.precioDesde.toLocaleString('es-MX')} M.N.`
                : 'Consultar precio'}
            </p>
          </div>
          <span className="text-sm font-semibold text-toyota-red group-hover:underline">
            Ver más →
          </span>
        </div>
      </div>
    </Link>
  )
}
