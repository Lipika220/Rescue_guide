"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const mockUser: User = {
        id: "1",
        email,
        name: email.split("@")[0],
      }
      const mockToken = "mock-jwt-token-" + Date.now()
      setUser(mockUser)
      setToken(mockToken)
      localStorage.setItem("auth_token", mockToken)
      localStorage.setItem("auth_user", JSON.stringify(mockUser))
    } catch (err) {
      setError("Login failed")
    } finally {
      setIsLoading(false)
    }
  }, [])

  const register = useCallback(async (email: string, password: string, name: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const mockUser: User = {
        id: "1",
        email,
        name,
      }
      const mockToken = "mock-jwt-token-" + Date.now()
      setUser(mockUser)
      setToken(mockToken)
      localStorage.setItem("auth_token", mockToken)
      localStorage.setItem("auth_user", JSON.stringify(mockUser))
    } catch (err) {
      setError("Registration failed")
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("auth_token")
    localStorage.removeItem("auth_user")
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, isLoading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
