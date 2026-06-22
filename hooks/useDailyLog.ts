import { useCallback, useEffect, useState } from 'react'
import type { DailyTotals, MealLog } from '@/lib/types'
import { sumMeals } from '@/lib/utils/macro-calc'

function todayInSGT(): string {
  // YYYY-MM-DD for "today" in Asia/Singapore, regardless of the device timezone.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())
}

export function useDailyLog(initialDate?: string) {
  const [date, setDate] = useState(initialDate ?? todayInSGT())
  const [meals, setMeals] = useState<MealLog[]>([])
  const [totals, setTotals] = useState<DailyTotals>(sumMeals([]))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/meals?date=${date}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Could not load your meals')
      const { data } = (await res.json()) as { data: MealLog[] }
      setMeals(data)
      setTotals(sumMeals(data))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [date])

  useEffect(() => {
    refresh()
  }, [refresh])

  const deleteMeal = useCallback(
    async (id: string) => {
      // Optimistic removal so the list feels instant.
      const previous = meals
      const next = meals.filter((m) => m.id !== id)
      setMeals(next)
      setTotals(sumMeals(next))

      const res = await fetch(`/api/meals/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        setMeals(previous)
        setTotals(sumMeals(previous))
        setError('Could not remove that meal')
      }
    },
    [meals]
  )

  return { date, setDate, meals, totals, loading, error, refresh, deleteMeal }
}
