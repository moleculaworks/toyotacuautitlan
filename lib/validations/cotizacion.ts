import { z } from 'zod'

// Campos de las dos puertas del mismo formulario (Raúl, 12 nov y 2 dic 2026): Cotización y Prueba de manejo comparten el
// bloque común (nombre, apellidos, teléfono, correo y forma de contacto) y el modelo.
const nombre = (mensaje: string) => z.string().trim().min(2, mensaje).max(60)

export const FORMAS_CONTACTO = ['Teléfono', 'Email', 'WhatsApp'] as const
export const CUANDO_PRUEBA = ['Lo más pronto posible', 'La próxima semana', 'En 15 días'] as const
export const HORARIOS_PRUEBA = ['Mañana', 'Mediodía', 'Tarde'] as const
// Valor de la opción "Aún no lo sé, quiero asesoría" de la versión.
export const VERSION_SIN_DEFINIR = 'no-se'

const comun = {
  nombre: nombre('Escribe tu nombre'),
  apellidoPaterno: nombre('Escribe tu apellido paterno'),
  apellidoMaterno: nombre('Escribe tu apellido materno'),
  telefono: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .pipe(z.string().regex(/^\d{10}$/, 'Escribe los 10 dígitos de tu teléfono')),
  email: z.string().trim().pipe(z.email('Escribe un correo válido')),
  formaContacto: z.enum(FORMAS_CONTACTO, { message: 'Elige cómo prefieres que te contactemos' }),
  modelo: z.string().min(1, 'Selecciona un modelo'),
  origen: z.string().max(80).optional(),
}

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
    .superRefine((d, ctx) => {
      const falta = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message })
      if (tipo === 'cotizacion' && !d.version) falta('version', 'Selecciona una versión')
      if (tipo === 'prueba' || d.quierePrueba) {
        if (!d.cuando) falta('cuando', 'Elige cuándo te gustaría probarlo')
        if (!d.horario) falta('horario', 'Elige un horario')
      }
    })

export const cotizacionSchema = solicitudSchema('cotizacion')

export type SolicitudEntrada = z.input<ReturnType<typeof solicitudSchema>>
export type SolicitudData = z.output<ReturnType<typeof solicitudSchema>>
