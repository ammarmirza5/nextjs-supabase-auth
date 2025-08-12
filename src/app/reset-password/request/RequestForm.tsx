"use client"
import { useFormState } from 'react-dom'
import { sendReset, type ActionState } from './actions'

const initial: ActionState = { message: null }

export default function RequestForm() {
  const [state, action] = useFormState(sendReset as any, initial)
  return (
    <form method="post" action={action} className="space-y-4">
      {state?.message ? (
        <div className="rounded-md border border-blue-300 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
          {state.message}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="block w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm outline-none ring-0 transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-600 dark:focus:ring-gray-800"
        />
      </div>

      <button
        className="inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
      >
        Send reset link
      </button>
    </form>
  )
}
