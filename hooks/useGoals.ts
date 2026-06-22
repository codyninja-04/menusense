import { useCallback, useEffect, useState } from 'react'
import type { UserGoals } from '@/lib/types'
import { DEFAULT_GOALS } from '@/lib/utils/macro-calc'

export function useGoals() {
  const [goals, setGoals] = useState<UserGoals>(DEFAULT_GOALS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/goals', { cache: 'no-store' })
      if (!res.ok) throw new Error('Could not load goals')
      const { data } = (await res.json()) as { data: UserGoals | null }
      setGoals(data ?? DEFAULT_GOALS)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const save = useCallback(async (next: UserGoals) => {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/goals', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next)
      })
      if (!res.ok) throw new Error('Could not save goals')
      const { data } = (await res.json()) as { data: UserGoals }
      setGoals(data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      return false
    } finally {
      setSaving(false)
    }
  }, [])

  return { goals, loading, saving, error, refresh, save }
}
