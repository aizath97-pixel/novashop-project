function Header({ activeSection, user, onLogout }) {
  const initial = user?.nombre?.charAt(0).toUpperCase() || 'U'

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      <div>
        <p className="text-sm text-slate-500">Administración</p>
        <h2 className="font-semibold text-slate-800">
          {activeSection}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-700">
            {user?.nombre}
          </p>
          <p className="text-xs text-slate-500">
            {user?.rol}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          {initial}
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Salir
        </button>
      </div>
    </header>
  )
}

export default Header