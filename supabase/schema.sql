-- Execute este script no SQL Editor do projeto Supabase.
-- Cria a estrutura esperada pela API e pelo front-end.

create extension if not exists pgcrypto;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 120),
  description text not null default '',
  location text not null check (char_length(trim(location)) between 2 and 160),
  starts_at timestamptz not null,
  category text not null default 'Outro',
  status text not null default 'scheduled' check (status in ('scheduled', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_starts_at_idx on public.events (starts_at asc);
create index if not exists events_status_idx on public.events (status);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
before update on public.events
for each row execute function public.set_updated_at();

-- A API usa a chave service_role apenas no servidor. Não habilite acesso público
-- sem definir uma política RLS adequada para o cenário da aplicação.
alter table public.events enable row level security;

-- Não há políticas públicas neste script: acesso será feito pelo back-end
-- usando SUPABASE_SERVICE_ROLE_KEY, mantida somente no arquivo .env local.
