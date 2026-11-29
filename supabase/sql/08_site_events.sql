-- 방문 통계 표(site_events) 생성 — assets/track.js가 쓰고, stats.html이 읽는 표.
-- 2026-11-23 stats.html·track.js를 올릴 때 저장소에 SQL을 남기지 않아 이 표가 실제로 없었던 것으로 보임(통계 미집계 원인).
-- 여러 번 실행해도 안전함.

begin;

create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  site text not null,
  event text not null,
  path text,
  ref text,
  session text,
  device text,
  detail text,
  dwell_ms integer,
  ts timestamptz not null default now()
);

alter table public.site_events enable row level security;

-- 누구나(비로그인 방문자 포함, 익명) 기록을 남길 수 있음. 개인정보 없음(세션은 무작위 문자열).
drop policy if exists site_events_insert on public.site_events;
create policy site_events_insert on public.site_events
  for insert
  to anon, authenticated
  with check (true);

-- 원장(is_admin)만 조회 가능 — stats.html이 보는 쪽.
drop policy if exists site_events_select on public.site_events;
create policy site_events_select on public.site_events
  for select
  to authenticated
  using (public.is_admin());

create index if not exists site_events_ts_idx on public.site_events (ts desc);
create index if not exists site_events_site_idx on public.site_events (site);

select '표 생성 완료' as 단계;

commit;
