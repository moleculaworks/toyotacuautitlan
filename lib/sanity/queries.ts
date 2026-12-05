import type { PortableTextBlock } from '@portabletext/react'
import { client } from './client'
import { groq } from 'next-sanity'
import type { Modelo } from '@/types'

// Modelos
// Ordenados por precio de menor a mayor (acordado 9 nov 2026, igual que el menú de
// toyota.mx): lo usan el mega-menú de escritorio, el acordeón móvil y el catálogo
// /modelos, que filtran por categoría sin cambiar este orden. `nombre` desempata.
// El campo `orden` de Sanity ya no manda aquí (valía 99 o vacío en los 24 modelos).
export async function getModelos() {
  return client.fetch(groq`
    *[_type == "modelo"] | order(precioDesde asc, nombre asc) {
      _id, nombre, slug, categoria, esHibridoElectrico, precioDesde, descripcionCorta, destacado,
      imagenTarjeta { asset->{ url, metadata { lqip } } }
    }
  `)
}

// Página de Inicio (documento "Página: Inicio"). De la portada solo salen las diapositivas con sus dos imágenes.
export async function getPaginaInicio() {
  return client.fetch(groq`
    *[_type == "paginaInicio" && _id == "paginaInicio"][0] {
      "portada": portada[defined(imagenDesktop.asset) && defined(imagenMobile.asset)] {
        _key, alt, enlace,
        "desktop": imagenDesktop.asset->url,
        "mobile": imagenMobile.asset->url
      },
      bienvenidaTitulo, bienvenidaDestacado, bienvenidaTexto,
      modelosTitulo,
      franjaTitulo,
      planesTitulo, planesTexto, "planesImagen": planesImagen.asset->url,
      servicioTitulo, servicioTexto, "servicioImagen": servicioImagen.asset->url,
      comonuevosTitulo, comonuevosTexto, "comonuevosImagen": comonuevosImagen.asset->url,
      resenasTitulo,
      seoDescripcion, noIndex, seoImagen { asset->{ url } }
    }
  `)
}

// Formulario de cotización: modelos con sus versiones y precios (orden alfabético en la página).
export async function getModelosCotizacion() {
  return client.fetch(groq`
    *[_type == "modelo"] {
      nombre, "slug": slug.current, categoria, sinPruebaManejo, precioDesde,
      "imagen": imagenTarjeta.asset->url,
      "versiones": versiones[] { nombre, precio, "imagen": imagen.asset->url }
    }
  `)
}

// Modelos para la sección "Modelos similares" al final de una página de modelo
// (acordado 9 nov 2026). Primero los de la misma categoría, del más cercano en
// precio al que se está viendo; si la categoría no alcanza para `limite`
// (ej. Gazoo Racing solo tiene 2 modelos), se completa con los de otras
// categorías, también por cercanía de precio. Nunca incluye el modelo actual.
// Se muestran de menor a mayor precio. El campo `orden` de Sanity ya no interviene.
export async function getModelosSimilares(slugActual: string, limite = 3) {
  const todos: Modelo[] = await client.fetch(groq`
    *[_type == "modelo"] {
      _id, nombre, slug, categoria, precioDesde, descripcionCorta,
      imagenTarjeta { asset->{ url, metadata { lqip } } }
    }
  `)

  const actual = todos.find((m) => m.slug.current === slugActual)
  if (!actual) return []

  const distancia = (m: Modelo) =>
    Math.abs((m.precioDesde ?? 0) - (actual.precioDesde ?? 0))
  const porCercania = (a: Modelo, b: Modelo) =>
    distancia(a) - distancia(b)

  const otros = todos.filter((m) => m.slug.current !== slugActual)
  const mismaCategoria = otros.filter((m) => m.categoria === actual.categoria).sort(porCercania)
  const restoDeCategorias = otros.filter((m) => m.categoria !== actual.categoria).sort(porCercania)

  return [...mismaCategoria, ...restoDeCategorias]
    .slice(0, limite)
    .sort((a, b) => (a.precioDesde ?? 0) - (b.precioDesde ?? 0))
}

export async function getModeloBySlug(slug: string) {
  return client.fetch(groq`
    *[_type == "modelo" && slug.current == $slug][0] {
      _id, nombre, slug, categoria, sinPruebaManejo, anio, precioDesde, descripcion,
      descripcionCorta, caracteristicas, heroSubtitulo,
      imagenTarjeta { asset->{ url, metadata { lqip } } },
      versiones[] {
        nombre, precio, caracteristicas,
        imagen { asset->{ url, metadata { lqip } } }
      },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      imagenDestacado { asset->{ url } },
      imagenRendimiento { asset->{ url } },
      coloresExterior[] {
        label, hex, hexSecundario, necesitaBorde,
        imagenes360[] { asset->{ url } }
      },
      galeriaExteriorDetalle[] { asset->{ url, metadata { lqip } } },
      galeriaInteriorDetalle[] { asset->{ url, metadata { lqip } } },
      versionesTexto,
      disenoTitulo, disenoTexto,
      destacadoEyebrow, destacadoTitulo, destacadoTexto,
      seguridadTitulo, seguridadTexto, seguridadItems,
      galeriaTitulo, galeriaTexto,
      rendimientoEyebrow, rendimientoTitulo, rendimientoTexto,
      rendimientoColumnaTitulo,
      rendimientoFilas[] { transmision, detalle, valor, unidad },
      fichasTecnicas[] { nombre, "url": archivo.asset->url },
      seoTitulo, seoDescripcion, noIndex
    }
  `, { slug })
}

// Promociones
export async function getPromociones() {
  return client.fetch(groq`
    *[_type == "promocion" && activa == true] | order(_createdAt desc) {
      _id, titulo, slug, descripcion, etiqueta, vigenciaHasta, destacada,
      imagen { asset->{ url, metadata { lqip, dimensions { width, height } } } },
      modelo->{ nombre, slug }
    }
  `)
}

export async function getPromocionesDestacadas() {
  return client.fetch(groq`
    *[_type == "promocion" && activa == true && destacada == true] | order(_createdAt desc) [0...3] {
      _id, titulo, slug, descripcion, etiqueta, vigenciaHasta,
      imagen { asset->{ url, metadata { lqip } } },
      modelo->{ nombre, slug }
    }
  `)
}

// Configuración
// Configuración del sitio (documento único, id fijo: configuracion). Solo datos de contacto definitivos.
export async function getConfiguracion() {
  return client.fetch(groq`
    *[_id == "configuracion"][0] {
      telefono, whatsappVentas, whatsappServicio, direccion,
      facebookUrl, instagramUrl, tiktokUrl,
      legalPreciosModelo, legalRendimiento, legalPromociones,
      privacidadAntes, privacidadEnlace, privacidadUrl,
      barraAvisoActiva, barraAvisoDestacado, barraAvisoTexto, barraAvisoUrl,
      modeloCtaIntermedioTitulo, modeloCtaIntermedioApoyo, modeloCtaFinalTitulo, modeloCtaFinalApoyo,
      modeloBotonCotizar, modeloVersionesTitulo, modeloVersionesFicha, modeloSimilaresTitulo
    }
  `)
}

// Página de sección /financiamiento (documento único, id fijo: paginaFinanciamiento)
export async function getPaginaFinanciamiento() {
  return client.fetch(groq`
    *[_type == "paginaFinanciamiento" && _id == "paginaFinanciamiento"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      planesTitulo, planesDestacado, planesTexto,
      planes[] { _key, titulo, descripcion, detalles, imagenAlt, imagen { asset->{ url } } },
      arrendamientosTitulo, arrendamientosDestacado, arrendamientosTexto,
      arrendamientos[] { _key, titulo, descripcion, detalles, imagenAlt, imagen { asset->{ url } } },
      beneficiosTitulo,
      beneficios[] { _key, titulo, texto, icono },
      franjaTitulo, franjaApoyo, franjaBoton
    }
  `)
}

// Proyección de una tabla de servicio (kilometrado o frenos); se usa en los bloques y en sus modelos.
const tablaServicioProy = `
  _key, _type, titulo, detalle,
  encabezadoPrimera,
  filas[] { _key, intervalo, detalle, precio, precioTexto },
  tarjetas[] { _key, modelos, detalle, anchoDoble, cuatroRuedas, delanteras, traseras },
  notas
`

export async function getPaginaPreciosServicio() {
  return client.fetch(groq`
    *[_type == "paginaPreciosServicio" && _id == "paginaPreciosServicio"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, introAcceso, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      franjaMedioTitulo, franjaMedioApoyo, franjaFinalTitulo, franjaFinalApoyo, franjaBoton,
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      bloques[] {
        _key, titulo, acceso, texto, vigencia, notas,
        tablas[] { ${tablaServicioProy} },
        modelos[] { _key, titulo, detalle, tablas[] { ${tablaServicioProy} } }
      },
      notasGenerales
    }
  `)
}

type PaginaSeo = { seoDescripcion?: string; noIndex?: boolean; seoImagen?: { asset?: { url?: string } } }

// Páginas con solo la descripción para Google editable (documentos únicos, ver sanity/schemaTypes/paginasCortasType.ts)
export async function getPaginaModelos(): Promise<PaginaSeo | null> {
  return client.fetch(groq`*[_type == "paginaModelos" && _id == "paginaModelos"][0] { seoDescripcion, noIndex, seoImagen { asset->{ url } } }`)
}

export async function getPaginaPromociones(): Promise<(PaginaSeo & Record<string, unknown>) | null> {
  return client.fetch(groq`*[_type == "paginaPromociones" && _id == "paginaPromociones"][0] {
    titulo, apoyo, sinPromoTexto, sinPromoBoton, botonInteres, formTitulo, formApoyo,
    seoDescripcion, noIndex, seoImagen { asset->{ url } }
  }`)
}

// Páginas con formulario: además llevan la foto del encabezado (ver sanity/schemaTypes/camposFoto.ts).
type PaginaConFoto = PaginaSeo & {
  heroDesktop?: { asset?: { url?: string } }
  heroMobile?: { asset?: { url?: string } }
} & Record<string, unknown>

// /cotizacion y /prueba-de-manejo: id 'paginaCotizacion' o 'paginaPruebaManejo' (documentos únicos).
export async function getPaginaFormulario(
  id: 'paginaCotizacion' | 'paginaPruebaManejo',
): Promise<PaginaConFoto | null> {
  return client.fetch(
    groq`*[_id == $id][0] { titulo, introDestacado, intro, avisoAuto, heroDesktop { asset->{ url } }, heroMobile { asset->{ url } }, seoDescripcion, noIndex, seoImagen { asset->{ url } } }`,
    { id },
  )
}

export async function getPaginaPrivacidad(): Promise<(PaginaSeo & Record<string, unknown> & { contenido?: PortableTextBlock[] }) | null> {
  return client.fetch(groq`*[_type == "paginaPrivacidad" && _id == "paginaPrivacidad"][0] {
    titulo, razonSocial, contenido, seoDescripcion, noIndex, seoImagen { asset->{ url } }
  }`)
}

export async function getPaginaCitaServicio(): Promise<PaginaConFoto | null> {
  return client.fetch(groq`*[_type == "paginaCitaServicio" && _id == "paginaCitaServicio"][0] {
    titulo, introDestacado, intro, formularioTexto, serviciosTitulo, servicios,
    heroDesktop { asset->{ url } }, heroMobile { asset->{ url } },
    seoDescripcion, noIndex, seoImagen { asset->{ url } }
  }`)
}

export async function getPaginaAvisoClientes() {
  return client.fetch(groq`
    *[_type == "paginaAvisoClientes" && _id == "paginaAvisoClientes"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro,
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      consejosTitulo,
      consejos[] { _key, titulo, texto, icono },
      canalesTitulo, canalesTexto,
      pagoTitulo, pagoAviso, pagoRazonSocial, pagoBanco, pagoRfc, pagoCuenta, pagoClabe, pagoVerificadoEl, pagoNota,
      seoDescripcion, noIndex, seoImagen { asset->{ url } }
    }
  `)
}

export async function getPaginaRefacciones() {
  return client.fetch(groq`
    *[_type == "paginaRefacciones" && _id == "paginaRefacciones"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      contactoTitulo, contactoTexto, entregaTitulo, entregaTexto,
      ventajasTitulo,
      ventajas[] { _key, titulo, texto, icono }
    }
  `)
}

export async function getPaginaSeguros() {
  return client.fetch(groq`
    *[_type == "paginaSeguros" && _id == "paginaSeguros"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      ventajasTitulo,
      ventajas[] { _key, titulo, texto, icono },
      coberturasTitulo,
      grupos[] { _key, titulo, coberturas[] { _key, titulo, texto } },
      coberturasNota,
      cierreTitulo, cierreTexto
    }
  `)
}

export async function getPaginaComonuevos() {
  return client.fetch(groq`
    *[_type == "paginaComonuevos" && _id == "paginaComonuevos"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      ventajasTitulo,
      ventajas[] { _key, titulo, texto, imagenAlt, imagen { asset->{ url } } },
      requisitosTitulo,
      requisitos[] { _key, titulo, texto, icono },
      inspeccionTitulo, inspeccionTexto,
      inspeccionGrupos[] { _key, titulo, puntos[] { _key, titulo, texto } },
      cierreTitulo, cierreTexto
    }
  `)
}

export async function getPaginaContacto() {
  return client.fetch(groq`
    *[_type == "paginaContacto" && _id == "paginaContacto"][0] {
      heroTitulo, heroSubtitulo, heroAlt, introDestacado, intro, seoDescripcion, noIndex, seoImagen { asset->{ url } },
      heroDesktop { asset->{ url } },
      heroMobile { asset->{ url } },
      ubicacionTitulo, ubicacionNombre, mapaIncrustado, googleMapsEnlace, wazeEnlace,
      directorioTitulo, directorioTexto,
      departamentos[] {
        _key, nombre, descripcion, telefonoPropio, extensiones, extension, canalWhatsapp, whatsappPropio,
        horarios[] { _key, titulo, lineas[] { _key, dias, horas } }
      }
    }
  `)
}
