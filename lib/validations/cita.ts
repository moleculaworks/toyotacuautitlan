import { z } from 'zod'
import { comun } from './comun'

// Cita de servicio (Raúl, 12 nov y 4 dic 2026): bloque común, datos del Toyota y tipo de servicio. Sin fecha ni
// horario: un asesor contacta para asignarlos.
export const SERVICIOS_CITA = [
  'Mantenimiento kilometrado',
  'Afinación',
  'Diagnóstico de una falla',
  'Reparación general',
  'Garantía',
  'Hojalatería y pintura',
  'Estética con nanotecnología',
  'Acción de servicio (llamado a revisión)',
  'Otro',
] as const

// El taller atiende cualquier Toyota, también modelos que ya no se venden: por eso existe "Otro" en el modelo.
export const OTRO_MODELO = 'otro'
export const OTRO_SERVICIO = 'Otro'
export const ANIO_MINIMO = 2002

// Del año modelo siguiente al actual hacia atrás.
export const aniosDeCita = (anioActual: number) =>
  Array.from({ length: anioActual + 1 - ANIO_MINIMO + 1 }, (_, i) => String(anioActual + 1 - i))

export const citaSchema = z
  .object({
    ...comun,
    modeloOtro: z.string().trim().max(60).optional(),
    anio: z.string().min(1, 'Selecciona el año'),
    // Opcional: se aceptan comas y espacios ("45,000").
    kilometraje: z
      .string()
      .transform((v) => v.replace(/[\s,.]/g, ''))
      .pipe(z.string().regex(/^\d{0,7}$/, 'Escribe solo números'))
      .optional(),
    servicio: z.string().min(1, 'Selecciona el tipo de servicio'),
    servicioOtro: z.string().trim().max(120).optional(),
    valet: z.boolean().optional(),
  })
  .superRefine(
    (d, ctx) => {
      const falta = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message })
      if (d.modelo === OTRO_MODELO && !d.modeloOtro?.trim()) falta('modeloOtro', 'Escribe cuál es tu modelo')
      if (d.servicio === OTRO_SERVICIO && !d.servicioOtro?.trim()) falta('servicioOtro', 'Escribe qué servicio necesitas')
    },
    // Revisar aunque falten otros campos, para que todos los avisos salgan juntos al dar clic en "Enviar".
    { when: () => true },
  )

export type CitaEntrada = z.input<typeof citaSchema>
export type CitaData = z.output<typeof citaSchema>
