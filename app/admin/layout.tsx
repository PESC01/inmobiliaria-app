"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import AdminNav from "@/components/admin-nav"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL
  const [status, setStatus] = useState<"checking" | "authorized" | "unauthorized">("checking")

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error } = await supabase.auth.getUser()
        if (error) throw error
        const userEmail = data.user?.email
        const ok = !!userEmail && !!adminEmail && userEmail.toLowerCase() === adminEmail.toLowerCase()
        if (!cancelled) {
          if (ok) {
            setStatus("authorized")
          } else {
            setStatus("unauthorized")
            router.replace("/admin/login")
          }
        }
      } catch {
        if (!cancelled) {
          setStatus("unauthorized")
          router.replace("/admin/login")
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [router, adminEmail])

  // Permitir ver la pantalla de login sin chequeo
  if (pathname?.startsWith("/admin/login")) {
    return <>{children}</>
  }

  if (status === "checking") {
    // No renderizamos nada sensible mientras verificamos
    return <div className="min-h-screen bg-background" />
  }

  if (status === "unauthorized") {
    // Se redirige al login, no mostrar contenido
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav />
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  )
}
