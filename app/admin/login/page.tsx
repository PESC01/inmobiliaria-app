"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [fatalError, setFatalError] = useState<string | null>(null)

  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  useEffect(() => {
    if (!supabaseUrl || !supabaseAnon) {
      setFatalError(
        "Faltan variables de entorno de Supabase (NEXT_PUBLIC_SUPABASE_URL y/o NEXT_PUBLIC_SUPABASE_ANON_KEY).",
      )
      return
    }
    let cancelled = false
    ;(async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data } = await supabase.auth.getUser()
        const userEmail = data.user?.email
        if (!cancelled && userEmail && adminEmail && userEmail.toLowerCase() === adminEmail.toLowerCase()) {
          router.replace("/admin/dashboard")
        }
      } catch (err: any) {
        console.warn("Check session error:", err?.message ?? String(err))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [router, adminEmail, supabaseUrl, supabaseAnon])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (!supabaseUrl || !supabaseAnon) {
      setFatalError(
        "Faltan variables de entorno de Supabase (NEXT_PUBLIC_SUPABASE_URL y/o NEXT_PUBLIC_SUPABASE_ANON_KEY).",
      )
      return
    }
    try {
      setLoading(true)
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      const userEmail = data.user?.email
      if (!adminEmail || !userEmail || userEmail.toLowerCase() !== adminEmail.toLowerCase()) {
        await supabase.auth.signOut()
        alert("No autorizado. Este acceso es solo para administrador.")
        return
      }
      router.replace("/admin/dashboard")
    } catch (err: any) {
      console.error("Login error:", err?.message ?? String(err))
      alert(err?.message ?? "No se pudo iniciar sesión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-md dark:border-slate-700 dark:bg-slate-900">
        <CardHeader>
          <CardTitle>Acceso administrador</CardTitle>
          <CardDescription>Inicia sesión con las credenciales del administrador.</CardDescription>
        </CardHeader>
        <CardContent>
          {fatalError ? (
            <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
              {fatalError}
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="space-y-1">
                <Label htmlFor="email">Correo</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@tu-dominio.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Ingresando..." : "Ingresar"}
              </Button>
              
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
