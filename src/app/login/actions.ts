// app/login/actions.ts
'use server'
import { createServerSupabase } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export type ActionState = { message: string | null }

export async function signup(_: ActionState, formData: FormData): Promise<ActionState> {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const supabase = await createServerSupabase()

    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
        console.error('Supabase signUp error:', error)
        return { message: error.message }
    }
    // After signup, send user to login and show verification hint
    redirect('/login?verify=1')
}

export async function login(_: ActionState, formData: FormData): Promise<ActionState | void> {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const supabase = await createServerSupabase()

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
        console.error('Supabase signIn error:', error)
        return { message: error.message }
    }
    redirect('/private')
}
