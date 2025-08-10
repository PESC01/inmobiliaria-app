"use client"

import Link from "next/link"
import { Building2 } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.4 3 4 8.4 4 15.06c0 2.64.86 5.08 2.34 7.06L4 29l7.16-2.3a12.9 12.9 0 0 0 4.88.98h.01c6.64 0 12.04-5.4 12.04-12.06C28.09 8.4 22.69 3 16.04 3m7.1 17.25c-.3.84-1.76 1.6-2.43 1.7-.63.1-1.42.14-2.3-.14-.53-.17-1.2-.39-2.07-.77-3.65-1.58-6-5.26-6.18-5.5-.18-.25-1.47-1.95-1.47-3.72 0-1.76.93-2.63 1.26-3 .33-.36.73-.46.97-.46.24 0 .48 0 .69.01.22.01.52-.08.82.63.3.7 1.04 2.43 1.13 2.6.09.17.15.37.03.6-.12.24-.18.38-.36.58-.18.21-.38.47-.54.63-.18.18-.37.37-.16.73.21.36.94 1.55 2.02 2.52 1.39 1.23 2.52 1.63 2.88 1.82.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.12 1 2.48 1.18.36.18.6.27.69.42.09.15.09.87-.21 1.71" />
    </svg>
  )
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.98 3.64 9.11 8.4 9.93v-7.03H7.9v-2.9h2.36v-2.2c0-2.33 1.39-3.62 3.52-3.62.72 0 1.48.13 2.2.26v2.42h-1.25c-1.23 0-1.62.77-1.62 1.56v1.58h2.77l-.45 2.9h-2.32V22c4.76-.82 8.4-4.95 8.4-9.93Z" />
    </svg>
  )
}

function TiktokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <path d="M30.5 6c.3 3.3 2.2 6 5.5 6.2v5.2c-2.3.2-4.4-.5-6.2-1.7v11.6c0 9-5.5 12.2-10.8 12.2-4.6 0-9.5-3.3-9.5-10.1 0-6.6 5-10 9.6-10 1 0 2 .2 2.9.5v5.6a5 5 0 0 0-2.5-.6c-2.2 0-4.7 1.4-4.7 4.6 0 3 2.2 4.6 4.3 4.6 2.7 0 4.2-1.9 4.2-5.9V6h7.2Z" />
    </svg>
  )
}

export default function SiteHeader() {
  const sanitizedWa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "")

  const socialLinks = [
    {
      name: "WhatsApp",
      href: sanitizedWa ? `https://wa.me/${sanitizedWa}` : "https://wa.me/",
      color: "text-[#25D366]",
      Icon: WhatsAppIcon,
    },
    {
      name: "Facebook",
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://facebook.com/",
      color: "text-[#1877F2]",
      Icon: FacebookIcon,
    },
    {
      name: "TikTok",
      href: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://www.tiktok.com/@tucuenta",
      color: "text-[#EE1D52]",
      Icon: TiktokIcon,
    },
  ]

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <Building2 className="h-6 w-6" />
          <span className="font-semibold">Inmobiliaria</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/" className="hover:text-foreground">
            Propiedades
          </Link>
          <a href="#contacto" className="hover:text-foreground">
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ name, href, color, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className={`transition-colors hover:opacity-80 ${color}`}
              title={name}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
