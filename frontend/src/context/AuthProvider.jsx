import { useState } from 'react'
import { AuthContext } from './AuthContext'
import { login } from '../services/authService'

const STORAGE_KEY = 'novashop_session'

function getStoredSession() {
  try {
    const storedSession = sessionStorage.getItem(STORAGE_KEY)
    return storedSession ? JSON.parse(storedSession) : null
  } catch {
    return null
  }
}

function AuthProvider({ children }) {
  const [session, setSession] = useState(getStoredSession)

  async function signIn(credentials) {
    const response = await login(credentials)

    if (!response?.success || !response?.data?.token) {
      throw new Error(
        response?.message || 'No se pudo iniciar sesión.'
      )
    }

    const newSession = response.data

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newSession)
    )

    setSession(newSession)

    return newSession
  }

  function signOut() {
    sessionStorage.removeItem(STORAGE_KEY)
    setSession(null)
  }

  const user = session
    ? {
        id_usuario: session.id_usuario,
        nombre: session.nombre,
        email: session.email,
        rol: session.rol,
      }
    : null

  const value = {
    user,
    token: session?.token || null,
    isAuthenticated: Boolean(session?.token),
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider