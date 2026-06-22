'use client'

import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  XAxis
} from 'recharts'

export interface DayBar {
  label: string // e.g. "Mon"
  calories: number
}

// 7-day calorie bars with the daily goal drawn as a dashed reference line.
// Bars over the goal turn amber so overshoot days stand out at a glance.
export function WeeklyChart({
  data,
  goal
}: {
  data: DayBar[]
  goal: number
}) {
  return (
    <div className="h-[180px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: '#6B7280' }}
          />
          {goal > 0 && (
            <ReferenceLine
              y={goal}
              stroke="#9CA3AF"
              strokeDasharray="4 4"
              strokeWidth={1}
            />
          )}
          <Bar dataKey="calories" radius={[6, 6, 0, 0]} maxBarSize={28}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.calories > goal && goal > 0 ? '#D97706' : '#16A34A'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
