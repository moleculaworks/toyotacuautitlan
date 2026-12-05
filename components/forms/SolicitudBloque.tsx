'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { accesible, Campo, DatosPersonales, PieEnvio, subtitulo } from '@/components/forms/campos'
import { aSlug } from '@/lib/slug'
import { tienePruebaDeManejo } from '@/lib/prueba-manejo'
import {
  CUANDO_PRUEBA,
  HORARIOS_PRUEBA,
  solicitudSchema,
  VERSION_SIN_DEFINIR,
  type SolicitudData,
  type SolicitudEntrada,
} from '@/lib/validations/cotizacion'

// 2 dic 2026. Un solo formulario con dos puertas, /cotizacion y /prueba-de-manejo. Campos del formulario de
// Promociones (misma altura, bordes y etiquetas) y, arriba de la misma tarjeta, el auto elegido. Cotización pide versión (o "Aún no lo sé")
// y muestra precio; ofrece además una casilla de prueba de manejo. Prueba de manejo no pide versión y pregunta cuándo y en
// qué horario (sin calendario). De muestra: valida pero NO envía nada (el destino de los envíos sigue sin definirse).

export type VersionCotizacion = { nombre: string; precio: number; imagen?: string }
export type ModeloCotizacion = {
  nombre: string
  slug: string
  categoria?: string
  sinPruebaManejo?: boolean
  precioDesde: number
  imagen?: string
  versiones?: VersionCotizacion[]
}

const pesos = (n: number) => `$${n.toLocaleString('es-MX')} M.N.`

type Props = {
  tipo: 'cotizacion' | 'prueba'
  modelos: ModeloCotizacion[] // ya en orden alfabético
  modeloInicial?: string // slug
  versionInicial?: string // slug
  origen: string
  legalPrecios: string
  avisoAuto: string // los autos de prueba cambian cada mes: no se promete el modelo elegido
  privacidad: { antes: string; enlace: string; url: string }
}

export default function SolicitudBloque({
  tipo,
  modelos,
  modeloInicial,
  versionInicial,
  origen,
  legalPrecios,
  avisoAuto,
  privacidad,
}: Props) {
  const [enviado, setEnviado] = useState(false)
  const esCotizacion = tipo === 'cotizacion'
  // En Prueba de manejo solo se listan los modelos que se pueden probar.
  const opciones = tipo === 'cotizacion' ? modelos : modelos.filter((m) => tienePruebaDeManejo(m))
  const inicial = opciones.find((m) => m.slug === modeloInicial)
  const versionDeUrl = inicial?.versiones?.find((v) => aSlug(v.nombre) === versionInicial)

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<SolicitudEntrada, unknown, SolicitudData>({
    resolver: zodResolver(solicitudSchema(tipo)),
    defaultValues: {
      modelo: inicial?.slug ?? '',
      version: versionDeUrl ? aSlug(versionDeUrl.nombre) : '',
      quierePrueba: false,
      cuando: '',
      horario: '',
      origen,
    },
  })

  const slugModelo = useWatch({ control, name: 'modelo' })
  const slugVersion = useWatch({ control, name: 'version' })
  const quierePrueba = useWatch({ control, name: 'quierePrueba' })
  const modelo = modelos.find((m) => m.slug === slugModelo)
  // La casilla de prueba no aparece si el modelo elegido no tiene auto de prueba.
  const ofrecePrueba = tienePruebaDeManejo(modelo)
  const pideCuando = !esCotizacion || (ofrecePrueba && !!quierePrueba)
  const version = modelo?.versiones?.find((v) => aSlug(v.nombre) === slugVersion)
  // Se prefieren las fotos de versión (recortadas sobre blanco, se funden con la franja gris); la de tarjeta, que trae
  // fondo propio, queda solo como respaldo.
  const imagen = version?.imagen || modelo?.versiones?.find((v) => v.imagen)?.imagen || modelo?.imagen
  const sinDefinir = slugVersion === VERSION_SIN_DEFINIR
  // Texto de la tarjeta del auto: en Cotización, la versión y su precio; en Prueba de manejo, la categoría.
  const detalle = !esCotizacion ? modelo?.categoria : version ? version.nombre : sinDefinir ? 'Versión por definir, desde' : 'Desde'

  return (
    // Una sola tarjeta centrada (Raúl, 2 dic 2026): el auto y su selección van juntos al principio, para que al cambiar de
    // versión se vean la foto y el precio. A propósito no hay teléfono ni WhatsApp: el formulario es el único contacto.
    <form
      noValidate
      onSubmit={handleSubmit(() => setEnviado(true))}
      className="mx-auto max-w-3xl bg-white border border-[#E8E8E8] p-8 max-desktop:p-5 flex flex-col gap-8"
    >
      <input type="hidden" {...register('origen')} />

      <fieldset>
        <legend className="sr-only">Tu Toyota</legend>

        {/* La franja del auto solo aparece cuando ya hay modelo: sin recuadro vacío. */}
        <div aria-live="polite">
          {modelo && (
            <div className="bg-toyota-gray p-6 max-desktop:p-4 mb-6">
              {/* Escritorio: foto a la izquierda y todo el texto a la derecha. Celular: foto con nombre y versión, y el precio
                  en su propio renglón a lo ancho, para que no se parta con nombres de versión largos. */}
              <div className="grid grid-cols-[48%_1fr] gap-x-8 items-center max-desktop:grid-cols-[38%_1fr] max-desktop:gap-x-3">
                <div className="relative aspect-[16/9] row-span-2 max-desktop:row-span-1">
                  {imagen && (
                    <Image src={imagen} alt={`Toyota ${modelo.nombre}`} fill sizes="(max-width: 880px) 45vw, 360px" className="object-contain mix-blend-multiply" />
                  )}
                </div>
                <div className={`min-w-0 ${esCotizacion ? 'self-end max-desktop:self-center' : 'row-span-2 max-desktop:row-span-1'}`}>
                  <h2 className="text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-.01em] text-black leading-[1.15]">
                    {modelo.nombre}
                  </h2>
                  <div className="w-7 h-[2px] bg-toyota-red mt-2.5 mb-2" />
                  {/* La versión elegida va en negro y semibold (no en rojo: aquí el rojo marca errores y el botón Enviar).
                      "Desde", "Versión por definir" y la categoría quedan en gris: no son una versión elegida. */}
                  <p
                    className={`leading-[1.4] ${
                      esCotizacion && version
                        ? 'text-[clamp(17px,1.4vw,20px)] font-semibold text-black'
                        : 'text-[clamp(15px,1.2vw,18px)] text-[#555]'
                    }`}
                  >
                    {detalle}
                  </p>
                </div>
                {esCotizacion && (
                  <p className="self-start max-desktop:col-span-2 max-desktop:mt-3 whitespace-nowrap text-[clamp(22px,2.6vw,30px)] font-semibold text-black tracking-[-.01em] leading-[1.25]">
                    {pesos(version ? version.precio : modelo.precioDesde)}
                  </p>
                )}
              </div>
              {esCotizacion && <p className="mt-3 text-sm text-[#555] leading-[1.5]">{legalPrecios}</p>}
            </div>
          )}
        </div>

          <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
            <Campo id="c-modelo" texto="Modelo" error={errors.modelo?.message} ancho={!esCotizacion}>
              <select
                {...register('modelo', {
                  onChange: (e) => {
                    setValue('version', '')
                    const nuevo = modelos.find((m) => m.slug === e.target.value)
                    if (!tienePruebaDeManejo(nuevo)) setValue('quierePrueba', false)
                  },
                })}
                {...accesible('c-modelo', errors.modelo)}
              >
                <option value="" disabled>
                  Selecciona un modelo
                </option>
                {opciones.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.nombre}
                  </option>
                ))}
              </select>
            </Campo>
            {esCotizacion && (
              <Campo id="c-version" texto="Versión" error={errors.version?.message}>
                <select {...register('version')} {...accesible('c-version', errors.version)} disabled={!modelo}>
                  <option value="" disabled>
                    {modelo ? 'Selecciona una versión' : 'Primero elige un modelo'}
                  </option>
                  {modelo?.versiones?.map((v) => (
                    <option key={v.nombre} value={aSlug(v.nombre)}>
                      {v.nombre}
                    </option>
                  ))}
                  <option value={VERSION_SIN_DEFINIR}>Aún no lo sé, quiero asesoría</option>
                </select>
              </Campo>
            )}
          </div>
        {!esCotizacion && <p className="mt-3 text-sm text-[#555] leading-[1.5]">{avisoAuto}</p>}
      </fieldset>

        <DatosPersonales register={register} errors={errors} />

        <fieldset className={`border-t border-[#E8E8E8] pt-8 ${ofrecePrueba ? '' : 'hidden'}`}>
          {esCotizacion ? (
            <label htmlFor="c-quiere-prueba" className="flex items-center gap-3 cursor-pointer text-base font-semibold text-foreground">
              <input id="c-quiere-prueba" type="checkbox" {...register('quierePrueba')} className="w-5 h-5 shrink-0 accent-toyota-red" />
              También quiero una prueba de manejo
            </label>
          ) : (
            <p className={`${subtitulo} mb-5`}>Tu prueba de manejo</p>
          )}
          {pideCuando && (
            <div className={esCotizacion ? 'mt-5' : ''}>
              <div className="grid grid-cols-2 max-[560px]:grid-cols-1 gap-x-4 gap-y-5">
                <Campo id="c-cuando" texto="¿Cuándo te gustaría probarlo?" error={errors.cuando?.message}>
                  <select {...register('cuando')} {...accesible('c-cuando', errors.cuando)}>
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    {CUANDO_PRUEBA.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Campo>
                <Campo id="c-horario" texto="Horario" error={errors.horario?.message}>
                  <select {...register('horario')} {...accesible('c-horario', errors.horario)}>
                    <option value="" disabled>
                      Selecciona un horario
                    </option>
                    {HORARIOS_PRUEBA.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Campo>
              </div>
              {esCotizacion && <p className="mt-3 text-sm text-[#555] leading-[1.5]">{avisoAuto}</p>}
            </div>
          )}
        </fieldset>

        <PieEnvio privacidad={privacidad} enviado={enviado} />
    </form>
  )
}
