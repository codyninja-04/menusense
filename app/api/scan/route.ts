import { createServerClient } from '@/lib/supabase/server'
import { scanMenu } from '@/lib/claude/scan-menu'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = createServerClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { imageBase64, mimeType, locationLabel } = await request.json()

  if (!imageBase64 || !mimeType) {
    return NextResponse.json({ error: 'Image data is required' }, { status: 400 })
  }

  // Fetch user goals for personalized scanning.
  const { data: goals } = await supabase
    .from('user_goals')
    .select('daily_calories, daily_protein_g')
    .eq('user_id', user.id)
    .single()

  try {
    const result = await scanMenu(imageBase64, mimeType, goals)

    // Store scan result (not the image — just the analysis).
    const { data: scan } = await supabase
      .from('scans')
      .insert({
        user_id: user.id,
        analysis_result: result,
        cuisine_context: result.cuisine_context,
        dish_count: result.dishes.length,
        location_label: locationLabel || null
      })
      .select()
      .single()

    return NextResponse.json({ data: result, scanId: scan?.id })
  } catch (err) {
    console.error('Scan failed:', err)
    return NextResponse.json(
      { error: 'Menu analysis failed. Please try with a clearer image.' },
      { status: 500 }
    )
  }
}
