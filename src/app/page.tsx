import Link from 'next/link'
import { createServerSupabase } from '@/utils/supabase/server'
import { signOut } from './actions'

export default async function Home() {
  const supabase = await createServerSupabase()
  const { data } = await supabase.auth.getUser()
  const user = data?.user

  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-3xl items-center px-6">
        <div className="w-full text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Supabase Auth Starter</h1>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            A minimal Next.js App Router example with Supabase email/password authentication.
          </p>

          <div className="mt-8 grid gap-3 sm:inline-flex">
            {!user ? (
              <>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
                >
                  Sign up
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-900 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-100 dark:ring-gray-700 dark:hover:bg-gray-800"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Signed in as <span className="font-medium text-gray-900 dark:text-gray-100">{user.email}</span>
                </p>
                <div className="sm:mt-2 flex gap-3 justify-center sm:justify-start">
                  <Link
                    href="/private"
                    className="inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
                  >
                    Go to your private page
                  </Link>
                  <form action={signOut}>
                    <button className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-900 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-100 dark:ring-gray-700 dark:hover:bg-gray-800">
                      Sign out
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>

          <p className="mt-10 text-xs text-gray-500 dark:text-gray-500">
            Tip: Use the navigation above to try signing up and logging in.
          </p>
        </div>
      </div>
    </div>
  )
}
