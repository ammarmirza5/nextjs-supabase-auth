"use client"
import { useSearchParams } from 'next/navigation'

export default function VerifyNotice() {
  const sp = useSearchParams()
  const show = sp?.get('verify') !== null
  if (!show) return null
  return (
    <div className="mb-4 rounded-md border border-blue-300 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
      Please verify your email address before logging in.
    </div>
  )
}
