"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import SiteHeader from "@/components/site-header"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Property } from "@/types/db"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { PROPERTY_TYPES } from "@/constants/property-types"

function buildWhatsAppLink(p: Property) {
  const num = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "")
  const msg = encodeURIComponent(`Hola, me interesa el inmueble: ${p.title ?? p.id}`)
  return `https://wa.me/${num}?text=${msg}`
}

function fullAddress(p: Property) {
  return [p.address, p.city, p.state].filter(Boolean).join(", ")
}

function buildMapsLink(p: Property) {
  const q = encodeURIComponent(fullAddress(p) || p.title || "")
  return `https://www.google.com/maps/search/?api=1&query=${q}`
}

function buildMapsEmbed(p: Property) {
  const q = encodeURIComponent(fullAddress(p) || "")
  if (!q) return ""
  return `https://www.google.com/maps?q=${q}&output=embed`
}

function getTypeLabel(value?: string | null) {
  if (!value) return ""
  const found = PROPERTY_TYPES.find((t) => t.value === value)
  return found?.label ?? value
}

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

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [p, setP] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false
    async function load() {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error } = await supabase.from("properties").select("*").eq("id", id).single()
        if (!ignore) {
          if (error) console.error(error)
          setP((data as Property) ?? null)
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    if (id) load()
    return () => {
      ignore = true
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-10 text-center text-muted-foreground">Cargando...</main>
      </div>
    )
  }

  if (!p) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-10 text-center text-muted-foreground">
          Inmueble no encontrado.
          <div>
            <Button className="mt-4" onClick={() => router.push("/")}>
              Volver
            </Button>
          </div>
        </main>
      </div>
    )
  }

  // Flags
  const hasImages = Array.isArray(p.images) && p.images.length > 0
  const hasDescription = !!(p.description && p.description.trim())
  const hasFeatures = Array.isArray(p.features) && p.features.length > 0
  const addrLine = fullAddress(p)
  const mapsEmbed = buildMapsEmbed(p)
  const mapsLink = buildMapsLink(p)
  const tikTokEmbed = buildTikTokEmbed(p.tiktok_url)
  const hasLocation = !!(addrLine || mapsEmbed)
  const hasVideo = !!tikTokEmbed

  const detailItems: Array<{ label: string; value: string | number }> = []
  if (p.bedrooms != null) detailItems.push({ label: "Dormitorios", value: p.bedrooms })
  if (p.bathrooms != null) detailItems.push({ label: "Baños", value: p.bathrooms })
  if (p.area != null) detailItems.push({ label: "Superficie", value: `${p.area} m²` })
  if (p.type) detailItems.push({ label: "Tipo", value: getTypeLabel(p.type) })
  const hasDetails = detailItems.length > 0

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {/* Galería */}
            {hasImages && (
              <div className="grid gap-3 sm:grid-cols-2">
                {p.images!.map((url, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src={url || "/placeholder.svg"}
                      alt={`Imagen ${i + 1} de ${p.title}`}
                      className="h-52 w-full rounded-lg object-cover sm:h-60"
                      loading="lazy"
                    />
                ))}
              </div>
            )}

            {/* Descripción / Características */}
            {(hasDescription || hasFeatures) && (
              <section className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <h1 className="text-xl font-semibold">{p.title}</h1>
                <div className="mt-1 text-sm text-muted-foreground">{addrLine}</div>
                {hasDescription && <p className="mt-3 text-muted-foreground whitespace-pre-wrap">{p.description}</p>}
                {hasFeatures && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.features!.map((f) => (
                      <Badge key={f} variant="secondary">
                        {f}
                      </Badge>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Mapa y/o Video */}
            {(mapsEmbed || hasVideo) && (
              mapsEmbed ? (
                <div className="space-y-4">
                  <section className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="font-medium">Ubicación</h2>
                    {addrLine && <div className="mt-1 text-sm text-muted-foreground">{addrLine}</div>}
                    <div className="mt-3 overflow-hidden rounded-lg">
                      <iframe
                        src={mapsEmbed}
                        className="h-64 w-full md:h-72"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        title="Mapa"
                      />
                    </div>
                  </section>
                  {/* Video solo en móvil cuando también hay mapa */}
                  {hasVideo && (
                    <section className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:hidden">
                      <h2 className="font-medium">Video</h2>
                      <div className="mt-3 rounded-lg">
                        <iframe
                          src={tikTokEmbed!}
                          className="w-full aspect-[9/16]"
                          allow="encrypted-media; fullscreen"
                          allowFullScreen
                          title="Video de TikTok"
                          loading="lazy"
                        />
                      </div>
                    </section>
                  )}
                </div>
              ) : (
                /* Solo video (en móvil aquí, en desktop pasa al aside) */
                hasVideo && (
                  <section className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:hidden">
                    <h2 className="font-medium">Video</h2>
                    <div className="mt-3 rounded-lg">
                      <iframe
                        src={tikTokEmbed!}
                        className="w-full aspect-[9/16]"
                        allow="encrypted-media; fullscreen"
                        allowFullScreen
                        title="Video de TikTok"
                        loading="lazy"
                      />
                    </div>
                  </section>
                )
              )
            )}
          </div>

          {/* Lateral */}
          <aside className="space-y-4">
            <div className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="font-medium">Precio</h2>
              {p.price != null && (
                <div className="mt-2 text-2xl font-semibold">
                  {new Intl.NumberFormat("es-BO", {
                    style: "currency",
                    currency: "BOB",
                    maximumFractionDigits: 0,
                  }).format(p.price)}
                </div>
              )}
             
              <Button asChild className="mt-4 w-full" title="Consultar por WhatsApp">
                <a href={buildWhatsAppLink(p)} target="_blank" rel="noreferrer">
                  <Phone className="mr-2 h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>

            {hasDetails && (
              <div className="rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <h2 className="font-medium">Detalles</h2>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {detailItems.map((d) => (
                    <li key={d.label}>
                      <span className="font-medium text-foreground">{d.label}:</span> {d.value}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* Video en desktop (derecha) */}
            {hasVideo && (
              <section className="hidden md:block rounded-lg border bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <h2 className="font-medium">Video</h2>
                <div className="mt-3 rounded-lg">
                  <iframe
                    src={tikTokEmbed!}
                    className="w-full aspect-[9/16]"
                    allow="encrypted-media; fullscreen"
                    allowFullScreen
                    title="Video de TikTok"
                    loading="lazy"
                  />
                </div>
              </section>
            )}
          </aside>
        </div>
      </main>
    </div>
  )
}
