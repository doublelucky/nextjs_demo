import { auth } from '@/lib/auth'
import { logout } from '@/app/actions/auth'
import Link from 'next/link'

export default async function Home() {
  const session = await auth()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="flex flex-col items-center gap-6 text-center">
        {session?.user ? (
          <>
            <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
              Welcome, {session.user.name}
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              You are logged in as {session.user.email}
            </p>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Logout
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
              Welcome
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Please log in or create an account.
            </p>
            <div className="flex gap-4">
              <Link
                href="/login"
                className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-lg border border-zinc-300 px-6 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                Sign Up
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
