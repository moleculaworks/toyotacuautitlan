import Link from 'next/link'
import type { ReactNode } from 'react'

// REGLA DE HOVER (10 nov 2026, acordada con Raúl): los botones RELLENOS (primary, invert-red,
// invert-black) cambian de tono de forma suave (más oscuro o gris claro); los de CONTORNO
// (secondary, outline-hero) se rellenan de negro con texto blanco. Nunca cambian de color de
// marca al pasar el cursor. Los enlaces de texto se subrayan.
// Botón compartido de todo el sitio. Los 5 `variant` de abajo son los
// tratamientos de color/hover reales ya usados en las páginas de modelo
// (ver SISTEMA-DE-DISENO.md, sección 5) — no inventar un sexto sin
// documentarlo ahí primero. El componente NO impone tamaño de texto ni
// padding (ver prop `className`): esos varían por contexto (tarjeta vs.
// CTA de sección vs. botón con ícono) y hoy no están 100% homologados
// entre sí — ver "Pendientes" en SISTEMA-DE-DISENO.md.

export type ButtonVariant = 'primary' | 'secondary' | 'outline-hero' | 'invert-red' | 'invert-black'

const variantClasses: Record<ButtonVariant, string> = {
  // Acción principal — ej. "Cotízalo", "Descargar Ficha Técnica". Relleno rojo de marca.
  primary: 'bg-toyota-red text-white hover:bg-toyota-red-dark',
  // Acción secundaria emparejada con un primario — ej. "Manéjalo". Contorno negro, invierte a relleno negro.
  secondary: 'border-[1.5px] border-foreground text-foreground hover:bg-foreground hover:text-white',
  // CTA aislado sobre fondo claro — ej. "Ver versiones y precios" en el Hero. Contorno negro, se rellena de negro.
  'outline-hero': 'border-[1.5px] border-foreground text-foreground hover:bg-foreground hover:text-white',
  // Botón blanco sobre fondo rojo de marca (ej. sección CTA intermedia). Se atenúa a gris claro.
  'invert-red': 'bg-white text-toyota-red hover:bg-[#EBEBEB]',
  // Botón blanco sobre fondo negro (ej. sección CTA final). Se atenúa a gris claro.
  'invert-black': 'bg-white text-black hover:bg-[#EBEBEB]',
}

type ButtonProps = {
  variant: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  className?: string
  children: ReactNode
  // Renderiza <Link>/<a> cuando se pasa `href`, <button> en caso contrario
  // (ej. submit de un formulario) — un solo Button, no dos componentes.
  href?: string
  external?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

export default function Button(props: ButtonProps) {
  const { variant, icon, iconPosition = 'right', className = '', children } = props

  // El gap entre ícono y texto no se fija aquí a propósito (evita pisar la
  // clase de `className` en el CSS compilado, donde dos utilidades `gap-*`
  // pueden chocar según el orden de generación, no el orden en el JSX) —
  // si `icon` está presente, pasar la clase `gap-*` correspondiente en
  // `className`.
  const classes = [
    'inline-flex items-center justify-center font-semibold no-underline transition-colors',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </>
  )

  if (props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          onClick={props.onClick}
        >
          {content}
        </a>
      )
    }
    // Enlace a una sección de la MISMA página (#versiones, #solicitar): <a> normal del navegador, no <Link>. Así
    // baja con el scroll suave de globals.css; con <Link>, Next.js lo trata como cambio de página y, por el
    // `data-scroll-behavior` de app/layout.tsx, saltaría de golpe (21 nov 2026). El "#" solo es un marcador.
    if (props.href.length > 1 && props.href.startsWith('#')) {
      return (
        <a href={props.href} className={classes} onClick={props.onClick}>
          {content}
        </a>
      )
    }
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {content}
    </button>
  )
}
