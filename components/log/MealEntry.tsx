'use client'

import type { MealLog } from '@/lib/types'

const MEAL_EMOJI: Record<string, string> = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍪'
}

export function MealEntry({
  meal,
  onDelete
}: {
  meal: MealLog
  onDelete: (id: string) => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-canvas text-[18px]">
        {meal.meal_type ? MEAL_EMOJI[meal.meal_type] : '🍽️'}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-ink">{meal.dish_name}</p>
        <p className="tabular text-[12px] text-muted">
          {meal.calories ?? 0} cal · {Math.round(meal.protein_g ?? 0)}p{' '}
          {Math.round(meal.carbs_g ?? 0)}c {Math.round(meal.fat_g ?? 0)}f
          {meal.meal_type ? ` · ${meal.meal_type}` : ''}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onDelete(meal.id)}
        aria-label={`Remove ${meal.dish_name}`}
        className="flex-none rounded-lg p-2 text-muted active:bg-canvas"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0v14a1 1 0 01-1 1H6a1 1 0 01-1-1V6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  )
}
