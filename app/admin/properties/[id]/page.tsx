"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Property } from "@/types/db"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PROPERTY_TYPES } from "@/constants/property-types"

function buildTikTokEmbed(url?: string | null) {
  if (!url) return ""
  try {
    const m =
      url.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/) ||
      url.match(/tiktok\.com\/.*\/video\/(\d+)/) ||
      url.match(/tiktok\.com\/embed\/v2\/(\d+)/)
    if (!m) return ""
    return `https://www.tiktok.com/embed/v2/${m[1]}`
  } catch {
    return ""
  }
}

export default function AdminPropertyViewPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [p, setP] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const supabase = getSupabaseBrowserClient()
      const { data, error } = await supabase.from("properties").select("*").eq("id", id).single()
      if (!error) setP(data as Property)
      setLoading(false)
    })()
  }, [id])

  async function handleDelete() {
    if (!confirm("¿Eliminar este inmueble?")) return
    const supabase = getSupabaseBrowserClient()
    const { error } = await supabase.from("properties").delete().eq("id", id)
    if (error) {
      alert(error.message)
    } else {
      alert("Inmueble eliminado")
      router.replace("/admin/properties")
    }
  }

  function getTypeLabel(value?: string | null) {
    if (!value) return ""
    const found = PROPERTY_TYPES.find((t) => t.value === value)
    return found?.label ?? value
  }

  if (loading) return <div>Cargando...</div>
  if (!p) return <div>No encontrado</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">{p.title}</h1>
        <div className="ml-auto space-x-2">
          <Button asChild variant="secondary">
            <Link href={`/admin/properties/${p.id}/edit`}>Editar</Link>
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Eliminar
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-medium">Detalles</h2>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div>Ciudad: {p.city ?? "-"}</div>
            <div>Provincia: {p.state ?? "-"}</div>
            <div>Tipo: {getTypeLabel(p.type) || "-"}</div>
            <div>Dormitorios: {p.bedrooms ?? "-"}</div>
            <div>Baños: {p.bathrooms ?? "-"}</div>
            <div>Superficie: {p.area ?? "-"} m²</div>
            <div>Publicado: {p.published ? "Sí" : "No"}</div>
          </div>
          <div className="mt-4">
            <h3 className="font-medium">Descripción</h3>
            <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">{p.description ?? "-"}</p>
          </div>
        </div>
        <div className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-medium">Imágenes</h2>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(p.images?.length ? p.images : ["/placeholder.svg?height=600&width=900"]).map((url, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={url || "/placeholder.svg"}
                alt={`img-${i}`}
                className="h-36 w-full rounded object-cover"
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-medium">Video TikTok</h2>
          {p.tiktok_url ? (
            (() => {
              const embed = buildTikTokEmbed(p.tiktok_url)
              return embed ? (
                <div className="mt-2 aspect-[9/16] overflow-hidden rounded-md">
                  <iframe
                    src={embed}
                    title="Video TikTok"
                    allow="encrypted-media; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="mt-2 text-sm text-muted-foreground break-all">
                  <a href={p.tiktok_url} className="underline" target="_blank" rel="noreferrer">
                    {p.tiktok_url}
                  </a>
                </div>
              )
            })()
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Sin video.</p>
          )}
        </div>
      </div>
    </div>
  )
}
