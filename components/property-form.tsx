"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { X } from "lucide-react"
import type { Property } from "@/types/db"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PROPERTY_TYPES } from "@/constants/property-types"

type Props = {
  mode?: "create" | "edit"
  initial?: Partial<Property>
}

export default function PropertyForm({ mode = "create", initial }: Props) {
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState<string[]>(initial?.images ?? [])
  const [featureInput, setFeatureInput] = useState("")
  const [features, setFeatures] = useState<string[]>(initial?.features ?? [])
  const [published, setPublished] = useState<boolean>(initial?.published ?? true)
  const [typeValue, setTypeValue] = useState<string>(() => {
    const v = initial?.type ?? "Sin especificar"
    return PROPERTY_TYPES.some((t) => t.value === v) ? v : "Sin especificar"
  })
  const router = useRouter()

  useEffect(() => {
    if (initial) {
      setImages(initial.images ?? [])
      setFeatures(initial.features ?? [])
      setPublished(initial.published ?? true)
      const v = initial.type ?? "Sin especificar"
      setTypeValue(PROPERTY_TYPES.some((t) => t.value === v) ? v : "Sin especificar")
    }
  }, [initial])

  async function onSubmitEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    try {
      setLoading(true)
      const supabase = getSupabaseBrowserClient()
      const fd = new FormData(e.currentTarget)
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
        tiktok_url: (() => {
          const v = String(fd.get("tiktok_url") ?? "").trim()
            || initial?.tiktok_url
          return v || null
        })(),
      } as const

      if (mode === "edit" && initial?.id) {
        const { error } = await supabase.from("properties").update(payload).eq("id", initial.id)
        if (error) throw error
        alert("Inmueble actualizado")
      } else {
        const { error } = await supabase.from("properties").insert(payload)
        if (error) throw error
        alert("Inmueble creado")
      }
      router.replace(`/admin/properties`)
    } catch (e: any) {
      alert(e?.message ?? "Error al guardar el inmueble")
    } finally {
      setLoading(false)
    }
  }

  function addImage(url: string) {
    const clean = url.trim()
    if (clean && !images.includes(clean)) {
      setImages((prev) => [...prev, clean])
    }
  }

  function addFeature() {
    const clean = featureInput.trim()
    if (clean && !features.includes(clean)) {
      setFeatures((prev) => [...prev, clean])
      setFeatureInput("")
    }
  }

  return (
    <form onSubmit={onSubmitEvent} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>Título</Label>
          <Input name="title" placeholder="Ej: Casa moderna con jardín" required defaultValue={initial?.title ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Precio</Label>
          <Input name="price" type="number" min={0} placeholder="250000" defaultValue={initial?.price ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Dirección</Label>
          <Input name="address" placeholder="Calle, número" defaultValue={initial?.address ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Ciudad</Label>
          <Input name="city" placeholder="Ciudad" defaultValue={initial?.city ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Provincia/Estado</Label>
          <Input name="state" placeholder="Provincia/Estado" defaultValue={initial?.state ?? ""} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="map_url">Enlace de Google Maps</Label>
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
        <div className="space-y-1">
          <Label>Tipo</Label>
          <Select value={typeValue} onValueChange={setTypeValue}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sin especificar">Sin especificar</SelectItem>
              {PROPERTY_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>Dormitorios</Label>
          <Input name="bedrooms" type="number" min={0} placeholder="3" defaultValue={initial?.bedrooms ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Baños</Label>
          <Input name="bathrooms" type="number" min={0} placeholder="2" defaultValue={initial?.bathrooms ?? ""} />
        </div>
        <div className="space-y-1">
          <Label>Superficie (m²)</Label>
          <Input name="area" type="number" min={0} placeholder="120" defaultValue={initial?.area ?? ""} />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label>Descripción</Label>
          <Textarea
            name="description"
            rows={5}
            placeholder="Describe el inmueble..."
            defaultValue={initial?.description ?? ""}
          />
        </div>
        <div className="sm:col-span-2 flex items-center justify-between rounded-md border p-3">
          <div className="space-y-0.5">
            <Label className="cursor-pointer">Publicado</Label>
            <p className="text-xs text-muted-foreground">Si está desactivado, no aparecerá en la web pública.</p>
          </div>
          <Switch checked={published} onCheckedChange={setPublished} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Imágenes (URLs)</Label>
        <div className="flex gap-2">
          <Input
            id="imageUrl"
            placeholder="https://...jpg"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                const target = e.target as HTMLInputElement
                addImage(target.value)
                target.value = ""
              }
            }}
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const input = document.getElementById("imageUrl") as HTMLInputElement | null
              if (input) {
                addImage(input.value)
                input.value = ""
              }
            }}
          >
            Añadir
          </Button>
        </div>
        {images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {images.map((u) => (
              <span key={u} className="inline-flex items-center gap-2 rounded border bg-muted px-2 py-1 text-xs">
                {u}
                <button
                  type="button"
                  aria-label="Quitar imagen"
                  onClick={() => setImages((prev) => prev.filter((x) => x !== u))}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label>Características</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Ej: Terraza"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                addFeature()
              }
            }}
          />
          <Button type="button" variant="secondary" onClick={addFeature}>
            Añadir
          </Button>
        </div>
        {features.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {features.map((f) => (
              <Badge key={f} variant="secondary" className="text-xs">
                <span className="mr-1">{f}</span>
                <button
                  type="button"
                  aria-label="Quitar característica"
                  onClick={() => setFeatures((a) => a.filter((x) => x !== f))}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="tiktok_url">Video de TikTok (opcional)</Label>
        <Input
          id="tiktok_url"
            name="tiktok_url"
            type="url"
            placeholder="https://www.tiktok.com/@usuario/video/1234567890123456789"
            defaultValue={initial?.tiktok_url ?? ""}
        />
        <p className="text-xs text-muted-foreground">
          Pega la URL completa del video. Se mostrará embebido en la ficha pública.
        </p>
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={loading} className="w-full sm:w-auto">
          {loading ? "Guardando..." : mode === "edit" ? "Actualizar inmueble" : "Guardar inmueble"}
        </Button>
      </div>
    </form>
  )
}
