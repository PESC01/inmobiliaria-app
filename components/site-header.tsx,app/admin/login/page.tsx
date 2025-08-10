// components/site-header.tsx
"use client"

import Link from "next/link"
import { Building2 } from "lucide-react"

export default function SiteHeader() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Building2 className="h-6 w-6" />
          <span className="font-semibold">Inmobiliaria</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
          <Link href="/" className="hover:text-foreground">
            Propiedades
          </Link>
          <a href="#contacto" className="hover:text-foreground">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  )
}
// app/admin/login/page.tsx
;("use client")

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL

  useEffect(() => {
    // Si ya hay sesión y coincide con el admin, redirige al dashboard
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data } = await supabase.auth.getUser()
      const userEmail = data.user?.email
      if (userEmail && adminEmail && userEmail.toLowerCase() === adminEmail.toLowerCase()) {
        router.replace("/admin/dashboard")
      }
    })()
  }, [router, adminEmail])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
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
      alert(err?.message ?? "No se pudo iniciar sesión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Acceso administrador</CardTitle>
          <CardDescription>
            Inicia sesión con las credenciales del administrador. El registro está deshabilitado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-1">
              <Label>Correo</Label>
              <Input
                type="email"
                placeholder="admin@tu-dominio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Contraseña</Label>
              <Input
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
            <p className="mt-1 text-xs text-muted-foreground">
              Consejo: fija NEXT_PUBLIC_ADMIN_EMAIL en las variables de entorno para restringir el acceso.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
