"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

export default function AdminIndex() {
  const router = useRouter()
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data } = await supabase.auth.getUser()
        const userEmail = data.user?.email
        const isAdmin = !!userEmail && !!adminEmail && userEmail.toLowerCase() === adminEmail.toLowerCase()
        if (!cancelled) {
          router.replace(isAdmin ? "/admin/dashboard" : "/admin/login")
        }
      } catch {
        if (!cancelled) {
          router.replace("/admin/login")
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [router, adminEmail])

  return null
}
