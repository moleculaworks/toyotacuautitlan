import BotonContacto from '@/components/ui/BotonContacto'
import { contactoDeDepartamento, type DatosContacto, type Departamento } from '@/lib/contacto'

// Tarjeta de un departamento (2 dic 2026): nombre, horarios y los botones de teléfono y WhatsApp. Es la misma tarjeta en
// el Directorio de Contacto y en los cierres de Seguros y Comonuevos, y todo sale del mismo lugar (el directorio de
// "Página: Contacto"). Si el área no existe en el directorio se muestra con el teléfono general y "Por confirmar".
// `ancha` (4 dic 2026): misma tarjeta a todo lo ancho, con la información a la izquierda y los botones a la derecha, para
// el contacto general (Atención a clientes) en Contacto. Solo ahí se muestra la frase `descripcion` del departamento.
// `filaEnMedianas` (4 dic 2026, Aviso a clientes): tres tarjetas en columnas solo desde 1280px; entre 880 y 1279px van una
// por renglón con la misma distribución de la ancha, porque en tres columnas el teléfono con extensión se parte.

const parrafo = 'text-[clamp(16px,1.2vw,18px)]'

type Props = {
  dep?: Departamento
  nombreRespaldo: string
  contacto: DatosContacto
  className?: string
  ancha?: boolean
  filaEnMedianas?: boolean
}

export default function TarjetaDepartamento({ dep, nombreRespaldo, contacto, className = '', ancha = false, filaEnMedianas = false }: Props) {
  const nombre = dep?.nombre ?? nombreRespaldo
  const c = contactoDeDepartamento(dep, contacto)
  const horarios = dep?.horarios ?? []

  const encabezado = (
    <>
      <h3 className="text-[clamp(20px,2.5vw,26px)] font-semibold tracking-[-.02em] text-foreground leading-none">
        {nombre}
      </h3>
      <div className="w-7 h-[2px] bg-toyota-red mt-3.5" />
      {ancha && dep?.descripcion && <p className={`mt-5 ${parrafo} text-[#555] leading-[1.7]`}>{dep.descripcion}</p>}

      {/* El teléfono y el WhatsApp van dentro de los botones (ícono y número como texto del botón) */}
      <dl className="mt-6">
        <div>
          <dt className="mb-2 text-xs font-semibold uppercase tracking-[2.5px] text-[#555]">Horario</dt>
          <dd className="flex flex-col gap-3">
            {horarios.length > 0 ? (
              horarios.map((g) => (
                <div key={g._key}>
                  {g.titulo && <p className="text-lg font-semibold text-foreground tracking-tight">{g.titulo}</p>}
                  <ul className="mt-0.5">
                    {g.lineas.map((l) => (
                      <li key={l._key} className={`flex flex-wrap justify-between gap-x-4 ${parrafo} text-[#1a1a1a] leading-[1.7]`}>
                        <span>{l.dias}</span>
                        <span className="font-semibold">{l.horas}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <span className="text-lg text-[#555]">Por confirmar</span>
            )}
          </dd>
        </div>
      </dl>
    </>
  )

  const botones = (
    <>
      <BotonContacto tipo="telefono" numero={c.telefono} extensiones={c.extensiones} accion="Llamar" contexto={nombre} />
      {c.whatsapp && <BotonContacto tipo="whatsapp" numero={c.whatsapp} accion="Escribir por WhatsApp" contexto={nombre} />}
    </>
  )

  if (ancha) {
    // Dos columnas que coinciden con las tarjetas de abajo: la separación de 88px es el relleno de ambas (32 + 32) más el
    // espacio entre tarjetas (24), así la información y los botones quedan alineados con los de la retícula.
    return (
      <div className={`border border-[#E8E8E8] bg-white p-8 max-desktop:p-6 grid grid-cols-2 max-desktop:grid-cols-1 items-center gap-x-[88px] gap-y-6 ${className}`}>
        <div>{encabezado}</div>
        <div className="flex flex-col gap-3">{botones}</div>
      </div>
    )
  }

  const fila = filaEnMedianas ? 'desktop:max-xl:grid desktop:max-xl:grid-cols-2 desktop:max-xl:items-center desktop:max-xl:gap-x-[88px]' : ''

  return (
    <div className={`border border-[#E8E8E8] bg-white p-8 max-desktop:p-6 flex flex-col ${fila} ${className}`}>
      <div>{encabezado}</div>
      <div className={`mt-auto pt-6 flex flex-col gap-3 ${filaEnMedianas ? 'desktop:max-xl:mt-0 desktop:max-xl:pt-0' : ''}`}>{botones}</div>
    </div>
  )
}
