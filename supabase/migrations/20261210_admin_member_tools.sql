-- 원장 전용: 회원 정보 수정 / 강제 탈퇴
create or replace function public.admin_update_member(p_target uuid, p_nickname text, p_phone text, p_store_email text)
returns void language plpgsql security definer set search_path to 'public' as $$
declare ph text := nullif(regexp_replace(coalesce(p_phone,''),'\D','','g'),''); em text := nullif(lower(btrim(coalesce(p_store_email,''))),'');
begin
  if not public.is_admin() then raise exception '원장님만 할 수 있습니다'; end if;
  if ph is not null and ph !~ '^01[0-9]{8,9}$' then raise exception '휴대폰 번호를 확인해 주세요'; end if;
  if em is not null and (length(em)>100 or em !~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$') then raise exception '이메일 주소를 확인해 주세요'; end if;
  if btrim(coalesce(p_nickname,'')) = '' then raise exception '이름을 적어 주세요'; end if;
  update profiles set nickname=left(btrim(p_nickname),60), phone=ph, store_email=em, updated_at=now() where id=p_target;
  if not found then raise exception '회원을 찾을 수 없습니다'; end if;
end $$;

create or replace function public.admin_update_child(p_child uuid, p_name text, p_grade text, p_school text, p_birth date, p_student_phone text)
returns void language plpgsql security definer set search_path to 'public' as $$
declare sp text := nullif(regexp_replace(coalesce(p_student_phone,''),'\D','','g'),'');
begin
  if not public.is_admin() then raise exception '원장님만 할 수 있습니다'; end if;
  if btrim(coalesce(p_name,''))='' or btrim(coalesce(p_grade,''))='' or btrim(coalesce(p_school,''))='' or p_birth is null then raise exception '이름·학년·학교·생년월일을 모두 적어 주세요'; end if;
  if sp is not null and sp !~ '^01[0-9]{8,9}$' then raise exception '학생 휴대폰 번호를 확인해 주세요'; end if;
  update children set name=btrim(p_name), grade=btrim(p_grade), school=btrim(p_school), birth=p_birth, student_phone=sp, updated_at=now() where id=p_child;
  if not found then raise exception '자녀를 찾을 수 없습니다'; end if;
end $$;

create or replace function public.admin_delete_member(p_target uuid)
returns void language plpgsql security definer set search_path to 'public','auth' as $$
declare v_role text; v_enr boolean;
begin
  if not public.is_admin() then raise exception '원장님만 할 수 있습니다'; end if;
  if p_target = auth.uid() or exists (select 1 from public.admins where user_id = p_target) then raise exception '원장 계정은 지울 수 없습니다'; end if;
  select role into v_role from profiles where id = p_target;
  if not found then raise exception '회원을 찾을 수 없습니다'; end if;
  v_enr := public.is_enrolled_parent(p_target);
  insert into account_log(kind, role, uid, enrolled) values ('탈퇴', v_role, null, v_enr);
  update account_log set uid = null where uid = p_target;
  delete from public.chat_messages where thread_id in (select id from public.chat_threads where parent_id = p_target or teacher_id = p_target);
  delete from public.chat_threads where parent_id = p_target or teacher_id = p_target;
  delete from public.children where parent_id = p_target;
  delete from public.profiles where id = p_target;
  delete from auth.users where id = p_target;
end $$;

revoke all on function public.admin_update_member(uuid,text,text,text), public.admin_update_child(uuid,text,text,text,date,text), public.admin_delete_member(uuid) from public, anon;
grant execute on function public.admin_update_member(uuid,text,text,text), public.admin_update_child(uuid,text,text,text,date,text), public.admin_delete_member(uuid) to authenticated, service_role;

-- 원장이 대신 자녀 추가 (승인 대기 회원이 입력을 못 할 때): admin_add_child(p_parent,p_name,p_grade,p_school,p_birth,p_student_phone)

-- 가입 알림 중복 제거: on_pending_member 트리거는 강사·데스크만 알림. 학부모는 save_my_children(자녀 저장 후)에서 한 번만 알림.
