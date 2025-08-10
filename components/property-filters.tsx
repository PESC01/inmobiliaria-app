"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PROPERTY_TYPES } from "@/constants/property-types"

export type Filters = {
  search: string
  city: string
  type: string
  minPrice?: string
  maxPrice?: string
  minBeds?: string
}

export default function PropertyFilters({
  onChange,
  initial,
}: {
  onChange?: (f: Filters) => void
  initial?: Partial<Filters>
}) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    city: "",
    type: "Todos", // Updated default value to "Todos"
    minPrice: "",
    maxPrice: "",
    minBeds: "",
    ...(initial ?? {}),
  })

  useEffect(() => {
    onChange?.(filters)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  return (
    <div
      className="grid gap-3 rounded-lg border bg-white p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6
                 dark:border-slate-700 dark:bg-slate-900 text-foreground"
    >
      <div className="space-y-1">
        <Label htmlFor="search">Buscar</Label>
        <Input
          id="search"
          placeholder="Título o dirección"
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
        />
      </div>
      <div className="space-y-1">
        <Label>Ciudad</Label>
        <Input
          placeholder="Ciudad"
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
        />
      </div>
      <div className="space-y-1">
        <Label>Tipo</Label>
        <Select value={filters.type} onValueChange={(v) => setFilters((f) => ({ ...f, type: v }))}>
          <SelectTrigger>
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem> {/* Updated value prop to "Todos" */}
            {PROPERTY_TYPES.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1">
        <Label>Mín. Precio</Label>
        <Input
          type="number"
          min={0}
          placeholder="0"
          value={filters.minPrice ?? ""}
          onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
        />
      </div>
      <div className="space-y-1">
        <Label>Máx. Precio</Label>
        <Input
          type="number"
          min={0}
          placeholder="1000000"
          value={filters.maxPrice ?? ""}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
        />
      </div>
      <div className="flex items-end">
        <Button
          variant="outline"
          className="w-full bg-transparent"
          onClick={() => setFilters({ search: "", city: "", type: "Todos", minPrice: "", maxPrice: "", minBeds: "" })}
        >
          Limpiar
        </Button>
      </div>
    </div>
  )
}
