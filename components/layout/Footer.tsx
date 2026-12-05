import Image from "next/image";
import Link from "next/link";
import IconoExterno from "@/components/ui/IconoExterno";
import HighlightIcon from "@/components/ui/HighlightIcon";
import IconoRed from "@/components/ui/IconosRedes";
import PieColumna from "@/components/layout/PieColumna";
import { URL_CATALOGO_SEMINUEVOS, URL_PROTECCION_EXTENDIDA } from "@/lib/enlaces";
import { CATEGORIAS } from "@/lib/categorias";
import { formatoTelefono, type DatosContacto } from "@/lib/contacto";

// Pie de página (21 nov 2026). Mismo orden y mismos nombres que el menú: elegir (Modelos), comprar (Compra) y
// mantener (Postventa), más una columna de marca y contacto. Cuatro columnas en escritorio; en móvil, el
// contacto primero y las tres listas como acordeón. Las categorías llevan a /modelos con el filtro puesto
// (no hay página propia por categoría) y usan los mismos nombres que los botones de filtro del catálogo.

type EnlacePie = { label: string; href: string; externo?: boolean };

const MODELOS: EnlacePie[] = [
  ...CATEGORIAS.filter((c) => c.value !== "todos").map((c) => ({
    label: c.label,
    href: `/modelos?categoria=${encodeURIComponent(c.value)}`,
  })),
  { label: "Ver todos los modelos", href: "/modelos" },
];

const COMPRA: EnlacePie[] = [
  { label: "Promociones", href: "/promociones" },
  { label: "Cotizar", href: "/cotizacion" },
  { label: "Prueba de manejo", href: "/prueba-de-manejo" },
  { label: "Planes y Arrendamientos", href: "/financiamiento/planes-y-arrendamientos" },
  { label: "Seguros", href: "/financiamiento/seguros" },
  { label: "Catálogo de seminuevos", href: URL_CATALOGO_SEMINUEVOS, externo: true },
  { label: "Comonuevos", href: "/seminuevos/comonuevos" },
];

const POSTVENTA: EnlacePie[] = [
  { label: "Precios de servicio", href: "/postventa/precios" },
  { label: "Refacciones", href: "/postventa/refacciones" },
  { label: "Acciones de servicio", href: "/postventa/acciones-de-servicio" },
  { label: "Cita de servicio", href: "/postventa/cita-de-servicio" },
  { label: "Protección extendida", href: URL_PROTECCION_EXTENDIDA, externo: true },
];

// Colores del pie (21 nov 2026): títulos en blanco, enlaces y textos en gris claro (14:1 sobre negro) y solo
// lo secundario (© y aviso) en gris medio (8:1). Antes los enlaces eran gris medio y las etiquetas de contacto
// el gris más oscuro (4,3:1, por debajo del mínimo de accesibilidad de 4,5:1) y se perdían sobre el negro.
const estiloEnlace = "inline-block py-1.5 text-sm text-gray-300 hover:text-white transition-colors";

function Lista({ items }: { items: EnlacePie[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.href}>
          {item.externo ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${estiloEnlace} inline-flex items-center gap-1`}
            >
              {item.label}
              <IconoExterno size={12} />
            </a>
          ) : (
            <Link href={item.href} className={estiloEnlace}>
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Footer({
  contacto,
  aviso,
}: {
  contacto: DatosContacto;
  // Aviso de privacidad: se edita en "Configuración del sitio" (pestaña "Textos legales"). Sin dirección, "#".
  aviso: { texto: string; url: string };
}) {
  return (
    <footer className="bg-toyota-dark text-white">
      <div className="max-w-7xl mx-auto px-6 max-desktop:px-4 py-12 max-desktop:pb-8">
        <div className="relative">
          <nav
            aria-label="Pie de página"
            className="grid grid-cols-1 desktop:grid-cols-[1.35fr_1fr_1fr_1fr] gap-x-10 gap-y-10 max-desktop:gap-y-0"
          >
            {/* Marca y contacto */}
            <div className="max-desktop:pb-8">
              <Image
                src="/images/logo/toyota-cuautitlan-logo-blanco.svg"
                alt="Toyota Cuautitlán"
                width={193}
                height={40}
                className="h-10 w-auto"
              />
              <p className="mt-4 text-sm text-gray-300 leading-relaxed">
                Concesionario oficial Toyota en Cuautitlán Izcalli, Estado de México.
              </p>

              <address className="mt-5 not-italic text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {contacto.direccion}
              </address>

              {/* Contacto con los íconos de la familia (teléfono y WhatsApp, línea roja). Los dos WhatsApp llevan
                  "Ventas" o "Servicio" porque el ícono solo no distingue cuál es cuál. */}
              <ul className="mt-4 text-sm">
                <li>
                  <a
                    href={contacto.telefonoHref}
                    className="flex items-center gap-3 py-1.5 text-white hover:underline"
                    aria-label={`Llamar al ${formatoTelefono(contacto.telefono)}`}
                  >
                    <span aria-hidden="true" className="flex-shrink-0 flex"><HighlightIcon nombre="telefono" size={28} /></span>
                    <span>{formatoTelefono(contacto.telefono)}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contacto.whatsappVentasHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-1.5 text-white hover:underline"
                    aria-label={`WhatsApp Ventas, ${formatoTelefono(contacto.whatsappVentas)}`}
                  >
                    <span aria-hidden="true" className="flex-shrink-0 flex"><HighlightIcon nombre="whatsapp" size={28} /></span>
                    <span aria-hidden="true"><span className="text-gray-300">Ventas </span>{formatoTelefono(contacto.whatsappVentas)}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contacto.whatsappServicioHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-1.5 text-white hover:underline"
                    aria-label={`WhatsApp Servicio, ${formatoTelefono(contacto.whatsappServicio)}`}
                  >
                    <span aria-hidden="true" className="flex-shrink-0 flex"><HighlightIcon nombre="whatsapp" size={28} /></span>
                    <span aria-hidden="true"><span className="text-gray-300">Servicio </span>{formatoTelefono(contacto.whatsappServicio)}</span>
                  </a>
                </li>
              </ul>

              <Link href="/contacto" className="mt-2 inline-block py-1.5 text-sm font-semibold text-white hover:underline">
                Horarios, mapa y contacto →
              </Link>

              {/* Redes sociales: se editan en "Configuración del sitio". Áreas de toque de 44 px. */}
              <ul className="mt-3 -ml-2.5 flex items-center">
                {(
                  [
                    { red: "facebook", nombre: "Facebook", href: contacto.redes.facebook },
                    { red: "instagram", nombre: "Instagram", href: contacto.redes.instagram },
                    { red: "tiktok", nombre: "TikTok", href: contacto.redes.tiktok },
                  ] as const
                ).map((r) => (
                  <li key={r.red}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${r.nombre} de Toyota Cuautitlán (se abre en otra pestaña)`}
                      className="flex h-11 w-11 items-center justify-center text-gray-300 hover:text-white transition-colors"
                    >
                      <IconoRed red={r.red} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <PieColumna titulo="Modelos">
              <Lista items={MODELOS} />
            </PieColumna>
            <PieColumna titulo="Compra">
              <Lista items={COMPRA} />
            </PieColumna>
            <PieColumna titulo="Postventa">
              <Lista items={POSTVENTA} />
            </PieColumna>
          </nav>

          {/* Grupo al que pertenece la agencia (5 dic 2026), sin enlace. En escritorio ocupa el hueco bajo las
              columnas de enlaces, a la altura de las redes; en móvil va centrado después de los menús. */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 max-desktop:mt-6 desktop:absolute desktop:right-0 desktop:bottom-[9px]">
            <span className="text-sm text-gray-300">Una agencia de</span>
            <Image
              src="/images/logo/grupo-alonso-logo.svg"
              alt="Grupo Alonso Concesionarios"
              width={173}
              height={26}
              className="h-[26px] w-auto"
            />
          </div>
        </div>

        {/* Renglón final: derechos, crédito de la agencia (al centro) y avisos. En móvil se apilan y el crédito
            queda hasta abajo, para no separar los textos legales. */}
        <div className="mt-10 max-desktop:mt-6 pt-6 border-t border-white/15 grid grid-cols-1 desktop:grid-cols-[1fr_auto_1fr] justify-items-center items-center gap-x-6 gap-y-3 max-desktop:text-center text-xs text-gray-400">
          <p className="desktop:justify-self-start">© {new Date().getFullYear()} Toyota Cuautitlán. Todos los derechos reservados.</p>
          {/* El sitio de la agencia solo responde bien por http (5 dic 2026: su certificado https está autofirmado). */}
          <div className="flex items-center gap-3 max-desktop:order-last max-desktop:mt-3">
            <span>Sitio desarrollado por</span>
            <a
              href="http://agenciamolecula.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block hover:opacity-85 transition-opacity"
            >
              <Image
                src="/images/logo/molecula-logo.svg"
                alt="Molécula (se abre en otra pestaña)"
                width={96}
                height={24}
                className="h-6 w-auto"
              />
            </a>
          </div>
          <div className="flex max-desktop:flex-col items-center gap-x-6 gap-y-1 desktop:justify-self-end">
            {/* Campaña contra el fraude por suplantación de la agencia (21 nov 2026): enlace visible en todo el sitio. */}
            <Link href="/aviso-clientes" className="inline-block py-1 hover:text-white transition-colors">
              Aviso a clientes
            </Link>
            <a href={aviso.url || "#"} className="inline-block py-1 first-letter:uppercase hover:text-white transition-colors">
              {aviso.texto}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
