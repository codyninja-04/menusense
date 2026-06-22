export interface DishAnalysis {
  name: string
  local_name: string | null
  estimated_calories: number
  calories_range: { min: number; max: number }
  macros: {
    protein_g: number
    carbs_g: number
    fat_g: number
  }
  confidence: 'high' | 'medium' | 'low'
  notes: string // e.g. "Varies significantly with rice portion size"
  healthier_variant: string | null // e.g. "Ask for less rice, sauce on the side"
  common_additions: string[] // e.g. ["Extra gravy (+80 cal)", "Egg (+70 cal)"]
}

export interface ScanResult {
  dishes: DishAnalysis[]
  scan_quality: 'good' | 'partial' | 'poor'
  cuisine_context: string
  total_dishes_detected: number
  unidentified_items: string[] // items Claude saw but couldn't identify
}

export interface MealLog {
  id: string
  user_id: string
  logged_at: string
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null
  dish_name: string
  local_name: string | null
  scan_id: string | null
  calories: number | null
  protein_g: number | null
  carbs_g: number | null
  fat_g: number | null
  is_estimated: boolean
  confidence: 'high' | 'medium' | 'low' | null
  notes: string | null
}

export interface DailyTotals {
  total_calories: number
  total_protein_g: number
  total_carbs_g: number
  total_fat_g: number
  meal_count: number
}

export interface UserGoals {
  goal_type: 'cut' | 'bulk' | 'maintain' | 'custom'
  daily_calories: number
  daily_protein_g: number
  daily_carbs_g: number
  daily_fat_g: number
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface ScanRecord {
  id: string
  user_id: string
  scanned_at: string
  analysis_result: ScanResult
  cuisine_context: string | null
  dish_count: number | null
  location_label: string | null
}
