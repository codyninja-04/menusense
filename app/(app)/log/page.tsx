'use client'

import Link from 'next/link'
import { useDailyLog } from '@/hooks/useDailyLog'
import { useGoals } from '@/hooks/useGoals'
import { Header } from '@/components/layout/Header'
import { MacroRing } from '@/components/log/MacroRing'
import { MacroStats } from '@/components/log/MacroStats'
import { MealEntry } from '@/components/log/MealEntry'

const MEAL_ORDER = ['breakfast', 'lunch', 'dinner', 'snack'] as const

export default function LogPage() {
  const { meals, totals, loading, error, deleteMeal } = useDailyLog()
  const { goals } = useGoals()

  const todayLabel = new Intl.DateTimeFormat('en-SG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Singapore'
  }).format(new Date())

  return (
    <div className="flex min-h-[calc(100dvh-57px)] flex-col">
      <Header title="Today" subtitle={todayLabel} />

      <div className="flex-1 space-y-6 px-5 py-5">
        {/* Ring + macros */}
        <section className="rounded-2xl border border-line bg-white p-5">
          <MacroRing consumed={totals.total_calories} goal={goals.daily_calories} />
          <div className="mt-5">
            <MacroStats
              protein={totals.total_protein_g}
              carbs={totals.total_carbs_g}
              fat={totals.total_fat_g}
              goals={goals}
            />
          </div>
        </section>

        {/* Meals */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-ink">
              Meals{' '}
              {totals.meal_count > 0 && (
                <span className="text-muted">({totals.meal_count})</span>
              )}
            </h2>
            <Link href="/scan" className="text-[13px] font-semibold text-scan">
              + Scan a menu
            </Link>
          </div>

          {error && (
            <p className="rounded-lg bg-danger/10 px-3 py-2.5 text-[13px] text-danger">
              {error}
            </p>
          )}

          {loading ? (
            <div className="space-y-2.5">
              {[0, 1].map((i) => (
                <div key={i} className="h-[68px] animate-pulse rounded-xl bg-line" />
              ))}
            </div>
          ) : meals.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="space-y-2.5">
              {[...meals]
                .sort(
                  (a, b) =>
                    MEAL_ORDER.indexOf((a.meal_type ?? 'snack') as never) -
                    MEAL_ORDER.indexOf((b.meal_type ?? 'snack') as never)
                )
                .map((meal) => (
                  <MealEntry key={meal.id} meal={meal} onDelete={deleteMeal} />
                ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center">
      <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-scan/10">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="#16A34A" strokeWidth="2" />
          <path
            d="M3 8V5a2 2 0 012-2h3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M21 16v3a2 2 0 01-2 2h-3"
            stroke="#16A34A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-[14px] font-medium text-ink">Nothing logged yet today</p>
      <p className="mt-1 text-[13px] text-muted">
        Scan a menu and tap the dishes you ordered to start tracking.
      </p>
      <Link
        href="/scan"
        className="mt-4 inline-block rounded-xl bg-scan px-5 py-2.5 text-[14px] font-semibold text-white active:scale-[0.98]"
      >
        Scan a menu
      </Link>
    </div>
  )
}
