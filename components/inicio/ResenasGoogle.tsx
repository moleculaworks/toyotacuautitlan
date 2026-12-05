'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { URL_SCRIPT_RESENAS, URL_WIDGET_RESENAS } from '@/lib/enlaces'

// Reseñas de Google (widget de GHL). Viene de otro sitio y pesa, así que no se pide hasta que la persona se acerca a
// esta sección. Primero el script (es el que ajusta la altura del marco según el contenido) y después el marco. La
// clase `lc_reviews_widget` es la que busca ese script: no quitarla.
//
// El widget trae vacíos arriba (el lugar de su título, que se quitó en GHL) y abajo. Como es de otro sitio no se le
// puede dar estilo por dentro, así que se recortan con márgenes negativos (40 px arriba; abajo 40 px en escritorio y
// 28 px en móvil). Si en GHL se vuelve a activar el título o se cambia el formato de carrusel, revisar estas medidas.

export default function ResenasGoogle() {
  const caja = useRef<HTMLDivElement>(null)
  const [cerca, setCerca] = useState(false)
  const [listo, setListo] = useState(false)

  useEffect(() => {
    const el = caja.current
    if (!el) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        setCerca(true)
        observador.disconnect()
      },
      { rootMargin: '600px 0px' },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    // El alto mínimo aparta el espacio mientras carga, para que la página no brinque.
    <div ref={caja} className="overflow-hidden rounded-xl min-h-[264px] max-desktop:min-h-[276px]">
      {cerca && <Script id="resenas-google" src={URL_SCRIPT_RESENAS} onReady={() => setListo(true)} onError={() => setListo(true)} />}
      {listo && (
        <iframe
          className="lc_reviews_widget block w-full min-w-full border-0 min-h-[344px] -mt-[40px] -mb-[40px] max-desktop:-mb-[28px]"
          src={URL_WIDGET_RESENAS}
          title="Reseñas de Google de Toyota Cuautitlán"
          scrolling="no"
        />
      )}
    </div>
  )
}
