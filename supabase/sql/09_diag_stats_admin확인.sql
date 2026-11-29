-- 읽기 전용 진단(3차): stats.html 카드(방문자·페이지뷰·일별)는 event='pageview' 행만 센다.
-- dwell은 있는데 pageview가 없으면 그 카드들만 비어 보인다. 전체·최근 7일 이벤트 종류별 건수를 본다.
select json_build_object(
  'event_counts_all_time', (select json_agg(json_build_object('event',event,'n',n)) from (select event, count(*) n from public.site_events group by event order by n desc) t),
  'event_counts_7d', (select json_agg(json_build_object('event',event,'n',n)) from (select event, count(*) n from public.site_events where ts > now() - interval '7 days' group by event order by n desc) t),
  'site_counts_7d', (select json_agg(json_build_object('site',site,'n',n)) from (select site, count(*) n from public.site_events where ts > now() - interval '7 days' group by site order by n desc) t)
) as result;
