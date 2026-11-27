import Sidebar from './Sidebar'
import Header from './Header'

function Layout({ activeSection, onNavigate, user, onLogout, children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">
      <Sidebar
        activeSection={activeSection}
        onNavigate={onNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeSection={activeSection}
          user={user}
          onLogout={onLogout}
        />

        <main className="flex-1 p-5 md:p-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white px-5 py-4 text-center text-xs text-slate-400 md:px-8 md:text-left">
          NovaShop · Sistema de gestión comercial e inventario
        </footer>
      </div>
    </div>
  )
}

export default Layout