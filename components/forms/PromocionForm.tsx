'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

// PROPUESTA (16 nov 2026): formulario de la página de Promociones. Es de muestra: valida con el navegador y
// todavía NO envía nada (el destino de los envíos sigue sin definirse, ver formularios-del-sitio en Obsidian).
// Campos (7): el bloque común acordado para los formularios (nombre, apellidos, teléfono de 10 dígitos, correo y
// forma de contacto) más el modelo de interés. Sin preguntas de calificación: el tráfico llega de anuncios de Meta
// (casi todo en celular) y cada campo extra baja la conversión.
// "origen" es el campo automático acordado: dice de qué promoción llegó el contacto.

const campo =
  'campo-formulario w-full h-12 border border-[#CFCFCF] bg-white px-3 text-base text-foreground placeholder:text-[#9A9A9A] focus:outline-none focus:border-foreground focus:ring-1 focus:ring-foreground'
const etiqueta = 'block text-sm font-semibold text-foreground mb-1.5'

const Asterisco = () => (
  <span className="text-toyota-red" aria-hidden="true">
    {' '}
    *
  </span>
)

const FORMA_CONTACTO = ['Teléfono', 'Correo electrónico', 'WhatsApp']

type Props = {
  modelos: string[]
  modeloInicial?: string
  origen: string
  // Aviso de privacidad (editable en Sanity, "Configuración del sitio"): "<antes> <enlace>."
  privacidad: { antes: string; enlace: string; url: string }
}

export default function PromocionForm({ modelos, modeloInicial, origen, privacidad }: Props) {
  const [enviado, setEnviado] = useState(false)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setEnviado(true)
      }}
      className="flex flex-col gap-5"
    >
      <input type="hidden" name="origen" value={origen} />

      <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
        <div>
          <label htmlFor="pf-nombre" className={etiqueta}>
            Nombre(s)
            <Asterisco />
          </label>
          <input id="pf-nombre" name="nombre" required autoComplete="given-name" className={campo} />
        </div>
        <div>
          <label htmlFor="pf-paterno" className={etiqueta}>
            Apellido paterno
            <Asterisco />
          </label>
          <input id="pf-paterno" name="apellidoPaterno" required autoComplete="family-name" className={campo} />
        </div>
        <div>
          <label htmlFor="pf-materno" className={etiqueta}>
            Apellido materno
            <Asterisco />
          </label>
          <input id="pf-materno" name="apellidoMaterno" required className={campo} />
        </div>
        <div>
          <label htmlFor="pf-telefono" className={etiqueta}>
            Teléfono (10 dígitos)
            <Asterisco />
          </label>
          <input
            id="pf-telefono"
            name="telefono"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            required
            autoComplete="tel-national"
            title="Escribe los 10 dígitos de tu teléfono, sin espacios"
            className={campo}
          />
        </div>
        <div className="col-span-2 max-[560px]:col-span-1">
          <label htmlFor="pf-correo" className={etiqueta}>
            Correo electrónico
            <Asterisco />
          </label>
          <input id="pf-correo" name="correo" type="email" required autoComplete="email" className={campo} />
        </div>
        <div className="col-span-2 max-[560px]:col-span-1">
          <label htmlFor="pf-contacto" className={etiqueta}>
            ¿Cómo prefieres que te contactemos?
            <Asterisco />
          </label>
          <select id="pf-contacto" name="formaContacto" required defaultValue="" className={campo}>
            <option value="" disabled>
              Selecciona una opción
            </option>
            {FORMA_CONTACTO.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2 max-[560px]:col-span-1">
          <label htmlFor="pf-modelo" className={etiqueta}>
            Modelo de interés
            <Asterisco />
          </label>
          <select id="pf-modelo" name="modelo" required defaultValue={modeloInicial ?? ''} className={campo}>
            <option value="" disabled>
              Selecciona un modelo
            </option>
            {modelos.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" variant="primary" className="w-full text-base py-3.5">
        Enviar
      </Button>

      <p className="text-sm text-[#555] leading-[1.5]">
        {privacidad.antes}{' '}
        <a href={privacidad.url || '#'} target="_blank" rel="noopener" className="underline hover:text-foreground">
          {privacidad.enlace}
        </a>
        .
      </p>

      {enviado && (
        <p role="status" className="text-sm font-semibold text-foreground border border-[#E8E8E8] bg-[#F5F5F5] px-3 py-2">
          Formulario de muestra: todavía no envía datos.
        </p>
      )}
    </form>
  )
}
