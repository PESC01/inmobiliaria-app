"use client"

import type React from "react"
import { Label, Input, Button } from "@/components/ui"

// types/db.ts
export type Property = {
  id: string
  title: string
  price: number | null
  address: string | null
  city: string | null
  state: string | null
  type: string | null
  bedrooms: number | null
  bathrooms: number | null
  area: number | null
  description: string | null
  features: string[] | null
  images: string[] | null
  published: boolean | null
  map_url: string | null
  created_at: string | null
}

// components/property-form.tsx
interface PropertyFormProps {
  initial?: Property
  onSubmit: (property: Property) => void
}

const PropertyForm: React.FC<PropertyFormProps> = ({ initial, onSubmit }) => {
  const onSubmitEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const typeValue = fd.get("type")?.toString()
    const features = fd.getAll("features").map((feature) => feature.toString())
    const images = fd.getAll("images").map((image) => image.toString())
    const published = fd.get("published") === "on"

    const payload = {
      title: String(fd.get("title") ?? ""),
      price: fd.get("price") ? Number(fd.get("price")) : null,
      address: String(fd.get("address") ?? ""),
      city: String(fd.get("city") ?? ""),
      state: String(fd.get("state") ?? ""),
      type: typeValue || null,
      bedrooms: fd.get("bedrooms") ? Number(fd.get("bedrooms")) : null,
      bathrooms: fd.get("bathrooms") ? Number(fd.get("bathrooms")) : null,
      area: fd.get("area") ? Number(fd.get("area")) : null,
      description: String(fd.get("description") ?? ""),
      map_url: (() => {
        const v = String(fd.get("map_url") ?? "").trim()
        return v ? v : null
      })(),
      features,
      images,
      published,
    } as const

    onSubmit(payload)
  }

  return (
    <form onSubmit={onSubmitEvent} className="space-y-4">
      <div className="sm:col-span-2 space-y-1">
        <Label>Título</Label>
        <Input name="title" defaultValue={initial?.title ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Precio</Label>
        <Input name="price" type="number" defaultValue={initial?.price ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Dirección</Label>
        <Input name="address" defaultValue={initial?.address ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Ciudad</Label>
        <Input name="city" defaultValue={initial?.city ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Provincia/Estado</Label>
        <Input name="state" defaultValue={initial?.state ?? ""} />
      </div>
      <div className="space-y-1 sm:col-span-2">
        <Label>Ubicación (URL de Google Maps — Compartir)</Label>
        <Input
          name="map_url"
          type="url"
          placeholder="Pega aquí el enlace de 'Compartir' de Google Maps (maps.app.goo.gl o google.com/maps...)"
          defaultValue={initial?.map_url ?? ""}
        />
        <p className="text-xs text-muted-foreground">
          En Google Maps: Compartir → Copiar enlace → pégalo aquí. Se mostrará en la ficha pública.
        </p>
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Tipo de Propiedad</Label>
        <Input name="type" defaultValue={initial?.type ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Habitaciones</Label>
        <Input name="bedrooms" type="number" defaultValue={initial?.bedrooms ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Baños</Label>
        <Input name="bathrooms" type="number" defaultValue={initial?.bathrooms ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Área</Label>
        <Input name="area" type="number" defaultValue={initial?.area ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Descripción</Label>
        <Input name="description" defaultValue={initial?.description ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Características</Label>
        <Input name="features" defaultValue={initial?.features?.join(", ") ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Imágenes</Label>
        <Input name="images" defaultValue={initial?.images?.join(", ") ?? ""} />
      </div>
      <div className="sm:col-span-2 space-y-1">
        <Label>Publicado</Label>
        <Input name="published" type="checkbox" defaultChecked={initial?.published ?? false} />
      </div>
      <Button type="submit">Guardar</Button>
    </form>
  )
}

// app/property/[id]/page.tsx
import type { Property } from "@/types/db"
import { Button as UIButton } from "@/components/ui"

interface PropertyPageProps {
  property: Property
}

function buildFullAddress(p: Property) {
  return [p.address, p.city, p.state].filter(Boolean).join(", ")
}

function buildMapsLink(p: Property) {
  if (p.map_url && /^https?:\/\//i.test(p.map_url)) return p.map_url
  const addr = buildFullAddress(p)
  if (addr) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`
  return ""
}

function buildMapsEmbed(p: Property) {
  if (p.map_url && /google\.com\/maps\/embed|output=embed/.test(p.map_url)) return p.map_url
  const addr = buildFullAddress(p)
  if (addr) return `https://www.google.com/maps?q=${encodeURIComponent(addr)}&output=embed`
  if (p.map_url) return `https://www.google.com/maps?q=${encodeURIComponent(p.map_url)}&output=embed`
  return ""
}

const PropertyPage: React.FC<PropertyPageProps> = ({ property: p }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-4">
        <section className="rounded-lg border bg-white p-4">
          <h2 className="text-lg font-semibold">Descripción</h2>
          <p className="mt-1 text-sm text-muted-foreground">{p?.description}</p>
        </section>
        <section className="rounded-lg border bg-white p-4">
          <h2 className="text-lg font-semibold">Ubicación</h2>
          {p ? (
            <div className="mt-3 space-y-3">
              {buildMapsEmbed(p) && (
                <div className="aspect-video overflow-hidden rounded-md">
                  <iframe
                    src={buildMapsEmbed(p)}
                    title="Ubicación en Google Maps"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              )}
              {buildMapsLink(p) && (
                <UIButton asChild variant="outline" className="bg-transparent">
                  <a href={buildMapsLink(p)} target="_blank" rel="noreferrer">
                    Ver en Google Maps
                  </a>
                </UIButton>
              )}
              {!buildMapsEmbed(p) && !buildMapsLink(p) && (
                <p className="mt-1 text-sm text-muted-foreground">Sin ubicación especificada.</p>
              )}
            </div>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">Sin propiedad especificada.</p>
          )}
        </section>
        {/* rest of code here */}
      </div>
      <aside className="space-y-4">{/* rest of code here */}</aside>
    </div>
  )
}

export default PropertyPage
