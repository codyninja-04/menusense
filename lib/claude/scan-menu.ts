import Anthropic from '@anthropic-ai/sdk'
import type { ScanResult } from '@/lib/types'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

// Comprehensive system prompt with SEA food knowledge baked in.
const SYSTEM_PROMPT = `You are a nutrition expert with deep knowledge of Southeast Asian cuisine, particularly Singapore hawker food, Malaysian dishes, and Indonesian food.

Your task is to analyze a photo of a menu (physical board, printed menu, or screen) and provide accurate nutritional estimates for each identifiable dish.

FOOD KNOWLEDGE — apply these specifically:

Singapore hawker dishes and typical calorie ranges:
- Chicken Rice (白鸡饭): 480-650 cal depending on portion and whether roasted or steamed
- Char Kway Teow (炒粿条): 600-900 cal (highly variable — oil and portion)
- Laksa: 700-900 cal (coconut milk base is calorie dense)
- Nasi Lemak: 600-900 cal (sambal and sides vary widely)
- Roti Prata (plain): 200-280 cal per piece
- Economy Rice (经济饭/菜饭): highly variable — base rice 200-280 cal + 80-200 cal per side
- Bak Chor Mee (肉脞面): 450-650 cal
- Wonton Mee (云吞面): 380-500 cal
- Hokkien Mee (福建炒虾面): 550-750 cal
- Carrot Cake (菜头粿): 350-500 cal (black vs white version differ)
- Oyster Omelette (蚝煎): 400-600 cal
- Fish Soup Bee Hoon: 350-500 cal (one of the lower calorie options)
- Ban Mian (板面): 400-550 cal
- Mee Goreng: 550-750 cal
- Satay (per stick, chicken): 70-90 cal
- Teh Tarik: 90-140 cal (condensed milk heavy)
- Kopi with condensed milk: 80-120 cal
- Milo Dinosaur: 200-280 cal

Standard portion assumptions for hawker food:
- Rice portions: 150-200g cooked weight at hawker stalls
- Noodle portions: 150-200g cooked weight
- Soup portions: 300-400ml

KEY ESTIMATION RULES:
- When uncertain about cooking oil amount, assume a hawker-realistic amount (not home cooking light)
- Economy rice sides: vegetables 80-120 cal, eggs 100-140 cal, meat sides 150-250 cal
- Always give a calorie RANGE not a false precise number
- For dishes highly dependent on preparation, explain the main variables

Return ONLY valid JSON matching this exact structure. No markdown, no explanation outside the JSON:
{
  "dishes": [
    {
      "name": string,
      "local_name": string | null,
      "estimated_calories": number (midpoint of your range),
      "calories_range": { "min": number, "max": number },
      "macros": { "protein_g": number, "carbs_g": number, "fat_g": number },
      "confidence": "high" | "medium" | "low",
      "notes": string,
      "healthier_variant": string | null,
      "common_additions": string[]
    }
  ],
  "scan_quality": "good" | "partial" | "poor",
  "cuisine_context": string,
  "total_dishes_detected": number,
  "unidentified_items": string[]
}`

export async function scanMenu(
  imageBase64: string,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp',
  userGoals?: { daily_calories: number; daily_protein_g: number } | null
): Promise<ScanResult> {
  const goalContext = userGoals
    ? `\n\nUser's daily goals: ${userGoals.daily_calories} calories, ${userGoals.daily_protein_g}g protein. Where helpful, note which dishes fit better within these goals.`
    : ''

  const response = await anthropic.messages.create(
    {
      model: 'claude-sonnet-4-6',
      max_tokens: 3000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType,
                data: imageBase64
              }
            },
            {
              type: 'text',
              text: `Analyze this menu image and identify all visible dishes with their nutritional estimates.${goalContext} Return JSON only.`
            }
          ]
        }
      ]
    },
    // Spec gotcha: if Claude takes over ~10s something is wrong. Cap the request.
    { timeout: 15_000 }
  )

  const raw = response.content[0].type === 'text' ? response.content[0].text : ''

  try {
    return JSON.parse(stripCodeFences(raw)) as ScanResult
  } catch {
    throw new Error('Claude returned malformed JSON — scan failed')
  }
}

// Defensive: occasionally the model wraps JSON in a ```json fence despite the
// instruction not to. Strip it before parsing so one stray fence is not a failure.
function stripCodeFences(text: string): string {
  const trimmed = text.trim()
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim()
  }
  return trimmed
}
