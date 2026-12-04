import type { Metadata } from 'next'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getConfiguracion, getPaginaAvisoClientes, getPaginaContacto } from '@/lib/sanity/queries'
import { datosContacto, departamentoPorClave } from '@/lib/contacto'
import { CONSEJOS, TEXTOS_AVISO, fechaLarga, textosAviso, usuarioDeRed, type Consejo } from '@/lib/aviso-clientes'
import { SITE_URL } from '@/lib/site'
import { placeholders } from '@/lib/data/financiamiento'
import SectionHero from '@/components/ui/SectionHero'
import TarjetaDepartamento from '@/components/contacto/TarjetaDepartamento'
import Link from 'next/link'
import HighlightIcon, { TAMANO_ICONO_BENEFICIOS } from '@/components/ui/HighlightIcon'
import IconoGenerico from '@/components/ui/IconoGenerico'
import IconoRed from '@/components/ui/IconosRedes'

// Publicada (21 nov 2026). Apoya la campaña contra el fraude por suplantación de la agencia (reemplaza
// la sección "Aviso Clientes" del sitio anterior). Misma estructura de las demás secciones: portada, introducción con
// frase en negrita, consejos con íconos (franja oscura), canales oficiales (las tarjetas completas del directorio de Contacto) y datos de pago
// (franja gris, en dos columnas). Sin franja final de "reportar": recepción no tiene un proceso definido para recibir
// reportes. Los textos se editan en Sanity ("Página: Aviso a clientes"); los contactos
// salen del directorio de "Página: Contacto" y las redes de "Configuración del sitio", para no repetirlos. Los datos bancarios viven SOLO en Sanity.
// La dirección es la misma del sitio anterior (/aviso-clientes) para que los enlaces de la campaña sigan funcionando.

export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaAvisoClientes()
  return metadataPagina({
    titulo: 'Aviso a clientes',
    ruta: '/aviso-clientes',
    descripcion: p?.seoDescripcion || TEXTOS_AVISO.seoDescripcion,
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

// Datos de MUESTRA para ver el diseño en local mientras Sanity no tiene los datos de pago reales. No son reales (todo ceros)
// y solo se usan con `next dev` (NODE_ENV === 'development'): en producción nunca salen, y sin datos de Sanity la franja
// dice que se publicarán. Los datos reales se cargan en Sanity ("Página: Aviso a clientes", pestaña "Datos de pago").
const MUESTRA_DEV = {
  razonSocial: 'Razón social de muestra',
  banco: 'Banco de muestra',
  rfc: 'XXX000000XXX',
  cuenta: '0000000000',
  clabe: '000000000000000000',
  verificadoEl: undefined as string | undefined,
}

const contenedor = 'max-w-7xl mx-auto px-6 max-desktop:px-4'
const h2 = 'text-[clamp(28px,4vw,44px)] font-semibold tracking-[-.02em] text-black leading-[1.05]'
const tarjeta = 'border border-[#E8E8E8] bg-white p-8 max-desktop:p-6 flex flex-col'
const enlaceRed = 'inline-flex items-center gap-3 py-1.5 text-[clamp(16px,1.2vw,18px)] font-semibold text-foreground hover:underline'

export default async function AvisoClientesPage() {
  const [p, configuracion, contactoPagina] = await Promise.all([getPaginaAvisoClientes(), getConfiguracion(), getPaginaContacto()])
  const t = textosAviso(p)
  const contacto = datosContacto(configuracion)
  const consejos: Consejo[] = p?.consejos?.length ? p.consejos : CONSEJOS

  // Datos de pago: solo de Sanity. Cada fila aparece únicamente si tiene valor (nunca se inventa un dato de pago).
  const usarMuestra = process.env.NODE_ENV === 'development' && !p?.pagoClabe
  const pago = usarMuestra
    ? MUESTRA_DEV
    : {
    razonSocial: (p?.pagoRazonSocial as string | undefined)?.trim(),
    banco: (p?.pagoBanco as string | undefined)?.trim(),
    rfc: (p?.pagoRfc as string | undefined)?.replace(/\s/g, ''),
    cuenta: (p?.pagoCuenta as string | undefined)?.replace(/\s/g, ''),
    clabe: (p?.pagoClabe as string | undefined)?.replace(/\s/g, ''),
    verificadoEl: p?.pagoVerificadoEl as string | undefined,
  }
  type Fila = { etiqueta: string; valor: string; completa?: boolean }
  const filas = [
    pago.razonSocial && { etiqueta: 'Razón social', valor: pago.razonSocial, completa: true },
    pago.banco && { etiqueta: 'Banco', valor: pago.banco },
    pago.rfc && { etiqueta: 'RFC', valor: pago.rfc },
    pago.cuenta && { etiqueta: 'Número de cuenta', valor: pago.cuenta },
    pago.clabe && { etiqueta: 'CLABE', valor: pago.clabe },
  ].filter(Boolean) as Fila[]

  const redes = [
    { red: 'facebook', nombre: 'Facebook', href: contacto.redes.facebook, usuario: usuarioDeRed(contacto.redes.facebook, false) },
    { red: 'instagram', nombre: 'Instagram', href: contacto.redes.instagram, usuario: usuarioDeRed(contacto.redes.instagram, true) },
    { red: 'tiktok', nombre: 'TikTok', href: contacto.redes.tiktok, usuario: usuarioDeRed(contacto.redes.tiktok, true) },
  ] as const
  const dominio = SITE_URL.replace(/^https?:\/\//, '')
  // Las tres áreas que se muestran como canales (4 dic 2026), con la misma tarjeta del directorio de Contacto.
  const canales = [
    { clave: 'ventas', nombre: 'Ventas' },
    { clave: 'servicio', nombre: 'Servicio' },
    { clave: 'atencion', nombre: 'Atención a clientes' },
  ]
  // En esta página Servicio muestra solo el horario de citas, sin subtítulo, para verse igual que las otras dos tarjetas
  // (4 dic 2026). En Contacto siguen los dos horarios (citas y taller). Si el grupo se recrea en el Studio, se toma el primero.
  const departamento = (clave: string) => {
    const dep = departamentoPorClave(contactoPagina?.departamentos, clave)
    if (clave !== 'servicio' || !dep?.horarios?.length) return dep
    const citas = dep.horarios.find((g) => g._key === 'servicio-citas') ?? dep.horarios[0]
    return { ...dep, horarios: [{ ...citas, titulo: undefined }] }
  }

  return (
    <div className="bg-background text-foreground antialiased">
      <SectionHero
        titulo={t.heroTitulo}
        subtitulo={t.heroSubtitulo}
        imagenDesktop={p?.heroDesktop?.asset?.url || placeholders.heroDesktop}
        imagenMobile={p?.heroMobile?.asset?.url || placeholders.heroMobile}
        alt={t.heroAlt}
      />

      <section id="intro" className="bg-white py-10 max-desktop:pt-0">
        <div className={contenedor}>
          <div className="desktop:hidden w-7 h-[2px] bg-toyota-red mb-5 mx-auto" />
          <p className="text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">
            <strong className="font-semibold">{t.introDestacado} </strong>
            {t.intro}
          </p>
        </div>
      </section>

      <section id="consejos" className="bg-toyota-dark py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          <h2 className="text-[clamp(28px,4vw,44px)] font-semibold tracking-[-.02em] text-white leading-[1.05]">{t.consejosTitulo}</h2>
          <div className="mt-12 max-desktop:mt-9 grid grid-cols-3 max-desktop:grid-cols-1 gap-x-10 gap-y-10">
            {consejos.map((c) => (
              <div key={c._key} className="flex flex-col gap-3">
                {c.icono ? (
                  <HighlightIcon nombre={c.icono} size={TAMANO_ICONO_BENEFICIOS} />
                ) : (
                  <IconoGenerico size={TAMANO_ICONO_BENEFICIOS} />
                )}
                <h3 className="text-lg font-semibold text-white tracking-tight">{c.titulo}</h3>
                <p className="text-[clamp(16px,1.2vw,18px)] text-gray-300 leading-[1.7]">{c.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="canales" className="bg-white border-t border-[#E8E8E8] pt-12 pb-20 max-desktop:pt-10 max-desktop:pb-[52px]">
        <div className={contenedor}>
          <h2 className={h2}>{t.canalesTitulo}</h2>
          <p className="mt-4 text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">{t.canalesTexto}</p>

          {/* Horario, teléfono con extensión y WhatsApp salen del directorio de "Página: Contacto": un solo lugar para editarlos. */}
          <div className="mt-10 max-desktop:mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
            {canales.map((c) => (
              <TarjetaDepartamento
                key={c.clave}
                dep={departamento(c.clave)}
                nombreRespaldo={c.nombre}
                contacto={contacto}
                filaEnMedianas
              />
            ))}
          </div>
          <p className="mt-6 text-[clamp(16px,1.2vw,18px)] text-[#1a1a1a] leading-[1.7]">
            ¿Buscas otra área? Consulta todos los números oficiales en{' '}
            <Link href="/contacto#directorio" className="font-semibold text-toyota-red hover:underline">
              Contacto
            </Link>
            .
          </p>

          <div className="mt-6 grid grid-cols-2 max-desktop:grid-cols-1 gap-6">
            <div className={tarjeta}>
              <h3 className="text-lg font-semibold text-foreground tracking-tight">Redes sociales oficiales</h3>
              <ul className="mt-3 flex flex-col">
                {redes.map((r) => (
                  <li key={r.red}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={enlaceRed}
                      aria-label={`${r.nombre}, ${r.usuario} (se abre en otra pestaña)`}
                    >
                      <IconoRed red={r.red} size={26} />
                      <span aria-hidden="true">{r.usuario}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className={tarjeta}>
              <h3 className="text-lg font-semibold text-foreground tracking-tight">Sitio web oficial</h3>
              <p className="mt-3 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">
                Verifica que la dirección sea exactamente esta antes de compartir tus datos.
              </p>
              <a href={SITE_URL} className="mt-auto pt-6 text-[clamp(18px,1.6vw,22px)] font-semibold text-toyota-red hover:underline break-all">
                {dominio}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="pago" className="bg-toyota-gray border-t border-[#E8E8E8] py-20 max-desktop:py-[52px]">
        <div className={contenedor}>
          {/* Dos columnas en escritorio: el mensaje a la izquierda y los datos en una tarjeta de dos columnas a la derecha. */}
          <div className="grid grid-cols-12 max-desktop:grid-cols-1 gap-x-12 gap-y-8 items-start">
            <div className="col-span-5 max-desktop:col-span-1">
              <h2 className={h2}>{t.pagoTitulo}</h2>
              <p className="mt-5 text-[clamp(18px,1.6vw,22px)] font-semibold text-foreground leading-[1.35]">{t.pagoAviso}</p>
              <p className="mt-4 text-[clamp(16px,1.2vw,18px)] text-[#555] leading-[1.7]">{t.pagoNota}</p>
            </div>

            <div className="col-span-7 max-desktop:col-span-1 bg-white border border-[#E8E8E8] p-8 max-desktop:p-6">
              <h3 className="text-lg font-semibold text-foreground tracking-tight">Datos de cuenta bancaria</h3>
              <div className="w-7 h-[2px] bg-toyota-red mt-3.5" />
              {filas.length > 0 ? (
                <dl className="mt-6 grid grid-cols-2 max-sm:grid-cols-1 gap-x-8 gap-y-6">
                  {filas.map((f) => (
                    <div key={f.etiqueta} className={f.completa ? 'col-span-2 max-sm:col-span-1' : ''}>
                      <dt className="text-sm text-[#555]">{f.etiqueta}</dt>
                      {/* select-all: un toque o clic selecciona el dato completo para copiarlo. La CLABE se muestra junta, los
                          18 dígitos sin separaciones (decisión de Raúl, 21 nov 2026). */}
                      <dd className="mt-1 text-[clamp(18px,1.6vw,22px)] font-semibold text-foreground tracking-tight tabular-nums break-words select-all">
                        {f.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-6 text-[#555]">Los datos de pago se publicarán aquí.</p>
              )}
              {pago.verificadoEl && (
                <p className="mt-6 pt-4 border-t border-[#E8E8E8] text-sm text-[#555]">Datos verificados al {fechaLarga(pago.verificadoEl)}.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
