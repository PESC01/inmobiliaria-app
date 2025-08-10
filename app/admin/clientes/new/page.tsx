"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function ClientesNewAlias() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/admin/clients/new")
  }, [router])
  return null
}
