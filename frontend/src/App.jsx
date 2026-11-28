import { useState } from 'react'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import PlaceholderPage from './pages/PlaceholderPage'
import ProductsPage from './pages/ProductsPage'
import CategoriesPage from './pages/CategoriesPage'

import { navigation } from './data/navigation'
import { useAuth } from './context/useAuth'

function App() {
  const { isAuthenticated, user, signOut } = useAuth()

  const [activeSection, setActiveSection] = useState('Panel principal')

  function handleNavigate(section) {
    const selectedSection = navigation.find(
      (item) => item.name === section && item.available
    )

    if (selectedSection) {
      setActiveSection(section)
    }
  }

  if (!isAuthenticated) {
    return <Login />
  }

  const currentSection = navigation.find(
    (item) => item.name === activeSection
  )

  return (
    <Layout
      activeSection={activeSection}
      onNavigate={handleNavigate}
      user={user}
      onLogout={signOut}
    >
      {activeSection === 'Panel principal' ? (
        <Dashboard onNavigate={handleNavigate} />
          ) : activeSection === 'Productos' ? (
        <ProductsPage />
          ) : activeSection === 'Categorías' ? (
        <CategoriesPage />
          ) : (
        <PlaceholderPage section={currentSection.name} />
  )}
    </Layout>
  )
}

export default App