// app/reset-password/request/actions.ts
'use server'
import { headers } from 'next/headers'
import { createServerSupabase } from '@/utils/supabase/server'

export type ActionState = { message: string | null }

export async function sendReset(_: ActionState, formData: FormData): Promise<ActionState> {
  const email = (formData.get('email') as string)?.trim()
  if (!email) return { message: 'Please enter your email.' }

  const supabase = await createServerSupabase()

  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000'
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https')
  const redirectTo = `${proto}://${host}/reset-password/update`

  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
  if (error) {
    console.error('Supabase resetPasswordForEmail error:', error)
    return { message: error.message }
  }

  return { message: 'If an account exists for that email, a reset link has been sent.' }
}
