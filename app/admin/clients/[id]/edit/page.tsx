"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Lead } from "@/types/db"
import LeadForm from "@/components/lead-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EditLeadPage() {
  const { id } = useParams<{ id: string }>()
  const [initial, setInitial] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase.from("leads").select("*").eq("id", id).single()
      if (!error) setInitial(data as Lead)
      setLoading(false)
    })()
  }, [id])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Editar lead</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div>Cargando...</div>
        ) : initial ? (
          <LeadForm mode="edit" initial={initial} />
        ) : (
          <div>No encontrado</div>
        )}
      </CardContent>
    </Card>
  )
}
