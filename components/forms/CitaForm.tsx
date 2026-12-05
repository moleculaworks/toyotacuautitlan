'use client'

import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { accesible, Campo, DatosPersonales, PieEnvio, subtitulo } from '@/components/forms/campos'
import {
  citaSchema,
  OTRO_MODELO,
  OTRO_SERVICIO,
  SERVICIOS_CITA,
  type CitaData,
  type CitaEntrada,
} from '@/lib/validations/cita'

// 4 dic 2026. Misma tarjeta que Cotización, sin foto del auto (el cliente puede tener un modelo de hace años y la foto
// mostraría el actual) y sin fecha ni horario. De muestra: valida pero NO envía nada (el destino sigue sin definirse).

type Props = {
  aviso: string // cómo se asigna la fecha: solo aplica a quien llena el formulario
  modelos: { nombre: string; slug: string }[] // ya en orden alfabético
  anios: string[]
  origen: string
  privacidad: { antes: string; enlace: string; url: string }
}

export default function CitaForm({ aviso, modelos, anios, origen, privacidad }: Props) {
  const [enviado, setEnviado] = useState(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CitaEntrada, unknown, CitaData>({
    resolver: zodResolver(citaSchema),
    defaultValues: { modelo: '', anio: '', servicio: '', valet: false, origen },
  })

  const otroModelo = useWatch({ control, name: 'modelo' }) === OTRO_MODELO
  const otroServicio = useWatch({ control, name: 'servicio' }) === OTRO_SERVICIO

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => setEnviado(true))}
      className="mx-auto max-w-3xl bg-white border border-[#E8E8E8] p-8 max-desktop:p-5 flex flex-col gap-8"
    >
      <input type="hidden" {...register('origen')} />

      <p className="text-base text-[#1a1a1a] leading-[1.7]">{aviso}</p>

      <fieldset>
        <legend className="sr-only">Tu Toyota</legend>
        <p aria-hidden="true" className={`${subtitulo} mb-5`}>Tu Toyota</p>
        <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
          <Campo id="c-modelo" texto="Modelo" error={errors.modelo?.message}>
            <select {...register('modelo')} {...accesible('c-modelo', errors.modelo)}>
              <option value="" disabled>
                Selecciona un modelo
              </option>
              {modelos.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.nombre}
                </option>
              ))}
              <option value={OTRO_MODELO}>Otro</option>
            </select>
          </Campo>
          {otroModelo && (
            <Campo id="c-modelo-otro" texto="¿Cuál?" error={errors.modeloOtro?.message}>
              <input {...register('modeloOtro')} {...accesible('c-modelo-otro', errors.modeloOtro)} />
            </Campo>
          )}
          <Campo id="c-anio" texto="Año" error={errors.anio?.message}>
            <select {...register('anio')} {...accesible('c-anio', errors.anio)}>
              <option value="" disabled>
                Selecciona el año
              </option>
              {anios.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </Campo>
          <Campo id="c-kilometraje" texto="Kilometraje" error={errors.kilometraje?.message} opcional>
            <input {...register('kilometraje')} {...accesible('c-kilometraje', errors.kilometraje)} inputMode="numeric" />
          </Campo>
        </div>
      </fieldset>

      <fieldset className="border-t border-[#E8E8E8] pt-8">
        <legend className="sr-only">Tu servicio</legend>
        <p aria-hidden="true" className={`${subtitulo} mb-5`}>Tu servicio</p>
        <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
          <Campo id="c-servicio" texto="Tipo de servicio" error={errors.servicio?.message} ancho={!otroServicio}>
            <select {...register('servicio')} {...accesible('c-servicio', errors.servicio)}>
              <option value="" disabled>
                Selecciona una opción
              </option>
              {SERVICIOS_CITA.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Campo>
          {otroServicio && (
            <Campo id="c-servicio-otro" texto="¿Cuál?" error={errors.servicioOtro?.message}>
              <input {...register('servicioOtro')} {...accesible('c-servicio-otro', errors.servicioOtro)} />
            </Campo>
          )}
        </div>
        <label htmlFor="c-valet" className="mt-5 flex items-center gap-3 cursor-pointer text-base font-semibold text-foreground">
          <input id="c-valet" type="checkbox" {...register('valet')} className="w-5 h-5 shrink-0 accent-toyota-red" />
          Me interesa el servicio de valet
        </label>
      </fieldset>

      <DatosPersonales register={register} errors={errors} />

      <PieEnvio privacidad={privacidad} enviado={enviado} />
    </form>
  )
}
