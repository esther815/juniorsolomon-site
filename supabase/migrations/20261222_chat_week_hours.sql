-- 소통 개편(2026-12-22): 공휴일 휴무 표시, 글자 수 한도, 답장 기다린 시각
do $mig$
declare d text; a text;
begin
  -- chat_hours_open: 「공휴일 휴무」가 있으면 공휴일(대체공휴일 제외)은 닫힘
  d := pg_get_functiondef('public.chat_hours_open(text, timestamptz)'::regprocedure);
  a := '  -- 휴무일(「휴무 12/24~12/26」, 「휴무 1/3」)이면 닫힘';
  if position('공휴일 휴무' in d) = 0 then
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'chat_hours_open 모양이 다릅니다'; end if;
    d := replace(d, a, $x$  -- 공휴일 휴무(대체공휴일은 수업하므로 제외)
  if (' · ' || coalesce(p_text,'') || ' · ') like '% · 공휴일 휴무 · %' and k::date = any(array['2026-12-25','2027-01-01','2027-02-06','2027-02-07','2027-02-08','2027-03-01','2027-05-01','2027-05-05','2027-05-13','2027-06-06','2027-07-17','2027-08-15','2027-09-14','2027-09-15','2027-09-16','2027-10-03','2027-10-09','2027-12-25']::date[]) then return false; end if;
$x$ || a);
    execute d;
  end if;
  -- chat_hours_set: 요일별 시간이 길어질 수 있어 80자 → 400자
  d := pg_get_functiondef('public.chat_hours_set(text)'::regprocedure);
  if position('> 80 then raise exception ''80자' in d) = 0 then raise exception 'chat_hours_set 모양이 다릅니다'; end if;
  execute replace(replace(d, '> 80 then', '> 400 then'), '80자 안으로', '400자 안으로');
  -- chat_list: 답장을 기다리는 대화에 첫 미답장 시각(wait_at). 재알림과 같이 7일까지
  d := pg_get_functiondef('public.chat_list()'::regprocedure);
  a := '''watch'', false,';
  if position('wait_at' in d) = 0 then
    if (length(d) - length(replace(d, a, ''))) / length(a) <> 1 then raise exception 'chat_list 모양이 다릅니다'; end if;
    execute replace(d, a, a || $x$
      'wait_at', case when (t.kind = 'pd' and r <> 'parent') or (t.kind = 'pt' and r = 'teacher') then
        (select min(w.created_at) from chat_messages w where w.thread_id = t.id and w.sender_kind = 'parent' and w.created_at > now() - interval '7 days'
            and w.id > coalesce((select max(y.id) from chat_messages y where y.thread_id = t.id and y.sender_kind <> 'parent'), 0)) end,$x$);
  end if;
end $mig$;
