// app/signup/page.tsx
import Link from 'next/link'
import SignupForm from './SignupForm'

export default function SignupPage() {
  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-md items-center px-6">
        <div className="w-full">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Sign up with your email and password
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <SignupForm />
          </div>

          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
            Already have an account?{' '}
            <Link href="/login" className="underline underline-offset-2">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
