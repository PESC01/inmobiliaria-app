import { createClient, type SupabaseClient } from "@supabase/supabase-js"

// Optional: Server-side Supabase client if you want to run server actions with service role.
// Do not expose SERVICE_ROLE on the client. Only use on the server.
export function getSupabaseServerClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceRoleKey) {
    console.warn("Server Supabase env vars missing. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.")
  }
  return createClient(url ?? "", serviceRoleKey ?? "")
}
