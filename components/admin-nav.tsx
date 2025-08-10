"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Building2, Home, List, LogOut, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  return (
    <header className="border-b bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo / título */}
          <Link href="/admin/dashboard" className="font-semibold">
            Admin
          </Link>
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href="/admin/properties"
              className={cn(
                "rounded px-3 py-2 hover:bg-muted",
                pathname?.startsWith("/admin/properties") && "bg-muted font-medium",
              )}
            >
              <span className="inline-flex items-center gap-2">
                <List className="h-4 w-4" />
                Inmuebles
              </span>
            </Link>
            <Link
              href="/admin/clients"
              className={cn(
                "rounded px-3 py-2 hover:bg-muted",
                pathname?.startsWith("/admin/clients") && "bg-muted font-medium",
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4" />
                Clientes
              </span>
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle className="ml-2" />
          <Button variant="outline" size="sm" onClick={logout} className="ml-2 bg-transparent">
            <LogOut className="mr-2 h-4 w-4" />
            Salir
          </Button>
        </div>
      </div>
    </header>
  )
}
