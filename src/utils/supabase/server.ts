import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createServerSupabase() {
    // Next.js dynamic API must be awaited before usage
    const cookieStore = await cookies()

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll().map(c => ({ name: c.name, value: c.value }))
                },
                setAll(cookies) {
                    for (const { name, value, options } of cookies) {
                        cookieStore.set({ name, value, ...(options ?? {}) })
                    }
                },
            }
        }
    )
}
