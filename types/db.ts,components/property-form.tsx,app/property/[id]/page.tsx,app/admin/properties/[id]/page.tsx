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

export type Lead = {
  id: string
  property_id: string | null
  name: string | null
  phone: string | null
  message: string | null
  via_whatsapp: boolean | null
  created_at: string | null
}

// ** rest of code here **/

// components/property-form.tsx
import { useForm } from "react-hook-form"
import { Button, Input, Label } from "@/components/ui"
import type { Property } from "@/types/db"

type FormData = {
  title: string
  price: string
  address: string
  city: string
  state: string
  type: string
  bedrooms: string
  bathrooms: string
  area: string
  description: string
  features: string[]
  images: string[]
  published: boolean
  map_url: string
}

export default function PropertyForm({ initial }: { initial?: Property }) {
  const { handleSubmit, register, getValues } = useForm<FormData>({
    defaultValues: initial,
  })

  const onSubmitEvent = async (fd: FormData) => {
    const typeValue = getValues("type")
    const features = getValues("features")
    const images = getValues("images")
    const published = getValues("published")
    const map_url = getValues("map_url")

    const payload = {
      title: String(fd.title ?? ""),
      price: fd.price ? Number(fd.price) : null,
      address: String(fd.address ?? ""),
      city: String(fd.city ?? ""),
      state: String(fd.state ?? ""),
      type: typeValue || null,
      map_url: (() => {
        const v = String(map_url ?? "").trim()
        return v ? v : null
      })(),
      bedrooms: fd.bedrooms ? Number(fd.bedrooms) : null,
      bathrooms: fd.bathrooms ? Number(fd.bathrooms) : null,
      area: fd.area ? Number(fd.area) : null,
      description: String(fd.description ?? ""),
      features,
      images,
      published,
    } as const

    // ** rest of code here **/
  }

  return (
    <form onSubmit={handleSubmit(onSubmitEvent)} className="space-y-4">
      {/* ** rest of form fields here **/}}
      <div className="sm:col-span-2 space-y-1">
        <Label>Ubicación (URL de Google Maps - Compartir)</Label>
        <Input
          name="map_url"
          type="url"
          placeholder="Pega aquí el enlace de 'Compartir' de Google Maps"
          defaultValue={initial?.map_url ?? ""}
        />
        <p className="text-xs text-muted-foreground">
          En Google Maps: Compartir → Copiar enlace → pégalo aquí. Se mostrará en la ficha pública.
        </p>
      </div>
      {/* ** rest of form fields here **/}}<Button type="submit">Guardar</Button>
    </form>
  )
}

// ** rest of code here **/

// app/property/[id]/page.tsx
import type { Property } from "@/types/db"
import { Button } from "@/components/ui"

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

export default function PropertyPage({ params }: { params: { id: string } }) {
  const p: Property | null = null // ** fetch property data here **/

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-4">
        {/* ** rest of property details here **/}}

        <section className="rounded-lg border bg-white p-4">
          <h2 className="text-lg font-semibold">Ubicación</h2>
          {(() => {
            const embed = p ? buildMapsEmbed(p) : ""
            const link = p ? buildMapsLink(p) : ""
            if (!embed && !link) {
              return <p className="mt-1 text-sm text-muted-foreground">Sin ubicación especificada.</p>
            }
            return (
              <div className="mt-3 space-y-3">
                {embed && (
                  <div className="aspect-video overflow-hidden rounded-md">
                    <iframe
                      src={embed}
                      title="Ubicación en Google Maps"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                )}
                {link && (
                  <Button asChild variant="outline" className="bg-transparent">
                    <a href={link} target="_blank" rel="noreferrer">Ver en Google Maps</a>
                  </Button>
                )}
              </div>
            )
          })()}
        </section>

        {/* ** rest of property details here **/}}
      </div>
      <div className="space-y-4">
        {/* ** rest of admin panel here **/}}
      </div>
    </div>
  )
}

// ** rest of code here **/

// app/admin/properties/[id]/page.tsx
import type { Property } from "@/types/db"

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

export default function AdminPropertyPage({ params }: { params: { id: string } }) {
  const p: Property | null = null // ** fetch property data here **/

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-4">
        {/* ** rest of property details here **/}}
      </div>
      <div className="space-y-4">
        {/* ** rest of admin panel here **/}}

        <div className="mt-4">
          <h3 className="font-medium">Ubicación</h3>
          {(() => {
            const embed = p ? buildMapsEmbed(p) : ""
            const link = p ? buildMapsLink(p) : ""
            if (!embed && !link) return <p className="mt-2 text-sm text-muted-foreground">Sin ubicación</p>
            return (
              <div className="mt-2 space-y-2">
                {embed && (
                  <div className="aspect-video overflow-hidden rounded-md border">
                    <iframe
                      src={embed}
                      title="Mapa (vista previa)"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full"
                    />
                  </div>
                )}
                {link && (
                  <a href={link} target="_blank" rel="noreferrer" className="text-sm text-primary underline">
                    Ver en Google Maps
                  </a>
                )}
              </div>
            )
          })()}
        </div>

        {/* ** rest of admin panel here **/}}
      </div>
    </div>
  )
}

// ** rest of code here **/
