"use server"
import { createServerSupabase } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function signOut() {
  const supabase = await createServerSupabase()
  try {
    await supabase.auth.signOut()
  } catch (e) {
    console.warn('Supabase signOut failed:', e)
  }
  // Always send the user to the landing page after sign-out
  redirect('/')
}
