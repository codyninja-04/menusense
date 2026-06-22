'use client'

import { RadialBar, RadialBarChart, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { STATUS_COLOR, trackStatus } from '@/lib/utils/macro-calc'

// Calories consumed vs goal as a ring. Center shows the number; the fill colour
// shifts green -> amber -> red as you approach and pass the goal.
export function MacroRing({
  consumed,
  goal
}: {
  consumed: number
  goal: number
}) {
  const status = trackStatus(consumed, goal)
  const color = STATUS_COLOR[status]
  const remaining = Math.max(goal - consumed, 0)

  // Clamp the visual fill to 100% even when the user goes over.
  const value = goal > 0 ? Math.min((consumed / goal) * 100, 100) : 0
  const data = [{ name: 'calories', value }]

  return (
    <div className="relative mx-auto h-[200px] w-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="78%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar
            background={{ fill: '#E5E7EB' }}
            dataKey="value"
            cornerRadius={12}
            fill={color}
            isAnimationActive
            animationDuration={800}
          />
        </RadialBarChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="tabular text-[34px] font-bold leading-none text-ink">
          {Math.round(consumed)}
        </span>
        <span className="tabular mt-1 text-[13px] text-muted">/ {goal} cal</span>
        <span className="mt-1.5 text-[12px] font-medium" style={{ color }}>
          {status === 'over'
            ? `${Math.round(consumed - goal)} over`
            : `${Math.round(remaining)} left`}
        </span>
      </div>
    </div>
  )
}
