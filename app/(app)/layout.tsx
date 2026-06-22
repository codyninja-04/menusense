import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { BottomNav } from '@/components/layout/BottomNav'

// Shared shell for every signed-in screen: phone-width column with a sticky
// bottom tab bar. Auth is also enforced in middleware; this is a second guard
// so a server render never leaks for a logged-out user.
export default async function AppLayout({
  children
}: {
  children: React.ReactNode
}) {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col">
      <div className="flex-1">{children}</div>
      <BottomNav />
    </div>
  )
}
