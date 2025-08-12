// app/login/page.tsx
import Link from 'next/link'
import LoginForm from './LoginForm'
import VerifyNotice from './VerifyNotice'
import { Suspense } from 'react'

export default function LoginPage() {
  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-md items-center px-6">
        <div className="w-full">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Sign in to your account
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <Suspense fallback={null}>
              <VerifyNotice />
            </Suspense>
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
            Don’t have an account? <Link href="/signup" className="underline underline-offset-2">Sign up</Link> · <Link href="/reset-password/request" className="underline underline-offset-2">Forgot password?</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
