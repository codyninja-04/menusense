import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'

// Landing page. If already signed in, jump straight to the scanner.
export default async function HomePage() {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (user) redirect('/scan')

  return (
    <main className="app-shell flex flex-col px-6 py-12">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-scan">
          <LensMark />
        </div>

        <h1 className="text-3xl font-bold leading-tight text-ink">
          Scan any menu.
          <br />
          Know the calories.
        </h1>

        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Point your camera at a hawker board, printed menu, or tablet screen and get
          instant calorie and macro estimates. Built for Singapore hawker, Malaysian,
          and Indonesian food the Western apps get wrong.
        </p>

        <ul className="mt-8 space-y-3 text-[14px] text-ink">
          <Feature>Real hawker portion estimates, not US database guesses</Feature>
          <Feature>Tap what you ordered to build your daily macro log</Feature>
          <Feature>Works offline as an installable app on your phone</Feature>
        </ul>
      </div>

      <div className="space-y-3 pt-8">
        <Link
          href="/signup"
          className="block w-full rounded-xl bg-scan py-3.5 text-center text-[15px] font-semibold text-white active:scale-[0.98]"
        >
          Get started
        </Link>
        <Link
          href="/login"
          className="block w-full rounded-xl border border-line bg-white py-3.5 text-center text-[15px] font-semibold text-ink active:scale-[0.98]"
        >
          I already have an account
        </Link>
      </div>
    </main>
  )
}

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-scan/10 text-scan">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  )
}

function LensMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="3.5" fill="white" />
    </svg>
  )
}
