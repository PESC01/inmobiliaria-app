"use client"

import PropertyForm from "@/components/property-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewPropertyPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nuevo inmueble</CardTitle>
      </CardHeader>
      <CardContent>
        <PropertyForm />
      </CardContent>
    </Card>
  )
}
