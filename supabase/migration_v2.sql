-- Ejecutar UNA SOLA VEZ en Supabase > SQL Editor antes de publicar la versión 2.0

alter table public.profiles
  add column if not exists onboarding_completed boolean not null default false,
  add column if not exists country text not null default 'PE',
  add column if not exists currency text not null default 'PEN',
  add column if not exists cards_count integer not null default 0,
  add column if not exists financial_goal text not null default 'debt',
  add column if not exists main_concern text not null default '';

-- Los usuarios existentes que ya registraron un diagnóstico pueden entrar directamente al panel.
update public.profiles
set onboarding_completed = true
where monthly_income > 0 or monthly_expenses > 0 or savings > 0;
