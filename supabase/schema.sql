create extension if not exists "pgcrypto";

-- =========================================
-- PROFILES
-- =========================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  balance bigint not null default 0 check (balance >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =========================================
-- WALLET DEPOSITS
-- =========================================

create table if not exists public.wallet_deposits (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references public.profiles(id)
    on delete cascade,

  method text not null
    check (method in ('bank', 'card')),

  amount bigint not null
    check (amount > 0),

  bank_name text,
  bank_account text,
  transfer_note text,

  card_provider text,
  card_value bigint,
  card_serial text,
  card_code text,

  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),

  admin_note text,

  created_at timestamptz not null default now(),
  processed_at timestamptz
);

-- =========================================
-- GAME ORDERS
-- =========================================

create table if not exists public.game_orders (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references public.profiles(id)
    on delete cascade,

  game text not null,
  package_id text not null,
  package_name text not null,

  game_username text,
  game_id text,
  server_id text,

  price bigint not null
    check (price > 0),

  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),

  admin_note text,

  created_at timestamptz not null default now(),
  processed_at timestamptz
);

-- =========================================
-- WALLET TRANSACTIONS
-- =========================================

create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references public.profiles(id)
    on delete cascade,

  type text not null
    check (
      type in (
        'deposit',
        'game_purchase',
        'refund'
      )
    ),

  amount bigint not null,

  reference_id uuid,

  description text,

  created_at timestamptz not null default now()
);

-- =========================================
-- PROFILE AUTO CREATE
-- =========================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  new_username text;
begin

  new_username :=
    coalesce(
      nullif(trim(new.raw_user_meta_data->>'username'), ''),
      split_part(new.email, '@', 1)
    );

  if exists (
    select 1
    from public.profiles
    where username = new_username
  ) then
    new_username :=
      new_username || '_' ||
      substr(replace(new.id::text, '-', ''), 1, 6);
  end if;

  insert into public.profiles (
    id,
    username,
    balance
  )
  values (
    new.id,
    new_username,
    0
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created
on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

-- =========================================
-- UPDATED AT
-- =========================================

create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at
on public.profiles;

create trigger profiles_updated_at
before update on public.profiles
for each row
execute function public.update_updated_at();

-- =========================================
-- RLS
-- =========================================

alter table public.profiles enable row level security;
alter table public.wallet_deposits enable row level security;
alter table public.game_orders enable row level security;
alter table public.wallet_transactions enable row level security;

-- =========================================
-- PROFILES POLICIES
-- =========================================

drop policy if exists "Users can view own profile"
on public.profiles;

create policy "Users can view own profile"
on public.profiles
for select
to authenticated
using (
  id = auth.uid()
);

-- =========================================
-- WALLET DEPOSIT POLICIES
-- =========================================

drop policy if exists "Users can view own deposits"
on public.wallet_deposits;

create policy "Users can view own deposits"
on public.wallet_deposits
for select
to authenticated
using (
  user_id = auth.uid()
);

drop policy if exists "Users can create own deposits"
on public.wallet_deposits;

create policy "Users can create own deposits"
on public.wallet_deposits
for insert
to authenticated
with check (
  user_id = auth.uid()
);

-- =========================================
-- GAME ORDER POLICIES
-- =========================================

drop policy if exists "Users can view own game orders"
on public.game_orders;

create policy "Users can view own game orders"
on public.game_orders
for select
to authenticated
using (
  user_id = auth.uid()
);

drop policy if exists "Users can create own game orders"
on public.game_orders;

create policy "Users can create own game orders"
on public.game_orders
for insert
to authenticated
with check (
  user_id = auth.uid()
);

-- =========================================
-- TRANSACTION POLICIES
-- =========================================

drop policy if exists "Users can view own transactions"
on public.wallet_transactions;

create policy "Users can view own transactions"
on public.wallet_transactions
for select
to authenticated
using (
  user_id = auth.uid()
);
