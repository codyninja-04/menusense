'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { UserGoals } from '@/lib/types'
import { useGoals } from '@/hooks/useGoals'
import { Header } from '@/components/layout/Header'

type GoalType = UserGoals['goal_type']

// Sensible starting macros for each preset. Picking a preset fills the fields,
// which the user can still hand-tune (that flips goal_type to 'custom').
const PRESETS: Record<Exclude<GoalType, 'custom'>, Omit<UserGoals, 'goal_type'>> = {
  cut: { daily_calories: 1700, daily_protein_g: 160, daily_carbs_g: 140, daily_fat_g: 55 },
  maintain: { daily_calories: 2200, daily_protein_g: 150, daily_carbs_g: 230, daily_fat_g: 70 },
  bulk: { daily_calories: 2800, daily_protein_g: 180, daily_carbs_g: 320, daily_fat_g: 85 }
}

const PRESET_LABELS: { value: GoalType; label: string }[] = [
  { value: 'cut', label: 'Cut' },
  { value: 'maintain', label: 'Maintain' },
  { value: 'bulk', label: 'Bulk' },
  { value: 'custom', label: 'Custom' }
]

export default function GoalsPage() {
  const router = useRouter()
  const { goals, loading, saving, save } = useGoals()
  const [draft, setDraft] = useState<UserGoals>(goals)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!loading) setDraft(goals)
  }, [loading, goals])

  function choosePreset(type: GoalType) {
    if (type === 'custom') {
      setDraft((d) => ({ ...d, goal_type: 'custom' }))
      return
    }
    setDraft({ goal_type: type, ...PRESETS[type] })
  }

  function updateField(field: keyof Omit<UserGoals, 'goal_type'>, value: number) {
    // Hand-editing a number means this is no longer a clean preset.
    setDraft((d) => ({ ...d, goal_type: 'custom', [field]: value }))
  }

  async function handleSave() {
    const ok = await save(draft)
    if (ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    }
  }

  return (
    <div className="flex min-h-[calc(100dvh-57px)] flex-col">
      <Header
        title="Daily goals"
        subtitle="Set the targets your log measures against"
        action={
          <button
            type="button"
            onClick={() => router.push('/settings')}
            className="text-[13px] font-semibold text-muted"
          >
            Done
          </button>
        }
      />

      <div className="flex-1 space-y-6 px-5 py-5">
        <section>
          <h2 className="mb-2.5 text-[13px] font-semibold text-muted">Preset</h2>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_LABELS.map((p) => {
              const active = draft.goal_type === p.value
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => choosePreset(p.value)}
                  className={`rounded-xl border py-2.5 text-[13px] font-semibold transition ${
                    active
                      ? 'border-scan bg-scan text-white'
                      : 'border-line bg-white text-ink'
                  }`}
                >
                  {p.label}
                </button>
              )
            })}
          </div>
        </section>

        <section className="space-y-3">
          <NumberField
            label="Daily calories"
            unit="cal"
            value={draft.daily_calories}
            onChange={(v) => updateField('daily_calories', v)}
          />
          <NumberField
            label="Protein"
            unit="g"
            value={draft.daily_protein_g}
            onChange={(v) => updateField('daily_protein_g', v)}
          />
          <NumberField
            label="Carbs"
            unit="g"
            value={draft.daily_carbs_g}
            onChange={(v) => updateField('daily_carbs_g', v)}
          />
          <NumberField
            label="Fat"
            unit="g"
            value={draft.daily_fat_g}
            onChange={(v) => updateField('daily_fat_g', v)}
          />
        </section>
      </div>

      <div className="sticky bottom-0 border-t border-line bg-white/95 px-5 py-3 backdrop-blur">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-xl bg-scan py-3.5 text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-60"
        >
          {saved ? 'Saved' : saving ? 'Saving…' : 'Save goals'}
        </button>
      </div>
    </div>
  )
}

function NumberField({
  label,
  unit,
  value,
  onChange
}: {
  label: string
  unit: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3">
      <span className="text-[14px] font-medium text-ink">{label}</span>
      <span className="flex items-center gap-1.5">
        <input
          type="number"
          inputMode="numeric"
          value={value}
          min={0}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="tabular w-20 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-right text-[15px] font-semibold text-ink outline-none focus:border-scan"
        />
        <span className="w-7 text-[13px] text-muted">{unit}</span>
      </span>
    </label>
  )
}
