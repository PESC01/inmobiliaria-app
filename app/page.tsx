"use client"

import { useEffect, useMemo, useState } from "react"
import SiteHeader from "@/components/site-header"
import PropertyFilters, { type Filters } from "@/components/property-filters"
import PropertyCard from "@/components/property-card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Property } from "@/types/db"
import { Facebook, Instagram, MessageCircle, Music2 } from "lucide-react"

export default function Page() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<Filters>({
    search: "",
    city: "",
    type: "", // "" = Todos
    minPrice: "",
    maxPrice: "",
  })

  useEffect(() => {
    let ignore = false
    async function load() {
      setLoading(true)
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("published", true)
          .order("created_at", { ascending: false })
        if (!ignore) {
          if (error) {
            console.error(error)
            setProperties([])
          } else {
            setProperties((data as Property[]) ?? [])
          }
        }
      } catch (err) {
        if (!ignore) {
          console.error("Load properties error:", err)
          setProperties([])
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    load()
    return () => {
      ignore = true
    }
  }, [])

  const filtered = useMemo(() => {
    const s = (filters.search ?? "").toLowerCase()
    const minP = filters.minPrice ? Number(filters.minPrice) : Number.NEGATIVE_INFINITY
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : Number.POSITIVE_INFINITY

    // Normaliza "Todos" a "" por si llega desde alguna versión anterior
    const typeFilter = !filters.type || filters.type === "Todos" ? "" : filters.type

    return properties.filter((p) => {
      const price = p.price ?? 0
      const matchesSearch =
        !s ||
        p.title?.toLowerCase().includes(s) ||
        p.address?.toLowerCase().includes(s) ||
        p.city?.toLowerCase().includes(s)
      const matchesCity = !filters.city || (p.city ?? "").toLowerCase().includes(filters.city.toLowerCase())
      const matchesType = !typeFilter || (p.type ?? "") === typeFilter
      const inPriceRange = price >= minP && price <= maxP
      return matchesSearch && matchesCity && matchesType && inPriceRange
    })
  }, [properties, filters])

  const socialLinks = {
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/@tu_usuario",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/tu_usuario",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/tu_pagina",
    whatsapp: `https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "") || ""}`,
  }

  const brandColors: Record<string, string> = {
    tiktok: "text-[#EE1D52]",      // rojo principal TikTok (simplificado)
    instagram: "text-[#E4405F]",   // Instagram
    facebook: "text-[#1877F2]",    // Facebook
    whatsapp: "text-[#25D366]",    // WhatsApp
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* Hero actualizado */}
        <div className="relative overflow-hidden rounded-xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative flex flex-col items-center justify-center px-6 py-20 text-center">
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              Encuentra tu próximo hogar
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
              Propiedades verificadas, con toda la información que necesitas.
            </p>
          </div>
        </div>

        <PropertyFilters onChange={setFilters} />

        {loading ? (
          <div className="py-10 text-center text-muted-foreground">Cargando propiedades...</div>
        ) : filtered.length === 0 ? (
          <div className="py-10 text-center text-muted-foreground">No se encontraron propiedades.</div>
        ) : (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </section>
        )}

        <section id="contacto" className="rounded-lg border bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-xl font-semibold">¿Quieres publicar tu inmueble?</h2>
          <p className="mt-1 text-muted-foreground">
            Contáctanos y nuestro equipo te asesorará para publicar y vender tu propiedad.
          </p>
          <div className="mt-3 text-sm">
            WhatsApp:{" "}
            <a
              className="text-primary underline"
              href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noreferrer"
            >
              {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""}
            </a>
          </div>

          {/* Barra de iconos sociales (igual que arriba) */}
          <div className="mt-4 flex items-center gap-5">
            {/* WhatsApp */}
            <a
              href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="text-[#25D366] transition-colors hover:opacity-80"
              title="WhatsApp"
            >
              <svg className="h-7 w-7" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M16.04 3C9.4 3 4 8.4 4 15.06c0 2.64.86 5.08 2.34 7.06L4 29l7.16-2.3a12.9 12.9 0 0 0 4.88.98h.01c6.64 0 12.04-5.4 12.04-12.06C28.09 8.4 22.69 3 16.04 3m7.1 17.25c-.3.84-1.76 1.6-2.43 1.7-.63.1-1.42.14-2.3-.14-.53-.17-1.2-.39-2.07-.77-3.65-1.58-6-5.26-6.18-5.5-.18-.25-1.47-1.95-1.47-3.72 0-1.76.93-2.63 1.26-3 .33-.36.73-.46.97-.46.24 0 .48 0 .69.01.22.01.52-.08.82.63.3.7 1.04 2.43 1.13 2.6.09.17.15.37.03.6-.12.24-.18.38-.36.58-.18.21-.38.47-.54.63-.18.18-.37.37-.16.73.21.36.94 1.55 2.02 2.52 1.39 1.23 2.52 1.63 2.88 1.82.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.12 1 2.48 1.18.36.18.6.27.69.42.09.15.09.87-.21 1.71" />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href={process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://facebook.com/"}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-[#1877F2] transition-colors hover:opacity-80"
              title="Facebook"
            >
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.98 3.64 9.11 8.4 9.93v-7.03H7.9v-2.9h2.36v-2.2c0-2.33 1.39-3.62 3.52-3.62.72 0 1.48.13 2.2.26v2.42h-1.25c-1.23 0-1.62.77-1.62 1.56v1.58h2.77l-.45 2.9h-2.32V22c4.76-.82 8.4-4.95 8.4-9.93Z" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href={process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://www.tiktok.com/@tucuenta"}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="text-[#EE1D52] transition-colors hover:opacity-80"
              title="TikTok"
            >
              <svg className="h-7 w-7" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                <path d="M30.5 6c.3 3.3 2.2 6 5.5 6.2v5.2c-2.3.2-4.4-.5-6.2-1.7v11.6c0 9-5.5 12.2-10.8 12.2-4.6 0-9.5-3.3-9.5-10.1 0-6.6 5-10 9.6-10 1 0 2 .2 2.9.5v5.6a5 5 0 0 0-2.5-.6c-2.2 0-4.7 1.4-4.7 4.6 0 3 2.2 4.6 4.3 4.6 2.7 0 4.2-1.9 4.2-5.9V6h7.2Z" />
              </svg>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
