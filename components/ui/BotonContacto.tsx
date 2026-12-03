import Button from '@/components/ui/Button'
import HighlightIcon from '@/components/ui/HighlightIcon'
import { formatoTelefono } from '@/lib/contacto'

// Botón de contacto (13 nov 2026): el ícono (teléfono o WhatsApp) y el número SON el botón, de contorno, sin
// verbo ("Llamar", "Escribir por WhatsApp"). Lo usan Refacciones, Contacto, Seguros y Comonuevos, para que el
// mismo canal se vea y se comporte igual en todas las páginas.
// - Teléfono: `tel:` con el número y, si hay extensiones, dos comas y la PRIMERA (cada coma es una pausa de unos 2 s:
//   el teléfono marca el número, espera a que el conmutador conteste y teclea la extensión). Un enlace solo puede
//   marcar una extensión, así que las demás se muestran como texto debajo del botón ("También Ext. 3002 y 3003", 2 dic
//   2026). Sin extensión, solo marca el número. Ajustar a 1 o 3 comas tras probar con el conmutador real desde un
//   iPhone y un Android; antes del lanzamiento hay que probar las extensiones reales, porque se teclean solas.
// - WhatsApp: `wa.me` con la lada 52, en pestaña nueva.
// - Contorno porque el ícono es rojo y no se vería sobre un botón rojo.
// - El número va a 18 a 20 px, un poco arriba del texto de la descripción (probados 16, 32, 23: 16 se veía chico y
//   23 y 32 grandes; excepción a la regla de botones de 14 o 16 px porque aquí el número es el contenido);
//   la extensión va más pequeña y en peso normal para que quepa en pantallas de 360 px.
// - Lectores de pantalla: el texto visible y el ícono se ocultan y se lee una frase completa con el número,
//   la extensión y, si se pasa, el departamento.

const PAUSAS = ',,'

// ["3002", "3003"] -> "3002 y 3003"; ["1", "2", "3"] -> "1, 2 y 3"
const unir = (l: string[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`)

type Props = {
  tipo: 'telefono' | 'whatsapp'
  numero: string // 10 dígitos, sin espacios
  extensiones?: string[] // solo para teléfono; el botón marca la primera
  accion: string // verbo para lectores de pantalla, p. ej. "Llamar" o "Escribir por WhatsApp"
  contexto?: string // p. ej. el departamento: "Ventas"
}

export default function BotonContacto({ tipo, numero, extensiones = [], accion, contexto }: Props) {
  const whatsapp = tipo === 'whatsapp'
  const [primera, ...resto] = whatsapp ? [] : extensiones
  const href = whatsapp ? `https://wa.me/52${numero}` : `tel:${numero}${primera ? `${PAUSAS}${primera}` : ''}`
  const formato = formatoTelefono(numero)
  const frase = `${accion} al número ${formato}${primera ? `, extensión ${primera}` : ''}${contexto ? `, de ${contexto}` : ''}`

  return (
    <>
      <Button
        href={href}
        external={whatsapp}
        variant="secondary"
        icon={
          <span aria-hidden="true" className="flex">
            <HighlightIcon nombre={tipo} />
          </span>
        }
        iconPosition="left"
        className="w-full gap-3 text-center text-base py-2.5"
      >
        <span aria-hidden="true" className="flex items-baseline gap-2">
          <span className="text-[clamp(18px,1.4vw,20px)] leading-[1.1] tracking-[-.01em]">{formato}</span>
          {primera && <span className="text-base font-normal">Ext. {primera}</span>}
        </span>
        <span className="sr-only">{frase}</span>
      </Button>
      {resto.length > 0 && <p className="text-center text-base text-[#555] -mt-1">También Ext. {unir(resto)}</p>}
    </>
  )
}
