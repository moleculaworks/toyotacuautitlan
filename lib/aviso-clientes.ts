import { conRespaldo } from '@/lib/textos'

// Textos de la página /aviso-clientes (21 nov 2026). Se editan en Sanity ("Página: Aviso a clientes"); estos son el
// respaldo si un campo está vacío o el documento no existe. NO incluye datos bancarios: razón social, banco, RFC,
// cuenta y CLABE viven solo en Sanity (son datos sensibles para el fraude y deben tener un solo lugar para editarse).
// Sin guion largo (—) en ningún texto, ver SISTEMA-DE-DISENO.md sección 6.

export const TEXTOS_AVISO = {
  heroTitulo: 'Aviso a clientes',
  heroSubtitulo: 'Conoce nuestros canales\noficiales y protege tus pagos.',
  heroAlt: 'Toyota Cuautitlán, aviso a clientes',
  introDestacado: 'Estamos contigo cuidando tu seguridad.',
  intro:
    'Se han detectado intentos de fraude en los que algunas personas se hacen pasar por Toyota Cuautitlán para solicitar pagos a cuentas no oficiales. Aquí encuentras los canales y datos de pago oficiales de la agencia.',
  consejosTitulo: 'Para que siempre estés protegido',
  canalesTitulo: 'Conoce nuestros canales oficiales de comunicación',
  canalesTexto: 'Cualquier sitio web, perfil o número que no esté publicado en este sitio podría ser fraudulento.',
  pagoTitulo: 'Realiza tus pagos únicamente a la cuenta oficial',
  pagoAviso: 'No deposites a cuentas enviadas por llamadas o mensajes no verificados.',
  pagoNota: 'Verifica siempre nuestros canales antes de compartir cualquier información.',
  seoDescripcion:
    'Conoce los canales y la cuenta de pago oficiales de Toyota Cuautitlán y evita fraudes por suplantación de identidad.',
}

export type Consejo = { _key: string; titulo: string; texto: string; icono?: string }

// Tres consejos, como en la sección del sitio anterior (los otros dos que se probaron repetían lo mismo). Los íconos son
// los más cercanos de la familia mientras se dibujan los propios de esta página (pagos, verificar y ayuda).
export const CONSEJOS: Consejo[] = [
  { _key: 'pagar', titulo: 'Paga solo a la cuenta oficial', texto: 'Realiza tus pagos únicamente a nuestras cuentas oficiales.', icono: 'confianza' },
  { _key: 'verificar', titulo: 'Verifica con nosotros', texto: 'Verifica cualquier información directamente con nosotros.', icono: 'seguridad' },
  { _key: 'preguntar', titulo: 'Ante cualquier duda, pregúntanos', texto: 'Estamos para ayudarte.', icono: 'atencion' },
]

// Barra de aviso (22 nov 2026): franja negra y delgada bajo el menú, en todo el sitio, toda clicable hacia /aviso-clientes. No es fija:
// se va con el scroll. Se edita en Sanity ("Configuración del sitio" > "Barra de aviso"); estos son el respaldo.
// Si el interruptor nunca se ha tocado, la barra se muestra (solo un "apagado" explícito la quita).
export const TEXTOS_BARRA_AVISO = {
  barraAvisoDestacado: 'Aviso importante',
  barraAvisoTexto: 'Nuestros canales oficiales',
  barraAvisoUrl: '/aviso-clientes',
}

export function barraAviso(c: Record<string, unknown> | null | undefined) {
  return { activa: c?.barraAvisoActiva !== false, ...conRespaldo(TEXTOS_BARRA_AVISO, c) }
}

export const textosAviso = (p: Record<string, unknown> | null | undefined) => conRespaldo(TEXTOS_AVISO, p)


// "https://www.instagram.com/ToyotaCuautitlan" -> "@ToyotaCuautitlan"; TikTok ya trae la @; Facebook va sin ella.
export function usuarioDeRed(url: string, ponerArroba: boolean) {
  const ultimo = url.replace(/\/+$/, '').split('/').pop() ?? url
  return ponerArroba && !ultimo.startsWith('@') ? `@${ultimo}` : ultimo
}

export const fechaLarga = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
