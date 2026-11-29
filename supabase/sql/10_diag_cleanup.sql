-- 1회성 정리: track.js 수정 확인용으로 브라우저에서 직접 넣은 테스트 행(path='/__diag_test__') 1건만 삭제.
-- 다른 행은 전혀 건드리지 않는다.
delete from public.site_events where path = '/__diag_test__';
select json_build_object('deleted_rows', (select count(*) from public.site_events where path='/__diag_test__')) as result;
