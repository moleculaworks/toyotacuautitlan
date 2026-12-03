export const CATEGORIAS = [
  { value: 'todos', label: 'Todos' },
  { value: 'Sedanes & Hatchbacks', label: 'Sedanes & Hatchbacks' },
  { value: "Suv's & Minivans", label: "Suv's & Minivans" },
  { value: "Pickup's & Comerciales", label: "Pickup's & Comerciales" },
  { value: 'Toyota Gazoo Racing', label: 'Toyota Gazoo Racing' },
  { value: 'Híbridos Eléctricos (HEV y PHEV)', label: 'Híbridos Eléctricos (HEV y PHEV)' },
] as const

// La agencia no tiene autos de prueba de la línea Gazoo Racing (GR Yaris y GR Corolla; Raúl, 2 dic 2026): no se
// ofrecen en Prueba de manejo, en la casilla de Cotización ni con el botón "Manéjalo".
export const tienePruebaDeManejo = (categoria?: string) => categoria !== 'Toyota Gazoo Racing'
