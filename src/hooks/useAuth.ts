import { useState, useCallback } from 'react'


const TOKEN_KEY = 'shopscope_token'
const BASE_URL = 'https://dummyjson.com'

interface UseAuth {
  token: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export function useAuth(): UseAuth {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem(TOKEN_KEY)
  })

  const login = useCallback(async (username: string, password: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, expiresInMins: 60 }),
    })

    if (!response.ok) {
      throw new Error('Credenciales incorrectas. Verifica tu usuario y contraseña.')
    }

   
  }, [])

  const logout = useCallback((): void => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }, [])

  return { token, login, logout }
}