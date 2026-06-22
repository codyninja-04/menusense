'use client'

import { useEffect, useMemo, useState } from 'react'
import type { MealLog } from '@/lib/types'
import { useGoals } from '@/hooks/useGoals'
import { Header } from '@/components/layout/Header'
import { WeeklyChart, type DayBar } from '@/components/log/WeeklyChart'

type DaySummary = {
  date: string
  label: string
  calories: number
  protein: number
  mealCount: number
}

function lastNDates(n: number): string[] {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
  const out: string[] = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    out.push(fmt.format(d))
  }
  return out
}

function weekdayLabel(date: string): string {
  return new Intl.DateTimeFormat('en-SG', {
    weekday: 'short',
    timeZone: 'Asia/Singapore'
  }).format(new Date(`${date}T12:00:00+08:00`))
}

export default function HistoryPage() {
  const { goals } = useGoals()
  const [days, setDays] = useState<DaySummary[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const dates = lastNDates(7)
      const results = await Promise.all(
        dates.map(async (date) => {
          const res = await fetch(`/api/meals?date=${date}`, { cache: 'no-store' })
          const { data } = (await res.json()) as { data: MealLog[] }
          const calories = data.reduce((s, m) => s + (m.calories ?? 0), 0)
          const protein = data.reduce((s, m) => s + (m.protein_g ?? 0), 0)
          return {
            date,
            label: weekdayLabel(date),
            calories,
            protein,
            mealCount: data.length
          }
        })
      )
      if (!cancelled) {
        setDays(results)
        setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const chartData: DayBar[] = useMemo(
    () => days.map((d) => ({ label: d.label, calories: d.calories })),
    [days]
  )

  const loggedDays = days.filter((d) => d.mealCount > 0)
  const avgCalories = loggedDays.length
    ? Math.round(loggedDays.reduce((s, d) => s + d.calories, 0) / loggedDays.length)
    : 0

  return (
    <div className="flex min-h-[calc(100dvh-57px)] flex-col">
      <Header title="History" subtitle="Last 7 days" />

      <div className="flex-1 space-y-5 px-5 py-5">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="mb-4 flex items-baseline justify-between">
            <div>
              <p className="text-[12px] text-muted">Daily average</p>
              <p className="tabular text-[24px] font-bold text-ink">
                {avgCalories}
                <span className="text-[14px] font-normal text-muted"> cal</span>
              </p>
            </div>
            <p className="tabular text-[12px] text-muted">Goal {goals.daily_calories}</p>
          </div>

          {loading ? (
            <div className="h-[180px] animate-pulse rounded-xl bg-line" />
          ) : (
            <WeeklyChart data={chartData} goal={goals.daily_calories} />
          )}
        </section>

        <section className="space-y-2.5">
          <h2 className="text-[15px] font-semibold text-ink">Daily breakdown</h2>
          {loading ? (
            <div className="space-y-2.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-[56px] animate-pulse rounded-xl bg-line" />
              ))}
            </div>
          ) : (
            [...days].reverse().map((d) => (
              <div
                key={d.date}
                className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3"
              >
                <div>
                  <p className="text-[14px] font-medium text-ink">{d.label}</p>
                  <p className="text-[12px] text-muted">
                    {d.mealCount} {d.mealCount === 1 ? 'meal' : 'meals'}
                  </p>
                </div>
                <p className="tabular text-[15px] font-semibold text-ink">
                  {d.calories}
                  <span className="text-[12px] font-normal text-muted"> cal</span>
                </p>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  )
}
