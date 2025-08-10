"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Lead, Property } from "@/types/db"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type ViewLead = Lead & { property: Pick<Property, "title" | "city"> | null }

export default function LeadViewPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [lead, setLead] = useState<ViewLead | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase.from("leads").select("*").eq("id", id).single()
      if (!error && data) {
        const l = data as Lead
        let property: ViewLead["property"] = null
        if (l.property_id) {
          const { data: p } = await supabase.from("properties").select("id,title,city").eq("id", l.property_id).single()
          if (p) property = { title: (p as any).title, city: (p as any).city }
        }
        setLead({ ...(l as any), property })
      }
      setLoading(false)
    })()
  }, [id])

  async function handleDelete() {
    if (!confirm("¿Eliminar este lead?")) return
    const supabase = getSupabaseBrowserClient()
    const { error } = await supabase.from("leads").delete().eq("id", id)
    if (error) alert(error.message)
    else {
      alert("Lead eliminado")
      router.replace("/admin/clients")
    }
  }

  if (loading) return <div>Cargando...</div>
  if (!lead) return <div>No encontrado</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">Lead</h1>
        <div className="ml-auto space-x-2">
          <Button asChild variant="secondary">
            <Link href={`/admin/clients/${id}/edit`}>Editar</Link>
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Eliminar
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-4">
          <h2 className="font-medium">Datos del lead</h2>
          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
            <div>Nombre: {lead.name ?? "-"}</div>
            <div>Teléfono: {lead.phone ?? "-"}</div>
            <div>Vía WhatsApp: {lead.via_whatsapp ? "Sí" : "No"}</div>
            <div>Fecha: {lead.created_at ? new Date(lead.created_at).toLocaleString() : "-"}</div>
          </div>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <h2 className="font-medium">Inmueble</h2>
          <div className="mt-2 text-sm text-muted-foreground">
            {lead.property ? `${lead.property.title} (${lead.property.city ?? ""})` : "Sin asociar"}
          </div>
          <div className="mt-4">
            <h3 className="font-medium">Mensaje</h3>
            <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{lead.message ?? "-"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
