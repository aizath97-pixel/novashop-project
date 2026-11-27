import { useEffect, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { getProducts } from '../services/productService'

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

function ProductsPage() {
  const { token } = useAuth()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')

        const response = await getProducts(token)

        if (!response?.success) {
          throw new Error(
            response?.message || 'No fue posible consultar los productos.'
          )
        }

        setProducts(response.data)
      } catch (err) {
        setError(
          err.message || 'Ocurrió un error al cargar los productos.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [token])

  if (loading) {
    return (
      <p className="text-sm text-slate-500">
        Cargando productos...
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
          Productos
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Productos registrados en el inventario: {products.length}
        </p>
      </div>

      {products.length === 0 ? (
        <p className="text-sm text-slate-500">
          No hay productos registrados.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Código</th>
                <th className="px-5 py-4">Producto</th>
                <th className="px-5 py-4">Categoría</th>
                <th className="px-5 py-4 text-center">Stock</th>
                <th className="px-5 py-4">Precio</th>
                <th className="px-5 py-4">Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr
                  key={product.id_producto}
                  className="transition hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {product.codigo_barras || '—'}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                    {product.nombre_producto}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {product.nombre_categoria || '—'}
                  </td>

                  <td className="px-5 py-4 text-center text-slate-700">
                    {product.stock}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-700">
                    {currencyFormatter.format(Number(product.precio_venta))}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    {product.requiere_reabastecimiento ? (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        Reabastecer
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Stock suficiente
                      </span>
                    )}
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

export default ProductsPage