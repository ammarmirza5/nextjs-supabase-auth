"use client"
import { useFormState } from 'react-dom'
import SubmitButton from './SubmitButton'
import { signup } from '../login/actions'

type ActionState = { message: string | null }

const initialState: ActionState = { message: null }

export default function SignupForm() {
  const [state, formAction] = useFormState(signup as any, initialState)
  return (
    <form method="post" action={formAction} className="space-y-4">
      {state?.message ? (
        <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
          {state.message}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="block w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm outline-none ring-0 transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-600 dark:focus:ring-gray-800"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="••••••••"
          className="block w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm outline-none ring-0 transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-600 dark:focus:ring-gray-800"
        />
      </div>

      <div className="pt-2">
        <SubmitButton formAction={formAction as any}>Sign up</SubmitButton>
      </div>
    </form>
  )
}
