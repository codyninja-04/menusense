# MenuSense

Point your phone camera at any restaurant menu, a hawker centre board, a printed menu, a tablet screen, or a whiteboard, and instantly get calorie estimates and macro breakdowns for every dish. Built specifically for Southeast Asian food, with deep knowledge of Singapore hawker dishes, Malaysian cuisine, and Indonesian food, where Western nutrition apps fall short.

After scanning you tap the dishes you ordered and they get added to your daily macro tracker, so over time you build a real picture of your eating without searching foreign food databases for dishes that do not exist in them.

## Tech stack

- Next.js 14 (App Router) configured as an installable PWA
- TypeScript in strict mode
- Supabase (PostgreSQL with row level security) for data and auth
- Claude API with vision input for the menu analysis, the core feature
- Browser camera via `getUserMedia` through a custom React hook
- Recharts for the macro ring and weekly trend charts
- Tailwind CSS for styling
- Deployed on Vercel (HTTPS is required for camera access)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

### Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
NEXT_PUBLIC_APP_URL=https://menusense.app
```

### Database

Run the SQL in `supabase/migrations/001_initial_schema.sql` against your Supabase project. It creates the `user_goals`, `scans`, and `meal_logs` tables, the `daily_nutrition` view, indexes, and row level security policies so every user only ever sees their own rows.

### PWA icons

The icons under `public/icons` are generated placeholders. Regenerate them any time with:

```bash
npm run icons
```

Replace them with a designed asset before launch.

## How it works

1. The scan screen opens the rear camera (or lets you upload a photo).
2. The captured image is resized and compressed in the browser before upload to keep cost and latency down. The raw image is never stored.
3. `/api/scan` sends the image to Claude with a system prompt full of Southeast Asian food knowledge and gets back structured JSON: dishes, calorie ranges, macros, confidence, and notes.
4. The result is saved (analysis only, not the image) and rendered as selectable dish cards.
5. You tick the dishes you ordered, pick a meal type, and they are written to your daily log.
6. The log and history screens show your daily ring, macro split, and a 7-day trend.

## Project notes

- `next.config.mjs` is used instead of `next.config.ts` because Next.js 14 only reads the JS form; native TypeScript config support arrived in Next 15.
- The PWA is wired up with `@ducanh2912/next-pwa`, the actively maintained fork of `next-pwa`.
- Calorie figures are estimates based on typical preparation and standard hawker portions. The app shows this disclaimer on the first scan result.
