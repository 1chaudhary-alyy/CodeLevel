-- ============================================================
-- CodeLevel Supabase schema
-- Run this ONCE in Supabase Dashboard -> SQL Editor -> New query.
-- It is safe to run again.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------- tables ----------
create table if not exists public.codes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  course text not null,
  note text not null default '',
  issued_to text,
  used boolean not null default false,
  used_at timestamptz,
  created timestamptz not null default now(),
  expires timestamptz not null default (now() + interval '30 days')
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  nick text not null default 'Learner',
  points integer not null default 0,
  levels integer not null default 0,
  streak integer not null default 0,
  courses integer not null default 0,
  per_course jsonb not null default '{}'::jsonb,
  updated timestamptz not null default now()
);

create table if not exists public.progress (
  code text primary key,
  data jsonb not null default '{}'::jsonb,
  updated timestamptz not null default now()
);

create table if not exists public.certificates (
  id text primary key,
  name text not null,
  course text not null,
  date date not null default current_date,
  code text not null,
  created timestamptz not null default now()
);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  t bigint not null,
  e text not null,
  p text not null default '',
  d jsonb not null default '{}'::jsonb,
  created timestamptz not null default now()
);

create table if not exists public.admin_settings (
  key text primary key,
  value text not null
);

insert into public.admin_settings(key, value)
values ('admin_code_hash', extensions.crypt('786@lih@ss@n786', extensions.gen_salt('bf')))
on conflict (key) do update set value = excluded.value;

alter table public.codes enable row level security;
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.certificates enable row level security;
alter table public.events enable row level security;
alter table public.admin_settings enable row level security;

revoke all on public.codes, public.profiles, public.progress,
  public.certificates, public.events, public.admin_settings from anon, authenticated;

create or replace function public.admin_login(p_code text)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_hash text;
begin
  select value into v_hash from public.admin_settings where key = 'admin_code_hash';
  if v_hash is null then return false; end if;
  return extensions.crypt(trim(coalesce(p_code, '')), v_hash) = v_hash;
end $$;

create or replace function public.check_code(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare r public.codes%rowtype;
begin
  select * into r from public.codes where code = upper(trim(coalesce(p_code,'')));
  if not found or r.expires < now() then
    return json_build_object('ok', false);
  end if;
  return json_build_object('ok', true, 'courses', json_build_array(r.course));
end $$;

create or replace function public.use_code(p_code text, p_nick text default null)
returns json language plpgsql security definer set search_path = public as $$
declare r public.codes%rowtype; v_nick text; v_key text;
begin
  select * into r from public.codes
  where code = upper(trim(coalesce(p_code,''))) for update;
  if not found or r.expires < now() then
    return json_build_object('ok', false, 'error', 'invalid or expired');
  end if;
  v_nick := coalesce(nullif(trim(coalesce(p_nick,'')), ''), nullif(r.issued_to,''), 'Learner');
  update public.codes set used = true, used_at = now(), issued_to = v_nick where id = r.id;
  insert into public.profiles(code, nick, updated) values (r.code, v_nick, now())
  on conflict (code) do update set nick = excluded.nick, updated = now();
  v_key := encode(extensions.digest(convert_to(r.code, 'UTF8'), 'sha256'::text), 'hex');
  return json_build_object('ok', true, 'code', r.code, 'key', v_key,
    'nick', v_nick, 'courses', json_build_array(r.course));
end $$;

create or replace function public.save_progress(p_code text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p_code,'') = '' then return false; end if;
  insert into public.progress(code, data, updated)
  values (upper(trim(p_code)), coalesce(p_data, '{}'::jsonb), now())
  on conflict (code) do update set data = excluded.data, updated = now();
  return true;
end $$;

create or replace function public.get_progress(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  select data into d from public.progress where code = upper(trim(coalesce(p_code,'')));
  return coalesce(d, '{}'::jsonb);
end $$;

create or replace function public.save_profile(p_code text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p_code,'') = '' then return false; end if;
  insert into public.profiles(code, nick, points, levels, streak, courses, per_course, updated)
  values (
    upper(trim(p_code)),
    coalesce(p_data->>'nick', 'Learner'),
    coalesce((p_data->>'points')::integer, 0),
    coalesce((p_data->>'levels')::integer, 0),
    coalesce((p_data->>'streak')::integer, 0),
    coalesce((p_data->>'courses')::integer, 0),
    coalesce(p_data->'perCourse', '{}'::jsonb),
    now()
  )
  on conflict (code) do update set
    nick = excluded.nick, points = excluded.points, levels = excluded.levels,
    streak = excluded.streak, courses = excluded.courses,
    per_course = excluded.per_course, updated = now();
  return true;
end $$;

create or replace function public.leaderboard()
returns json language sql security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
    'key', encode(extensions.digest(convert_to(code, 'UTF8'), 'sha256'::text), 'hex'),
    'nick', nick, 'points', points, 'levels', levels, 'streak', streak,
    'courses', courses, 'updated', updated, 'per_course', per_course
  ) order by points desc, levels desc, streak desc, nick asc), '[]'::json)
  from public.profiles;
$$;

create or replace function public.save_certificate(
  p_id text, p_name text, p_course text, p_date date, p_code text
) returns boolean language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p_id,'') = '' then return false; end if;
  insert into public.certificates(id, name, course, date, code)
  values (upper(trim(p_id)), coalesce(p_name,'Learner'), p_course,
          coalesce(p_date, current_date), upper(trim(coalesce(p_code,''))))
  on conflict (id) do update set
    name = excluded.name, course = excluded.course, date = excluded.date,
    code = excluded.code;
  return true;
end $$;

create or replace function public.verify_certificate(p_id text)
returns json language plpgsql security definer set search_path = public as $$
declare r public.certificates%rowtype;
begin
  select * into r from public.certificates where id = upper(trim(coalesce(p_id,'')));
  if not found then return json_build_object('found', false); end if;
  return json_build_object('found', true, 'id', r.id, 'name', r.name,
    'course', r.course, 'date', r.date::text, 'code', r.code);
end $$;

create or replace function public.my_certificates(p_code text)
returns json language sql security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('id', id, 'name', name,
    'course', course, 'date', date::text, 'code', code)), '[]'::json)
  from public.certificates where code = upper(trim(coalesce(p_code,'')));
$$;

create or replace function public.track_event(p_e text, p_p text, p_d jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.events(t, e, p, d)
  values ((extract(epoch from now()) * 1000)::bigint,
          coalesce(p_e,'event'), coalesce(p_p,''), coalesce(p_d, '{}'::jsonb));
end $$;

create or replace function public.admin_events(p_code text, p_limit integer default 500)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not public.admin_login(p_code) then return '[]'::json; end if;
  return (select coalesce(json_agg(json_build_object('t', t, 'e', e, 'p', p, 'd', d)
          order by t desc), '[]'::json) from (
    select t, e, p, d from public.events order by t desc limit least(coalesce(p_limit,500), 2000)
  ) x);
end $$;

create or replace function public.admin_list_codes(p_code text)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not public.admin_login(p_code) then return '[]'::json; end if;
  return (select coalesce(json_agg(json_build_object(
    'code', code, 'course', course, 'note', note, 'created', created,
    'expires', expires, 'used', used, 'used_at', used_at, 'issued_to', issued_to
  ) order by created desc), '[]'::json) from public.codes);
end $$;

create or replace function public.admin_create_codes(
  p_code text, p_course text, p_count integer, p_note text default ''
) returns json language plpgsql security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  i integer; j integer; v text; out json[] := '{}';
begin
  if not public.admin_login(p_code) then return '[]'::json; end if;
  for i in 1..least(greatest(coalesce(p_count,1),1),50) loop
    v := '';
    for j in 1..10 loop
      v := v || substr(alphabet, 1 + floor(random() * length(alphabet))::integer, 1);
    end loop;
    insert into public.codes(code, course, note)
    values (v, p_course, coalesce(p_note,''))
    on conflict (code) do nothing;
    out := array_append(out, json_build_object('code', v));
  end loop;
  return to_json(out);
end $$;

-- Keep admin-created access codes reusable; expire 30 days after creation.
alter table public.codes alter column expires set default (now() + interval '30 days');
update public.codes set expires = least(expires, created + interval '30 days');

revoke all on all functions in schema public from public;
grant usage on schema public to anon, authenticated;
grant execute on function public.admin_login(text) to anon, authenticated;
grant execute on function public.check_code(text) to anon, authenticated;
grant execute on function public.use_code(text, text) to anon, authenticated;
grant execute on function public.save_progress(text, jsonb) to anon, authenticated;
grant execute on function public.get_progress(text) to anon, authenticated;
grant execute on function public.save_profile(text, jsonb) to anon, authenticated;
grant execute on function public.leaderboard() to anon, authenticated;
grant execute on function public.save_certificate(text, text, text, date, text) to anon, authenticated;
grant execute on function public.verify_certificate(text) to anon, authenticated;
grant execute on function public.my_certificates(text) to anon, authenticated;
grant execute on function public.track_event(text, text, jsonb) to anon, authenticated;
grant execute on function public.admin_events(text, integer) to anon, authenticated;
grant execute on function public.admin_list_codes(text) to anon, authenticated;
grant execute on function public.admin_create_codes(text, text, integer, text) to anon, authenticated;
