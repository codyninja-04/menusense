import { macroSplit } from '@/lib/utils/macro-calc'

// Horizontal bar split into protein / carbs / fat proportions, with the gram
// figures listed underneath. Used inside every DishCard.
export function MacroBar({
  protein_g,
  carbs_g,
  fat_g
}: {
  protein_g: number
  carbs_g: number
  fat_g: number
}) {
  const split = macroSplit(protein_g, carbs_g, fat_g)

  return (
    <div>
      <div className="flex h-2 overflow-hidden rounded-full bg-line">
        <span style={{ width: `${split.protein}%` }} className="bg-protein" />
        <span style={{ width: `${split.carbs}%` }} className="bg-carbs" />
        <span style={{ width: `${split.fat}%` }} className="bg-fat" />
      </div>
      <div className="tabular mt-2 flex items-center gap-3 text-[12px] text-muted">
        <Legend color="bg-protein" value={protein_g} label="protein" />
        <Legend color="bg-carbs" value={carbs_g} label="carbs" />
        <Legend color="bg-fat" value={fat_g} label="fat" />
      </div>
    </div>
  )
}

function Legend({ color, value, label }: { color: string; value: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      <span className="font-medium text-ink">{Math.round(value)}g</span> {label}
    </span>
  )
}
