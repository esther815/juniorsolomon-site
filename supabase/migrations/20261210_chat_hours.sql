-- 소통 가능 시간(표시용): profiles.chat_hours, chat_hours_set(p_text) 강사·원장 본인 것, chat_hours_info() 내 시간 · 원장 시간 · (학부모면) 담임 시간표
alter table public.profiles add column if not exists chat_hours text;
