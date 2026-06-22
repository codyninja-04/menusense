'use client'

import { useState } from 'react'
import type { MealType } from '@/lib/types'

const MEAL_TYPES: { value: MealType; label: string; emoji: string }[] = [
  { value: 'breakfast', label: 'Breakfast', emoji: '🌅' },
  { value: 'lunch', label: 'Lunch', emoji: '☀️' },
  { value: 'dinner', label: 'Dinner', emoji: '🌙' },
  { value: 'snack', label: 'Snack', emoji: '🍪' }
]

// Sticky bottom CTA on the scan result page. Opens a meal-type sheet, then
// hands the chosen meal type back so the page can POST the selected dishes.
export function LogMealButton({
  count,
  onLog,
  isLogging
}: {
  count: number
  onLog: (mealType: MealType) => void
  isLogging: boolean
}) {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <>
      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 py-3 backdrop-blur">
        <button
          type="button"
          disabled={count === 0 || isLogging}
          onClick={() => setSheetOpen(true)}
          className="w-full rounded-xl bg-scan py-3.5 text-[15px] font-semibold text-white transition active:scale-[0.98] disabled:bg-line disabled:text-muted"
        >
          {count === 0
            ? 'Select dishes you ordered'
            : `Log ${count} ${count === 1 ? 'dish' : 'dishes'} to today's log`}
        </button>
      </div>

      {sheetOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/40"
          onClick={() => !isLogging && setSheetOpen(false)}
        >
          <div
            className="w-full max-w-app rounded-t-3xl bg-white px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
            <h3 className="text-[17px] font-semibold text-ink">Which meal is this?</h3>
            <p className="mt-1 text-[13px] text-muted">
              Adding {count} {count === 1 ? 'dish' : 'dishes'} to today.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {MEAL_TYPES.map((meal) => (
                <button
                  key={meal.value}
                  type="button"
                  disabled={isLogging}
                  onClick={() => onLog(meal.value)}
                  className="flex flex-col items-start gap-1 rounded-xl border border-line bg-canvas px-4 py-3 text-left active:scale-[0.98] disabled:opacity-60"
                >
                  <span className="text-[20px]">{meal.emoji}</span>
                  <span className="text-[14px] font-semibold text-ink">{meal.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
