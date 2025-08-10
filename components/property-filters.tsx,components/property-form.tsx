"use client"

// components/property-filters.tsx
import { useState } from "react"
import { SelectContent, SelectItem } from "./Select"
import { PROPERTY_TYPES } from "./constants"

interface Filters {
  search: string
  city: string
  type: string
  minPrice: string
  maxPrice: string
  minBeds: string
}

const PropertyFilters: React.FC = ({ initial }) => {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    city: "",
    type: "", // antes: "Todos"
    minPrice: "",
    maxPrice: "",
    minBeds: "",
    ...(initial ?? {}),
  })

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [key]: value,
    }))
  }

  return (
    <div>
      <SelectContent>
        <SelectItem value="">Todos</SelectItem>
        {PROPERTY_TYPES.map((t) => (
          <SelectItem key={t.value} value={t.value}>
            {t.label}
          </SelectItem>
        ))}
      </SelectContent>
      <button onClick={() => setFilters({ search: "", city: "", type: "", minPrice: "", maxPrice: "", minBeds: "" })}>
        Limpiar
      </button>
    </div>
  )
}

export default PropertyFilters

// components/property-form.tsx
import type React from "react"
import { useState } from "react"
import { Form, Input, Select } from "./Form"
import { PROPERTY_TYPES } from "./constants"

interface PropertyFormProps {
  onSubmit: (data: any) => void
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    type: "",
    price: "",
    beds: "",
  })

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const { name, city, type, price, beds } = formData
    const typeValue = type === "Sin especificar" ? null : type // Guarda null cuando el tipo sea "Sin especificar"
    const payload = {
      name,
      city,
      type: typeValue,
      price,
      beds,
    }
    onSubmit(payload)
  }

  const handleChange = (key: keyof typeof formData, value: string) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }))
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input label="Nombre" value={formData.name} onChange={(value) => handleChange("name", value)} />
      <Input label="Ciudad" value={formData.city} onChange={(value) => handleChange("city", value)} />
      <Select
        label="Tipo"
        value={formData.type}
        onChange={(value) => handleChange("type", value)}
        options={[{ value: "Sin especificar", label: "Sin especificar" }, ...PROPERTY_TYPES]}
      />
      <Input label="Precio" value={formData.price} onChange={(value) => handleChange("price", value)} />
      <Input label="Habitaciones" value={formData.beds} onChange={(value) => handleChange("beds", value)} />
      <button type="submit">Enviar</button>
    </Form>
  )
}

export default PropertyForm;
