'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { getImageProps } from 'next/image'

// Carrusel de imágenes de campaña (4 dic 2026, Inicio; pensado para reutilizarse en Promociones). Las imágenes se ven
// completas, sin recorte ni texto encima: 1920 × 680 en escritorio y 1600 × 1200 en móvil (hasta 880 px). Se desliza
// con el dedo, avanza solo y despacio, y se detiene con el botón de pausa, al pasar el cursor, al navegar con teclado
// o si el dispositivo pide menos movimiento. Solo la primera imagen se carga al abrir la página; las demás, al
// acercarse. Con una sola imagen no hay botones ni movimiento.

export type Diapositiva = { id: string; desktop: string; mobile: string; alt: string; enlace?: string | null }

const ESPERA_MS = 6000
const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)'

const suscribirMovimiento = (avisar: () => void) => {
  const consulta = window.matchMedia(SIN_MOVIMIENTO)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

function Imagen({ d, primera }: { d: Diapositiva; primera: boolean }) {
  const comun = { alt: d.alt, sizes: '(min-width: 1920px) 1920px, 100vw', quality: 85 as const }
  const movil = getImageProps({ ...comun, width: 1600, height: 1200, src: d.mobile }).props.srcSet
  const { props } = getImageProps({
    ...comun,
    width: 1920,
    height: 680,
    src: d.desktop,
    loading: primera ? 'eager' : 'lazy',
    fetchPriority: primera ? 'high' : 'auto',
  })

  return (
    <picture>
      <source media="(max-width: 880px)" srcSet={movil} sizes={comun.sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        {...props}
        className="block w-full h-auto aspect-[1920/680] max-[880px]:aspect-[4/3] object-cover bg-toyota-gray"
      />
    </picture>
  )
}

const flecha =
  'max-desktop:hidden absolute top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border-none text-2xl flex items-center justify-center transition-all cursor-pointer hover:opacity-85 bg-toyota-red text-white shadow-[0_4px_12px_rgba(235,10,30,0.25)]'

export default function Carrusel({ diapositivas, etiqueta }: { diapositivas: Diapositiva[]; etiqueta: string }) {
  const pista = useRef<HTMLDivElement>(null)
  const [actual, setActual] = useState(0)
  const [eleccion, setEleccion] = useState<boolean | null>(null) // null: lo que pida el dispositivo
  const [encima, setEncima] = useState(false)
  const [conFoco, setConFoco] = useState(false)
  const sinMovimiento = useSyncExternalStore(
    suscribirMovimiento,
    () => window.matchMedia(SIN_MOVIMIENTO).matches,
    () => false,
  )
  const avanza = eleccion ?? !sinMovimiento
  const total = diapositivas.length
  // Última imagen que ya se pide. Al abrir, solo la primera; la siguiente, un momento después o al tocar el carrusel.
  const [hasta, setHasta] = useState(0)
  const pedir = useCallback((i: number) => setHasta((h) => Math.max(h, i)), [])

  useEffect(() => {
    if (total < 2) return
    const espera = setTimeout(() => pedir(1), 3000)
    return () => clearTimeout(espera)
  }, [total, pedir])

  const irA = useCallback(
    (i: number) => {
      const caja = pista.current
      if (!caja) return
      const destino = (i + total) % total
      pedir(destino)
      caja.scrollTo({ left: destino * caja.clientWidth, behavior: sinMovimiento ? 'auto' : 'smooth' })
    },
    [total, sinMovimiento, pedir],
  )

  // El contador vuelve a empezar con cada cambio de imagen, también cuando se desliza a mano.
  useEffect(() => {
    if (total < 2 || !avanza || encima || conFoco) return
    const reloj = setInterval(() => {
      if (!document.hidden) irA(actual + 1)
    }, ESPERA_MS)
    return () => clearInterval(reloj)
  }, [total, avanza, encima, conFoco, actual, irA])

  const alDesplazar = () => {
    const caja = pista.current
    if (!caja || !caja.clientWidth) return
    const i = Math.round(caja.scrollLeft / caja.clientWidth)
    setActual(i)
    pedir(i + 1)
  }

  return (
    <section aria-roledescription="carrusel" aria-label={etiqueta} className="bg-white">
      <div className="relative mx-auto max-w-[1920px]">
        <div
          ref={pista}
          onScroll={alDesplazar}
          onPointerDown={() => pedir(actual + 1)}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(true)}
          onPointerLeave={() => setEncima(false)}
          onFocus={(e) => setConFoco(e.target.matches(':focus-visible'))}
          onBlur={() => setConFoco(false)}
          className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {diapositivas.map((d, i) => {
            const visible = i === actual
            const imagen =
              i <= hasta ? (
                <Imagen d={d} primera={i === 0} />
              ) : (
                <div className="w-full aspect-[1920/680] max-[880px]:aspect-[4/3] bg-toyota-gray" />
              )
            return (
              <div
                key={d.id}
                className="w-full shrink-0 snap-start"
                aria-roledescription="diapositiva"
                aria-label={`${i + 1} de ${total}`}
                role="group"
                aria-hidden={total > 1 && !visible}
              >
                {!d.enlace ? (
                  imagen
                ) : d.enlace.startsWith('/') ? (
                  <Link href={d.enlace} className="block" tabIndex={visible ? 0 : -1} aria-label={d.alt}>
                    {imagen}
                  </Link>
                ) : (
                  <a
                    href={d.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    tabIndex={visible ? 0 : -1}
                    aria-label={d.alt}
                  >
                    {imagen}
                  </a>
                )}
              </div>
            )
          })}
        </div>

        {total > 1 && (
          <>
            <button type="button" onClick={() => irA(actual - 1)} aria-label="Imagen anterior" className={`${flecha} left-4`}>
              ‹
            </button>
            <button type="button" onClick={() => irA(actual + 1)} aria-label="Imagen siguiente" className={`${flecha} right-4`}>
              ›
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-1 pt-2">
          {diapositivas.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => irA(i)}
              aria-label={`Ver imagen ${i + 1} de ${total}`}
              aria-current={i === actual}
              className="p-2 cursor-pointer"
            >
              <span
                className={`block h-2 rounded-full transition-all ${i === actual ? 'w-6 bg-toyota-red' : 'w-2 bg-[#CCC]'}`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setEleccion(!avanza)}
            aria-label={avanza ? 'Pausar el avance automático' : 'Reanudar el avance automático'}
            className="ml-2 p-2 cursor-pointer text-[#555] hover:text-black"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              {avanza ? <path d="M3 2h3v10H3zM8 2h3v10H8z" /> : <path d="M3 2l9 5-9 5z" />}
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
