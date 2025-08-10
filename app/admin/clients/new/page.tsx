"use client"

import LeadForm from "@/components/lead-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewLeadPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nuevo cliente</CardTitle>
      </CardHeader>
      <CardContent>
        <LeadForm mode="create" />
      </CardContent>
    </Card>
  )
}
