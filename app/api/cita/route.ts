import { NextResponse } from 'next/server'
import { citaSchema } from '@/lib/validations/cita'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    citaSchema.parse(body)

    // Muestra: valida pero todavía no envía ni guarda nada. NO escribir los datos en los registros del servidor
    // (nombre, teléfono y correo quedarían a la vista en Vercel). Pendiente: destino de los envíos.

    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
  }
}
