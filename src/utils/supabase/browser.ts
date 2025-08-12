import { createBrowserClient } from '@supabase/ssr'

export function createBrowserSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  // In the browser we expect these to be defined; returning a client will throw
  // if not, but typical usage confines env checks to middleware.
  return createBrowserClient(
    url as string,
    anon as string,
  )
}
