"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Lead, Property } from "@/types/db"

type Props = {
  mode?: "create" | "edit"
  initial?: Partial<Lead>
}

export default function LeadForm({ mode = "create", initial }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [properties, setProperties] = useState<Array<Pick<Property, "id" | "title" | "city">>>([])
  // Estado controlado para el inmueble seleccionado
  const [propertyId, setPropertyId] = useState<string>(initial?.property_id ?? "none")

  useEffect(() => {
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase
        .from("properties")
        .select("id,title,city")
        .order("title", { ascending: true })
      if (!error && data) setProperties(data as any)
    })()
  }, [])

  async function onSubmit(formData: FormData) {
    try {
      setLoading(true)
      const supabase = getSupabaseBrowserClient()

      // Usamos el estado propertyId (controlado) y mapeamos "none" -> null
      const property_id = propertyId && propertyId !== "none" ? propertyId : null

      const payload = {
        property_id,
        name: String(formData.get("name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        message: String(formData.get("message") ?? ""),
        via_whatsapp: Boolean(formData.get("via_whatsapp")),
      } as const

      if (mode === "edit" && initial?.id) {
        const { error } = await supabase
          .from("leads")
          .update(payload)
          .eq("id", initial.id as string)
        if (error) throw error
        alert("Cliente actualizado")
      } else {
        const { error } = await supabase.from("leads").insert(payload)
        if (error) throw error
        alert("Cliente creado")
      }
      router.replace("/admin/clients")
    } catch (e: any) {
      alert(e?.message ?? "Error al guardar el cliente")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <Label>Inmueble</Label>
        <Select value={propertyId} onValueChange={setPropertyId}>
          <SelectTrigger>
            <SelectValue placeholder="Sin asociar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Sin asociar</SelectItem>
            {properties.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {(p.title ?? "Sin título") + (p.city ? ` — ${p.city}` : "")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1">
        <Label>Nombre</Label>
        <Input name="name" placeholder="Nombre del cliente" defaultValue={initial?.name ?? ""} />
      </div>
      <div className="space-y-1">
        <Label>Teléfono</Label>
        <Input name="phone" placeholder="+34..." defaultValue={initial?.phone ?? ""} />
      </div>
      <div className="space-y-1">
        <Label>Mensaje</Label>
        <Textarea name="message" rows={4} placeholder="Escribe el mensaje..." defaultValue={initial?.message ?? ""} />
      </div>
      <div className="flex items-center gap-2">
        <input id="via" type="checkbox" name="via_whatsapp" defaultChecked={initial?.via_whatsapp ?? true} />
        <Label htmlFor="via">Vía WhatsApp</Label>
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Guardando..." : mode === "edit" ? "Actualizar cliente" : "Crear cliente"}
      </Button>
    </form>
  )
}
