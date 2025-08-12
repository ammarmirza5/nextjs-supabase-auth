import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

type CookieOptions = {
  domain?: string
  path?: string
  maxAge?: number
  expires?: Date
  httpOnly?: boolean
  secure?: boolean
  sameSite?: 'lax' | 'strict' | 'none'
}

export async function updateSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anon) {
    // Avoid throwing in middleware; fail open to keep the app responsive.
    console.error('Missing Supabase environment variables')
    return NextResponse.next()
  }

  const res = NextResponse.next()

  const supabase = createServerClient(url, anon, {
    cookies: {
      // Per @supabase/ssr >=0.4, middleware must implement getAll and setAll
      getAll: () => {
        // Merge request and response cookies; response values take precedence
        const req = request.cookies.getAll().map(c => ({ name: c.name, value: c.value }))
        const rsp = res.cookies.getAll().map(c => ({ name: c.name, value: c.value }))
        const map = new Map<string, string>()
        for (const c of req) if (!map.has(c.name)) map.set(c.name, c.value)
        for (const c of rsp) map.set(c.name, c.value)
        return Array.from(map, ([name, value]) => ({ name, value }))
      },
      setAll: (cookies) => {
        for (const { name, value, options } of cookies) {
          // Use object overload for stable typings
          res.cookies.set({ name, value, ...(options ?? {}) })
        }
      },
    },
  })

  try {
    // Optional micro-optimization: skip if no sb* cookie exists
    // if (!Array.from(request.cookies.keys()).some(k => k.startsWith('sb'))) {
    //   return res
    // }

    // Triggers refresh if needed; updates go into `res` cookies
    await supabase.auth.getUser()
  } catch (e) {
    // Don't block the request if Supabase is unreachable
    console.warn('Supabase getUser failed in middleware:', e)
  }

  return res
}