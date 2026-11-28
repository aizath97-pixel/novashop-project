import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import { getCategories } from "../services/categoryService";

const currencyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const initialForm = {
  codigo_barras: "",
  nombre_producto: "",
  precio_venta: "",
  stock: "",
  id_categoria: "",
};

function ProductsPage() {
  const { token, user } = useAuth();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");

  async function loadProducts() {
    const response = await getProducts(token);

    if (!response?.success) {
      throw new Error(
        response?.message || "No fue posible consultar los productos.",
      );
    }

    setProducts(response.data);
  }

  useEffect(() => {
    async function loadInitialData() {
      try {
        setLoading(true);
        setError("");

        const [productsResponse, categoriesResponse] = await Promise.all([
          getProducts(token),
          getCategories(token),
        ]);

        if (!productsResponse?.success || !categoriesResponse?.success) {
          throw new Error(
            "No fue posible cargar la información del inventario.",
          );
        }

        setProducts(productsResponse.data);
        setCategories(categoriesResponse.data);
      } catch (err) {
        setError(
          err.message || "No fue posible cargar la información del inventario.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, [token]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError("");
      setSuccess("");

      const productData = {
        codigo_barras: form.codigo_barras.trim() || null,
        nombre_producto: form.nombre_producto.trim(),
        precio_venta: Number(form.precio_venta),
        stock: Number(form.stock),
        id_categoria: Number(form.id_categoria),
      };

      const response = editingId
        ? await updateProduct(editingId, productData, token)
        : await createProduct(productData, token);

      if (!response?.success) {
        throw new Error(
          response?.message || "No fue posible registrar el producto.",
        );
      }

      await loadProducts();
      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      setSuccess(
        editingId
          ? "Producto actualizado correctamente"
          : "Producto registrado correctamente",
      );
    } catch (err) {
      setFormError(err.message || "Ocurrió un error al guardar el producto.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(product) {
    setForm({
      codigo_barras: product.codigo_barras || "",
      nombre_producto: product.nombre_producto || "",
      precio_venta: product.precio_venta ?? "",
      stock: product.stock ?? "",
      id_categoria: String(product.id_categoria ?? ""),
    });

    setEditingId(product.id_producto);
    setShowForm(true);
    setFormError("");
    setSuccess("");
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto "${product.nombre_producto}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(product.id_producto);
      setActionError("");
      setSuccess("");

      const response = await deleteProduct(product.id_producto, token);

      if (!response?.success) {
        throw new Error(
          response?.message || "No fue posible eliminar el producto.",
        );
      }

      await loadProducts();

      setSuccess("Producto eliminado correctamente.");
    } catch (err) {
      setActionError(
        err.message || "Ocurrió un error al eliminar el producto.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  function handleCancel() {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
    setFormError("");
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Cargando productos...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Productos</h3>

          <p className="mt-2 text-sm text-slate-500">
            Productos registrados en el inventario: {products.length}
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setEditingId(null);
              setShowForm(true);
              setFormError("");
              setSuccess("");
            }}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Registrar producto
          </button>
        )}
      </div>

      {success && (
        <p className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </p>
      )}

      {actionError && (
        <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h4 className="mb-5 text-lg font-semibold text-slate-900">
            {editingId ? "Editar producto" : "Nuevo producto"}
          </h4>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="codigo_barras"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Código de barras (opcional)
              </label>
              <input
                id="codigo_barras"
                name="codigo_barras"
                value={form.codigo_barras}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="nombre_producto"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nombre del producto
              </label>
              <input
                id="nombre_producto"
                name="nombre_producto"
                value={form.nombre_producto}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="precio_venta"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Precio de venta (COP)
              </label>
              <input
                id="precio_venta"
                name="precio_venta"
                type="number"
                min="0.01"
                step="0.01"
                value={form.precio_venta}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="stock"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Cantidad en inventario
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="id_categoria"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Categoría
              </label>
              <select
                id="id_categoria"
                name="id_categoria"
                value={form.id_categoria}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((category) => (
                  <option
                    key={category.id_categoria}
                    value={category.id_categoria}
                  >
                    {category.nombre_categoria}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {formError && (
            <p className="mt-4 text-sm text-red-600">{formError}</p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Guardando..."
                : editingId
                  ? "Guardar cambios"
                  : "Guardar producto"}
            </button>
          </div>
        </form>
      )}

      {products.length === 0 ? (
        <p className="text-sm text-slate-500">No hay productos registrados.</p>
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
                <th className="px-5 py-4 text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr
                  key={product.id_producto}
                  className="transition hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {product.codigo_barras || "—"}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                    {product.nombre_producto}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {product.nombre_categoria || "—"}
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
                  <td className="px-5 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                      >
                        Editar
                      </button>

                      {user?.rol === "Administrador" && (
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product.id_producto}
                          className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {deletingId === product.id_producto
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ProductsPage;
