import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Toyota Cuautitlán')
    .items([
      S.documentTypeListItem('modelo').title('Modelos'),
      S.documentTypeListItem('promocion').title('Promociones'),
      S.divider(),
      // Páginas de sección: un solo documento por página (sin lista, no se pueden duplicar)
      S.listItem()
        .title('Página: Inicio')
        .id('paginaInicio')
        .child(S.document().schemaType('paginaInicio').documentId('paginaInicio')),
      S.listItem()
        .title('Página: Modelos (catálogo)')
        .id('paginaModelos')
        .child(S.document().schemaType('paginaModelos').documentId('paginaModelos')),
      S.listItem()
        .title('Página: Aviso a clientes')
        .id('paginaAvisoClientes')
        .child(S.document().schemaType('paginaAvisoClientes').documentId('paginaAvisoClientes')),
      S.listItem()
        .title('Página: Promociones')
        .id('paginaPromociones')
        .child(S.document().schemaType('paginaPromociones').documentId('paginaPromociones')),
      S.listItem()
        .title('Página: Financiamiento')
        .id('paginaFinanciamiento')
        .child(S.document().schemaType('paginaFinanciamiento').documentId('paginaFinanciamiento')),
      S.listItem()
        .title('Página: Precios de servicio')
        .id('paginaPreciosServicio')
        .child(S.document().schemaType('paginaPreciosServicio').documentId('paginaPreciosServicio')),
      S.listItem()
        .title('Página: Refacciones')
        .id('paginaRefacciones')
        .child(S.document().schemaType('paginaRefacciones').documentId('paginaRefacciones')),
      S.listItem()
        .title('Página: Seguros')
        .id('paginaSeguros')
        .child(S.document().schemaType('paginaSeguros').documentId('paginaSeguros')),
      S.listItem()
        .title('Página: Comonuevos')
        .id('paginaComonuevos')
        .child(S.document().schemaType('paginaComonuevos').documentId('paginaComonuevos')),
      S.listItem()
        .title('Página: Contacto')
        .id('paginaContacto')
        .child(S.document().schemaType('paginaContacto').documentId('paginaContacto')),
      S.listItem()
        .title('Página: Cotización')
        .id('paginaCotizacion')
        .child(S.document().schemaType('paginaCotizacion').documentId('paginaCotizacion')),
      S.listItem()
        .title('Página: Prueba de manejo')
        .id('paginaPruebaManejo')
        .child(S.document().schemaType('paginaPruebaManejo').documentId('paginaPruebaManejo')),
      S.listItem()
        .title('Página: Cita de servicio')
        .id('paginaCitaServicio')
        .child(S.document().schemaType('paginaCitaServicio').documentId('paginaCitaServicio')),
      S.listItem()
        .title('Página: Aviso de privacidad')
        .id('paginaPrivacidad')
        .child(S.document().schemaType('paginaPrivacidad').documentId('paginaPrivacidad')),
      S.divider(),
      S.listItem()
        .title('Configuración del sitio')
        .id('configuracion')
        .child(S.document().schemaType('configuracion').documentId('configuracion')),
    ])
