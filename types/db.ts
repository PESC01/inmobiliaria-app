export type Property = {
  id: string
  title: string
  price: number | null
  address: string | null
  city: string | null
  state: string | null
  type: string | null
  bedrooms: number | null
  bathrooms: number | null
  area: number | null
  description: string | null
  features: string[] | null
  images: string[] | null
  published: boolean | null
  map_url: string | null
  tiktok_url: string | null // <-- NEW
  created_at: string | null
}

export type Lead = {
  id: string
  property_id: string | null
  name: string | null
  phone: string | null
  message: string | null
  via_whatsapp: boolean | null
  created_at: string | null
}
