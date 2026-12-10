-- 학부모 앱 설치 초대용 이메일(Apple 계정 / Google Play 계정). 선택 입력.
alter table public.profiles add column if not exists store_email text;
-- save_my_store_email(p_email): 본인 것만 저장, 빈 값이면 지움, 형식 검사.
