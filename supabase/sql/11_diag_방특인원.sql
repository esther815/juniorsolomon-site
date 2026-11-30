-- 읽기 전용 진단: 겨울방학 특강(방특) 관련 반의 메이크에듀 동기화 인원 확인
-- 2026-11-30, 운영 채팅 — "방학특강 인원 시간표별로 점검해" 요청 처리용
-- me_classes/me_enrollments/me_students 열 구조 확인 + 특강 관련 반 인원 집계

select table_name, column_name
from information_schema.columns
where table_name in ('me_classes','me_enrollments','me_students')
order by table_name, ordinal_position;

select
  c.me_id, c.name, c.teacher, c.weekday, c.starts, c.target, c.active,
  count(e.student_id) filter (where s.status in ('재원','휴원')) as 인원,
  count(e.student_id) filter (where s.status = '휴원') as 휴원중
from me_classes c
left join me_enrollments e on e.class_id = c.me_id
left join me_students s on s.me_id = e.student_id
where c.name ~* '특강|실험실|마음여행|리딩오션|프라이빗|CORE|ADVANCED|PL|하정빈'
group by c.me_id, c.name, c.teacher, c.weekday, c.starts, c.target, c.active
order by c.active desc, c.name;
