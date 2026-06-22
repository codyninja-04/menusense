'use client'

import type { DishAnalysis } from '@/lib/types'
import { ConfidenceBadge } from './ConfidenceBadge'
import { MacroBar } from './MacroBar'

// One dish result. In the scan results flow the card is selectable: tapping it
// (or its checkbox) toggles whether it gets logged. `index` drives the
// staggered fade-in so cards cascade in as results render.
export function DishCard({
  dish,
  index = 0,
  selected,
  onToggle
}: {
  dish: DishAnalysis
  index?: number
  selected: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      style={{ animationDelay: `${index * 150}ms` }}
      className={`animate-fade-in-up block w-full rounded-2xl border bg-white p-4 text-left transition-colors ${
        selected ? 'border-scan ring-2 ring-scan/20' : 'border-line'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[18px] font-semibold leading-tight text-ink">{dish.name}</h3>
          {dish.local_name && (
            <p className="mt-0.5 text-[13px] text-muted">{dish.local_name}</p>
          )}
        </div>
        <div className="flex flex-none items-center gap-2">
          <ConfidenceBadge level={dish.confidence} />
          <Checkbox checked={selected} />
        </div>
      </div>

      {/* Calorie display */}
      <div className="mt-3 flex items-baseline gap-2">
        <span className="tabular text-[40px] font-bold leading-none text-ink">
          {dish.estimated_calories}
        </span>
        <span className="text-[15px] font-medium text-muted">cal</span>
        <span className="tabular text-[12px] text-muted">
          ({dish.calories_range.min}–{dish.calories_range.max} range)
        </span>
      </div>

      {/* Macro bar */}
      <div className="mt-4">
        <MacroBar
          protein_g={dish.macros.protein_g}
          carbs_g={dish.macros.carbs_g}
          fat_g={dish.macros.fat_g}
        />
      </div>

      {/* Notes */}
      {dish.notes && (
        <p className="mt-3 rounded-lg bg-canvas px-3 py-2.5 text-[13px] leading-relaxed text-muted">
          {dish.notes}
        </p>
      )}

      {/* Healthier variant */}
      {dish.healthier_variant && (
        <div className="mt-2 flex items-start gap-2 rounded-lg bg-scan/8 px-3 py-2.5">
          <LeafIcon />
          <p className="text-[13px] leading-relaxed text-scan">{dish.healthier_variant}</p>
        </div>
      )}

      {/* Common additions */}
      {dish.common_additions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {dish.common_additions.map((add) => (
            <span
              key={add}
              className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[12px] text-muted"
            >
              {add}
            </span>
          ))}
        </div>
      )}
    </button>
  )
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      className={`inline-flex h-6 w-6 flex-none items-center justify-center rounded-md border-2 ${
        checked ? 'border-scan bg-scan text-white' : 'border-line bg-white'
      }`}
    >
      {checked && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  )
}

function LeafIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="mt-0.5 flex-none text-scan"
    >
      <path
        d="M11 21c-4 0-7-3-7-7 0-5 5-9 16-10-1 11-5 16-9 17z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 17c2-4 5-6 8-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
