// app/reset-password/request/page.tsx
import RequestForm from './RequestForm'
import Link from 'next/link'

export default function ResetRequestPage() {
  return (
    <div className="min-h-svh w-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto flex min-h-svh max-w-md items-center px-6">
        <div className="w-full">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Enter your email to receive a reset link
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <RequestForm />
          </div>

          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
            Remembered it? <Link href="/login" className="underline underline-offset-2">Go back to login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
