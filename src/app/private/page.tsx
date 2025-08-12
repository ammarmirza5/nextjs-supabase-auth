// app/private/page.tsx
import { redirect } from 'next/navigation'
import { createServerSupabase } from '@/utils/supabase/server'
import { signOut } from '../actions'

export default async function PrivatePage() {
  const supabase = await createServerSupabase()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect('/login')
  }

  const user = data.user

  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-3xl items-center px-6">
        <div className="w-full">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              You are signed in as <span className="font-medium text-gray-900 dark:text-gray-100">{user.email}</span>
            </p>

            <div className="mt-6 grid gap-3 sm:inline-flex">
              <a
                href="/"
                className="inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
              >
                Back to home
              </a>
              <form action={signOut}>
                <button className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-900 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-100 dark:ring-gray-700 dark:hover:bg-gray-800">
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
