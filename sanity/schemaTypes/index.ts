import { type SchemaTypeDefinition } from 'sanity'

import { modeloType } from './modeloType'
import { paginaInicioType } from './paginaInicioType'
import { promocionType } from './promocionType'
import { configuracionType } from './configuracionType'
import { paginaFinanciamientoType } from './paginaFinanciamientoType'
import { paginaPreciosServicioType, tablaKilometradoType, tablaFrenosType } from './paginaPreciosServicioType'
import { paginaRefaccionesType } from './paginaRefaccionesType'
import { paginaSegurosType } from './paginaSegurosType'
import { paginaComonuevosType } from './paginaComonuevosType'
import { paginaContactoType } from './paginaContactoType'
import { paginaModelosType, paginaPromocionesType } from './paginasCortasType'
import { paginaAvisoClientesType } from './paginaAvisoClientesType'
import { paginaCitaServicioType } from './paginaCitaServicioType'
import { paginaPrivacidadType } from './paginaPrivacidadType'
import { paginaCotizacionType, paginaPruebaManejoType } from './paginasFormularioType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    modeloType,
    promocionType,
    configuracionType,
    paginaInicioType,
    paginaFinanciamientoType,
    tablaKilometradoType,
    tablaFrenosType,
    paginaPreciosServicioType,
    paginaRefaccionesType,
    paginaSegurosType,
    paginaComonuevosType,
    paginaContactoType,
    paginaModelosType,
    paginaPromocionesType,
    paginaAvisoClientesType,
    paginaCitaServicioType,
    paginaPrivacidadType,
    paginaCotizacionType,
    paginaPruebaManejoType,
  ],
}
