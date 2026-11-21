import type { Metadata } from 'next'
import { imagenParaCompartir, metadataPagina } from '@/lib/seo'
import { getModelos, getPaginaModelos } from '@/lib/sanity/queries'
import ModeloCard from '@/components/ui/ModeloCard'
import { CATEGORIAS } from '@/lib/categorias'
import type { Modelo } from '@/types'

// La descripción se edita en Sanity ("Página: Modelos (catálogo)"); el texto de abajo es el respaldo.
export async function generateMetadata(): Promise<Metadata> {
  const p = await getPaginaModelos()
  return metadataPagina({
    titulo: 'Modelos',
    ruta: '/modelos',
    descripcion: p?.seoDescripcion ||
      'Explora toda la línea Toyota: sedanes, SUVs, minivans, pick-ups, híbridos y deportivos GR. Compara modelos y cotiza en Toyota Cuautitlán.',
    imagenUrl: imagenParaCompartir(p),
    noIndex: p?.noIndex,
  })
}

const categorias = CATEGORIAS

export default async function ModelosPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>
}) {
  const { categoria } = await searchParams
  const modelos: Modelo[] = await getModelos()

  const filtrados =
    !categoria || categoria === 'todos'
      ? modelos
      : categoria === 'Híbridos Eléctricos (HEV y PHEV)'
        ? modelos.filter((m) => m.esHibridoElectrico)
        : modelos.filter((m) => m.categoria === categoria)

  // Con un filtro activo, el título es el nombre de la categoría y la cuenta es la de esa categoría.
  const tituloCatalogo = categorias.find((c) => c.value === categoria && c.value !== 'todos')?.label ?? 'Catálogo de modelos'

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-semibold text-foreground">{tituloCatalogo}</h1>
          <p className="mt-2 text-gray-500">
            {filtrados.length} {filtrados.length === 1 ? 'modelo' : 'modelos'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtros */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categorias.map((cat) => (
            <a
              key={cat.value}
              href={
                cat.value === 'todos'
                  ? '/modelos'
                  : `/modelos?categoria=${encodeURIComponent(cat.value)}`
              }
              className={`px-4 py-1.5 text-sm font-semibold border transition-colors ${
                (categoria ?? 'todos') === cat.value
                  ? 'bg-toyota-red text-white border-toyota-red'
                  : 'bg-white text-foreground border-gray-200 hover:border-toyota-red hover:text-toyota-red'
              }`}
            >
              {cat.label}
            </a>
          ))}
        </div>

        {/* Grid */}
        {filtrados.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No hay modelos en esta categoría todavía.</p>
            <a href="/modelos" className="mt-4 inline-block text-toyota-red font-semibold hover:underline">
              Ver todos los modelos
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtrados.map((modelo) => (
              <ModeloCard key={modelo._id} modelo={modelo} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
