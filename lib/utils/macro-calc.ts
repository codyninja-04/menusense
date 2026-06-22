import type { DailyTotals, MealLog, UserGoals } from '@/lib/types'

export const DEFAULT_GOALS: UserGoals = {
  goal_type: 'custom',
  daily_calories: 2000,
  daily_protein_g: 150,
  daily_carbs_g: 200,
  daily_fat_g: 65
}

// Sum a day's worth of meal entries into a single totals object.
export function sumMeals(meals: MealLog[]): DailyTotals {
  return meals.reduce<DailyTotals>(
    (acc, meal) => ({
      total_calories: acc.total_calories + (meal.calories ?? 0),
      total_protein_g: acc.total_protein_g + (meal.protein_g ?? 0),
      total_carbs_g: acc.total_carbs_g + (meal.carbs_g ?? 0),
      total_fat_g: acc.total_fat_g + (meal.fat_g ?? 0),
      meal_count: acc.meal_count + 1
    }),
    {
      total_calories: 0,
      total_protein_g: 0,
      total_carbs_g: 0,
      total_fat_g: 0,
      meal_count: 0
    }
  )
}

export function pct(consumed: number, goal: number): number {
  if (goal <= 0) return 0
  return Math.round((consumed / goal) * 100)
}

export type TrackStatus = 'under' | 'close' | 'over'

// Green when comfortably under, amber when approaching the goal, red once over.
export function trackStatus(consumed: number, goal: number): TrackStatus {
  const ratio = goal <= 0 ? 0 : consumed / goal
  if (ratio > 1) return 'over'
  if (ratio >= 0.9) return 'close'
  return 'under'
}

export const STATUS_COLOR: Record<TrackStatus, string> = {
  under: '#16A34A',
  close: '#D97706',
  over: '#DC2626'
}

// Proportions of a single dish's macros, used to render the split MacroBar.
export function macroSplit(protein_g: number, carbs_g: number, fat_g: number) {
  const total = protein_g + carbs_g + fat_g
  if (total <= 0) return { protein: 0, carbs: 0, fat: 0 }
  return {
    protein: (protein_g / total) * 100,
    carbs: (carbs_g / total) * 100,
    fat: (fat_g / total) * 100
  }
}
