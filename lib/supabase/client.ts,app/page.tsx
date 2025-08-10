"use client"

// lib/supabase/client.ts
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { process } from "process"

let browserClient: SupabaseClient | null = null

export function getSupabaseBrowserClient(): SupabaseClient {
  if (browserClient) return browserClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      "Faltan variables de entorno de Supabase en el cliente. Define NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    )
  }

  try {
    browserClient = createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  } catch (err: unknown) {
    // Re-lanza un Error con mensaje legible
    const message =
      err instanceof Error ? err.message : typeof err === "string" ? err : "No se pudo crear el cliente de Supabase"
    throw new Error(`Supabase init error: ${message}`)
  }

  return browserClient
}

// app/page.tsx
import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "../lib/supabase/client"
import type { Property } from "../types/Property"

export default function Page() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("published", true)
          .order("created_at", { ascending: false })

        if (error) {
          throw new Error(error.message || "Error al cargar propiedades")
        }

        setProperties((data as Property[]) ?? [])
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : JSON.stringify(e)
        console.error("Error cargando propiedades:", message)
        // Opcional: mostrar un mensaje al usuario
        // alert("No se pudieron cargar las propiedades. Revisa la configuración.")
        setProperties([])
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {properties.map((prop) => (
            <li key={prop.id}>{prop.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
