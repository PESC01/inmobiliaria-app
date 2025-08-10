"use client"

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
import { useForm } from "react-hook-form"
import { Label, Input } from "@/components/ui"

const PropertyForm = ({ initial }) => {
  const { handleSubmit, register } = useForm()
  const onSubmit = (data) => {
    const fd = new FormData()
    Object.entries(data).forEach(([key, value]) => fd.append(key, value))

    const typeValue = fd.get("type") === "true" ? true : fd.get("type") === "false" ? false : null
    const features = fd.getAll("features").filter(Boolean)
    const images = fd.getAll("images").filter(Boolean)
    const published = fd.get("published") === "true" ? true : fd.get("published") === "false" ? false : null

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
      features,
      images,
      published,
      map_url: (() => {
        const v = String(fd.get("map_url") ?? "").trim()
        return v ? v : null
      })(),
    } as const

    // Handle form submission with payload
    console.log(payload)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-6">
        {/* Other form fields here */}
        <div className="space-y-1 sm:col-span-2">
          <Label>Ubicación Google Maps (Compartir)</Label>
          <Input
            name="map_url"
            type="url"
            placeholder="Pega aquí el enlace de 'Compartir' de Google Maps (maps.app.goo.gl o google.com/maps...)"
            defaultValue={initial?.map_url ?? ""}
          />
          <p className="text-xs text-muted-foreground">
            En Google Maps: botón Compartir → Copiar enlace → pégalo aquí. Se mostrará en la ficha del inmueble.
          </p>
        </div>
        {/* Other form fields here */}
      </div>
    </form>
  )
}

export default PropertyForm
