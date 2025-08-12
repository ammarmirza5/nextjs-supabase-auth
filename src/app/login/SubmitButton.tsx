"use client"
import * as React from 'react'
import { useFormStatus } from 'react-dom'

export default function SubmitButton({
  children,
  formAction,
  className,
}: {
  children: React.ReactNode
  formAction: (formData: FormData) => void | Promise<void>
  className?: string
}) {
  const { pending } = useFormStatus()
  return (
    <button
      formAction={formAction}
      disabled={pending}
      className={
        'inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200 ' +
        (className ?? '')
      }
    >
      {pending ? 'Please wait…' : children}
    </button>
  )
}
