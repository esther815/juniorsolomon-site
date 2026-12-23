-- 출석체크 2026-12-23 (원장님 지시): 강사 반 화면 출석체크 + 데스크 아이패드(/checkin.html) 출석번호 입력
-- 원칙: 앱에서 체크한 출석은 메이크에듀 정각 동기화가 덮지 않는다 · 하루 한 학생 등원 기록과 학부모 알림은 한 번 · 아이패드에는 명단·전화번호를 주지 않는다

alter table public.me_attendance add column if not exists source text;    -- null=메이크에듀, kiosk=아이패드, teacher=강사, desk=원장·데스크·지점장
alter table public.me_attendance add column if not exists by_uid uuid;
alter table public.me_attendance add column if not exists by_name text;

create table if not exists public.att_devices(
  id uuid primary key default gen_random_uuid(), name text not null default '데스크 아이패드',
  code_hash text, code_expires timestamptz, token_hash text unique,
  created_by uuid, created_at timestamptz not null default now(), paired_at timestamptz, last_at timestamptz, off_at timestamptz);
create table if not exists public.att_tries(
  id uuid primary key default gen_random_uuid(), device_id uuid, kind text not null, hit boolean not null,
  ids text[], at timestamptz not null default clock_timestamp());
create index if not exists att_tries_at on public.att_tries(at);
create table if not exists public.att_arrivals(
  id bigint generated always as identity primary key, student_id text not null, day date not null,
  at timestamptz not null default now(), source text not null, class_id text not null default '',
  device_id uuid, by_uid uuid, pushed integer, cancelled_at timestamptz, cancelled_by uuid);
create unique index if not exists att_arrivals_once on public.att_arrivals(student_id, day) where cancelled_at is null;
alter table public.att_devices enable row level security;
alter table public.att_tries enable row level security;
alter table public.att_arrivals enable row level security;
revoke all on public.att_devices, public.att_tries, public.att_arrivals from anon, authenticated;

-- 원장·지점장·데스크 계정, 데스크 겸임 강사
create or replace function public.att_staff() returns boolean language sql stable security definer set search_path to 'public' as $f$
  select public.is_staff() or public.chat_desk_duty();
$f$;

-- 아이패드에 보이는 이름: 성을 뺀 이름만
create or replace function public.att_nick(p_name text) returns text language sql immutable set search_path to 'public' as $f$
  select case when n !~ '^[가-힣]+$' then split_part(n, ' ', 1)
              when n ~ '^(남궁|황보|제갈|선우|독고|사공|서문)' and char_length(n) >= 3 then substr(n, 3)
              when char_length(n) >= 2 then substr(n, 2) else n end
    from (select btrim(regexp_replace(coalesce(p_name,''), '\s*[0-9]+$', '')) n) x;
$f$;

-- 지금 온 학생이 어느 수업에 온 것인지: 오늘 요일 반 → 매일반처럼 요일이 없는 반(최근 3주 출석 있는 것만) → 정하지 못하면 빈 값
create or replace function public.att_pick_class(p_student text) returns text language plpgsql stable security definer set search_path to 'public' as $f$
declare v_now timestamp := now() at time zone 'Asia/Seoul'; v_day date := v_now::date; v_min int := extract(epoch from v_now::time)::int / 60; a record; b text;
begin
  select c.me_id, extract(epoch from c.starts)::int / 60 s into a
    from me_enrollments e join me_classes c on c.me_id = e.class_id and c.active
   where e.student_id = p_student and c.weekday = extract(dow from v_day)::int and c.starts is not null
     and not exists (select 1 from class_feedback f where f.class_id = c.me_id and f.lesson_day = v_day and f.kind = '휴강')
   order by (v_min <= extract(epoch from c.starts)::int / 60 + coalesce(c.minutes, 120)) desc,
            abs(extract(epoch from c.starts)::int / 60 - v_min) limit 1;
  select c.me_id into b
    from me_enrollments e join me_classes c on c.me_id = e.class_id and c.active and c.weekday is null
    join me_attendance m on m.student_id = p_student and m.class_id = c.me_id and m.status in ('출석','지각') and m.day between v_day - 21 and v_day
   where e.student_id = p_student order by m.day desc, c.me_id limit 1;
  if a.me_id is not null and (b is null or a.s - v_min <= 90) then return a.me_id; end if;
  return coalesce(b, a.me_id, '');
end $f$;

-- 등원 기록(하루 한 번) + 학부모 알림. 처음이면 true
create or replace function public.att_arrive(p_student text, p_class text, p_source text, p_device uuid, p_body text, p_notify boolean)
returns boolean language plpgsql security definer set search_path to 'public' as $f$
declare v_id bigint; v_ids uuid[]; v_n int; v_nick text;
begin
  insert into att_arrivals(student_id, day, source, class_id, device_id, by_uid)
    values (p_student, (now() at time zone 'Asia/Seoul')::date, p_source, coalesce(p_class,''), p_device, auth.uid())
  on conflict (student_id, day) where cancelled_at is null do nothing returning id into v_id;
  if v_id is null then return false; end if;
  if not p_notify then return true; end if;
  select array_agg(distinct p.id) into v_ids from children c join profiles p on p.id = c.parent_id
   where c.me_student_id = p_student and c.status = 'approved' and p.status = 'approved';
  select count(distinct user_id) into v_n from push_subs where user_id = any(coalesce(v_ids, '{}'));
  update att_arrivals set pushed = v_n where id = v_id;
  if v_n > 0 then
    begin
      if to_regprocedure('public.push_urgent(uuid[],text,text,text)') is not null then
        execute 'select public.push_urgent($1,$2,$3,$4)' using v_ids, '등원 알림'::text, p_body, '/member.html#att'::text;
      else perform public.push_now(v_ids, '등원 알림', p_body, '/member.html#att'); end if;
    exception when others then update att_arrivals set pushed = 0 where id = v_id; end;
  end if;
  return true;
end $f$;

-- ── 아이패드 ──
create or replace function public.att_device(p_token text) returns uuid language sql stable security definer set search_path to 'public' as $f$
  select id from att_devices where off_at is null and char_length(coalesce(p_token,'')) >= 40 and token_hash = encode(sha256(convert_to(p_token,'utf8')),'hex');
$f$;

create or replace function public.kiosk_pair(p_code text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare v_id uuid; v_tok text;
begin
  delete from att_tries where at < now() - interval '2 days';
  if (select count(*) from att_tries where kind = 'pair' and not hit and at > now() - interval '10 minutes') >= 10 then return jsonb_build_object('err','wait'); end if;
  select id into v_id from att_devices where off_at is null and token_hash is null and code_expires > now()
     and code_hash = encode(sha256(convert_to(regexp_replace(coalesce(p_code,''),'[^0-9]','','g'),'utf8')),'hex') for update;
  insert into att_tries(device_id, kind, hit) values (v_id, 'pair', v_id is not null);
  if v_id is null then return jsonb_build_object('err','code'); end if;
  v_tok := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  update att_devices set token_hash = encode(sha256(convert_to(v_tok,'utf8')),'hex'), code_hash = null, code_expires = null, paired_at = now(), last_at = now() where id = v_id;
  return jsonb_build_object('token', v_tok);
end $f$;

create or replace function public.kiosk_ping(p_token text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare d uuid := public.att_device(p_token);
begin
  if d is null then return jsonb_build_object('err','device'); end if;
  update att_devices set last_at = now() where id = d;
  return jsonb_build_object('ok', true);
end $f$;

create or replace function public.kiosk_lookup(p_token text, p_no text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare d uuid := public.att_device(p_token); v_ids text[]; v_try uuid; v_day date := (now() at time zone 'Asia/Seoul')::date; v_last timestamptz; v_miss int;
begin
  if d is null then return jsonb_build_object('err','device'); end if;
  select count(*), max(at) into v_miss, v_last from att_tries where device_id = d and kind = 'no' and not hit and at > now() - interval '60 seconds';
  if (v_miss >= 6 and v_last > now() - interval '30 seconds')
     or (select count(*) from att_tries where device_id = d and kind = 'no' and at > now() - interval '60 seconds') >= 40 then
    return jsonb_build_object('err','wait'); end if;
  if coalesce(p_no,'') ~ '^[0-9]{4}$' then
    select array_agg(me_id order by name, me_id) into v_ids from (select me_id, name from me_students where status = '재원'
       and (right(solomon_no, 4) = p_no or right(guardian_phone, 4) = p_no) order by name, me_id limit 6) s;
  end if;
  insert into att_tries(device_id, kind, hit, ids) values (d, 'no', v_ids is not null, v_ids) returning id into v_try;
  update att_devices set last_at = now() where id = d;
  if v_ids is null then return jsonb_build_object('err','none'); end if;
  return jsonb_build_object('id', v_try, 'who', (select jsonb_agg(jsonb_build_object('n', public.att_nick(s.name), 'g', coalesce(s.grade,''),
      'done', (select to_char(a.at at time zone 'Asia/Seoul','HH24:MI') from att_arrivals a where a.student_id = s.me_id and a.day = v_day and a.cancelled_at is null)) order by o)
    from unnest(v_ids) with ordinality u(sid, o) join me_students s on s.me_id = u.sid));
end $f$;

create or replace function public.kiosk_checkin(p_token text, p_try uuid, p_i integer) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare d uuid := public.att_device(p_token); v_sid text; v_cls text; v_day date := (now() at time zone 'Asia/Seoul')::date; v_hm text := to_char(now() at time zone 'Asia/Seoul','HH24:MI'); s me_students%rowtype; v_at timestamptz;
begin
  if d is null then return jsonb_build_object('err','device'); end if;
  select ids[p_i + 1] into v_sid from att_tries where id = p_try and device_id = d and kind = 'no' and hit and at > now() - interval '90 seconds';
  if v_sid is null then return jsonb_build_object('err','late'); end if;
  select * into s from me_students where me_id = v_sid and status = '재원';
  if not found then return jsonb_build_object('err','none'); end if;
  select at into v_at from att_arrivals where student_id = v_sid and day = v_day and cancelled_at is null;
  if found then return jsonb_build_object('ok', true, 'n', public.att_nick(s.name), 'already', to_char(v_at at time zone 'Asia/Seoul','HH24:MI')); end if;
  v_cls := public.att_pick_class(v_sid);
  if not public.att_arrive(v_sid, v_cls, 'kiosk', d, public.att_nick(s.name) || ' 학생이 ' || v_hm || '에 학원에 도착했습니다.', true) then
    return jsonb_build_object('ok', true, 'n', public.att_nick(s.name), 'already', v_hm); end if;
  if v_cls <> '' or not exists (select 1 from me_attendance where student_id = v_sid and day = v_day and status in ('출석','지각')) then
    insert into me_attendance(student_id, class_id, day, status, checked_at, source) values (v_sid, v_cls, v_day, '출석', now(), 'kiosk')
    on conflict (student_id, day, class_id) do update
      set status = case when me_attendance.status = '결석' then '출석' else me_attendance.status end,
          checked_at = coalesce(me_attendance.checked_at, excluded.checked_at),
          source = case when me_attendance.source is null or me_attendance.status = '결석' then 'kiosk' else me_attendance.source end;
  end if;
  return jsonb_build_object('ok', true, 'n', public.att_nick(s.name), 'at', v_hm);
end $f$;

-- ── 강사·데스크 화면 ──
create or replace function public.att_board(p_day date default null) returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare v_today date := (now() at time zone 'Asia/Seoul')::date; v_day date := coalesce(p_day, v_today); v_staff boolean := public.att_staff(); v_name text;
begin
  select public.js_norm_name(teacher_name) into v_name from profiles where id = auth.uid() and role = 'teacher' and status = 'approved';
  if not v_staff and coalesce(v_name,'') = '' then raise exception '출석을 볼 수 없는 계정입니다'; end if;
  return jsonb_build_object('day', v_day, 'today', v_today, 'staff', v_staff,
    'classes', coalesce((select jsonb_agg(to_jsonb(x) order by x.on_day desc, x.weekday nulls last, x.starts nulls last, x.name) from (
      select c.me_id id, coalesce(c.display_name, c.name) name, c.teacher, c.weekday, to_char(c.starts,'HH24:MI') starts,
             (coalesce(public.js_norm_name(c.teacher) = v_name or position(v_name in c.name) > 0, false)) mine,
             q.n, q.ok, q.late, q.abs, (coalesce(c.weekday = extract(dow from v_day)::int, false) or q.ok + q.late + q.abs > 0) on_day
        from me_classes c cross join lateral (
          select count(*) n, count(*) filter (where a.status = '출석') ok, count(*) filter (where a.status = '지각') late, count(*) filter (where a.status = '결석') abs
            from me_enrollments e join me_students s on s.me_id = e.student_id and s.status = '재원'
            left join me_attendance a on a.student_id = s.me_id and a.class_id = c.me_id and a.day = v_day where e.class_id = c.me_id) q
       where c.active and q.n > 0 and (v_staff or public.js_norm_name(c.teacher) = v_name or position(v_name in c.name) > 0)) x), '[]'),
    'loose', case when v_staff then (select count(*) from me_attendance a where a.day = v_day and a.class_id = '') else 0 end);
end $f$;

create or replace function public.att_can(p_class text) returns boolean language sql stable security definer set search_path to 'public' as $f$
  select public.att_staff() or (coalesce(p_class,'') <> '' and public.can_feedback(p_class));
$f$;

create or replace function public.att_roster(p_class text, p_day date default null) returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare v_today date := (now() at time zone 'Asia/Seoul')::date; v_day date := coalesce(p_day, v_today); v_c text := coalesce(p_class,'');
begin
  if not public.att_can(v_c) then raise exception '담당 반만 볼 수 있습니다'; end if;
  return jsonb_build_object('id', v_c, 'day', v_day, 'today', v_today, 'first', v_today - case when public.att_staff() then 31 else 14 end,
    'name', (select coalesce(display_name, name) from me_classes where me_id = v_c), 'teacher', (select teacher from me_classes where me_id = v_c),
    'weekday', (select weekday from me_classes where me_id = v_c), 'starts', (select to_char(starts,'HH24:MI') from me_classes where me_id = v_c),
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.me_id, 'name', regexp_replace(s.name,'\s*[0-9]+$',''), 'grade', s.grade, 'no', right(s.solomon_no,4),
        'st', a.status, 'src', case when a.status is not null then coalesce(a.source,'makeedu') end, 'by', a.by_name,
        'in', to_char(r.at at time zone 'Asia/Seoul','HH24:MI'), 'in_src', r.source, 'pushed', r.pushed) order by s.name, s.me_id)
      from me_students s
      left join me_attendance a on a.student_id = s.me_id and a.day = v_day and a.class_id = v_c
      left join att_arrivals r on r.student_id = s.me_id and r.day = v_day and r.cancelled_at is null
     where a.student_id is not null or (v_c <> '' and s.status = '재원' and exists (select 1 from me_enrollments e where e.class_id = v_c and e.student_id = s.me_id))), '[]'));
end $f$;

create or replace function public.att_save(p_class text, p_day date, p_rows jsonb) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare v_now timestamp := now() at time zone 'Asia/Seoul'; v_today date := v_now::date; v_staff boolean := public.att_staff(); v_c text := coalesce(p_class,'');
  v_src text; v_by text; x jsonb; v_sid text; v_st text; s me_students%rowtype; o me_attendance%rowtype; k me_classes%rowtype; v_note boolean;
  v_saved int := 0; v_push int := 0; v_noapp int := 0; v_warn jsonb := '[]'; r att_arrivals%rowtype;
begin
  if not public.att_can(v_c) then raise exception '담당 반만 체크할 수 있습니다'; end if;
  if p_day is null or p_day > v_today or p_day < v_today - (case when v_staff then 31 else 14 end) then raise exception '이 날짜는 고칠 수 없습니다'; end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 60 then raise exception '저장할 내용을 확인해 주세요'; end if;
  select * into k from me_classes where me_id = v_c;
  v_src := case when public.is_staff() then 'desk' else 'teacher' end;
  select case when public.is_admin() then '원장님' else coalesce(nullif(teacher_name,''), nickname) end into v_by from profiles where id = auth.uid();
  -- 수업 시간대에 체크할 때만 학부모 알림(수업 뒤 정리·지난 날짜 수정은 기록만)
  v_note := p_day = v_today and v_now::time between '08:00' and '22:00'
            and (k.starts is null or k.weekday is distinct from extract(dow from v_today)::int
                 or (v_now >= v_today + k.starts - interval '2 hours' and v_now <= v_today + k.starts + make_interval(mins => coalesce(k.minutes, 120))));
  for x in select * from jsonb_array_elements(p_rows) loop
    v_sid := x->>'id'; v_st := coalesce(x->>'st','');
    if v_st not in ('출석','지각','결석','') then raise exception '출석·지각·결석만 고를 수 있습니다'; end if;
    select * into s from me_students where me_id = v_sid;
    if not found then raise exception '학생을 찾지 못했습니다'; end if;
    select * into o from me_attendance where student_id = v_sid and day = p_day and class_id = v_c for update;
    if not found and (v_c = '' or not exists (select 1 from me_enrollments where class_id = v_c and student_id = v_sid)) then raise exception '이 반 학생이 아닙니다'; end if;
    if v_st = '' then
      if o.student_id is null then continue; end if;
      if o.source is null then raise exception '메이크에듀에서 온 기록은 지울 수 없습니다. 결석으로 바꿔 주세요'; end if;
      delete from me_attendance where student_id = v_sid and day = p_day and class_id = v_c;
    else
      -- 아이패드가 반을 못 정한 기록은 이 반으로 옮긴다
      if o.student_id is null and v_c <> '' then update me_attendance set class_id = v_c where student_id = v_sid and day = p_day and class_id = '' and source = 'kiosk'; end if;
      insert into me_attendance(student_id, class_id, day, status, checked_at, source, by_uid, by_name)
        values (v_sid, v_c, p_day, v_st, case when v_st <> '결석' and p_day = v_today then now() end, v_src, auth.uid(), v_by)
      on conflict (student_id, day, class_id) do update set status = excluded.status, source = excluded.source, by_uid = excluded.by_uid, by_name = excluded.by_name,
        checked_at = case when excluded.status = '결석' then null else coalesce(me_attendance.checked_at, excluded.checked_at) end;
    end if;
    v_saved := v_saved + 1;
    if v_st in ('출석','지각') and p_day = v_today then
      if public.att_arrive(v_sid, v_c, v_src, null, public.att_nick(s.name) || ' 학생이 오늘 수업에 출석했습니다.', v_note) and v_note then
        select * into r from att_arrivals where student_id = v_sid and day = p_day and cancelled_at is null;
        if coalesce(r.pushed,0) > 0 then v_push := v_push + 1; else v_noapp := v_noapp + 1; end if;
      end if;
    elsif v_st in ('','결석') and not exists (select 1 from me_attendance where student_id = v_sid and day = p_day and status in ('출석','지각')) then
      update att_arrivals set cancelled_at = now(), cancelled_by = auth.uid() where student_id = v_sid and day = p_day and cancelled_at is null returning * into r;
      if found and coalesce(r.pushed,0) > 0 and p_day = v_today then v_warn := v_warn || to_jsonb(regexp_replace(s.name,'\s*[0-9]+$','')); end if;
    end if;
  end loop;
  return jsonb_build_object('saved', v_saved, 'pushed', v_push, 'noapp', v_noapp, 'warn', v_warn, 'roster', public.att_roster(v_c, p_day));
end $f$;

create or replace function public.att_device_new() returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare v_code text;
begin
  if not public.att_staff() then raise exception '원장님·데스크만 연결할 수 있습니다'; end if;
  delete from att_devices where token_hash is null;
  v_code := lpad((('x' || substr(replace(gen_random_uuid()::text,'-',''), 1, 8))::bit(32)::bigint % 1000000)::text, 6, '0');
  insert into att_devices(code_hash, code_expires, created_by) values (encode(sha256(convert_to(v_code,'utf8')),'hex'), now() + interval '10 minutes', auth.uid());
  return jsonb_build_object('code', v_code, 'min', 10);
end $f$;
create or replace function public.att_device_list() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
begin
  if not public.att_staff() then return '[]'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'paired', paired_at, 'last', last_at) order by paired_at) from att_devices where off_at is null and token_hash is not null), '[]');
end $f$;
create or replace function public.att_device_off(p_id uuid) returns void language plpgsql security definer set search_path to 'public' as $f$
begin
  if not public.att_staff() then raise exception '원장님·데스크만 해제할 수 있습니다'; end if;
  update att_devices set off_at = now() where id = p_id and off_at is null;
end $f$;

-- ── 메이크에듀 동기화: 앱에서 체크한 기록(source 있음)은 덮지 않는다 ──
create or replace function public.apply_attendance(p_rows jsonb) returns integer language plpgsql security definer set search_path to 'public' as $function$
declare v int;
begin
  if not (public.is_admin() or coalesce(current_setting('request.jwt.claims', true)::jsonb->>'role','') = 'service_role'
          or current_user in ('postgres','service_role')) then raise exception 'not allowed'; end if;
  insert into me_attendance(student_id, class_id, day, status, checked_at)
    select trim(x->>'student_id'), coalesce(trim(x->>'class_id'),''), (x->>'day')::date, trim(x->>'status'),
           nullif(x->>'checked_at','')::timestamptz
      from jsonb_array_elements(p_rows) x
     where x->>'student_id' is not null and x->>'day' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  on conflict (student_id, day, class_id) do update set status = excluded.status, checked_at = excluded.checked_at where me_attendance.source is null;
  get diagnostics v = row_count; return v;
end $function$;

create or replace function public.apply_attendance_named(p_rows jsonb) returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare v_in int; v_un jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;

  drop table if exists _a;
  drop table if exists _k;

  create temp table _a on commit drop as
  select
    trim(x->>'name') n,
    coalesce(trim(x->>'school'),'') sc,
    coalesce(trim(x->>'class'),'') cl,
    (x->>'day')::date d,
    case trim(x->>'mark')
      when 'O' then '출석' when 'X' then '결석' else '기타'
    end st
  from jsonb_array_elements(p_rows) x
  where coalesce(trim(x->>'name'),'') <> ''
    and x->>'day' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
    and trim(x->>'mark') in ('O','X','△')
    and (x->>'day')::date <= (now() at time zone 'Asia/Seoul')::date;

  create temp table _k on commit drop as
  select distinct n, sc, cl, null::text sid from _a;

  update _k k set sid = (
    select min(s.me_id) from me_students s where s.name = k.n
  ) where (
    select count(*) from me_students s where s.name = k.n
  ) = 1;

  update _k k set sid = (
    select max(s.me_id) from me_students s
    where s.name = k.n and coalesce(s.school,'') = k.sc
  ) where sid is null
    and exists (
      select 1 from me_students s
      where s.name = k.n and coalesce(s.school,'') = k.sc
    );

  update _k k set sid = (
    select max(s.me_id) from me_students s
    join me_enrollments e on e.student_id = s.me_id
    where s.name = k.n and e.class_id = k.cl
  ) where sid is null
    and exists (
      select 1 from me_students s
      join me_enrollments e on e.student_id = s.me_id
      where s.name = k.n and e.class_id = k.cl
    );

  -- 2026-12-23: 아이패드가 반을 못 정한 등원 기록은 메이크에듀가 알려 준 반으로 옮겨 두 줄이 되지 않게 한다
  update me_attendance m set class_id = z.cl
    from (select distinct on (k.sid, a.d) k.sid, a.d, a.cl from _a a join _k k on k.n = a.n and k.sc = a.sc and k.cl = a.cl
           where k.sid is not null and a.cl <> '' and a.st = '출석' order by k.sid, a.d, a.cl) z
   where m.student_id = z.sid and m.day = z.d and m.class_id = '' and m.source = 'kiosk'
     and not exists (select 1 from me_attendance y where y.student_id = z.sid and y.day = z.d and y.class_id = z.cl);

  -- 2026-12-23: 앱에서 체크한 기록(source 있음)은 덮지 않는다
  insert into me_attendance(student_id, class_id, day, status)
  select distinct on (k.sid, a.cl, a.d) k.sid, a.cl, a.d, a.st
  from _a a
  join _k k on k.n = a.n and k.sc = a.sc and k.cl = a.cl
  where k.sid is not null
  on conflict (student_id, day, class_id) do update set status = excluded.status where me_attendance.source is null;

  get diagnostics v_in = row_count;

  select coalesce(jsonb_agg(distinct n || case when sc <> '' then ' (' || sc || ')' else '' end), '[]')
  into v_un from _k where sid is null;

  return jsonb_build_object('saved', v_in, 'unmatched', v_un);
end
$function$;

revoke all on function public.att_staff(), public.att_nick(text), public.att_pick_class(text), public.att_arrive(text,text,text,uuid,text,boolean), public.att_device(text),
  public.att_can(text), public.att_board(date), public.att_roster(text,date), public.att_save(text,date,jsonb), public.att_device_new(), public.att_device_list(), public.att_device_off(uuid),
  public.kiosk_pair(text), public.kiosk_ping(text), public.kiosk_lookup(text,text), public.kiosk_checkin(text,uuid,integer) from public, anon, authenticated;
grant execute on function public.att_board(date), public.att_roster(text,date), public.att_save(text,date,jsonb), public.att_device_new(), public.att_device_list(), public.att_device_off(uuid) to authenticated;
grant execute on function public.kiosk_pair(text), public.kiosk_ping(text), public.kiosk_lookup(text,text), public.kiosk_checkin(text,uuid,integer) to anon, authenticated;
