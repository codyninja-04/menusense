import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('user_goals')
    .select('goal_type, daily_calories, daily_protein_g, daily_carbs_g, daily_fat_g')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function PUT(request: Request) {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  const { data, error } = await supabase
    .from('user_goals')
    .upsert(
      {
        user_id: user.id,
        goal_type: body.goal_type,
        daily_calories: body.daily_calories,
        daily_protein_g: body.daily_protein_g,
        daily_carbs_g: body.daily_carbs_g,
        daily_fat_g: body.daily_fat_g,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'user_id' }
    )
    .select('goal_type, daily_calories, daily_protein_g, daily_carbs_g, daily_fat_g')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}
