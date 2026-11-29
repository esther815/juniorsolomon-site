-- 읽기 전용 진단: stats.html이 원장(admin)인지 판단하는 is_admin() 로직과
-- profiles 테이블의 admin 행을 확인한다. 아무것도 바꾸지 않는다.
select json_build_object(
  'is_admin_def', (select pg_get_functiondef(p.oid) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='is_admin' limit 1),
  'profiles_admin_rows', (select json_agg(json_build_object('id',id,'role',role,'status',status)) from public.profiles where role='admin'),
  'profiles_cols', (select json_agg(column_name order by column_name) from information_schema.columns where table_schema='public' and table_name='profiles'),
  'site_events_recent', (select json_agg(json_build_object('site',site,'event',event,'ts',ts) order by ts desc) from (select * from public.site_events order by ts desc limit 5) x),
  'site_events_today_count', (select count(*) from public.site_events where ts::date = current_date)
) as result;
