export interface Modelo {
  _id: string
  nombre: string
  slug: { current: string }
  categoria:
    | 'Sedanes & Hatchbacks'
    | "Suv's & Minivans"
    | "Pickup's & Comerciales"
    | 'Toyota Gazoo Racing'
  esHibridoElectrico?: boolean
  precioDesde: number
  descripcionCorta?: string
  descripcion?: unknown[]
  caracteristicas?: { icono?: string; titulo: string; valor: string }[]
  destacado?: boolean
  imagenTarjeta?: { asset: { url: string; metadata: { lqip: string } } }
  seoTitulo?: string
  seoDescripcion?: string
}

export interface Promocion {
  _id: string
  titulo: string
  slug: { current: string }
  descripcion: string
  etiqueta?: string
  vigenciaHasta?: string
  activa: boolean
  destacada?: boolean
  imagen?: { asset: { url: string; metadata: { lqip: string; dimensions?: { width: number; height: number } } } }
  modelo?: { nombre: string; slug: { current: string } }
}

export interface Configuracion {
  telefono?: string
  whatsappVentas?: string
  whatsappServicio?: string
  direccion?: string
  facebookUrl?: string
  instagramUrl?: string
  tiktokUrl?: string
}
