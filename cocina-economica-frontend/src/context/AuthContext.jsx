import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [empleado, setEmpleado] = useState(null)
  const [loading, setLoading]   = useState(true)

  // Al montar, verificar si hay sesión guardada
  useEffect(() => {
    const token    = localStorage.getItem('cocina_token')
    const userData = localStorage.getItem('cocina_empleado')
    if (token && userData) {
      setEmpleado(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const data = await api.post('/auth/login', { email, password })
    localStorage.setItem('cocina_token',    data.access_token)
    localStorage.setItem('cocina_empleado', JSON.stringify(data.empleado))
    setEmpleado(data.empleado)
    return data.empleado
  }

  const logout = () => {
    localStorage.removeItem('cocina_token')
    localStorage.removeItem('cocina_empleado')
    setEmpleado(null)
  }

  const isAdmin = () => empleado?.rol === 'admin'

  const puedeVerModulo = (moduloId) => {
    if (!empleado) return false
    if (empleado.rol === 'admin') return true
    return empleado.modulosPermitidos?.includes(moduloId) ?? false
  }

  return (
    <AuthContext.Provider value={{ empleado, loading, login, logout, isAdmin, puedeVerModulo }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
