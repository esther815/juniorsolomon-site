-- 2026-12-04 정규 재원생(한 사람을 한 번만) + 솔로몬 정규·소포스 정규·리딩오션·특강·PL/코칭 명단. 원장만.
create or replace function public.admin_enroll_breakdown()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare r jsonb;
begin
  if not public.is_admin() then raise exception '원장만 볼 수 있습니다'; end if;
  with c as (
    select c.me_id, coalesce(c.display_name, c.name) nm, c.teacher, c.weekday, c.starts,
      case when coalesce(c.display_name,c.name) ~ '리딩오션' then 'ro'
           when coalesce(c.display_name,c.name) ~ '겨울방학 특강' then 'sp'
           when coalesce(c.display_name,c.name) ~ '(PL|코칭)' then 'etc'
           when coalesce(c.display_name,c.name) ~ '소포스' then 'sf'
           when c.weekday is not null then 'sl' else 'etc' end k
    from me_classes c where c.active),
  m as (select c.k, c.me_id cid, c.nm, c.teacher, c.weekday, c.starts, s.me_id sid, s.name sname, s.grade
        from c join me_enrollments e on e.class_id = c.me_id
        join me_students s on s.me_id = e.student_id and s.status = '재원'),
  q as (select k, nm, teacher, weekday, starts, cid,
          jsonb_agg(jsonb_build_object('id', sid, 'name', sname, 'grade', grade) order by sname) st
        from m group by k, nm, teacher, weekday, starts, cid),
  g as (select q.k, (select count(distinct m.sid) from m where m.k = q.k) n,
          jsonb_agg(jsonb_build_object('class', q.nm, 'teacher', q.teacher, 'weekday', q.weekday, 'starts', q.starts, 'students', q.st)
                    order by q.weekday nulls last, q.starts, q.nm) cls
        from q group by q.k)
  select jsonb_build_object(
    'all', (select count(*) from me_students where status = '재원'),
    'regular', (select count(distinct sid) from m where k in ('sl','sf')),
    'groups', coalesce((select jsonb_object_agg(k, jsonb_build_object('n', n, 'classes', cls)) from g), '{}'::jsonb),
    'none', (select coalesce(jsonb_agg(jsonb_build_object('id', s.me_id, 'name', s.name, 'grade', s.grade) order by s.name), '[]')
               from me_students s where s.status = '재원' and not exists (select 1 from m where m.sid = s.me_id))
  ) into r;
  return r;
end $$;
revoke all on function public.admin_enroll_breakdown() from public, anon;
grant execute on function public.admin_enroll_breakdown() to authenticated;
