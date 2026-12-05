'use client'

import type { ReactNode } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { FORMAS_CONTACTO, type DatosComunes } from '@/lib/validations/comun'

// Piezas que comparten los formularios de solicitud (Cotización, Prueba de manejo y Cita de servicio): la misma altura,
// bordes y etiquetas, el bloque "Tus datos" y el cierre con el botón "Enviar". Ver SISTEMA-DE-DISENO.md sección 17.

export const campo =
  'campo-formulario w-full h-12 border bg-white px-3 text-base text-foreground placeholder:text-[#9A9A9A] focus:outline-none focus:border-foreground focus:ring-1 focus:ring-foreground disabled:bg-[#F5F5F5] disabled:text-[#9A9A9A]'
const etiqueta = 'block text-sm font-semibold text-foreground mb-1.5'
export const subtitulo = 'text-lg font-semibold text-foreground tracking-tight'

const borde = (hayError: unknown) => (hayError ? 'border-toyota-red' : 'border-[#CFCFCF]')
export const accesible = (id: string, error?: { message?: string }) => ({
  id,
  'aria-invalid': !!error,
  'aria-describedby': error ? `${id}-error` : undefined,
  className: `${campo} ${borde(error)}`,
})

export function Campo({
  id,
  texto,
  error,
  ancho = false,
  opcional = false,
  children,
}: {
  id: string
  texto: string
  error?: string
  ancho?: boolean
  opcional?: boolean // sin asterisco y con "(opcional)" junto a la etiqueta
  children: ReactNode
}) {
  return (
    <div className={ancho ? 'col-span-2 max-[560px]:col-span-1' : ''}>
      <label htmlFor={id} className={etiqueta}>
        {texto}
        {opcional ? (
          <span className="font-normal text-[#555]"> (opcional)</span>
        ) : (
          <span className="text-toyota-red" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-toyota-red">
          {error}
        </p>
      )}
    </div>
  )
}

// Cada formulario tiene más campos que estos; aquí solo se registran los comunes.
export function DatosPersonales<T extends DatosComunes>(props: { register: UseFormRegister<T>; errors: FieldErrors<T> }) {
  const register = props.register as unknown as UseFormRegister<DatosComunes>
  const errors = props.errors as FieldErrors<DatosComunes>
  return (
    <fieldset className="border-t border-[#E8E8E8] pt-8">
      <legend className="sr-only">Tus datos</legend>
      <p aria-hidden="true" className={`${subtitulo} mb-5`}>Tus datos</p>
      <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
        <Campo id="c-nombre" texto="Nombre(s)" error={errors.nombre?.message} ancho>
          <input {...register('nombre')} {...accesible('c-nombre', errors.nombre)} autoComplete="given-name" />
        </Campo>
        <Campo id="c-paterno" texto="Apellido paterno" error={errors.apellidoPaterno?.message}>
          <input {...register('apellidoPaterno')} {...accesible('c-paterno', errors.apellidoPaterno)} autoComplete="family-name" />
        </Campo>
        <Campo id="c-materno" texto="Apellido materno" error={errors.apellidoMaterno?.message}>
          <input {...register('apellidoMaterno')} {...accesible('c-materno', errors.apellidoMaterno)} />
        </Campo>
        <Campo id="c-telefono" texto="Teléfono (10 dígitos)" error={errors.telefono?.message}>
          <input {...register('telefono')} {...accesible('c-telefono', errors.telefono)} type="tel" inputMode="numeric" autoComplete="tel-national" />
        </Campo>
        <Campo id="c-email" texto="Email" error={errors.email?.message}>
          <input {...register('email')} {...accesible('c-email', errors.email)} type="email" autoComplete="email" />
        </Campo>
        <Campo id="c-contacto" texto="¿Cómo prefieres que te contactemos?" error={errors.formaContacto?.message} ancho>
          <select {...register('formaContacto')} {...accesible('c-contacto', errors.formaContacto)} defaultValue="">
            <option value="" disabled>
              Selecciona una opción
            </option>
            {FORMAS_CONTACTO.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Campo>
      </div>
    </fieldset>
  )
}

export function PieEnvio({
  privacidad,
  enviado,
}: {
  privacidad: { antes: string; enlace: string; url: string }
  enviado: boolean
}) {
  return (
    <div className="flex flex-col gap-4">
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
    </div>
  )
}
