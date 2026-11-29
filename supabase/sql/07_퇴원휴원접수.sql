begin;

-- 퇴원·휴원 접수 칸 (2026-11-29, 운영/퇴원휴원접수_앱채팅요청_261129.md)
-- 입력: 원장·데스크·담임(직원이면 누구나). 목록·통계·CSV: 원장 화면에서만.
-- 사유 분류(원장 확정, 2026-11-29)는 앱 쪽 드롭다운(REASONS)일 뿐, 여기는 text로 저장한다 — 나중에 분류를 더해도 마이그레이션 불필요.

create table if not exists public.withdrawal_intake (
  id bigint generated always as identity primary key,
  student_name text not null,
  class_name text,
  kind text not null check (kind in ('퇴원','휴원')),
  left_on date,            -- 퇴원일
  pause_start date,        -- 휴원 시작
  pause_end date,          -- 휴원 종료(예정)
  last_attend date,        -- 마지막 출석일
  received_on date not null default current_date,
  received_by text not null,
  reason text not null,    -- 질문지 사유 분류 또는 '미응답'
  reason_note text,        -- 미응답일 때 담임이 적는 추정 사유(필수)
  q1 text, q2 text, q3 text,              -- 질문지 JS-2611-045 질문 3개 답
  retention_offered text,                 -- 안내한 유지 제안(여러 개면 쉼표)
  retention_response text,                -- 학부모 반응
  created_at timestamptz not null default now()
);

alter table public.withdrawal_intake enable row level security;

drop policy if exists wi_insert on public.withdrawal_intake;
create policy wi_insert on public.withdrawal_intake for insert
  to authenticated with check (public.is_staff());

drop policy if exists wi_select on public.withdrawal_intake;
create policy wi_select on public.withdrawal_intake for select
  to authenticated using (public.is_admin());

-- 접수(직원 누구나)
create or replace function public.withdrawal_intake_add(p jsonb)
returns bigint
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v_id bigint;
begin
  if not public.is_staff() then raise exception '직원만 접수할 수 있습니다'; end if;
  if coalesce(p->>'reason','')='' then raise exception '사유를 입력하세요(모르면 미응답)'; end if;
  if (p->>'reason')='미응답' and coalesce(p->>'reason_note','')='' then
    raise exception '미응답일 때는 담임의 추정 사유를 반드시 적어야 합니다';
  end if;
  insert into public.withdrawal_intake
    (student_name,class_name,kind,left_on,pause_start,pause_end,last_attend,received_on,received_by,
     reason,reason_note,q1,q2,q3,retention_offered,retention_response)
  values
    (p->>'student_name', p->>'class_name', p->>'kind',
     nullif(p->>'left_on','')::date, nullif(p->>'pause_start','')::date, nullif(p->>'pause_end','')::date,
     nullif(p->>'last_attend','')::date, coalesce(nullif(p->>'received_on','')::date, current_date),
     p->>'received_by', p->>'reason', p->>'reason_note', p->>'q1', p->>'q2', p->>'q3',
     p->>'retention_offered', p->>'retention_response')
  returning id into v_id;
  return v_id;
end
$function$;

-- 목록 + 통계용 원자료(원장 전용)
create or replace function public.withdrawal_intake_list()
returns jsonb
language plpgsql
stable security definer
set search_path to 'public'
as $function$
begin
  if not public.is_admin() then raise exception '원장만 볼 수 있습니다'; end if;
  return coalesce((select jsonb_agg(to_jsonb(w) order by w.received_on desc, w.id desc) from public.withdrawal_intake w), '[]');
end
$function$;

select '함수·테이블 생성 완료' as 단계;
commit;
