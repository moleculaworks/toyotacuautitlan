import { z } from 'zod'
import { comun } from './comun'

// Campos de las dos puertas del mismo formulario (Raúl, 12 nov y 2 dic 2026): Cotización y Prueba de manejo comparten el
// bloque común (./comun.ts) y el modelo.
export const CUANDO_PRUEBA = ['Lo más pronto posible', 'La próxima semana', 'En 15 días'] as const
export const HORARIOS_PRUEBA = ['Mañana', 'Mediodía', 'Tarde'] as const
// Valor de la opción "Aún no lo sé, quiero asesoría" de la versión.
export const VERSION_SIN_DEFINIR = 'no-se'

// Un solo objeto para las dos puertas; las reglas que cambian se revisan según `tipo`.
export const solicitudSchema = (tipo: 'cotizacion' | 'prueba') =>
  z
    .object({
      ...comun,
      version: z.string().optional(),
      quierePrueba: z.boolean().optional(),
      cuando: z.string().optional(),
      horario: z.string().optional(),
    })
    .superRefine(
      (d, ctx) => {
        const falta = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message })
        if (tipo === 'cotizacion' && !d.version) falta('version', 'Selecciona una versión')
        if (tipo === 'prueba' || d.quierePrueba) {
          if (!d.cuando) falta('cuando', 'Elige cuándo te gustaría probarlo')
          if (!d.horario) falta('horario', 'Elige un horario')
        }
      },
      // Revisar aunque falten otros campos, para que todos los avisos salgan juntos al dar clic en "Enviar".
      { when: () => true },
    )

export type SolicitudEntrada = z.input<ReturnType<typeof solicitudSchema>>
export type SolicitudData = z.output<ReturnType<typeof solicitudSchema>>
