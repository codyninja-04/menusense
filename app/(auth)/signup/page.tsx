'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo:
          typeof window !== 'undefined' ? `${window.location.origin}/scan` : undefined
      }
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // When email confirmation is on, there is no active session yet.
    if (!data.session) {
      setNotice('Check your inbox to confirm your email, then sign in.')
      setLoading(false)
      return
    }

    router.push('/goals')
    router.refresh()
  }

  return (
    <main className="app-shell flex flex-col px-6 py-12">
      <header className="mb-10">
        <h1 className="text-2xl font-bold text-ink">Create your account</h1>
        <p className="mt-1.5 text-[14px] text-muted">
          Free to start. 5 scans a month, no card needed.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-ink">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-muted focus:border-scan focus:ring-2 focus:ring-scan/20"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-ink">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            minLength={6}
            required
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-muted focus:border-scan focus:ring-2 focus:ring-scan/20"
          />
        </label>

        {error && (
          <p className="rounded-lg bg-danger/10 px-3 py-2.5 text-[13px] text-danger">
            {error}
          </p>
        )}
        {notice && (
          <p className="rounded-lg bg-scan/10 px-3 py-2.5 text-[13px] text-scan">{notice}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-scan py-3.5 text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-[14px] text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-scan">
          Sign in
        </Link>
      </p>
    </main>
  )
}
