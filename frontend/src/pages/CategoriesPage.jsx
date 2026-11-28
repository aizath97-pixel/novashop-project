import { useEffect, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { getCategories } from '../services/categoryService'

function CategoriesPage() {
  const { token } = useAuth()

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadCategories() {
      try {
        setLoading(true)
        setError('')

        const response = await getCategories(token)

        if (!response?.success) {
          throw new Error(
            response?.message || 'No fue posible consultar las categorías.'
          )
        }

        setCategories(response.data)
      } catch (err) {
        setError(
          err.message || 'Ocurrió un error al cargar las categorías.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [token])

  if (loading) {
    return (
      <p className="text-sm text-slate-500">
        Cargando categorías...
      </p>
    )
  }

  if (error) {
    return (
      <p className="text-sm text-red-600">
        {error}
      </p>
    )
  }

  return (
    <section>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900">
          Categorías
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Categorías registradas: {categories.length}
        </p>
      </div>

      {categories.length === 0 ? (
        <p className="text-sm text-slate-500">
          No hay categorías registradas.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">ID</th>
                <th className="px-5 py-4">Nombre de la categoría</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {categories.map((category) => (
                <tr
                  key={category.id_categoria}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 text-slate-500">
                    {category.id_categoria}
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-800">
                    {category.nombre_categoria}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default CategoriesPage