import {
  createServerClient as createSupabaseServerClient,
  type CookieOptions
} from '@supabase/ssr'
import { cookies } from 'next/headers'

type CookieToSet = { name: string; value: string; options: CookieOptions }

// Server-side Supabase client wired into Next.js cookies so RLS-protected
// queries run as the signed-in user. Use inside route handlers and server
// components. Cookie writes are wrapped in try/catch because Server Components
// are not allowed to mutate cookies; the middleware refreshes the session there.
export function createServerClient() {
  const cookieStore = cookies()

  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: CookieToSet[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Called from a Server Component — safe to ignore, middleware handles refresh.
          }
        }
      }
    }
  )
}
