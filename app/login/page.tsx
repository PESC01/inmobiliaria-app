"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function LoginAliasPage() {
  const router = useRouter()
  useEffect(() => {
    // Redirige /login -> /admin/login sin mostrar contenido intermedio
    router.replace("/admin/login")
  }, [router])

  return null
}
