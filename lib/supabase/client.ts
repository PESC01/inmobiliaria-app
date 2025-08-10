"use client"

import { createClient, type SupabaseClient } from "@supabase/supabase-js"

let browserClient: SupabaseClient | null = null

// Storage seguro: si la sesión persistida está corrupta, devuelve null y limpia la clave,
// evitando que Supabase falle con JSON.parse.
function createSafeStorage() {
  if (typeof window === "undefined") {
    // Fallback no-op en SSR, aunque este cliente se usa en el browser.
    return {
      getItem: (_key: string) => null,
      setItem: (_key: string, _value: string) => {},
      removeItem: (_key: string) => {},
    }
  }
  const ls = window.localStorage
  return {
    getItem(key: string) {
      try {
        const val = ls.getItem(key)
        if (!val || val === '""' || val.trim() === "") return null
        // Supabase guarda la sesión en sb-*-auth-token
        if (key.startsWith("sb-") && key.endsWith("-auth-token")) {
          try {
            JSON.parse(val)
          } catch {
            // Si es JSON inválido, limpiar y retornar null
            ls.removeItem(key)
            return null
          }
        }
        return val
      } catch {
        return null
      }
    },
    setItem(key: string, value: string) {
      try {
        ls.setItem(key, value)
      } catch {
        // ignore
      }
    },
    removeItem(key: string) {
      try {
        ls.removeItem(key)
      } catch {
        // ignore
      }
    },
  }
}

export function getSupabaseBrowserClient(): SupabaseClient {
  if (browserClient) return browserClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      "Faltan variables de entorno de Supabase. Define NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    )
  }

  const storage = createSafeStorage()

  // Si alguna vez el storage trae una sesión corrupta, el filtro de arriba evita que rompa la app
  browserClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage,
    },
  })

  return browserClient
}
