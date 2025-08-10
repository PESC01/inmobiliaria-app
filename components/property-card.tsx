"use client"

import { Bath, Bed, MapPin, Maximize, Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Property } from "@/types/db"

function formatPrice(n?: number | null) {
  if (n == null) return "Consultar"
  try {
    return new Intl.NumberFormat("es-BO", { style: "currency", currency: "BOB", maximumFractionDigits: 0 }).format(n)
  } catch {
    return `${n} Bs`
  }
}

function buildWhatsAppLink(property: Property) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "")
  const base = "https://wa.me"
  const url = typeof window !== "undefined" ? window.location.origin + `/property/${property.id}` : ""
  const text = encodeURIComponent(
    `Hola, me interesa el inmueble "${property.title}" en ${property.city ?? ""}. ¿Está disponible?\n${url}`,
  )
  return `${base}/${number}?text=${text}`
}

export default function PropertyCard({ property }: { property?: Property }) {
  if (!property) return null
  const p = property

  const showPrice = p.price != null
  const showBedrooms = p.bedrooms != null && p.bedrooms > 0
  const showBathrooms = p.bathrooms != null && p.bathrooms > 0
  const showArea = p.area != null && p.area > 0

  const showAnyMeta = showBedrooms || showBathrooms || showArea

  const img = p.images?.[0] ?? "/placeholder.svg?height=600&width=900"

  return (
    <div className="overflow-hidden rounded-lg border bg-white dark:border-slate-700 dark:bg-slate-900">
      <Link href={`/property/${p.id}`} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img || "/placeholder.svg"}
          alt={`Imagen de ${p.title}`}
          className="h-48 w-full object-cover sm:h-56"
          loading="lazy"
        />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="line-clamp-1 text-base font-semibold">{p.title}</h3>
            <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">{[p.city, p.state].filter(Boolean).join(", ")}</span>
            </div>
          </div>
          {showPrice && (
            <div className="text-lg font-semibold">{formatPrice(p.price)}</div>
          )}
        </div>
        {showAnyMeta && (
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {showBedrooms && (
              <span className="inline-flex items-center gap-1">
                <Bed className="h-4 w-4" />
                {p.bedrooms} hab.
              </span>
            )}
            {showBathrooms && (
              <span className="inline-flex items-center gap-1">
                <Bath className="h-4 w-4" />
                {p.bathrooms} baños
              </span>
            )}
            {showArea && (
              <span className="inline-flex items-center gap-1">
                <Maximize className="h-4 w-4" />
                {p.area} m²
              </span>
            )}
          </div>
        )}
        <div className="flex gap-2">
          <Button asChild className="flex-1">
            <Link href={`/property/${p.id}`}>Ver detalles</Link>
          </Button>
          <Button asChild variant="secondary" className="flex-1" title="Consultar por WhatsApp">
            <a href={buildWhatsAppLink(p)} target="_blank" rel="noreferrer">
              <Phone className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
