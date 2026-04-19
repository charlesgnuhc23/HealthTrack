# HealthTrack (VitalTrack)

Next.js health shop app: **staff** roster and customer dashboards, **customer** portal with the same metric + Gantt layout, **en / zh-CN / zh-TW** via `next-intl`, **sage wellness** UI, **Chart.js** (client-only bundle) with zoom, **Supabase** wiring (optional demo mode).

## Location

`C:\Users\Charles\Documents\CodingProjects\HealthTrack`

## Run locally

```bash
cd C:\Users\Charles\Documents\CodingProjects\HealthTrack
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) (middleware redirects to a locale).

## Environment

Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key. If they are **missing**, sign-in forms still work in **demo mode** and navigate to the UI without real auth.

## Database

See [supabase/migrations/001_initial.sql](supabase/migrations/001_initial.sql) for a starter schema. Apply in the Supabase SQL editor, then implement RLS policies for `staff_users` vs `customers.auth_user_id`.

## Main routes

| Area | Path |
|------|------|
| Landing | `/[locale]` |
| Staff sign-in | `/[locale]/staff/sign-in` |
| Customers | `/[locale]/staff/customers` |
| Customer hub | `/[locale]/staff/customers/[id]` |
| Products | `/[locale]/staff/products` |
| Staff settings | `/[locale]/staff/settings` |
| Customer sign-in | `/[locale]/me/sign-in` |
| Customer dashboard | `/[locale]/me` |
| Customer settings | `/[locale]/me/settings` |

## Next steps

- Wire Supabase Auth + RLS and replace demo data with queries.
- Persist settings (locale, mass unit) to `staff_users` / `customers`.
- Implement “Log visit” and “Compare” API + DB writes.
- Deploy to Vercel with the same env vars.
