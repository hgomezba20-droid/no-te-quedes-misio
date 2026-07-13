-- Ejecuta todo este archivo en Supabase > SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text default '',
  monthly_income numeric(12,2) not null default 0 check (monthly_income >= 0),
  monthly_expenses numeric(12,2) not null default 0 check (monthly_expenses >= 0),
  savings numeric(12,2) not null default 0 check (savings >= 0),
  plan text not null default 'free' check (plan in ('free','pro','premium')),
  access_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.debts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  balance numeric(12,2) not null check (balance >= 0),
  rate numeric(7,3) not null default 0 check (rate >= 0),
  min_payment numeric(12,2) not null default 0 check (min_payment >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  description text not null,
  amount numeric(12,2) not null check (amount > 0),
  category text not null default 'Otros',
  spent_at date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.savings_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  target_amount numeric(12,2) not null check (target_amount > 0),
  current_amount numeric(12,2) not null default 0 check (current_amount >= 0),
  target_date date not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.debts enable row level security;
alter table public.expenses enable row level security;
alter table public.savings_goals enable row level security;

drop policy if exists "profiles own data" on public.profiles;
create policy "profiles own data" on public.profiles
for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "debts own data" on public.debts;
create policy "debts own data" on public.debts
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "expenses own data" on public.expenses;
create policy "expenses own data" on public.expenses
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "goals own data" on public.savings_goals;
create policy "goals own data" on public.savings_goals
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create index if not exists debts_user_id_idx on public.debts(user_id);
create index if not exists expenses_user_date_idx on public.expenses(user_id, spent_at desc);
create index if not exists goals_user_id_idx on public.savings_goals(user_id);
