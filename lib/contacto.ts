import type { Configuracion } from '@/types'

// Datos de contacto DEFINITIVOS del sitio (10 nov 2026). La fuente es el documento "Configuración del sitio"
// de Sanity; los valores de abajo son el respaldo si el documento no existe o un campo está vacío, para que
// el menú nunca se quede sin teléfono. Horario, correo, extensiones y otros números siguen en revisión y
// todavía no viven aquí. Las páginas de muestra (Contacto, Cotización, Cita de servicio) NO se conectan a
// esto a propósito: no son definitivas.
const RESPALDO = {
  telefono: '5558706655',
  whatsappVentas: '5536728897',
  whatsappServicio: '5545844859',
  direccion:
    'Autopista México – Querétaro Km. 37.5\nEsq. Calzada de Guadalupe Col. Fracc. Industrial Cuamatla, Cuautitlán Izcalli, México. C.P. 54730',
  // Redes sociales oficiales (21 nov 2026), las que dio Raúl. Se editan en "Configuración del sitio".
  facebookUrl: 'https://www.facebook.com/ToyotaCuautitlan',
  instagramUrl: 'https://www.instagram.com/ToyotaCuautitlan',
  tiktokUrl: 'https://www.tiktok.com/@toyotacuautitlan',
}

// "5512345678" -> "55 1234 5678"
export const formatoTelefono = (n: string) => `${n.slice(0, 2)} ${n.slice(2, 6)} ${n.slice(6)}`

export type DatosContacto = {
  telefono: string
  telefonoHref: string
  whatsappVentas: string
  whatsappVentasHref: string
  whatsappServicio: string
  whatsappServicioHref: string
  direccion: string
  redes: { facebook: string; instagram: string; tiktok: string }
}

const valido = (n?: string) => (n && /^\d{10}$/.test(n) ? n : undefined)
// Solo se aceptan direcciones https; cualquier otra cosa en el campo usa el respaldo.
const urlValida = (u?: string) => (u && /^https:\/\/\S+$/.test(u.trim()) ? u.trim() : undefined)

export function datosContacto(c: Configuracion | null | undefined): DatosContacto {
  const telefono = valido(c?.telefono) ?? RESPALDO.telefono
  const whatsappVentas = valido(c?.whatsappVentas) ?? RESPALDO.whatsappVentas
  const whatsappServicio = valido(c?.whatsappServicio) ?? RESPALDO.whatsappServicio
  return {
    telefono,
    telefonoHref: `tel:${telefono}`,
    whatsappVentas,
    whatsappVentasHref: `https://wa.me/52${whatsappVentas}`,
    whatsappServicio,
    whatsappServicioHref: `https://wa.me/52${whatsappServicio}`,
    direccion: c?.direccion?.trim() || RESPALDO.direccion,
    redes: {
      facebook: urlValida(c?.facebookUrl) ?? RESPALDO.facebookUrl,
      instagram: urlValida(c?.instagramUrl) ?? RESPALDO.instagramUrl,
      tiktok: urlValida(c?.tiktokUrl) ?? RESPALDO.tiktokUrl,
    },
  }
}

// ---- Directorio por departamento (2 dic 2026) ----
// Los teléfonos, extensiones, WhatsApp y horarios de cada área viven en UN solo lugar: el documento "Página: Contacto"
// (Directorio). La tarjeta de Contacto y los contactos de Seguros, Comonuevos y Refacciones salen de ahí, para que
// nunca digan cosas distintas. Un área sin teléfono propio usa el general de "Configuración del sitio".
export type LineaHorario = { _key: string; dias: string; horas: string }
export type GrupoHorario = { _key: string; titulo?: string; lineas: LineaHorario[] }
export type Departamento = {
  _key: string
  nombre: string
  descripcion?: string // frase corta; hoy solo la usa la tarjeta ancha de Atención a clientes
  telefonoPropio?: string
  extensiones?: string[]
  extension?: string // campo anterior (una sola extensión); se lee si `extensiones` está vacío
  canalWhatsapp?: 'ninguno' | 'ventas' | 'servicio' | 'propio'
  whatsappPropio?: string
  horarios?: GrupoHorario[]
}

export type ContactoDepartamento = { telefono: string; extensiones: string[]; whatsapp?: string }

export function contactoDeDepartamento(dep: Departamento | undefined, d: DatosContacto): ContactoDepartamento {
  const lista = dep?.extensiones?.length ? dep.extensiones : dep?.extension ? [dep.extension] : []
  const whatsapp =
    dep?.canalWhatsapp === 'ventas'
      ? d.whatsappVentas
      : dep?.canalWhatsapp === 'servicio'
        ? d.whatsappServicio
        : dep?.canalWhatsapp === 'propio'
          ? valido(dep.whatsappPropio)
          : undefined
  return {
    telefono: valido(dep?.telefonoPropio) ?? d.telefono,
    extensiones: lista.filter((e) => /^\d{2,6}$/.test(e)),
    whatsapp,
  }
}

// Las páginas de Seguros, Comonuevos, Refacciones, Contacto (Atención a clientes) y Aviso a clientes buscan su área por la clave de la tarjeta (`_key`): no borrar
// ni recrear esas tarjetas en el Studio, solo editarlas.
export const departamentoPorClave = (deps: Departamento[] | undefined | null, clave: string) =>
  deps?.find((x) => x._key === clave)

// Tarjeta de Servicio donde solo importan las citas (Aviso a clientes y Cita de servicio, 4 dic 2026): deja el horario de
// citas, sin subtítulo. En Contacto siguen los dos horarios (citas y taller). Si el grupo se recrea en el Studio, se toma el
// primero.
export function soloHorarioDeCitas(dep: Departamento | undefined): Departamento | undefined {
  if (!dep?.horarios?.length) return dep
  const citas = dep.horarios.find((g) => g._key === 'servicio-citas') ?? dep.horarios[0]
  return { ...dep, horarios: [{ ...citas, titulo: undefined }] }
}
