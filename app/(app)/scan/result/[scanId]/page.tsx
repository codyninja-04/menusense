import { notFound } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import type { ScanResult } from '@/lib/types'
import { ScanResultClient } from './ScanResultClient'

// Server component: load the stored scan for this user and hand the analysis to
// the interactive client view. The image itself is never stored, only the result.
export default async function ScanResultPage({
  params
}: {
  params: { scanId: string }
}) {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) notFound()

  const { data: scan } = await supabase
    .from('scans')
    .select('id, analysis_result')
    .eq('id', params.scanId)
    .eq('user_id', user.id)
    .single()

  if (!scan) notFound()

  return (
    <ScanResultClient
      scanId={scan.id}
      result={scan.analysis_result as ScanResult}
    />
  )
}
