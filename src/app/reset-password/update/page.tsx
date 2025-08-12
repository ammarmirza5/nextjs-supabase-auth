"use client"
import { useState } from 'react'
import Link from 'next/link'
import { createBrowserSupabase } from '@/utils/supabase/browser'

export default function ResetUpdatePage() {
  const supabase = createBrowserSupabase()
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPending(true)
    setMessage(null)
    try {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Password updated. You can now log in with your new password.')
      }
    } catch (err: any) {
      setMessage(err?.message ?? 'Something went wrong')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-md items-center px-6">
        <div className="w-full">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Choose a new password</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              This page opens from the link in your email. Set a new password below.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <form onSubmit={onSubmit} className="space-y-4">
              {message ? (
                <div className="rounded-md border border-blue-300 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
                  {message}
                </div>
              ) : null}

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-sm font-medium">
                  New password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm outline-none ring-0 transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-600 dark:focus:ring-gray-800"
                />
              </div>

              <button
                disabled={pending}
                className="inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
              >
                {pending ? 'Please wait…' : 'Update password'}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
            Done? <Link href="/login" className="underline underline-offset-2">Go to login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
