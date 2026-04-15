import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loginUser, registerUser } from '../services/api'

const AuthContext = createContext(null)
const STORAGE_KEY = 'securevote_auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const login = async ({ email, password }) => {
    const response = await loginUser({ email, password })
    const authenticatedUser = { ...response.user, token: response.token }
    setUser(authenticatedUser)
    return authenticatedUser
  }

  const register = async ({ name, email, password }) => {
    const response = await registerUser({ name, email, password })
    const authenticatedUser = { ...response.user, token: response.token }
    setUser(authenticatedUser)
    return authenticatedUser
  }

  const logout = () => {
    setUser(null)
  }

  const updateUser = (patch) => {
    setUser((current) => (current ? { ...current, ...patch } : current))
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateUser,
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
