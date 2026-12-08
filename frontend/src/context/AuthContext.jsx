import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem('sp_customer')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const [token, setToken] = useState(() => localStorage.getItem('sp_token') || null)
  const [role, setRole] = useState(() => {
    try {
      const saved = localStorage.getItem('sp_customer')
      const c = saved ? JSON.parse(saved) : null
      return c?.role || null
    } catch {
      return null
    }
  })

  function login(customerData, tokenData) {
    setCustomer(customerData)
    setToken(tokenData)
    setRole(customerData?.role || null)
    localStorage.setItem('sp_token', tokenData)
    localStorage.setItem('sp_customer', JSON.stringify(customerData))
  }

  function logout() {
    setCustomer(null)
    setToken(null)
    setRole(null)
    localStorage.removeItem('sp_token')
    localStorage.removeItem('sp_customer')
  }

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
