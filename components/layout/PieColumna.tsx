'use client'

import { useId, useState, type ReactNode } from 'react'

// Columna de enlaces del pie de página (21 nov 2026). En escritorio (desde 880 px) es una columna normal con
// su encabezado siempre visible. En móvil es un acordeón, igual que el menú: el encabezado es un botón que
// abre y cierra la lista. Se dibujan dos encabezados (uno por tamaño) para que los lectores de pantalla en
// escritorio no lean un botón "cerrado" donde la lista está a la vista.

const estiloTitulo = 'text-sm font-semibold uppercase tracking-wider text-white'

export default function PieColumna({ titulo, children }: { titulo: string; children: ReactNode }) {
  const [abierto, setAbierto] = useState(false)
  const id = useId()

  return (
    <div className="max-desktop:border-b max-desktop:border-white/15">
      <h2 className={`${estiloTitulo} mb-4 max-desktop:hidden`}>{titulo}</h2>

      <h2 className="desktop:hidden">
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls={id}
          onClick={() => setAbierto((v) => !v)}
          className={`${estiloTitulo} w-full flex items-center justify-between py-4 text-left`}
        >
          {titulo}
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`flex-shrink-0 transition-transform ${abierto ? 'rotate-180' : ''}`}
          >
            <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h2>

      <div id={id} className={abierto ? 'block pb-3' : 'max-desktop:hidden'}>
        {children}
      </div>
    </div>
  )
}
