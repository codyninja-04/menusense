'use client'

import { STATUS_COLOR, trackStatus } from '@/lib/utils/macro-calc'

type Stat = {
  label: string
  consumed: number
  goal: number
  accent: string
}

// Three mini stat boxes under the ring: protein / carbs / fat, each showing
// consumed vs goal and colour-coded by how close to (or over) the goal it is.
export function MacroStats({
  protein,
  carbs,
  fat,
  goals
}: {
  protein: number
  carbs: number
  fat: number
  goals: { daily_protein_g: number; daily_carbs_g: number; daily_fat_g: number }
}) {
  const stats: Stat[] = [
    { label: 'protein', consumed: protein, goal: goals.daily_protein_g, accent: '#3B82F6' },
    { label: 'carbs', consumed: carbs, goal: goals.daily_carbs_g, accent: '#F59E0B' },
    { label: 'fat', consumed: fat, goal: goals.daily_fat_g, accent: '#94A3B8' }
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((s) => {
        const status = trackStatus(s.consumed, s.goal)
        const pctFill = s.goal > 0 ? Math.min((s.consumed / s.goal) * 100, 100) : 0
        return (
          <div key={s.label} className="rounded-xl border border-line bg-white p-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.accent }} />
              <span className="text-[12px] capitalize text-muted">{s.label}</span>
            </div>
            <p className="tabular mt-1.5 text-[15px] font-semibold text-ink">
              {Math.round(s.consumed)}
              <span className="text-[12px] font-normal text-muted"> / {s.goal}g</span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
              <span
                className="block h-full rounded-full"
                style={{ width: `${pctFill}%`, backgroundColor: STATUS_COLOR[status] }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
