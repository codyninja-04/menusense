'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { DishAnalysis, MealType, ScanResult } from '@/lib/types'
import { DishCard } from '@/components/scan/DishCard'
import { LogMealButton } from '@/components/scan/LogMealButton'
import { Header } from '@/components/layout/Header'

const DISCLAIMER_KEY = 'menusense:accuracy-disclaimer-dismissed'

export function ScanResultClient({
  scanId,
  result
}: {
  scanId: string
  result: ScanResult
}) {
  const router = useRouter()
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [logging, setLogging] = useState(false)
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [showUnidentified, setShowUnidentified] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(DISCLAIMER_KEY) !== '1') setShowDisclaimer(true)
  }, [])

  function dismissDisclaimer() {
    localStorage.setItem(DISCLAIMER_KEY, '1')
    setShowDisclaimer(false)
  }

  function toggle(index: number) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const selectedDishes = useMemo(
    () => [...selected].map((i) => result.dishes[i]).filter(Boolean),
    [selected, result.dishes]
  )

  async function logSelected(mealType: MealType) {
    setLogging(true)
    try {
      await Promise.all(
        selectedDishes.map((dish) => postMeal(dish, mealType, scanId))
      )
      router.push('/log')
      router.refresh()
    } catch {
      setLogging(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100dvh-57px)] flex-col">
      <Header title="Scan results" subtitle={result.cuisine_context} />

      <div className="flex-1 space-y-3 px-5 py-4">
        {result.scan_quality === 'poor' && (
          <Banner tone="warning">
            Image quality was low, so results may be less accurate. Try retaking with
            better lighting.
          </Banner>
        )}

        {showDisclaimer && (
          <div className="rounded-xl border border-line bg-white p-3.5">
            <p className="text-[12.5px] leading-relaxed text-muted">
              Nutritional estimates are based on typical preparation methods and standard
              hawker portion sizes. Actual values vary depending on the cook, oil used, and
              your specific portion. Use these as a general guide, not precise measurements.
            </p>
            <button
              type="button"
              onClick={dismissDisclaimer}
              className="mt-2 text-[12.5px] font-semibold text-scan"
            >
              Got it
            </button>
          </div>
        )}

        {result.dishes.length === 0 && (
          <div className="rounded-2xl border border-line bg-white p-6 text-center">
            <p className="text-[14px] text-muted">
              No dishes could be read from that image. Try again with a clearer, closer
              shot of the menu.
            </p>
          </div>
        )}

        {result.dishes.map((dish, i) => (
          <DishCard
            key={`${dish.name}-${i}`}
            dish={dish}
            index={i}
            selected={selected.has(i)}
            onToggle={() => toggle(i)}
          />
        ))}

        {result.unidentified_items.length > 0 && (
          <div className="rounded-xl border border-line bg-white">
            <button
              type="button"
              onClick={() => setShowUnidentified((v) => !v)}
              className="flex w-full items-center justify-between px-4 py-3 text-left"
            >
              <span className="text-[13px] font-medium text-muted">
                {result.unidentified_items.length}{' '}
                {result.unidentified_items.length === 1 ? 'item' : 'items'} couldn&apos;t
                be identified
              </span>
              <Chevron open={showUnidentified} />
            </button>
            {showUnidentified && (
              <ul className="space-y-1 px-4 pb-3 text-[13px] text-muted">
                {result.unidentified_items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <LogMealButton count={selectedDishes.length} onLog={logSelected} isLogging={logging} />
    </div>
  )
}

async function postMeal(dish: DishAnalysis, mealType: MealType, scanId: string) {
  const res = await fetch('/api/meals', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      meal_type: mealType,
      dish_name: dish.name,
      local_name: dish.local_name,
      scan_id: scanId,
      calories: dish.estimated_calories,
      protein_g: dish.macros.protein_g,
      carbs_g: dish.macros.carbs_g,
      fat_g: dish.macros.fat_g,
      is_estimated: true,
      confidence: dish.confidence,
      notes: dish.notes || null
    })
  })
  if (!res.ok) throw new Error('Failed to log meal')
}

function Banner({
  tone,
  children
}: {
  tone: 'warning'
  children: React.ReactNode
}) {
  const styles = {
    warning: 'border-warning/30 bg-warning/10 text-warning'
  }[tone]
  return (
    <div className={`rounded-xl border px-3.5 py-3 text-[13px] leading-relaxed ${styles}`}>
      {children}
    </div>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
