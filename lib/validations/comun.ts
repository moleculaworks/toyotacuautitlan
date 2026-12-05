import { z } from 'zod'

// Bloque común de los formularios de solicitud: nombre, apellidos, teléfono, correo y forma de contacto (Raúl, 12 nov y
// 2 dic 2026). Lo usan Cotización, Prueba de manejo y Cita de servicio, que además piden el modelo.
const nombre = (mensaje: string) => z.string().trim().min(2, mensaje).max(60)

export const FORMAS_CONTACTO = ['Teléfono', 'Email', 'WhatsApp'] as const

export const comun = {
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

// Lo que escribe la persona en el bloque "Tus datos".
export type DatosComunes = {
  nombre: string
  apellidoPaterno: string
  apellidoMaterno: string
  telefono: string
  email: string
  formaContacto: (typeof FORMAS_CONTACTO)[number]
}
