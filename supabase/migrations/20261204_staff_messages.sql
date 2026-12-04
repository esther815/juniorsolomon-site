-- 2026-12-04 원장 → 강사 메시지 보내기 (원장만). 푸시 + 앱 기록(누구에게·언제·무엇을).
create table if not exists public.staff_messages (
  id bigint generated always as identity primary key,
  batch uuid not null,
  teacher_name text not null,
  user_id uuid,
  body text not null,
  pushed boolean not null default false,   -- 푸시를 실제로 보냈는지(구독이 없으면 false)
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);
alter table public.staff_messages enable row level security;  -- 정책 없음: 아래 함수로만 접근

create or replace function public.send_staff_message(p_teachers text[], p_body text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v_batch uuid := gen_random_uuid(); t text; v_uid uuid; v_has boolean; v_ids uuid[] := '{}'; v_off text[] := '{}'; v_body text := btrim(coalesce(p_body,''));
begin
  if not public.is_admin() then raise exception '원장만 보낼 수 있습니다'; end if;
  if v_body = '' or char_length(v_body) > 500 then raise exception '메시지는 1~500자로 써 주세요'; end if;
  if p_teachers is null or cardinality(p_teachers) = 0 then raise exception '받을 강사를 골라 주세요'; end if;
  foreach t in array p_teachers loop
    if t = '원장' then v_uid := auth.uid(); else select id into v_uid from profiles where role = 'teacher' and teacher_name = t limit 1; end if;
    if v_uid is null then raise exception '강사 계정을 찾지 못했습니다: %', t; end if;
    v_has := exists (select 1 from push_subs where user_id = v_uid);
    insert into staff_messages(batch, teacher_name, user_id, body, pushed) values (v_batch, t, v_uid, v_body, v_has);
    if v_has then v_ids := v_ids || v_uid; else v_off := v_off || t; end if;
  end loop;
  perform public.push_now(v_ids, '원장님 메시지', v_body, '/member.html');  -- 받는 사람마다 푸시 1회(한 번에 적어 한 번만 발송)
  return jsonb_build_object('batch', v_batch, 'pushed', cardinality(v_ids), 'no_push', to_jsonb(v_off));
end $$;

create or replace function public.staff_message_log(p_limit int default 30)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public.is_admin() then raise exception '원장만 볼 수 있습니다'; end if;
  return coalesce((select jsonb_agg(x order by x->>'at' desc) from (
    select jsonb_build_object('batch', batch, 'at', max(created_at), 'body', max(body),
      'to', jsonb_agg(jsonb_build_object('n', teacher_name, 'pushed', pushed) order by teacher_name)) x
    from staff_messages group by batch order by max(created_at) desc limit greatest(1, least(p_limit, 100))) t), '[]'::jsonb);
end $$;

revoke all on function public.send_staff_message(text[], text) from public, anon;
revoke all on function public.staff_message_log(int) from public, anon;
grant execute on function public.send_staff_message(text[], text) to authenticated;
grant execute on function public.staff_message_log(int) to authenticated;

create or replace function public.staff_push_off()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public.is_admin() then raise exception '원장만 볼 수 있습니다'; end if;
  return coalesce((select jsonb_agg(p.teacher_name) from profiles p where p.role = 'teacher'
    and not exists (select 1 from push_subs s where s.user_id = p.id)), '[]'::jsonb);
end $$;
revoke all on function public.staff_push_off() from public, anon;
grant execute on function public.staff_push_off() to authenticated;

-- 접근 제한: notify_queue는 definer 함수(notify_admin, notify_process_queue)로만 쓰므로 RLS만 켠다.
alter table public.notify_queue enable row level security;
