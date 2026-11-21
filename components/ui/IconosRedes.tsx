// Íconos de redes sociales del pie de página (21 nov 2026). Son logotipos de marca (no de la familia de íconos
// rojos de HighlightIcon), así que van en línea simple y del color del texto (`currentColor`), para que el
// pie los pinte en gris claro y blanco al pasar el cursor. Facebook e Instagram siguen los trazos de Feather
// Icons (licencia MIT); la nota de TikTok está dibujada a mano con el mismo estilo (trazo 1.5, extremos redondos).

type Props = { red: 'facebook' | 'instagram' | 'tiktok'; size?: number }

export default function IconoRed({ red, size = 24 }: Props) {
  const comunes = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  if (red === 'facebook') {
    return (
      <svg {...comunes}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }

  if (red === 'instagram') {
    return (
      <svg {...comunes}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  }

  return (
    <svg {...comunes}>
      <path d="M15.5 2v12.5a5.2 5.2 0 1 1-5.2-5.2" />
      <path d="M15.5 2c.4 3.2 2.5 5.3 5.5 5.6" />
    </svg>
  )
}
