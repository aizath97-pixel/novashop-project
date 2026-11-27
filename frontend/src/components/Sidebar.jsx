import { navigation } from '../data/navigation'

function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="flex w-full flex-col bg-slate-900 text-white md:min-h-screen md:w-64 md:shrink-0">

      <div className="flex h-16 items-center gap-3 border-b border-slate-700 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold">
          N
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">NovaShop</h1>
          <p className="text-xs text-slate-400">Gestión comercial</p>
        </div>
      </div>

      <nav className="flex flex-1 gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible">
        <p className="hidden px-3 pb-2 pt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 md:block">
          Menú principal
        </p>

        {navigation.map((item) => (
          <button
            key={item.name}
            type="button"
            disabled={!item.available}
            onClick={() => onNavigate(item.name)}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${
              activeSection === item.name
                ? 'bg-blue-600 font-semibold text-white'
                : item.available
                  ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  : 'cursor-not-allowed text-slate-600'
            }`}
          >
            <span className="w-5 text-center text-lg" aria-hidden="true">
              {item.symbol}
            </span>

            <span className="whitespace-nowrap">{item.name}</span>

            {!item.available && (
              <span className="ml-auto hidden rounded bg-slate-800 px-2 py-1 text-[10px] text-slate-500 lg:inline">
                Próximamente
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="hidden border-t border-slate-700 p-4 md:block">
        <p className="text-xs text-slate-500">NovaShop</p>
        <p className="mt-1 text-xs text-slate-400">Sistema de gestión</p>
      </div>

    </aside>
  )
}

export default Sidebar