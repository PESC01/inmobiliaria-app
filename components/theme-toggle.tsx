"use client"

import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface ThemeToggleProps {
  className?: string
  size?: "icon" | "sm" | "default"
}

export function ThemeToggle({ className, size = "icon" }: ThemeToggleProps) {
  const [theme, setTheme] = useState<"light" | "dark">()

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null
    const prefersDark = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
    const initial: "light" | "dark" =
      stored === "light" || stored === "dark" ? stored : prefersDark ? "dark" : "light"
    document.documentElement.classList.toggle("dark", initial === "dark")
    setTheme(initial)
  }, [])

  function toggle() {
    if (!theme) return
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    localStorage.setItem("theme", next)
  }

  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      onClick={toggle}
      aria-label="Cambiar tema"
      className={cn("relative", className)}
    >
      <Sun
        className={cn(
          "h-4 w-4 transition-all",
          theme === "dark" ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
        )}
      />
      <Moon
        className={cn(
          "h-4 w-4 absolute transition-all",
          theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0",
        )}
      />
    </Button>
  )
}