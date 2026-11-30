-- 읽기 전용 진단: 겨울방학 특강(방특) 반별 재원 학생 이름 — 네이버예약/문의 명단과 대조용
-- 2026-11-30, 운영 채팅
select c.name as 반, s.name as 학생, s.grade as 학년, s.status as 상태
from me_classes c
join me_enrollments e on e.class_id = c.me_id
join me_students s on s.me_id = e.student_id
where c.name ~* '^\[2027 겨울방학 특강\]' and s.status in ('재원','휴원')
order by c.name, s.name;
