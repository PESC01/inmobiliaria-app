"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Property } from "@/types/db"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function AdminPropertiesPage() {
  const [items, setItems] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const supabase = getSupabaseBrowserClient()
    const { data, error } = await supabase.from("properties").select("*").order("created_at", { ascending: false })
    if (error) console.error(error)
    setItems((data as Property[]) ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este inmueble? Esta acción no se puede deshacer.")) return
    const supabase = getSupabaseBrowserClient()
    const { error } = await supabase.from("properties").delete().eq("id", id)
    if (error) {
      alert(error.message)
    } else {
      setItems((prev) => prev.filter((p) => p.id !== id))
      alert("Inmueble eliminado")
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">Inmuebles</h1>
        <Button asChild className="ml-auto">
          <Link href="/admin/properties/new">Añadir</Link>
        </Button>
      </div>
      <div className="overflow-hidden rounded-lg border bg-white dark:border-slate-700 dark:bg-slate-900">
        <Table className="rounded-lg border bg-white dark:border-slate-700 dark:bg-slate-900">
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Ciudad</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Publicado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5}>Cargando...</TableCell>
              </TableRow>
            ) : items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>Sin inmuebles</TableCell>
              </TableRow>
            ) : (
              items.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>{p.city}</TableCell>
                  <TableCell>
                    {p.price != null
                      ? new Intl.NumberFormat("es-BO", {
                          style: "currency",
                          currency: "BOB",
                          maximumFractionDigits: 0,
                        }).format(p.price)
                      : "Consultar"}
                  </TableCell>
                  <TableCell>{p.published ? "Sí" : "No"}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin/properties/${p.id}`}>Ver</Link>
                    </Button>
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/admin/properties/${p.id}/edit`}>Editar</Link>
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id!)}>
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
