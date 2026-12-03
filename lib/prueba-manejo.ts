// Los modelos sin auto de prueba se marcan en Sanity (cada modelo, "Sin prueba de manejo"; 2 dic 2026). No se ofrecen
// en la lista de Prueba de manejo, en la casilla de Cotización ni con el botón "Manéjalo".
export const tienePruebaDeManejo = (modelo?: { sinPruebaManejo?: boolean }) => !modelo?.sinPruebaManejo
