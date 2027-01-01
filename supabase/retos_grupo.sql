-- Retos de forma en grupo: varias personas, cada una con sus objetivos. Gana quien cumpla más % de los suyos.
-- Pega esto en Supabase → SQL Editor → New query → Run. Se puede ejecutar más de una vez.
create table if not exists public.fit_groups (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  members uuid[] not null,
  names jsonb not null default '{}'::jsonb,
  config jsonb not null default '{}'::jsonb,
  stake int not null default 0 check (stake between 0 and 1000),
  start_day date not null default current_date,
  end_day date not null,
  status text not null default 'active' check (status in ('active', 'cancelled', 'finished')),
  created_at timestamptz not null default now()
);
create table if not exists public.fit_entries (
  group_id uuid not null references public.fit_groups (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  status text not null default 'in' check (status in ('in', 'out')),
  score int not null default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
alter table public.fit_groups enable row level security;
alter table public.fit_entries enable row level security;

drop policy if exists "grupo: leen los miembros" on public.fit_groups;
create policy "grupo: leen los miembros" on public.fit_groups for select to authenticated using (auth.uid() = any (members));
drop policy if exists "grupo: crea un miembro" on public.fit_groups;
create policy "grupo: crea un miembro" on public.fit_groups for insert to authenticated
  with check (auth.uid() = created_by and auth.uid() = any (members) and cardinality(members) between 2 and 12);
drop policy if exists "grupo: edita quien lo creó" on public.fit_groups;
create policy "grupo: edita quien lo creó" on public.fit_groups for update to authenticated
  using (auth.uid() = any (members)) with check (auth.uid() = any (members));

drop policy if exists "entradas: leen los del grupo" on public.fit_entries;
create policy "entradas: leen los del grupo" on public.fit_entries for select to authenticated
  using (exists (select 1 from public.fit_groups g where g.id = group_id and auth.uid() = any (g.members)));
drop policy if exists "entradas: cada uno la suya" on public.fit_entries;
create policy "entradas: cada uno la suya" on public.fit_entries for insert to authenticated
  with check (auth.uid() = user_id and exists (select 1 from public.fit_groups g where g.id = group_id and auth.uid() = any (g.members)));
drop policy if exists "entradas: cada uno edita la suya" on public.fit_entries;
create policy "entradas: cada uno edita la suya" on public.fit_entries for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Nadie cambia quién está en el grupo ni las fechas; solo quien lo creó puede cancelarlo
create or replace function public.fit_groups_guard() returns trigger language plpgsql as $$
begin
  if new.members is distinct from old.members or new.created_by is distinct from old.created_by
     or new.start_day is distinct from old.start_day or new.end_day is distinct from old.end_day or new.config is distinct from old.config or new.stake is distinct from old.stake then
    raise exception 'El reto no se puede cambiar';
  end if;
  if new.status = 'cancelled' and auth.uid() <> old.created_by then raise exception 'Solo lo cancela quien lo creó'; end if;
  return new;
end $$;
drop trigger if exists fit_groups_guard on public.fit_groups;
create trigger fit_groups_guard before update on public.fit_groups for each row execute function public.fit_groups_guard();

do $$ begin alter publication supabase_realtime add table public.fit_groups; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.fit_entries; exception when duplicate_object then null; end $$;
