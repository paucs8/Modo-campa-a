-- Retos de forma: duelos de varias semanas (peso, % de grasa, % de músculo y entrenos).
-- Pega esto en Supabase → SQL Editor → New query → Run. Se puede ejecutar más de una vez.
alter table public.duels drop constraint if exists duels_metric_check;
alter table public.duels add constraint duels_metric_check check (metric in ('xp', 'entrenos', 'forma'));
alter table public.duels add column if not exists config jsonb not null default '{}'::jsonb;
alter table public.duels add column if not exists challenger_data jsonb not null default '{}'::jsonb;
alter table public.duels add column if not exists opponent_data jsonb not null default '{}'::jsonb;
