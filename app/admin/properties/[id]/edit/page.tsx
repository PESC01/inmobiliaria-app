"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Property } from "@/types/db"
import PropertyForm from "@/components/property-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>()
  const [initial, setInitial] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase.from("properties").select("*").eq("id", id).single()
      if (!error) setInitial(data as Property)
      setLoading(false)
    })()
  }, [id])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Editar inmueble</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div>Cargando...</div>
        ) : initial ? (
          <PropertyForm mode="edit" initial={initial} />
        ) : (
          <div>No encontrado</div>
        )}
      </CardContent>
    </Card>
  )
}
