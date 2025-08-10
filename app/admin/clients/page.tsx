"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Lead, Property } from "@/types/db"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type LeadRow = Lead & { property: Pick<Property, "title" | "city"> | null }

export default function ClientsPage() {
  const [rows, setRows] = useState<LeadRow[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const supabase = getSupabaseBrowserClient()
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false })
    if (error) console.error(error)
    const leads = (data as Lead[]) ?? []

    const ids = Array.from(new Set(leads.map((l) => l.property_id).filter(Boolean))) as string[]
    const map = new Map<string, { title: string | null; city: string | null }>()
    if (ids.length > 0) {
      const { data: props } = await supabase.from("properties").select("id,title,city").in("id", ids)
      ;(props ?? []).forEach((p: any) => map.set(p.id, { title: p.title, city: p.city }))
    }

    setRows(
      leads.map((l) => ({
        ...l,
        property: l.property_id ? ((map.get(l.property_id) as any) ?? null) : null,
      })),
    )
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este lead? Esta acción no se puede deshacer.")) return
    const supabase = getSupabaseBrowserClient()
    const { error } = await supabase.from("leads").delete().eq("id", id)
    if (error) {
      alert(error.message)
    } else {
      setRows((prev) => prev.filter((l) => l.id !== id))
      alert("Lead eliminado")
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">Consultas de clientes</h1>
        <Button asChild className="ml-auto">
          <Link href="/admin/clients/new">Nuevo cliente</Link>
        </Button>
      </div>
      <div className="overflow-hidden rounded-lg border bg-white dark:border-slate-700 dark:bg-slate-900">
        <Table className="rounded-lg border bg-white dark:border-slate-700 dark:bg-slate-900">
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead>Inmueble</TableHead>
              <TableHead>Mensaje</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6}>Cargando...</TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>Sin consultas por ahora</TableCell>
              </TableRow>
            ) : (
              rows.map((l) => (
                <TableRow key={l.id}>
                  <TableCell>{l.created_at ? new Date(l.created_at).toLocaleString() : "-"}</TableCell>
                  <TableCell>{l.name ?? "-"}</TableCell>
                  <TableCell>{l.phone ?? "-"}</TableCell>
                  <TableCell>{l.property ? `${l.property.title} (${l.property.city ?? ""})` : "-"}</TableCell>
                  <TableCell className="max-w-[300px] truncate" title={l.message ?? ""}>
                    {l.message}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin/clients/${l.id}`}>Ver</Link>
                    </Button>
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/admin/clients/${l.id}/edit`}>Editar</Link>
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(l.id!)}>
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
