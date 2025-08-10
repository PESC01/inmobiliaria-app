"use client"

import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminDashboardPage() {
  const [propsCount, setPropsCount] = useState<number | null>(null)
  const [leadsCount, setLeadsCount] = useState<number | null>(null)

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    ;(async () => {
      const { count: c1 } = await supabase.from("properties").select("*", { count: "exact", head: true })
      const { count: c2 } = await supabase.from("leads").select("*", { count: "exact", head: true })
      setPropsCount(c1 ?? 0)
      setLeadsCount(c2 ?? 0)
    })()
  }, [])

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Inmuebles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-3xl font-semibold">{propsCount ?? "-"}</div>
          <div className="flex gap-2">
            <Button asChild>
              <Link href="/admin/properties">Ver todos</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/properties/new">Añadir nuevo</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Consultas (Leads)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-3xl font-semibold">{leadsCount ?? "-"}</div>
          <Button asChild>
            <Link href="/admin/clients">Ver clientes</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
