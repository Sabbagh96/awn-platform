# Awn — surplus food donation platform

Donors post surplus meals, charities and beneficiaries reserve them, volunteers deliver, and the admin dashboard tracks the impact. Every role has its own workspace, the cart never lets you reserve more meals than are actually left, and everything is stored in Supabase.

![Awn landing page](docs/screenshot.png)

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

## Status

Frontend complete. Not deployed yet.
