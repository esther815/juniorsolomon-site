-- 소통: 학부모 ↔ 데스크선생님 (kind 'pd'). 데스크 직원 전원과 원장이 같은 받은함을 함께 쓴다(원장도 답장 가능).
alter table public.chat_threads drop constraint if exists chat_threads_kind_check;
alter table public.chat_threads add constraint chat_threads_kind_check check (kind in ('pt','ta','pd'));
alter table public.chat_messages drop constraint if exists chat_messages_sender_kind_check;
alter table public.chat_messages add constraint chat_messages_sender_kind_check check (sender_kind in ('parent','teacher','admin','desk'));
create unique index if not exists chat_threads_pd_uq on public.chat_threads (parent_id) where kind = 'pd';

create or replace function public.chat_role() returns text language sql stable security definer set search_path to 'public' as $$
  select case when public.is_admin() then 'admin'
              else (select p.role from profiles p where p.id = auth.uid() and p.status = 'approved' and p.role in ('parent','teacher','desk')) end;
$$;

create or replace function public.chat_open(p_other uuid default null) returns bigint language plpgsql security definer set search_path to 'public' as $$
declare r text := public.chat_role(); v_id bigint; ok boolean := false; nil uuid := '00000000-0000-0000-0000-000000000000';
begin
  if r is null then raise exception '대화를 쓸 수 없는 계정입니다'; end if;
  if r = 'desk' then raise exception '데스크선생님은 학부모가 보낸 대화에 답장해 주세요'; end if;
  if r = 'parent' then
    if p_other = nil then
      insert into chat_threads(kind, parent_id, teacher_id) values ('pd', auth.uid(), nil) on conflict (parent_id) where kind = 'pd' do nothing;
      select id into v_id from chat_threads where kind = 'pd' and parent_id = auth.uid();
      return v_id;
    end if;
    select exists (select 1 from jsonb_array_elements(public.chat_contacts()) j where (j->>'id')::uuid = p_other) into ok;
    if not ok then raise exception '이 선생님께는 메시지를 보낼 수 없습니다'; end if;
    insert into chat_threads(kind, parent_id, teacher_id) values ('pt', auth.uid(), p_other) on conflict (parent_id, teacher_id) where kind = 'pt' do nothing;
    select id into v_id from chat_threads where kind = 'pt' and parent_id = auth.uid() and teacher_id = p_other;
  elsif r = 'teacher' then
    if p_other is null then
      insert into chat_threads(kind, teacher_id) values ('ta', auth.uid()) on conflict (teacher_id) where kind = 'ta' do nothing;
      select id into v_id from chat_threads where kind = 'ta' and teacher_id = auth.uid();
    else
      select exists (select 1 from jsonb_array_elements(public.chat_contacts()->'parents') j where (j->>'id')::uuid = p_other) into ok;
      if not ok then raise exception '이 학부모께는 메시지를 보낼 수 없습니다'; end if;
      insert into chat_threads(kind, parent_id, teacher_id) values ('pt', p_other, auth.uid()) on conflict (parent_id, teacher_id) where kind = 'pt' do nothing;
      select id into v_id from chat_threads where kind = 'pt' and parent_id = p_other and teacher_id = auth.uid();
    end if;
  else
    if not exists (select 1 from profiles p where p.id = p_other and p.role = 'teacher' and p.status = 'approved') then raise exception '강사를 찾지 못했습니다'; end if;
    insert into chat_threads(kind, teacher_id) values ('ta', p_other) on conflict (teacher_id) where kind = 'ta' do nothing;
    select id into v_id from chat_threads where kind = 'ta' and teacher_id = p_other;
  end if;
  return v_id;
end $$;

create or replace function public.chat_list() returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare r text := public.chat_role();
begin
  if r is null then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(x order by (x->>'at') desc) from (
    select jsonb_build_object('id', t.id, 'kind', t.kind, 'at', t.last_at, 'last', t.last_body,
      'name', case when r = 'parent' then (case when t.kind = 'pd' then '데스크선생님' else (select tp.teacher_name from profiles tp where tp.id = t.teacher_id) end)
                   when r = 'teacher' then case when t.kind = 'ta' then '원장님' else coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') end
                   when r = 'desk' then coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모')
                   else case when t.kind = 'ta' then (select tp.teacher_name from profiles tp where tp.id = t.teacher_id)
                             when t.kind = 'pd' then coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') || ' ↔ 데스크선생님'
                             else coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') || ' ↔ ' || coalesce((select tp.teacher_name from profiles tp where tp.id = t.teacher_id), '강사') end end,
      'child', case when t.kind in ('pt','pd') and t.parent_id is not null and r <> 'parent' then (select string_agg(ch.name, ', ') from children ch where ch.parent_id = t.parent_id and ch.status = 'approved') end,
      'watch', (r = 'admin' and t.kind = 'pt'),
      'unread', case when r = 'parent' then (select count(*) from chat_messages m where m.thread_id = t.id and m.sender_kind <> 'parent' and m.id > t.parent_read)
                     when r = 'teacher' then (select count(*) from chat_messages m where m.thread_id = t.id and m.sender <> auth.uid() and m.id > t.teacher_read)
                     when r = 'desk' then (select count(*) from chat_messages m where m.thread_id = t.id and m.sender_kind = 'parent' and m.id > t.admin_read)
                     when t.kind = 'ta' then (select count(*) from chat_messages m where m.thread_id = t.id and m.sender_kind = 'teacher' and m.id > t.admin_read)
                     when t.kind = 'pd' then (select count(*) from chat_messages m where m.thread_id = t.id and m.sender_kind = 'parent' and m.id > t.admin_read) else 0 end) x
      from chat_threads t
     where case when r = 'parent' then t.kind in ('pt','pd') and t.parent_id = auth.uid()
                when r = 'teacher' then t.teacher_id = auth.uid() and t.kind <> 'pd'
                when r = 'desk' then t.kind = 'pd'
                else true end
       and exists (select 1 from chat_messages m where m.thread_id = t.id)
  ) y), '[]'::jsonb);
end $$;

create or replace function public.chat_read(p_thread bigint, p_after bigint default 0) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare r text := public.chat_role(); t chat_threads%rowtype; v_max bigint; v_out jsonb;
begin
  select * into t from chat_threads where id = p_thread;
  if not found or r is null then raise exception '대화를 찾지 못했습니다'; end if;
  if r = 'parent' and not (t.kind in ('pt','pd') and t.parent_id = auth.uid()) then raise exception '볼 수 없는 대화입니다'; end if;
  if r = 'teacher' and (t.teacher_id <> auth.uid() or t.kind = 'pd') then raise exception '볼 수 없는 대화입니다'; end if;
  if r = 'desk' and t.kind <> 'pd' then raise exception '볼 수 없는 대화입니다'; end if;
  select coalesce(max(id), 0) into v_max from chat_messages where thread_id = p_thread;
  if r = 'parent' then update chat_threads set parent_read = greatest(parent_read, v_max) where id = p_thread;
  elsif r = 'teacher' then update chat_threads set teacher_read = greatest(teacher_read, v_max) where id = p_thread;
  elsif r = 'desk' or t.kind in ('ta','pd') then update chat_threads set admin_read = greatest(admin_read, v_max) where id = p_thread; end if;
  select * into t from chat_threads where id = p_thread;
  select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'mine', (m.sender = auth.uid()), 'who', m.sender_kind, 'body', m.body, 'at', m.created_at) order by m.id), '[]'::jsonb)
    into v_out from (select * from chat_messages where thread_id = p_thread and id > coalesce(p_after, 0) order by id desc limit 300) m;
  return jsonb_build_object('kind', t.kind,
    'oread', case when r = 'parent' then (case when t.kind = 'pd' then t.admin_read else t.teacher_read end)
                  when r = 'teacher' then (case when t.kind = 'ta' then t.admin_read else t.parent_read end)
                  when r = 'desk' then t.parent_read
                  when t.kind = 'ta' then t.teacher_read when t.kind = 'pd' then t.parent_read else null end,
    'watch', (r = 'admin' and t.kind = 'pt'), 'messages', v_out,
    'name', case when r = 'parent' then (case when t.kind = 'pd' then '데스크선생님' else (select tp.teacher_name from profiles tp where tp.id = t.teacher_id) end)
                 when r = 'teacher' then case when t.kind = 'ta' then '원장님' else coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') end
                 when r = 'desk' then coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모')
                 else case when t.kind = 'ta' then (select tp.teacher_name from profiles tp where tp.id = t.teacher_id)
                           when t.kind = 'pd' then coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') || ' ↔ 데스크선생님'
                           else coalesce((select nullif(pp.nickname,'') from profiles pp where pp.id = t.parent_id), '학부모') || ' ↔ ' || coalesce((select tp.teacher_name from profiles tp where tp.id = t.teacher_id), '강사') end end);
end $$;

create or replace function public.chat_send(p_thread bigint, p_body text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare r text := public.chat_role(); t chat_threads%rowtype; v_body text := btrim(coalesce(p_body,'')); v_id bigint; v_to uuid[] := '{}'; v_title text;
begin
  select * into t from chat_threads where id = p_thread;
  if not found or r is null then raise exception '대화를 찾지 못했습니다'; end if;
  if v_body = '' or char_length(v_body) > 500 then raise exception '메시지는 1~500자로 써 주세요'; end if;
  if r = 'parent' and not (t.kind in ('pt','pd') and t.parent_id = auth.uid()) then raise exception '보낼 수 없는 대화입니다'; end if;
  if r = 'teacher' and (t.teacher_id <> auth.uid() or t.kind = 'pd') then raise exception '보낼 수 없는 대화입니다'; end if;
  if r = 'desk' and t.kind <> 'pd' then raise exception '보낼 수 없는 대화입니다'; end if;
  if r = 'admin' and t.kind = 'pt' then raise exception '원장님은 학부모–강사 대화를 읽기만 할 수 있습니다'; end if;
  if (select count(*) from chat_messages where sender = auth.uid() and created_at > now() - interval '1 hour') >= 60 then raise exception '잠시 후에 다시 보내 주세요'; end if;
  insert into chat_messages(thread_id, sender, sender_kind, body) values (p_thread, auth.uid(), r, v_body) returning id into v_id;
  update chat_threads set last_at = now(), last_body = left(v_body, 60),
    parent_read = case when r = 'parent' then v_id else parent_read end,
    teacher_read = case when r = 'teacher' then v_id else teacher_read end,
    admin_read = case when r in ('admin','desk') then v_id else admin_read end where id = p_thread;
  if r = 'parent' then
    if t.kind = 'pd' then select coalesce(array_agg(x), '{}') into v_to from (select user_id x from admins union select id from profiles where role = 'desk' and status = 'approved') u; v_title := '학부모님 메시지가 도착했습니다';
    else v_to := array[t.teacher_id]; v_title := '학부모님 메시지가 도착했습니다'; end if;
  elsif r = 'teacher' then
    if t.kind = 'pt' then v_to := array[t.parent_id]; v_title := '선생님 메시지가 도착했습니다';
    else select coalesce(array_agg(user_id), '{}') into v_to from admins; v_title := '강사 메시지가 도착했습니다'; end if;
  elsif t.kind = 'pd' then v_to := array[t.parent_id]; v_title := '데스크선생님 메시지가 도착했습니다';
  else v_to := array[t.teacher_id]; v_title := '원장님 메시지가 도착했습니다'; end if;
  perform public.notify_users(v_to, v_title, '앱의 「소통」에서 확인해 주세요', '/member.html#talk');
  return jsonb_build_object('id', v_id);
end $$;

create or replace function public.chat_unread() returns int language plpgsql stable security definer set search_path to 'public' as $$
declare r text := public.chat_role(); n int := 0;
begin
  if r = 'parent' then
    select count(*) into n from chat_messages m join chat_threads t on t.id = m.thread_id where t.kind in ('pt','pd') and t.parent_id = auth.uid() and m.sender_kind <> 'parent' and m.id > t.parent_read;
  elsif r = 'teacher' then
    select count(*) into n from chat_messages m join chat_threads t on t.id = m.thread_id where t.teacher_id = auth.uid() and t.kind <> 'pd' and m.sender <> auth.uid() and m.id > t.teacher_read;
  elsif r = 'desk' then
    select count(*) into n from chat_messages m join chat_threads t on t.id = m.thread_id where t.kind = 'pd' and m.sender_kind = 'parent' and m.id > t.admin_read;
  elsif r = 'admin' then
    select count(*) into n from chat_messages m join chat_threads t on t.id = m.thread_id where ((t.kind = 'ta' and m.sender_kind = 'teacher') or (t.kind = 'pd' and m.sender_kind = 'parent')) and m.id > t.admin_read;
  end if;
  return n;
end $$;

revoke all on function public.chat_role(), public.chat_open(uuid), public.chat_list(), public.chat_read(bigint,bigint), public.chat_send(bigint,text), public.chat_unread() from public, anon;
grant execute on function public.chat_role(), public.chat_open(uuid), public.chat_list(), public.chat_read(bigint,bigint), public.chat_send(bigint,text), public.chat_unread() to authenticated, service_role;
