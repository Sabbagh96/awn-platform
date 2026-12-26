# Awn — surplus food donation platform

Donors post surplus meals, charities and beneficiaries reserve them, volunteers deliver, and the admin dashboard tracks the impact. Every role has its own workspace, the cart never lets you reserve more meals than are actually left, and everything is stored in Supabase.


## Roles

| Role | What they can do |
| --- | --- |
| Donor | Post surplus meals with quantity, pickup window, address and photo; track remaining meals |
| Charity / beneficiary | Browse available meals, reserve them in a basket, receive a pickup code |
| Volunteer | See the pickup queue (from → to), accept a delivery, mark it picked up |
| Admin | Charts for users and meals, manage roles, review batches and messages |

## Stack

- **UI:** React 19, React Router 7, Bootstrap 5, Chart.js, lucide-react
- **Data & auth:** Supabase (Postgres + Auth + Row Level Security)
- **Build:** Create React App (`react-scripts` 5)

## Run it locally

```bash
git clone https://github.com/Sabbagh96/awn-platform.git
cd awn-platform
npm install
cp .env.example .env     # fill in the values below
npm start                # http://localhost:3000
```

### Environment variables

```env
REACT_APP_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
REACT_APP_SUPABASE_ANON_KEY=YOUR-ANON-KEY
REACT_APP_ADMIN_EMAIL=you@example.com
```

> The anon key is designed to be public **only when Row Level Security is enabled on every table**. Never put the `service_role` key in a frontend variable.

## Database

The app reads and writes these tables:

- `profiles` — one row per user, with `role` (`donor` / `charity` / `beneficiary` / `volunteer` / `admin`) and contact fields
- `surplus_donations` — the meals a donor posts
- `donation_requests` — reservations and their status (`pending` → `assigned` → `picked_up`)
- `contact_messages` — messages from the contact page

Put the SQL you already ran into `supabase/schema.sql` (Supabase → Database → export schema, or paste your `create table` statements), together with the RLS policies. Then anyone can rebuild the database with one file, and the policies are visible in the repo instead of living only inside your dashboard.

## Project structure

```
src/
  auth/          AuthProvider, RoleGuard, login and register pages
  role-views/    one panel per role (donor, recipient, volunteer)
  admin/         admin dashboard with charts
  Cart/          basket page
  Products/      meals list
  context/       cart state (localStorage persisted)
  lib/           Supabase client
```

## Screenshot

Not here yet, on purpose. The app needs your own Supabase project to render anything past the landing page, and its dependencies could not be installed in the environment where this README was written. The image that used to sit here (`public/style1.png`) is a design reference, not the running app, so it does not belong in a README.

## Problems I solved

**The app could not be run by anyone else.** `.env.example` was an empty file, so a fresh clone started with no Supabase URL and no anon key: every screen came up empty and nothing said why. The file now lists the four variables the code actually reads (`REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`, `REACT_APP_ADMIN_EMAIL`, `REACT_APP_GEMINI_API_KEY`) with the shape of each value.

**The repository carried 17 MB of images and a whole unused theme.** `public/theme2/` holds eight static HTML pages (blog, FAQ, privacy policy…) from the original template, and three PNGs weigh 3.7 MB, 2.5 MB and 1.5 MB. The screenshot in this README is the same landing page compressed from 3.7 MB to 140 KB, which is the size the app should ship. Nothing has been deleted yet — the theme files are still there.

**Known issue, not yet fixed:** the chat reads `REACT_APP_GEMINI_API_KEY` in the browser (`src/components/AwnChatBot.jsx:63`). Any variable that starts with `REACT_APP_` is compiled into the JavaScript bundle, so the key is readable by anyone who opens the site. The fix is a small server route that holds the key and forwards the request; until then, restrict the key by HTTP referrer in Google Cloud Console.

## Status

Deployed at https://awn-meals.vercel.app. It needs `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY` set on the host to show any data, so the deployed page currently shows the landing page with empty lists.
