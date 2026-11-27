function PlaceholderPage({ section }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-blue-600">
        NovaShop / {section}
      </p>

      <h3 className="mt-3 text-2xl font-bold text-slate-900">
        Módulo de {section.toLowerCase()}
      </h3>

      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
        La estructura visual está preparada. En la siguiente etapa
        conectaremos este módulo con los servicios del backend.
      </p>
    </section>
  )
}

export default PlaceholderPage