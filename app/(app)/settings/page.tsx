'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Header } from '@/components/layout/Header'

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null))
  }, [supabase])

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="flex min-h-[calc(100dvh-57px)] flex-col">
      <Header title="Settings" />

      <div className="flex-1 space-y-6 px-5 py-5">
        {/* Account */}
        <section>
          <h2 className="mb-2.5 text-[13px] font-semibold text-muted">Account</h2>
          <div className="rounded-xl border border-line bg-white px-4 py-3.5">
            <p className="text-[12px] text-muted">Signed in as</p>
            <p className="mt-0.5 truncate text-[15px] font-medium text-ink">
              {email ?? '…'}
            </p>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h2 className="mb-2.5 text-[13px] font-semibold text-muted">Preferences</h2>
          <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
            <Row href="/goals" label="Daily goals" hint="Calories and macro targets" />
          </div>
        </section>

        {/* Plan */}
        <section>
          <h2 className="mb-2.5 text-[13px] font-semibold text-muted">Plan</h2>
          <div className="rounded-2xl border border-scan/30 bg-scan/5 p-4">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-semibold text-ink">Free plan</p>
              <span className="rounded-full bg-scan/15 px-2.5 py-0.5 text-[11px] font-semibold text-scan">
                Current
              </span>
            </div>
            <ul className="mt-2 space-y-1 text-[13px] text-muted">
              <li>5 scans per month</li>
              <li>7-day log history</li>
              <li>Single goal profile</li>
            </ul>
            <button
              type="button"
              className="mt-3 w-full rounded-xl bg-scan py-2.5 text-[14px] font-semibold text-white active:scale-[0.98]"
            >
              Upgrade to Pro — $6/month
            </button>
            <p className="mt-2 text-center text-[11px] text-muted">
              Unlimited scans, 90-day history, CSV export, multiple goal profiles
            </p>
          </div>
        </section>

        <button
          type="button"
          onClick={signOut}
          className="w-full rounded-xl border border-line bg-white py-3.5 text-[15px] font-semibold text-danger active:scale-[0.98]"
        >
          Sign out
        </button>
      </div>
    </div>
  )
}

function Row({ href, label, hint }: { href: string; label: string; hint: string }) {
  return (
    <Link href={href} className="flex items-center justify-between px-4 py-3.5 active:bg-canvas">
      <div>
        <p className="text-[15px] font-medium text-ink">{label}</p>
        <p className="text-[12px] text-muted">{hint}</p>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-muted">
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
