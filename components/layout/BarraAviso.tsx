"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Barra de aviso (22 nov 2026): franja negra y delgada bajo el menú, en todo el sitio, TODA clicable hacia /aviso-clientes.
// NO es fija: va arriba de todo en el flujo normal (app/layout.tsx), antes del menú, que es "sticky" (no fixed) y se
// pega al borde superior cuando la barra se va con el scroll. Se oculta en la propia página del aviso (sería redundante) y en el Studio. Textos, destino e interruptor
// en Sanity (Configuración del sitio > Barra de aviso), con respaldo en lib/aviso-clientes.ts. Sin guion largo (—).
// Fondo negro oficial (bg-toyota-dark = #000); el rojo de marca solo en el ícono y la flecha. El ícono es una señal de
// precaución (triángulo con exclamación, trazos de Feather Icons, licencia MIT) con trazo de 2 y no el de 1.0 de la
// familia HighlightIcon: a 22 px sobre negro un trazo tan fino se pierde.

type Props = { destacado: string; texto: string; url: string };

export default function BarraAviso({ destacado, texto, url }: Props) {
  const ruta = usePathname();
  if (ruta?.startsWith("/aviso-clientes") || ruta?.startsWith("/studio")) return null;

  return (
    <Link
      href={url}
      className="group block bg-toyota-dark text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <span className="max-w-7xl mx-auto px-6 max-desktop:px-4 py-2.5 flex items-center justify-center gap-2 sm:gap-2.5 text-[13px] sm:text-sm font-medium">
        <svg
          width="22"
          height="22"
          className="shrink-0 max-sm:w-5 max-sm:h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--toyota-red)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
        <span className="text-center">
          <strong className="font-bold">{destacado}</strong>
          <span className="mx-1.5 text-white/50" aria-hidden="true">·</span>
          {texto}
        </span>
        <svg
          width="18"
          height="18"
          className="shrink-0 max-sm:w-4 max-sm:h-4 transition-transform group-hover:translate-x-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--toyota-red)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
