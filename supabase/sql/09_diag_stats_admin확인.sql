-- 읽기 전용 진단(2차): is_admin()은 profiles.role이 아니라 public.admins(user_id) 를 본다.
-- 그 표에 원장님 계정이 실제로 들어 있는지 확인한다. 아무것도 바꾸지 않는다.
select json_build_object(
  'admins_table_cols', (select json_agg(column_name order by column_name) from information_schema.columns where table_schema='public' and table_name='admins'),
  'admins_rows', (select json_agg(row_to_json(a)) from public.admins a),
  'profiles_with_admin_like_phone', (select json_agg(json_build_object('id',id,'role',role,'status',status,'phone',phone)) from public.profiles where role is not null)
) as result;
