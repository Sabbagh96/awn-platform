-- Awn - full database setup for a fresh Supabase project.
-- Run this once in the SQL editor, then set the project URL and anon key on the host.

-- Awn (surplus food donation platform) - schema for a fresh Supabase project
create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'beneficiary',
  donor_type text,
  venue_name text,
  facebook_url text,
  phone_primary text,
  phone_secondary text,
  address text,
  avatar_url text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.surplus_donations (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid references auth.users(id) on delete set null,
  food_title text not null,
  food_category text,
  meals_count integer not null default 1 check (meals_count >= 0),
  remaining_meals integer not null default 1 check (remaining_meals >= 0),
  pickup_start text,
  pickup_end text,
  pickup_address text,
  donor_name text,
  donor_type text,
  donor_phone text,
  image_url text,
  status text not null default 'available',
  created_at timestamptz not null default now()
);

create table if not exists public.donation_requests (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid references public.surplus_donations(id) on delete cascade,
  requester_id uuid references auth.users(id) on delete cascade,
  requester_type text,
  requested_meals integer not null default 1 check (requested_meals > 0),
  status text not null default 'pending',
  pickup_code text,
  volunteer_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text,
  email text,
  subject text,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists surplus_donations_created_idx on public.surplus_donations (created_at desc);
create index if not exists donation_requests_donation_idx on public.donation_requests (donation_id);
create index if not exists donation_requests_requester_idx on public.donation_requests (requester_id);

-- ---------- admin helper (security definer avoids RLS recursion) ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

-- ---------- profile row on signup ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role, donor_type, venue_name, facebook_url, phone_primary, phone_secondary)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email,''), '@', 1)),
    coalesce(nullif(new.raw_user_meta_data->>'role',''), 'beneficiary'),
    nullif(new.raw_user_meta_data->>'donor_type',''),
    nullif(new.raw_user_meta_data->>'venue_name',''),
    nullif(new.raw_user_meta_data->>'facebook_url',''),
    nullif(new.raw_user_meta_data->>'phone_primary',''),
    nullif(new.raw_user_meta_data->>'phone_secondary','')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- row level security ----------
alter table public.profiles enable row level security;
alter table public.surplus_donations enable row level security;
alter table public.donation_requests enable row level security;
alter table public.contact_messages enable row level security;

-- profiles: anyone can read the directory (volunteer panel needs names/phones), you edit your own row, admins edit anyone
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select using (true);

drop policy if exists profiles_insert_self on public.profiles;
create policy profiles_insert_self on public.profiles for insert with check (id = auth.uid());

drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists profiles_admin_all on public.profiles;
create policy profiles_admin_all on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- donations: public read, authenticated donors manage their own, admins manage all
drop policy if exists donations_select on public.surplus_donations;
create policy donations_select on public.surplus_donations for select using (true);

drop policy if exists donations_insert on public.surplus_donations;
create policy donations_insert on public.surplus_donations for insert to authenticated with check (donor_id = auth.uid() or public.is_admin());

drop policy if exists donations_update on public.surplus_donations;
create policy donations_update on public.surplus_donations for update to authenticated
  using (donor_id = auth.uid() or public.is_admin()) with check (donor_id = auth.uid() or public.is_admin());

drop policy if exists donations_delete on public.surplus_donations;
create policy donations_delete on public.surplus_donations for delete to authenticated
  using (donor_id = auth.uid() or public.is_admin());

-- requests: signed-in users create their own, everyone signed in can see the delivery queue,
-- recipients manage their own, volunteers update the ones they accepted, admins do anything
drop policy if exists requests_select on public.donation_requests;
create policy requests_select on public.donation_requests for select to authenticated using (true);

drop policy if exists requests_insert on public.donation_requests;
create policy requests_insert on public.donation_requests for insert to authenticated with check (requester_id = auth.uid());

drop policy if exists requests_update on public.donation_requests;
create policy requests_update on public.donation_requests for update to authenticated
  using (requester_id = auth.uid() or volunteer_id = auth.uid() or volunteer_id is null or public.is_admin())
  with check (requester_id = auth.uid() or volunteer_id = auth.uid() or public.is_admin());

drop policy if exists requests_delete on public.donation_requests;
create policy requests_delete on public.donation_requests for delete to authenticated
  using (requester_id = auth.uid() or public.is_admin());

-- contact messages: anyone can write, only admins read
drop policy if exists contact_insert on public.contact_messages;
create policy contact_insert on public.contact_messages for insert to anon, authenticated with check (true);

drop policy if exists contact_admin on public.contact_messages;
create policy contact_admin on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- storage for donation photos ----------
insert into storage.buckets (id, name, public)
values ('surplus-images', 'surplus-images', true)
on conflict (id) do nothing;

drop policy if exists surplus_images_read on storage.objects;
create policy surplus_images_read on storage.objects for select using (bucket_id = 'surplus-images');

drop policy if exists surplus_images_write on storage.objects;
create policy surplus_images_write on storage.objects for insert to authenticated with check (bucket_id = 'surplus-images');

drop policy if exists surplus_images_update on storage.objects;
create policy surplus_images_update on storage.objects for update to authenticated using (bucket_id = 'surplus-images');

-- ---------- API grants (the SQL editor does not add these for tables it creates) ----------
grant usage on schema public to anon, authenticated;
grant select on public.surplus_donations to anon, authenticated;
grant insert, update, delete on public.surplus_donations to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.donation_requests to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- ---------- sample rows so the app is not empty on first load ----------
insert into public.surplus_donations (donor_id, food_title, food_category, meals_count, remaining_meals, pickup_start, pickup_end, pickup_address, donor_name, donor_type, donor_phone, image_url, status)
select null, v.title, v.category, v.meals, v.meals, v.start_time, v.end_time, v.address, v.donor, 'venue', null, v.image, 'available'
from (values
  ('Fresh vegetable boxes', 'Groceries', 20, '17:00', '20:00', 'Nasr City, Cairo', 'Green Basket Market', '/food/vegetables.jpg'),
  ('Bread and pastry trays', 'Bakery', 35, '19:00', '21:30', 'Downtown, Cairo', 'Fino Bakery', '/food/bread.jpg'),
  ('Cooked meals: rice and chicken', 'Meals', 25, '13:00', '16:00', 'Maadi, Cairo', 'Nour Kitchen', '/food/meal-chicken.jpg'),
  ('Fruit crates', 'Produce', 15, '10:00', '13:00', 'Heliopolis, Cairo', 'Sunrise Greengrocer', '/food/fruit.jpg')
) as v(title, category, meals, start_time, end_time, address, donor, image)
where not exists (select 1 from public.surplus_donations);
