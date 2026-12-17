create or replace function public.admin_class_rest()
returns table(class_id text, rest integer, rest_names text)
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public.is_staff() then raise exception 'not allowed'; end if;
  return query
    select e.class_id::text, count(*)::int, string_agg(s.name, ', ' order by s.name)
      from me_enrollments e join me_students s on s.me_id = e.student_id
     where s.status = '휴원' and not coalesce(s.seat_hold,false)
     group by e.class_id;
end $$;
revoke all on function public.admin_class_rest() from public, anon;
grant execute on function public.admin_class_rest() to authenticated;
