-- SmartSpend database setup for Supabase
-- Run this whole script in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  description text not null,
  amount numeric(12,2) not null check (amount > 0),
  type text not null check (type in ('income','expense')),
  category text not null,
  transaction_date date not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.budgets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  monthly_limit numeric(12,2) not null default 15000 check (monthly_limit > 0),
  updated_at timestamptz not null default now()
);

alter table public.transactions enable row level security;
alter table public.budgets enable row level security;

drop policy if exists "Users manage their own transactions" on public.transactions;
create policy "Users manage their own transactions"
on public.transactions for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users manage their own budget" on public.budgets;
create policy "Users manage their own budget"
on public.budgets for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create index if not exists transactions_user_date_idx
on public.transactions(user_id, transaction_date desc);

-- Optional: turn on email confirmation in Authentication settings if desired.
