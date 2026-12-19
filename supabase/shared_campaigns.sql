-- Campañas dobles: una campaña entre dos personas. Solo la pueden ver y tocar sus dos miembros.
create table if not exists public.shared_campaigns (
  id uuid primary key default gen_random_uuid(),
  members uuid[] not null,
  names jsonb not null default '{}'::jsonb,
  data jsonb not null,
  created_by uuid not null default auth.uid(),
  status text not null default 'pending' check (status in ('pending', 'active', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.shared_campaigns enable row level security;

drop policy if exists "doble: leen los miembros" on public.shared_campaigns;
create policy "doble: leen los miembros" on public.shared_campaigns
  for select using (auth.uid() = any (members));
drop policy if exists "doble: crea un miembro" on public.shared_campaigns;
create policy "doble: crea un miembro" on public.shared_campaigns
  for insert with check (auth.uid() = created_by and auth.uid() = any (members) and cardinality(members) = 2 and members[1] <> members[2] and status = 'pending');
drop policy if exists "doble: editan los miembros" on public.shared_campaigns;
create policy "doble: editan los miembros" on public.shared_campaigns
  for update using (auth.uid() = any (members)) with check (auth.uid() = any (members));
drop policy if exists "doble: borran los miembros" on public.shared_campaigns;
create policy "doble: borran los miembros" on public.shared_campaigns
  for delete using (auth.uid() = any (members));

-- Nadie puede cambiar quién está en la campaña, y aceptar o rechazar solo lo hace el invitado
create or replace function public.shared_campaigns_guard() returns trigger language plpgsql as $$
begin
  if new.members is distinct from old.members or new.created_by is distinct from old.created_by then
    raise exception 'No se pueden cambiar los miembros';
  end if;
  if new.status is distinct from old.status and old.status = 'pending' and auth.uid() = old.created_by then
    raise exception 'Solo el invitado puede aceptar o rechazar';
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists shared_campaigns_guard on public.shared_campaigns;
create trigger shared_campaigns_guard before update on public.shared_campaigns
  for each row execute function public.shared_campaigns_guard();

-- Para que al otro le llegue al momento lo que marcas
alter publication supabase_realtime add table public.shared_campaigns;
