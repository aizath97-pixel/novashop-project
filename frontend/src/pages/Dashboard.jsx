function Dashboard({ onNavigate }) {
  return (
    <>
      <section className="mb-8">
        <h3 className="text-2xl font-bold text-slate-900">
          Bienvenido a NovaShop
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Administra los productos y las categorías de tu negocio
          desde un solo lugar.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <button
          type="button"
          onClick={() => onNavigate('Productos')}
          className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-xl text-blue-700">
            □
          </div>

          <h4 className="font-semibold text-slate-800">
            Productos
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-500">
            Consulta y administra los productos registrados en el inventario.
          </p>

          <span className="mt-5 inline-block text-sm font-semibold text-blue-600">
            Abrir módulo →
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('Categorías')}
          className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-xl text-indigo-700">
            ▤
          </div>

          <h4 className="font-semibold text-slate-800">
            Categorías
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-500">
            Consulta las categorías utilizadas para organizar los productos.
          </p>

          <span className="mt-5 inline-block text-sm font-semibold text-blue-600">
            Abrir módulo →
          </span>
        </button>

        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-100 p-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-200 text-xl text-slate-500">
            +
          </div>

          <h4 className="font-semibold text-slate-700">
            Más funcionalidades
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-500">
            Los demás módulos se incorporarán progresivamente durante la integración.
          </p>
        </div>

      </section>
    </>
  )
}

export default Dashboard