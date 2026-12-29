/* 주니어솔로몬 앱 화면 (회원 로그인 뒤)
   역할: 원장 · 지점장 · 관리자 · 강사 · 학부모 (학생은 로그인 코드 단계에서 추가)
   PC와 휴대폰이 같은 구성 — 첫 화면 큰 버튼(타일) → 누르면 그 화면, 뒤로 가면 첫 화면 */
(function(){
'use strict';
var I={
 home:'<svg viewBox="0 0 24 24"><path class="w" d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path class="a" d="M10 20.5v-4.5a2 2 0 0 1 4 0v4.5z"/></svg>',
 tel:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
 bell:'<svg viewBox="0 0 24 24"><path class="w" d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.7h-15z"/><circle class="a" cx="12" cy="20.6" r="1.6"/><circle class="g" cx="17.8" cy="5.6" r="2.4"/></svg>',
 list:'<svg viewBox="0 0 24 24"><rect class="w" x="4" y="4.5" width="16" height="15" rx="2.6"/><path d="M8 9.5h8M8 12.5h8M8 15.5h5"/><circle class="g" cx="17.6" cy="5.2" r="2.2"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect class="w" x="3.5" y="5" width="17" height="15.5" rx="2.6"/><path class="a" d="M3.5 7.6A2.6 2.6 0 0 1 6.1 5h11.8a2.6 2.6 0 0 1 2.6 2.6V10h-17z"/><path d="M8 3v4M16 3v4"/><circle class="g" cx="12" cy="15.2" r="1.9"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path class="w" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10.5L6 19.8V16h.5A2.5 2.5 0 0 1 4 13.5z"/><circle class="a" cx="8.6" cy="10" r="1.15"/><circle class="a" cx="12" cy="10" r="1.15"/><circle class="g" cx="15.4" cy="10" r="1.15"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path class="w" d="M12 6.5C10 5 7 4.5 3.5 5v13.3c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13.3"/><path class="g" d="M15.2 4.9v5.2l1.6-1.1 1.6 1.1V4.7z"/></svg>',
 check:'<svg viewBox="0 0 24 24"><circle class="w" cx="12" cy="12" r="8.6"/><path d="M8.2 12.3l2.6 2.6 5-5.4" stroke-width="2"/></svg>',
 users:'<svg viewBox="0 0 24 24"><circle class="w" cx="9" cy="8.5" r="3.3"/><path class="w" d="M3 19.8a6 6 0 0 1 12 0z"/><circle class="a" cx="17.2" cy="9.4" r="2.3"/><path class="a" d="M15.6 14.4a4.6 4.6 0 0 1 5.9 4.4v1h-4.2"/></svg>',
 note:'<svg viewBox="0 0 24 24"><path class="w" d="M6.5 3.5H15l4 4v11.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path class="g" d="M15 3.8V7.5h3.7z"/><path d="M8.5 12h7M8.5 15.5h4.5"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><rect class="w" x="3.8" y="11" width="4.2" height="9.2" rx="1.3"/><rect class="a" x="9.9" y="4.8" width="4.2" height="15.4" rx="1.3"/><rect class="g" x="16" y="8.4" width="4.2" height="11.8" rx="1.3"/></svg>',
 send:'<svg viewBox="0 0 24 24"><path class="w" d="M20.5 3.5 3.5 10.3l6.4 2.6 2.6 6.6z"/><path class="g" d="M9.9 12.9l2.6 6.6 1.6-4z"/><path d="M20.5 3.5 9.9 12.9"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><circle class="w" cx="12" cy="12" r="8.4"/><circle class="a" cx="12" cy="12" r="3"/><path d="M12 3.6v2.2M12 18.2v2.2M3.6 12h2.2M18.2 12h2.2"/><circle class="g" cx="18" cy="6" r="1.6"/></svg>',
 me:'<svg viewBox="0 0 24 24"><circle class="w" cx="12" cy="8.6" r="3.8"/><path class="w" d="M4.6 20a7.4 7.4 0 0 1 14.8 0z"/><circle class="g" cx="17.6" cy="5" r="1.5"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path class="g" d="M12 2.5c.9 4.6 2.6 6.4 7.5 7.5-4.9 1.1-6.6 2.9-7.5 7.5-.9-4.6-2.6-6.4-7.5-7.5 4.9-1.1 6.6-2.9 7.5-7.5z"/><path class="w" d="M18.5 15.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5z"/></svg>',
 info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 home2:'<svg viewBox="0 0 24 24"><path d="M4 11 12 4l8 7"/><path d="M6 10v9.5h12V10"/></svg>',
 refresh:'<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4.5V11h-6.5"/></svg>'
};
var DAYS='일월화수목금토', NAVER='https://buly.kr/6tf0VoO', GOAL={ichon:170};
var C,S;   // C: 연결 정보, S: 화면 상태

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(q){return document.querySelector(q)}
function kst(){ var d=new Date(Date.now()+9*3600e3); return {day:d.toISOString().slice(0,10), hm:d.toISOString().slice(11,16)} }
function addDays(ds,n){ var d=new Date(ds+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10) }
function wd(ds){ return new Date(ds+'T00:00:00Z').getUTCDay() }
function md(ds){ var p=String(ds).slice(5).split('-'); return (+p[0])+'/'+(+p[1]) }
function hm12(t){ if(!t) return ''; var h=+t.slice(0,2), m=t.slice(3,5); return (h<12?'오전 ':'오후 ')+(h>12?h-12:h)+':'+m }
function ago(t){ var m=Math.round((Date.now()-new Date(t))/60000); if(m<60) return Math.max(m,1)+'분 전'; if(m<1440) return Math.round(m/60)+'시간 전'; if(m<10080) return Math.round(m/1440)+'일 전'; return md(new Date(new Date(t).getTime()+9*3600e3).toISOString().slice(0,10)) }
function phone(t){ return esc(String(t||'').replace(/(\d{3})(\d{3,4})(\d{4})/,'$1-$2-$3')) }
function toast(t){ var e=$('#aToast'); e.textContent=t; e.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(function(){e.classList.remove('show')},2200) }
function rpc(n,a){ return C.sb.rpc(n,a||{}).then(function(r){ if(r.error) throw r.error; return r.data }) }
function tip(t){ return '<div class="tip">'+I.info+'<span>'+t+'</span></div>' }
/* 새 공지(안 읽은 공지·새 이벤트)가 있으면 「공지」 옆에 빨간 NEW 깜빡임 — 2026-12-12 원장님 지시 */
function nw(){ return badge('notice')>0?'<s class="newb">NEW</s>':'' }
function nb(n,big){ if(!(n>0)) return ''; var t=n>99?'99+':String(n);
 if(big){ var P='M50 9 L61 36.4 L90.4 38.6 L67.8 57.6 L75 86.6 L50 71 L25 86.6 L32.2 57.6 L9.6 38.6 L39 36.4 Z';
  return '<span class="nbstar'+(t.length>2?' w':t.length>1?' d':'')+'" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><radialGradient id="nbsg" cx="40%" cy="32%" r="75%"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".55" stop-color="#EBCB7E"/><stop offset="1" stop-color="#B8975A"/></radialGradient></defs><path d="'+P+'" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/><path d="'+P+'" fill="url(#nbsg)" stroke="url(#nbsg)" stroke-width="5" stroke-linejoin="round"/></svg><b>'+t+'</b></span>' }
 return '<span class="nb">'+t+'</span>' }

/* 반 이름 다듬기: 「3학년 하브루타 독서토론_장화연원장 (화4:30)」 → 「3학년 하브루타 독서토론」 */
function cname(n){ var s=String(n||'').replace(/\s*\([^)]*\)\s*$/,''); if(s.indexOf('_')>0) s=s.replace(/_[^_]*$/,''); s=s.trim(); if(/^(\d학년|\d세|[1-6]학년)$/.test(s)) s+=' 반'; return s||String(n||'') }
function who(c){ if(/원장/.test(c.name||'')) return '원장 직강'; return c.teacher?c.teacher+' 선생님':'' }
function when(c){ return c.weekday==null?'':DAYS[c.weekday]+'요일 '+hm12(c.starts) }
function stCls(s){ return s==='출석'?'ok':s==='지각'?'late':s==='결석'?'abs':'etc' }
function stTag(s){ return '<span class="tag '+({'출석':'ok','지각':'y','결석':'warn'}[s]||'g')+'">'+esc(s)+'</span>' }

/* ── 역할별 첫 화면 버튼 ── */
var SHOW_SPECIAL=false; // 방학 특강 타일: 지금은 숨김(원장 지시 2026-11-22). 켤 때 true로.
var DAYMSG={"teacher": [["오늘 마음이 무거우셨다면, 그만큼 아이들을 진심으로 대하고 계신다는 뜻입니다. 오늘도 수고 많으셨습니다.", ""], ["잘하고 계십니다. 아이들은 선생님이 생각하시는 것보다 훨씬 많이 배우고 있습니다.", ""], ["힘든 날에는 잠시 쉬어 가도 괜찮습니다. 선생님이 계셔야 교실이 따뜻합니다.", ""], ["오늘 수업이 마음에 차지 않아도 괜찮습니다. 내일 다시 시작할 수 있는 것이 가르치는 일입니다.", ""], ["한 아이의 눈빛이 달라지는 순간을 보셨다면, 오늘 수업은 이미 충분히 성공입니다.", ""], ["선생님의 노력은 아이의 눈에, 학부모님의 마음에 닿고 있습니다.", ""], ["혼자 애쓰지 마세요. 함께 일하는 동료가 있고, 원장도 선생님 곁에 있습니다.", ""], ["오늘 하루도 아이들 곁에 있어 주셔서 고맙습니다.", ""], ["느린 아이를 기다려 준 시간은 사라지지 않고, 그 아이의 자신감이 됩니다.", ""], ["피드백 한 줄이 한 가정의 하루를 따뜻하게 합니다. 오늘도 고맙습니다.", ""], ["잘 해내야 한다는 마음이 무거울 때는, 오늘 해낸 작은 일 하나를 떠올려 보세요.", ""], ["아이는 선생님이 가르친 것보다, 선생님이 자기를 대한 방식을 오래 기억합니다.", ""], ["오늘 마음을 쏟은 만큼 아이들은 자랍니다. 보이지 않아도 자라고 있습니다.", ""], ["수업 전 잠깐 숨을 고르세요. 선생님의 평온함이 교실의 분위기가 됩니다.", ""], ["완벽하지 않아도 괜찮습니다. 진심은 아이들에게 분명히 전해집니다.", ""], ["지치는 날이 있는 것은 최선을 다하고 있다는 증거입니다.", ""], ["한 번 더 들어 주고 한 번 더 물어 주는 선생님 덕분에, 아이는 자기 생각을 믿게 됩니다.", ""], ["오늘 퇴근길에는 잘한 일 하나만 떠올려 보세요. 선생님은 충분히 잘하고 계십니다.", ""], ["아이마다 꽃 피는 때가 다릅니다. 선생님은 그때를 기다려 주는 정원사입니다.", ""], ["오늘도 이곳에 계셔 주셔서 고맙습니다.", ""], ["가르치는 일은 씨를 뿌리는 일입니다. 열매는 늦게 열려도 맺힙니다. 힘내세요.", ""], ["선생님이 건넨 따뜻한 한마디가 한 아이의 한 해를 바꿀 수 있습니다.", ""], ["쉬는 것도 수업 준비입니다. 오늘은 스스로에게도 따뜻한 말을 건네 주세요.", ""], ["함께 읽고, 함께 묻고, 함께 쓰는 시간. 그 자리를 지켜 주셔서 고맙습니다.", ""], ["어려운 하루였더라도, 내일의 아이들은 오늘의 선생님을 기억하며 자랍니다.", ""], ["선생님의 미소가 교실의 날씨입니다. 오늘도 그 미소 덕분에 아이들이 편안합니다.", ""], ["괜찮습니다. 모든 수업이 빛나지 않아도, 꾸준히 서 계신 선생님이 가장 큰 힘입니다.", ""], ["선생님을 믿고 맡겨 주신 가정들이 있습니다. 그 믿음에 선생님은 이미 답하고 계십니다.", ""], ["오늘도 힘내세요. 선생님이 있어 아이들의 하루가 든든합니다.", ""], ["선생님이 계셔서 이 학원이 따뜻합니다. 고맙습니다.", ""]], "parent": [["오늘도 아이를 키우느라 애쓰셨습니다. 부모님이 계셔서 아이는 든든합니다.", ""], ["아이의 속도를 믿어 주세요. 저희가 그 곁에서 함께 걷겠습니다.", ""], ["걱정되는 날에도 괜찮습니다. 궁금한 점은 ‘소통’으로 남겨 주세요. 선생님들이 귀 기울이겠습니다.", ""], ["잘 키우고 계십니다. 아이의 오늘이 그 증거입니다.", ""], ["아이가 서툴러도 괜찮습니다. 서툰 만큼 자라고 있다는 뜻입니다.", ""], ["오늘 하루 고생 많으셨습니다. 잠시 숨 돌리는 시간이 되시길 바랍니다.", ""], ["아이의 변화는 천천히 오지만, 꾸준함 위에서 옵니다. 오늘도 함께 걷겠습니다.", ""], ["혼자 다 해내지 않으셔도 됩니다. 학원과 부모님이 한 팀으로 아이 곁에 있습니다.", ""], ["힘든 날에도 아이 손을 놓지 않으신 부모님께 응원을 보냅니다.", ""], ["아이가 힘들어 하는 날에도, 선생님은 그 아이를 포기하지 않습니다.", ""], ["오늘 받은 피드백 한 줄에 아이를 향한 선생님의 시선이 담겨 있습니다.", ""], ["비교하지 않아도 괜찮습니다. 우리 아이는 우리 아이의 속도로 자라고 있습니다.", ""], ["믿고 맡겨 주셔서 고맙습니다. 그 믿음에 정성으로 답하겠습니다.", ""], ["책 한 권, 질문 하나, 글 한 줄. 작은 것들이 아이를 오래 지탱합니다.", ""], ["쉬어 가는 날이 있어도 괜찮습니다. 돌아올 자리를 늘 지키고 있겠습니다.", ""], ["부모님의 응원이 아이가 학원 문을 여는 힘입니다. 오늘도 고맙습니다.", ""], ["아이의 질문이 늘었다면, 이미 자라고 있다는 증거입니다.", ""], ["오늘도 아이의 이야기를 들어 주세요. 학원에서도 귀 기울이겠습니다.", ""], ["배움은 마라톤입니다. 오늘의 한 걸음이 반년 뒤의 큰 차이가 됩니다.", ""], ["아이의 글 한 줄에서 마음의 성장을 발견합니다. 그 기쁨을 함께 나누고 싶습니다.", ""], ["학부모님과 선생님이 같은 마음일 때 아이는 가장 크게 자랍니다.", ""], ["완벽한 부모가 되지 않으셔도 됩니다. 곁에 있어 주시는 것만으로 아이는 힘을 얻습니다.", ""], ["아이가 더 깊이 생각하는 날까지, 저희가 곁에 있겠습니다.", ""], ["함께해 주신 시간만큼 아이의 이야기도 깊어졌습니다. 앞으로도 함께하겠습니다.", ""], ["아이 곁에서 함께 자라는 학원이 되겠습니다.", ""], ["오늘 지치셨다면, 아이를 향한 사랑이 그만큼 크시다는 뜻입니다. 힘내세요.", ""], ["저희가 가르치는 것은 정답이 아니라, 스스로 생각하는 방법입니다.", ""], ["꾸준히 오는 아이 곁에는 늘 꾸준히 지켜보는 부모님이 계십니다. 존경합니다.", ""], ["빠른 결과보다 바른 방향. 저희는 그 길을 아이와 함께 걷습니다.", ""], ["오늘도 아이와 함께 웃는 순간이 있으시길 바랍니다.", ""]], "teacher_q": [["가르치는 일은 배움의 절반이다.", "서경 「열명」"], ["가르치고 배우면서 서로 자란다.", "예기 「학기」"], ["분발하지 않으면 이끌어 주지 않고, 애태우지 않으면 일러 주지 않는다.", "논어 「술이」"], ["세 사람이 길을 가면 그중에 반드시 나의 스승이 있다.", "논어 「술이」"], ["눈물을 흘리며 씨를 뿌리는 자는 기쁨으로 거두리로다.", "시편 126:5"], ["우리가 선을 행하되 낙심하지 말지니 피곤하지 아니하면 때가 이르매 거두리라.", "갈라디아서 6:9"], ["마음은 채워야 할 병이 아니라, 불을 붙여야 할 땔감이다.", "플루타르코스 「강의를 듣는 법에 대하여」"], ["선한 말은 꿀송이 같아서 마음에 달고 뼈에 양약이 되느니라.", "잠언 16:24"], ["그러므로 피차 권면하고 서로 덕을 세우기를 너희가 하는 것 같이 하라.", "데살로니가전서 5:11"], ["철이 철을 날카롭게 하는 것 같이 사람이 그의 친구의 얼굴을 빛나게 하느니라.", "잠언 27:17"], ["혼자서는 작은 일밖에 할 수 없지만, 함께하면 많은 일을 할 수 있다.", "헬렌 켈러"], ["열정 없이 이루어진 위대한 일은 없다.", "랄프 월도 에머슨"], ["두 사람이 한 사람보다 나음은 그들이 수고함으로 좋은 상을 얻을 것임이라.", "전도서 4:9"], ["가장 중요한 것은 눈에 보이지 않아.", "생텍쥐페리 「어린 왕자」"], ["네 장미를 그토록 소중하게 만든 것은 네가 그 장미를 위해 들인 시간이야.", "생텍쥐페리 「어린 왕자」"], ["사람마다 듣기는 속히 하고 말하기는 더디 하며 성내기도 더디 하라.", "야고보서 1:19"], ["구하라 그리하면 너희에게 주실 것이요 찾으라 그리하면 찾아낼 것이요 문을 두드리라 그리하면 너희에게 열릴 것이니.", "마태복음 7:7"], ["배우고 때때로 익히면 또한 기쁘지 아니한가.", "논어 「학이」"], ["마음의 즐거움은 양약이라도 심령의 근심은 뼈를 마르게 하느니라.", "잠언 17:22"], ["저녁에는 울음이 깃들일지라도 아침에는 기쁨이 오리로다.", "시편 30:5"], ["수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.", "마태복음 11:28"], ["오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개 치며 올라감 같을 것이요.", "이사야 40:31"], ["두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라.", "이사야 41:10"], ["내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라.", "빌립보서 4:13"], ["날씨가 추워진 뒤에야 소나무와 잣나무가 늦게 시드는 것을 안다.", "논어 「자한」"], ["천하의 어려운 일은 반드시 쉬운 데서 시작된다.", "노자 「도덕경」 63장"], ["겨울이 지나고 나의 별에도 봄이 오면.", "윤동주 「별 헤는 밤」"], ["한겨울에 나는 내 안에 꺾이지 않는 여름이 있음을 알았다.", "알베르 카뮈"], ["희망이란 본래 땅 위의 길과 같다. 걸어 다니는 사람이 많아지면 그것이 길이 되는 것이다.", "루쉰 「고향」"], ["천 리 길도 한 걸음부터 시작된다.", "노자 「도덕경」 64장"]], "parent_q": [["마땅히 행할 길을 아이에게 가르치라 그리하면 늙어도 그것을 떠나지 아니하리라.", "잠언 22:6"], ["인간은 생각하는 갈대이다.", "블레즈 파스칼 「팡세」"], ["검토되지 않은 삶은 살 가치가 없다.", "소크라테스 (플라톤 「변론」)"], ["아는 것은 좋아하는 것만 못하고, 좋아하는 것은 즐기는 것만 못하다.", "논어 「옹야」"], ["범사에 기한이 있고 천하만사가 다 때가 있나니.", "전도서 3:1"], ["네 장미를 그토록 소중하게 만든 것은 네가 그 장미를 위해 들인 시간이야.", "생텍쥐페리 「어린 왕자」"], ["구하라 그리하면 너희에게 주실 것이요 찾으라 그리하면 찾아낼 것이요 문을 두드리라 그리하면 너희에게 열릴 것이니.", "마태복음 7:7"], ["혼자서는 작은 일밖에 할 수 없지만, 함께하면 많은 일을 할 수 있다.", "헬렌 켈러"], ["어린아이들을 용납하고 내게 오는 것을 금하지 말라 천국이 이런 사람의 것이니라.", "마태복음 19:14"], ["명철한 자의 마음은 지식을 얻고 지혜로운 자의 귀는 지식을 구하느니라.", "잠언 18:15"], ["주의 말씀은 내 발에 등이요 내 길에 빛이니이다.", "시편 119:105"], ["사랑은 오래 참고 사랑은 온유하며.", "고린도전서 13:4"], ["진리를 알지니 진리가 너희를 자유롭게 하리라.", "요한복음 8:32"], ["죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를.", "윤동주 「서시」"], ["가장 중요한 것은 눈에 보이지 않아.", "생텍쥐페리 「어린 왕자」"], ["배우고 때때로 익히면 또한 기쁘지 아니한가.", "논어 「학이」"], ["중요한 것은 질문을 멈추지 않는 것이다.", "알베르트 아인슈타인"], ["눈물을 흘리며 씨를 뿌리는 자는 기쁨으로 거두리로다.", "시편 126:5"], ["우리가 선을 행하되 낙심하지 말지니 피곤하지 아니하면 때가 이르매 거두리라.", "갈라디아서 6:9"], ["사람마다 듣기는 속히 하고 말하기는 더디 하며 성내기도 더디 하라.", "야고보서 1:19"], ["선한 말은 꿀송이 같아서 마음에 달고 뼈에 양약이 되느니라.", "잠언 16:24"], ["두 사람이 한 사람보다 나음은 그들이 수고함으로 좋은 상을 얻을 것임이라.", "전도서 4:9"], ["마음의 즐거움은 양약이라도 심령의 근심은 뼈를 마르게 하느니라.", "잠언 17:22"], ["저녁에는 울음이 깃들일지라도 아침에는 기쁨이 오리로다.", "시편 30:5"], ["수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.", "마태복음 11:28"], ["오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개 치며 올라감 같을 것이요.", "이사야 40:31"], ["두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라.", "이사야 41:10"], ["내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라.", "빌립보서 4:13"], ["날씨가 추워진 뒤에야 소나무와 잣나무가 늦게 시드는 것을 안다.", "논어 「자한」"], ["천하의 어려운 일은 반드시 쉬운 데서 시작된다.", "노자 「도덕경」 63장"]]};
function dayMsg(r){ var W=DAYMSG[r], Q=DAYMSG[r+'_q']; if(!W||!Q) return ''; var d=Math.floor((Date.now()+9*3600e3)/864e5), q=d%2===1, L=q?Q:W, h=(Math.floor(d/2)*7+(q?11:3))%L.length, m=L[h];
 return '<div class="daymsg"><span>'+(q?'오늘의 명언':'오늘의 한 마디')+'</span><p>'+(q?'“'+esc(m[0])+'”':esc(m[0]))+'</p>'+(q?'<em>— '+esc(m[1])+'</em>':'')+'</div>' }
function tilesFor(role){ var T0=tilesFor0(role); if(SHOW_SPECIAL&&specials().length&&role!=='teacher') T0=T0.concat([['special','방학 특강','지금 모집 중',I.star||I.cal]]); return T0 }
function tilesFor0(role){
 var T={
  parent:[['today','오늘 우리 아이','출결·다음 수업',I.home],['fb','수업 피드백','받은 수업 이야기',I.note],['talk','소통',tkDesc(),I.chat],['notice','공지','학원 소식',I.bell],['asg','과제','받은 학습지',I.book],
          ['req','보강·상담','결석·상담 신청',I.chat],['att','출결 기록','달력으로 한눈에',I.check],['time','시간표','수업 요일·예약',I.cal],['mine','내 정보','자녀 추가·로그아웃',I.me]],
  teacher:[['fb','수업 피드백','오늘 수업 보내기',I.send],['talk','소통',tkDesc(),I.chat],['asg','학습지 과제','보내기·제출 확인',I.book],['chk','출석체크','반별로 체크하기',I.check],['tboard','내 반 출결','반별 학생·최근 출결',I.users],['mk','보강','보강 시간·출석 체크',I.cal],['sreq','받은 상담','학부모가 보낸 신청',I.chat],['notice','공지','학원 소식',I.bell],['feed','알림 이력','알림 모아보기',I.list],['note','원장님께 전하기','수업·학생 이야기 보내기',I.send]],
  desk:[['chk','출석체크','반별·아이패드',I.check],['approve','가입 승인','학부모 가입 확인',I.check],['csheet','상담 시간표','학부모께 드릴 PDF',I.cal],['talk','소통',tkDesc(),I.chat],['feed','알림 이력','알림 모아보기',I.list],['sreq','상담·요청','앱 요청·홈페이지 상담',I.chat],['mk','보강','보강권·보강 달력',I.cal],['wait','대기 명단','반별 대기',I.note],
        ['board','반별 정원','마감·모집',I.users],['notice','공지','올리기·보기',I.send],['note','원장님께 전하기','수업·학생 이야기 보내기',I.send]],
  manager:[['chk','출석체크','반별·아이패드',I.check],['over','한눈에 현황','우리 지점',I.chart],['csheet','상담 시간표','학부모께 드릴 PDF',I.cal],['feed','알림 이력','알림 모아보기',I.list],['approve','가입 승인','학부모 가입 확인',I.check],['sreq','상담·요청','앱 요청·홈페이지 상담',I.chat],
           ['mk','보강','보강권·보강 달력',I.cal],['wait','대기 명단','반별 대기',I.note],['board','반별 정원','마감·모집',I.users],['notice','공지','올리기·보기',I.send],['note','원장님께 전하기','수업·학생 이야기 보내기',I.send]],
  admin:[['chk','출석체크','반별·아이패드',I.check],['approve','가입 승인','학부모·직원 확인',I.check],['csheet','상담 시간표','학부모께 드릴 PDF',I.cal],['talk','소통',tkDesc(),I.chat],['ops','운영 숫자','재원·위험·미납·빈자리',I.chart],['feed','알림 이력','알림 모아보기',I.list],['fbw','피드백 현황','이번 주 안 나간 반',I.check],['fb','수업 피드백','올리기·기록',I.send],['asg','학습지 과제','보내기·제출 확인',I.book],['over','한눈에 현황','지점별 비교',I.chart],['stat','숫자 기록','방문·가입·탈퇴',I.chart],['sreq','상담·요청','앱 요청·홈페이지 상담',I.chat],['note','강사 메시지','직원이 원장님께 보낸 글',I.chat],
         ['mk','보강','보강권·보강 달력',I.cal],['wait','대기 명단','반별 대기',I.note],
         ['me','반별·출석부','정원·자료 올리기',I.users],['notice','공지','올리기·보기',I.send],['set','직원·설정','초대·알림·테스터',I.gear]]
 };
 if(role==='parent'){ var acc=pAccess(); var pk=function(ks){ return T.parent.filter(function(t){return ks.indexOf(t[0])>=0}) }; if(acc==='paused') return pk(['notice','mine']); if(acc==='closed') return pk(['mine']) }
 return T[role]||[];
}
var LABEL={parent:'For Parents',teacher:'Teacher',desk:'Office',manager:'Branch',admin:'Director'};
var TITLE={chk:'출석체크',csheet:'상담 시간표',talk:'소통',ops:'운영 숫자',stu:'학생 정보',asg:'과제',special:'방학 특강',today:'오늘 우리 아이',notice:'공지',time:'시간표',req:'보강·상담',att:'출결 기록',mine:'내 정보',tboard:'내 반 출결',sreq:'상담·요청',
           approve:'가입 승인',board:'반별 정원',over:'한눈에 현황',me:'반별·출석부',set:'직원·설정',mk:'보강',wait:'대기 명단',stat:'숫자 기록',fb:'수업 피드백',fbw:'피드백 현황',feed:'알림 이력',note:'원장님께 전하기'};
function pAccess(){ var k=S.kids||[]; if(!k.length) return 'open'; if(k.some(function(x){return !x.access||x.access==='open'})) return 'open'; if(k.some(function(x){return x.access==='paused'})) return 'paused'; return 'closed' }

function badge(k){
 if(k==='note') return C.role==='admin'?(S.notes||[]).filter(function(n){return !n.read_at}).length:0;
 if(k==='notice') return (S.notices||[]).filter(function(n){return !n.read||(n.needs_ack&&!n.acked_at)}).length+evUnseen();
 if(k==='sreq') return (S.sreq||[]).filter(function(r){return r.status==='접수'}).length+(C.role==='teacher'?0:sum('consults'));
 if(k==='approve') return sum('pending');
 if(k==='fb'&&C.role==='parent') return fbUnseen();
 if(k==='asg') return asgUnseen();
 if((k==='fb'&&C.role==='teacher')||k==='fbw') return fbMissing().length;
 if(k==='req') return (S.mk||[]).reduce(function(a,c){ return a+(c.tickets||[]).filter(function(t){return t.state==='발급'&&(t.slots||[]).length}).length },0);
 if(k==='mk'&&S.mb){ var td=kst().day; return (S.mb.slots||[]).reduce(function(a,z){ return a+(S.mb.staff&&z.status==='대기'?1:0)+((z.day<=td&&(S.mb.staff||z.mine))?(z.bookings||[]).filter(function(b){return b.status==='신청'}).length:0) },0) }
 return 0;
}
function sum(f){ return (S.over||[]).filter(function(b){return S.branch==='all'||b.id===S.branch}).reduce(function(a,b){return a+(+b[f]||0)},0) }

/* ── 첫 화면 ── */
function home(){
 var p=C.p, r=C.role, h='';
 var name=esc(p.teacher_name||p.nickname||'');
 var hi={parent:'안녕하세요, 학부모님',teacher:(name?name+' 선생님, ':'')+'오늘도 수고 많으십니다',desk:'오늘도 수고 많으십니다',manager:'지점장님, 오늘 현황입니다',admin:'원장님, 오늘 현황입니다'}[r];
 var un=badge('notice');
 h+='<div class="row" style="align-items:flex-start"><div><p class="hello">'+LABEL[r]+'</p><div class="hello-b">'+hi+'</div></div>'+
    '<div style="display:flex;align-items:center;gap:8px">'+'<span class="bw"><a class="bell tel" href="tel:01032128123" aria-label="학원 대표번호로 전화 010-3212-8123">'+I.tel+'</a><small>학원 전화</small></span>'+(r==='parent'&&pAccess()==='closed'?'':'<span class="bw"><button class="bell" data-go="'+(r==='parent'?'notice':'feed')+'" aria-label="'+(r==='parent'?'공지 ':'알림 이력 ')+un+'건">'+I.bell+nb(un,true)+'</button><small>알림</small></span>')+'</div></div>';
 if(r==='parent'&&pAccess()==='open'||r==='teacher') h+=dayMsg(r);
 if(r==='admin'||r==='desk'||r==='manager') h+='<div style="margin-top:14px">'+stuSearch()+'</div>';
 h+='<div id="pushSlot"></div><div id="ckSlot"></div>'+(r==='parent'?(pAccess()!=='open'?accCard():parentHome()):r==='teacher'?'':summary());
 if(r==='parent'&&!C.pv&&pAccess()==='open'){ var pk=(S.kids||[]).filter(function(x){return x.access==='open'&&x.has_sphone!==true}); var done=false; try{ done=localStorage.getItem('js_sphone_ok')==='1' }catch(e){} if(pk.length&&!done) h=h.replace('<div id="ckSlot"></div>','<div id="ckSlot"></div><div class="card hl" id="spCard"><b style="font-size:16px">자녀 휴대폰 번호를 알려 주세요</b><p class="sub" style="margin:6px 0 10px">학원 공지, 담임 선생님 안내, 지각·결석 때 자녀에게 바로 연락하기 위해 필요합니다. 번호가 없으면 비워 두셔도 됩니다.</p><a class="btn" href="/member.html" style="display:block;text-align:center;padding:12px;border-radius:12px;background:#5F3D66;color:#fff;font-weight:700;text-decoration:none">번호 입력하러 가기</a><p class="sub" style="margin:8px 0 0;font-size:13px">들어간 뒤 「자녀 추가 · 정보 고치기」를 누르시면 됩니다.</p><button type="button" id="spOk" style="margin-top:10px;background:none;border:0;color:#8A8290;text-decoration:underline;font-size:13px;padding:6px 0">이미 알려 드렸어요 (이 카드 숨기기)</button></div>') }
 if(r==='teacher') h+=teacherHome();
 if(r==='admin'||r==='desk'||r==='manager') h+=staffHome(r);
 if(!(r==='parent'&&pAccess()==='open')&&r!=='teacher'&&r!=='admin'&&r!=='desk'&&r!=='manager') h+='<div class="tiles"'+(r==='teacher'&&!C.pv?' id="tTiles" hidden':'')+'>'+tilesFor(r).map(function(t,i){ return '<button class="tile t'+i+'" data-go="'+t[0]+'">'+nb(badge(t[0]))+'<div class="ti">'+t[3]+'</div><div><b>'+t[1]+'</b><span class="s">'+t[2]+'</span></div></button>' }).join('')+'</div>';
 if(r!=='parent') h+='<div style="margin-top:18px">'+C.L.installBox()+'</div>';
 if(!C.pv&&C.real==='admin') h+=pvCard();
 if(!C.pv&&C.real==='manager') h+=smpCard();
 h+=foot(r!=='parent');
 return h;
}

/* ── 학부모 첫 화면(2026-12-11 개편): 오늘 수업 → 새 소식 → 자주 쓰는 것 → 이번 주 ── */
function parentHome(){
 var kids=S.kids||[]; if(!kids.length) return '<div class="card hl"><p class="sub">우리 아이</p><h3 style="font-size:19px;margin:4px 0 0">수업 정보를 준비하고 있습니다</h3></div>';
 var k=kids[S.kid]||kids[0], st=kidState(k), h=chips();
 var cl=(k.classes&&k.classes[0])?cname(k.classes[0].name):'';
 h+='<div class="phero" data-go="today" role="button" tabindex="0"><small>'+esc(k.name)+(k.grade?' · '+esc(k.grade):'')+(cl?' · '+esc(cl):'')+'</small><h3>'+st.head+'</h3>'+(st.sub?'<p>'+st.sub+'</p>':'')+
   (k.linked&&k.access==='open'?'<span class="ppill" data-go="req">결석·지각 알리기 ›</span>':'')+'</div>';
 var news=[['fb','수업 피드백','새 이야기',badge('fb')],['asg','과제','새 학습지',badge('asg')]].filter(function(x){return x[3]>0});
 var rows=news.map(function(x){ return '<button type="button" data-go="'+x[0]+'"><i class="pdot"></i><b>'+x[1]+'</b><span>'+x[2]+' '+x[3]+'건</span><em>›</em></button>' });
 var nn=badge('notice'), ln=(S.notices||[])[0];
 rows.push('<button type="button" data-go="notice">'+(nn>0?'<i class="pdot"></i>':'<i class="pdot off"></i>')+'<b>공지'+nw()+'</b><span>'+(nn>0?'새 글 '+nn+'건':(ln?esc(String(ln.title).slice(0,16)):'학원 소식'))+'</span><em>›</em></button>');
 if(S.jr===undefined){ S.jr=null; try{ fetch('/data/journal.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(L){ S.jr=(L&&L[0])||false; if(!S.tab) render() }).catch(function(){ S.jr=false }) }catch(e){ S.jr=false } }
 if(S.jr){ var seen=''; try{ seen=localStorage.getItem('js_jr_seen')||'' }catch(e){} var isNew=String(S.jr.date)>seen;
  rows.push('<a href="/journal.html#'+esc(S.jr.id)+'" onclick="try{localStorage.setItem(\'js_jr_seen\',\''+esc(S.jr.date)+'\')}catch(e){}">'+(isNew?'<i class="pdot"></i>':'<i class="pdot off"></i>')+'<b>솔로몬 저널</b><span>'+(isNew?'새 글 · ':'')+esc(String(S.jr.title).slice(0,14))+'…</span><em>›</em></a>') }
 h+='<div class="psec">자주 쓰는 것</div><div class="pq n5">'+[['talk','소통',I.chat],['asg','과제',I.book],['time','시간표',I.cal],['req','보강·상담',I.send],['att','출결 기록',I.check]].map(function(x,i){ return '<button type="button" class="q'+i+'" data-go="'+x[0]+'"><i>'+x[2]+'</i>'+x[1]+'</button>' }).join('')+'</div>';
 h+='<div class="psec">새로 온 소식<small>눌러서 바로 보기</small></div><div class="pnews">'+rows.join('')+'</div>';
 // 이번 주(월~토) 출결
 var t=kst(), w=wd(t.day), mon=addDays(t.day,w===0?-6:1-w), at={}; (k.attendance||[]).forEach(function(a){ at[a.day]=a.status });
 var sch={}; (k.classes||[]).forEach(function(c){ if(c.weekday!=null) sch[c.weekday]=1 });
 h+='<div class="psec">이번 주</div><div class="pweek">';
 for(var i=0;i<6;i++){ var d=addDays(mon,i), dw=wd(d), ss=at[d], cls=ss?'s-'+stCls(ss):(sch[dw]?'sch':'');
  h+='<div><span>'+DAYS[dw]+'</span><em class="'+cls+(d===t.day?' today':'')+'">'+(+d.slice(8))+'</em></div>' }
 h+='</div>'; if(C.alt) h+='<button type="button" class="palt" data-alt="back" style="margin-top:18px"><b>지점장 화면으로 돌아가기</b><span>›</span></button>'; return h;
}
function parentTabs(){
 var T;
 if(C.role==='teacher') T=[['home','홈',I.home,!S.tab],['fb','피드백',I.note,S.tab==='fb'],['talk','소통',I.chat,S.tab==='talk'],['notice','공지',I.bell,S.tab==='notice']];
 else if(C.role==='parent') T=[['home','홈',I.home,!S.tab],['fb','피드백',I.note,S.tab==='fb'],['notice','공지',I.bell,S.tab==='notice'],['mine','내 정보',I.me,S.tab==='mine']];
 else { var nm={talk:'소통',approve:'가입 승인',set:'설정',notice:'공지'}, ti={talk:I.chat,approve:I.check,set:I.gear,notice:I.bell}; T=[['home','홈',I.home,!S.tab]].concat(staffTabKeys(C.role).map(function(k){ return [k,nm[k],ti[k],S.tab===k] })) }
 return '<nav class="ptab" aria-label="주 메뉴">'+T.map(function(x){ var n=(x[0]==='notice'||x[0]==='approve'||(x[0]==='fb'&&C.role==='parent'))?badge(x[0]):0; return '<button type="button" data-go="'+x[0]+'" class="'+(x[3]?'on':'')+'"><i>'+x[2]+(n>0&&x[0]!=='notice'?'<u></u>':'')+'</i>'+x[1]+(x[0]==='notice'?nw():'')+'</button>' }).join('')+'</nav>';
}

/* ── 강사 첫 화면(2026-12-11 개편): 급한 일 → 오늘 수업 → 처리할 것 → 자주 쓰는 것 ── */
function teacherHome(){
 var R=(S.fbw&&S.fbw.rows)||[], td=kst().day, miss=fbMissing();
 var today=R.filter(function(x){return x.day===td&&x.state!=='휴강'}).sort(function(a,b){return String(a.starts)<String(b.starts)?-1:1});
 var hero, sub, btn='<span class="ppill" data-go="fb">수업 피드백 보내기 ›</span>';
 if(miss.length){ hero='피드백이 안 나간 수업이 '+miss.length+'개 있습니다'; sub='수업이 끝나면 바로 보내 두면 가장 편합니다' }
 else if(today.length){ var nx=today.filter(function(x){return x.state==='예정'})[0]; hero=nx?'다음 수업은 '+hm12(nx.starts)+' '+esc(cname(nx['class']))+'입니다':'오늘 수업 피드백이 모두 나갔습니다'; sub=nx?'':'수고 많으셨습니다'; btn=nx?'':'' }
 else { hero='오늘은 수업이 없습니다'; sub='소통과 학습지 과제를 확인해 보세요'; btn='' }
 var h='<div class="phero" data-go="fb" role="button" tabindex="0"><small>오늘 내 수업 · '+today.length+'개</small><h3>'+hero+'</h3>'+(sub?'<p>'+sub+'</p>':'')+btn+'</div>';
 h+='<div class="psec">오늘 수업<small>'+(today.length?'눌러서 출석체크':'')+'</small></div>';
 h+=today.length?'<div class="pcls">'+today.map(function(x){ var st=x.state==='완료'?'<span class="pst o">피드백 완료</span>':x.state==='안 나감'?'<span class="pst w">피드백 전</span>':'<span class="pst">수업 전</span>'; return '<button type="button" data-ckc="'+esc(x.class_id||'')+'"><time>'+hm12(x.starts)+'</time><b>'+esc(cname(x['class']))+'<small>학생 '+(x.n||0)+'명</small></b>'+st+'</button>' }).join('')+'</div>'
  :'<div class="pnews"><div class="pnone">오늘 수업이 없습니다</div></div>';
 h+='<button type="button" class="ckmore" data-go="chk">다른 반·지난 날짜 출석체크 ›</button>';
 var todo=[['sreq','받은 상담','새 신청',badge('sreq')],['mk','보강','처리할 것',badge('mk')]].filter(function(x){return x[3]>0});
 if(todo.length) h+='<div class="psec">처리할 것</div><div class="pnews">'+todo.map(function(x){ return '<button type="button" data-go="'+x[0]+'"><i class="pdot"></i><b>'+x[1]+'</b><span>'+x[2]+' '+x[3]+'건</span><em>›</em></button>' }).join('')+'</div>';
 h+='<div class="psec">자주 쓰는 것</div><div class="pq">'+[['talk','소통',I.chat],['asg','학습지 과제',I.book],['tboard','내 반 출결',I.users],['mk','보강',I.cal],['sreq','받은 상담',I.note],['note','원장님께 전하기',I.send]].map(function(x,i){ return '<button type="button" class="q'+i+'" data-go="'+x[0]+'"><i>'+x[2]+'</i>'+x[1]+'</button>' }).join('')+'</div>';
 return '<div id="tTiles"'+(!C.pv?' hidden':'')+'>'+h+'</div>';
}

/* ── 원장·데스크·지점장 첫 화면(2026-12-11 개편): 자주 쓰는 것 6칸 + 더 보기 ── */
var STAFF_Q={admin:['talk','ops','me','mk','wait','notice'],desk:['talk','approve','sreq','mk','board','notice'],manager:['talk','over','sreq','mk','board','notice']};
function staffTabKeys(r){ return r==='admin'?['talk','approve','set']:['talk','approve','notice'] }
function staffHome(r){
 var T=tilesFor(r), by={}; T.forEach(function(t){ by[t[0]]=t });
 var Q=STAFF_Q[r].filter(function(k){return by[k]}), skip=Q.concat(staffTabKeys(r));
 var ic={talk:I.chat,ops:I.chart,me:I.users,mk:I.cal,wait:I.note,notice:I.bell,approve:I.check,sreq:I.note,board:I.users,over:I.chart};
 var h='<div class="psec">자주 쓰는 것</div><div class="pq">'+Q.map(function(k,i){ var t=by[k]; return '<button type="button" class="q'+i+'" data-go="'+k+'"><i>'+(ic[k]||t[3])+'</i>'+esc(t[1])+(k==='notice'?nw():badge(k)>0?'<u class="qd"></u>':'')+'</button>' }).join('')+'</div>';
 if(r==='manager'&&!C.pv) h='<button type="button" class="palt" data-alt="parent"><b>학부모 화면 보기</b><span>내 자녀 출결·피드백을 학부모 화면으로 봅니다 ›</span></button>'+h;
 var more=T.filter(function(t){return skip.indexOf(t[0])<0});
 if(more.length) h+='<div class="psec">더 보기</div><div class="pnews">'+more.map(function(t){ return '<button type="button" data-go="'+t[0]+'">'+(badge(t[0])>0?'<i class="pdot"></i>':'<i class="pdot off"></i>')+'<b>'+esc(t[1])+'</b><span>'+esc(t[2])+'</span><em>›</em></button>' }).join('')+'</div>';
 return h;
}
function accCard(){
 if(pAccess()==='closed') return '<div class="card hl"><p class="sub">학부모 화면</p><h3 style="font-size:19px;margin:6px 0 4px">퇴원 처리되어 화면을 닫았습니다</h3><p class="sub">다시 등록하시면 이 화면이 바로 다시 열립니다.<br>문의 학원 대표번호 <a class="link" href="tel:01032128123">010-3212-8123</a></p></div>';
 return '<div class="card hl"><p class="sub">학부모 화면</p><h3 style="font-size:19px;margin:6px 0 4px">휴원 중입니다</h3><p class="sub">휴원 중에는 학원 공지만 볼 수 있습니다. 복귀하시면 출결·보강 화면이 다시 열립니다.<br>문의 학원 대표번호 <a class="link" href="tel:01032128123">010-3212-8123</a></p></div>';
}
function foot(withOut){
 return '<div class="foot">주니어솔로몬®(상표등록 제40-1582862호)<br>중부교육지원청 제3336호 · 서울 용산구 이촌로 200, LG프라자 4층'+
  (withOut?'<br><button type="button" id="logout">로그아웃</button>'+(C.role!=='admin'?'<button type="button" id="delacct">회원 탈퇴</button>':''):'')+'</div>';
}
function summary(){
 var r=C.role;
 if(r==='parent'){
  var kids=S.kids||[]; if(!kids.length) return '<div class="card hl"><p class="sub">우리 아이</p><h3 style="font-size:19px;margin:4px 0 0">수업 정보를 준비하고 있습니다</h3></div>';
  var k=kids[S.kid]||kids[0], st=kidState(k);
  return chips()+'<button class="card hl" data-go="today" style="display:block;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer"><p class="sub">'+esc(k.name)+(k.grade?' · '+esc(k.grade):'')+(k.classes&&k.classes[0]?' · '+esc(cname(k.classes[0].name)):'')+'</p>'+
   '<h3 style="font-size:20px;margin:4px 0 2px">'+st.head+'</h3>'+(st.sub?'<p class="sub">'+st.sub+'</p>':'')+'</button>';
 }
 if(r==='teacher'){
  var w=(S.sreq||[]).filter(function(x){return x.status==='접수'}).length;
  return '<div class="card hl"><p class="sub">받은 상담 신청</p><h3 style="font-size:20px;margin:4px 0 0">'+(w?'새 신청 '+w+'건':'새 신청이 없습니다')+'</h3></div>';
 }
 // 원장·지점장·관리자
 var br=S.over||[], h='';
 if(r==='desk') return deskToday();
 if(r==='admin'&&br.length>1) h+='<div class="seg">'+['all'].concat(br.map(function(b){return b.id})).map(function(id){ var b=br.filter(function(x){return x.id===id})[0]; return '<button class="sm'+(S.branch===id?' on':'')+'" data-br="'+esc(id)+'">'+(id==='all'?'전체 지점':esc(b.name))+'</button>' }).join('')+'</div>';
 var stu=sum('students'), att=attRate(), pend=sum('pending'), open=(S.sreq||[]).filter(function(x){return x.status==='접수'}).length+sum('consults');
 if(r!=='desk'){
  var goal=S.branch==='all'?br.reduce(function(a,b){return a+(GOAL[b.id]||0)},0):(GOAL[S.branch]||0);
  var EB=((r==='admin'||r==='manager')&&S.eb&&S.eb.groups)?S.eb:null;
  if(EB&&goal){ var nonreg=EB.all-EB.regular-EB.none.length;
   var SH=!!S.ebAll, big=function(v){ return SH?v:'•••' };
   h+='<div class="card hl"><p class="sub">정규 재원생 · 2027년 10월 목표 대비</p>'+
     '<div class="row" style="margin-top:4px"><b class="big" style="font-size:30px">'+big(EB.regular)+'명</b><span class="sub">목표 '+(SH?goal:'•••')+'명</span></div>'+(SH?'<div class="bar"><i style="width:'+Math.min(100,Math.round(EB.regular/goal*100))+'%"></i></div>':'')+
     (SH?'<div style="margin-top:12px;border-top:1px solid var(--line);padding-top:8px">'+[['정규 재원',EB.regular+'명',1],['특강·리딩오션·PL',nonreg+'명'],['반 배정 없음',EB.none.length+'명'],['메이크에듀 재원 전체',EB.all+'명',1]].map(function(x){ return '<div class="row" style="padding:5px 0;font-size:16px'+(x[2]?';font-weight:700':'')+'"><span>'+x[0]+'</span><span>'+x[1]+'</span></div>' }).join('')+'</div>':'')+
     '<div class="acts2" style="display:flex;gap:8px;margin-top:12px">'+(r==='admin'?'<button type="button" class="sm" data-go="ops" style="flex:1">반별 명단 보기 ›</button>':'')+'<button type="button" class="sm" data-eball="1" style="flex:1">'+(SH?'숫자 가리기':'숫자 보기')+'</button></div></div>'; }
  else h+='<div class="card hl"><p class="sub">재원생'+(S.branch==='all'?(br.length>1?' · 전체 '+br.length+'개 지점':''):' · '+esc((br.filter(function(b){return b.id===S.branch})[0]||{}).name))+(goal?' · 2027년 10월 목표 대비':'')+'</p>'+
     '<div class="row" style="margin-top:4px"><b class="big" style="font-size:30px">'+(MHID()?'•••':stu)+'명</b>'+(goal?'<span class="sub">목표 '+(MHID()?'•••':goal)+'명</span>':'')+'</div>'+(goal&&!MHID()?'<div class="bar"><i style="width:'+Math.min(100,Math.round(stu/goal*100))+'%"></i></div>':'')+
     (r==='manager'?'<div class="acts2" style="margin-top:12px"><button type="button" class="sm" data-eball="1" style="width:100%">'+(S.ebAll?'숫자 가리기':'숫자 보기')+'</button></div>':'')+'</div>';
 }
 if(r==='admin'||r==='manager') return h+deskToday();
 h+='<div class="grid2 '+(r==='desk'?'k3':'k4')+'">'+
   (r==='desk'?'<button class="kpi" data-hk="att"><b>'+(att==null?'—':att+'%')+(att==null?'':S.hk==='att'?' ▴':' ▾')+'</b><span>이번 주 출석률</span></button>':'<button class="kpi" data-go="over"><b>'+(att==null?'—':att+'%')+'</b><span>이번 주 출석률</span></button>')+
   '<button class="kpi" data-go="approve"><b>'+pend+'건</b><span>가입 승인 대기</span></button>'+
   (r==='desk'?'<button class="kpi" data-hk="req"><b>'+open+'건'+(open?S.hk==='req'?' ▴':' ▾':'')+'</b><span>처리 전 상담·요청</span></button>':'<button class="kpi" data-go="sreq"><b>'+open+'건</b><span>처리 전 상담·요청</span></button>')+
   (r!=='desk'?'<button class="kpi" data-go="over"><b>'+(MHID()?'•••':sum('paused'))+'명</b><span>휴원</span></button>':'')+'</div>';
 return h;
}
function MHID(){ return C.role==='manager'&&!S.ebAll }
function deskToday(){
 var d=S.dt, n=function(v){ return (v||0).toLocaleString('ko-KR') }, K=S.hk;
 var row='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 0;border-top:1px solid var(--line);font-size:16px;width:100%;box-sizing:border-box';
 var ap=(S.sreq||[]).filter(function(x){return x.status==='접수'}), cn=sum('consults'), pend=sum('pending');
 var ab=d&&d.absent||[], up=d&&d.unpaid||[], nreq=ap.length+cn, nc=d&&d.nocheck||[], mis=d&&d.mismatch||[];
 function line(key,label,cnt,go){ var z=!cnt; if(z) return ''; return '<button type="button" '+(go?'data-go="'+go+'"':'data-hk="'+key+'"')+' style="all:unset;cursor:pointer;'+row+(z?';opacity:.45':'')+'"><span>'+label+'</span><b style="font-family:\'Noto Serif KR\',serif;font-size:22px;color:#5F3D66">'+cnt+(cnt?(K===key?' ▴':' ›'):'')+'</b></button>' }
 function who(x,sub){ var ph=String(x.phone||'').replace(/[^0-9]/g,''); return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--line)"><span style="font-size:15px"><b>'+esc(x.name||x.child)+'</b>'+(x.grade?' <span class="sub">'+esc(x.grade)+'</span>':'')+'<br><span class="sub">'+sub+'</span></span>'+(ph?'<a class="sm on" href="tel:'+ph+'" style="white-space:nowrap">전화</a>':'<span class="sub">번호 없음</span>')+'</div>' }
 var pn='';
 if(K==='abs') pn=ab.map(function(x){ return who(x,esc(x.class||'')+(x.starts?' · '+esc(String(x.starts).slice(0,5)):'')) }).join('');
 if(K==='req') pn=ap.map(function(x){ return who({name:x.kind+' · '+x.child,grade:x.grade,phone:x.phone},esc(x.parent||'학부모')+(x.phone?' · '+phone(x.phone):'')+' · '+ago(x.created_at)) }).join('')+(cn?'<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--line)"><span class="sub">홈페이지 상담·대기 '+cn+'건</span><button type="button" class="sm" data-go="sreq">열기 ›</button></div>':'')+(!ap.length&&!cn?'<p class="sub" style="margin:8px 0">없습니다.</p>':'');
 if(K==='unp'){ var ld=String(d&&d.loaded||'').slice(0,10), td=String(d&&d.today||'').slice(0,10), st=null; if(ld&&td) st=Math.round((Date.UTC(+td.slice(0,4),+td.slice(5,7)-1,+td.slice(8,10))-Date.UTC(+ld.slice(0,4),+ld.slice(5,7)-1,+ld.slice(8,10)))/86400000);
  pn=up.map(function(x){ return who(x,esc(x.months||'')+' · <b style="color:#b3261e">'+n(x.total)+'원</b>'+(x.status&&x.status!=='재원'?' · '+esc(x.status):'')) }).join('')+'<p class="sub" style="margin:8px 0 2px'+(st!=null&&st>=3?';color:#8E1F1F;font-weight:700':'')+'">자료 기준일 '+esc(ld.slice(5).replace('-','/'))+(st!=null?' · '+st+'일 전':'')+(st!=null&&st>=3?' · 최신이 아닐 수 있습니다':'')+'</p>' }
 if(K==='noc') pn=nc.map(function(x){ return who(x,esc(x.class||'')+(x.starts?' · '+esc(String(x.starts).slice(0,5)):'')+' · 등원 기록 없음') }).join('')+'<p class="sub" style="margin:8px 0 2px">결석이면 담임 선생님께 보강 여부를 확인해 주세요. 등원했는데 여기 있으면 메이크에듀 출석 체크가 빠진 것입니다.</p>';
 if(K==='mis'){ var gk={}; mis.forEach(function(x){ (gk[x.kind]=gk[x.kind]||[]).push(x) });
  pn=Object.keys(gk).map(function(k){ return '<div style="padding:10px 0;border-top:1px solid var(--line)"><b style="font-size:15px">'+esc(k)+' '+gk[k].length+'</b><br><span class="sub">'+gk[k].map(function(x){ return esc(x.name)+(x.grade?' '+esc(x.grade):'') }).join(', ')+'</span></div>' }).join('')+'<p class="sub" style="margin:8px 0 2px">메이크에듀에서 고치면 다음 정각 반영 때 목록에서 사라집니다. 퇴원 처리·수납 금액 변경은 원장님 확인 뒤 고칩니다.</p>' }
 var sy=d&&d.sync||{}, syLine='';
 if(d&&!d.err&&sy.ok_at){ var okd=new Date(sy.ok_at), hrs=(Date.now()-okd.getTime())/36e5, kh=+new Date(Date.now()+9*36e5).toISOString().slice(11,13);
  var late=(kh>=8&&kh<22&&hrs>2)||sy.last_ok===false, hm=new Date(okd.getTime()+9*36e5).toISOString().slice(11,16), ldp=String(d.loaded||'').slice(5,10).replace('-','/');
  syLine='<p class="sub" style="margin:2px 0 6px;font-size:13px'+(late?';color:#8E1F1F;font-weight:700':'')+'">메이크에듀 반영 '+(hrs>=24?esc(String(sy.ok_at).slice(5,10).replace('-','/'))+' ':'')+hm+(late?' · 반영이 늦어지고 있습니다':'')+(ldp?' · 수납 자료 '+esc(ldp):'')+'</p>' }
 var tot=up.reduce(function(a,x){return a+(x.total||0)},0);
 return '<div class="card" style="padding:6px 18px 10px"><h3 style="margin:12px 0 2px">오늘 처리할 것</h3>'+syLine+
  (!d?'<p class="sub" style="margin:10px 0">불러오는 중…</p>':d.err?'<p class="sub" style="margin:10px 0">결석·미납을 불러오지 못했습니다. 아래로 당겨 새로고침해 주세요.</p>':'')+
  line('abs','오늘 결석',ab.length)+(K==='abs'?pn:'')+
  line('noc','등원 기록 없음 <span class="sub" style="font-size:13px">결석 후보</span>',nc.length)+(K==='noc'?pn:'')+
  line('req','상담·요청',nreq)+(K==='req'?pn:'')+
  (C.role==='admin'?line('fbw','피드백이 안 나간 수업',fbMissing().length,fbMissing().length?'fbw':''):'')+
  line('apv','가입 승인',pend,pend?'approve':'')+
  line('unp','미납 '+(up.length?'<span class="sub" style="font-size:13px">'+n(tot)+'원</span>':''),up.length)+(K==='unp'?pn:'')+
  line('mis','메이크에듀 대조 <span class="sub" style="font-size:13px">어긋난 것</span>',mis.length)+(K==='mis'?pn:'')+
  (d&&!d.err&&!(ab.length||nc.length||mis.length||nreq||pend||up.length||(C.role==='admin'&&fbMissing().length))?'<p class="sub" style="margin:12px 0 6px;font-size:16px">✓ 오늘 처리할 것이 없습니다</p>':'')+'</div>' }
function attRate(){ var p=0,t=0; (S.over||[]).forEach(function(b){ if(S.branch!=='all'&&b.id!==S.branch) return; p+=(b.att_week&&b.att_week.present)||0; t+=(b.att_week&&b.att_week.total)||0 }); return t?Math.round(p/t*100):null }
function chips(){ var k=S.kids||[]; if(k.length<2) return ''; return '<div class="seg">'+k.map(function(x,i){return '<button class="sm'+(i===S.kid?' on':'')+'" data-kid="'+i+'">'+esc(x.name)+'</button>'}).join('')+'</div>' }

/* 아이의 오늘 상태 / 다음 수업 */
function nextClass(k){
 var cl=(k.classes||[]).filter(function(c){return c.weekday!=null}); if(!cl.length) return null;
 var t=kst();
 for(var i=0;i<8;i++){ var d=addDays(t.day,i), w=wd(d);
  var c=cl.filter(function(x){return x.weekday===w&&(i>0||x.starts>=t.hm)}).sort(function(a,b){return a.starts<b.starts?-1:1})[0];
  if(c) return {day:d,c:c,today:i===0} }
 return null;
}
function kidState(k){
 if(!k.linked) return {head:'원생 명부와 연결을 기다리고 있습니다',sub:'연결되면 출결과 수업이 여기에 나옵니다.'};
 if(k.access==='closed') return {head:'퇴원 처리된 원생입니다',sub:''};
 if(k.access==='paused') return {head:'휴원 중입니다',sub:'복귀하시면 출결·수업이 다시 보입니다.'};
 if(k.status&&k.status!=='재원') return {head:esc(k.status)+' 중입니다',sub:''};
 var t=kst(), todayAtt=(k.attendance||[]).filter(function(a){return a.day===t.day})[0];
 var n=nextClass(k);
 if(todayAtt) return {head:'오늘 수업 '+esc(todayAtt.status)+(todayAtt.status==='출석'?' ✓':''),sub:n&&!n.today?'다음 수업 · '+md(n.day)+'('+DAYS[wd(n.day)]+') '+hm12(n.c.starts):''};
 if(n&&n.today) return {head:'오늘 '+hm12(n.c.starts)+' 수업이 있습니다',sub:esc(cname(n.c.name))+(who(n.c)?' · '+esc(who(n.c)):'')};
 if(n) return {head:'다음 수업 · '+md(n.day)+'('+DAYS[wd(n.day)]+') '+hm12(n.c.starts),sub:esc(cname(n.c.name))+(who(n.c)?' · '+esc(who(n.c)):'')};
 return {head:'배정된 반을 준비하고 있습니다',sub:''};
}

/* ── 학부모 화면 ── */
function vToday(){
 var kids=S.kids||[]; if(!kids.length) return '<h2>오늘 우리 아이</h2><div class="card"><p class="sub">원장님 확인 뒤 자녀 정보가 열립니다.</p></div>';
 var k=kids[S.kid]||kids[0], st=kidState(k), h='<h2>오늘 우리 아이</h2>'+chips();
 h+='<div class="card hl"><p class="sub">'+esc(k.name)+(k.grade?' · '+esc(k.grade):'')+(k.school?' · '+esc(k.school):'')+(k.solomon_no?' · 원생번호 '+esc(k.solomon_no):'')+'</p><h3 style="font-size:19px;margin:6px 0 2px">'+st.head+'</h3>'+(st.sub?'<p class="sub">'+st.sub+'</p>':'')+'</div>';
 if(k.linked){
  var mon=kst().day.slice(0,7), a=(k.attendance||[]).filter(function(x){return x.day.slice(0,7)===mon});
  var c=function(s){return a.filter(function(x){return x.status===s}).length};
  h+='<button class="card" data-go="att" style="display:block;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer"><div class="row"><h3 style="margin:0">이번 달 출결</h3><span class="sub">달력 보기 ›</span></div>'+
     '<div class="row" style="margin-top:10px;justify-content:flex-start;gap:8px;flex-wrap:wrap">'+(a.length?'<span class="tag ok">출석 '+c('출석')+'</span>'+(c('지각')?'<span class="tag y">지각 '+c('지각')+'</span>':'')+(c('결석')?'<span class="tag warn">결석 '+c('결석')+'</span>':'')+(a.length-c('출석')-c('지각')-c('결석')?'<span class="tag g">기타 '+(a.length-c('출석')-c('지각')-c('결석'))+'</span>':''):'<span class="sub">이번 달 기록이 아직 없습니다.</span>')+'</div></button>';
  h+='<div class="card"><h3>수업</h3><div class="list">'+((k.classes||[]).map(function(x){return '<div><span>'+esc(cname(x.name))+'<br><span class="sub">'+esc(who(x))+'</span></span><span class="sub">'+esc(when(x)||'시간 확인 중')+'</span></div>'}).join('')||'<div><span class="sub">배정된 반을 준비하고 있습니다.</span></div>')+'</div></div>';
 }
 var latest=(S.notices||[])[0];
 if(latest) h+='<button class="card" data-go="notice" style="display:block;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer"><div class="row"><h3 style="margin:0">최근 공지</h3><span class="sub">전체 ›</span></div><p style="margin-top:8px">'+(latest.read?'':'<span class="ndot"></span>')+esc(latest.title)+'</p></button>';
 return h;
}
function vTime(){
 var kids=S.kids||[], h='<h2>시간표</h2>'+chips(), k=kids[S.kid]||kids[0];
 if(k&&k.linked){
  var cl=(k.classes||[]).slice().sort(function(a,b){return (a.weekday==null?9:a.weekday)-(b.weekday==null?9:b.weekday)||(a.starts<b.starts?-1:1)});
  h+='<div class="card"><h3>'+esc(k.name)+' · 하브루타 정규 수업</h3><div class="list">'+(cl.map(function(x){return '<div><span><b style="font-weight:600">'+esc(x.weekday==null?'요일 확인 중':DAYS[x.weekday]+'요일')+'</b> '+esc(hm12(x.starts))+'<br><span class="sub">'+esc(cname(x.name))+(who(x)?' · '+esc(who(x)):'')+'</span></span></div>'}).join('')||'<div><span class="sub">배정된 반을 준비하고 있습니다.</span></div>')+'</div></div>';
  var t=kst(), up=[]; for(var i=0;i<14&&up.length<4;i++){ var d=addDays(t.day,i); cl.forEach(function(x){ if(x.weekday===wd(d)&&(i>0||x.starts>=t.hm)) up.push({d:d,x:x}) }) }
  if(up.length) h+='<div class="card"><h3>다가오는 수업</h3><div class="list">'+up.slice(0,4).map(function(u){return '<div><span>'+md(u.d)+'('+DAYS[wd(u.d)]+') '+hm12(u.x.starts)+'<br><span class="sub">'+esc(cname(u.x.name))+'</span></span></div>'}).join('')+'</div></div>';
 }
 h+='<div class="card"><h3>문해력 집중 독서 · 자기주도 학습</h3><p class="sub" style="margin-bottom:12px">정규반 수강생은 월 교습비에 포함되며, 네이버 예약으로 시간을 정합니다.</p><a class="btn ghost" href="'+NAVER+'" target="_blank" rel="noopener">네이버 예약 열기</a></div>';
 return h+tip('공휴일은 휴강하고, 대체공휴일에는 수업합니다. 학원 휴무일은 공지로 알려 드립니다.');
}
function vAtt(){
 var kids=S.kids||[], k=kids[S.kid]||kids[0], h='<h2>출결 기록</h2>'+chips();
 if(!k||!k.linked) return h+'<div class="card"><p class="sub">원생 명부와 연결되면 출결이 나옵니다.</p></div>';
 var t=kst(), mon=S.mon||t.day.slice(0,7), A={}; (k.attendance||[]).forEach(function(a){ if(!A[a.day]) A[a.day]=a.status });
 var y=+mon.slice(0,4), m=+mon.slice(5,7), first=mon+'-01', days=new Date(Date.UTC(y,m,0)).getUTCDate(), lead=wd(first);
 var wds=(k.classes||[]).map(function(c){return c.weekday}).filter(function(x){return x!=null});
 var minMon=addDays(t.day,-118).slice(0,7), MK={}, mkl=[];
 (S.mk||[]).filter(function(c){return c.child_id===k.id}).forEach(function(c){ (c.tickets||[]).forEach(function(x){ if(x.booking&&x.booking.status!=='취소'){ MK[x.booking.day]=x.booking.status; mkl.push(x) } }) });
 var list=Object.keys(A).filter(function(d){return d.slice(0,7)===mon}).sort().reverse();
 var cnt=function(s){return list.filter(function(d){return A[d]===s}).length};
 h+='<div class="card hl"><p class="sub">'+esc(k.name)+' · '+y+'년 '+m+'월</p><div class="row" style="margin-top:4px"><b class="big" style="font-size:26px">'+(cnt('출석')+cnt('지각'))+'/'+list.length+'회 출석</b><span class="sub">지각 포함</span></div></div>';
 h+='<div class="card"><div class="row"><button class="sm" data-mon="'+addDays(first,-1).slice(0,7)+'"'+(mon<=minMon?' disabled':'')+'>‹ 이전 달</button><b style="font-family:\'Noto Serif KR\',serif">'+m+'월</b><button class="sm" data-mon="'+addDays(first,days).slice(0,7)+'"'+(mon>=t.day.slice(0,7)?' disabled':'')+'>다음 달 ›</button></div>';
 h+='<div class="cal">'+'일월화수목금토'.split('').map(function(d){return '<div class="h">'+d+'</div>'}).join('');
 for(var i=0;i<lead;i++) h+='<div class="d x">.</div>';
 for(var d=1;d<=days;d++){ var ds=mon+'-'+(d<10?'0':'')+d, s=A[ds], cls='d';
  if(s) cls+=' s-'+stCls(s); else if(MK[ds]) cls+=' s-mk'; else if(wds.indexOf(wd(ds))>=0&&ds>=t.day) cls+=' sch';
  if(ds===t.day) cls+=' today';
  h+='<div class="'+cls+'" title="'+esc(s||'')+'">'+d+(s?'<i></i>':'')+'</div>' }
 h+='</div><div class="legend"><span><i style="background:#3E8A62"></i>출석</span><span><i style="background:#C9A227"></i>지각</span><span><i style="background:#B9573A"></i>결석</span><span><i style="background:#9C94A0"></i>기타</span><span><i style="background:#8A5A97"></i>보강</span><span><i style="background:#fff;outline:1px dashed #CDBBD6"></i>수업 예정</span></div></div>';
 if(mkl.length) h+='<div class="card"><h3>보강</h3><div class="list">'+mkl.map(function(x){return '<div><span>'+md(x.booking.day)+'('+DAYS[wd(x.booking.day)]+') 보강<br><span class="sub">'+md(x.absent_day)+' 결석분 · '+esc(x.reason)+'</span></span><span class="tag '+(x.booking.status==='출석'?'ok':x.booking.status==='결석'?'warn':'')+'">'+(x.booking.status==='신청'?'예정':esc(x.booking.status))+'</span></div>'}).join('')+'</div></div>';
 if(list.length) h+='<div class="card"><div class="list">'+list.map(function(d){return '<div><span>'+md(d)+'('+DAYS[wd(d)]+')</span>'+stTag(A[d])+'</div>'}).join('')+'</div></div>';
 return h+tip('출결은 학원 출결 기록(메이크에듀)과 같습니다. 기록이 다르면 보강·상담에서 알려 주세요.');
}
function vReq(){
 var kids=(S.kids||[]), h='<h2>보강·상담</h2>';
 h+='<div class="card"><h3>보강 원칙 (학원 규약)</h3><div class="list">'+
   '<div><span>병결·학교 행사로 결석하면 담임 선생님과 상의해 보강할 수 있습니다.</span></div>'+
   '<div><span>여행·가족 행사 등 개인 사정 결석은 보강하지 않습니다.</span></div>'+
   '<div><span>보강은 그 달 안에 합니다. 월 중순이 지나 결석해 그 달 보강이 어려우면 다음 달까지 합니다.</span></div>'+
   '<div><span>법정 공휴일·학원 지정 휴무일은 보강하지 않습니다.</span></div>'+
   '<div><span>결석은 수업 시작 전에 알려 주세요.</span></div></div></div>';
 if(!kids.length) return h+'<div class="card"><p class="sub">원장님 확인 뒤 신청할 수 있습니다.</p></div>';
 h=h.replace('<h2>보강·상담</h2>','<h2>보강·상담</h2>'+mkParent());
 var k=S.rkind||'결석 알림';
 h+='<div class="card"><h3>보내기</h3><form id="fReq">'+
   (kids.length>1?'<label class="l">자녀</label><select name="child">'+kids.map(function(x,i){return '<option value="'+esc(x.id)+'"'+(i===S.kid?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')+'</select>':'<input type="hidden" name="child" value="'+esc(kids[0].id)+'">')+
   '<label class="l">무엇을 보낼까요?</label><div class="seg" style="margin:0">'+['결석 알림','보강 문의','상담 신청'].map(function(x){return '<button type="button" class="sm'+(x===k?' on':'')+'" data-rk="'+x+'">'+x+'</button>'}).join('')+'</div>'+
   '<input type="hidden" name="to" value="'+(k==='상담 신청'?'원장':'담임')+'"><p class="sub" style="margin:10px 0 0">'+(k==='상담 신청'?'원장님과 담임 선생님께 함께 갑니다.':'담임 선생님께 갑니다.')+'</p>'+
   '<label class="l">'+(k==='결석 알림'?'결석하는 날':'희망 날짜')+'</label><input name="day" type="date" min="'+kst().day+'">'+
   (k==='결석 알림'?'<label class="l">사유</label><select name="why"><option>병결</option><option>학교 행사</option><option>개인 사정</option><option>기타</option></select>':'<label class="l">편한 연락 방법</label><select name="method"><option>전화</option><option>카톡</option><option>방문</option></select>')+
   '<label class="l">내용</label><textarea name="memo" placeholder="'+(k==='결석 알림'?'선생님께 전할 말씀이 있으면 적어 주세요.':'궁금하신 점을 적어 주세요.')+'"></textarea>'+
   '<div style="margin-top:16px"><button class="btn">보내기</button></div></form></div>';
 var mine=S.myreq||[];
 h+='<div class="card"><h3>보낸 신청</h3>'+(mine.length?'<div class="list">'+mine.map(function(r){return '<div><span>'+esc(r.kind)+' · '+esc(r.child)+'<br><span class="sub">'+tName(r)+(r.day?' · '+md(r.day):'')+' · '+ago(r.created_at)+'</span></span>'+reqTag(r.status)+'</div>'}).join('')+'</div>':'<p class="sub">아직 보낸 신청이 없습니다.</p>')+'</div>';
 return h+tip('결석 알림·보강 문의는 담임 선생님께, 상담 신청은 원장님과 담임 선생님께 함께 갑니다. 병결·학교 행사 결석을 알려 주시면 담임 선생님 확인 뒤 보강권이 나오고, 위에서 보강 날짜를 고를 수 있습니다.');
}
function reqTag(s,staff){ return '<span class="tag '+(s==='완료'?'ok':s==='확인'?'':'y')+'">'+(s==='접수'?(staff?'새 신청':'보냄'):s==='확인'?'확인함':'완료')+'</span>' }
function tName(r){ return r.to==='담임'?(r.teacher==='원장'?'담임 원장님':'담임 '+esc(r.teacher||'')+' 선생님'):esc(r.to) }
function vMine(){
 var p=C.p, h='<h2>내 정보</h2>';
 h+='<div class="card"><div class="list"><div><span>보호자</span><span>'+esc(p.nickname||'')+'</span></div><div><span>연락처</span><span>'+phone(p.phone)+'</span></div></div></div>';
 h+='<div class="card"><h3>자녀</h3><div class="list" id="kidsList"><div><span class="sub">불러오는 중…</span></div></div>'+
    '<div style="margin-top:14px"><button class="btn ghost" type="button" id="editKids">자녀 추가 · 정보 고치기</button></div></div>';
 if(C.role==='parent'&&!C.pv&&pAccess()==='open') h+='<div id="nsSlot"></div>';
 h+=sndCard()+C.L.installBox();
 if(C.role==='parent'&&!C.pv) h+='<div style="margin-top:14px"><button class="btn ghost" type="button" id="tourAgain">사용법 다시 보기</button></div>';
 h+='<div style="margin-top:14px"><button class="btn ghost" type="button" id="logout">로그아웃</button></div>'+
    '<p style="text-align:center;margin-top:14px"><button type="button" id="delacct" style="border:0;background:none;color:#8A7F8E;font-size:13px;text-decoration:underline;cursor:pointer;font-family:inherit">회원 탈퇴</button></p>';
 return h+tip('개인정보는 학원 수업 안내와 연락에만 씁니다. <a class="link" href="privacy.html">개인정보 처리방침</a>');
}

/* ── 솔로몬 저널 알림톡 구독 — 재원생 가족(회원·자녀 승인)에게만 보인다. 판정은 서버(ns_my_status)가 한다 ── */
var NS_SITE='solomon';
var NS_CONSENT='[솔로몬 저널 알림톡 수신 동의] 주니어솔로몬학원이 솔로몬 저널 새 글(제목·세 줄 요약·솔로몬 노트)을 아래 휴대폰 번호로 카카오 알림톡으로 보내는 데 동의합니다. 수집 항목: 휴대폰 번호, 동의 일시, 발송 결과 · 이용 목적: 솔로몬 저널 알림톡 발송 · 보유 기간: 구독을 끄거나 회원 정보를 삭제할 때까지(발송 결과는 1년). 동의하지 않으셔도 되며, 그 경우 알림톡만 받지 않으실 뿐 다른 이용에는 제한이 없습니다.';
function nsRender(st){ var b=$('#nsSlot'); if(!b) return; if(!st||!st.enrolled){ b.innerHTML=''; return }
 b.innerHTML='<div class="card"><h3 style="margin:0">솔로몬 저널 받아 보기</h3><p class="sub">재원생 가족께 드리는 서비스입니다. <a class="link" href="journal.html">솔로몬 저널</a>에 새 글이 올라오면 카카오 알림톡으로 보내 드립니다. 밤 9시 이후 올라온 글은 다음 날 아침 8시에 보냅니다.</p>'+
  (st.on?'<div class="list" style="margin-top:12px"><div><span>지금 받고 계십니다</span><span>'+esc(st.phone||'')+'</span></div></div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn ghost" type="button" id="nsOff">받지 않기</button><button class="btn ghost" type="button" id="nsChg">번호 바꾸기</button></div><div id="nsF" style="display:none"></div>'
        :'<div id="nsF"></div>')+'</div>';
 var f=function(){ var el=$('#nsF'); el.style.display=''; el.innerHTML='<label class="l" for="nsPh">알림톡 받을 휴대폰 번호</label><input type="tel" id="nsPh" inputmode="tel" maxlength="13" placeholder="010-0000-0000" value="'+(st.on?'':phone(C.p.phone))+'" style="padding-left:16px">'+
   '<p class="sub" style="margin-top:10px;font-size:13px;line-height:1.7">'+esc(NS_CONSENT)+'</p><label class="chk2"><input type="checkbox" id="nsOk"><span>위 내용을 읽었고 알림톡 수신에 동의합니다.</span></label><p class="sub" id="nsEr" role="alert" style="color:#B3261E;min-height:1em"></p><button class="btn" type="button" id="nsOn">알림톡 받기</button>';
  $('#nsOn').onclick=function(){ var bt=this, ph=$('#nsPh').value.replace(/[^0-9]/g,'');
   if(!/^01[016789][0-9]{7,8}$/.test(ph)){ $('#nsEr').textContent='휴대폰 번호를 확인해 주세요.'; return }
   if(!$('#nsOk').checked){ $('#nsEr').textContent='수신 동의에 표시해 주세요.'; return }
   bt.disabled=true; rpc('ns_subscribe',{p_site:NS_SITE,p_phone:ph,p_on:true,p_consent:NS_CONSENT}).then(function(d){ toast('솔로몬 저널 알림톡을 신청했습니다'); nsRender(d) }).catch(function(){ $('#nsEr').textContent='저장하지 못했습니다. 잠시 뒤 다시 해 주세요.'; bt.disabled=false }) } };
 if(!st.on) f(); else { $('#nsChg').onclick=f; $('#nsOff').onclick=function(){ if(!confirm('솔로몬 저널 알림톡을 그만 받으시겠습니까?')) return; rpc('ns_subscribe',{p_site:NS_SITE,p_phone:'',p_on:false,p_consent:''}).then(function(d){ toast('알림톡을 껐습니다'); nsRender(d) }).catch(function(){ toast('바꾸지 못했습니다. 다시 눌러 주세요') }) } }
}
function nsLoad(){ rpc('ns_my_status',{p_site:NS_SITE}).then(nsRender).catch(function(){ nsRender(null) }) }

/* ── 보강 ── */
var GR=['4세','5세','6세','7세','초1','초2','초3','초4','초5','초6','중1','중2','중3','고1','고2','고3'];
function grLabel(a){ return a&&a.length?a.join('·'):'학년 무관' }
function dLabel(ds,t){ return md(ds)+'('+DAYS[wd(ds)]+')'+(t?' '+hm12(t):'') }
function mkSt(s){ return {'발급':['y','날짜 고르기'],'신청':['','신청함'],'완료':['ok','보강 완료'],'만료':['g','기한 지남']}[s]||['g',s] }
function mkParent(){
 var kids=S.mk||[], any=kids.some(function(k){return (k.tickets||[]).length}), h='<div class="card"><h3>보강권</h3>';
 if(!any) return h+'<p class="sub">발급된 보강권이 없습니다. 병결·학교 행사로 결석하시면 아래에서 「결석 알림」을 보내 주세요. 담임 선생님 확인 뒤 보강권이 나옵니다.</p></div>';
 kids.forEach(function(k){ (k.tickets||[]).forEach(function(t){ var st=mkSt(t.state);
   h+='<div class="mk"><div class="row"><b>'+esc(k.name)+' · '+md(t.absent_day)+' 결석분</b><span class="tag '+st[0]+'">'+st[1]+'</span></div><p class="sub">'+esc(t.reason)+' · '+(t.state==='완료'?'보강을 마쳤습니다':'보강 기한 '+md(t.expires)+'까지')+'</p>';
   if(t.booking) h+='<div class="mkb"><span>'+dLabel(t.booking.day,t.booking.starts)+'<br><span class="sub">'+esc(t.booking.teacher)+' 선생님 · '+t.booking.minutes+'분</span></span>'+(t.booking.status==='신청'?'<button class="sm" data-mkc="'+t.booking.id+'">취소</button>':'<span class="tag '+(t.booking.status==='출석'?'ok':'warn')+'">보강 '+esc(t.booking.status)+'</span>')+'</div>';
   else if(t.state==='발급') h+=(t.slots||[]).length?'<p class="l2">보강 날짜를 고르세요</p><div class="mkslots">'+t.slots.map(function(z){return '<button type="button" data-mkb="'+t.id+'|'+z.id+'"><b>'+md(z.day)+'('+DAYS[wd(z.day)]+') '+z.starts+'</b><span>'+esc(z.teacher)+' 선생님 · '+z.minutes+'분'+(z.memo?' · '+esc(z.memo):'')+'</span></button>'}).join('')+'</div>'
     :'<p class="sub" style="margin-top:8px">아직 열린 보강 시간이 없습니다. 열리면 여기에 나오고 알려 드립니다.</p>';
   h+='</div>' }) });
 return h+'</div>';
}
function slotRow(z){
 var st=z.status, b=z.bookings||[], full=b.length>=z.cap, td=kst().day, can=S.mb.staff||z.mine;
 var h='<div class="slot"><div class="row"><b>'+dLabel(z.day,z.starts)+' · '+z.minutes+'분</b><span class="tag '+(st==='열림'?(full?'warn':'ok'):st==='대기'?'y':'g')+'">'+(st==='열림'?(full?'정원 참':'열림 '+b.length+'/'+z.cap):st==='대기'?'원장님 확인 대기':'닫힘')+'</span></div>'+
  '<p class="sub">'+esc(z.teacher)+' 선생님 · '+esc(grLabel(z.grades))+(z.memo?' · '+esc(z.memo):'')+'</p>';
 if(b.length) h+='<div class="list">'+b.map(function(x){ return '<div><span>'+esc(x.name)+(x.grade?' ('+esc(x.grade)+')':'')+'<br><span class="sub">'+md(x.absent_day)+' 결석분 · '+esc(x.reason)+'</span></span>'+
   (x.status==='신청'?(z.day<=td&&can?'<span><button class="sm" data-mkm="'+x.id+'|출석">출석</button> <button class="sm" data-mkm="'+x.id+'|결석">결석</button></span>':'<span class="tag">신청</span>')
     :'<span><span class="tag '+(x.status==='출석'?'ok':'warn')+'">'+esc(x.status)+'</span>'+(x.status==='출석'&&can&&x.sid?' <button class="sm'+(x.fb?'':' on')+'" data-mkfb="'+esc(x.sid)+'|'+x.id+'|'+z.day+'|'+esc(x.name)+'">'+(x.fb?'보냄 ›':'피드백 보내기')+'</button>':'')+'</span>')+'</div>' }).join('')+'</div>';
 var bt=[]; if(S.mb.staff&&st==='대기') bt.push('<button class="sm on" data-mks="'+z.id+'|열림">열기</button>');
 if(st!=='닫힘'&&can&&z.day>=td) bt.push('<button class="sm" data-mks="'+z.id+'|닫힘">닫기</button>');
 return h+(bt.length?'<div class="row" style="justify-content:flex-start;gap:8px;margin-top:10px">'+bt.join('')+'</div>':'')+'</div>';
}
function vMk(){
 var b=S.mb, h='<h2>보강</h2>';
 if(!b) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var staff=b.staff, td=kst().day, sl=b.slots||[];
 var mkfbCard='<div class="card"><h3>보강 피드백 · 신청 없이 온 학생</h3><p class="sub">보강 신청 없이 수업에 온 학생에게도 그 학생 학부모님께만 피드백을 보낼 수 있습니다. 이름 두 글자 이상을 입력하세요.</p><input id="mkfbQ" maxlength="20" placeholder="학생 이름" style="margin-top:8px"><div id="mkfbR" class="list" style="margin-top:8px"></div></div>';
 var pend=sl.filter(function(z){return z.status==='대기'&&z.day>=td}), up=sl.filter(function(z){return z.status==='열림'&&z.day>=td}),
     past=sl.filter(function(z){return z.day<td&&(z.bookings||[]).length});
 if(pend.length) h+='<div class="card hl"><h3>'+(staff?'열어 주세요 · 선생님이 올린 보강 시간':'원장님 확인을 기다리는 시간')+'</h3>'+pend.map(slotRow).join('')+'</div>';
 h+='<div class="card"><h3>열린 보강 시간</h3>'+(up.length?up.map(slotRow).join(''):'<p class="sub">열린 보강 시간이 없습니다.</p>')+'</div>';
 if(past.length) h+='<div class="card"><h3>지난 보강 · 출석 체크</h3>'+past.slice().reverse().map(slotRow).join('')+'</div>';
 h+=mkfbCard;
 var FL=S.mbfb||[]; if(FL.length) h+='<div class="card"><h3>보낸 보강 피드백</h3>'+FL.slice(0,20).map(function(x){ return '<div class="fbi"><p class="sub" style="margin:0">'+md(x.day)+' · '+esc(x.name)+' · '+esc(x.author||'')+' · 학부모 '+(x.sent||0)+'분</p><p class="fbt">'+fbBody(x.body)+'</p></div>' }).join('')+'</div>';
 h+='<div class="card"><h3>보강 시간 '+(staff?'열기':'올리기')+'</h3><form id="fSlot">'+(staff?'<label class="l">선생님</label><input name="teacher" maxlength="30" placeholder="예) 손수영 · 비우면 원장님">':'')+
  '<label class="l">날짜</label><input name="day" type="date" min="'+td+'" max="'+addDays(td,70)+'">'+
  '<div class="two"><div><label class="l">시작</label><input name="starts" type="time" value="16:00" step="600"></div><div><label class="l">수업 시간</label><select name="minutes"><option value="60">60분</option><option value="90" selected>90분</option><option value="120">120분</option></select></div></div>'+
  '<label class="l">학년 (안 고르면 학년 무관)</label><div class="chips">'+GR.map(function(g){return '<label><input type="checkbox" name="g" value="'+g+'"><span>'+g+'</span></label>'}).join('')+'</div>'+
  '<div class="two"><div><label class="l">정원</label><select name="cap">'+[1,2,3,4,5,6].map(function(n){return '<option'+(n===4?' selected':'')+'>'+n+'</option>'}).join('')+'</select></div><div><label class="l">교실·메모</label><input name="memo" maxlength="200"></div></div>'+
  '<div style="margin-top:16px"><button class="btn">'+(staff?'바로 열기':'올리기 · 원장님 확인 뒤 열림')+'</button></div></form></div>';
 h+='<div class="card"><h3>보강권 발급</h3><p class="sub">병결·학교 행사·학원 사정 결석만 보강합니다. 개인 사정 결석은 보강하지 않습니다(학원 규약). 보강 기한은 15일까지 결석이면 그 달 말일, 16일 이후 결석이면 다음 달 말일입니다.</p><form id="fTicket">'+
  '<label class="l">학생</label><select name="st"><option value="">고르세요</option>'+(b.students||[]).slice().sort(function(a,c){return a.name<c.name?-1:1}).map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+(x.grade?' ('+esc(x.grade)+')':'')+'</option>'}).join('')+'</select>'+
  '<div class="two"><div><label class="l">결석한 날</label><input name="day" type="date" min="'+addDays(td,-62)+'" max="'+addDays(td,60)+'"></div><div><label class="l">사유</label><select name="why"><option>병결</option><option>학교 행사</option><option>학원 사정</option>'+(staff?'<option>기타 인정</option>':'')+'</select></div></div>'+
  '<label class="l">메모</label><input name="memo" maxlength="200">'+
  '<div style="margin-top:16px"><button class="btn ghost">발급하기</button></div></form>'+
  (staff?'<details class="more"><summary>학원 사정으로 한 반이 통째로 휴강했을 때</summary><form id="fClassOff"><label class="l">반</label><select name="cls"><option value="">고르세요</option>'+(b.classes||[]).map(function(c){return '<option value="'+esc(c.id)+'">'+esc(cname(c.name))+'</option>'}).join('')+'</select>'+
   '<label class="l">휴강한 날</label><input name="day" type="date" min="'+addDays(td,-62)+'" max="'+addDays(td,60)+'"><div style="margin-top:12px"><button class="btn ghost">그 반 재원생 모두에게 발급</button></div></form></details>':'')+'</div>';
 if(staff){ var tk=b.tickets||[], open=tk.filter(function(t){return t.state==='발급'||t.state==='신청'||t.state==='만료'});
  h+='<div class="card"><h3>쓰지 않은 보강권</h3>'+(open.length?'<div class="list">'+open.map(function(t){ var st=mkSt(t.state); return '<div><span>'+esc(t.name)+(t.grade?' ('+esc(t.grade)+')':'')+'<br><span class="sub">'+md(t.absent_day)+' 결석 · '+esc(t.reason)+' · 기한 '+md(t.expires)+'</span></span><span><span class="tag '+st[0]+'">'+(t.state==='발급'?'미신청':st[1])+'</span> <button class="sm" data-mkt="'+t.id+'">취소</button></span></div>' }).join('')+'</div>':'<p class="sub">쓰지 않은 보강권이 없습니다.</p>')+'</div>';
 }
 return h+tip('보강 출석은 보강이 끝난 날부터 이 화면에서 체크합니다. 메이크에듀 출석부에도 보강으로 적어 주세요.');
}

document.addEventListener('input',function(e){ if(e.target&&e.target.id==='mkfbQ'){ clearTimeout(mkFbSearch.t); var v=e.target.value; mkFbSearch.t=setTimeout(function(){ mkFbSearch(v) },350) } });
function mkFbClose(){ var o=document.getElementById('mkFbOv'); if(o) o.remove() }
function mkFbOpen(sid,bk,day,name){ mkFbClose();
 var ov=document.createElement('div'); ov.id='mkFbOv';
 ov.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(20,10,25,.5);display:flex;align-items:center;justify-content:center;padding:18px';
 ov.innerHTML='<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;max-height:88vh;overflow:auto;padding:22px"><h3 style="margin:0 0 2px">'+esc(name)+' 보강 피드백</h3><p class="sub" style="margin:0 0 10px">'+md(day)+' 보강 수업 · '+esc(name)+' 학부모님께만 갑니다</p>'+
  '<textarea id="mkFbTx" rows="12" style="width:100%;box-sizing:border-box;line-height:1.65" placeholder="오늘 보강 수업에서 어떤 책으로 무엇을 했는지, 이 학생의 모습을 적어 주세요."></textarea>'+
  '<p class="sub" id="mkFbCt" style="margin:6px 0 0"></p><button type="button" class="btn ghost" id="mkFbChk" style="margin-top:8px">맞춤법 확인</button><div id="mkFbOut"></div>'+
  '<div class="two" style="margin-top:14px"><button type="button" class="btn ghost" id="mkFbNo">닫기</button><button type="button" class="btn" id="mkFbGo">보내기</button></div></div>';
 document.body.appendChild(ov);
 var tx=document.getElementById('mkFbTx'), ct=document.getElementById('mkFbCt');
 function upd(){ var n=tx.value.trim().length, ok=n>=150&&n<=5000; ct.innerHTML='전체 <b style="color:'+(ok?'#2B8A3E':'var(--warn)')+'">'+n+'</b>자 / 150~5,000자' }
 tx.oninput=upd; upd();
 ov.addEventListener('click',function(e){ if(e.target===ov) mkFbClose() });
 document.getElementById('mkFbNo').onclick=mkFbClose;
 document.getElementById('mkFbChk').onclick=function(){ var b=this, out=document.getElementById('mkFbOut'), t=tx.value.trim();
  if(t.length<10){ out.innerHTML='<p class="sub">글을 먼저 적어 주세요.</p>'; return }
  b.disabled=true; out.innerHTML='<p class="sub">맞춤법 확인 중…</p>';
  C.sb.functions.invoke('spellcheck',{body:{text:t}}).then(function(r){ b.disabled=false; var d=(r&&r.data)||{};
   if((r&&r.error)||d.error){ out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>'; return }
   var is=(d.issues||[]).filter(function(y){ return y&&y.span&&tx.value.indexOf(y.span)>=0 }); window.__mkfIssues=is;
   if(!is.length){ out.innerHTML='<p class="sub" style="color:#2B8A3E">고칠 곳이 없어요. 깔끔합니다.</p>'; return }
   out.innerHTML='<p class="sub" style="margin:10px 0 4px">'+is.length+'곳이 눈에 띕니다. 눌러서 고치거나 그냥 두셔도 됩니다.</p><div class="list">'+is.map(function(y,i){
    return '<div id="mkfi'+i+'" style="display:block;padding:9px 0;border-top:1px solid #eee"><span style="color:var(--warn);text-decoration:underline">'+esc(y.span)+'</span> → <b>'+esc(y.suggest||'')+'</b><br><button type="button" class="sm" style="margin-top:5px" data-mkfi="'+i+'">고치기</button></div>' }).join('')+'</div>';
   Array.prototype.forEach.call(out.querySelectorAll('[data-mkfi]'),function(bt){ bt.onclick=function(){ var i=+bt.dataset.mkfi, y=window.__mkfIssues[i], el=document.getElementById('mkfi'+i);
    if(!y||tx.value.indexOf(y.span)<0){ if(el) el.innerHTML='<span class="sub">이미 고쳐졌습니다</span>'; return }
    tx.value=tx.value.replace(y.span,y.suggest||y.span); upd(); if(el) el.innerHTML='<span class="sub" style="color:#2B8A3E">고쳤습니다 ✓</span>' } });
  }).catch(function(){ b.disabled=false; out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>' }) };
 // 이미 보낸 글이면 불러오기
 if(bk){ rpc('makeup_fb_log',{p_days:35}).then(function(L){ var x=(L||[]).filter(function(y){return y.sid===sid&&String(y.day).slice(0,10)===String(day).slice(0,10)})[0]; if(x&&!tx.value){ tx.value=x.body||''; upd() } }).catch(function(){}) }
 document.getElementById('mkFbGo').onclick=function(){ var b=this, body=tx.value.trim();
  if(C.pv&&!C.pv.live){ toast('미리보기에서는 보내지 않습니다'); return }
  if(body.length<150){ toast('150자 이상 써 주세요.'); return }
  if(body.length>5000){ toast('5,000자까지입니다. 조금 줄여 주세요.'); return }
  b.disabled=true;
  rpc('makeup_fb_post',{p_student:sid,p_day:String(day).slice(0,10),p_body:body,p_booking:bk?+bk:null}).then(function(r){ mkFbClose(); toast(r&&r.new?(r.sent>0?name+' 학부모님께 보냈습니다.':'저장했습니다. 아직 앱에 가입한 학부모님이 없습니다.'):'고쳐서 저장했습니다.'); loadMb().then(function(){ render() }) }).catch(function(er){ b.disabled=false; toast('보내지 못했습니다: '+((er&&er.message)||'다시 시도해 주세요')) }) }
}
function mkFbSearch(q){ var out=document.getElementById('mkfbR'); if(!out) return; q=String(q||'').trim();
 if(q.length<2){ out.innerHTML=''; return }
 var seq=(mkFbSearch.n=(mkFbSearch.n||0)+1);
 rpc('makeup_fb_students',{p_q:q}).then(function(L){ if(seq!==mkFbSearch.n) return; L=L||[];
  out.innerHTML=L.length?L.map(function(x){ return '<div><span>'+esc(x.name)+(x.grade?' ('+esc(x.grade)+')':'')+'<br><span class="sub">'+esc(x.cls?cname(x.cls):'반 없음')+'</span></span><button class="sm on" data-mkfb="'+esc(x.id)+'||'+kst().day+'|'+esc(x.name)+'">오늘 보강 피드백</button></div>' }).join(''):'<p class="sub">찾는 학생이 없습니다.</p>' }).catch(function(){ out.innerHTML='<p class="sub">찾지 못했습니다. 잠시 후 다시 해 주세요.</p>' }) }

function sub2(f){
 var b=f.querySelector('button.btn'), job, ok;
 if(f.id==='fSlot'){ if(!f.day.value) return toast('날짜를 골라 주세요.'); if(!f.starts.value) return toast('시작 시간을 골라 주세요.');
   var g=[].slice.call(f.querySelectorAll('input[name=g]:checked')).map(function(x){return x.value});
   job=rpc('makeup_slot_add',{p_day:f.day.value,p_starts:f.starts.value,p_minutes:+f.minutes.value,p_grades:g,p_cap:+f.cap.value,p_memo:f.memo.value.trim(),p_teacher:f.teacher?f.teacher.value.trim():null});
   ok=S.mb&&S.mb.staff?'보강 시간을 열었습니다. 학부모 화면에 보입니다.':'올렸습니다. 원장님이 확인하면 열립니다.' }
 if(f.id==='fTicket'){ if(!f.st.value) return toast('학생을 골라 주세요.'); if(!f.day.value) return toast('결석한 날을 골라 주세요.');
   job=rpc('makeup_issue',{p_student:f.st.value,p_day:f.day.value,p_reason:f.why.value,p_class:null,p_memo:f.memo.value.trim(),p_request:null}); ok='보강권을 발급했습니다' }
 if(f.id==='fClassOff'){ if(!f.cls.value||!f.day.value) return toast('반과 날짜를 골라 주세요.'); if(!confirm('그 반 재원생 모두에게 보강권을 발급할까요?')) return;
   job=rpc('makeup_issue_class',{p_class:f.cls.value,p_day:f.day.value,p_memo:'학원 사정 휴강'}); ok='발급했습니다' }
 if(f.id==='fWait'){ if(!f.cls.value) return toast('반을 골라 주세요.'); if(!f.child.value.trim()) return toast('학생 이름을 적어 주세요.');
   job=rpc('waitlist_add',{p_class:f.cls.value,p_child:f.child.value.trim(),p_grade:f.grade.value.trim(),p_guardian:f.guardian.value.trim(),p_phone:f.phone.value.trim(),p_source:f.src.value,p_memo:f.memo.value.trim()}); ok='대기 명단에 넣었습니다' }
 b.disabled=true;
 job.then(function(r){ if(f.id==='fClassOff') ok=r+'명에게 '+ok; return f.id==='fWait'?rpc('waitlist_board').then(function(x){S.wl=x}):loadMb() })
  .then(function(){ render(); toast(ok) })
  .catch(function(er){ b.disabled=false; toast(er&&er.message?er.message.replace(/^.*?: /,''):'저장하지 못했습니다. 다시 눌러 주세요.') });
}

/* ── 대기 명단 (원장·지점장·관리자) ── */
function vWait(){
 var w=S.wl, h='<h2>대기 명단</h2>';
 if(!w) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var cap=w.cap, it=w.items||[], act=it.filter(function(x){return x.status==='대기'||x.status==='연락함'}), done=it.filter(function(x){return x.status==='등록'||x.status==='취소'}), G={}, order=[];
 act.forEach(function(x){ var k=x.class_name||x.class_label; if(!G[k]){ G[k]=[]; order.push(k) } G[k].push(x) });
 h+=order.length?order.map(function(k){ var L=G[k]; return '<div class="card"><div class="row"><h3 style="margin:0">'+esc(cname(k))+'</h3><span class="tag '+(L.length>=cap?'warn':'')+'">대기 '+L.length+'/'+cap+'</span></div><div class="list">'+L.map(function(x,i){
   return '<div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span><b style="font-weight:600">'+(i+1)+'. '+esc(x.child)+'</b>'+(x.grade?' ('+esc(x.grade)+')':'')+'<br><span class="sub">'+esc(x.source)+' · '+ago(x.created_at)+(x.guardian?' · '+esc(x.guardian):'')+(x.phone?' · <a class="link" href="tel:'+esc(x.phone)+'">'+phone(x.phone)+'</a>':'')+(x.memo?'<br>'+esc(x.memo):'')+'</span></span>'+
    '<span class="wb">'+(x.status==='대기'?'<button class="sm" data-wls="'+x.id+'|연락함">연락함</button>':'<span class="tag">연락함</span>')+'<button class="sm on" data-wls="'+x.id+'|등록">등록</button><button class="sm" data-wlmv="'+x.id+'">반 이동</button><button class="sm" data-wls="'+x.id+'|취소">빼기</button></span></div>'+
    (String(S.wlMove)===String(x.id)?'<form id="fWlMove" data-wlid="'+x.id+'" data-wlst="'+esc(x.status)+'" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select name="cls" style="flex:1 1 200px"><option value="">옮길 반 고르기</option>'+(w.classes||[]).filter(function(c){return c.id!==x.class_id}).map(function(c){return '<option value="'+esc(c.id)+'">'+esc(cname(c.name))+(c.stage==='full'?' · 마감':'')+'</option>'}).join('')+'</select><button class="sm on">이동</button></form>':'')+'</div>' }).join('')+'</div></div>' }).join('')
  :'<div class="card"><p class="sub">지금 대기 중인 학생이 없습니다.</p></div>';
 h+='<div class="card"><h3>대기 넣기</h3><p class="sub">반마다 '+cap+'명까지 받습니다. 다 차면 홈페이지에 「대기 마감」으로 바뀝니다.</p><form id="fWait">'+
  '<label class="l">반</label><select name="cls"><option value="">고르세요</option>'+(w.classes||[]).slice().sort(function(a,b){ return classCmp(a.name,b.name) }).map(function(c){return '<option value="'+esc(c.id)+'">'+esc(cname(c.name))+(c.stage==='full'?' · 마감':'')+'</option>'}).join('')+'</select>'+
  '<div class="two"><div><label class="l">학생 이름</label><input name="child" maxlength="40"></div><div><label class="l">학년</label><input name="grade" maxlength="20" placeholder="예) 초3"></div></div>'+
  '<div class="two"><div><label class="l">보호자</label><input name="guardian" maxlength="40"></div><div><label class="l">연락처</label><input name="phone" inputmode="tel" placeholder="010-0000-0000"></div></div>'+
  '<div class="two"><div><label class="l">받은 곳</label><select name="src"><option>전화</option><option>카톡</option><option>방문</option><option>원장</option></select></div><div><label class="l">메모</label><input name="memo" maxlength="300"></div></div>'+
  '<div style="margin-top:16px"><button class="btn">대기 넣기</button></div></form></div>';
 if(done.length) h+='<details class="more card"><summary>최근 30일 등록·뺀 기록 '+done.length+'건</summary><div class="list">'+done.map(function(x){return '<div><span>'+esc(x.child)+' · '+esc(cname(x.class_name||x.class_label))+'<br><span class="sub">'+esc(x.source)+' · '+ago(x.created_at)+'</span></span><span class="tag '+(x.status==='등록'?'ok':'g')+'">'+(x.status==='등록'?'등록':'뺌')+'</span></div>'}).join('')+'</div></details>';
 return h+tip('홈페이지에서 「대기 신청」한 학부모는 자동으로 올라옵니다(학생 이름은 상담 때 확인). 연락처는 원장·관리자만 봅니다.');
}

/* ── 공지 (모두) ── */
function ackHtml(n){
 if(!n.needs_ack) return '';
 if(n.acked_at) return '<div class="ackbox ok">✓ 확인했습니다 · '+ackT(n.acked_at)+'</div>';
 return '<div class="ackbox"><span class="ackreq">확인 필요</span><i class="ackend" data-ackfor="'+n.id+'"></i><button type="button" class="ackbtn" data-ack="'+n.id+'" disabled>끝까지 읽어 주세요</button><p class="sub" style="margin:8px 0 0">누른 시각이 기록되어 원장님께 보입니다.</p></div>' }
function ackT(t){ var k=new Date(new Date(t).getTime()+9*3600e3).toISOString(); return k.slice(5,10).replace('-','/')+' '+k.slice(11,16) }
function ackCheck(){ var bs=document.querySelectorAll('.ackbtn[data-ack]'); for(var i=0;i<bs.length;i++){ var b=bs[i], m=document.querySelector('.ackend[data-ackfor="'+b.getAttribute('data-ack')+'"]'); if(!m) continue; var r=m.getBoundingClientRect(); if(r.top<window.innerHeight-20){ if(b.disabled){ b.disabled=false; b.textContent='읽고 확인했습니다' } } } }
window.addEventListener('scroll',function(){ ackCheck() },{passive:true});
function ackStatusHtml(){
 var A=S.acks||[]; if(!A.length) return '';
 return '<div class="card"><h3>확인 현황</h3>'+A.map(function(a){ var late=Math.max(0,Math.floor((Date.now()-new Date(a.created_at).getTime())/864e5));
  return '<div style="margin:12px 0 4px"><b style="font-size:15px">'+esc(a.title)+'</b><div class="ackbar"><i style="width:'+(a.total?Math.round(a.acked/a.total*100):0)+'%"></i></div><p class="sub" style="margin:0 0 6px">'+a.acked+' / '+a.total+'분 확인'+(a.acked<a.total?' · 올린 지 '+(late?late+'일째':'오늘')+' · 아직 '+(a.total-a.acked)+'분':' · 모두 확인')+'</p>'+
   (a.people||[]).map(function(x){ return '<div class="row ackrow"><span>'+esc(x.name)+(x.role==='teacher'?' 선생님':x.role==='desk'?' · 데스크':' · 지점장')+'</span>'+(x.acked_at?'<span class="ackok">'+ackT(x.acked_at)+' 확인</span>':'<span class="ackno">'+(late?'아직 · '+late+'일째':'아직 · 오늘 도착')+'</span>')+'</div>' }).join('')+'</div>' }).join('')+'</div>' }
function vNotice(){ setTimeout(ackCheck,350);
 var staff=C.role==='admin'||C.role==='manager'||C.role==='desk', h='<h2>공지</h2>'+sndCard();
 if(staff){
  var br=S.over||[];
  h+='<div class="card"><h3>공지 올리기</h3><form id="fNotice">'+
   '<label class="l">받는 대상</label><select name="aud"><option value="parents">학부모</option><option value="staff">강사·직원</option><option value="all">모두</option></select>'+
   (C.role==='admin'&&br.length>1?'<label class="l">지점</label><select name="br"><option value="">전 지점</option>'+br.map(function(b){return '<option value="'+esc(b.id)+'">'+esc(b.name)+'</option>'}).join('')+'</select>':'')+
   '<label class="l">제목</label><input name="t" maxlength="80" required>'+
   '<label class="l">내용</label><textarea name="b" maxlength="3000" style="min-height:140px"></textarea>'+
   '<label class="l">이미지 (선택 · 포스터는 세로 A4 권장)</label><input type="file" name="img" accept="image/*">'+'<label class="chk2"><input type="checkbox" name="pin"> 맨 위에 고정</label>'+'<label class="chk2"><input type="checkbox" name="ack"> <b>확인 필요</b> (강사·직원 공지만 · 선생님이 「읽고 확인했습니다」를 눌러야 하고, 누른 시각이 기록됩니다)</label>'+
   '<div style="margin-top:16px"><button class="btn">올리기</button></div></form></div>';
 }
 h+=ackStatusHtml(); h+=evCards(); var L=S.notices||[];
 if(!L.length) return h+'<div class="card"><p class="sub">아직 공지가 없습니다.</p></div>';
 var AUD={parents:'학부모',staff:'강사·직원',all:'모두'};
 h+=L.map(function(n){ var im=n.image?nImgUrl(n.image):''; return '<div class="ncard'+(n.read?'':' new')+(im?' hasimg':'')+'">'+(im?'<button type="button" class="nthumb" data-nimg="'+esc(n.image)+'" aria-label="이미지 크게 보기"><img src="'+esc(im)+'" alt="" loading="lazy"></button><div class="nmain">':'')+'<div class="nt"><b>'+(n.read?'':'<span class="ndot"></span>')+(n.pinned?'📌 ':'')+esc(n.title)+'</b><span class="sub" style="flex:none">'+ago(n.created_at)+'</span></div>'+
   (n.body?'<div class="nb2">'+esc(n.body)+'</div>':'')+ackHtml(n)+(im?'</div>':'')+
   (staff?'<div class="row" style="margin-top:12px"><span class="sub">'+esc(AUD[n.audience]||'')+' · '+esc(n.branch)+' · '+esc(n.author||'')+'</span><button class="sm" data-delnotice="'+n.id+'">지우기</button></div>':'')+'</div>' }).join('');
 return h;
}

/* 홈페이지 요청 개수가 정해지면 「처리 전」 합계를 맨 위에 보인다 */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('#spOk'); if(!b) return; try{ localStorage.setItem('js_sphone_ok','1') }catch(x){} var c=document.getElementById('spCard'); if(c) c.remove() });
window.addEventListener('js-cons-open',function(e){ var el=document.getElementById('osum'); if(!el) return; var a=+el.getAttribute('data-app')||0, w=+(e.detail&&e.detail.open)||0;
 el.innerHTML='<p class="sub">처리 전 합계</p><h3 style="font-size:24px;margin:2px 0 6px">'+(a+w)+'건</h3><p class="sub">홈페이지 상담·대기 신청 '+w+'건 + 앱 안 신청 '+a+'건. 전화·문자·카톡 버튼 기록은 합계에 넣지 않았습니다.</p>' });
/* ── 받은 상담·요청 (원장·지점장·관리자·강사) ── */
function vNote(){
 var adm=C.role==='admin', N=S.notes||[], h='';
 var T0=function(t){ var d=new Date(t), k=new Date(d.getTime()+9*3600e3).toISOString(); return k.slice(5,10).replace('-','/')+' '+k.slice(11,16) };
 if(adm){ h='<h2>강사 메시지</h2>'+(N.length?N.map(function(n){ return '<div class="card"><div class="row"><h3 style="margin:0">'+esc(n.name)+(n.role==='teacher'?'T':n.role==='desk'?' · 데스크':' · 지점장')+' · '+esc(n.kind)+'</h3>'+(n.read_at?'<span class="sub">읽음</span>':'<span style="background:#D14B4B;color:#fff;border-radius:999px;font-size:12px;padding:2px 9px">새 글</span>')+'</div><p style="font-size:15px;white-space:pre-wrap;margin:8px 0 6px">'+esc(n.body)+'</p><p class="sub" style="margin:0">'+T0(n.created_at)+'</p>'+(n.read_at?'':'<div class="row" style="justify-content:flex-start;margin-top:10px"><button class="sm on" data-nread="'+n.id+'">읽었습니다</button></div>')+'</div>' }).join(''):'<div class="card"><p class="sub">아직 받은 글이 없습니다. 새 글이 오면 휴대폰으로 알림이 갑니다.</p></div>'); return h }
 var K=['수업 이야기','학생 이야기','급한 일','건의'], k=S.nk||'수업 이야기';
 h='<h2>원장님께 전하기</h2><p class="sub">원장님만 읽습니다. 학부모에게는 가지 않습니다.</p><label class="l">종류</label><div class="chips" style="margin:6px 0 14px">'+K.map(function(x){ return '<button type="button" class="sm'+(x===k?' on':'')+'" data-nk="'+x+'">'+x+'</button>' }).join('')+'</div>'+
  '<label class="l">내용</label><textarea id="noteBody" maxlength="1000" rows="6" style="width:100%;box-sizing:border-box;border:1.5px solid #EFEAF1;border-radius:14px;padding:12px;font:inherit;font-size:15px">'+esc(S.nbody||'')+'</textarea><p class="sub" style="margin:6px 0 12px">학생 이름은 적어도 됩니다. 연락처·주민번호는 적지 않습니다.</p><button class="btn" type="button" data-nsend="1">원장님께 보내기</button>';
 h+='<h3 style="margin:22px 0 8px">내가 보낸 글</h3>'+(N.length?N.map(function(n){ return '<div class="card"><p class="sub" style="margin:0">'+T0(n.created_at)+' · '+esc(n.kind)+' · '+(n.read_at?'<b style="color:#2E7D52">원장님이 읽었습니다</b>':'아직 읽지 않으셨습니다')+'</p><p style="font-size:15px;white-space:pre-wrap;margin:6px 0 0">'+esc(n.body)+'</p></div>' }).join(''):'<p class="sub">아직 보낸 글이 없습니다.</p>');
 return h }
function vSreq(){
 var staff=C.role!=='teacher', f=S.rf||'open', L=(S.sreq||[]).filter(function(r){return f==='all'||r.status!=='완료'});
 var h='<h2>'+(staff?'상담·요청':'받은 상담')+'</h2><div class="seg">'+[['open','처리 전'],['all','전체']].map(function(x){return '<button class="sm'+(f===x[0]?' on':'')+'" data-rf="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
 if(staff&&f==='open') h+='<div class="card hl" id="osum" data-app="'+L.length+'"><p class="sub">처리 전 합계를 계산하는 중…</p></div><div class="legacy" style="margin-top:14px"><div id="cons"></div></div><h3 style="margin:22px 0 8px">🔴 꼭 응대 · 앱 안에서 받은 신청 · 처리 전 '+L.length+'건</h3>';
 h+=L.length?L.map(function(r){ return '<div class="card"><div class="row"><h3 style="margin:0">'+esc(r.kind)+' · '+esc(r.child)+'</h3>'+reqTag(r.status,true)+'</div>'+
   (staff?'<p style="margin:2px 0 2px"><span style="display:inline-block;border-radius:999px;padding:3px 11px;font-size:13px;font-weight:700;background:'+(r.enrolled?'#E6F3EC;color:#2E7D52':'#FFF0DC;color:#B5620A')+'">'+(r.enrolled==='재원'?'🟢 재원생':r.enrolled==='휴원'?'🟢 휴원생':'🟠 비재원생 · 확인 필요')+'</span></p><p style="margin:2px 0 6px;font-size:15px;color:#4A4350">'+(r.grade||r.school?esc([r.grade,r.school].filter(Boolean).join(' · ')):'학년·학교 미확인')+'</p>':'')+'<p class="sub" style="margin:4px 0 10px">'+tName(r)+' 앞 · '+ago(r.created_at)+(r.day?' · '+(r.kind==='결석 알림'?'결석일 ':'희망 ')+md(r.day):'')+(r.method?' · '+esc(r.method):'')+'</p>'+
   (r.memo?'<p style="font-size:15px;white-space:pre-wrap">'+esc(r.memo)+'</p>':'')+
   (staff&&r.phone?'<p class="sub" style="margin-top:8px">'+esc(r.parent||'학부모')+' · <a class="link" href="tel:'+esc(r.phone)+'">'+phone(r.phone)+'</a></p>':'')+
   (r.status==='완료'?'':'<div class="row" style="justify-content:flex-start;gap:8px;margin-top:14px;flex-wrap:wrap">'+(r.status==='접수'?'<button class="sm" data-rs="'+r.id+'|확인">확인했어요</button>':'')+
     (r.kind==='결석 알림'&&/^\[사유: (병결|학교 행사)\]/.test(r.memo||'')?'<button class="sm on" data-mki="'+r.id+'">보강권 발급</button>':'')+'<button class="sm'+(r.kind==='결석 알림'&&/^\[사유: (병결|학교 행사)\]/.test(r.memo||'')?'':' on')+'" data-rs="'+r.id+'|완료">처리 완료</button></div>')+'</div>' }).join('')
  :'<div class="card"><p class="sub">'+(f==='open'?'처리할 신청이 없습니다.':'최근 120일 동안 받은 신청이 없습니다.')+'</p></div>';
 if(!staff) h+=tip('학부모 연락처는 보이지 않습니다. 연락이 필요하면 관리자에게 요청해 주세요.');
 if(staff&&f!=='open') h+='<div class="legacy" style="margin-top:26px"><div id="cons"></div></div>';
 return h;
}

/* ── 원장·지점장 현황 ── */
var ABSL={결석:'○ 결석',보강:'◐ 보강 (대체 출석)',조퇴:'◑ 조퇴',기타:'기타'};
function absPanel(id){
 var rows=(S.absData||{})[id];
 if(!rows) return '<div class="list" style="margin-top:10px"><p class="sub">불러오는 중…</p></div>';
 if(!rows.length) return '<div class="list" style="margin-top:10px"><p class="sub">최근 7일 동안 출석·지각이 아닌 기록이 없습니다.</p></div>';
 return '<div class="list" style="margin-top:10px">'+rows.map(function(x){
   return '<div><span><b>'+esc(x.student)+'</b>'+(x.grade?' <span class="sub">('+esc(x.grade)+')</span>':'')+'<br><span class="sub">'+esc(x.class||'')+(x.teacher?' · '+esc(x.teacher):'')+'</span></span><span style="text-align:right;white-space:nowrap"><span class="tag warn">'+esc(ABSL[x.status]||x.status)+'</span><br><span class="sub">'+esc(md(String(x.day).slice(0,10)))+'</span></span></div>' }).join('')+'</div>'+
  '<p class="sub" style="margin-top:8px">보강으로 대체 출석한 학생도 원래 수업일에는 「결석」으로 잡혀 이번 주 출석률 계산에서는 빠집니다 — 숫자가 낮아 보여도 실제로 빠진 것은 아닐 수 있습니다.</p>';
}
function vOver(){
 var br=S.over||[], h='<h2>한눈에 현황</h2>'+(C.role==='manager'?'<div style="margin:-6px 0 14px"><button type="button" class="sm" data-eball="1">'+(S.ebAll?'숫자 가리기':'숫자 보기')+'</button></div>':'');
 if(!br.length) return h+'<div class="card"><p class="sub">자료를 불러오지 못했습니다.</p></div>';
 h+=br.map(function(b){ var a=b.att_week||{}, rate=a.total?Math.round(a.present/a.total*100):null, op=S.absOpen===b.id, pop=S.pausedOpen===b.id;
  return '<div class="card"><div class="row"><h3 style="margin:0;font-family:\'Noto Serif KR\',serif;font-weight:600;font-size:19px">'+esc(b.name)+'</h3><span class="tag">반 '+b.classes+'개</span></div>'+
   '<div class="list" style="margin-top:8px"><div><span>재원생</span><b>'+(MHID()?'•••':b.students)+'명</b></div>'+
   '<div><button type="button" class="tapr" data-pausedo="'+esc(b.id)+'" style="all:unset;cursor:pointer;display:flex;justify-content:space-between;width:100%"><span>휴원</span><b>'+(MHID()?'•••':b.paused)+'명 '+(pop?'▴':'▾')+'</b></button></div>'+
   (rate==null?'<div><span>이번 주 출석률</span><span>기록 없음</span></div>':
     '<div><button type="button" class="tapr" data-abso="'+esc(b.id)+'" style="all:unset;cursor:pointer;display:flex;justify-content:space-between;width:100%"><span>이번 주 출석률</span><b>'+rate+'% ('+a.present+'/'+a.total+') '+(op?'▴':'▾')+'</b></button></div>')+
   '<div><span>가입 승인 대기</span><span>'+b.pending+'건</span></div><div><span>처리 전 앱 요청</span><span>'+b.requests+'건</span></div><div><span>응대 전 홈페이지 상담·대기</span><span>'+b.consults+'건</span></div></div>'+
   (pop?pausedPanel(b.id):'')+
   (op?absPanel(b.id):'')+
   (GOAL[b.id]&&!MHID()?'<div class="bar"><i style="width:'+Math.min(100,Math.round(b.students/GOAL[b.id]*100))+'%"></i></div><p class="sub" style="margin-top:6px">2027년 10월 목표 '+GOAL[b.id]+'명 대비 '+Math.round(b.students/GOAL[b.id]*100)+'%</p>':'')+'</div>' }).join('');
 return h+tip(C.role==='admin'?'지점이 늘어나면 지점마다 한 장씩 나오고, 첫 화면에서 지점을 골라 볼 수 있습니다. 지점장 계정은 자기 지점만 봅니다.':'우리 지점 자료만 보입니다.');
}
function pausedPanel(id){
 var rows=(S.pausedData||{})[id];
 if(!rows) return '<div class="list" style="margin-top:10px"><p class="sub">불러오는 중…</p></div>';
 if(!rows.length) return '<div class="list" style="margin-top:10px"><p class="sub">휴원 중인 학생이 없습니다.</p></div>';
 return '<div class="list" style="margin-top:10px">'+rows.map(function(x){
   return '<div class="tapr" data-stu="'+esc(x.id||'')+'"><span><b>'+esc(x.name)+'</b>'+(x.grade?' <span class="sub">('+esc(x.grade)+')</span>':'')+'<br><span class="sub">'+esc(x.class||'')+(x.teacher?' · '+esc(x.teacher):'')+'</span></span><i class="chev">›</i></div>' }).join('')+'</div>';
}
function fbMissing(){ return (((fbMonthly()?S.fbm:S.fbw)||{rows:[]}).rows||[]).filter(function(x){return x.state==='안 나감'}) }
function fbMissingOld(){ return ((S.fbw||{}).rows||[]).filter(function(x){return x.state==='안 나감'}) }
function loadFbw(off){ var m=new Date(Date.now()+9*3600e3); m.setUTCDate(m.getUTCDate()+7*(off||0)); var day=m.toISOString().slice(0,10);
 return rpc('feedback_week',{p_monday:day}).then(function(d){ if(d&&C.pv&&C.pv.live&&Array.isArray(d.rows)){ var nm=String(C.pv.name).replace(/\s/g,''); d=Object.assign({},d,{rows:d.rows.filter(function(x){ return String(x.teacher||'').replace(/\s/g,'')===nm })}) } if(!off) S.fbw=d||{rows:[]}; S.fbw2=d||{rows:[]} }).catch(function(){ if(!off) S.fbw=S.fbw||{rows:[]}; S.fbw2=S.fbw2||{rows:[]} }) }
function fbSeenAt(){ try{ return localStorage.getItem('js_fb_seen_'+C.p.id)||'' }catch(x){ return '' } }
function fbUnseen(){ var t=fbSeenAt(); return (S.myfb||[]).concat(S.myfbm||[]).filter(function(x){return String(x.at)>t}).length }
function fbSeen(){ var L=(S.myfb||[]).concat(S.myfbm||[]); if(!L.length) return; var mx=L.reduce(function(a,x){return String(x.at)>a?String(x.at):a},''); try{ localStorage.setItem('js_fb_seen_'+C.p.id,mx) }catch(x){} }
function confirmSoft(el){ if(el.dataset.ok) return true; el.dataset.ok='1'; el.textContent='한 번 더 누르면 휴강으로 표시'; setTimeout(function(){ if(el){ delete el.dataset.ok; el.textContent='이 날 휴강으로 표시' } },4000); return false }
var WD=['일','월','화','수','목','금','토'];
function fbState(st,x){ var c={'완료':'ok','안 나감':'warn','휴강':'g','예정':'','도입 전':'g'}[st]; if(st==='완료'&&x&&x.class_id) return '<a class="tag ok" role="button" data-fbpv="'+esc(x.class_id)+'|'+esc(x.day)+'" style="cursor:pointer;text-decoration:none">보냄 ›</a>'; return '<span class="tag '+(c||'')+'">'+(st==='완료'?'보냄':st)+'</span>' }
var FB_HD={'책 제목':1,'책 소개':1,'수업 진행':1,'문해력 진도':1,'준비물':1,'전달사항':1,'정리':1};
function fbBody(t){ return String(t||'').split('\n').map(function(l){ var m=/^\[([^\]]{1,8})\]\s*$/.exec(l.trim()); return (m&&FB_HD[m[1]])?'<b class="fbh">'+esc(m[1])+'</b>':esc(l) }).join('<br>').replace(/(<\/b>)<br>/g,'$1') }
/* ── 수업 피드백 틀: 인사·마무리는 준비된 문장이 돌아가며 자동, 가운데만 강사가 메모 ── */
var FB_IN=['{반} {날짜} 수업 이야기를 전해 드립니다.','오늘 {반} 수업에서 아이들과 나눈 이야기입니다.','{날짜} {반} 수업, 이렇게 함께했습니다.','{반}의 {날짜} 수업을 정리해 보내 드립니다.'];
var FB_OUT=['다음 시간에는 오늘의 흐름을 이어 가겠습니다. 집에서 "오늘 어떤 질문이 재미있었어?" 하고 물어봐 주세요.','아이가 오늘 꺼낸 생각을 집에서도 한 번 더 들어 주시면 훨씬 단단해집니다.','다음 수업도 오늘처럼 이어 가겠습니다. 읽은 책 이야기를 가볍게 물어봐 주세요.','오늘 나눈 이야기를 저녁 식탁에서 한 번 더 꺼내 보셔도 좋겠습니다.'];
function fbHash(s){ var h=0,i; s=String(s||''); for(i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))>>>0 } return h }
function fbIntro(cls,day){ var nm=cname(cls)||'오늘', d=day?md(day):''; return FB_IN[fbHash((cls||'')+(day||''))%FB_IN.length].replace('{반}',nm).replace('{날짜}',d).replace(/\s+/g,' ').trim() }
function fbOutro(cls,day){ return FB_OUT[fbHash((day||'')+(cls||'')+'o')%FB_OUT.length] }
function fbParts(f){ function t(v){return (v||'').trim()} function g(k,h){ var v=f[k]?t(f[k].value):''; return v?'['+h+']\n'+v:'' } var a=[t(f.intro.value),g('ttl','책 제목'),g('book','책 소개'),g('mid','수업 진행'),g('lit','문해력 진도'),g('prep','준비물'),g('notice','전달사항')]; var o=t(f.outro.value); if(o) a.push('[정리]\n'+o); return a.filter(Boolean).join('\n\n') }
function fbLen(){ var f=document.getElementById('fFb'); if(!f) return 0; return fbParts(f).length }
function fbCountHtml(n){ var ok=n>=150&&n<=5000; return '전체 <b style="color:'+(ok?'#2B8A3E':'var(--warn)')+'">'+n+'</b>자 / 150~5,000자 · '+(n<150?'조금 더 써 주세요':(n>5000?'조금 줄여 주세요':'좋아요')) }
function fbCountUpd(){ var el=document.getElementById('fbCount'); if(el) el.innerHTML=fbCountHtml(fbLen()) }
function fbReIntro(){ var f=document.getElementById('fFb'); if(!f) return; var o=f.cls.options[f.cls.selectedIndex]; if(o&&o.getAttribute('data-day')) f.day.value=o.getAttribute('data-day'); f.intro.value=fbIntro(f.cls.value,f.day.value); fbCountUpd() }
function fbCheck(btn){ var f=document.getElementById('fFb'), out=document.getElementById('fbChkOut'); if(!f||!out) return;
 var txt=['ttl','book','mid','prep','notice','outro'].map(function(k){return f[k]&&f[k].value}).map(function(v){return (v||'').trim()}).filter(Boolean).join('\n'); if(txt.length<10){ out.innerHTML='<p class="sub">「수업 진행」을 먼저 적어 주세요.</p>'; return }
 btn.disabled=true; out.innerHTML='<p class="sub">맞춤법 확인 중…</p>';
 C.sb.functions.invoke('spellcheck',{body:{text:txt}}).then(function(r){ btn.disabled=false;
  var d=(r&&r.data)||{}; if((r&&r.error)||d.error){ out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>'; return }
  var is=(d.issues||[]).filter(function(x){ return x&&x.span&&fbHas(f,x.span) }); window.__fbIssues=is;
  if(!is.length){ out.innerHTML='<p class="sub" style="color:#2B8A3E">고칠 곳이 없어요. 깔끔합니다.</p>'; return }
  out.innerHTML='<p class="sub" style="margin:10px 0 4px">'+is.length+'곳이 눈에 띕니다. 눌러서 고치거나 그냥 두셔도 됩니다.</p><div class="list">'+is.map(function(x,i){
   return '<div id="fbci'+i+'" style="display:block;padding:9px 0;border-top:1px solid #eee"><span style="color:var(--warn);text-decoration:underline">'+esc(x.span)+'</span> → <b>'+esc(x.suggest||'')+'</b> <span class="sub">'+esc(x.type||'')+'</span><br><button type="button" class="sm" style="margin-top:5px" onclick="fbFix('+i+')">고치기</button></div>' }).join('')+'</div>';
 }).catch(function(){ btn.disabled=false; out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>' }) }
function fbHas(f,sp){ return ['ttl','book','mid','prep','notice','outro'].some(function(k){ return f[k]&&f[k].value.indexOf(sp)>=0 }) }
function fbFix(i){ var f=document.getElementById('fFb'), x=(window.__fbIssues||[])[i]; if(!f||!x) return;
 if(!fbHas(f,x.span)){ var el0=document.getElementById('fbci'+i); if(el0) el0.innerHTML='<span class="sub">이미 고쳐졌습니다</span>'; return }
 ['ttl','book','mid','prep','notice','outro'].some(function(k){ if(f[k]&&f[k].value.indexOf(x.span)>=0){ f[k].value=f[k].value.replace(x.span,x.suggest||x.span); return true } }); fbCountUpd();
 var el=document.getElementById('fbci'+i); if(el) el.innerHTML='<span class="sub" style="color:#2B8A3E">고쳤습니다 ✓</span>' }
/* ── 피드백 보내기: 미리보기 확인 팝업 + 15초 되돌리기(그 안엔 실제로 안 나감) ── */
function fbModal(p){ fbCloseModal();
 var ov=document.createElement('div'); ov.id='fbOv';
 ov.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(20,10,25,.5);display:flex;align-items:center;justify-content:center;padding:18px';
 ov.innerHTML='<div style="background:#fff;border-radius:16px;max-width:460px;width:100%;max-height:85vh;overflow:auto;padding:22px"><h3 style="margin:0 0 4px">이대로 보낼까요?</h3><p class="sub" style="margin:0 0 12px">'+esc(p.note||'보내면 이 반 학부모님께 알림이 갑니다. 보내기 전에 다시 한 번 읽어 주세요.')+'</p><div style="background:#f6f7f9;border-radius:12px;padding:14px;white-space:pre-wrap;line-height:1.65">'+esc(p.p_body)+'</div><button type="button" id="fbGoBtn" style="display:block;width:100%;margin-top:18px;min-height:68px;border:none;border-radius:16px;background:#2B8A3E;color:#fff;font:inherit;font-size:22px;font-weight:800;letter-spacing:.5px;box-shadow:0 8px 20px rgba(43,138,62,.35)">네, 보낼게요</button><button type="button" id="fbCancelBtn" style="display:block;width:100%;margin-top:10px;min-height:46px;border:none;border-radius:12px;background:#eee;color:#555;font:inherit;font-size:15px">다시 볼게요</button></div>';
 document.body.appendChild(ov);
 ov.addEventListener('click',function(e){ if(e.target===ov) fbCloseModal() });
 document.getElementById('fbCancelBtn').onclick=fbCloseModal;
 document.getElementById('fbGoBtn').onclick=function(){ fbCloseModal(); fbQueueSend(p) } }
function fbPvClose(){ var o=document.getElementById('fbPvOv'); if(o) o.remove() }
function fbPvOpen(key){ var g=key.split('|'), W=S.fbw2||S.fbw||{rows:[]}, r=(W.rows||[]).filter(function(x){return x.class_id===g[0]&&x.day===g[1]})[0]; if(!r) return;
 var L=(S.fblog||[]).filter(function(y){return y.class_id===g[0]&&String(y.day).slice(0,10)===String(g[1]).slice(0,10)})[0]; fbPvClose();
 var ov=document.createElement('div'); ov.id='fbPvOv'; ov.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(20,10,25,.5);display:flex;align-items:center;justify-content:center;padding:18px';
 ov.innerHTML='<div style="background:#fff;border-radius:16px;max-width:460px;width:100%;max-height:85vh;overflow:auto;padding:22px"><h3 style="margin:0 0 2px">보낸 피드백</h3><p class="sub" style="margin:0 0 12px">'+md(r.day)+' · '+esc(cname(r['class']))+(r.at?' · '+ago(r.at)+' 보냄 · 학부모 '+(r.sent||0)+'분':'')+'</p><div style="background:#f6f7f9;border-radius:12px;padding:14px;white-space:pre-wrap;line-height:1.65">'+(L&&L.body?esc(L.body):'<span class="sub">글을 불러오지 못했습니다. 잠시 후 다시 눌러 주세요.</span>')+'</div><button type="button" class="btn ghost" id="fbPvNo" style="margin-top:16px">닫기</button></div>';
 document.body.appendChild(ov); ov.addEventListener('click',function(e){ if(e.target===ov) fbPvClose() }); document.getElementById('fbPvNo').onclick=fbPvClose }
function fbCloseModal(){ var o=document.getElementById('fbOv'); if(o) o.remove() }
function fbQueueSend(p){ if(window.__fbPending) fbFlush(true);
 var bar=document.createElement('div'); bar.id='fbUndoBar';
 bar.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9997;background:#2E1B35;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:15px';
 bar.innerHTML='<span>피드백을 보냈어요 · <b id="fbCd">15</b>초 안에 되돌릴 수 있어요</span><button type="button" id="fbUndoBtn" style="background:#fff;color:#2E1B35;border:none;border-radius:9px;padding:9px 15px;font-weight:700;flex:none">되돌리기</button>';
 document.body.appendChild(bar);
 document.getElementById('fbUndoBtn').onclick=fbUndo;
 var n=15, iv=setInterval(function(){ n--; var c=document.getElementById('fbCd'); if(c)c.textContent=n; if(n<=0)clearInterval(iv) },1000);
 window.__fbPending={p:p,t:setTimeout(function(){ fbFlush() },15000),iv:iv};
 if(!window.__fbUnloadSet){ window.__fbUnloadSet=1;
  window.addEventListener('pagehide',function(){ fbFlush(true) });
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') fbFlush(true) }); } }
/* ── 보낸 피드백 고치기: 같은 반·같은 날짜로 다시 저장(알림은 다시 가지 않고, 학부모 화면에 「고쳐 씀」 표시) ── */
function fbEditable(x){ if(!x||!x.day||!x.class_id) return false; var a=new Date(String(x.day).slice(0,10)+'T00:00:00+09:00').getTime(), t=new Date(kst().day+'T00:00:00+09:00').getTime(); return (t-a)/864e5<=30 }
function fbEditClose(){ var o=document.getElementById('fbEditOv'); if(o) o.remove() }
function fbEditOpen(id){ var x=(S.fblog||[]).filter(function(y){return String(y.id)===String(id)})[0]; if(!x) return; fbEditClose();
 var ov=document.createElement('div'); ov.id='fbEditOv';
 ov.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(20,10,25,.5);display:flex;align-items:center;justify-content:center;padding:18px';
 ov.innerHTML='<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;max-height:88vh;overflow:auto;padding:22px"><h3 style="margin:0 0 2px">보낸 피드백 고치기</h3><p class="sub" style="margin:0 0 10px">'+md(x.day)+' · '+esc(cname(x['class']))+'</p>'+
  '<textarea id="fbEditTx" rows="14" style="width:100%;box-sizing:border-box;line-height:1.65"></textarea>'+
  '<p class="sub" id="fbEditCt" style="margin:6px 0 0"></p><button type="button" class="btn ghost" id="fbEditChk" style="margin-top:8px">맞춤법 확인</button><div id="fbEditOut"></div>'+
  '<p class="sub" style="margin:10px 0 0">저장하면 학부모 화면의 글이 바로 바뀌고 「고쳐 씀」이 표시됩니다. 알림은 다시 가지 않습니다.</p>'+
  '<div class="two" style="margin-top:14px"><button type="button" class="btn ghost" id="fbEditNo">닫기</button><button type="button" class="btn" id="fbEditGo">고쳐서 저장</button></div></div>';
 document.body.appendChild(ov);
 var tx=document.getElementById('fbEditTx'), ct=document.getElementById('fbEditCt'); tx.value=x.body||''; var mn=Math.max(10,Math.min(150,String(x.body||'').trim().length));
 function upd(){ var n=tx.value.trim().length, ok=n>=mn&&n<=5000; ct.innerHTML='전체 <b style="color:'+(ok?'#2B8A3E':'var(--warn)')+'">'+n+'</b>자 / '+mn+'~5,000자' }
 tx.oninput=upd; upd();
 ov.addEventListener('click',function(e){ if(e.target===ov) fbEditClose() });
 document.getElementById('fbEditNo').onclick=fbEditClose;
 document.getElementById('fbEditChk').onclick=function(){ var b=this, out=document.getElementById('fbEditOut'), t=tx.value.trim();
  if(t.length<10){ out.innerHTML='<p class="sub">글을 먼저 적어 주세요.</p>'; return }
  b.disabled=true; out.innerHTML='<p class="sub">맞춤법 확인 중…</p>';
  C.sb.functions.invoke('spellcheck',{body:{text:t}}).then(function(r){ b.disabled=false; var d=(r&&r.data)||{};
   if((r&&r.error)||d.error){ out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>'; return }
   var is=(d.issues||[]).filter(function(y){ return y&&y.span&&tx.value.indexOf(y.span)>=0 }); window.__fbeIssues=is;
   if(!is.length){ out.innerHTML='<p class="sub" style="color:#2B8A3E">고칠 곳이 없어요. 깔끔합니다.</p>'; return }
   out.innerHTML='<p class="sub" style="margin:10px 0 4px">'+is.length+'곳이 눈에 띕니다. 눌러서 고치거나 그냥 두셔도 됩니다.</p><div class="list">'+is.map(function(y,i){
    return '<div id="fbei'+i+'" style="display:block;padding:9px 0;border-top:1px solid #eee"><span style="color:var(--warn);text-decoration:underline">'+esc(y.span)+'</span> → <b>'+esc(y.suggest||'')+'</b> <span class="sub">'+esc(y.type||'')+'</span><br><button type="button" class="sm" style="margin-top:5px" data-fbei="'+i+'">고치기</button></div>' }).join('')+'</div>';
   Array.prototype.forEach.call(out.querySelectorAll('[data-fbei]'),function(bt){ bt.onclick=function(){ var i=+bt.dataset.fbei, y=window.__fbeIssues[i], el=document.getElementById('fbei'+i);
    if(!y||tx.value.indexOf(y.span)<0){ if(el) el.innerHTML='<span class="sub">이미 고쳐졌습니다</span>'; return }
    tx.value=tx.value.replace(y.span,y.suggest||y.span); upd(); if(el) el.innerHTML='<span class="sub" style="color:#2B8A3E">고쳤습니다 ✓</span>' } });
  }).catch(function(){ b.disabled=false; out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>' }) };
 document.getElementById('fbEditGo').onclick=function(){ var b=this, body=tx.value.trim();
  if(C.pv&&!C.pv.live){ toast('미리보기에서는 저장하지 않습니다'); return }
  if(body.length<mn){ toast('전체가 '+mn+'자 이상이 되도록 써 주세요.'); return }
  if(body.length>5000){ toast('전체 5,000자까지입니다. 조금 줄여 주세요.'); return }
  if(body===String(x.body||'').trim()){ toast('바뀐 곳이 없습니다'); return }
  b.disabled=true;
  rpc('feedback_post',{p_class:x.class_id,p_day:String(x.day).slice(0,10),p_body:body,p_kind:'피드백'}).then(function(){ fbEditClose(); toast('고쳤어요. 학부모 화면에 「고쳐 씀」으로 표시됩니다.'); S.fbFresh=0; render() }).catch(function(er){ b.disabled=false; toast('저장하지 못했습니다: '+((er&&er.message)||'다시 시도해 주세요')) }) }
}
function fbUndo(){ var q=window.__fbPending; if(!q) return; clearTimeout(q.t); clearInterval(q.iv); window.__fbPending=null; var b=document.getElementById('fbUndoBar'); if(b)b.remove(); toast('되돌렸어요. 학부모에게 보내지 않았습니다.') }
function fbFlush(silent){ var q=window.__fbPending; if(!q) return; clearTimeout(q.t); clearInterval(q.iv); window.__fbPending=null; var b=document.getElementById('fbUndoBar'); if(b)b.remove();
 (q.p.__m?rpc('feedback_month_post',q.p.__m):rpc('feedback_post',{p_class:q.p.p_class,p_day:q.p.p_day,p_body:q.p.p_body,p_kind:'피드백'})).then(function(r){ if(q.p.__m){ S.fbmPost=null; S.fbmLoading=''; S.fbFresh=0; S.fbwFresh=0; loadFbm().then(function(){ if(!silent){ toast(r&&r.new?(r.sent?'학부모 '+r.sent+'분께 전송됐어요':'전송했어요 (가입한 학부모가 아직 없어요)'):'고쳐서 저장했어요'); render() } }); return } if(!silent){ toast(r&&r.new?(r.sent?'학부모 '+r.sent+'분께 전송됐어요':'전송했어요 (가입한 학부모가 아직 없어요)'):'전송했어요'); S.fbFresh=0; render() } }).catch(function(x){ toast('전송 실패: '+((x&&x.message)||'다시 시도해 주세요')) }) }
/* ── 월간 피드백(2027-01-01부터 · 그 전에는 원장님 시험용 스위치로만 열림) ── */
function fbMonthly(){ if(kst().day>='2027-01-01') return true; try{ return C.role==='admin'&&!C.pv&&localStorage.getItem('js_fbm_test')==='1' }catch(x){ return false } }
function fbmCur(){ var c=kst().day.slice(0,7); return c<'2027-01'?'2027-01':c }
function fbmPrevOk(){ var d=new Date(Date.now()+9*3600e3); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth()-1); var p=d.toISOString().slice(0,7); return p>='2027-01'?p:'' }
function fbmMonth(){ return S.fbmMo||fbmCur() }
function fbmMoName(m){ return (+String(m).slice(5,7))+'월' }
function loadFbm(){ return rpc('feedback_month_status',{p_month:fbmMonth()}).then(function(d){ d=d||{rows:[]}; if(C.pv&&C.pv.live&&Array.isArray(d.rows)){ var nm=String(C.pv.name).replace(/\s/g,''); d=Object.assign({},d,{rows:d.rows.filter(function(x){ return String(x.teacher||'').replace(/\s/g,'')===nm })}) } S.fbm=d }).catch(function(){ S.fbm=S.fbm||{rows:[]} }) }
function fbmLabel(s){ var dup={}; (s||[]).forEach(function(x){ dup[x.name]=(dup[x.name]||0)+1 }); return function(x){ return esc(x.name)+(dup[x.name]>1&&x.year?'('+x.year+')':'') } }
function fbmStuHtml(s){ return '<div class="fbms" data-sid="'+esc(s.id)+'"><div class="row"><b>'+esc(s.name)+'</b><button type="button" class="sm" onclick="fbmDel(this)">빼기</button></div>'+
 '<label class="l">학생이 만든 질문</label><textarea name="q" rows="2" maxlength="1000" placeholder="학생이 수업에서 만든 질문을 그대로 적어 주세요.">'+esc(s.question||'')+'</textarea>'+
 '<label class="l">말한 내용</label><textarea name="said" rows="3" maxlength="2000" placeholder="그 질문에 대해 학생이 한 말, 생각을 적어 주세요.">'+esc(s.said||'')+'</textarea>'+
 '<button type="button" class="btn ghost" style="margin-top:8px" onclick="fbmComment(this)">코멘트 만들기</button><p class="sub fbmn" style="margin:4px 0 0"></p>'+
 '<label class="l">선생님 코멘트</label><textarea name="cm" rows="3" maxlength="1500" placeholder="비워 두면 코멘트 없이 질문과 말한 내용만 갑니다.">'+esc(s.comment||'')+'</textarea></div>' }
function fbmAddStu(){ var sel=document.getElementById('fbmRos'); if(!sel||!sel.value){ toast('고를 학생이 없습니다'); return }
 var o=sel.options[sel.selectedIndex], box=document.getElementById('fbmStus'); box.insertAdjacentHTML('beforeend',fbmStuHtml({id:sel.value,name:o.getAttribute('data-n')||o.textContent})); o.remove(); var b=box.lastElementChild; if(b){ var q=b.querySelector('textarea'); if(q) q.focus() } }
function fbmDel(btn){ var b=btn.closest('.fbms'), sel=document.getElementById('fbmRos'); if(!b) return; if(sel){ var o=document.createElement('option'); o.value=b.dataset.sid; o.textContent=b.querySelector('b').textContent; o.setAttribute('data-n',o.textContent); sel.appendChild(o) } b.remove() }
function fbmAi(body,ok,fail){ C.sb.functions.invoke('fb-ai',{body:body}).then(function(r){ var d=(r&&r.data)||{}; if((r&&r.error)||d.error){ fail(); return } ok(d) }).catch(fail) }
function fbmBook(btn){ var f=document.getElementById('fFbm'); if(!f) return; var t=(f.ttl.value||'').trim(), n=document.getElementById('fbmBookNote'); if(!t){ toast('책 제목을 먼저 적어 주세요.'); f.ttl.focus(); return }
 btn.disabled=true; n.textContent='책 소개를 만드는 중…';
 fbmAi({mode:'book',title:t,author:f.bauth.value,publisher:f.pub.value},function(d){ btn.disabled=false; if(d.unsure||!d.intro){ n.textContent='이 책은 확실한 소개를 만들지 못했습니다. 직접 적어 주세요.'; return } f.intro.value=d.intro; n.textContent='자동으로 채운 소개입니다. 읽어 보고 고쳐 주세요.' },function(){ btn.disabled=false; n.textContent='소개를 만들지 못했습니다. 잠시 후 다시 눌러 주세요.' }) }
function fbmComment(btn){ var b=btn.closest('.fbms'); if(!b) return; var q=(b.querySelector('[name=q]').value||'').trim(), s=(b.querySelector('[name=said]').value||'').trim(), n=b.querySelector('.fbmn'); if(!q&&!s){ toast('질문이나 말한 내용을 먼저 적어 주세요.'); return }
 btn.disabled=true; n.textContent='코멘트를 만드는 중…';
 fbmAi({mode:'comment',name:b.querySelector('b').textContent,question:q,said:s},function(d){ btn.disabled=false; if(!d.comment){ n.textContent='코멘트를 만들지 못했습니다. 직접 적어 주세요.'; return } b.querySelector('[name=cm]').value=d.comment; n.textContent='적어 주신 질문과 말한 내용만으로 만들었습니다. 고친 뒤 보내 주세요.' },function(){ btn.disabled=false; n.textContent='코멘트를 만들지 못했습니다. 잠시 후 다시 눌러 주세요.' }) }
function fbmFields(f){ return Array.prototype.slice.call(f.querySelectorAll('input[name=ttl],input[name=bauth],input[name=pub],textarea')) }
function fbmCheck(btn){ var f=document.getElementById('fFbm'), out=document.getElementById('fbmChkOut'); if(!f||!out) return;
 var txt=fbmFields(f).map(function(e){return (e.value||'').trim()}).filter(Boolean).join('\n'); if(txt.length<10){ out.innerHTML='<p class="sub">글을 먼저 적어 주세요.</p>'; return }
 if(txt.length>4000) txt=txt.slice(0,4000);
 btn.disabled=true; out.innerHTML='<p class="sub">맞춤법 확인 중…</p>';
 C.sb.functions.invoke('spellcheck',{body:{text:txt}}).then(function(r){ btn.disabled=false; var d=(r&&r.data)||{}; if((r&&r.error)||d.error){ out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>'; return }
  var is=(d.issues||[]).filter(function(x){ return x&&x.span&&fbmFields(f).some(function(e){ return e.value.indexOf(x.span)>=0 }) }); window.__fbmIssues=is;
  if(!is.length){ out.innerHTML='<p class="sub" style="color:#2B8A3E">고칠 곳이 없어요. 깔끔합니다.</p>'; return }
  out.innerHTML='<p class="sub" style="margin:10px 0 4px">'+is.length+'곳이 눈에 띕니다. 눌러서 고치거나 그냥 두셔도 됩니다.</p><div class="list">'+is.map(function(x,i){ return '<div id="fbmci'+i+'" style="display:block;padding:9px 0;border-top:1px solid #eee"><span style="color:var(--warn);text-decoration:underline">'+esc(x.span)+'</span> → <b>'+esc(x.suggest||'')+'</b> <span class="sub">'+esc(x.type||'')+'</span><br><button type="button" class="sm" style="margin-top:5px" onclick="fbmFix('+i+')">고치기</button></div>' }).join('')+'</div>';
 }).catch(function(){ btn.disabled=false; out.innerHTML='<p class="sub">검사를 못 했습니다. 잠시 후 다시 눌러 주세요.</p>' }) }
function fbmFix(i){ var f=document.getElementById('fFbm'), x=(window.__fbmIssues||[])[i], el=document.getElementById('fbmci'+i); if(!f||!x) return;
 var hit=fbmFields(f).filter(function(e){ return e.value.indexOf(x.span)>=0 })[0]; if(!hit){ if(el) el.innerHTML='<span class="sub">이미 고쳐졌습니다</span>'; return }
 hit.value=hit.value.replace(x.span,x.suggest||x.span); if(el) el.innerHTML='<span class="sub" style="color:#2B8A3E">고쳤습니다 ✓</span>' }
function fbmPreview(m){ var a=[], bk=[m.title,m.author,m.pub].filter(Boolean).join(' · ');
 a.push('[이달의 책]\n'+bk+(m.intro?'\n'+m.intro:'')); a.push('[우리 반 이야기]\n'+m.common); if(m.notice) a.push('[전달사항]\n'+m.notice); if(m.outro) a.push('[정리]\n'+m.outro);
 var st=(m.students||[]).map(function(s){ return '▶ '+s.name+(s.question?'\n질문: '+s.question:'')+(s.said?'\n말한 내용: '+s.said:'')+(s.comment?'\n선생님 코멘트: '+s.comment:'') });
 if(st.length) a.push('── 학생별 이야기 (그 학생 학부모님께만 갑니다) ──\n'+st.join('\n\n')); return a.join('\n\n') }
function fbmSubmit(f){ if(C.pv&&!C.pv.live){ toast('미리보기에서는 보내지 않습니다'); return }
 function t(el){ return el?(el.value||'').trim():'' }
 if(!t(f.ttl)){ toast('「책 제목」을 적어 주세요.'); f.ttl.focus(); return }
 if(t(f.common).length<40){ toast('「반 공통 이야기」를 40자 이상 적어 주세요.'); f.common.focus(); return }
 var st=[], bad='', pv=[]; Array.prototype.forEach.call(f.querySelectorAll('.fbms'),function(b){ var nm=b.querySelector('b').textContent, q=t(b.querySelector('[name=q]')), s=t(b.querySelector('[name=said]')), c=t(b.querySelector('[name=cm]')); if(!q&&!s){ bad=nm; return } st.push({id:b.dataset.sid,question:q,said:s,comment:c}); pv.push({name:nm,question:q,said:s,comment:c}) });
 if(bad){ toast(bad+' 학생의 「질문」이나 「말한 내용」을 적어 주세요.'); return }
 var m={p_class:f.cls.value,p_month:f.mo.value,p_title:t(f.ttl),p_book_author:t(f.bauth),p_publisher:t(f.pub),p_intro:t(f.intro),p_common:t(f.common),p_notice:t(f.notice),p_outro:t(f.outro),p_students:st};
 fbModal({p_body:fbmPreview({title:m.p_title,author:m.p_book_author,pub:m.p_publisher,intro:m.p_intro,common:m.p_common,notice:m.p_notice,outro:m.p_outro,students:pv}),note:'보내면 이 반 학부모님께 알림이 갑니다. 학생별 이야기는 그 학생 학부모님께만 보입니다.',__m:m}) }
function fbmLoad(cls){ var mo=fbmMonth(), key=cls+'|'+mo; if(S.fbmLoading===key) return; S.fbmLoading=key;
 Promise.all([rpc('feedback_month_get',{p_class:cls,p_month:mo}).catch(function(){return null}),rpc('feedback_month_roster',{p_class:cls}).catch(function(){return []})]).then(function(r){ S.fbmPost={key:key,data:r[0]}; S.fbmRos=S.fbmRos||{}; S.fbmRos[cls]=r[1]||[]; S.fbmLoading=''; if(S.tab==='fb') render() }) }
function fbmPick(v){ S.fbmCls=v; S.fbmPost=null; S.fbmLoading=''; render() }
function vFbm(){
 var h='<h2>월간 피드백</h2>', W=S.fbm;
 if(!W) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var R=(W.rows||[]), mo=W.month||fbmMonth();
 if(!R.length) return h+'<div class="card"><p class="sub">이번 달 맡은 정규반이 없습니다.</p></div>';
 var cur=S.fbmCls&&R.some(function(x){return x.class_id===S.fbmCls})?S.fbmCls:(R.filter(function(x){return x.state!=='완료'})[0]||R[0]).class_id; S.fbmCls=cur;
 var row=R.filter(function(x){return x.class_id===cur})[0], key=cur+'|'+mo;
 var ready=S.fbmPost&&S.fbmPost.key===key; if(!ready) fbmLoad(cur);
 var P=ready?S.fbmPost.data:null, ros=(S.fbmRos&&S.fbmRos[cur])||[], used={}; ((P&&P.students)||[]).forEach(function(s){ used[s.id]=1 });
 var lab=fbmLabel(ros);
 h+='<div class="card"><h3>'+fbmMoName(mo)+' 수업 이야기 보내기</h3><p class="sub" style="margin:2px 0 10px">반 전체에게 가는 글과, 학생별 이야기를 한 번에 보냅니다. 한 달에 한 번이며, 보낸 뒤에도 고쳐 저장할 수 있습니다.</p>'+
  '<label class="l">반</label><select id="fbmClass" onchange="fbmPick(this.value)">'+R.map(function(x){ return '<option value="'+esc(x.class_id)+'"'+(x.class_id===cur?' selected':'')+'>'+WD[x.weekday]+' '+esc(String(x.starts||'').slice(0,5))+' · '+esc(cname(x['class']))+(C.role==='admin'&&x.teacher?' ('+esc(x.teacher)+')':'')+' — '+(x.state==='완료'?'보냄':(x.state==='예정'?md(x.deadline)+'까지':x.state))+'</option>' }).join('')+'</select>';
 if(!ready) return h+'<p class="sub" style="margin-top:12px">불러오는 중…</p></div>';
 var outro=(P&&P.outro!=null)?P.outro:FB_OUT[fbHash(cur+mo)%FB_OUT.length];
 h+='<form id="fFbm"><input type="hidden" name="mo" value="'+esc(mo)+'">'+
  '<select name="cls" style="display:none"><option value="'+esc(cur)+'" selected></option></select>'+
  '<div class="fbmbox"><b class="fbmh">① 반 전체에게 가는 글 <span class="tag">학부모 모두</span></b>'+
  '<label class="l">이달의 책 <span class="sub">제목 · 필수</span></label><input name="ttl" maxlength="200" value="'+esc(P?P.book_title:'')+'" placeholder="예) 나는 고양이야!">'+
  '<label class="l">작가</label><input name="bauth" maxlength="100" value="'+esc(P?P.book_author:'')+'" placeholder="예) 작가 이름">'+
  '<label class="l">출판사</label><input name="pub" maxlength="100" value="'+esc(P?P.book_publisher:'')+'" placeholder="예) 출판사 이름">'+
  '<button type="button" class="btn ghost" style="margin-top:10px" onclick="fbmBook(this)">소개 채우기</button>'+
  '<label class="l">책 소개 <span class="sub">고칠 수 있어요</span></label><textarea name="intro" rows="3" maxlength="600">'+esc(P?P.book_intro:'')+'</textarea><p class="sub" id="fbmBookNote" style="margin:2px 0 0"></p></div>'+
  '<label class="l">반 공통 이야기 <span class="sub">이달 수업의 흐름, 함께 나눈 이야기 · 필수 40자 이상</span></label><textarea name="common" rows="7" maxlength="4000" placeholder="이달 수업에서 있었던 일, 아이들이 나눈 생각을 적어 주세요.">'+esc(P?P.common_body:'')+'</textarea>'+
  '<label class="l">전달사항 <span class="sub">없으면 비워 두세요</span></label><textarea name="notice" rows="3" maxlength="1500" placeholder="준비물, 다음 달 안내 등">'+esc(P?P.notice:'')+'</textarea>'+
  '<label class="l">정리 <span class="sub">자동 · 고칠 수 있어요</span></label><textarea name="outro" rows="3" maxlength="500">'+esc(outro)+'</textarea>'+
  '<div class="fbmbox" style="margin-top:14px"><b class="fbmh">② 학생별 이야기 <span class="tag g">그 학생 학부모에게만</span></b><p class="sub" style="margin:2px 0 0">적지 않은 학생은 ①만 받습니다.</p><div id="fbmStus">'+((P&&P.students)||[]).map(fbmStuHtml).join('')+'</div>'+
  '<div class="two" style="margin-top:10px"><select id="fbmRos">'+ros.filter(function(s){return !used[s.id]}).map(function(s){ return '<option value="'+esc(s.id)+'" data-n="'+esc(s.name)+'">'+lab(s)+'</option>' }).join('')+'</select><button type="button" class="btn ghost" onclick="fbmAddStu()">+ 학생 더하기</button></div></div>'+
  '<button type="button" class="btn ghost" style="margin-top:12px" onclick="fbmCheck(this)">맞춤법 확인</button><div id="fbmChkOut"></div>'+
  '<p class="sub" style="margin:8px 0 0">'+(row&&row.state==='완료'?'이미 보낸 글입니다. 고쳐 저장하면 학부모 화면의 글이 바뀝니다.(처음 적은 학생의 학부모님께만 새 알림이 갑니다)':'보내면 이 반 학부모님께 알림이 갑니다. 마감은 '+(row?md(row.deadline):'')+'입니다.')+'</p>'+
  '<div class="two" style="margin-top:14px"><button class="btn">'+(row&&row.state==='완료'?'고쳐서 저장':'피드백 보내기')+'</button></div></form></div>';
 return h+tip('월 1회 반 단위로 보냅니다. 마감은 그 반의 마지막 수업일 다음 날이며, 마감이 지나도 안 나가면 담당 선생님께 경고가 갑니다.');
}
function fbmPvClose(){ var o=document.getElementById('fbPvOv'); if(o) o.remove() }
function fbmPvOpen(cls){ var mo=fbmMonth(); fbPvClose();
 rpc('feedback_month_get',{p_class:cls,p_month:mo}).then(function(d){ if(!d){ toast('글을 찾지 못했습니다'); return }
  var txt=fbmPreview({title:d.book_title,author:d.book_author,pub:d.book_publisher,intro:d.book_intro,common:d.common_body,notice:d.notice,outro:d.outro,students:d.students});
  var ov=document.createElement('div'); ov.id='fbPvOv'; ov.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(20,10,25,.5);display:flex;align-items:center;justify-content:center;padding:18px';
  ov.innerHTML='<div style="background:#fff;border-radius:16px;max-width:460px;width:100%;max-height:85vh;overflow:auto;padding:22px"><h3 style="margin:0 0 2px">보낸 월간 피드백</h3><p class="sub" style="margin:0 0 12px">'+fbmMoName(mo)+' · '+esc(cname(d.class_name))+' · '+ago(d.created_at)+' 보냄 · 학부모 '+(d.sent||0)+'분</p><div style="background:#f6f7f9;border-radius:12px;padding:14px;white-space:pre-wrap;line-height:1.65">'+esc(txt)+'</div><button type="button" class="btn ghost" id="fbPvNo" style="margin-top:16px">닫기</button></div>';
  document.body.appendChild(ov); ov.addEventListener('click',function(e){ if(e.target===ov) fbPvClose() }); document.getElementById('fbPvNo').onclick=fbPvClose
 }).catch(function(){ toast('글을 불러오지 못했습니다') }) }
function fbmState(x){ if(x.state==='완료') return '<a class="tag ok" role="button" data-fbmpv="'+esc(x.class_id)+'" style="cursor:pointer;text-decoration:none">보냄 ›</a>'; if(x.state==='안 나감') return '<span class="tag warn">안 나감</span>'; return '<span class="tag">'+md(x.deadline)+'까지</span>' }
function vFbwm(){
 var W=S.fbm, h='<h2>월간 피드백 현황</h2>';
 if(!W) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var R=W.rows||[], mo=W.month||fbmMonth(), c={'완료':0,'안 나감':0,'예정':0}; R.forEach(function(x){ c[x.state]=(c[x.state]||0)+1 });
 var pv=fbmPrevOk(); h+='<div class="seg" style="margin:0 0 12px">'+(pv?'<button class="sm'+(mo===pv?' on':'')+'" data-fbmmo="'+pv+'">'+fbmMoName(pv)+'</button>':'')+'<button class="sm'+(mo===fbmCur()?' on':'')+'" data-fbmmo="'+fbmCur()+'">'+fbmMoName(fbmCur())+'</button></div>';
 h+='<p class="sub" style="margin:-4px 0 12px">'+fbmMoName(mo)+' · 정규반 '+R.length+'개 · 마감은 반의 마지막 수업일 다음 날</p>';
 h+='<div class="grid2 k4"><div class="kpi"><b style="color:var(--warn)">'+c['안 나감']+'</b><span>안 나감</span></div><div class="kpi"><b>'+c['완료']+'</b><span>보냄</span></div><div class="kpi"><b>'+c['예정']+'</b><span>마감 전</span></div></div>';
 var miss=R.filter(function(x){return x.state==='안 나감'});
 if(miss.length){ var T={}; miss.forEach(function(x){ var k=x.teacher||'담당 미정'; (T[k]=T[k]||[]).push(x) });
  h+='<div class="card fbwarn" style="cursor:default"><b>⚠️ 월간 피드백이 안 나간 반 '+miss.length+'개</b><div class="list" style="margin-top:8px">'+Object.keys(T).map(function(k){ return '<div><span><b>'+esc(k)+' 선생님</b><br><span class="sub">'+T[k].map(function(x){return '<a class="fbgo" role="button" data-fbmgo="'+esc(x.class_id)+'">'+esc(cname(x['class']))+' ›</a>'}).join('<br>')+'</span></span><span class="tag warn">'+T[k].length+'</span></div>' }).join('')+'</div></div>' }
 [1,2,3,4,5,6,0].forEach(function(wd){ var D=R.filter(function(x){return x.weekday===wd}); if(!D.length) return;
  h+='<div class="card"><h3>'+WD[wd]+'요일</h3><div class="list">'+D.map(function(x){ return '<div><span>'+esc(String(x.starts||'').slice(0,5))+' '+esc(cname(x['class']))+'<br><span class="sub">'+esc(x.teacher||'')+' · 재원 '+x.n+'명'+(x.at?' · '+ago(x.at)+' 보냄 · 학부모 '+(x.sent||0)+'분':'')+'</span></span>'+fbmState(x)+'</div>' }).join('')+'</div></div>' });
 return h+tip('월간 피드백은 반마다 한 달에 한 번 나갑니다. 마감(마지막 수업일 다음 날)이 지나도 안 나간 반만 「안 나감」으로 바뀝니다. 보냄 ›을 누르면 보낸 글을 볼 수 있습니다.');
}
function fbmParentHtml(M){ var seen=fbSeenAt(); return (M||[]).map(function(x){ var nw=String(x.at)>seen;
 function para(t){ return esc(t).replace(/\n/g,'<br>') }
 var h='<div class="card fb'+(nw?' new':'')+'"><div class="row"><p class="sub" style="margin:0">'+fbmMoName(x.month)+' 수업 이야기</p>'+(nw?'<span class="tag y">새 피드백</span>':'')+'</div><h3 style="margin:6px 0 10px">'+esc(cname(x['class']))+'</h3>';
 h+='<b class="fbh">이달의 책</b><p class="fbt">'+esc([x.book_title,x.book_author,x.book_publisher].filter(Boolean).join(' · '))+(x.book_intro?'<br>'+para(x.book_intro):'')+'</p>';
 h+='<b class="fbh">우리 반 이야기</b><p class="fbt">'+para(x.common)+'</p>';
 if(x.notice) h+='<b class="fbh">전달사항</b><p class="fbt">'+para(x.notice)+'</p>';
 if(x.outro) h+='<b class="fbh">정리</b><p class="fbt">'+para(x.outro)+'</p>';
 (x.mine||[]).forEach(function(s){ h+='<div class="fbmine"><b class="fbh" style="margin-top:0">우리 아이 이야기 · '+esc(s.name)+'</b><p class="sub" style="margin:0 0 6px">이 글은 우리 아이 학부모님께만 보입니다.</p>'+(s.question?'<p class="fbt"><b>질문</b> '+para(s.question)+'</p>':'')+(s.said?'<p class="fbt"><b>말한 내용</b> '+para(s.said)+'</p>':'')+(s.comment?'<p class="fbt"><b>선생님 코멘트</b> '+para(s.comment)+'</p>':'')+'</div>' });
 return h+'<p class="sub" style="margin:12px 0 0">'+esc(x.teacher||'')+' 선생님'+(x.edited?' · 고쳐 씀':'')+'</p></div>' }).join('') }
function vFb(){ if(C.role!=='parent'&&fbMonthly()) return vFbm(); return vFbOld() }
function vFbw(){ return fbMonthly()?vFbwm():vFbwOld() }
function vFbOld(){
 var h='<h2>수업 피드백</h2>';
 if(C.role==='parent'){
  var L=S.myfb||[], seen=fbSeenAt();
  var M=S.myfbm||[]; if(!L.length&&!M.length) return h+'<div class="card"><p class="sub">아직 도착한 피드백이 없습니다. 선생님이 수업을 마치고 그날의 이야기를 보내 드리면 여기에 쌓입니다.</p></div>';
  return h+fbmParentHtml(M)+L.map(function(x){ return '<div class="card fb'+(String(x.at)>seen?' new':'')+'"><div class="row"><p class="sub" style="margin:0">'+md(x.day)+' · '+esc(x.child)+'</p>'+(String(x.at)>seen?'<span class="tag y">'+(x.makeup?'보강 수업 · 새 피드백':'새 피드백')+'</span>':(x.makeup?'<span class="tag">보강 수업</span>':''))+'</div>'+
    '<h3 style="margin:6px 0 10px">'+(x.makeup?'보강 수업':esc(cname(x['class'])))+'</h3><p class="fbt">'+fbBody(x.body)+'</p><p class="sub" style="margin:12px 0 0">'+esc(x.teacher||'')+' 선생님'+(x.edited?' · 고쳐 씀':'')+'</p></div>' }).join('')+
   tip('피드백은 수업이 끝난 뒤 담임 선생님이 반 전체에 보내 드립니다. 지난 피드백도 여기에 계속 남아 있습니다.');
 }
 var W=S.fbw||{rows:[]}, R=(W.rows||[]).slice();
 if(S.fbPick&&!R.some(function(x){return x.class_id===S.fbPick.class_id&&x.day===S.fbPick.day})) R.push(S.fbPick);
 if(!S.fbw) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var miss=R.filter(function(x){return x.state==='안 나감'}), td=kst().day;
 var pick=(S.fbPick&&R.filter(function(x){return x.class_id===S.fbPick.class_id&&x.day===S.fbPick.day})[0])||miss[0]||R.filter(function(x){return x.day===td&&x.state!=='휴강'})[0]||R.filter(function(x){return x.state==='예정'})[0]||R.filter(function(x){return x.state!=='도입 전'&&x.state!=='휴강'})[0]||R[0];
 if(miss.length) h+='<div class="card fbwarn" style="cursor:default"><b>⚠️ 아직 안 나간 피드백 '+miss.length+'개</b><span>'+miss.map(function(x){return esc(cname(x['class']))+' '+md(x.day)}).join(' · ')+'</span></div>';
 var pc=pick?pick.class_id:'', pdd=pick?pick.day:td, iv=fbIntro(pc,pdd), ov=fbOutro(pc,pdd), n0=[iv,ov].filter(Boolean).join('\n\n').length;
 h+='<div class="card"><h3>오늘 수업 피드백 보내기</h3><p class="sub" style="margin:2px 0 10px">책 제목과 수업 진행만 적으면 인사와 정리는 자동으로 채워집니다. 나머지 칸은 비워도 됩니다. 고치고 싶은 곳만 다듬어 주세요.</p>'+(R.length?'<form id="fFb">'+
  '<label class="l">반</label><select name="cls" id="fbClass" onchange="fbReIntro()">'+R.map(function(x){ return '<option value="'+esc(x.class_id)+'" data-day="'+esc(x.day)+'"'+(pick&&x.class_id===pick.class_id&&x.day===pick.day?' selected':'')+'>'+WD[x.weekday]+' '+esc(String(x.starts||'').slice(0,5))+' · '+esc(cname(x['class']))+(C.role==='admin'&&x.teacher?' ('+esc(x.teacher)+')':'')+' — '+(x.state==='완료'?'보냄':x.state)+'</option>' }).join('')+'</select>'+
  '<label class="l">수업 날짜</label><input type="date" name="day" id="fbDay" value="'+esc(pdd)+'" max="'+td+'" onchange="fbReIntro()">'+
  '<label class="l">인사 <span class="sub">자동 · 고칠 수 있어요</span></label><textarea name="intro" rows="2" oninput="fbCountUpd()">'+esc(iv)+'</textarea>'+
  '<label class="l">책 제목 <span class="sub">책·영화·주제 · 필수</span></label><input name="ttl" maxlength="120" oninput="fbCountUpd()" placeholder="예) 「나는 고양이야!」 · 글 ○○ / 그림 ○○">'+
  '<label class="l">책 소개 <span class="sub">선택</span></label><textarea name="book" rows="3" oninput="fbCountUpd()" placeholder="어떤 이야기인지, 오늘 눈여겨본 점을 적어 주세요."></textarea>'+
  '<label class="l">수업 진행 · 토론 <span class="sub">필수</span></label><textarea name="mid" rows="6" oninput="fbCountUpd()" placeholder="진행한 활동, 던진 질문, 아이들의 말과 생각을 적어 주세요."></textarea>'+
  '<label class="l">문해력 진도 <span class="sub">선택</span></label><textarea name="lit" rows="2" oninput="fbCountUpd()" placeholder="예) ○○) 수능독해 18과"></textarea>'+
  '<label class="l">준비물 <span class="sub">없으면 비워 두세요</span></label><textarea name="prep" rows="2" oninput="fbCountUpd()" placeholder="예) 연필, 지우개를 챙겨 오도록 알려 주세요."></textarea>'+
  '<label class="l">전달사항 <span class="sub">없으면 비워 두세요</span></label><textarea name="notice" rows="3" oninput="fbCountUpd()" placeholder="예) 독서와 자기주도 수업 안내를 적어 주세요."></textarea>'+
  '<label class="l">정리 <span class="sub">자동 · 고칠 수 있어요</span></label><textarea name="outro" rows="3" oninput="fbCountUpd()">'+esc(ov)+'</textarea>'+
  '<button type="button" class="btn ghost" id="fbChkBtn" style="margin-top:10px" onclick="fbCheck(this)">맞춤법 확인</button><div id="fbChkOut"></div>'+
  '<p class="sub" id="fbCount" style="margin:8px 0 0">'+fbCountHtml(n0)+'</p>'+
  '<p class="sub" style="margin:4px 0 0">보내면 이 반 학부모님께 한 번에 알림이 갑니다. 원장님 기록에도 함께 쌓입니다.</p>'+
  '<div class="two" style="margin-top:14px"><button class="btn">피드백 보내기</button><button type="button" class="btn ghost" data-fbskip="1">이 날 휴강으로 표시</button></div></form>':'<p class="sub">이번 주 맡은 정규반이 없습니다.</p>')+'</div>';
 if(R.length) h+='<div class="card"><h3>이번 주 '+(C.role==='admin'?'전체 반':'내 반')+'</h3><div class="list">'+R.map(function(x){ return '<div><span>'+WD[x.weekday]+' '+md(x.day)+' · '+esc(cname(x['class']))+'</span>'+fbState(x.state,x)+'</div>' }).join('')+'</div></div>';
 var G=S.fblog||[];
 h+='<div class="card"><h3>보낸 피드백</h3>'+(G.length?G.filter(function(x){return x.kind==='피드백'}).slice(0,30).map(function(x){ return '<div class="fbi"><p class="sub" style="margin:0">'+md(x.day)+' · '+esc(cname(x['class']))+' · '+esc(x.author||'')+' · 학부모 '+(x.sent||0)+'분</p><p class="fbt">'+fbBody(x.body)+'</p>'+(fbEditable(x)?'<button type="button" class="sm" style="margin-top:8px" data-fbedit="'+esc(x.id)+'">고치기</button>':'')+'</div>' }).join(''):'<p class="sub">아직 보낸 피드백이 없습니다.</p>')+'</div>';
 return h;
}
function vFbwOld(){
 var W=S.fbw2||S.fbw, off=S.fbwk||0, h='<h2>피드백 현황</h2>';
 if(!W) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var R=W.rows||[], c={'완료':0,'안 나감':0,'예정':0,'휴강':0}; R.forEach(function(x){ c[x.state]=(c[x.state]||0)+1 });
 var mon=W.monday, sun=new Date(mon+'T00:00:00Z'); sun.setUTCDate(sun.getUTCDate()+6);
 h+='<div class="seg" style="margin:0 0 12px"><button class="sm" data-fbwk="-1">‹ 지난주</button><button class="sm'+(off===0?' on':'')+'" data-fbwk="0">이번 주</button><button class="sm" data-fbwk="1">다음 주 ›</button></div>';
 h+='<p class="sub" style="margin:-4px 0 12px">'+md(mon)+'(월) – '+md(sun.toISOString().slice(0,10))+'(일) · 정규반 '+R.length+'개</p>';
 h+='<div class="grid2 k4"><div class="kpi"><b style="color:var(--warn)">'+c['안 나감']+'</b><span>안 나감</span></div><div class="kpi"><b>'+c['완료']+'</b><span>보냄</span></div><div class="kpi"><b>'+c['예정']+'</b><span>수업 전</span></div><div class="kpi"><b>'+c['휴강']+'</b><span>휴강</span></div></div>';
 var miss=R.filter(function(x){return x.state==='안 나감'});
 if(miss.length){ var T={}; miss.forEach(function(x){ var k=x.teacher||'담당 미정'; (T[k]=T[k]||[]).push(x) });
  h+='<div class="card fbwarn" style="cursor:default"><b>⚠️ 피드백이 안 나간 반 '+miss.length+'개</b><div class="list" style="margin-top:8px">'+Object.keys(T).map(function(k){ return '<div><span><b>'+esc(k)+' 선생님</b><br><span class="sub">'+T[k].map(function(x){return '<a class="fbgo" role="button" data-fbgo="'+esc(x.class_id)+'|'+esc(x.day)+'">'+WD[x.weekday]+' '+md(x.day)+' '+esc(cname(x['class']))+' ›</a>'}).join('<br>')+'</span></span><span class="tag warn">'+T[k].length+'</span></div>' }).join('')+'</div></div>' }
 else if(R.length&&c['예정']<R.length) h+='<div class="card hl"><p class="sub">이번 주</p><h3 style="margin:4px 0 0">빠진 피드백이 없습니다</h3></div>';
 [1,2,3,4,5,6,0].forEach(function(wd){ var D=R.filter(function(x){return x.weekday===wd}); if(!D.length) return;
  h+='<div class="card"><h3>'+WD[wd]+'요일 · '+md(D[0].day)+'</h3><div class="list">'+D.map(function(x){ return '<div><span>'+esc(String(x.starts||'').slice(0,5))+' '+esc(cname(x['class']))+'<br><span class="sub">'+esc(x.teacher||'')+' · 재원 '+x.n+'명'+(x.at?' · '+ago(x.at)+' 보냄 · 학부모 '+(x.sent||0)+'분':'')+'</span></span>'+fbState(x.state,x)+'</div>' }).join('')+'</div></div>' });
 return h+tip('수업이 끝나고 2시간이 지나도 피드백이 없으면 「안 나감」으로 바뀝니다. 매일 밤 안 나간 반의 담당 선생님께 경고 알림이 갑니다. 1:1 수업처럼 요일이 정해지지 않은 반은 이 표에 나오지 않습니다.');
}
function wqList(x){
 var L=((S.wl&&S.wl.items)||[]).filter(function(w){ return w.class_id===x.id&&(w.status==='대기'||w.status==='연락함') });
 if(!S.wl) return '<div class="wq"><p class="sub">대기 명단을 불러오는 중…</p></div>';
 if(!L.length) return '<div class="wq"><p class="sub">대기 명단에서 이 반 학생을 찾지 못했습니다. 대기 명단 화면에서 반을 확인해 주세요.</p></div>';
 var W=['일','월','화','수','목','금','토'], when=W[x.weekday]+'요일 '+String(x.starts||'').slice(0,5);
 return '<div class="wq">'+L.map(function(w,i){
  var body=w.child+' 학부모님, 대기 신청하신 '+cname(x.class)+' 반('+when+')에 자리가 생겼습니다. 내일까지 등록 여부를 알려 주시면 자리를 잡아 두겠습니다. 연락이 없으시면 다음 대기 학생께 안내드립니다.';
  return '<div class="wqi"><p><b>'+(i+1)+'순위 '+esc(w.child)+'</b>'+(w.grade?' <span class="sub">('+esc(w.grade)+')</span>':'')+(w.status==='연락함'?' <span class="tag">연락함</span>':'')+'</p>'+
   '<p class="sub">'+(w.guardian?esc(w.guardian)+' · ':'')+(w.phone?phone(w.phone)+' · ':'연락처 없음 · ')+esc(w.source)+' · '+ago(w.created_at)+' 신청'+(w.memo?'<br>메모: '+esc(w.memo):'')+'</p>'+
   '<div class="wb">'+(w.phone?'<a class="sm" href="tel:'+esc(w.phone)+'">전화</a><a class="sm on" href="sms:'+esc(w.phone)+'?&body='+encodeURIComponent(body)+'">자리 알림 문자</a>':'')+
   (w.status==='대기'?'<button class="sm" data-wls="'+w.id+'|연락함">연락함</button>':'')+'<button class="sm" data-wls="'+w.id+'|등록">등록</button></div></div>' }).join('')+
  '<p class="sub">「자리 알림 문자」를 누르면 휴대폰 문자 창에 안내 문구가 채워집니다. 보낸 뒤 「연락함」을 눌러 두세요.</p></div>';
}
function gradeRank(nm){ var s=String(nm||'');
 var m=s.match(/(\d)세/); if(m) return +m[1]-5;
 m=s.match(/(\d)(\d)학년/); if(m) return 2+(+m[1]+ +m[2])/2;
 m=s.match(/(\d)학년/); if(m) return 2+ +m[1];
 m=s.match(/중\s*(\d)/); if(m) return 8+ +m[1];
 if(/중등|중학/.test(s)) return 10;
 m=s.match(/고\s*(\d)/); if(m) return 11+ +m[1];
 if(/고등|수능/.test(s)) return 12.5;
 if(/고학년/.test(s)) return 7; if(/저학년/.test(s)) return 4;
 return 20 }
function classRank(nm){ var t=String(nm||''); return (/특강/.test(t)?3:/PL/.test(t)?2:/소포스에듀/.test(t)?1:0)*100+gradeRank(t) }
function classCmp(a,b){ var x=String(a||''), y=String(b||''); return classRank(x)-classRank(y)||x.localeCompare(y,'ko') }
function stuSearch(){ if(C.role==='teacher'||C.role==='parent') return '';
 return '<div class="ss"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="ssq" type="search" enterkeyhint="search" placeholder="학생 이름·원생번호로 찾기" autocomplete="off" aria-label="학생 검색"></div><div class="ssr" hidden></div>' }
var STB={'재원':'s1','휴원':'s2','퇴원':'s3','대기':'s4','미등록':'s4'};
function stBadge(st){ return '<span class="st '+(STB[st]||'s3')+'">'+esc(st||'')+'</span>' }
function ssRows(rows,q){
 if(!rows.length) return '<p class="sub" style="padding:12px 0">「'+esc(q)+'」 학생이 없습니다.</p>';
 var cnt={}; rows.forEach(function(x){ cnt[x.name]=(cnt[x.name]||0)+1 });
 return rows.map(function(x){
  var nm=esc(x.name)+(cnt[x.name]>1&&x.by?'('+esc(x.by)+')':'');
  var cp=String(x.cls||'').split(' · '), cl=cp[0]?esc(cname(cp[0]))+(cp[1]?' · <span style="white-space:nowrap">'+esc(cp[1])+'</span>':''):'';
  var l2=[x.no?esc(x.no):'', x.status==='퇴원'&&x.left_on?esc(String(x.left_on).slice(0,7).replace('-','.'))+' 퇴원':cl].filter(Boolean).join(' · ');
  return '<div class="tapr" '+(x.wl?'data-go="wait"':'data-stu="'+esc(x.id)+'"')+'><span class="nm"><b>'+nm+'</b> <span class="sub">'+esc(x.grade||'')+(x.ph4?' · 보호자 …'+esc(x.ph4):'')+'</span>'+(l2?'<br><span class="sub">'+l2+'</span>':'')+'</span>'+stBadge(x.status)+'</div>' }).join('');
}
function ssRun(inp){
 var box=inp.closest('.ss').nextElementSibling, q=inp.value.trim();
 clearTimeout(ssRun.t); if(!q){ box.hidden=true; box.innerHTML=''; return }
 ssRun.t=setTimeout(function(){ var my=++ssRun.n;
  rpc('student_search',{p_q:q}).then(function(x){ if(my!==ssRun.n||inp.value.trim()!==q) return; box.innerHTML=ssRows(x||[],q)+'<div class="hint">퇴원·휴원·대기생도 함께 나옵니다. 동명이인은 생년과 보호자 번호 뒤 4자리로 구분합니다.</div>'; box.hidden=false })
   .catch(function(){ box.innerHTML='<p class="sub" style="padding:12px 0">찾지 못했습니다. 잠시 뒤 다시 적어 주세요.</p>'; box.hidden=false }) },220) }
ssRun.n=0;
function monthlyCard(){
 var m=S.stuMonthly;
 if(!m) return '<div class="card"><h3>월간 비교 <span class="sub">지난달 대비</span></h3><p class="sub">불러오는 중…</p></div>';
 if(m.err) return '<div class="card"><h3>월간 비교</h3><p class="sub">'+esc(m.err)+'</p></div>';
 var t=m.this_month, p=m.prev_month;
 function cmp(tv,pv){ var d=(tv||0)-(pv||0); return d>0?' <b style="color:#2e7d32">▲'+d+'</b>':d<0?' <b style="color:#b3261e">▼'+Math.abs(d)+'</b>':'' }
 return '<div class="card"><h3>월간 비교 <span class="sub">정규반 수업 기준 · 지난달 대비</span></h3><div class="list">'+
   '<div><span>출석·지각·결석·보강</span><span>'+t.present+'·'+t.late+'·'+t.absent+'·'+t.makeup+'회</span></div>'+
   '<div><span>수업 시간</span><span>'+t.hours+'시간'+cmp(t.hours,p.hours)+' <span class="sub">(지난달 '+p.hours+'시간)</span></span></div>'+
   '<div><span>반 진행 · 휴강</span><span>'+t.held+'회 · '+t.off+'회 <span class="sub">(지난달 '+p.held+'·'+p.off+')</span></span></div>'+
   '<div><span>과제 제출</span><span>'+t.assignments_done+'/'+t.assignments+'건'+cmp(t.assignments_done,p.assignments_done)+(p.assignments?' <span class="sub">(지난달 '+p.assignments_done+'/'+p.assignments+')</span>':'')+'</span></div>'+
   '</div><p class="sub" style="margin-top:8px">반: '+esc((m.student&&m.student.classes||[]).join(', ')||'-')+'</p></div>'
}
function vStu(){
 var h=''; function n(v){ return (+v||0).toLocaleString('ko-KR') } function dt(v){ return v?esc(String(v).slice(0,10).replace(/-/g,'.')):'-' }
 if(!S.stuId) return '<h2>학생 정보</h2>'+(C.role==='teacher'?'<div class="card"><p class="sub">「내 반 출결」에서 학생 이름을 누르면 학생 정보가 열립니다.</p></div>':stuSearch());
 var c=S.stuC;
 if(!c||c.id!==S.stuId) return '<h2>학생 정보</h2><div class="card"><p class="sub">불러오는 중…</p></div>';
 if(c.err) return '<h2>학생 정보</h2><div class="card"><p class="sub">'+esc(c.err)+'</p></div>';
 var W=['일','월','화','수','목','금','토'], A={'출석':'●','지각':'◑','결석':'○','보강':'◐'};
 function tel(v){ return v?phone(v)+' <a class="sm on" style="margin-left:6px" href="tel:'+esc(String(v).replace(/[^0-9]/g,''))+'">전화</a>':'<span class="sub">없음</span>' }
 function end(k){ if(!k.starts||!k.minutes) return ''; var p=String(k.starts).split(':'), m=(+p[0])*60+(+p[1])+(+k.minutes); return '–'+('0'+Math.floor(m/60)%24).slice(-2)+':'+('0'+m%60).slice(-2) }
 if(c.staff) h+=stuSearch();
 // 1 기본
 h+='<div class="card hl"><p class="sub">'+esc(c.no||'원생번호 없음')+(c.grade?' · 2026학년도 '+esc(c.grade):'')+'</p><h3 style="font-size:23px;margin:4px 0 6px">'+esc(c.name)+' '+stBadge(c.status)+'</h3><div class="kv">'+
  (c.staff?'<div><span>생년월일</span><span>'+dt(c.birth)+'</span></div>':'')+
  '<div><span>학교</span><span>'+esc(c.school||'-')+'</span></div>'+
  (c.staff?'<div><span>학생 휴대폰</span><span>'+tel(c.student_phone)+'</span></div>':'')+'</div></div>';
 // 2 반·수업
 h+='<div class="card"><p class="sec">반 · 수업</p><div class="kv">'+
  ((c.classes||[]).length?c.classes.map(function(k){ return '<div><span>'+esc(cname(k.name))+'</span><span>'+(k.weekday!=null?W[k.weekday]+' '+esc(String(k.starts||'').slice(0,5))+end(k):'')+(k.teacher?'<br><span class="sub">'+esc(k.teacher)+' 선생님</span>':'')+'</span></div>' }).join(''):'<div><span>반</span><span class="sub">배정된 반 없음</span></div>')+
  '<div><span>SL 레벨</span><span>'+(c.staff?'<select id="stuSl" aria-label="SL 레벨"><option value="">정하지 않음</option>'+[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function(i){ return '<option value="'+i+'"'+(+c.sl===i?' selected':'')+'>SL'+i+'</option>' }).join('')+'</select>':(c.sl?'SL'+esc(c.sl):'-'))+'</span></div>'+
  '<div><span>등록일</span><span>'+dt(c.joined_on)+(c.left_on?'<br><span class="sub">퇴원 '+dt(c.left_on)+'</span>':'')+'</span></div></div></div>';
 // 3 학부모
 var pa=c.parent||{};
 h+='<div class="card"><p class="sec">학부모</p><div class="kv">'+
  (c.staff?'<div><span>이름</span><span>'+esc(pa.name||'앱 미가입')+'</span></div><div><span>연락처</span><span>'+tel(c.phone||pa.phone)+'</span></div>':'')+
  '<div><span>앱 가입</span><span>'+(pa.linked?'<span class="tag ok">승인됨</span>':pa.pending?'<span class="tag warn">승인 대기</span>':'<span class="sub">아직 안 들어옴</span>')+'</span></div>'+
  '<div><span>재원 여부</span><span>'+(c.status==='재원'?'재원생':'<span class="tag warn">비재원 · '+esc(c.status)+'</span>')+'</span></div></div></div>';
 // 4 출결·보강
 var at=c.att||[], tk=c.tickets||[], used=tk.filter(function(t){return t.status==='완료'}).length, left=tk.filter(function(t){return t.status==='발급'&&!t.booked}).length, up=c.upcoming||[];
 h+='<div class="card"><p class="sec">출결 · 보강</p><div class="n3"><div><b>'+n(c.abs30)+'</b><span>30일 결석</span></div><div><b>'+(c.late30?n(c.late30):n(c.etc30))+'</b><span>'+(c.late30?'30일 지각':'30일 기타')+'</span></div><div><b>'+n(left)+'</b><span>남은 보강권</span></div></div>'+
  (at.length?'<div class="atts">'+at.slice().reverse().map(function(x){ return '<span title="'+esc(x.status)+'"><i class="'+(x.status==='결석'?'ab':x.status==='출석'?'ok':'')+'">'+(A[x.status]||'◇')+'</i><small>'+esc(String(x.day).slice(5).replace('-','/'))+'</small></span>' }).join('')+'</div><p class="sub">● 출석 ○ 결석 ◑ 지각 ◇ 기타</p>':'<p class="sub">메이크에듀 출석 기록이 없습니다.</p>')+
  '<div class="kv" style="margin-top:8px"><div><span>보강권</span><span>발급 '+n(tk.length)+' · 사용 '+n(used)+' · 남음 '+n(left)+'</span></div>'+
  '<div><span>예정 보강</span><span>'+(up.length?up.map(function(u){ return esc(md(u.day))+'('+W[new Date(u.day+'T00:00:00').getDay()]+') '+esc(String(u.starts||'').slice(0,5)) }).join('<br>'):'<span class="sub">없음</span>')+'</span></div></div></div>';
 if(c.staff) h+=monthlyCard();
 // 5 상담·요청
 var R=(c.requests||[]).map(function(r){ return {k:r.kind,at:r.at,ok:r.status==='완료',st:r.status} }).concat((c.consults||[]).map(function(x){ return {k:'홈페이지 '+(x.kind||'상담'),at:x.at,ok:x.done,st:x.done?'완료':'접수',w:x.wish} })).sort(function(a,b){ return String(b.at).localeCompare(String(a.at)) });
 h+='<div class="card"><p class="sec">상담 · 요청</p>'+(R.length?'<div class="list">'+R.map(function(r){ return '<div><span>'+esc(r.k)+' <span class="sub">'+esc(md(String(r.at).slice(0,10)))+(r.w?' · '+esc(r.w):'')+'</span></span><span class="tag '+(r.ok?'ok':'warn')+'">'+esc(r.st)+'</span></div>' }).join('')+'</div>':'<p class="sub">상담 신청·결석 알림·보강 신청 기록이 없습니다.</p>')+'</div>';
 // 6 피드백
 var F=c.feedback||[];
 h+='<div class="card"><p class="sec">최근 수업 피드백</p>'+(F.length?'<div class="list">'+F.map(function(x){ return '<div style="display:block"><b>'+esc(String(x.day).slice(5).replace('-','/'))+'</b> <span class="sub">'+esc(cname(x.class))+(x.kind==='휴강'?' · 휴강':'')+'</span><br><span style="white-space:pre-wrap">'+esc(x.body||'')+'</span></div>' }).join('')+'</div>':'<p class="sub">이 학생 반에 올라온 피드백이 없습니다.</p>')+'</div>';
 // 7 과제·수납
 var P=c.pay||[], un=P.reduce(function(a,x){ return a+(x.unpaid||0) },0);
 h+='<div class="card"><p class="sec">과제'+(c.pay!=null?' · 수납':'')+'</p><div class="kv"><div><span>학습지</span><span>보냄 '+n(c.asg&&c.asg.sent)+' · 제출 '+n(c.asg&&c.asg.done)+'</span></div>'+
  (c.pay!=null?(P.length?P.slice(0,3).map(function(x){ return '<div><span>'+esc(x.month.slice(5))+'월 수납</span><span>'+(x.unpaid?'<b style="color:#b3261e">미납 '+n(x.unpaid)+'원</b>':'납부 '+n(x.paid)+'원')+'</span></div>' }).join('')+'<div><span>미납 합계</span><span>'+(un?'<b style="color:#b3261e">'+n(un)+'원</b>':'없음')+'</span></div>':'<div><span>수납</span><span class="sub">올라온 수납 내역에 없음</span></div>'):'')+'</div></div>';
 // 조치 기록
 h+='<div class="card"><h3>조치 기록</h3><div class="wb" style="margin:8px 0">'+['통화함','상담 잡음','지켜봄'].map(function(k){ return '<button class="sm" data-snote="'+k+'">'+k+'</button>' }).join('')+'</div>'+
  '<div class="sq" style="margin:0"><input id="stuMemo" maxlength="300" placeholder="한 줄 메모 (선택)"><button type="button" class="sm on" data-snote="메모">메모</button></div>'+
  ((c.notes||[]).length?'<div class="list" style="margin-top:8px">'+c.notes.map(function(x){ return '<div style="display:block"><b>'+esc(x.kind)+'</b> <span class="sub">'+ago(x.at)+(x.author?' · '+esc(x.author):'')+'</span>'+(x.memo?'<br>'+esc(x.memo):'')+'</div>' }).join('')+'</div>':'<p class="sub" style="margin-top:8px">아직 기록이 없습니다. 버튼을 누르면 메모 칸의 글도 함께 남습니다.</p>')+'</div>';
 return h+tip(c.staff?'학생 정보는 캡처하거나 학원 밖으로 옮기지 않습니다.':'학부모 연락처와 수납은 원장님만 봅니다. 학생 정보는 캡처하거나 학원 밖으로 옮기지 않습니다.');
}
var GRPL={join_month:'이번 달 신규 등록',left_month:'이번 달 퇴원',paused:'휴원'};

/* ── 정규 재원생: 한 사람을 한 번만 센 실제 인원 + 솔로몬·소포스·리딩오션·특강 명단 (admin_enroll_breakdown) ── */
var EGL={sl:'솔로몬 정규반',sf:'소포스 정규반',ro:'리딩오션',sp:'겨울 특강 등록',etc:'PL·코칭'};
function ebIds(eb,k){ var o={}; (((eb.groups||{})[k]||{}).classes||[]).forEach(function(c){ (c.students||[]).forEach(function(x){ o[x.id]=1 }) }); return o }
function ebMerge(cls){ var M={}, out=[];
 (cls||[]).forEach(function(c){ var key=[c.weekday,c.starts,c.teacher].join('|'); if(c.weekday==null) key=c['class'];
  var m=M[key]; if(!m){ m=M[key]={name:(function(x){x=x.replace(/^\[[^\]]*\]\s*/,'').replace(/_[^ (]*/,'');return c.weekday==null?x:x.replace(/\s*\([^)]*\d[^)]*\)\s*$/,'')})(String(c['class']||'')),teacher:c.teacher,weekday:c.weekday,starts:c.starts,st:{}}; out.push(m) }
  (c.students||[]).forEach(function(x){ m.st[x.id]=x }) });
 return out }
function ebPanel(eb,k){
 var rows=k==='none'?[{name:'반 배정이 없는 재원생',st:eb.none.reduce(function(o,x){o[x.id]=x;return o},{})}]:ebMerge(((eb.groups||{})[k]||{}).classes);
 return '<div style="display:block;padding:2px 0 10px;border-top:1px solid var(--line)">'+rows.map(function(c){ var L=Object.keys(c.st).map(function(i){return c.st[i]});
   var t=c.weekday!=null?WD[c.weekday]+' '+String(c.starts||'').slice(0,5)+' · ':'';
   return '<div style="display:block;margin-top:10px"><div style="font-weight:600">'+esc(t+c.name)+(c.teacher?' <span class="sub">· '+esc(c.teacher)+'</span>':'')+' <span class="sub">'+L.length+'명</span></div><div style="margin-top:4px;line-height:2">'+
     L.map(function(x){ return '<button type="button" class="tag ok" data-stu="'+esc(x.id)+'" style="border:0;cursor:pointer;margin:0 6px 4px 0;font:inherit">'+esc(x.name)+(x.grade?' <span class="sub">'+esc(String(x.grade).replace('유치원',''))+'</span>':'')+'</button>' }).join('')+'</div></div>' }).join('')+'</div>' }
function ebRow(eb,k,sub){ var n=k==='none'?eb.none.length:((eb.groups||{})[k]||{}).n||0; if(!n&&k!=='sl'&&k!=='sf') return '';
 return '<div class="tapr" data-egrp="'+k+'" style="cursor:pointer"><span>'+esc(k==='none'?'반 배정 없음':EGL[k])+(sub?'<br><span class="sub">'+sub+'</span>':'')+'</span><span><b>'+n+'명</b> <i class="chev">'+(S.egOpen===k?'⌄':'›')+'</i></span></div>'+(S.egOpen===k?ebPanel(eb,k):'') }
function enrollCard(g,eb){
 function n(v){ return (v||0).toLocaleString('ko-KR') }
 var reg=eb.regular, all=eb.all, none=eb.none.length, non=all-reg-none, R={}; Object.assign(R,ebIds(eb,'sl'),ebIds(eb,'sf'));
 function both(k){ var c=0, I=ebIds(eb,k); for(var i in I) if(R[i]) c++; return c }
 var gap=Math.max(0,(g.target||170)-reg), pct=Math.min(100,Math.round(reg/(g.target||170)*100));
 return '<div class="card hl"><p class="sub">정규 재원생 · 한 사람을 한 번만 센 실제 인원</p><div class="row" style="margin-top:4px"><b class="big" style="font-size:30px">'+reg+'명</b><span class="sub">'+(gap?'목표 '+n(g.target)+'명까지 '+gap+'명':'목표 달성')+'</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>'+
  '<div class="list" style="margin-top:10px">'+ebRow(eb,'sl','')+ebRow(eb,'sf','')+'</div>'+
  '<p class="sub" style="margin:12px 0 2px">정규반이 아닌 재원 · 위 정규 인원에 넣지 않았습니다</p><div class="list">'+
   ebRow(eb,'ro',both('ro')?'정규 수강생 '+both('ro')+'명 포함':'')+ebRow(eb,'sp',both('sp')?'정규 수강생 '+both('sp')+'명 포함':'')+ebRow(eb,'etc','')+'</div>'+
  (none?'<p class="sub" style="margin:12px 0 2px">메이크에듀 확인이 필요한 재원</p><div class="list">'+ebRow(eb,'none','재원인데 반이 하나도 없습니다')+'</div>':'')+
  '<p class="sub" style="margin-top:10px">메이크에듀 「재원」 '+all+'명 = 정규 '+reg+' + 정규 아닌 '+non+' + 반 없음 '+none+'. 같은 반이 메이크에듀에 여러 번 등록돼 있어도 한 사람은 한 번만 셉니다.</p></div>' }
function grpBtn(kind,label){ return '<button type="button" class="tapr" data-grp="'+kind+'" style="all:unset;cursor:pointer;text-decoration:underline;'+(S.grpOpen===kind?'font-weight:600':'')+'">'+label+'</button>' }
function grpPanel(kind){
 var rows=(S.grpData||{})[kind];
 var head='<h3 style="margin-top:14px">'+esc(GRPL[kind]||'')+' 명단</h3>';
 if(!rows) return head+'<div class="list"><p class="sub">불러오는 중…</p></div>';
 if(!rows.length) return head+'<div class="list"><p class="sub">해당하는 학생이 없습니다.</p></div>';
 return head+'<div class="list">'+rows.map(function(x){
   return '<div class="tapr" data-stu="'+esc(x.id||'')+'"><span><b>'+esc(x.name)+'</b>'+(x.grade?' <span class="sub">('+esc(x.grade)+')</span>':'')+'<br><span class="sub">'+esc(x.class||'')+(x.teacher?' · '+esc(x.teacher):'')+'</span></span>'+(x.date?'<span class="sub" style="white-space:nowrap">'+esc(md(String(x.date).slice(0,10)))+'</span>':'<i class="chev">›</i>')+'</div>' }).join('')+'</div>'
}
function ttChart(TT){
 var MO=TT.months, T=(TT.teachers||[]).filter(function(t){ return MO.some(function(m){ return ((t.by||{})[m]||0)>0 }) }), W=320,H=200,L=26,R=8,Tp=10,B=22,col=['#2F6F73','#C0392B','#2E6DA4','#5B8C2A','#D9822B','#6B6B6B','#8A5A3C','#1F8A70'], mx=1;
 T.forEach(function(t){ MO.forEach(function(m){ mx=Math.max(mx,(t.by||{})[m]||0) }) }); mx=Math.ceil(mx/10)*10;
 function X(i){ return L+(MO.length<2?0:i*(W-L-R)/(MO.length-1)) } function Y(v){ return Tp+(H-Tp-B)*(1-v/mx) }
 var g='', i;
 for(i=0;i<=4;i++){ var v=mx*i/4; g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#e6e6e6"/><text x="'+(L-4)+'" y="'+(Y(v)+3)+'" font-size="9" text-anchor="end" fill="#888">'+Math.round(v)+'</text>' }
 var i11=MO.indexOf('2026-11'); if(i11>=0){ g+='<rect x="'+(X(i11)-12)+'" y="'+Tp+'" width="24" height="'+(H-Tp-B)+'" fill="#fdeceb"/><text x="'+X(i11)+'" y="'+(Tp+9)+'" font-size="8" text-anchor="middle" fill="#c0392b">전체 기록</text>' }
 MO.forEach(function(m,k){ g+='<text x="'+X(k)+'" y="'+(H-6)+'" font-size="9" text-anchor="middle" fill="#555">'+(+m.slice(5))+'월</text>' });
 T.forEach(function(t,k){ var pts=MO.map(function(m,j){ return X(j)+','+Y((t.by||{})[m]||0) }).join(' ');
  g+='<polyline fill="none" stroke="'+col[k%col.length]+'" stroke-width="2" points="'+pts+'"/>'+MO.map(function(m,j){ return '<circle cx="'+X(j)+'" cy="'+Y((t.by||{})[m]||0)+'" r="2.6" fill="'+col[k%col.length]+'"/>' }).join('') });
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="강사별 월별 출석 학생 수 그래프" style="display:block;margin:4px 0 6px">'+g+'</svg><div style="display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;margin-bottom:8px">'+T.map(function(t,k){ return '<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:'+col[k%col.length]+';margin-right:4px"></i>'+esc(t.name)+'</span>' }).join('')+'</div>'
}
function vOps(){
 var h='<h2>운영 숫자</h2>', d=S.ops;
 if(!d) return h+'<div class="card"><p class="sub">불러오는 중입니다.</p></div>';
 function n(v){ return (v||0).toLocaleString('ko-KR') }
 function won(v){ v=v||0; return v>=10000?Math.round(v/10000).toLocaleString('ko-KR')+'만':n(v) }
 function man(v){ v=v||0; return (Math.round(v/1000)/10).toLocaleString('ko-KR') }
 var g=d.growth||{}, r=d.risk||[], p=d.pay||{}, c=d.consult||{}, se=d.seats||{}, w=d.wait||{}, T=d.teachers||[], re=d.reach||{};
 var W=['일','월','화','수','목','금','토'];
 var gap=Math.max(0,(g.target||170)-(g.students||0)), pct=Math.min(100,Math.round((g.students||0)/(g.target||170)*100));
 var pl=p.loaded?new Date(new Date(p.loaded).getTime()+9*3600e3).toISOString().slice(0,10):'', tdy=String(d.today||'').slice(0,10), stale=null;
 if(pl&&tdy){stale=Math.round((Date.UTC(+tdy.slice(0,4),+tdy.slice(5,7)-1,+tdy.slice(8,10))-Date.UTC(+pl.slice(0,4),+pl.slice(5,7)-1,+pl.slice(8,10)))/86400000)}
 var bandSt='display:block;margin:0 0 12px;padding:13px 15px;border-radius:16px;line-height:1.55;font-size:14px;';
 if(!pl||(stale!=null&&stale>=3)){h+='<div style="'+bandSt+'background:#FBEAEA;border:1px solid #E5B4B4;color:#8E1F1F"><b style="display:block;font-size:15px">'+(pl?'수납 자료가 '+stale+'일 전('+esc(pl.slice(5).replace('-','/'))+') 기준입니다':'수납 자료가 아직 들어오지 않았습니다')+'</b>오늘 미납과 다를 수 있습니다. 메이크에듀 「월별 수납 내역」을 올려야 최신으로 바뀝니다.</div>'}
 var dom=+tdy.slice(8,10);
 if(tdy&&dom>=20&&dom<=25){h+='<div style="'+bandSt+'background:#FFF6DD;border:1px solid #E6D08A;color:#6E5A12"><b style="display:block;font-size:15px">'+(+tdy.slice(5,7))+'월분 납부 마감 '+(+tdy.slice(5,7))+'/25 · '+(dom===25?'오늘 마감':'D-'+(25-dom))+'</b>20일 안내 · 25일까지 납부</div>'}
 h+=stuSearch();
 h+='<p class="sub" style="margin:-6px 0 12px">'+esc(String(d.today||'').slice(5).replace('-','/'))+' 기준 · 메이크에듀 자료가 들어오는 대로 바뀝니다</p>';
 // 미납
 var M=p.months||[], U=p.unpaid||[], m0=M[0]||{};
 h+='<div class="card"><h3>수납 · 미납</h3>'+(M.length?
   '<div class="grid2 k4" style="margin:6px 0 10px"><div class="kpi"><b>'+won(m0.billed)+'</b><span>'+esc(String(m0.month||'').slice(5))+'월 청구(원)</span></div><div class="kpi"><b>'+won(m0.paid)+'</b><span>받은 금액(원)</span></div><div class="kpi"><b>'+won(m0.unpaid)+'</b><span>납부일 지난 미납(원) · '+n(m0.unpaid_n)+'명</span></div><div class="kpi"><b>'+(m0.billed?Math.round(m0.paid/m0.billed*100):0)+'%</b><span>수납률</span></div></div>'+
   '<div class="stt"><table><thead><tr><th>달</th><th>인원</th><th>청구</th><th>받음</th><th>미납</th></tr></thead><tbody>'+M.map(function(x){return '<tr><td>'+esc(x.month.slice(5))+'월</td><td>'+n(x.n)+'</td><td>'+man(x.billed)+'</td><td>'+man(x.paid)+'</td><td>'+man(x.unpaid)+(x.unpaid_n?'<br><small>'+x.unpaid_n+'명</small>':'')+'</td></tr>'}).join('')+'</tbody></table></div><p class="sub" style="margin-top:4px">표 금액 단위: 만 원 · 미납에는 납부일 전 청구를 넣지 않았습니다</p>'+
   (U.length?'<h3 style="margin-top:14px">미납 명단 '+n(U.length)+'명 · '+won(U.reduce(function(a,x){return a+(x.total||0)},0))+'원</h3><div class="list">'+U.map(function(x){
     return '<div class="tapr" data-stu="'+esc(x.id||'')+'"><span><b>'+esc(x.name)+'</b> <span class="sub">'+esc(x.grade||'')+' · '+esc(x.months)+(x.status&&x.status!=='재원'?' · <span class="tag warn">'+esc(x.status)+'</span>':'')+'</span></span><b>'+n(x.total)+'원</b></div>' }).join('')+'</div>':'')+
   ((p.pre_list&&p.pre_list.length)?'<div style="background:#F4F4F4;border-radius:12px;padding:10px 12px;margin-top:12px;font-size:14px;line-height:1.6;color:#555"><b>납부일 전 청구 '+p.pre_list.length+'명 · '+won(p.pre_list.reduce(function(a,x){return a+(x.total||0)},0))+'원</b> <span class="tag">미납 아님</span><br>'+p.pre_list.map(function(x){return esc(x.name)+' '+won(x.total)+'원'}).join(' · ')+'<br><span class="sub">납부일이 지나면 미납 명단으로 옮겨집니다.</span></div>':'')+'<p class="sub" style="margin-top:8px'+(stale!=null&&stale>=3?';color:#8E1F1F;font-weight:700':'')+'">메이크에듀 「월별 수납 내역」 엑셀을 올린 만큼 반영됩니다 (자료 기준일 '+esc(pl.slice(5).replace('-','/'))+(stale!=null&&stale>=3?' · '+stale+'일 전 · 오늘 기준 아님':'')+').</p>'
   :'<p class="sub">아직 수납 내역이 들어오지 않았습니다.</p>')+'</div>';
 // 1 재원 순증
 var gOpen=S.grpOpen;
 if(S.eb&&S.eb.groups) h+=enrollCard(g,S.eb);
 h+='<div class="card'+(S.eb&&S.eb.groups?'':' hl')+'">'+(S.eb&&S.eb.groups?'<p class="sub">신규 · 퇴원 · 휴원 (메이크에듀 재원 기준)</p>':'<p class="sub">재원생 · 목표 '+n(g.target)+'명</p><div class="row" style="margin-top:4px"><b class="big" style="font-size:30px">'+n(g.students)+'명</b><span class="sub">'+(gap?n(gap)+'명 남음':'목표 달성')+'</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>')+
  '<div class="list" style="margin-top:10px"><div><span>휴원</span><span>'+grpBtn('paused',n(g.paused)+'명')+'</span></div>'+
  '<div><span>이번 주 신규 등록</span><b>'+n(g.join_week)+'명</b></div><div><span>이번 달 신규 등록 / 퇴원</span><span>'+grpBtn('join_month',n(g.join_month))+' / '+grpBtn('left_month',n(g.left_month))+'명</span></div>'+
  '<div><span>이번 달 순증</span><b>'+((g.join_month||0)-(g.left_month||0)>=0?'+':'')+n((g.join_month||0)-(g.left_month||0))+'명</b></div></div>'+
  (gOpen==='join_month'||gOpen==='left_month'||gOpen==='paused'?grpPanel(gOpen):'')+
  (g.last_left_on&&g.last_left_on<String(d.today).slice(0,8)+'01'?'<p class="sub" style="margin-top:8px">메이크에듀에 기록된 마지막 퇴원일이 '+esc(String(g.last_left_on).slice(5).replace('-','/'))+'입니다. 그 뒤 퇴원생을 메이크에듀에서 퇴원 처리해야 이 숫자가 맞습니다.</p>':'')+'</div>';
 // 2 퇴원 위험
 h+='<div class="card'+(r.length?' fbwarn':'')+'"><h3>퇴원 위험 '+n(r.length)+'명</h3>'+(r.length?'<div class="list">'+r.map(function(x){
   return '<div class="tapr" data-stu="'+esc(x.id||'')+'"><span><b>'+esc(x.name)+'</b> <span class="sub">'+esc(x.grade||'')+' · '+esc(x.teacher||'')+'</span>'+(x.note?' <span class="tag ok">'+esc(x.note)+'</span>':'')+'<br><span class="sub">'+esc(x.why)+'</span></span><i class="chev">›</i></div>' }).join('')+'</div>'
   :'<p class="sub">연속 결석·장기 미출석 학생이 없습니다.</p>')+'<p class="sub" style="margin-top:8px">기준: 최근 2회 연속 결석 · 30일 결석 3회 이상 · 3주째 출석 기록 없음 · 보강권 2주 넘게 안 씀. 미납이 겹치면 위로 올립니다. 이름을 누르면 학생 카드가 열립니다. 통화·상담을 기록한 학생은 2주 동안 아래로 내려갑니다.</p></div>';
 // 3 상담
 h+='<div class="card"><h3>상담 → 등록</h3><div class="list"><div><span>이번 달 홈페이지 상담 신청</span><b>'+n(c.month)+'건</b></div><div><span>이번 달 신규 등록</span><span>'+n(c.join_month)+'명</span></div>'+
  '<div><span>아직 연락 안 한 상담</span>'+(c.open?'<b style="color:#b3261e">'+n(c.open)+'건'+(c.open_old?' (하루 넘김 '+n(c.open_old)+')':'')+'</b>':'<span>0건</span>')+'</div><div><span>앱 상담 신청 접수 대기</span><span>'+n(c.app_open)+'건</span></div></div>'+
  '<p class="sub" style="margin-top:8px">신규 등록 대부분은 전화·카톡·방문으로 들어옵니다. 홈페이지 신청 숫자만으로 홍보 효과를 판단하지 마세요.</p></div>';
 // 4 빈자리 · 대기
 var S2=(se.rows||[]).slice(), so=S.seatSort||'empty';
 S2.sort(function(a,b){ var ga=classRank(a.class), gb=classRank(b.class), ea=a.cap-a.n, eb=b.cap-b.n;
  if(so==='gl') return ga-gb||a.weekday-b.weekday||String(a.starts).localeCompare(String(b.starts));
  if(so==='gh') return gb-ga||a.weekday-b.weekday||String(a.starts).localeCompare(String(b.starts));
  return eb-ea||ga-gb });
 h+='<div class="card"><h3>반별 빈자리 '+n(se.empty_total)+'석 <span class="sub">/ 정원 '+n(se.cap_total)+'석</span></h3>'+
  '<div class="seg" style="margin:10px 0 4px;flex-wrap:wrap;overflow:visible">'+[['empty','빈자리순'],['gl','학년 낮은순'],['gh','학년 높은순']].map(function(t){ return '<button type="button" class="sm'+(so===t[0]?' on':'')+'" data-seatsort="'+t[0]+'">'+t[1]+'</button>' }).join('')+'</div>'+
  (S2.length?'<div class="list">'+S2.map(function(x){ var e=x.cap-x.n, op=S.wq===x.id;
   return '<div><span>'+esc(cname(x.class))+'<br><span class="sub">'+W[x.weekday]+' '+esc(String(x.starts||'').slice(0,5))+(x.teacher?' · '+esc(x.teacher):'')+'</span></span><span style="text-align:right;white-space:nowrap"><b>'+(e>0?'빈자리 '+e:'마감')+'</b><br><span class="sub">'+n(x.n)+'/'+n(x.cap)+'명</span>'+(x.wait?'<br><button type="button" class="tag warn wqb'+(e>0?' hot':'')+'" data-wq="'+esc(x.id)+'">'+(e>0?'자리 있음 · ':'')+'대기 '+x.wait+(op?' ▴':' ▾')+'</button>':'')+'</span></div>'+(op?wqList(x):'')}).join('')+'</div>':'')+
  '<p class="sub" style="margin-top:8px">정원은 메이크에듀에 적힌 값입니다. 실제 정원과 다르면 메이크에듀에서 고쳐 주세요.</p></div>';
 var WR=w.rows||[];
 h+='<div class="card"><h3>대기 '+n(w.open)+'명'+(w.old?' · <span class="tag warn">2주 넘음 '+n(w.old)+'</span>':'')+'</h3>'+(WR.length?'<div class="list">'+WR.map(function(x){
   return '<div><span><b>'+esc(x.name)+'</b> <span class="sub">'+esc(x.grade||'')+' · '+esc(x.class||'')+'</span></span><span>'+n(x.days)+'일째</span></div>'}).join('')+'</div>':'<p class="sub">대기 학생이 없습니다.</p>')+'</div>';
 // 5 강사별
 h+='<div class="card"><h3>강사별</h3><div class="stt"><table><thead><tr><th>강사</th><th>반</th><th>재원생</th><th>피드백<br><small>11/23부터</small></th></tr></thead><tbody>'+T.map(function(x){
   return '<tr><td>'+esc(x.teacher)+'</td><td>'+n(x.classes)+'</td><td>'+n(x.students)+'</td><td>'+(x.fb_due?n(x.fb_done)+'/'+n(x.fb_due)+' ('+Math.round(x.fb_done/x.fb_due*100)+'%)':'—')+'</td></tr>'}).join('')+'</tbody></table></div></div>';
 // 앱 도달
 var lr=re.students?Math.round((re.linked||0)/re.students*100):0;
 h+='<div class="card'+(lr<50?' fbwarn':'')+'"><h3>앱이 닿는 학부모</h3><div class="list"><div><span>재원생 중 학부모가 앱에 연결된 학생</span><b>'+n(re.linked)+' / '+n(re.students)+'명 ('+lr+'%)</b></div>'+
  '<div><span>알림을 켠 학부모</span><span>'+n(re.push_parents)+'명</span></div><div><span>알림을 켠 강사</span><span>'+n(re.push_teachers)+' / '+n(re.teachers)+'명</span></div>'+(re.teacher_alerts||[]).map(function(x){return '<div><span>· '+esc(x.name||'')+' 선생님</span><span>'+(x.push&&x.mode?'<span class="tag ok">'+esc(x.mode)+'</span>':'<span class="tag warn">미설정</span>')+(x.classes_checked?' <span class="tag ok">반확인✓</span>':'')+(x.makeup_tried?' <span class="tag ok">보강✓</span>':'')+'</span></div>'}).join('')+'</div>'+
  (lr<50?'<p class="sub" style="margin-top:8px">수업 피드백·공지는 앱에 연결된 학부모에게만 닿습니다. 재원생 학부모 가입 안내를 먼저 보내 주세요.</p>':'')+'</div>';
 var CP=d.captures||[], RL={parent:'학부모',teacher:'강사',desk:'관리자',manager:'지점장'};
 h+='<div class="card'+(CP.length?' fbwarn':'')+'" style="cursor:default"><h3>학습지 캡처 시도 (최근 7일)</h3>'+(CP.length?'<div class="list">'+CP.map(function(x){
   return '<div><span><b>'+esc(x.who)+'</b> <span class="sub">'+esc(RL[x.role]||'')+' · '+x.n+'회 · 마지막 '+esc(md(String(x.last).slice(0,10)))+'</span><br><span class="sub">'+esc(x.what||'')+'</span></span>'+(x.blocked?'<button type="button" class="sm" data-cunb="'+esc(x.user)+'">🔒 잠금 풀기</button>':'')+'</div>' }).join('')+'</div>'
   :'<p class="sub">캡처·인쇄·저장 시도가 없습니다.</p>')+'<p class="sub" style="margin-top:8px">컴퓨터의 캡처 키·단축키, 인쇄, 길게 누르기(오른쪽 클릭)를 기록합니다. 7일 안에 3번이면 학습지가 잠기고 원장님께 알림이 갑니다. 휴대폰 화면 캡처는 정식 앱부터 잡힙니다.</p></div>';
 // 강사별 월별 출석 학생 수
 var TT=S.tmt; if(TT&&TT.months&&TT.months.length){ var MO=TT.months, lastM=MO[MO.length-1];
  h+='<div class="card"><h3>강사별 월별 출석 학생 수</h3><p class="sub" style="margin:0 0 8px">그 달에 한 번이라도 출석한 학생 수입니다. (원장님만 보입니다)</p>'+ttChart(TT)+'<div class="stt" style="overflow-x:auto"><table><thead><tr><th>강사</th>'+MO.map(function(m){ return '<th>'+(+m.slice(5))+'월'+(m===lastM?'*':'')+'</th>' }).join('')+'</tr></thead><tbody>'+
   (TT.teachers||[]).map(function(t){ return '<tr><td>'+esc(t.name)+'</td>'+MO.map(function(m){ var v=(t.by||{})[m]; return '<td>'+(v==null?'-':v)+'</td>' }).join('')+'</tr>' }).join('')+'</tbody></table></div>'+
   '<p class="sub" style="margin-top:8px;color:#8E1F1F;font-weight:700">10월까지는 출석 기록이 일부만 들어와 있어 숫자가 작습니다. 11월부터 전체가 들어오므로 <b>11월 이후만 믿고 비교</b>해 주세요. * 표시는 이번 달 중간까지입니다.</p></div>' }
 return h;
}
function vStat(){
 var h='<h2>숫자 기록</h2>', d=S.st;
 if(!d) return h+'<div class="card"><p class="sub">불러오는 중입니다.</p></div>';
 var D=d.days||[], t=d.totals||{}, z=D[0]||{};
 function n(v){ return (v||0).toLocaleString('ko-KR') }
 function sum(k,m){ return D.slice(0,m).reduce(function(a,x){return a+(x[k]||0)},0) }
 function wk(k){ return n(sum(k,7)) }
 h+='<p class="sub" style="margin:-6px 0 12px">오늘 '+esc(String(z.day||'').slice(5).replace('-','/'))+' 기준 · 매일 자정에 새 줄이 생깁니다</p>';
 h+='<div class="grid2 k4">'+
  '<div class="kpi"><b>'+n(z.visitors)+'명</b><span>오늘 홈페이지 방문</span></div>'+
  '<div class="kpi"><b>'+n((z.join_parent||0)+(z.join_staff||0))+'명</b><span>오늘 가입</span></div>'+
  '<div class="kpi"><b>'+n((z.out_enrolled||0)+(z.out_other||0))+'명</b><span>오늘 탈퇴</span></div>'+
  '<div class="kpi"><b>'+n((z.consult||0)+(z.wait||0))+'건</b><span>오늘 상담·대기 신청</span></div></div>';
 var rate=t.students?Math.round((t.students_linked||0)/t.students*100):0;
 h+='<div class="card hl"><p class="sub">재원생 학부모 앱 가입</p><div class="row" style="margin-top:4px"><b class="big" style="font-size:30px">'+n(t.students_linked)+'명</b><span class="sub">재원생 '+n(t.students)+'명 중 '+rate+'%</span></div>'+
  '<div class="bar"><i style="width:'+Math.min(100,rate)+'%"></i></div></div>';
 h+='<div class="card"><h3>지금 회원</h3><div class="list">'+
  '<div><span>승인된 학부모</span><b>'+n(t.parents)+'명</b></div>'+
  '<div><span>· 재원생 학부모</span><span>'+n(t.parents_enrolled)+'명</span></div>'+
  '<div><span>· 비재원 학부모</span><span>'+n((t.parents||0)-(t.parents_enrolled||0))+'명</span></div>'+
  '<div><span>강사</span><span>'+n(t.teachers)+'명</span></div>'+
  '<div><span>승인 대기</span><span>'+n(t.pending)+'명</span></div>'+
  '<div><span>지금까지 탈퇴</span><span>'+n(t.out_total)+'명</span></div></div></div>';
 h+='<div class="card"><h3>최근 7일 합계</h3><div class="list">'+
  '<div><span>홈페이지 방문(하루 첫 방문 기준)</span><b>'+wk('visitors')+'명</b></div>'+
  '<div><span>홈페이지 페이지 열람</span><span>'+wk('views')+'회</span></div>'+
  '<div><span>앱 연 기기 (날마다 센 합)</span><span>'+wk('app')+'대</span></div>'+
  '<div><span>학부모 가입</span><span>'+wk('join_parent')+'명</span></div>'+
  '<div><span>승인 · 재원 / 비재원</span><span>'+wk('ok_enrolled')+' / '+wk('ok_other')+'명</span></div>'+
  '<div><span>탈퇴 · 재원 / 비재원</span><span>'+wk('out_enrolled')+' / '+wk('out_other')+'명</span></div>'+
  '<div><span>홈페이지 상담 / 대기 신청</span><span>'+wk('consult')+' / '+wk('wait')+'건</span></div>'+
  '<div><span>베타 테스터 신청</span><span>'+wk('beta')+'명</span></div></div></div>';
 var W=['일','월','화','수','목','금','토'];
 h+='<div class="card"><h3>날짜별 (최근 14일)</h3><div class="stt"><table><thead><tr><th>날짜</th><th>방문</th><th>열람</th><th>앱</th><th>가입</th><th>승인<br><small>재원/비재원</small></th><th>탈퇴<br><small>재원/비재원</small></th><th>상담</th><th>대기</th></tr></thead><tbody>'+
  D.map(function(x){
   return '<tr><td>'+esc(x.day.slice(5).replace('-','/'))+' '+W[new Date(x.day+'T12:00:00Z').getUTCDay()]+'</td><td>'+n(x.visitors)+'</td><td>'+n(x.views)+'</td><td>'+n(x.app)+'</td><td>'+n((x.join_parent||0)+(x.join_staff||0))+'</td><td>'+n(x.ok_enrolled)+'/'+n(x.ok_other)+'</td><td>'+n(x.out_enrolled)+'/'+n(x.out_other)+'</td><td>'+n(x.consult)+'</td><td>'+n(x.wait)+'</td></tr>' }).join('')+
  '</tbody></table></div></div>';
 var P=t.pages||[], NM={index:'첫 화면',consult:'반·상담',fees:'교습비',programs:'프로그램',special:'방학 특강',member:'앱·회원',beta:'베타 신청',privacy:'개인정보',
   'account-delete':'회원 탈퇴'};
 if(P.length) h+='<div class="card"><h3>많이 본 페이지 (14일)</h3><div class="list">'+P.map(function(x){return '<div><span>'+esc(NM[x.page]||x.page)+'</span><span>'+n(x.views)+'회</span></div>'}).join('')+'</div></div>';
 return h+tip('홈페이지 방문은 기기 정보 없이 하루 합계만 셉니다. 같은 기기는 하루 한 번만 방문자로 셉니다. 홈페이지 방문 기록은 2026년 11월 20일부터 쌓입니다.');
}
function vSet(){
 return '<h2>직원·설정</h2><div class="card"><h3>초대 링크</h3><p class="sub" style="margin-bottom:12px">링크를 받은 사람이 카카오로 가입하면 원장님 승인 뒤 화면이 열립니다.</p>'+
  '<button class="btn ghost" id="tinv" type="button">강사 초대 링크 만들기</button><div id="tinvm"></div>'+
  '<div style="height:10px"></div><button class="btn ghost" id="dinv" type="button">관리자(데스크) 초대 링크 만들기</button><div id="dinvm"></div>'+
  '<div style="height:10px"></div><button class="btn ghost" id="minv" type="button">지점장 초대 링크 만들기</button><div id="minvm"></div>'+
  '<p class="sub" style="margin-top:10px">잘못 신청했으면 「가입 승인」에서 역할(강사·데스크·지점장)을 바로 바꿀 수 있어요.</p></div>'+
  '<div class="card"><h3>알림</h3><button class="btn ghost" id="kak" type="button">카톡 알림 연결 (승인·상담 알림)</button><div id="kakm"></div></div>'+
  '<div class="card"><h3>미리보기</h3><button class="btn ghost" id="pv" type="button">학부모 가입 화면 미리보기</button></div>'+
  '<div class="legacy"><div id="beta"></div><div id="usage"></div></div>';
}

/* ── 알림음 (앱이 열려 있을 때) ── */
var SND={solomon:'솔로몬',crown:'왕관 팡파르',xylo:'실로폰 계단',orgel:'오르골 별',kalimba:'칼림바',bubble:'물방울',ding:'띵동'}, AC=null;
function sndPref(){ try{ var v=JSON.parse(localStorage.getItem('js_snd')||'null'); if(v){ if(!SND[v.s]||!v.v2){ v.s='solomon'; v.v2=1; localStorage.setItem('js_snd',JSON.stringify(v)) } return v } }catch(e){} return {on:true,s:'solomon'} }
function sndSync(){ try{ var on=sndPref().on!==false; caches.open('js-pref').then(function(c){ return c.put('/__snd', new Response(on?'on':'off')) }) }catch(e){} }
function sndSave(v){ try{ localStorage.setItem('js_snd',JSON.stringify(v)) }catch(e){} sndSync() }
function ac(){ try{ if(!AC) AC=new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); }catch(e){ AC=null } return AC }
function tone(c,f,t0,dur,vol,type,f2){ var o=c.createOscillator(), g=c.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t0); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t0+dur*0.6);
 g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(vol,t0+0.015); g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0+dur+0.05) }
function glock(c,f,t,d,v){ tone(c,f,t,d,v); tone(c,f*2.76,t,d*0.25,v*0.18); tone(c,f*5.4,t,d*0.1,v*0.06) }
function brass(c,f,t,d,v){ tone(c,f,t,d,v,'triangle'); tone(c,f*2,t,d*0.8,v*0.35,'triangle'); tone(c,f*1.003,t,d,v*0.5,'sawtooth') }
function playSnd(name){ var c=ac(); if(!c) return; var t=c.currentTime+0.03;
 if(name==='solomon'){ glock(c,783.99,t,.35,.24); glock(c,783.99,t+.17,.35,.22); glock(c,1046.5,t+.36,1.5,.26);
   tone(c,523.25,t+.36,1.2,.06,'triangle'); tone(c,659.25,t+.36,1.2,.04,'triangle'); tone(c,783.99,t+.36,1.2,.035,'triangle');
   tone(c,2637,t+.62,.35,.07); tone(c,3135.96,t+.7,.35,.06); tone(c,3951.07,t+.78,.5,.05) }
 else if(name==='crown'){ brass(c,392,t,.14,.09); brass(c,523.25,t+.12,.14,.09); brass(c,659.25,t+.24,.14,.09); brass(c,783.99,t+.36,.7,.1); tone(c,1567.98,t+.36,.6,.03) }
 else if(name==='xylo'){ [1046.5,1174.66,1318.5,1567.98,1760,2093].forEach(function(f,i){ tone(c,f,t+i*.07,.35,.2); tone(c,f*4,t+i*.07,.08,.04) }); tone(c,2637,t+.48,.6,.16); tone(c,2093,t+.48,.6,.1) }
 else if(name==='orgel'){ [[1567.98,0],[1318.5,.18],[1046.5,.36],[1318.5,.54],[1567.98,.72],[2093,.9]].forEach(function(x){ tone(c,x[0],t+x[1],1.1,.14); tone(c,x[0]*3,t+x[1],.4,.025); tone(c,x[0]*2.01,t+x[1],.6,.03) }) }
 else if(name==='kalimba'){ [[880,0],[1046.5,.11],[1318.5,.22],[1046.5,.4],[1760,.52]].forEach(function(x){ tone(c,x[0],t+x[1],.5,.22,'triangle'); tone(c,x[0]*2.76,t+x[1],.12,.05) }) }
 else if(name==='bubble'){ [[600,1500,0],[800,2000,.16],[700,2400,.3]].forEach(function(x){ tone(c,x[0],t+x[2],.16,.25,'sine',x[1]) }) }
 else { tone(c,1318.5,t,0.9,0.28); tone(c,2637,t,0.5,0.05); tone(c,1046.5,t+0.32,1.3,0.26); tone(c,2093,t+0.32,0.7,0.05) } }
function sigOf(){ var g={n:{},r:{},a:{}};
 (S.notices||[]).forEach(function(n){ if(!n.read) g.n[n.id]=1 });
 (S.sreq||[]).forEach(function(r){ if(r.status==='접수') g.r[r.id]=1 });
 (S.myreq||[]).forEach(function(r){ g.r[r.id]=r.status });
 (S.kids||[]).forEach(function(k){ var a=(k.attendance||[])[0]; if(a) g.a[k.id]=a.day+a.status });
 return g }
function diff(o,n){ var m=[];
 Object.keys(n.n).forEach(function(k){ if(!o.n[k]) m.push('새 공지가 왔습니다') });
 Object.keys(n.r).forEach(function(k){ if(o.r[k]!==n.r[k]) m.push(C.role==='parent'?'보낸 신청의 답이 왔습니다':'새 상담·요청이 왔습니다') });
 Object.keys(n.a).forEach(function(k){ if(o.a[k]!==n.a[k]) m.push('출결이 기록되었습니다') });
 return m }
function poll(){ if(document.hidden||!document.getElementById('app')) return; var old=S.sig||sigOf();
 load().then(function(){ var nw=sigOf(), m=diff(old,nw); S.sig=nw;
  if(!m.length) return; starAlert(m[0], m.length>1?'새 소식 '+m.length+'건':'');
  var typing=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if(!typing&&!S.asgOpen) render() }).catch(function(){}) }
/* 학부모: 알림이 울리는 시간(한국 시간). 서버 profiles.notify_hours에 저장되어 그분의 모든 휴대폰에 함께 적용되고, 비어 있으면 08~22. 시간 밖 알림은 소리 없이 표시만(sw.js), 등·하원(now)은 늘 울림 */
function nHrs(){ var m=/^(\d\d)~(\d\d)$/.exec((C&&C.role==='parent'&&C.p&&C.p.notify_hours)||''); return m?[+m[1],+m[2]]:[8,22] }
function nHrsRow(){ var h=nHrs(), op=function(a,b,v){ var o=''; for(var i=a;i<=b;i++) o+='<option value="'+i+'"'+(i===v?' selected':'')+'>'+(i<10?'0':'')+i+':00</option>'; return o };
 return '<div class="nhr"><b>울리는 시간</b><span><select id="nhF" aria-label="울리기 시작하는 시간">'+op(8,21,h[0])+'</select><i>–</i><select id="nhT" aria-label="울림이 끝나는 시간">'+op(9,22,h[1])+'</select></span></div><p class="sub">그 밖의 시간에는 소리 없이 표시만 됩니다. 등원 알림은 늘 바로 울립니다.</p>' }
function nHrsSave(id){ var a=$('#nhF'), b=$('#nhT'); if(!a||!b) return; if(C.pv){ toast('미리보기에서는 저장하지 않습니다'); render(); return } var f=+a.value, t=+b.value; if(f>=t){ if(id==='nhF') t=22; else f=8 } a.disabled=b.disabled=true;
 rpc('set_notify_hours',{p_from:f,p_to:t}).then(function(v){ C.p.notify_hours=v||null; toast('저장했습니다'); render() }).catch(function(){ toast('저장하지 못했습니다. 다시 골라 주세요'); render() }) }
function sndCard(){ var p=sndPref(), on=!!p.on;
 return '<div class="sndbar'+(on?' on':'')+'"><div class="row"><div><h3 style="margin:0">'+(on?'🔔':'🔕')+' 알림음</h3><p class="sub">'+(on?'켜 두면 새 소식에 소리가 납니다':'새 소식이 와도 소리가 나지 않습니다')+'</p></div>'+
  '<button class="sw'+(on?' on':'')+'" data-snd-on="1" role="switch" aria-checked="'+on+'" aria-label="알림음"><span>'+(on?'켜짐':'꺼짐')+'</span><b></b></button></div>'+
  (on?'<div class="seg" style="margin:14px 0 0;flex-wrap:wrap;overflow:visible">'+Object.keys(SND).map(function(k){return '<button class="sm'+(p.s===k?' on':'')+'" data-snd="'+k+'">♪ '+SND[k]+'</button>'}).join('')+'</div>'+(C.role==='parent'?nHrsRow():'')+
  (/android/i.test(navigator.userAgent)?'<p class="sub" style="margin-top:14px">앱을 닫아 둘 때도 솔로몬 소리로 받으려면 <a class="link" href="/assets/solomon-signature.mp3" download="주니어솔로몬_알림음.mp3">소리 파일 받기</a> → 휴대폰 설정 → 알림 → 크롬 → juniorsolomon.com → 소리에서 이 파일을 고르세요.</p>':''):'')+'</div>' }

/* ── 큰 별 알림 (앱이 열려 있을 때) ── */
var STAR='<svg viewBox="-120 -120 240 240" width="150" height="150"><defs><radialGradient id="sg" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".55" stop-color="#E8C980"/><stop offset="1" stop-color="#B8975A"/></radialGradient></defs><path d="M0,-118 C11,-28 28,-11 118,0 C28,11 11,28 0,118 C-11,28 -28,11 -118,0 C-28,-11 -11,-28 0,-118 Z" fill="url(#sg)"/></svg>';
var CBOOK='<svg viewBox="0 0 96 80" width="150" height="125" aria-hidden="true"><image href="/assets/crown_gold.svg" x="25" y="10" width="46" height="27.3"/><path d="M48 46 C40 40 24 40 10 44 V72 C24 68 40 68 48 74 Z" fill="#fff" stroke="#5F3D66" stroke-width="3" stroke-linejoin="round"/><path d="M48 46 C56 40 72 40 86 44 V72 C72 68 56 68 48 74 Z" fill="#F6F0FA" stroke="#5F3D66" stroke-width="3" stroke-linejoin="round"/><path d="M17 52 C26 50 36 51 42 54 M17 59 C26 57 36 58 42 61 M54 54 C60 51 70 50 79 52 M54 61 C60 58 70 57 79 59" stroke="#B9A9C6" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function starAlert(title, body, go, now){
 var old=document.getElementById('jsStar'); if(old) old.remove();
 var el=document.createElement('div'); el.id='jsStar'; el.className='star-bg';
 el.innerHTML='<div class="star-box"><div class="star-big">'+CBOOK+'</div><span class="sp s1"></span><span class="sp s2"></span><span class="sp s3"></span>'+
  '<b>'+esc(title)+'</b>'+(body?'<p>'+esc(body)+'</p>':'')+'<button type="button" class="btn">'+(go?'바로 보기':'확인')+'</button></div>';
 el.addEventListener('click',function(e){ if(e.target===el||e.target.tagName==='BUTTON'){ el.remove(); if(go&&e.target.tagName==='BUTTON'){ var h=String(go).split('#')[1]||''; h=h.replace(/[^a-z]/g,''); if(h&&VIEWS[h]&&C&&!C.pv){ S.tab=h; history.pushState({jsTab:h},'',''); render(); window.scrollTo(0,0) } } } });
 (document.getElementById('app')||document.body).appendChild(el);
 var m=nMode(), p=sndPref(), hk=new Date(Date.now()+9*3600e3).getUTCHours(), nh=nHrs(), night=!now&&(hk>=22||hk<8||hk<nh[0]||hk>=nh[1]); if(!go&&!night&&m!=='무음'&&m!=='진동'&&p.on) playSnd(p.s);
 try{ if(!go&&!night&&m!=='무음') navigator.vibrate&&navigator.vibrate(m==='진동'?[300,120,300,120,600]:[80,60,80,60,220]) }catch(e){}
}
function openTarget(u){ try{ var x=new URL(u||'',location.origin), h=(x.hash||'').slice(1).replace(/[^a-z]/g,''), tk=parseInt(x.searchParams.get('tk'),10); if(!h||!VIEWS[h]||!C||C.pv) return false; var st=document.getElementById('jsStar'); if(st) st.remove(); tkShut(); if(h==='talk'){ tkHome(); S.tkFresh=0 } S.tab=h; history.pushState({jsTab:h},'',''); render(); window.scrollTo(0,0); if(h==='talk'&&tk>0) tkEnter(tk); var sr=parseInt(x.searchParams.get('sr'),10); if(h==='talk'&&sr>0) srEnter(sr); return true }catch(e){ return false } }
function tapGuess(t){ var x=(t.title||'')+' '+(t.body||''); return /승인 대기|가입/.test(x)?'approve':/미결 과제|피드백/.test(x)?'fbw':/상담|요청|버튼을 눌렀/.test(x)?'req':/보강/.test(x)?'mk':/원장님께 전하기/.test(x)?'note':/자리 났어요/.test(x)?'wait':'' }
function whyBar(title,body){ try{ var o=document.getElementById('jsWhy'); if(o) o.remove(); var el=document.createElement('div'); el.id='jsWhy'; el.className='why-bar';
 el.innerHTML='<div class="why-t">🔔 방금 누른 알림</div><b>'+esc(title||'새 소식')+'</b>'+(body?'<p>'+esc(body)+'</p>':'')+'<button type="button" class="sm">닫기</button>';
 el.querySelector('button').addEventListener('click',function(){ el.remove() }); document.body.appendChild(el) }catch(e){} }
function showTap(){ try{ caches.open('js-pref').then(function(c){ return c.match('/__tap').then(function(r){ if(!r) return; return r.json().then(function(t){ c.delete('/__tap'); if(!t||Date.now()-t.t>10*60*1000||!window.JSApp||!C) return; var ok=openTarget(t.url); if(!ok&&C.role!=='parent'&&!C.pv){ var g=tapGuess(t); if(g) ok=openTarget('/member.html#'+g) } if(ok) whyBar(t.title,t.body); else starAlert(t.title||'새 소식',t.body||'',t.url||'/member.html') }) }) }).catch(function(){}) }catch(e){} }
navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',function(e){
 if(e.data&&e.data.jsTap){ showTap(); return }
 if(e.data&&e.data.jsPush&&!document.hidden){ starAlert(e.data.title,e.data.body,'',e.data.now===true); if(window.JSApp&&C) load().then(function(){ S.sig=sigOf(); render() }) }
});


/* ── 알림 방식 (강사 필수: 소리 / 진동 / 무음) ── */
var NMODE={'소리':'휴대폰 알림음과 진동으로 알립니다','진동':'길게 진동으로 알립니다 (휴대폰을 진동 모드로 두면 소리 없이 진동만)','무음':'소리·진동 없이 잠금 화면에 알림만 띄웁니다'};
function nMode(){ try{ return localStorage.getItem('js_nmode')||'' }catch(e){ return '' } }
function nModeSave(m, server){ try{ localStorage.setItem('js_nmode',m) }catch(e){}
 try{ caches.open('js-pref').then(function(c){ return c.put('/__nmode', new Response(m)) }) }catch(e){}
 if(server!==false&&!C.pv) return rpc('set_notify_mode',{p_mode:m}).then(function(){ C.p.notify_mode=m }).catch(function(){}); return Promise.resolve() }
function gateCard(st){
 var m=nMode();
 var how={ios:'<p class="sub" style="margin-top:12px">아이폰은 먼저 이 화면을 <b>홈 화면에 추가</b>한 뒤, 그 아이콘으로 다시 열어 알림을 켜야 합니다.</p><button class="btn" type="button" id="pushIos" style="margin-top:10px">홈 화면에 추가하는 법</button>',
  denied:'<p class="sub" style="margin-top:12px">이 휴대폰에서 알림이 막혀 있습니다. 휴대폰 <b>설정 → 알림</b>에서 juniorsolomon.com(또는 주니어솔로몬)을 허용한 뒤 이 화면을 새로 열어 주세요.</p>',
  unsupported:'<p class="sub" style="margin-top:12px">이 브라우저는 알림을 받을 수 없습니다. 크롬(안드로이드)이나 홈 화면에 추가한 앱(아이폰)으로 열어 주세요.</p>',
  off:'<button class="btn" type="button" id="pushOn" style="margin-top:14px"'+(m?'':' disabled')+'>'+(m?'「'+m+'」으로 알림 켜기':'먼저 알림 방식을 고르세요')+'</button>'}[st]||'';
 return '<div class="card fbwarn" style="cursor:default"><b>✦ 알림 설정이 필요합니다 (필수)</b>'+
  '<span>학부모 상담·요청, 보강 신청이 들어오거나 미결 과제(안 나간 피드백, 보강 출석 체크)가 있을 때 바로 알려 드립니다. 셋 중 하나를 고르고 알림을 켜면 화면이 열립니다.<br>밤 10시~아침 8시에는 소리·진동 없이 알림만 오고, 선생님 수업 중에 온 알림은 모아 두었다가 수업이 끝나면 한 번에 보내 드립니다.</span>'+
  '<div class="seg" style="margin:14px 0 0;flex-wrap:wrap;overflow:visible">'+Object.keys(NMODE).map(function(k){return '<button type="button" class="sm'+(m===k?' on':'')+'" data-nmode="'+k+'">'+(k==='소리'?'🔔 소리':k==='진동'?'📳 진동':'🔕 무음 알림')+'</button>'}).join('')+'</div>'+
  (m?'<p class="sub" style="margin-top:8px">'+esc(NMODE[m])+'</p>':'')+how+'</div>';
}
function modeCard(){ var m=nMode();
 return '<div class="card"><div class="row"><div><h3 style="margin:0">알림 방식 · '+esc(m)+'</h3><p class="sub">'+esc(NMODE[m]||'')+'</p></div></div>'+
  '<div class="seg" style="margin:12px 0 0;flex-wrap:wrap;overflow:visible">'+Object.keys(NMODE).map(function(k){return '<button type="button" class="sm'+(m===k?' on':'')+'" data-nmode="'+k+'">'+(k==='소리'?'🔔 소리':k==='진동'?'📳 진동':'🔕 무음 알림')+'</button>'}).join('')+'</div>'+
  '<p class="sub" style="margin-top:8px">알림 끄기는 없습니다. 밤 10시~아침 8시는 자동으로 무음, 수업 중 알림은 수업이 끝나면 한 번에 옵니다.</p></div>' }
function teacherGate(){
 var sl=$('#pushSlot'), tl=$('#tTiles'), ck=$('#ckSlot'); if(!sl) return;
 if(!nMode()&&C.p.notify_mode) nModeSave(C.p.notify_mode,false);
 pushState().then(function(st){
  var ok=st==='on'&&!!nMode();
  if(ok&&!C.p.notify_mode) nModeSave(nMode());
  sl.innerHTML=ok?'<button type="button" class="nmline" data-nmopen="1">'+(nMode()==='소리'?'🔔':nMode()==='진동'?'📳':'🔕')+' 알림 방식 · '+esc(nMode())+' <u>바꾸기</u></button>':gateCard(st); if(tl) tl.hidden=!ok;
  var o=sl.querySelector('[data-nmopen]'); if(o) o.onclick=function(){ sl.innerHTML=modeCard(); sl.querySelectorAll('[data-nmode]').forEach(function(b){ b.onclick=function(){ nModeSave(b.dataset.nmode); toast('알림 방식: '+b.dataset.nmode); teacherGate() } }) };
  sl.querySelectorAll('[data-nmode]').forEach(function(b){ b.onclick=function(){ nModeSave(b.dataset.nmode); teacherGate() } });
  var b=$('#pushOn'); if(b) b.onclick=function(){ if(!nMode()) return; nModeSave(nMode()).then(function(){ pushOn(b) }) };
  var i=$('#pushIos'); if(i) i.onclick=function(){ window.JSInstall&&JSInstall.open('ios') };
  if(ck) ck.innerHTML=ok?checklistCard():'';
 });
}
function ckMark(item){ var f=item==='classes'?'classes_checked_at':'makeup_tried_at'; if(C.p[f]) return; C.p[f]=new Date().toISOString();
 rpc('teacher_checklist_mark',{p_item:item}).catch(function(){ C.p[f]=null }) }
function checklistCard(){
 var items=[['classes','반과 학생이 맞게 들어갔는지 확인하기','tboard',!!C.p.classes_checked_at],['makeup','보강 만들어보기','mk',!!C.p.makeup_tried_at]].filter(function(x){return !x[3]});
 if(!items.length) return '';
 return '<div class="card hl"><h3 style="margin:0 0 4px">✅ 새 기능 체크리스트</h3><p class="sub">업데이트된 기능을 하나씩 확인해 주세요.</p>'+
  '<div class="list" style="margin-top:10px">'+items.map(function(x){ return '<button type="button" class="row" style="width:100%;align-items:center;padding:10px 0;border-top:1px solid #eee;background:none;border-left:none;border-right:none;text-align:left" data-go="'+x[2]+'"><span>⬜️ '+esc(x[1])+'</span><span class="sub">해보기 ›</span></button>' }).join('')+'</div></div>'
}

/* ── 메이크에듀 원생과 맞는 학부모 한 번에 승인 ── */
function bulkLoad(){ var sl=$('#bulkSlot'); if(!sl) return;
 rpc('admin_bulk_candidates').then(function(L){ L=L||[]; S.bulk=L;
  if(!L.length){ sl.innerHTML=''; return }
  sl.innerHTML='<div class="card hl"><h3 style="margin:0 0 4px">메이크에듀 원생과 맞는 학부모 '+L.length+'명</h3><p class="sub">자녀 이름과 생년월일(또는 보호자 번호)이 메이크에듀 재원생과 하나로 맞는 분만 모았습니다. 확인 후 한 번에 승인하세요.</p>'+
   '<div class="list" style="margin-top:10px">'+L.map(function(x){ return '<label style="display:flex;gap:10px;align-items:flex-start;padding:8px 0"><input type="checkbox" data-bk="'+x.id+'" checked style="margin-top:4px"><span><b>보호자 '+esc(x.nickname||'')+'</b><br><span class="sub">'+(x.kids||[]).map(function(k){return esc(k.child)+' → '+esc(k.name)+' '+esc(k.grade||'')+' '+esc(k.school||'')}).join('<br>')+'</span></span></label>' }).join('')+'</div>'+
   '<button class="btn" type="button" id="bulkGo" style="margin-top:12px">선택한 '+L.length+'명 한 번에 승인</button></div>';
  var upd=function(){ var n=sl.querySelectorAll('[data-bk]:checked').length, b=$('#bulkGo'); b.textContent='선택한 '+n+'명 한 번에 승인'; b.disabled=!n };
  sl.querySelectorAll('[data-bk]').forEach(function(c){ c.onchange=upd });
  $('#bulkGo').onclick=function(){ var ids=[].map.call(sl.querySelectorAll('[data-bk]:checked'),function(c){return c.dataset.bk}); if(!ids.length) return;
   var b=this; b.disabled=true; b.textContent='승인하는 중…';
   rpc('admin_bulk_approve',{p_ids:ids}).then(function(r){ toast((r&&r.approved||0)+'명 승인했습니다'+(r&&r.skipped?' · '+r.skipped+'명은 따로 확인해 주세요':'')); bulkLoad(); C.L.admin(C.role==='admin') })
    .catch(function(){ b.disabled=false; upd(); toast('승인하지 못했습니다. 다시 눌러 주세요') }) };
 }).catch(function(){ sl.innerHTML='' });
}

/* ── 앱 아이콘 위 숫자: 앱을 열면 지움 ── */
function badgeClear(){ try{ caches.open('js-pref').then(function(c){ return c.put('/__badge', new Response('0')) }) }catch(e){}
 try{ navigator.clearAppBadge&&navigator.clearAppBadge().catch(function(){}) }catch(e){}
 try{ navigator.serviceWorker&&navigator.serviceWorker.getRegistration('/').then(function(r){ if(r) r.getNotifications().then(function(ns){ ns.forEach(function(n){ n.close() }) }) }) }catch(e){} }
badgeClear(); document.addEventListener('visibilitychange',function(){ if(!document.hidden) badgeClear() });

/* ── 휴대폰 푸시 알림 받기 ── */
function pushSupported(){ return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window }
function iosNotInstalled(){ var ios=/iphone|ipad|ipod/i.test(navigator.userAgent); return ios&&!(navigator.standalone||matchMedia('(display-mode: standalone)').matches) }
function b64(u){ var p='='.repeat((4-u.length%4)%4), s=atob((u+p).replace(/-/g,'+').replace(/_/g,'/')), a=new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a }
function pushState(){
 if(C.pv) return Promise.resolve(C.pv.kind==='parent'&&!C.pv.sample?'off':'none');
 if(iosNotInstalled()) return Promise.resolve('ios');
 if(!pushSupported()) return Promise.resolve('unsupported');
 if(Notification.permission==='denied') return Promise.resolve('denied');
 return navigator.serviceWorker.getRegistration('/').then(function(r){ return r?r.pushManager.getSubscription():null }).then(function(s){ return s&&Notification.permission==='granted'?'on':'off' }).catch(function(){ return 'off' });
}
function pushCard(st){
 if(st==='none'||st==='on') return '';
 var msg={off:C.role==='parent'?'수업 피드백·공지·보강 소식이 오면 휴대폰 잠금 화면에 별 알림이 뜹니다.':'승인 대기·상담 신청이 오면 휴대폰 잠금 화면에 별 알림이 뜹니다.',
  ios:'아이폰은 먼저 홈 화면에 앱을 추가한 뒤, 그 아이콘으로 열어서 켜야 합니다.',
  denied:'이 휴대폰에서 알림이 꺼져 있습니다. 휴대폰 설정 → 알림에서 juniorsolomon.com(또는 주니어솔로몬)을 허용해 주세요.',
  unsupported:'이 브라우저는 푸시 알림을 지원하지 않습니다. 크롬이나 사파리(홈 화면 앱)에서 열어 주세요.'}[st];
 var btn=st==='off'?'<button class="btn" type="button" id="pushOn">휴대폰 알림 받기</button>':st==='ios'?'<button class="btn" type="button" id="pushIos">홈 화면에 추가하는 법</button>':'';
 if(C.role==='parent'&&(st==='off'||st==='ios')){
  var bell='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="#5F3D66" d="M12 3a6 6 0 0 0-6 6v3.6L4.5 16v1.5h15V16L18 12.6V9a6 6 0 0 0-6-6zm0 18a2.3 2.3 0 0 0 2.2-1.7H9.8A2.3 2.3 0 0 0 12 21z"/></svg>';
  var how2=st==='ios'?'<ol class="pb-steps"><li>아래 공유 단추(네모에 위쪽 화살표) → 「홈 화면에 추가」</li><li>홈 화면의 「주니어솔로몬」 아이콘으로 열기</li><li>이 카드의 「알림 켜기」 → 「허용」</li></ol><button class="btn pb-btn" type="button" id="pushIos">홈 화면에 추가하는 법 보기</button>':'<button class="btn pb-btn" type="button" id="pushOn">알림 켜기</button>';
  return '<div class="card pushbig"><div class="pb-bell">'+bell+'</div><h3>우리 아이 수업 피드백,<br>알림으로 바로 받아 보세요</h3><p>지금은 알림이 꺼져 있어 새 피드백이 와도 모릅니다</p>'+how2+'</div>';
 }
 return '<div class="card note"><h3 style="margin:0 0 4px">✦ 휴대폰 알림이 아직 꺼져 있습니다</h3><p class="sub" style="margin-bottom:'+(btn?'14px':'0')+'">'+msg+'</p>'+btn+'</div>';
}
function pushOn(btn){
 btn.disabled=true; btn.textContent='연결하는 중…';
 Notification.requestPermission().then(function(p){
  if(p!=='granted') throw new Error('denied');
  return Promise.all([navigator.serviceWorker.register('/sw.js').then(function(){ return navigator.serviceWorker.ready }), C.sb.functions.invoke('kakao-alert',{body:{action:'push_key'}})]);
 }).then(function(a){
  var reg=a[0], key=a[1].data&&a[1].data.key; if(!key) throw new Error('key');
  return reg.pushManager.getSubscription().then(function(s){ return s||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key)}) });
 }).then(function(sub){
  return C.sb.functions.invoke('kakao-alert',{body:{action:'push_subscribe',sub:sub.toJSON()}});
 }).then(function(r){
  if(!r.data||!r.data.ok) throw new Error('save');
  if(C.real==='admin') return C.sb.functions.invoke('kakao-alert',{body:{action:'push_test'}});
  return navigator.serviceWorker.ready.then(function(reg){ var m=nMode(); return reg.showNotification('✦ 알림이 연결되었습니다',{body:'새 소식이 오면 이렇게 알려 드립니다.',icon:'/assets/icon-192.png',badge:'/assets/badge-star.png',silent:m==='무음',vibrate:m==='무음'?undefined:m==='진동'?[300,120,300,120,600]:[80,60,80,60,220],tag:'js-test'}) });
 }).then(function(){ toast('연결했습니다. 시험 알림을 보냈습니다'); render() })
 .catch(function(e){ btn.disabled=false; btn.textContent='휴대폰 알림 받기'; toast(String(e&&e.message)==='denied'?'알림을 허용해야 받을 수 있습니다':'연결하지 못했습니다. 다시 눌러 주세요') });
}

/* ── 승인 축하: 별이 쏟아짐 (처음 한 번) ── */
function welcome(){
 if(C.real==='admin'||C.pv) return;
 var k='js_welcome_'+C.p.id; try{ if(localStorage.getItem(k)) return; localStorage.setItem(k,'1') }catch(e){ return }
 var who=C.role==='parent'?'학부모님':C.role==='teacher'?((C.p.teacher_name||'')+' 선생님').trim():'선생님';
 var el=document.createElement('div'); el.className='shower';
 var h=''; for(var i=0;i<46;i++){ var sz=8+Math.random()*22, l=Math.random()*100, d=2.4+Math.random()*2.6, dl=Math.random()*1.8, r=Math.random()*360;
  h+='<i style="left:'+l.toFixed(1)+'%;width:'+sz.toFixed(0)+'px;height:'+sz.toFixed(0)+'px;animation-duration:'+d.toFixed(2)+'s,1.1s;animation-delay:'+dl.toFixed(2)+'s,'+dl.toFixed(2)+'s;--r:'+r.toFixed(0)+'deg"></i>' }
 el.innerHTML=h+'<div class="star-box wel"><div class="star-big">'+STAR+'</div><b>환영합니다</b><p>'+esc(who)+', 가입이 승인되었습니다.<br>이제 주니어솔로몬 화면을 쓸 수 있습니다.</p><button type="button" class="btn">시작하기</button></div>';
 el.addEventListener('click',function(e){ if(e.target.tagName==='BUTTON'){ el.remove() } });
 document.getElementById('app').appendChild(el);
 var p=sndPref(); if(p.on){ playSnd('solomon'); }
 setTimeout(function(){ el.classList.add('done') },6000);
}

/* ── 홈페이지와 한 세트: 이벤트·방학 특강 (assets/site-data.js 하나에서 읽음) ── */
function todayK(){ return kst().day }
function events(){ var D=window.JS_DATA||{}, L=(D.events||[]).slice(), H=D.homePopup; if(H&&H.img&&!L.some(function(e){return e.id===H.id})) L.unshift({id:H.id,img:H.img,alt:H.alt,until:H.until}); return L.filter(function(e){ return !e.popupOnly&&todayK()<=e.until }) }
function specials(){ var D=window.JS_DATA||{}; var t=todayK(); return (D.specials||[]).filter(function(x){ return t<=x.end }) }
function evUnseen(){ try{ var seen=JSON.parse(localStorage.getItem('js_ev_seen')||'[]'); return events().filter(function(e){ return seen.indexOf(e.id)<0 }).length }catch(e){ return 0 } }
function evMarkSeen(){ try{ localStorage.setItem('js_ev_seen',JSON.stringify(events().map(function(e){return e.id}))) }catch(e){} }
function evCards(){
 var E=events(); if(!E.length) return '';
 return '<p class="hello" style="margin:4px 0 10px">Events</p>'+E.map(function(e){ return '<a class="card evc" role="button" tabindex="0" data-ev="'+esc(e.id)+'" style="cursor:pointer"><img src="/'+esc(e.img)+'" alt="'+esc(e.alt)+'" decoding="async">'+(e.title?'<b style="display:block;margin:10px 0 2px">'+esc(e.title)+'</b>':'')+'<span class="sub">~ '+md(e.until)+'까지 · '+(e.body?'글·포스터 보기':'포스터 보기')+' ›</span></a>' }).join('')+'<p class="hello" style="margin:18px 0 10px">Notices</p>';
}
/* 공지 이벤트 포스터를 앱 안에서 바로 열기 (홈페이지로 나가지 않음) */
function nImgUrl(path){ try{ return C.sb.storage.from('notice-img').getPublicUrl(path).data.publicUrl }catch(e){ return '' } }
function openNImg(path){
 var el=document.createElement('div');
 el.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(24,12,28,.93);overflow:auto;-webkit-overflow-scrolling:touch;padding:56px 12px 28px';
 el.innerHTML='<button type="button" class="evx" aria-label="닫기" style="position:fixed;top:12px;right:12px;z-index:1;min-height:44px;padding:0 16px;border:none;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;font-size:15px;font-weight:700">닫기 ✕</button><div style="max-width:560px;margin:0 auto"><img src="'+esc(nImgUrl(path))+'" alt="" style="display:block;width:100%;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.35)"></div>';
 function close(){ el.remove(); document.removeEventListener('keydown',onKey) }
 function onKey(ev){ if(ev.key==='Escape') close() }
 el.addEventListener('click',function(ev){ if(ev.target===el||ev.target.closest('.evx')) close() });
 document.addEventListener('keydown',onKey);
 (document.getElementById('app')||document.body).appendChild(el);
}
function openEvent(id){
 var E=events(), e=null; for(var i=0;i<E.length;i++){ if(E[i].id===id){ e=E[i]; break } } if(!e) return;
 var imgs=(e.imgs&&e.imgs.length)?e.imgs:[e.img];
 var el=document.createElement('div');
 el.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(24,12,28,.93);overflow:auto;-webkit-overflow-scrolling:touch;padding:56px 12px 28px';
 el.innerHTML='<button type="button" class="evx" aria-label="닫기" style="position:fixed;top:12px;right:12px;z-index:1;min-height:44px;padding:0 16px;border:none;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;font-size:15px;font-weight:700">닫기 ✕</button>'+
  '<div style="max-width:560px;margin:0 auto">'+(e.body?'<article style="background:#fff;color:#1E1A22;border-radius:14px;padding:22px 20px;margin:0 0 12px;font-size:15px;line-height:1.75;white-space:pre-line;word-break:keep-all">'+(e.title?'<h3 style="margin:0 0 14px;font-size:17px;color:#5F3D66">'+esc(e.title)+'</h3>':'')+esc(e.body)+'</article>':'')+(e.href?'<a href="'+esc(e.href)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:56px;margin:0 0 12px;border-radius:999px;background:#fff;color:#5F3D66;font-size:17px;font-weight:800;text-decoration:none">특강 과정 자세히 보기 ›</a>':'')+imgs.map(function(s){ return '<img src="/'+esc(s)+'" alt="'+esc(e.alt||'')+'" style="display:block;width:100%;margin:0 auto 12px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.35)">' }).join('')+'</div>';
 function close(){ el.remove(); document.removeEventListener('keydown',onKey) }
 function onKey(ev){ if(ev.key==='Escape') close() }
 el.addEventListener('click',function(ev){ if(ev.target===el||ev.target.closest('.evx')) close() });
 document.addEventListener('keydown',onKey);
 (document.getElementById('app')||document.body).appendChild(el);
 try{ evMarkSeen() }catch(_){}
}
function vSpecial(){
 var L=specials(), t=todayK();
 var h='<h2>방학 특강</h2><p class="sub" style="margin-bottom:14px">방학 동안만 열리는 임시 방입니다. 마지막 수업일이 지나면 자동으로 닫힙니다.</p>';
 if(!L.length) return h+'<div class="card"><p class="sub">지금은 모집 중인 특강이 없습니다.</p></div>';
 h+=L.map(function(x){ var closed=x.deadline&&t>x.deadline;
  return '<a class="card spc" href="/special.html#'+esc(x.id)+'"><img src="/'+esc(x.posters[0])+'" alt="'+esc(x.title)+' 포스터" loading="lazy"><div><span class="tag '+(closed?'g':'')+'">'+(closed?'모집 마감':'모집 중')+'</span><b>'+esc(x.title)+'</b><span class="sub">'+esc(x.sub)+'</span><span class="sub">'+esc(x.period)+'</span></div></a>' }).join('');
 return h+tip('카드를 누르면 포스터와 카톡 상담이 열립니다. 홈페이지 방학 특강과 같은 내용입니다.');
}
/* ── 원장 미리보기: 관리자·강사·학부모·승인 대기·비회원 화면 ── */
function pvCard(){
 if(C.real!=='admin'||C.pv) return '';
 var tn=(C.p&&C.p.teacher_name)||'장화연';
 return '<div class="card hl"><h3 style="margin:0 0 4px">강사로 들어가기</h3><p class="sub" style="margin-bottom:12px">'+esc(tn)+' 선생님 화면으로 바꿉니다. 내 반에 피드백을 쓰고 출결을 볼 때 쓰세요.</p><button type="button" class="btn" style="width:100%" data-pvlive="'+esc(tn)+'">강사로 들어가기</button></div>'+
  '<div class="card"><h3 style="margin:0 0 4px">다른 화면 미리보기</h3><p class="sub" style="margin-bottom:12px">그 사람이 보는 화면을 실제 자료로 봅니다. 고칠 곳을 찾을 때 쓰세요.</p>'+
  '<div class="seg" style="margin:0;flex-wrap:wrap;overflow:visible">'+[['desk','관리자'],['teacher','강사'],['parent','학부모'],['pending','승인 대기'],['guest','비회원']].map(function(x){return '<button class="sm" data-pv="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div></div>';
}
function pvBanner(){
 if(!C.pv) return '';
 return '<div class="pvbar"><span>'+(C.pv.sample?'샘플 화면 · '+esc(C.pv.label)+' · 가상 자료, 저장되지 않음':C.pv.live?'강사로 보는 중 · '+esc(C.pv.name)+' 선생님':'미리보기 · '+esc(C.pv.label))+'</span><button type="button" data-pvexit="1">'+(C.real==='admin'?'원장 화면으로':'지점장 화면으로')+'</button></div>';
}
function pvPick(kind){
 if(kind==='guest'){ location.href='/member.html?guest=1'; return }
 if(kind==='pending'){ C.L.openForm(null,true); return }
 if(kind==='desk'){ startPv({kind:'desk',label:'관리자 화면'}); return }
 rpc('admin_preview_people').then(function(pp){
  var list=kind==='teacher'?(pp.teachers||[]).map(function(t){return {v:t,l:t+' 선생님'}}):(pp.parents||[]).map(function(x){return {v:x.id,l:(x.kids||'')+' 학부모'}});
  if(!list.length) return toast(kind==='teacher'?'연결된 강사가 없습니다':'승인된 학부모가 없습니다');
  var el=document.createElement('div'); el.className='star-bg';
  el.innerHTML='<div class="star-box" style="padding:24px 20px 18px;max-height:80vh;overflow:auto"><b>'+(kind==='teacher'?'어느 선생님 화면을 볼까요?':'어느 학부모 화면을 볼까요?')+'</b>'+
   '<div class="list" style="text-align:left;margin:10px 0 6px">'+list.map(function(x,i){return '<div><span>'+esc(x.l)+'</span><button class="sm" data-pick="'+i+'">보기</button></div>'}).join('')+'</div>'+
   '<button type="button" class="btn ghost" data-close="1">닫기</button></div>';
  el.addEventListener('click',function(e){ var b=e.target.closest('[data-pick]'); if(b){ var x=list[+b.dataset.pick]; el.remove(); startPv(kind==='teacher'?{kind:'teacher',name:x.v,label:x.l+' 화면'}:{kind:'parent',id:x.v,label:x.l+' 화면'}); return }
   if(e.target===el||e.target.hasAttribute('data-close')) el.remove() });
  document.getElementById('app').appendChild(el);
 }).catch(function(){ toast('목록을 불러오지 못했습니다') });
}

/* ── 지점장 샘플 화면(2026-12-20): 가상 자료로 강사·학부모 화면을 둘러봄. 서버에는 아무것도 묻지 않고 저장도 되지 않음 ── */
function smpCard(){
 if(C.real!=='manager'||C.pv) return '';
 return '<div class="card"><h3 style="margin:0 0 4px">샘플로 둘러보기</h3><p class="sub" style="margin-bottom:12px">가상의 자료로 강사·학부모 화면을 보여 드립니다. 실제 학생·학부모 정보는 나오지 않고 저장도 되지 않습니다.</p>'+
  '<div class="seg" style="margin:0;flex-wrap:wrap;overflow:visible"><button class="sm" data-smp="teacher">강사 화면</button><button class="sm" data-smp="parent">학부모 화면</button></div></div>';
}
function smpStub(){
 var WR=/^(save|send|set|submit|approve|reject|delete|add|update|mark|create|cancel|ack|request|admin_|student_)/;
 var warn=function(){ toast('샘플 화면에서는 저장되지 않습니다') }, ok=Promise.resolve({data:null,error:null});
 var f=function(){ return p }, p=new Proxy(f,{
  get:function(t,k){
   if(k==='then') return function(a,b){ return ok.then(a,b) };
   if(k==='catch') return function(b){ return ok.catch(b) };
   if(k==='rpc') return function(n){ if(WR.test(String(n))) warn(); return p };
   if(k==='invoke'||k==='upload'||k==='insert'||k==='update'||k==='delete'||k==='upsert'||k==='remove') return function(){ warn(); return p };
   return p },
  apply:function(){ return p } });
 return p;
}
function sampleLoad(r){
 var t=kst(), d1=addDays(t.day,-1), d2=addDays(t.day,-2), tm=addDays(t.day,1);
 S.notices=[{id:'sample-n1',title:'샘플 공지 · 이번 주 학원 안내',body:'가상의 공지입니다.',created_at:new Date().toISOString(),read:true,pinned:false,audience:r==='parent'?'parents':'teachers'}];
 S.kids=r==='parent'?[{id:'sample-kid',name:'샘플 학생',grade:'초3',school:'샘플초등학교',access:'open',linked:true,status:'재원',has_sphone:true,
   classes:[{name:'샘플 하브루타 3반',weekday:wd(tm),starts:'16:00',ends:'17:30',teacher:'샘플'}],
   attendance:[d1,d2].filter(function(x){return x.slice(0,7)===t.day.slice(0,7)}).map(function(x){return {day:x,status:'출석'}})}]:[];
 S.kid=0; S.myreq=[]; S.mk=[]; S.myfb=[]; S.myfbm=[]; S.notes=[]; S.sreq=[]; S.asg=[]; S.tkUnread=0; S.eb=null; S.dt={}; S.over=[];
 S.fbw={rows:r==='teacher'?[{day:t.day,state:'완료',starts:'14:00',class:'샘플 하브루타 2반',class_id:'sample-c1',n:5,teacher:'샘플'},{day:t.day,state:'예정',starts:'17:00',class:'샘플 하브루타 3반',class_id:'sample-c2',n:6,teacher:'샘플'}]:[]};
 S.fbw2=S.fbw; S.fbm={rows:[]}; S.mb={staff:r!=='teacher',slots:[],tickets:[],students:[],classes:[]};
}
function startSample(kind){
 if(C.real!=='manager') return;
 C.sbReal=C.sb; C.sb=smpStub(); C.pReal=C.p;
 C.p=Object.assign({},C.p,{role:kind,teacher_name:kind==='teacher'?'샘플 강사':null,nickname:kind==='teacher'?'샘플 강사':'샘플 학부모'});
 startPv({kind:kind,sample:true,label:kind==='teacher'?'강사 화면':'학부모 화면'});
}
function endSample(){ if(C.sbReal){ C.sb=C.sbReal; C.sbReal=null } if(C.pReal){ C.p=C.pReal; C.pReal=null } }
function startPv(pv){ C.pv=pv; C.role=pv.kind; S.tab=null; S.kid=0; S.kids=[]; S.myreq=[]; S.sreq=[]; load().then(function(){ S.sig=sigOf(); render(); window.scrollTo(0,0) }) }
function endPv(){ endSample(); C.pv=null; C.role=C.real; S.tab=null; load().then(function(){ S.sig=sigOf(); render(); window.scrollTo(0,0) }) }

/* ── 학습지 과제: 강사 → 재원생(학부모 앱) → 위에 써서 제출 → 강사 빨간 펜 확인 ── */
var CR1='© 주니어솔로몬. 무단 복제·전재·배포·변형 및 생성형 AI를 이용한 학습·분석·유사·파생 콘텐츠 제작을 금합니다.';
var CR2='위반 시 관련 법령에 따른 책임을 물을 수 있습니다. · 주니어솔로몬®(상표등록 제40-1582862호)';
function asgSt(x){ var s=x&&x.status||'미제출'; return {'미제출':'새 과제','작성중':'작성 중','제출':'제출함','확인':'확인 완료'}[s]||s }
function asgTag(s){ var c={'미제출':'y','작성중':'y','제출':'ok','확인':'g'}[s||'미제출']; return '<span class="tag '+c+'">'+esc(asgSt({status:s}))+'</span>' }
function loadAsg(){
 if(C.pv){ S.asg=[]; return Promise.resolve() }
 if(C.role==='parent') return rpc('my_assignments').then(function(d){ S.asg=d||[] }).catch(function(){ S.asg=S.asg||[] });
 return Promise.all([rpc('teacher_assignments').then(function(d){ S.asg=d||[] }).catch(function(){ S.asg=S.asg||[] }),
   rpc('assign_classes').then(function(d){ S.asgCls=d||[] }).catch(function(){ S.asgCls=S.asgCls||[] })]);
}
function asgUnseen(){ if(C.role!=='parent') return (S.asg||[]).reduce(function(a,x){ return a+(x.students||[]).filter(function(s){return s.status==='제출'}).length },0);
 return (S.asg||[]).filter(function(x){ return !x.sub||x.sub.status==='작성중'||(x.sub.status==='확인'&&!asgSeenR(x)) }).length }
function asgSeenR(x){ try{ return localStorage.getItem('js_asr_'+x.sub.id)===String(x.sub.reviewed_at) }catch(e){ return true } }
function signed(paths){ if(!paths.length) return Promise.resolve({});
 return C.sb.storage.from('assign').createSignedUrls(paths,3600).then(function(r){ var m={}; ((r&&r.data)||[]).forEach(function(x){ if(x&&x.signedUrl) m[x.path]=x.signedUrl }); return m }) }
function wmText(name){ var t=esc((name||'')+' · 주니어솔로몬 · '+md(kst().day)); var s=''; for(var i=0;i<14;i++) s+='<span>'+t+'</span>'; return s }
function vAsg(){
 var h='<h2>'+(C.role==='parent'?'과제':'학습지 과제')+'</h2>';
 if(S.asgOpen) return h+'<div id="asgView"><div class="card"><p class="sub">학습지를 여는 중입니다.</p></div></div>';
 var L=S.asg;
 if(!L) return h+'<div class="card"><p class="sub">불러오는 중입니다.</p></div>';
 if(C.role==='parent'){
  if(!L.length) return h+'<div class="card"><p class="sub">아직 받은 과제가 없습니다. 선생님이 학습지를 보내면 여기에 쌓이고 휴대폰으로 알려 드립니다.</p></div>';
  return h+L.map(function(x){ var st=x.sub?x.sub.status:'미제출';
   return '<button class="card asgc" data-asgo="'+x.id+'|'+esc(x.student)+'"><div class="row"><b>'+esc(x.title)+'</b>'+asgTag(st)+'</div>'+
    '<span class="sub">'+esc(x.child)+' · '+esc(cname(x.class))+(x.due?' · '+md(x.due)+'까지':'')+' · '+x.pages+'쪽</span>'+(x.note?'<span class="sub">'+esc(x.note)+'</span>':'')+'</button>' }).join('')+
   tip('학습지 위에 손가락이나 펜으로 바로 쓰고 「선생님께 보내기」를 누르면 됩니다. 태블릿이면 더 편합니다.');
 }
 var cls=S.asgCls||[];
 if(!C.pv&&cls.length&&S.qFresh===undefined){ S.qFresh=null; qApi('list=1').then(function(d){ S.qList=d.sets||[]; S.qFresh=S.qList.filter(function(x){return x.fresh}).slice(0,6); if(S.tab==='asg') render() }).catch(function(){ S.qFresh=[] }) }
 if(S.qFresh&&S.qFresh.length&&!S.asgNew) h+='<div class="card hl"><h3 style="margin:0 0 4px">🆕 새로 나온 교재</h3><p class="sub">누르면 이 학습지로 새 과제가 열립니다. 받을 학생만 고르고 보내세요.</p>'+S.qFresh.map(function(x){ return '<div style="padding:8px 0;border-top:1px solid #eee"><b>'+esc(x.grade)+' No.'+esc(x.no)+' '+esc(x.title)+'</b><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">'+x.files.map(function(f){ return '<button type="button" class="sm on" data-qnew="'+esc(x.id)+'|'+f.kind+'">'+esc(f.label)+' · '+f.pages+'쪽 → 과제로 보내기</button>' }).join('')+'</div></div>' }).join('')+'</div>';
 h+=(cls.length?'<button class="btn" type="button" data-asgnew="1" style="margin-bottom:14px">＋ 새 과제 보내기</button>':'');
 if(S.asgNew) h+=asgForm(cls);
 if(!L.length) return h+'<div class="card"><p class="sub">아직 보낸 과제가 없습니다.</p></div>'+tip('과제는 맡은 반의 재원생에게만 보낼 수 있습니다.');
 return h+L.map(function(x){ var S2=x.students||[], done=S2.filter(function(s){return s.status==='제출'||s.status==='확인'}).length, wait=S2.filter(function(s){return s.status==='제출'}).length;
  return '<div class="card"><div class="row"><b>'+esc(x.title)+'</b><span class="tag '+(wait?'warn':'g')+'">'+(wait?'확인할 것 '+wait:'제출 '+done+'/'+S2.length)+'</span></div>'+
   '<p class="sub">'+esc(cname(x.class))+(C.role!=='teacher'?' · '+esc(x.teacher||''):'')+(x.due?' · '+md(x.due)+'까지':'')+' · '+x.pages+'쪽 · 보냄 '+md(String(x.at).slice(0,10))+'</p>'+
   '<div class="list" style="margin-top:8px">'+S2.map(function(s){ return '<div><span>'+esc(s.name)+' <span class="sub">'+esc(s.grade||'')+'</span></span>'+
     (s.sub&&(s.status==='제출'||s.status==='확인')?'<button type="button" class="sm" data-asgr="'+x.id+'|'+s.sub+'">'+(s.status==='제출'?'확인하기':'다시 보기')+'</button>':asgTag(s.status))+'</div>' }).join('')+'</div></div>' }).join('')+
  tip('과제는 맡은 반의 재원생에게만 보낼 수 있습니다. 학습지에는 학생 이름과 저작권 문구가 새겨집니다.');
}
function asgForm(cls){
 var c0=cls[0]||{students:[]}, d=new Date(Date.now()+9*3600e3+7*864e5).toISOString().slice(0,10);
 return '<form id="fAsg" class="card"><h3>새 과제</h3>'+
  '<label>반<select name="cls" id="asgCls">'+cls.slice().sort(function(a,b){ return classCmp(a.class,b.class)||(a.weekday-b.weekday) }).map(function(c,i){return '<option value="'+esc(c.class_id)+'"'+(i?'':' selected')+'>'+esc(cname(c.class))+' · '+WD[c.weekday]+' '+esc(String(c.starts||'').slice(0,5))+'</option>'}).join('')+'</select></label>'+
  '<div id="asgStu" class="asgstu">'+asgStu(c0)+'</div>'+
  '<label>제목<input name="title" maxlength="80" required placeholder="예: 「마당을 나온 암탉」 생각 정리"></label>'+
  '<label>안내 (선택)<textarea name="note" rows="2" maxlength="1000" placeholder="예: 3쪽 질문까지 써 오세요"></textarea></label>'+
  '<label>마감일<input type="date" name="due" value="'+d+'"></label>'+
  '<p class="sub" style="margin:10px 0 6px">학습지 (사진·PDF, 30쪽까지)</p><label class="filebtn"><input type="file" name="file" accept="image/*,application/pdf" multiple hidden onchange="this.nextElementSibling.textContent=this.files.length?this.files.length+\'개 파일을 골랐습니다\':\'📎 학습지 파일 고르기\'"><span>📎 학습지 파일 고르기</span></label>'+
  '<button type="button" class="sm" data-qpick="1" style="margin:8px 0 0">📚 교재함에서 고르기</button><div id="qpickBox" class="sub" style="margin-top:6px">'+qBoxHtml()+'</div>'+
  '<p class="sub" id="asgProg"></p><button class="btn" type="submit">보내기</button></form>';
}
function asgStu(c){ return '<p class="sub" style="margin:8px 0 4px">받는 학생 · 재원생만 보입니다</p>'+(c.students||[]).map(function(s){ return '<label class="chk"><input type="checkbox" name="stu" value="'+esc(s.id)+'" checked> '+esc(s.name)+' <span class="sub">'+esc(s.grade||'')+'</span></label>' }).join('') }
function fileToBlobs(files, prog){
 var out=[], list=[].slice.call(files);
 function resize(src){ return new Promise(function(ok,no){ var im=new Image(); im.onload=function(){ var w=Math.min(1400,im.naturalWidth), h=Math.round(im.naturalHeight*w/im.naturalWidth), cv=document.createElement('canvas'); cv.width=w; cv.height=h;
   var g=cv.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,w,h); g.drawImage(im,0,0,w,h); cv.toBlob(function(b){ b?ok(b):no(new Error('img')) },'image/jpeg',.82) }; im.onerror=function(){ no(new Error('img')) }; im.src=src }) }
 function pdf(f){ return import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs').then(function(lib){
   lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs';
   return f.arrayBuffer().then(function(buf){ return lib.getDocument({data:buf}).promise }).then(function(doc){ var p=Promise.resolve();
    for(var i=1;i<=Math.min(doc.numPages,30);i++)(function(n){ p=p.then(function(){ return doc.getPage(n).then(function(pg){ var v=pg.getViewport({scale:1}), sc=1400/v.width, vp=pg.getViewport({scale:sc}), cv=document.createElement('canvas');
      cv.width=Math.round(vp.width); cv.height=Math.round(vp.height); var g=cv.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,cv.width,cv.height);
      return pg.render({canvasContext:g,viewport:vp}).promise.then(function(){ return new Promise(function(ok){ cv.toBlob(function(b){ out.push(b); prog(out.length+'쪽 준비'); ok() },'image/jpeg',.82) }) }) }) }) })(i);
    return p }) }) }
 var p=Promise.resolve();
 list.forEach(function(f){ p=p.then(function(){ if(out.length>=30) return; if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)) return pdf(f);
   var u=URL.createObjectURL(f); return resize(u).then(function(b){ URL.revokeObjectURL(u); out.push(b); prog(out.length+'쪽 준비') }) }) });
 return p.then(function(){ return out.slice(0,30) });
}

/* ── 교재함 연동: 교재함(solomon-quest) 학생용 학습지를 과제에 바로 붙인다 ── */
var QUEST_URL='https://solomon-quest.jrsolomoncom.workers.dev';
function qTok(){ return C.sb.auth.getSession().then(function(r){ var t=r&&r.data&&r.data.session&&r.data.session.access_token; if(!t) throw new Error('다시 로그인해 주세요'); return t }) }
function qApi(q,asBlob){ return qTok().then(function(t){ return fetch(QUEST_URL+'/api/handoff?'+q,{headers:{Authorization:'Bearer '+t}}) }).then(function(r){ if(!r.ok) return r.json().catch(function(){return {}}).then(function(j){ throw new Error(j.error||'교재함에서 가져오지 못했습니다') }); return asBlob?r.blob():r.json() }) }
function qFetch(prog){ var q=S.qPick; if(!q) return Promise.resolve([]); var out=[], p=Promise.resolve();
 for(var i=1;i<=q.pages;i++)(function(n){ p=p.then(function(){ prog('교재함에서 가져오는 중 '+n+'/'+q.pages); return qApi('set='+q.set+'&kind='+q.kind+'&p='+n,true).then(function(b){ out.push(new File([b],'q'+n+'.jpg',{type:'image/jpeg'})) }) }) })(i);
 return p.then(function(){ return out }) }
function qBoxHtml(){ var q=S.qPick; return q?'📚 교재함: <b>'+esc(q.title)+'</b> · '+esc(q.label)+' ('+q.pages+'쪽) <button type="button" class="sm" data-qclear="1">빼기</button>':'' }
function qShow(){ var b=$('#qpickBox'); if(b) b.innerHTML=qBoxHtml() }
function qOpen(){
 var ov=document.createElement('div'); ov.style.cssText='position:fixed;inset:0;z-index:9990;background:rgba(30,20,36,.55);overflow:auto;padding:16px'; ov.id='qOv';
 ov.innerHTML='<div style="max-width:480px;margin:0 auto;background:#fff;border-radius:16px;padding:16px"><div class="row"><h3 style="margin:0">교재함에서 고르기</h3><button type="button" class="sm" data-qclose="1">닫기</button></div><p class="sub" style="margin:6px 0 8px">학생용 익힘 활동지·시험지만 보입니다. 학생 이름과 저작권 문구는 기존처럼 새겨집니다.</p><input id="qSearch" type="search" placeholder="제목으로 찾기" style="width:100%;box-sizing:border-box;min-height:44px;border:1.5px solid #CFC8D4;border-radius:10px;padding:0 12px;font-size:16px"><div id="qList" class="sub" style="margin-top:10px">불러오는 중…</div></div>';
 document.body.appendChild(ov);
 var L=[]; function draw(){ var k=($('#qSearch').value||'').trim(), box=$('#qList'); var rows=L.filter(function(x){ return !k||(x.title+' '+x.grade+' '+x.no).indexOf(k)>=0 });
  box.innerHTML=rows.length?rows.slice(0,60).map(function(x){ return '<div style="padding:9px 0;border-top:1px solid #eee"><b>'+(x.fresh?'🆕 ':'')+esc(x.grade)+' No.'+esc(x.no)+' '+esc(x.title)+'</b><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">'+x.files.map(function(f){ return '<button type="button" class="sm on" data-qsel="'+esc(x.id)+'|'+f.kind+'">'+esc(f.label)+' · '+f.pages+'쪽</button>' }).join('')+'</div></div>' }).join('')+(rows.length>60?'<p class="sub">검색어로 좁혀 보세요 ('+rows.length+'개)</p>':''):'<p class="sub">찾는 교재가 없습니다.</p>' }
 qApi('list=1').then(function(d){ L=d.sets||[]; draw() }).catch(function(e){ $('#qList').innerHTML='<p style="color:#b3261e">'+esc(e.message||'목록을 불러오지 못했습니다')+'</p>' });
 ov.addEventListener('input',function(e){ if(e.target.id==='qSearch') draw() });
 ov.addEventListener('click',function(e){ var el=e.target.closest('[data-qclose],[data-qsel]'); if(!el) return; if(el.dataset.qclose){ ov.remove(); return }
  var a=el.dataset.qsel.split('|'), x=L.filter(function(y){return y.id===a[0]})[0], f=x&&x.files.filter(function(y){return y.kind===a[1]})[0]; if(!f) return;
  S.qPick={set:x.id,kind:f.kind,pages:Math.min(f.pages,30),title:x.grade+' No.'+x.no+' '+x.title,label:f.label}; ov.remove(); qShow();
  var t=document.querySelector('#fAsg [name=title]'); if(t&&!t.value) t.value=x.title; });
}
document.addEventListener('click',function(e){
 var nw=e.target.closest&&e.target.closest('[data-qnew]'); if(nw){ var a=nw.dataset.qnew.split('|'), x=(S.qList||[]).filter(function(y){return y.id===a[0]})[0], f=x&&x.files.filter(function(y){return y.kind===a[1]})[0]; if(f){ S.qPick={set:x.id,kind:f.kind,pages:Math.min(f.pages,30),title:x.grade+' No.'+x.no+' '+x.title,label:f.label,t:x.title}; S.asgNew=1; render(); var t=document.querySelector('#fAsg [name=title]'); if(t&&!t.value) t.value=x.title; window.scrollTo(0,0) } return }
 var el=e.target.closest&&e.target.closest('[data-qpick],[data-qclear]'); if(!el) return; if(el.dataset.qclear){ S.qPick=null; qShow(); return } if(C&&C.pv){ toast('미리보기에서는 쓰지 않습니다'); return } qOpen() });
function asgSend(f){
 var bb=f.querySelector('button.btn'), pr=$('#asgProg'), ids=[].map.call(f.querySelectorAll('[name=stu]:checked'),function(c){return c.value});
 if(!ids.length){ toast('받는 학생을 골라 주세요'); return }
 if(!f.file.files.length&&!S.qPick){ toast('학습지를 올리거나 교재함에서 골라 주세요'); return }
 bb.disabled=true; var prog=function(t){ pr.textContent=t };
 var id;
 qFetch(prog).then(function(qf){ return fileToBlobs(qf.concat([].slice.call(f.file.files)), prog) }).then(function(bl){ if(!bl.length) throw new Error('학습지를 읽지 못했습니다');
  S._bl=bl; return rpc('assign_create',{p_class:f.cls.value,p_title:f.title.value,p_note:f.note.value,p_due:f.due.value||null,p_students:ids}) })
 .then(function(v){ id=v; var bl=S._bl, p=Promise.resolve();
  bl.forEach(function(b,i){ p=p.then(function(){ prog('올리는 중 '+(i+1)+'/'+bl.length); return C.sb.storage.from('assign').upload('a/'+id+'/'+(i+1)+'.jpg',b,{contentType:'image/jpeg',upsert:true}).then(function(r){ if(r.error) throw r.error }) }) });
  return p.then(function(){ return rpc('assign_publish',{p_id:id,p_pages:bl.length}) }) })
 .then(function(n){ S._bl=null; S.qPick=null; S.asgNew=0; toast('보냈습니다 · 학부모 '+n+'명에게 알림'); return loadAsg() }).then(function(){ render() })
 .catch(function(x){ bb.disabled=false; prog(''); toast((x&&x.message)||'보내지 못했습니다') });
}
/* 학습지 화면: 원본 + 학생 층 + 선생님 층, 이름 워터마크·저작권 바닥글·캡처 경고 */
function asgOpen(o){ if(!C.pv&&C.real!=='admin'){ return rpc('capture_status').then(function(r){ if(r&&r.blocked){ S.capBlocked=true; toast('학습지가 잠겨 있습니다. 학원 대표번호(010-3212-8123)로 연락해 주세요'); return } asgOpen0(o) }).catch(function(){ asgOpen0(o) }) } asgOpen0(o) }
function asgOpen0(o){ S.asgOpen=o; S.tab='asg'; render(); window.scrollTo(0,0);
 var x, sub, name, pages, paths=[];
 if(o.mode==='do'){ x=(S.asg||[]).filter(function(a){return a.id==o.id&&a.student===o.student})[0]; if(!x) return asgClose(); sub=x.sub; name=x.child; pages=x.pages }
 else { x=(S.asg||[]).filter(function(a){return a.id==o.id})[0]; if(!x) return asgClose(); var st=(x.students||[]).filter(function(s){return s.sub==o.sub})[0]; sub={id:o.sub,status:st.status,pages:st.pages,answer:st.answer,review_note:st.review_note,review_pages:st.review_pages}; name=st.name; pages=x.pages }
 for(var i=1;i<=pages;i++){ paths.push('a/'+x.id+'/'+i+'.jpg'); if(sub&&sub.pages) paths.push('s/'+sub.id+'/'+i+'.png'); if(sub&&sub.review_pages) paths.push('r/'+sub.id+'/'+i+'.png') }
 var fin=sub&&sub.status==='확인', canDraw=o.mode==='do'?!fin:o.mode==='review';
 if(o.mode==='do'&&fin) try{ localStorage.setItem('js_asr_'+sub.id,String(sub.reviewed_at||'')) }catch(e){}
 signed(paths).then(function(U){
  var v=$('#asgView'); if(!v) return;
  var h='<div class="asgbar"><button type="button" class="sm" data-asgx="1">← 목록</button><b>'+esc(x.title)+'</b></div>'+
   '<div class="asgwarn">🔒 캡처·저장·전송 금지 · '+esc(name)+' 학생 이름이 새겨진 학습지입니다</div>'+
   (canDraw?'<div class="asgtools" id="asgTools"><button type="button" class="sm on" data-pen="1">✏️ 쓰기</button><button type="button" class="sm" data-pen="0">✋ 넘기기</button>'+
     (o.mode==='do'?'<button type="button" class="sm" data-pc="#1F1A24">검정</button><button type="button" class="sm" data-pc="#2456C9">파랑</button>':'')+
     '<button type="button" class="sm" data-er="1">지우개</button><button type="button" class="sm" data-undo="1">한 획 지우기</button></div>':'');
  for(var i=1;i<=pages;i++){ h+='<div class="asgpg" data-pg="'+i+'"><div class="asgimg" style="background-image:url(\''+(U['a/'+x.id+'/'+i+'.jpg']||'')+'\')"><img alt="" src="'+(U['a/'+x.id+'/'+i+'.jpg']||'')+'" draggable="false">'+
    (U['s/'+(sub&&sub.id)+'/'+i+'.png']&&o.mode!=='do'?'<img class="lay" alt="" src="'+U['s/'+sub.id+'/'+i+'.png']+'" draggable="false">':'')+
    (U['r/'+(sub&&sub.id)+'/'+i+'.png']&&o.mode==='do'?'<img class="lay" alt="" src="'+U['r/'+sub.id+'/'+i+'.png']+'" draggable="false">':'')+
    '<canvas data-cv="'+i+'"></canvas><div class="wm">'+wmText(name)+'</div></div>'+
    '<div class="asgcr"><span>'+esc(CR1)+'</span><span>'+esc(CR2)+'</span></div><p class="sub" style="text-align:center;margin:4px 0 16px">'+i+' / '+pages+'쪽</p></div>' }
  if(o.mode==='do'){ h+='<div class="card"><label>하고 싶은 말·긴 답 (선택)<textarea id="asgAns" rows="3" maxlength="3000"'+(fin?' disabled':'')+'>'+esc(sub&&sub.answer||'')+'</textarea></label>'+
    (fin?'<p class="fbt">선생님 한마디</p><p>'+esc(sub.review_note||'잘했어요!')+'</p>':'<button class="btn" type="button" id="asgSubmit">'+(sub&&sub.status==='제출'?'고쳐서 다시 보내기':'선생님께 보내기')+'</button>')+'</div>' }
  else { h+='<div class="card">'+(sub.answer?'<p class="fbt">학생이 쓴 말</p><p>'+esc(sub.answer)+'</p>':'')+
    '<label>선생님 한마디<textarea id="asgNote" rows="3" maxlength="1000" placeholder="예: 질문을 두 개나 만들었네요! 3번은 이유를 한 줄 더 써 볼까요?">'+esc(sub.review_note||'')+'</textarea></label>'+
    '<button class="btn" type="button" id="asgReview">'+(sub.status==='확인'?'고쳐서 다시 보내기':'확인 보내기')+'</button></div>' }
  v.innerHTML=h; asgCanvas(v, o, sub, U, canDraw);
 }).catch(function(){ toast('학습지를 열지 못했습니다'); asgClose() });
}
function asgClose(){ S.asgOpen=null; render() }
function asgCanvas(v, o, sub, U, canDraw){
 var pen=true, color=o.mode==='review'?'#D3261E':'#1F1A24', erase=false, hist=[];
 v.querySelectorAll('canvas[data-cv]').forEach(function(cv){ var box=cv.parentNode, im=box.querySelector('img');
  function fit(){ var w=im.naturalWidth||1400, h=im.naturalHeight||1980; cv.width=w; cv.height=h;
   var pre=o.mode==='do'?U['s/'+(sub&&sub.id)+'/'+cv.dataset.cv+'.png']:U['r/'+(sub&&sub.id)+'/'+cv.dataset.cv+'.png'];
   if(pre){ var p=new Image(); p.crossOrigin='anonymous'; p.onload=function(){ cv.getContext('2d').drawImage(p,0,0,w,h); cv._dirty=true }; p.src=pre } }
  if(im.complete&&im.naturalWidth) fit(); else im.onload=fit;
  if(!canDraw){ cv.style.pointerEvents='none'; return }
  var g=cv.getContext('2d'), down=false, last=null;
  function pt(e){ var r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width, y:(e.clientY-r.top)*cv.height/r.height} }
  cv.addEventListener('pointerdown',function(e){ if(!pen) return; e.preventDefault(); down=true; cv.setPointerCapture(e.pointerId); last=pt(e); hist.push({cv:cv,img:g.getImageData(0,0,cv.width,cv.height)}); if(hist.length>15) hist.shift() });
  cv.addEventListener('pointermove',function(e){ if(!down) return; var p=pt(e); g.globalCompositeOperation=erase?'destination-out':'source-over'; g.strokeStyle=color; g.lineCap='round'; g.lineJoin='round';
   g.lineWidth=erase?34:(o.mode==='review'?5:4)*(cv.width/1000); g.beginPath(); g.moveTo(last.x,last.y); g.lineTo(p.x,p.y); g.stroke(); last=p; cv._dirty=true });
  ['pointerup','pointercancel','pointerleave'].forEach(function(k){ cv.addEventListener(k,function(){ down=false }) });
 });
 function setPen(on){ pen=on; v.querySelectorAll('canvas[data-cv]').forEach(function(c){ c.style.touchAction=on?'none':'auto'; c.style.pointerEvents=on?'auto':'none' });
  v.querySelectorAll('[data-pen]').forEach(function(b){ b.classList.toggle('on',(b.dataset.pen==='1')===on) }) }
 if(canDraw) setPen(true);
 v.onclick=function(e){ var b=e.target.closest('button'); if(!b) return;
  if(b.dataset.asgx){ asgClose(); return }
  if(b.dataset.pen!=null){ setPen(b.dataset.pen==='1'); return }
  if(b.dataset.pc){ color=b.dataset.pc; erase=false; setPen(true); toast(b.textContent+' 펜'); return }
  if(b.dataset.er){ erase=!erase; b.classList.toggle('on',erase); setPen(true); return }
  if(b.dataset.undo){ var hh=hist.pop(); if(hh) hh.cv.getContext('2d').putImageData(hh.img,0,0); return }
  if(b.id==='asgSubmit'||b.id==='asgReview'){ if(C.pv){ toast('미리보기에서는 보내지 않습니다'); return } b.disabled=true; b.textContent='보내는 중…';
   var cvs=[].slice.call(v.querySelectorAll('canvas[data-cv]')), kind=b.id==='asgSubmit'?'s':'r';
   var start=kind==='s'?rpc('assign_begin',{p_assignment:o.id,p_student:o.student}):Promise.resolve(sub.id);
   start.then(function(sid){ var p=Promise.resolve();
     cvs.forEach(function(c){ p=p.then(function(){ return new Promise(function(ok){ c.toBlob(function(bl){ ok(bl) },'image/png') }).then(function(bl){
       return C.sb.storage.from('assign').upload(kind+'/'+sid+'/'+c.dataset.cv+'.png',bl,{contentType:'image/png',upsert:true}).then(function(r){ if(r.error) throw r.error }) }) }) });
     return p.then(function(){ return kind==='s'?rpc('assign_submit',{p_sub:sid,p_pages:cvs.length,p_answer:($('#asgAns')||{}).value||''}):rpc('assign_review',{p_sub:sid,p_note:($('#asgNote')||{}).value||'',p_pages:cvs.length}) }) })
   .then(function(){ toast(kind==='s'?'선생님께 보냈습니다':'확인을 보냈습니다'); S.asgOpen=null; return loadAsg() }).then(function(){ render() })
   .catch(function(x){ b.disabled=false; b.textContent='다시 보내기'; toast((x&&x.message)||'보내지 못했습니다') }) }
 };
}
/* 캡처 경고: 학습지가 열려 있을 때 화면 캡처·인쇄·저장 시도를 막고 기록 */
function capWarn(what){ if(!S||!S.asgOpen) return; var o=S.asgOpen;
 function show(r){ var old=document.getElementById('capWarn'); if(old) old.remove();
  var el=document.createElement('div'), bl=!!(r&&r.blocked); el.id='capWarn'; el.className='star-bg';
  el.innerHTML=bl?'<div class="star-box"><b>🔒 학습지가 잠겼습니다</b><p>캡처·저장 시도가 여러 번 기록되어 학습지를 열 수 없습니다. 다시 열려면 학원 대표번호(010-3212-8123)로 연락해 주세요.</p><button type="button" class="btn">확인</button></div>'
   :'<div class="star-box"><b>⚠️ 캡처·저장은 금지되어 있습니다</b><p>이 학습지는 주니어솔로몬의 저작물입니다. 화면에 학생 이름이 새겨져 있어 밖으로 퍼지면 누가 찍었는지 알 수 있습니다. 이 시도는 학원에 기록됩니다.'+(r&&r.left>0?'<span style="display:block;margin-top:10px;color:#A3402A;font-weight:800;font-size:15px">'+r.left+'번 더 시도하면 학습지가 잠깁니다.</span>':'')+'</p><button type="button" class="btn">확인</button></div>';
  el.addEventListener('click',function(e){ if(e.target.tagName==='BUTTON'){ el.remove(); if(bl) asgClose() } });
  (document.getElementById('app')||document.body).appendChild(el); if(bl) S.capBlocked=true }
 if(C.pv){ show(null); return }
 rpc('capture_report',{p_assignment:o.id,p_what:what}).then(show).catch(function(){ show(null) });
}
document.addEventListener('keyup',function(e){ if(e.key==='PrintScreen'){ try{ navigator.clipboard&&navigator.clipboard.writeText('') }catch(x){} capWarn('PrintScreen') } });
document.addEventListener('keydown',function(e){ var k=(e.key||'').toLowerCase();
 if((e.metaKey&&e.shiftKey&&/[345s]/.test(k))||((e.ctrlKey||e.metaKey)&&(k==='p'||k==='s'))){ if(S&&S.asgOpen){ e.preventDefault(); capWarn('단축키 '+k) } } });
document.addEventListener('contextmenu',function(e){ if(S&&S.asgOpen&&e.target.closest&&e.target.closest('.asgpg')){ e.preventDefault(); capWarn('길게 누르기·오른쪽 클릭') } });
window.addEventListener('beforeprint',function(){ capWarn('인쇄') });

/* ── 화면 그리기 ── */
function fdKey(){ return 'js_feedseen_'+(C&&C.role||'x') }
function fdSeen(){ var v=''; try{ v=localStorage.getItem(fdKey())||'' }catch(e){} return v }
function fdMark(){ var L=S&&S.feed; if(!L||!L.length) return; var m=L.reduce(function(a,x){ return x.created_at>a?x.created_at:a },''); try{ localStorage.setItem(fdKey(),m) }catch(e){} S.feedCut=m; S.feedFresh=0 }
function vFeed(){
 var h='<h2>알림 이력</h2><p class="sub" style="margin:-6px 0 14px">최근 30일 · 한 번 본 알림은 다음부터 보이지 않습니다</p>';
 var L=S.feed;
 if(!L) return h+'<div class="card"><p class="sub">불러오는 중…</p></div>';
 var cut=S.feedCut||'', nw=L.filter(function(x){ return !cut||x.created_at>cut }), old=L.length-nw.length, ICO={notice:'📢',sreq:'💬',approve:'✅',asg:'📝'};
 function one(x){ var act=(x.kind==='asg'&&x.goarg)?' data-asgr="'+esc(x.goarg)+'"':' data-go="'+esc(x.go)+'"';
  return '<button type="button" class="card" style="display:block;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer"'+act+'>'+
   '<div class="row"><b>'+(ICO[x.kind]||'•')+' '+esc(x.title)+'</b><span class="sub" style="flex:none">'+ago(x.created_at)+'</span></div>'+
   (x.detail?'<div class="sub" style="margin-top:4px">'+esc(x.detail)+'</div>':'')+'</button>' }
 var out=nw.length?nw.map(one).join(''):'<div class="card"><p class="sub" style="text-align:center">'+(L.length?'새 알림이 없습니다':'최근 30일 안에 온 알림이 없습니다')+'</p></div>';
 if(old&&!S.feedAll) out+='<p style="text-align:center;margin:14px 0"><a href="#" data-feedall="1" class="sub" style="text-decoration:underline">이미 본 알림 '+old+'개 보기</a></p>';
 if(old&&S.feedAll) out+='<p class="sub" style="margin:16px 0 8px">이미 본 알림</p>'+L.filter(function(x){ return cut&&x.created_at<=cut }).map(one).join('');
 return h+out;
}
/* ===== 소통(2026-12-22 개편, v131): 대화 목록 하나(개인톡·단톡) + 요일별 답장 시간 =====
   학부모↔강사(pt) · 학부모↔안내데스크(pd) · 직원↔원장(ta) · 직원방/팀톡(staff_rooms). 글만, 500자.
   답장 시간은 profiles.chat_hours 글자 한 줄: 「주중 09:00~21:00 · 토 09:00~16:00 · 휴무 12/24~12/26 · 공휴일 휴무」 */
var TI={pen:'<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg>',minus:'<svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>',grp:'<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2"/><path d="M3 19c.5-3.5 3-5 6-5s5.5 1.5 6 5M15.5 6.2a3 3 0 010 5.6M17.5 14.5c2 .6 3.2 2 3.5 4.5"/></svg>'};
function tkDesc(){ var n=S&&S.tkUnread; return n?'새 메시지 '+n+'개':'대화로 주고받기' }
function tkErr(er){ return (er&&er.message||'').replace(/^.*?: /,'')||'처리하지 못했습니다' }
function tkK(t){ return new Date(new Date(t).getTime()+9*3600e3).toISOString() }
function tkDay(t){ var d=tkK(t).slice(0,10), T=todayK(); return d===T?'오늘':d===addDays(T,-1)?'어제':md(d)+'('+DAYS[wd(d)]+')' }
function tkWhen(t){ if(!t) return ''; var d=tkDay(t); return d==='오늘'?tkK(t).slice(11,16):d }
function tkAs(){ var v=''; try{ v=localStorage.getItem('js_tkas')||'' }catch(e){} return (C.role==='admin'&&v==='admin')?'admin':(C.role==='manager'&&v==='manager')?'manager':'desk' }

/* ── 답장 시간 ── */
var HD=['월','화','수','목','금','토','일'], HA=420, HZ=1380;
var HOL={'2026-12-25':'성탄절','2027-01-01':'신정','2027-02-06':'설 연휴','2027-02-07':'설날','2027-02-08':'설 연휴','2027-03-01':'삼일절','2027-05-01':'노동절','2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일','2027-07-17':'제헌절','2027-08-15':'광복절','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절','2027-10-09':'한글날','2027-12-25':'성탄절'};
function hmT(m){ return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2) }
function hmN(t){ return +t.slice(0,2)*60 + +t.slice(3,5) }
function hPc(m){ return Math.max(0,Math.min(100,(m-HA)/(HZ-HA)*100)) }
function hWd(d){ return (wd(d)+6)%7 }
function hMd(d){ return md(d)+'('+HD[hWd(d)]+')' }
function offRange(seg){ var m=String(seg).match(/^(\d{1,2})\/(\d{1,2})(?:~(\d{1,2})\/(\d{1,2}))?$/); if(!m) return null; var T=todayK(), Y=+T.slice(0,4), lim=addDays(T,200);
 function iso(y,mo,d){ return y+'-'+('0'+mo).slice(-2)+'-'+('0'+d).slice(-2) }
 for(var y=Y-1;y<=Y+1;y++){ var a=iso(y,m[1],m[2]), b=m[3]?iso(y,m[3],m[4]):a; if(b<a) b=iso(y+1,m[3],m[4]); if(b>=T&&b<=lim) return {a:a,b:b} } return null }
function hrParse(t){ t=String(t||'').trim(); var h={set:!!t,d:HD.map(function(x,i){ return {on:!t&&i<6,f:480,e:1320} }),off:[],hol:false}; if(!t) return h;
 t.split(' · ').forEach(function(s){ s=s.trim(); if(s==='공휴일 휴무'){ h.hol=true; return } var o=s.match(/^휴무 (\S+)$/); if(o){ var r=offRange(o[1]); if(r) h.off.push(r); return }
  var m=s.match(/^(\S+) (\d\d:\d\d)~(\d\d:\d\d)$/); if(!m) return; var k=m[1], L=(k==='주중'||k==='평일')?[0,1,2,3,4]:k==='주말'?[5]:k==='매일'?[0,1,2,3,4,5]:k.split('·').map(function(x){ return HD.indexOf(x) });
  L.forEach(function(i){ if(i>=0&&i<6) h.d[i]={on:true,f:hmN(m[2]),e:hmN(m[3])} }) });
 h.off.sort(function(x,y){ return x.a<y.a?-1:1 }); return h }
function hrText(h){ var g={}, ks=[]; h.d.forEach(function(x,i){ if(!x.on||i>5) return; var k=hmT(x.f)+'~'+hmT(x.e); if(!g[k]){ g[k]=[]; ks.push(k) } g[k].push(i) });
 var a=ks.map(function(k){ var L=g[k].join(''); return (L==='01234'?'주중':g[k].map(function(i){ return HD[i] }).join('·'))+' '+k });
 h.off.forEach(function(o){ a.push('휴무 '+(o.a===o.b?md(o.a):md(o.a)+'~'+md(o.b))) }); if(h.hol) a.push('공휴일 휴무'); return a.join(' · ') }
function hrSum(h){ var g=[]; h.d.forEach(function(x,i){ var k=x.on?hmT(x.f)+'–'+hmT(x.e):'쉼', p=g[g.length-1]; if(p&&p.k===k) p.e=i; else g.push({k:k,s:i,e:i}) });
 return g.map(function(x){ return (x.s===x.e?HD[x.s]:x.e-x.s===1?HD[x.s]+'·'+HD[x.e]:HD[x.s]+'–'+HD[x.e])+' '+x.k }).join(', ') }
function hrOff(h,d){ return h.off.some(function(o){ return o.a<=d&&d<=o.b }) }
function hrRest(h,d){ return hrOff(h,d)||(h.hol&&!!HOL[d])||!h.d[hWd(d)].on }
function hrState(h){ var k=kst(), T=k.day, n=hmN(k.hm), t=h.d[hWd(T)], r=hrRest(h,T);
 if(!r&&n>=t.f&&n<t.e) return {on:true,s:'지금 답장 시간 · 오늘 '+hmT(t.e)+'까지'};
 for(var i=0;i<210;i++){ var d=addDays(T,i), q=h.d[hWd(d)]; if(hrRest(h,d)||(i===0&&n>=q.f)) continue;
  var w=(i===0?'오늘':i===1?'내일':i<7?HD[hWd(d)]+'요일':hMd(d))+' '+hmT(q.f); return {on:false,rest:r,next:w,s:(r?'오늘은 쉽니다':'지금은 쉬는 시간')+' · '+w+'부터'} }
 return {on:false,rest:true,next:'',s:'오늘은 쉽니다'} }
function hrCan(){ return C.role==='teacher'||C.role==='admin' }
function hrFor(T){ var H=S.tkHrs; if(!H||H.err||C.role!=='parent'||!T) return null; var t=T.kind==='pd'?H.admin:T.kind==='pt'?(H.hours||{})[T.name]:''; return t?hrParse(t):null }
/* 저장: 한 번에 하나씩 차례로. 불러오기 전에는 절대 저장하지 않는다(기본값이 저장된 시간을 덮어쓰던 오류 방지). */
function hrSave(fn,msg){ var H=S.tkHrs; if(!H||H.err||H.mine===undefined){ toast('저장된 시간을 불러온 뒤에 바꿀 수 있어요'); return }
 var old=H.mine||'', h=hrParse(old); fn(h); if(!h.d.some(function(x){ return x.on })){ toast('한 요일은 켜 두어야 합니다'); return }
 var v=hrText(h); if(v.length>400){ toast('쉬는 날이 너무 많습니다. 이어지는 날은 기간으로 묶어 주세요'); return } if(v===old) return; hrPut(v,old,msg||'저장했습니다',true) }
function hrPut(v,old,msg,undo){ var St=S; function put(t){ St.tkHrs.mine=t||null; if(C.role==='admin') St.tkHrs.admin=t||null; if(S===St&&S.tab==='talk') tkDraw(true) }
 put(v); St.hrQ=(St.hrQ||Promise.resolve()).then(function(){ return rpc('chat_hours_set',{p_text:v}) }).then(function(){ if(S===St) tkToast(msg,undo?function(){ hrPut(old,v,'되돌렸습니다',false) }:null) })
  .catch(function(er){ if((St.tkHrs.mine||'')===v) put(old); if(S===St) toast('저장하지 못했습니다. '+tkErr(er)) }) }
function tkToast(t,undo){ toast(t); var e=$('#aToast'); if(!e||!undo) return; var b=document.createElement('button'); b.type='button'; b.textContent='되돌리기'; b.className='tkundo'; b.onclick=function(){ e.classList.remove('show','act'); undo() }; e.appendChild(b); e.classList.add('act'); clearTimeout(toast.t); toast.t=setTimeout(function(){ e.classList.remove('show','act') },5000) }
function hrView(){ var H=S.tkHrs, hd='<div class="tkt"><div><h3>답장 시간</h3><p>바꾸면 바로 저장됩니다</p></div></div>';
 if(!H) return hd+'<p class="tke">불러오는 중…</p>'; if(H.err) return hd+'<p class="tke">저장된 시간을 불러오지 못했습니다.<br><button type="button" class="tkk" data-tq="reload">다시 불러오기</button></p>';
 var h=hrParse(H.mine), k=kst(), T=k.day, n=hmN(k.hm), i0=hWd(T), t=h.d[i0], r=hrRest(h,T), st=hrState(h), ad=C.role==='admin', nh=Object.keys(HOL).filter(function(d){ return d>=T&&hWd(d)<6 })[0];
 return hd+'<div class="tkhero"><p><i class="tkdot'+(st.on?' on':'')+'"></i>'+hMd(T)+(r?'':st.on?' 지금 답장 시간':' 지금은 쉬는 시간')+'</p><strong>'+(r?'오늘은 쉽니다':hmT(t.f)+' – '+hmT(t.e))+'</strong>'+
  '<div class="tktl">'+(r?'':'<i style="left:'+hPc(t.f)+'%;right:'+(100-hPc(t.e))+'%"></i>')+(n>=HA&&n<=HZ?'<u style="left:'+hPc(n)+'%"></u>':'')+'</div>'+
  '<div class="tkhf"><span>'+(!h.set?'아직 정하지 않으셨습니다':r?(st.next?st.next+'부터 답장':''):ad?'재알림도 이 시간에만 울립니다':'학부모님께 이 시간이 보입니다')+'</span>'+(hrOff(h,T)?'<button type="button" data-hr="today0">쉬기 취소</button>':r?'':'<button type="button" data-hr="today1">오늘은 쉬기</button>')+'</div></div>'+
  '<h3 class="tkh">매주</h3>'+h.d.map(function(x,i){ var N=HD[i]; if(i===6) return '<div class="tkwk no"><b>일</b><span class="tkbar"><span></span></span><span class="tktm fix">학원 휴무</span></div>';
   return '<div class="tkwk'+(x.on?'':' no')+(i===i0?' td':'')+'"><b>'+N+'</b>'+(x.on?'<button type="button" class="tkbar" data-hrt="'+i+'" tabindex="-1" aria-hidden="true"><span><i style="left:'+hPc(x.f)+'%;right:'+(100-hPc(x.e))+'%"></i></span></button><button type="button" class="tktm" data-hrt="'+i+'" aria-label="'+N+'요일 시간 바꾸기, '+hmT(x.f)+'부터 '+hmT(x.e)+'까지">'+hmT(x.f)+'–'+hmT(x.e)+'</button>':'<span class="tkbar"><span></span></span><span class="tktm">쉼</span>')+'<button type="button" class="tksw" role="switch" aria-checked="'+x.on+'" aria-label="'+N+'요일 답장" data-hrd="'+i+'"><span></span></button></div>' }).join('')+
  '<div class="tkbh"><h3 class="tkh">쉬는 날</h3><button type="button" class="tkk" data-hr="cal">날짜 고르기</button></div>'+
  h.off.map(function(o,i){ return '<div class="tkrw"><div>'+(o.a===o.b?hMd(o.a):hMd(o.a)+' – '+hMd(o.b))+'</div><button type="button" class="tkx" data-hrx="'+i+'" aria-label="'+md(o.a)+' 쉬는 날 지우기">'+TI.x+'</button></div>' }).join('')+
  '<div class="tkrw"><div>공휴일에도 쉬기<small>'+(nh?'다음 공휴일은 '+hMd(nh)+' '+HOL[nh]+'. ':'')+'대체공휴일에는 쉬지 않습니다.</small></div><button type="button" class="tksw" role="switch" aria-checked="'+h.hol+'" aria-label="공휴일에도 쉬기" data-hr="hol"><span></span></button></div>'+
  '<div class="tkpv">'+(ad?'강사와 학부모님께':'학부모님께')+' 이렇게 보입니다<b>'+(h.set?esc(hrSum(h)):'답장 시간이 보이지 않습니다')+'</b>'+(h.set&&!ad?'<button type="button" class="tkk" data-hr="clear">답장 시간 보이지 않기</button>':'')+'</div>' }

/* ── 목록 ── */
function tkNm(n){ n=String(n||''); return /(님|선생님|데스크|지점장|\))$/.test(n)?n:n+' 선생님' }
function tkRow(t){ var p=String(t.name||'').replace(/^\[데스크\] /,'').split(' ↔ '), R={id:t.id,at:t.at,last:t.last,n:+t.unread||0,wait:t.wait_at||null,kind:t.kind,av:'p',to:''};
 if(t.kind==='ta'){ R.av='s'; R.t=tkNm(p[0]); if(C.role==='admin') R.to='직원' }
 else if(C.role==='parent'){ R.t=t.kind==='pd'?'안내데스크':tkNm(p[0]); R.to=t.kind==='pd'?'':'담임' }
 else { R.t=t.child?t.child+' 학부모님':(p[0]==='학부모'?'학부모님':p[0]); if(t.kind==='pd'){ if(C.role!=='desk') R.to='안내데스크에게' } else if(p[1]) R.to=tkNm(p[1])+'에게' }
 return R }
function tkRoom(t){ return {sr:1,id:t.id,at:t.at,last:t.last||'아직 대화가 없습니다',n:+t.unread||0,g:!!t.group,av:t.team?'t':'s',t:t.name||'',to:t.watch?'열람':t.team?'팀톡 '+t.n+'명':t.group?t.n+'명':'직원'} }
function tkRows(){ if(!S.tkList) return null; return S.tkList.map(tkRow).concat((S.srList||[]).map(tkRoom)).sort(function(a,b){ return String(b.at||'')<String(a.at||'')?-1:1 }) }
function tkMin(t){ var m=Math.max(1,Math.round((Date.now()-new Date(t))/60000)); return m<60?m+'분째':m<1440?Math.floor(m/60)+'시간째':Math.floor(m/1440)+'일째' }
function tkItem(r){ var sel=r.sr?(S.sr&&S.sr.view==='room'&&S.sr.id===r.id):(S.tk&&S.tk.view==='thread'&&S.tk.id===r.id);
 return '<button type="button" class="tki'+(r.n?' un':'')+(sel?' sel':'')+'" '+(r.sr?'data-srroom':'data-tkthread')+'="'+r.id+'"><span class="tkav '+r.av+'">'+(r.g?TI.grp:esc(String(r.t).charAt(0)))+'</span><span class="tkx1"><span class="tkn"><b>'+esc(r.t)+'</b>'+(r.to?'<small>'+esc(r.to)+'</small>':'')+'</span><span class="tkl1">'+esc(r.last||'')+'</span></span><span class="tkm'+(r.wait?' w':'')+'">'+(r.wait?tkMin(r.wait):tkWhen(r.at))+(r.n?'<i>'+r.n+'</i>':'')+'</span></button>' }
function tkListHtml(){ var H=S.tkHrs, pa=C.role==='parent', h='<div class="tkhd"><h2>소통</h2><button type="button" class="tknew" data-tq="new">'+TI.pen+'새 대화</button></div>';
 var txt=H&&!H.err?(hrCan()?H.mine:H.admin):null, st=txt?hrState(hrParse(txt)):null;
 if(hrCan()) h+='<button type="button" class="tkst'+(S.hrOpen?' sel':'')+'" data-tq="hours"><i class="tkdot'+(st&&st.on?' on':'')+'"></i><span>'+(!H?'불러오는 중…':H.err?'답장 시간을 불러오지 못했습니다':st?st.s:'답장 시간을 정해 주세요')+'</span><em>답장 시간'+TI.r+'</em></button>';
 else if(st) h+='<div class="tkst"><i class="tkdot'+(st.on?' on':'')+'"></i><span>'+(pa?'안내데스크 · ':'')+st.s+'</span></div>';
 var A=tkRows(); if(!A) return h+'<p class="tke">불러오는 중…</p>'; if(S.tkLErr) h+='<p class="tke">대화를 불러오지 못했습니다.<br><button type="button" class="tkk" data-tq="reload">다시 불러오기</button></p>';
 var f=S.tkF||'all', grp=A.some(function(r){ return r.g }), un=function(L){ return L.reduce(function(a,r){ return a+r.n },0) };
 if(grp){ h+='<div class="tktabs" role="tablist">'+[['all','전체',A],['one','개인톡',A.filter(function(r){ return !r.g })],['grp','단톡',A.filter(function(r){ return r.g })]].map(function(x){ var n=un(x[2]); return '<button type="button" role="tab" aria-selected="'+(f===x[0])+'" class="'+(f===x[0]?'on':'')+'" data-tkf="'+x[0]+'">'+x[1]+(n&&x[0]!=='all'?'<i>'+n+'</i>':'')+'</button>' }).join('')+'</div>' } else f='all';
 A=A.filter(function(r){ return f==='all'||(f==='grp')===!!r.g });
 var W=A.filter(function(r){ return r.wait }).sort(function(a,b){ return a.wait<b.wait?-1:1 }), O=A.filter(function(r){ return !r.wait });
 if(W.length) h+='<div class="tks"><span>답장을 기다립니다</span><span>'+W.length+'</span></div>'+W.map(tkItem).join(''); if(W.length&&O.length) h+='<div class="tks"><span>지난 대화</span></div>'; h+=O.map(tkItem).join('');
 if(!A.length&&!S.tkLErr) h+='<p class="tke">아직 주고받은 대화가 없습니다.</p>'; return h }

/* ── 대화창 ── */
function tkWho(T,m){ if(m.mine) return (T.kind!=='ta'&&(C.role==='admin'||C.role==='manager')&&m.who!=='admin'&&m.who!=='manager')?'안내데스크 이름으로 · ':'';
 if(C.role!=='parent') return (m.by&&(T.kind==='pd'||m.who==='admin'||m.who==='desk'||m.who==='manager'||C.role==='admin'||C.role==='manager'))?m.by+' · ':'';
 return m.who==='admin'?'원장님 · ':m.who==='manager'?'지점장 · ':(m.who==='desk'&&T.kind==='pt')?'안내데스크 · ':'' }
function tkMsg(m,foot,day){ return (day?'<span class="tkday">'+day+'</span>':'')+'<div class="tkb'+(m.mine?' me':'')+'"><p>'+esc(m.body)+'</p>'+foot+'</div>' }
function tkFlow(L,foot){ var d=''; return L.map(function(m){ var x=tkDay(m.at), s=x!==d?x:''; d=x; return tkMsg(m,foot(m),s) }).join('')||'<p class="tke">아직 대화가 없습니다. 첫 글을 남겨 보세요.</p>' }
function tkBubbles(T){ var h=hrFor(T), st=h&&hrState(h);
 return tkFlow(T.msgs||[],function(m){ return '<small>'+esc(tkWho(T,m))+tkK(m.at).slice(11,16)+(m.mine&&!T.watch&&T.oread!=null?' · '+(m.id<=T.oread?'읽음':'안 읽음'):'')+'</small>' })+
  (st&&!st.on?'<p class="tkoff">'+(st.rest?'오늘은 쉬는 날입니다. ':'지금은 답장 시간이 아닙니다. ')+(st.next?st.next+'부터 답장드립니다.':'')+'<br>글은 지금 남기셔도 됩니다.</p>':'') }
function tkComp(id,draft,send,as){ return '<div class="tkcp">'+(as||'')+'<div class="tkln"><textarea id="'+id+'" rows="1" maxlength="500" placeholder="글 쓰기" aria-label="글 쓰기">'+esc(draft||'')+'</textarea><button type="button" class="tksd" '+send+' aria-label="보내기">'+TI.up+'</button></div></div>' }
function tkThread(){ var T=S.tk; if(!T.ready) return '<p class="tke">불러오는 중…</p>';
 var r=(S.tkList||[]).filter(function(t){ return t.id===T.id })[0], R=tkRow(r||{id:T.id,kind:T.kind,name:T.name}), h=hrFor(T), st=h&&hrState(h);
 var sub=st?'<i class="tkdot'+(st.on?' on':'')+'"></i>'+st.s:esc(T.kind==='ta'?'':C.role==='parent'?'급한 일은 학원으로 전화해 주세요':R.to?R.to+' 온 글':'');
 var as=(C.role==='admin'||C.role==='manager')&&T.kind!=='ta'?'<div class="tkas"><span>보내는 이름</span><button type="button" data-tkas="desk" class="'+(tkAs()==='desk'?'on':'')+'">안내데스크</button><button type="button" data-tkas="'+C.role+'" class="'+(tkAs()!=='desk'?'on':'')+'">'+(C.role==='admin'?'원장님':'지점장')+'</button></div>':'';
 return '<div class="tkt"><div><h3>'+esc(R.t)+'</h3>'+(sub?'<p>'+sub+'</p>':'')+'</div></div><div class="tkms" id="tkMsgs">'+tkBubbles(T)+'</div>'+(T.watch?'':tkComp('tkBody',T.draft,'data-tksend="1"',as)) }
function srOthers(R,m){ return (R.reads||[]).filter(function(x){ return x.id!==m.sid }) }
function srRc(R,m){ var n=srOthers(R,m).filter(function(x){ return (x.last||0)<m.id }).length; return n?'안 읽음 '+n:'모두 읽음' }
function srWho(R,m){ var o=srOthers(R,m), nm=function(f){ return o.filter(f).map(function(x){ return x.name }).join(', ')||'없음' }; return '<div class="tkrd">읽음: '+esc(nm(function(x){ return (x.last||0)>=m.id }))+'<br>안 읽음: '+esc(nm(function(x){ return (x.last||0)<m.id }))+'</div>' }
function srBubbles(R){ return tkFlow(R.msgs||[],function(m){ return '<button type="button" class="tkrb" data-srwho="'+m.id+'">'+(m.mine?'':esc(m.who)+' · ')+tkK(m.at).slice(11,16)+' · '+srRc(R,m)+'</button>'+(R.open===m.id?srWho(R,m):'') }) }
function srRoom(){ var R=S.sr; if(!R.ready) return '<p class="tke">불러오는 중…</p>';
 return '<div class="tkt"><div><h3>'+esc(R.name||'')+'</h3><p>'+esc(R.watch?'열람 중 · 읽기만 가능합니다':R.group?(R.team?'팀톡 · ':'직원 · ')+(R.members||[]).length+'명':'직원')+'</p></div>'+(R.group?'<button type="button" class="tkk" data-tq="mem">참여자</button>':'')+'</div>'+
  (R.memOpen?'<div class="tkmem">'+(R.members||[]).map(function(n){ var p=R.kick&&(R.parents||[]).filter(function(x){ return x.name===n })[0]; return '<div class="tkrw"><div>'+esc(n)+'</div>'+(p?'<button type="button" class="tkk" data-srkick="'+esc(p.id)+'">내보내기</button>':'')+'</div>' }).join('')+'</div>':'')+
  '<div class="tkms" id="srMsgs">'+srBubbles(R)+'</div>'+(R.watch?'<p class="tke">원장님은 직원끼리의 대화를 읽기만 합니다. 보낼 수 없고, 상대에게 읽음 표시도 남지 않습니다.</p>':tkComp('srBody',R.draft,'data-srsend="1"')) }
function tkScroll(){ var e=$('#tkMsgs')||$('#srMsgs'); if(e) e.scrollTop=e.scrollHeight; tkGrow() }
var srScroll=tkScroll;
function tkGrow(){ var b=$('#tkBody')||$('#srBody'); if(!b) return; b.style.height='46px'; b.style.height=Math.min(130,Math.max(46,b.scrollHeight+2))+'px'; var s=$('.tksd'); if(s&&!s.dataset.busy) s.disabled=!b.value.trim() }
function tkRight(){ return S.hrOpen?hrView():S.sr&&S.sr.view==='room'?srRoom():S.tk&&S.tk.view==='thread'?tkThread():'<p class="tke">대화를 고르세요.</p>' }
function tkDeepOn(){ return !!(S.hrOpen||(S.sr&&S.sr.view==='room')||(S.tk&&S.tk.view==='thread')) }
function vTalk(){ if(C.pv) return '<h2>소통</h2><div class="card"><p class="sub">미리보기에서는 소통을 열지 않습니다.</p></div>';
 if(!S.tk) S.tk={view:'list'}; return '<div class="tkw'+(tkDeepOn()?' go':'')+'"><section class="tkL" id="tkL">'+tkListHtml()+'</section><section class="tkR'+(S.hrOpen?' hr':'')+'" id="tkR">'+tkRight()+'</section></div>' }
/* 목록·설정만 다시 그린다. 글을 쓰는 중인 대화창은 건드리지 않는다. */
function tkDraw(right){ if(!S||S.tab!=='talk'||C.pv) return; var L=$('#tkL'), R=$('#tkR'); if(!L||!R){ render(); return } L.innerHTML=tkListHtml(); if(right||S.hrOpen){ R.innerHTML=tkRight(); R.className='tkR'+(S.hrOpen?' hr':''); tkGrow() } }
function tkDeep(){ if(!S.tkDeep){ S.tkDeep=1; try{ history.pushState({jsTab:'talk',deep:1},'','') }catch(e){} } }
function tkHome(){ S.hrOpen=false; S.sr=null; S.tk={view:'list'}; S.tkDeep=0 }

/* ── 새 대화 창 ── */
function tkSheet(html){ var o=$('#tkOv'); if(!o){ o=document.createElement('div'); o.id='tkOv'; ($('#app')||document.body).appendChild(o) } o.innerHTML='<div class="tksh" role="dialog" aria-modal="true">'+html+'</div>' }
function tkShut(){ var o=$('#tkOv'); if(o) o.remove(); if(S) S.sh=null }
function shHead(t){ return '<div class="tkshd"><h3>'+t+'</h3><button type="button" class="tkx" data-tq="shut" aria-label="닫기">'+TI.x+'</button></div>' }
function shRow(attr,av,ic,t,s){ return '<button type="button" class="tki" '+attr+'><span class="tkav '+av+'">'+ic+'</span><span class="tkx1"><span class="tkn"><b>'+esc(t)+'</b></span>'+(s?'<span class="tkl1">'+esc(s)+'</span>':'')+'</span></button>' }
function shNew(){ S.sh={v:'new'}; var CT=S.tkContacts, SC=S.srContacts, L=[], H=S.tkHrs||{}, hh=function(t){ return t?hrSum(hrParse(t)):'' }, p=function(attr,av,t,s){ L.push(shRow(attr,av,esc(t.charAt(0)),t,s)) };
 if(CT==null||SC==null){ tkSheet(shHead('새 대화')+'<p class="tke">불러오는 중…</p>'); return }
 if(C.role==='parent'){ p('data-tkopen="deskpd"','p','안내데스크',hh(H.admin)||'수업 일정·결제·상담'); (CT.length?CT:[]).forEach(function(x){ p('data-tkopen="'+esc(x.id)+'"','p',tkNm(x.name),[x.sub,hh((H.hours||{})[x.name])].filter(Boolean).join(' · ')) }) }
 else { if(C.role!=='admin') p('data-tkopen="admin"','s','원장님',C.role==='teacher'?hh(H.admin):'');
  if(C.role==='admin'){ var core=SC.filter(function(x){ return x.core }), cid=core.map(function(x){ return x.id }); core.forEach(function(x){ p('data-sropen="'+esc(x.id)+'"','s',x.name,'직원') }); (CT.teachers||[]).filter(function(x){ return cid.indexOf(x.id)<0 }).forEach(function(x){ p('data-tkopen="'+esc(x.id)+'"','s',tkNm(x.name),'강사') }) }
  else SC.filter(function(x){ return x.name!=='원장님' }).forEach(function(x){ p('data-sropen="'+esc(x.id)+'"','s',x.core?x.name:tkNm(x.name),x.core?'직원':'강사') });
  if(C.role==='teacher') (CT.parents||[]).forEach(function(x){ p('data-tkopen="'+esc(x.id)+'"','p',x.sub||x.name,'') }) }
 var G=''; if(C.role==='admin') G+=shRow('data-tq="group"','s',TI.grp,'직원 단체방','학부모님께 보이지 않습니다'); if(C.role==='admin'||C.role==='teacher') G+=shRow('data-tq="team"','t',TI.grp,'팀톡','반 하나를 고르면 학부모님이 함께 들어옵니다');
 tkSheet(shHead('새 대화')+(L.join('')||'<p class="tke">대화할 수 있는 상대가 없습니다.</p>')+(G?'<div class="tkln2">'+G+'</div>':'')) }
function shPick(attr,on,t){ return '<button type="button" class="tkpk" aria-pressed="'+!!on+'" '+attr+'><span>'+esc(t)+'</span>'+(on?TI.ok:'')+'</button>' }
function shGroup(){ var s=S.sh, CT=S.srContacts||[], nm=CT.filter(function(x){ return s.p.indexOf(x.id)>=0 }).map(function(x){ return x.name.replace(/ 선생님.*$/,'') }).join(', ').slice(0,30); s.auto=nm;
 tkSheet(shHead('누구와 함께할까요?')+CT.map(function(x){ return shPick('data-shp="'+esc(x.id)+'"',s.p.indexOf(x.id)>=0,x.name) }).join('')+'<input id="shName" maxlength="30" placeholder="'+esc(nm||'방 이름 (비워 두면 이름으로)')+'" aria-label="방 이름" value="'+esc(s.name||'')+'"><button type="button" class="tkbig" data-tq="mkgroup"'+(s.p.length?'':' disabled')+'>단체방 만들기</button>') }
function shTeam(){ var s=S.sh, T=S.teamCt; if(!T){ tkSheet(shHead('어느 반인가요?')+'<p class="tke">불러오는 중…</p>'); return } var cl=T.classes||[], c=cl.filter(function(x){ return x.id===s.cls })[0];
 if(!c){ tkSheet(shHead('어느 반인가요?')+(cl.map(function(x,i){ return shPick('data-shc="'+i+'"',false,(x.label||x.name)+' · '+x.kids.length+'명') }).join('')||'<p class="tke">초대할 수 있는 반 학부모님이 없습니다.</p>')); return }
 tkSheet(shHead(esc(c.label||c.name))+'<p class="tkhint">원장님·안내데스크·지점장도 함께 들어갑니다. 빼실 분은 눌러 주세요.</p>'+c.kids.map(function(k){ return shPick('data-shp="'+esc(k.pid)+'"',s.p.indexOf(k.pid)>=0,k.kid+' 학부모님') }).join('')+'<input id="shName" maxlength="14" placeholder="앞에 붙일 반 이름 (선택)" aria-label="앞에 붙일 반 이름" value="'+esc(s.name||'')+'"><button type="button" class="tkbig" data-tq="mkteam"'+(s.p.length?'':' disabled')+'>'+s.p.length+'명과 팀톡 만들기</button>') }
function shTime(){ var s=S.sh; tkSheet(shHead(s.d.map(function(i){ return HD[i] }).join('·')+'요일 시간')+'<div class="tkts"><div><button type="button" data-hrs="f-" aria-label="시작 30분 앞으로">'+TI.minus+'</button><output id="hrOf"></output><button type="button" data-hrs="f+" aria-label="시작 30분 뒤로">'+TI.plus+'</button></div><div><button type="button" data-hrs="e-" aria-label="끝 30분 앞으로">'+TI.minus+'</button><output id="hrOe"></output><button type="button" data-hrs="e+" aria-label="끝 30분 뒤로">'+TI.plus+'</button></div></div>'+
 '<div class="tkrg"><span><i id="hrI"></i></span><input type="range" id="hrF" min="'+HA+'" max="'+HZ+'" step="30" aria-label="시작 시간"><input type="range" id="hrE" min="'+HA+'" max="'+HZ+'" step="30" aria-label="끝 시간"></div><div class="tksc"><span>07:00</span><span>15:00</span><span>23:00</span></div>'+
 '<p class="tkhint">같은 시간을 쓸 요일</p><div class="tkdy">'+HD.slice(0,6).map(function(x,i){ var on=s.d.indexOf(i)>=0; return '<button type="button" data-hrw="'+i+'" aria-pressed="'+on+'" class="'+(on?'on':'')+'">'+x+'</button>' }).join('')+'</div><div class="tkqk"><button type="button" class="tkk" data-hrq="01234">월–금</button><button type="button" class="tkk" data-hrq="012345">월–토</button></div><button type="button" class="tkbig" data-hr="time">적용</button>'); shPaint() }
function shPaint(){ var s=S.sh; $('#hrOf').textContent=hmT(s.f); $('#hrOe').textContent=hmT(s.e); $('#hrF').value=s.f; $('#hrE').value=s.e; $('#hrF').setAttribute('aria-valuetext',hmT(s.f)); $('#hrE').setAttribute('aria-valuetext',hmT(s.e)); $('#hrI').style.left=hPc(s.f)+'%'; $('#hrI').style.right=(100-hPc(s.e))+'%'; $('#hrF').style.zIndex=s.f>1200?2:1 }
function shSet(k,v){ var s=S.sh; if(k==='f') s.f=Math.max(HA,Math.min(v,s.e-30)); else s.e=Math.min(HZ,Math.max(v,s.f+30)); shPaint() }
function shCal(){ var s=S.sh, h=hrParse(S.tkHrs.mine), T=todayK(), lim=addDays(T,190), y=+s.m.slice(0,4), m=+s.m.slice(5,7), f=s.m+'-01', cnt=new Date(Date.UTC(y,m,0)).getUTCDate(), b=s.b||s.a, c='', i;
 for(i=0;i<hWd(f);i++) c+='<i></i>';
 for(i=0;i<cnt;i++){ var d=addDays(f,i), r=hrRest(h,d), ed=d===s.a||d===s.b, pk=s.a&&s.a<=d&&d<=b; c+='<button type="button" data-hrc="'+d+'"'+(d<T||d>lim?' disabled':'')+' class="'+(HOL[d]?'hol ':'')+(ed?'ed':pk?'pk':hrOff(h,d)?'has':r?'rest':'')+'">'+(i+1)+'<small>'+(HOL[d]?HOL[d].replace(/ 연휴$/,'').slice(0,4):r?'쉼':d===T?'오늘':'')+'</small></button>' }
 var len=s.a?Math.round((Date.parse(b)-Date.parse(s.a))/864e5)+1:0;
 tkSheet(shHead('쉬는 날 고르기')+'<div class="tkmo"><button type="button" class="tkx" data-hrm="-1" aria-label="이전 달"'+(s.m<=T.slice(0,7)?' style="visibility:hidden"':'')+'>'+TI.l+'</button><b>'+y+'년 '+m+'월</b><button type="button" class="tkx" data-hrm="1" aria-label="다음 달"'+(s.m>=lim.slice(0,7)?' style="visibility:hidden"':'')+'>'+TI.r+'</button></div><div class="tkcal">'+HD.map(function(x){ return '<span>'+x+'</span>' }).join('')+c+'</div><button type="button" class="tkbig" data-hr="off"'+(s.a?'':' disabled')+'>'+(!s.a?'첫날을 눌러 주세요':len===1?hMd(s.a)+' 하루 쉬기':hMd(s.a)+' – '+hMd(b)+' '+len+'일 쉬기')+'</button><p class="tkhint c">'+(s.a&&!s.b?'이어서 쉬면 마지막 날도 눌러 주세요':'&nbsp;')+'</p>') }

/* ── 누르기 ── */
document.addEventListener('click',function(e){ if(!C||!S||C.pv||!e.target.closest) return; var q=function(s){ return e.target.closest(s) }, el, v;
 if(e.target.id==='tkOv'){ tkShut(); return }
 el=q('[data-tq],[data-hr],[data-hrd],[data-hrx],[data-hrt],[data-hrs],[data-hrw],[data-hrq],[data-hrc],[data-hrm],[data-shp],[data-shc],[data-srroom],[data-sropen],[data-srwho],[data-srkick],[data-srsend],[data-tkas],[data-tkf]'); if(!el||S.tab!=='talk') return; var d=el.dataset, s=S.sh;
 if(d.tkf){ S.tkF=d.tkf; tkDraw(); return }
 if(d.tkas){ try{ localStorage.setItem('js_tkas',d.tkas) }catch(x){} [].forEach.call(document.querySelectorAll('[data-tkas]'),function(b){ b.classList.toggle('on',b===el) }); return }
 if(d.srroom){ srEnter(+d.srroom); return }
 if(d.sropen){ el.disabled=true; rpc('staff_room_open',{p_other:d.sropen}).then(function(id){ tkShut(); srEnter(id) }).catch(function(er){ el.disabled=false; toast(tkErr(er)) }); return }
 if(d.srwho&&S.sr){ var mid=+d.srwho, b0=$('#srMsgs'), y0=b0?b0.scrollTop:0; S.sr.open=S.sr.open===mid?null:mid; if(b0){ b0.innerHTML=srBubbles(S.sr); b0.scrollTop=y0 } return }
 if(d.srkick&&S.sr){ var R3=S.sr; if(!d.sure){ d.sure=1; el.textContent='한 번 더 누르면 내보냅니다'; return } el.disabled=true; rpc('team_kick',{p_room:R3.id,p_user:d.srkick}).then(function(){ toast('내보냈습니다'); srEnter(R3.id,true) }).catch(function(er){ el.disabled=false; toast(tkErr(er)) }); return }
 if(d.srsend){ var R2=S.sr, ta=$('#srBody'), body=ta?ta.value.trim():''; if(!R2||!body) return; el.disabled=true; el.dataset.busy='1'; rpc('staff_room_send',{p_room:R2.id,p_body:body}).then(function(){ R2.draft=''; if(ta) ta.value=''; delete el.dataset.busy; tkGrow(); R2.busy=0; return srPoll() }).then(tkLists).catch(function(er){ delete el.dataset.busy; el.disabled=false; toast(tkErr(er)) }); return }
 v=d.tq; if(v){
  if(v==='shut'){ tkShut(); return }
  if(v==='reload'){ S.tkHrs=null; S.tkList=null; S.tkLErr=0; tkDraw(true); tkLoad(); return }
  if(v==='new'){ shNew(); return }
  if(v==='hours'){ S.sr=null; S.tk={view:'list'}; S.hrOpen=true; tkDeep(); render(); window.scrollTo(0,0); tkHrsLoad(); return }
  if(v==='mem'&&S.sr){ var ta1=$('#srBody'); if(ta1) S.sr.draft=ta1.value; S.sr.memOpen=!S.sr.memOpen; tkDraw(true); srScroll(); return }
  if(v==='group'){ S.sh={v:'group',p:[]}; shGroup(); return }
  if(v==='team'){ S.sh={v:'team',p:[]}; S.teamCt=null; shTeam(); rpc('team_contacts').then(function(x){ S.teamCt=x||{classes:[]} }).catch(function(er){ S.teamCt={classes:[]}; toast(tkErr(er)) }).then(function(){ if(S.sh&&S.sh.v==='team') shTeam() }); return }
  if(v==='mkgroup'&&s){ el.disabled=true; rpc('staff_room_create',{p_title:((s.name||'').trim()||s.auto||'단체방').slice(0,30),p_members:s.p}).then(function(id){ tkShut(); toast('단체방을 만들었습니다'); srEnter(id) }).catch(function(er){ el.disabled=false; toast(tkErr(er)) }); return }
  if(v==='mkteam'&&s){ var c4=((S.teamCt||{}).classes||[]).filter(function(x){ return x.id===s.cls })[0]; if(!c4) return; el.disabled=true; rpc('team_create',{p_title:(((s.name||'').trim()?s.name.trim()+' ':'')+(c4.label||c4.name)).slice(0,30),p_parents:s.p}).then(function(id){ tkShut(); toast('팀톡을 만들었습니다'); srEnter(id) }).catch(function(er){ el.disabled=false; toast(tkErr(er)) }); return }
  return }
 if(d.shc!=null&&s){ var c0=((S.teamCt||{}).classes||[])[+d.shc]; if(c0){ s.cls=c0.id; s.p=c0.kids.map(function(k){ return k.pid }).filter(function(x,i,a){ return a.indexOf(x)===i }); shTeam() } return }
 if(d.shp&&s){ var i0=s.p.indexOf(d.shp); if(i0<0) s.p.push(d.shp); else s.p.splice(i0,1); if(s.v==='team') shTeam(); else shGroup(); return }
 if(!hrCan()) return;
 if(d.hrd!=null){ var i=+d.hrd, on=hrParse((S.tkHrs||{}).mine).d[i].on; hrSave(function(h){ h.d[i].on=!on; if(!on&&S.hrKeep&&S.hrKeep[i]){ h.d[i].f=S.hrKeep[i].f; h.d[i].e=S.hrKeep[i].e } else if(on){ (S.hrKeep=S.hrKeep||{})[i]={f:h.d[i].f,e:h.d[i].e} } else { var n=h.d.filter(function(x,j){ return x.on&&j!==i })[0]; if(n){ h.d[i].f=n.f; h.d[i].e=n.e } } },on?'매주 '+HD[i]+'요일은 쉽니다':HD[i]+'요일을 켰습니다'); return }
 if(d.hrx!=null){ hrSave(function(h){ h.off.splice(+d.hrx,1) },'쉬는 날을 지웠습니다'); return }
 if(d.hrt!=null){ var x0=hrParse((S.tkHrs||{}).mine).d[+d.hrt]; S.sh={v:'time',f:Math.max(HA,x0.f),e:Math.min(HZ,x0.e),d:[+d.hrt]}; shTime(); return }
 if(d.hrs&&s){ shSet(d.hrs.charAt(0),s[d.hrs.charAt(0)]+(d.hrs.charAt(1)==='+'?30:-30)); return }
 if(d.hrw!=null&&s){ var w=+d.hrw, j=s.d.indexOf(w); if(j<0) s.d.push(w); else if(s.d.length>1) s.d.splice(j,1); s.d.sort(); shTime(); return }
 if(d.hrq&&s){ s.d=d.hrq.split('').map(Number); shTime(); return }
 if(d.hrm&&s){ var M=new Date(Date.UTC(+s.m.slice(0,4),+s.m.slice(5,7)-1+ +d.hrm,1)); s.m=M.toISOString().slice(0,7); shCal(); return }
 if(d.hrc&&s){ var c=d.hrc; if(!s.a||s.b||c<s.a){ s.a=c; s.b='' } else if(c===s.a) s.a=''; else s.b=c; shCal(); return }
 v=d.hr; if(v==='cal'){ if(!S.tkHrs||S.tkHrs.err) return; S.sh={v:'cal',m:todayK().slice(0,7),a:'',b:''}; shCal(); return }
 if(v==='time'&&s){ tkShut(); hrSave(function(h){ s.d.forEach(function(i){ h.d[i]={on:true,f:s.f,e:s.e} }) }); return }
 if(v==='off'&&s){ tkShut(); hrSave(function(h){ hrAdd(h,s.a,s.b||s.a) },'쉬는 날을 넣었습니다'); return }
 if(v==='hol'){ var o=hrParse((S.tkHrs||{}).mine).hol; hrSave(function(h){ h.hol=!o },o?'공휴일에도 답장합니다':'공휴일에는 쉽니다'); return }
 if(v==='today1'){ hrSave(function(h){ hrAdd(h,todayK(),todayK()) },'오늘은 쉽니다'); return }
 if(v==='today0'){ hrSave(function(h){ var T=todayK(), L=[]; h.off.forEach(function(o){ if(o.a<=T&&T<=o.b){ if(o.b>T) L.push({a:addDays(T,1),b:o.b}) } else L.push(o) }); h.off=L },'오늘 다시 답장합니다'); return }
 if(v==='clear'){ var od=(S.tkHrs||{}).mine||''; if(od) hrPut('',od,'답장 시간을 보이지 않습니다',true) }
});
function hrAdd(h,a,b){ h.off=h.off.filter(function(o){ if(o.b<addDays(a,-1)||o.a>addDays(b,1)) return true; if(o.a<a) a=o.a; if(o.b>b) b=o.b; return false }); h.off.push({a:a,b:b}); h.off.sort(function(x,y){ return x.a<y.a?-1:1 }) }
document.addEventListener('input',function(e){ var t=e.target; if(!t||!S||S.tab!=='talk') return; if(t.id==='tkBody'){ if(S.tk) S.tk.draft=t.value; tkGrow() } else if(t.id==='srBody'){ if(S.sr) S.sr.draft=t.value; tkGrow() } else if(t.id==='shName'&&S.sh) S.sh.name=t.value; else if(t.id==='hrF'&&S.sh) shSet('f',+t.value); else if(t.id==='hrE'&&S.sh) shSet('e',+t.value) });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&$('#tkOv')) tkShut() });

/* ── 불러오기 ── */
function srEnter(id,mem){ S.hrOpen=false; S.tk={view:'list'}; tkDeep(); var R=S.sr={view:'room',id:id,msgs:[],last:0,name:'',draft:'',memOpen:!!mem}; render(); window.scrollTo(0,0);
 rpc('staff_room_read',{p_room:id,p_after:0}).then(function(d){ if(S.sr!==R) return; R.ready=1; R.name=d.name; R.group=d.group; R.team=!!d.team; R.kick=!!d.kick; R.watch=!!d.watch; R.parents=d.parents||[]; R.members=d.members||[]; R.reads=d.reads||[]; R.msgs=d.messages||[]; R.last=R.msgs.length?R.msgs[R.msgs.length-1].id:0; tkDraw(true); srScroll(); tkLists() }).catch(function(er){ if(S.sr!==R) return; tkHome(); toast(tkErr(er)); render() });
 if(!window.__srPoll) window.__srPoll=setInterval(srPoll,10000) }
function srPoll(){ var R=S.sr; if(S.tab!=='talk'||!R||!R.ready||R.busy) return Promise.resolve(); R.busy=1;
 return rpc('staff_room_read',{p_room:R.id,p_after:R.last}).then(function(d){ R.busy=0; if(S.sr!==R) return; var m=d.messages||[], rc=JSON.stringify(d.reads||[])!==JSON.stringify(R.reads||[]); R.reads=d.reads||R.reads; if(!m.length&&!rc) return; if(m.length){ R.msgs=R.msgs.concat(m); R.last=m[m.length-1].id } var e=$('#srMsgs'); if(!e) return; var y=e.scrollTop; e.innerHTML=srBubbles(R); if(m.length) e.scrollTop=e.scrollHeight; else e.scrollTop=y }).catch(function(){ R.busy=0 }) }
/* 목록 두 가지만 새로 받아 왼쪽만 다시 그린다 */
function tkLists(){ if(!S||C.pv) return; var St=S;
 rpc('chat_list').then(function(d){ St.tkList=d||[]; St.tkLErr=0 }).catch(function(){ if(!St.tkList){ St.tkList=[]; St.tkLErr=1 } }).then(function(){ if(S===St) tkDraw() });
 rpc('staff_rooms_list').then(function(d){ St.srList=d||[]; if(S===St) tkDraw() }).catch(function(){ St.srList=St.srList||[] });
 Promise.all([rpc('chat_unread').catch(function(){return 0}),rpc('staff_unread').catch(function(){return 0})]).then(function(a){ St.tkUnread=(a[0]||0)+(a[1]||0) }) }
function tkHrsLoad(){ var St=S, q=St.hrQ||Promise.resolve(); q.then(function(){ return rpc('chat_hours_info') }).then(function(d){ d=d||{}; if(d.mine===undefined) d.mine=null; St.tkHrs=d }).catch(function(){ if(!St.tkHrs) St.tkHrs={err:1} }).then(function(){ if(S!==St||S.tab!=='talk') return; tkDraw(); if(S.tk&&S.tk.view==='thread'&&S.tk.ready&&C.role==='parent'){ var e=$('#tkMsgs'), b=$('#tkR .tkt'); if(e&&b){ e.innerHTML=tkBubbles(S.tk); e.scrollTop=e.scrollHeight; var x=document.createElement('div'); x.innerHTML=tkThread(); b.innerHTML=x.firstChild.innerHTML } } }) }
function tkLoad(){ var St=S; tkLists(); tkHrsLoad();
 var done=function(){ if(S===St&&S.sh&&S.sh.v==='new') shNew() };
 rpc('chat_contacts').then(function(d){ St.tkContacts=d||[]; done() }).catch(function(){ St.tkContacts=C.role==='parent'?[]:{}; done() });
 if(C.role==='parent') St.srContacts=[]; else rpc('staff_contacts').then(function(d){ St.srContacts=d||[]; done() }).catch(function(){ St.srContacts=[]; done() });
 if(!window.__tkLs) window.__tkLs=setInterval(function(){ if(S&&C&&S.tab==='talk'&&!C.pv&&!document.hidden) tkLists() },30000) }
function tkEnter(id){ S.hrOpen=false; S.sr=null; tkDeep(); var T=S.tk={view:'thread',id:id,msgs:[],last:0,name:'',watch:false,draft:''}; render(); window.scrollTo(0,0);
 rpc('chat_read',{p_thread:id,p_after:0}).then(function(d){ if(S.tk!==T) return; T.ready=1; T.name=d.name; T.kind=d.kind; T.watch=!!d.watch; T.oread=d.oread; T.msgs=d.messages||[]; T.last=T.msgs.length?T.msgs[T.msgs.length-1].id:0; tkDraw(true); tkScroll(); tkLists() }).catch(function(er){ if(S.tk!==T) return; tkHome(); toast(tkErr(er)); render() }) }
function tkPoll(){ var T=S.tk; if(S.tab!=='talk'||!T||T.view!=='thread'||!T.ready||T.busy) return Promise.resolve();
 T.busy=1; return rpc('chat_read',{p_thread:T.id,p_after:T.last}).then(function(d){ T.busy=0; if(S.tk!==T||S.tab!=='talk') return; var m=d.messages||[], ch=(d.oread!==T.oread); T.oread=d.oread; if(!m.length&&!ch) return;
   if(m.length){ T.msgs=T.msgs.concat(m); T.last=m[m.length-1].id } var e=$('#tkMsgs'); if(e){ var y=e.scrollTop; e.innerHTML=tkBubbles(T); if(m.length) e.scrollTop=e.scrollHeight; else e.scrollTop=y } }).catch(function(){ T.busy=0 }) }
/* ── 출석체크(2026-12-23): 강사는 자기 반, 원장·데스크·지점장은 전체 반과 출석 아이패드 연결 ── */
function ckS(){ return S.ck||(S.ck={day:null,cls:null,e:{}}) }
function ckErr(er){ return (er&&er.message||'').replace(/^.*?: /,'')||'저장하지 못했습니다. 다시 눌러 주세요' }
function ckKey(k){ return (k.day||kst().day)+'|'+k.cls }
function ckLoad(){ var k=ckS(), my=k.q=(k.q||0)+1, day=k.day||kst().day, done=function(){ if(S.ck===k&&k.q===my&&S.tab==='chk') render() };
 if(k.cls!=null) return rpc('att_roster',{p_class:k.cls,p_day:day}).then(function(d){ if(k.q===my){ k.r=d; k.err='' } }).catch(function(er){ if(k.q===my) k.err=ckErr(er) }).then(done);
 return Promise.all([rpc('att_board',{p_day:day}).then(function(d){ if(k.q!==my) return; d=d||{classes:[]};
   if(C.pv&&C.role==='teacher'){ var nm=String(C.pv.name||'').replace(/\s/g,''); d=Object.assign({},d,{staff:false,loose:0,classes:(d.classes||[]).filter(function(c){ return String(c.teacher||'').replace(/\s/g,'')===nm })}) }
   k.b=d; k.err='' }).catch(function(er){ if(k.q===my) k.err=ckErr(er) }),
  C.role==='parent'||C.pv?Promise.resolve():rpc('att_device_list').then(function(d){ k.dev=d||[] }).catch(function(){ k.dev=null })]).then(done) }
function ckOpen(id){ var k=ckS(); tkShut(); k.cls=id; k.r=null; k.msg=null; k.err=''; if(S.tab!=='chk') k.day=null; S.tab='chk'; S.ckFresh=1; history.pushState({jsTab:'chk',deep:1},'',''); render(); window.scrollTo(0,0); ckLoad() }
function ckDay(day,first,today){ return '<div class="ckd"><button type="button" data-ckq="prev" aria-label="전날"'+(day<=first?' disabled':'')+'>'+I.back+'</button><b>'+md(day)+' '+DAYS[wd(day)]+'요일'+(day===today?'<small>오늘</small>':'')+'</b><button type="button" class="nx" data-ckq="next" aria-label="다음 날"'+(day>=today?' disabled':'')+'>'+I.back+'</button></div>' }
function ckEff(k,x){ var e=(k.e[ckKey(k)]||{})[x.id]; return e===undefined?(x.st||''):e }
function vChk(){ return ckS().cls!=null?ckRoster():ckBoard() }
function ckBoard(){ var k=ckS(), b=k.b, td=kst().day, day=k.day||td, h='<h2>출석체크</h2>';
 if(!b||b.day!==day) return h+'<div class="card"><p class="sub">'+esc(k.err||'불러오는 중…')+'</p></div>';
 h+=ckDay(day,addDays(td,b.staff?-31:-14),td);
 var row=function(c){ var left=c.n-c.ok-c.late-c.abs, dirty=Object.keys(k.e[day+'|'+c.id]||{}).length, any=c.n>left;
  var st=dirty?'<span class="pst w">저장 전</span>':!any?'<span class="pst">'+c.n+'명</span>':left>0?'<span class="pst">'+(c.ok+c.late)+'명 출석 · '+left+'명 남음</span>':'<span class="pst o">'+(c.ok+c.late)+'명 출석'+(c.abs?' · 결석 '+c.abs:'')+'</span>';
  return '<button type="button" data-ckc="'+esc(c.id)+'"><time>'+(c.starts?hm12(c.starts):'매일반')+'</time><b>'+esc(cname(c.name))+(b.staff&&c.teacher?'<small>'+esc(c.teacher)+' 선생님</small>':'')+'</b>'+st+'</button>' };
 var on=(b.classes||[]).filter(function(c){return c.on_day}), rest=(b.classes||[]).filter(function(c){return !c.on_day});
 var loose=b.loose?'<button type="button" data-ckc=""><time>반 없음</time><b>이날 수업이 없는 학생<small>보강 등으로 온 학생입니다</small></b><span class="pst">'+b.loose+'명</span></button>':'';
 h+=on.length||loose?'<div class="pcls">'+on.map(row).join('')+loose+'</div>':'<div class="card"><p class="sub">이날 수업이 있는 반이 없습니다.</p></div>';
 if(rest.length) h+=k.all?'<div class="psec">다른 반</div><div class="pcls">'+rest.map(function(c){ return row(c).replace(/<time>.*?<\/time>/,'<time>'+(c.weekday==null?'요일 없음':DAYS[c.weekday]+'요일')+'</time>') }).join('')+'</div>':'<button type="button" class="ckmore" data-ckq="all">다른 반 '+rest.length+'개 보기 ›</button>';
 if(b.staff&&!C.pv&&k.dev!==null&&k.dev!==undefined){ h+='<div class="psec">출석 아이패드</div><div class="card">';
  if(k.dev.length) h+='<div class="list">'+k.dev.map(function(d){ return '<div><span>'+esc(d.name)+'<br><span class="sub">'+(d.last?'마지막 확인 '+ago(d.last):'')+'</span></span><button type="button" class="sm" data-ckoff="'+esc(d.id)+'">'+(k.offq===d.id?'정말 해제':'연결 해제')+'</button></div>' }).join('')+'</div>';
  if(k.code) h+='<p class="ckcode" aria-label="연결 번호">'+esc(k.code.slice(0,3))+' '+esc(k.code.slice(3))+'</p><p class="sub" style="text-align:center">아이패드에서 <b>juniorsolomon.com/checkin.html</b>을 열고 이 번호를 누르세요. 10분 동안 한 번만 쓸 수 있습니다.</p>';
  else h+='<button type="button" class="btn ghost" data-ckq="code"'+(k.dev.length?' style="margin-top:14px"':'')+'>연결 번호 받기</button>';
  h+='</div>' }
 return h }
function ckRoster(){ var k=ckS(), r=k.r, td=kst().day, day=k.day||td;
 if(!r||r.id!==k.cls||r.day!==day) return '<h2>출석체크</h2><div class="card"><p class="sub">'+esc(k.err||'불러오는 중…')+'</p></div>';
 var L=r.students||[], e=k.e[ckKey(k)]||{}, n=Object.keys(e).length, un=L.filter(function(x){return !ckEff(k,x)}).length;
 var h='<h2>'+esc(r.name?cname(r.name):'이날 수업이 없는 학생')+'</h2>'+ckDay(day,r.first,td);
 if(k.msg) h+='<div class="ckmsg'+(k.msg.warn?' w':'')+'" role="status">'+k.msg.t+'</div>';
 if(!L.length) return h+'<div class="card"><p class="sub">학생이 없습니다.</p></div>';
 if(un&&k.cls) h+='<button type="button" class="ckall" data-ckq="rest">남은 '+un+'명 모두 출석</button>';
 h+='<div class="ckl">'+L.map(function(x){ var v=ckEff(k,x), who=x.src==='makeedu'?'메이크에듀 등원':x.src==='kiosk'?'':x.by?esc(x.by)+' 체크':'';
  var sub=[x.grade?esc(x.grade):'',x['in']&&x.in_src==='kiosk'?hm12(x['in'])+' 아이패드 등원':who].filter(Boolean).join(' · ');
  return '<div class="ckr"><div><b>'+esc(x.name)+'</b><small>'+sub+(x.no?'<i>'+esc(x.no)+'</i>':'')+'</small></div><div class="ckb" role="group" aria-label="'+esc(x.name)+' 출석">'+['출석','지각','결석'].map(function(s){ return '<button type="button" class="'+stCls(s)+(v===s?' on':'')+'" aria-pressed="'+(v===s)+'" data-ckst="'+esc(x.id)+'|'+s+'">'+s+'</button>' }).join('')+'</div></div>' }).join('')+'</div>';
 h+='<p class="sub" style="margin:12px 2px 0">수업 시간에 출석이나 지각을 저장하면 학부모님께 등원 알림이 하루 한 번 갑니다. 결석은 알림이 가지 않습니다. 이름 아래 네 자리는 아이패드에 누르는 원생번호입니다.</p>';
 if(n) h+='<div class="cksave"><button type="button" class="btn" data-ckq="save"'+(k.busy?' disabled':'')+'>'+(k.busy?'저장하는 중…':n+'명 저장')+'</button></div>';
 return h }
function ckSet(id,s){ var k=ckS(), x=((k.r||{}).students||[]).filter(function(a){return a.id===id})[0]; if(!x||k.busy) return; var K=ckKey(k), e=k.e[K]||(k.e[K]={}), cur=ckEff(k,x), v=cur===s?'':s;
 if(v===''&&x.src==='makeedu'){ if(cur!==x.st) v=x.st; else { toast('메이크에듀 기록은 지울 수 없습니다. 결석으로 바꿔 주세요'); return } }
 if(v===(x.st||'')) delete e[id]; else e[id]=v; if(!Object.keys(e).length) delete k.e[K]; k.msg=null; ckDraw() }
function ckDraw(){ var y=window.scrollY; render(); window.scrollTo(0,y) }
function ckSave(){ var k=ckS(), K=ckKey(k), e=k.e[K]; if(!e||k.busy) return; if(C.pv){ toast('미리보기에서는 저장하지 않습니다'); return }
 k.busy=1; ckDraw(); var cls=k.cls;
 rpc('att_save',{p_class:cls,p_day:k.day||kst().day,p_rows:Object.keys(e).map(function(i){ return {id:i,st:e[i]} })}).then(function(d){ k.busy=0; delete k.e[K];
   if((d.warn||[]).length) k.msg={warn:1,t:'<b>'+d.warn.map(esc).join(', ')+'</b> 학생은 등원 알림이 이미 갔습니다. 학생이 학원에 있는지 확인하고 학부모님께 알려 주세요.'};
   else if(d.pushed||d.noapp) k.msg={t:'저장했습니다.'+(d.pushed?' 학부모 알림 '+d.pushed+'명.':'')+(d.noapp?' '+d.noapp+'명은 앱 알림이 꺼져 있어 가지 않았습니다.':'')};
   else k.msg={t:'저장했습니다.'};
   if(k.cls===cls){ k.r=d.roster; if(S.tab==='chk'){ render(); window.scrollTo(0,0) } } k.b=null }).catch(function(er){ k.busy=0; if(S.tab==='chk') ckDraw(); toast(ckErr(er)) }) }
function ckMove(n){ var k=ckS(); if(k.busy) return; k.day=addDays(k.day||kst().day,n); if(k.day>=kst().day) k.day=null; k.msg=null; k.err=''; render(); ckLoad() }
function ckClick(d){
 if(d.ckc!==undefined){ ckOpen(d.ckc); return }
 if(d.ckst){ var i=d.ckst.lastIndexOf('|'); ckSet(d.ckst.slice(0,i),d.ckst.slice(i+1)); return }
 var k=ckS(), q=d.ckq;
 if(d.ckoff){ if(k.offq!==d.ckoff){ k.offq=d.ckoff; ckDraw(); return } k.offq=null; rpc('att_device_off',{p_id:d.ckoff}).then(function(){ toast('연결을 해제했습니다'); ckLoad() }).catch(function(er){ toast(ckErr(er)) }); return }
 if(q==='prev') ckMove(-1); else if(q==='next') ckMove(1); else if(q==='all'){ k.all=1; ckDraw() } else if(q==='save') ckSave();
 else if(q==='rest'){ var K=ckKey(k), e=k.e[K]||(k.e[K]={}); (k.r.students||[]).forEach(function(x){ if(!ckEff(k,x)) e[x.id]='출석' }); k.msg=null; ckDraw() }
 else if(q==='code') rpc('att_device_new').then(function(x){ k.code=x.code; ckDraw(); setTimeout(function(){ if(k.code===x.code){ k.code=null; if(S.tab==='chk'&&k.cls==null) ckDraw() } },6e5); ckWatch(k,x.code) }).catch(function(er){ toast(ckErr(er)) }) }
/* 번호를 띄워 둔 동안 아이패드가 연결되면 목록이 바로 바뀐다 */
function ckWatch(k,code){ var n=(k.dev||[]).length, t=setInterval(function(){ if(k.code!==code||S.ck!==k||S.tab!=='chk'){ clearInterval(t); return } rpc('att_device_list').then(function(d){ if((d||[]).length>n&&k.code===code){ clearInterval(t); k.dev=d; k.code=null; if(k.cls==null) ckDraw(); toast('아이패드가 연결되었습니다') } }).catch(function(){}) },4000) }
var VIEWS={chk:vChk,csheet:function(){return '<h2>상담 시간표</h2><div class="card"><p class="sub" style="margin-bottom:12px">학생 이름과 학년을 넣으면 학부모님께 드릴 시간표 PDF가 만들어집니다. 방학특강은 별도 한 장으로 함께 나갑니다.</p><a class="btn" href="/tools/consult-sheet.html">상담 시간표 열기</a></div>'+tip('학생 정보는 캡처하거나 학원 밖으로 옮기지 않습니다.')},note:vNote,talk:vTalk,special:vSpecial,today:vToday,notice:vNotice,time:vTime,req:vReq,att:vAtt,mine:vMine,sreq:vSreq,over:vOver,set:vSet,mk:vMk,wait:vWait,stat:vStat,ops:vOps,stu:vStu,asg:vAsg,fb:vFb,fbw:vFbw,feed:vFeed,
 tboard:function(){return '<h2>내 반 출결</h2><div class="legacy"><div id="tboard"></div></div>'+tip('학생 정보는 캡처하거나 학원 밖으로 옮기지 않습니다.')},
 approve:function(){return '<h2>가입 승인</h2><div id="bulkSlot"></div><div class="legacy"><div id="admin"></div></div>'},
 board:function(){return '<h2>반별 정원</h2><div class="legacy"><div id="board"></div></div>'},
 me:function(){return '<h2>반별·출석부</h2>'+stuSearch()+'<div class="legacy"><div id="me"></div></div>'}};

function render(){
 try{ if(window.__updRole&&C&&C.real) window.__updRole(C.real) }catch(e){}
 var v=$('#aView'), back=$('#aBack');
 if(C.role==='parent'&&S.tab&&S.tab!=='special'&&tilesFor0('parent').map(function(t){return t[0]}).indexOf(S.tab)<0) S.tab=null;
 $('#aRole').textContent=S.tab?TITLE[S.tab]:LABEL[C.role]; $('#aRole').className=S.tab?'ko':'';
 back.hidden=!S.tab;
 v.innerHTML=pvBanner()+(S.tab?(VIEWS[S.tab]||home)():home());
 var pt=(C.role==='parent'&&pAccess()==='open')||C.role!=='parent'; document.body.classList.toggle('ptab-on',pt); document.body.classList.toggle('aes',['admin','desk','manager'].indexOf(C.role)>=0&&!S.tab); document.body.classList.toggle('sub',!!S.tab); if(pt) v.insertAdjacentHTML('beforeend',parentTabs());
 after();
}
function after(){
 var t=S.tab, L=C.L;
 if(!t){ if(C.role!=='parent') L.bindInstall(); bindLogout();
   if(C.role==='teacher'&&!C.pv){ teacherGate(); return }
   pushState().then(function(st){ var sl=$('#pushSlot'); if(!sl) return; sl.innerHTML=pushCard(st); var b=$('#pushOn'); if(b) b.onclick=function(){ if(C.pv){ toast('미리보기입니다. 실제 알림은 학부모님 휴대폰에서 켭니다'); return } pushOn(b) }; var i=$('#pushIos'); if(i) i.onclick=function(){ window.JSInstall&&JSInstall.open('ios') } });
   return }
 if(t==='notice'){ evMarkSeen(); var un=(S.notices||[]).filter(function(n){return !n.read}).map(function(n){return n.id}); if(un.length) rpc('mark_notices_read',{p_ids:un}).then(function(){ (S.notices||[]).forEach(function(n){n.read=true}) }).catch(function(){});
  if(C.role==='admin'||C.role==='manager'||C.role==='desk'){ if(S.ackSkip) S.ackSkip=false; else rpc('notice_ack_status').then(function(d){ S.acks=d||[]; if(S.tab==='notice'){ S.ackSkip=true; render() } }).catch(function(){ S.acks=[] }) } }
 if(t==='chk'&&!S.ckFresh){ S.ckFresh=1; ckLoad() }
 if(t==='sreq'&&C.role!=='teacher') L.consults();
 if(t==='tboard') L.teacherBoard(C.pv&&C.pv.kind==='teacher'?C.pv.name:undefined);
 if(t==='approve'){ L.admin(C.role==='admin'); bulkLoad() }
 if(t==='board') L.classBoard();
 if(t==='me') L.meBoard();
 if(t==='fb'&&C.role==='parent') fbSeen();
 if(t==='fb'&&C.role!=='parent'&&fbMonthly()&&!S.fbFresh){ S.fbFresh=1; S.fbmPost=null; S.fbmLoading=''; loadFbm().then(function(){ if(S.tab==='fb') render() }) }
 if(t==='fb'&&C.role!=='parent'&&!fbMonthly()&&!S.fbFresh){ S.fbFresh=1; Promise.all([loadFbw(0),rpc('feedback_log',{p_days:35}).then(function(d){S.fblog=d||[]}).catch(function(){S.fblog=S.fblog||[]})]).then(function(){ if(S.tab==='fb') render() }) }
 if(t==='fbw'&&!S.fbwFresh){ S.fbwFresh=1; (fbMonthly()?loadFbm():loadFbw(S.fbwk||0)).then(function(){ if(S.tab==='fbw') render() }) }
 if(t==='fb'&&C.role!=='parent'){ var sel=$('#fbClass'); if(sel) sel.onchange=function(){ var o=sel.options[sel.selectedIndex]; if(o&&o.dataset.day) $('#fbDay').value=o.dataset.day } }
 if(t==='mk'&&!S.mbFresh){ S.mbFresh=1; loadMb().then(function(){ if(S.tab==='mk') render() }) }
 if(t==='asg'){ var ac2=$('#asgCls'); if(ac2) ac2.onchange=function(){ var c=(S.asgCls||[]).filter(function(x){return x.class_id===ac2.value})[0]; $('#asgStu').innerHTML=asgStu(c||{}) } }
 if(t==='ops'&&!S.opsFresh){ S.opsFresh=1; rpc('waitlist_board').then(function(x){ S.wl=x; if(S.tab==='ops') render() }).catch(function(){}); rpc('admin_enroll_breakdown').then(function(x){ S.eb=x; if(S.tab==='ops') render() }).catch(function(){}); rpc('teacher_month_trend').then(function(x){ S.tmt=x; if(S.tab==='ops') render() }).catch(function(){}); rpc('admin_ops_stats').then(function(d){ S.ops=d; if(S.tab==='ops') render() }).catch(function(){ toast('숫자를 불러오지 못했습니다') }) }
 if(t==='stat'&&!S.stFresh){ S.stFresh=1; rpc('admin_daily_stats',{p_days:14}).then(function(d){ S.st=d; if(S.tab==='stat') render() }).catch(function(){ toast('숫자를 불러오지 못했습니다') }) }
 if(t==='stu'&&S.stuId&&(!S.stuC||S.stuC.id!==S.stuId)&&S.stuLoad!==S.stuId){ S.stuLoad=S.stuId; rpc('student_card',{p_id:S.stuId}).then(function(x){ S.stuC=x; S.stuLoad=null; if(S.tab==='stu') render() }).catch(function(er){ S.stuLoad=null; S.stuC={id:S.stuId,err:(er&&er.message||'').replace(/^.*?: /,'')||'불러오지 못했습니다'}; if(S.tab==='stu') render() }) }
 if(t==='stu'&&S.stuId&&C.role!=='parent'&&S.stuMonthlyId!==S.stuId){ S.stuMonthlyId=S.stuId; S.stuMonthly=null; rpc('admin_student_monthly_report',{p_student_id:S.stuId}).then(function(x){ S.stuMonthly=x; if(S.tab==='stu') render() }).catch(function(er){ S.stuMonthly={err:(er&&er.message||'').replace(/^.*?: /,'')||'불러오지 못했습니다'}; if(S.tab==='stu') render() }) }
 if(t==='wait'&&!S.wlFresh){ S.wlFresh=1; rpc('waitlist_board').then(function(d){ S.wl=d; if(S.tab==='wait') render() }).catch(function(){ toast('대기 명단을 불러오지 못했습니다') }) }
 if(t==='talk'&&!C.pv){ tkScroll(); if(!S.tkFresh){ S.tkFresh=1; tkLoad() } if(!window.__tkPoll) window.__tkPoll=setInterval(tkPoll,10000) }
 else if(window.__tkPoll){ clearInterval(window.__tkPoll); window.__tkPoll=null }
 if(t==='feed'&&!S.feedFresh){ S.feedFresh=1; rpc('recent_activity').then(function(d){ S.feed=d||[]; S.feedCut=fdSeen(); S.feedAll=0; if(S.tab==='feed') render() }).catch(function(){ S.feed=[]; if(S.tab==='feed') render() }) }
 if(t==='set'){ L.inviteBtn('tinv','tinvm','new_teacher_invite','t','강사'); L.inviteBtn('dinv','dinvm','new_desk_invite','d','관리자'); L.inviteBtn('minv','minvm','new_manager_invite','m','지점장'); L.kakaoSetup(); L.betaList(); L.usage();
   $('#pv').onclick=function(){ L.openForm(null,true) } }
 if(t==='mine'){ L.bindInstall(); bindLogout();
   if($('#nsSlot')) nsLoad();
   C.sb.from('children').select('*').eq('parent_id',C.p.id).order('created_at').then(function(r){ var kids=r.data||[], KST={pending:'승인 대기',approved:'승인',rejected:'확인 필요'};
     var el=$('#kidsList'); if(el) el.innerHTML=kids.map(function(k){return '<div><span>'+esc(k.name)+'<br><span class="sub">'+esc(k.grade||'')+' · '+esc(k.school||'')+'</span></span><span class="tag '+(k.status==='approved'?'ok':'y')+'">'+KST[k.status]+'</span></div>'}).join('')||'<div><span class="sub">등록된 자녀가 없습니다.</span></div>';
     $('#editKids').onclick=function(){ L.openForm(kids) } }) }
}
function bindLogout(){ C.L.bindLogout() }
function loadMb(){ if(C.pv) { S.mb={staff:C.role!=='teacher',slots:[],tickets:[],students:[],classes:[]}; return Promise.resolve() } return rpc('makeup_board').then(function(d){ S.mb=d }).catch(function(){ S.mb=S.mb||null }).then(function(){ return rpc('makeup_fb_log',{p_days:35}).then(function(L){ S.mbfb=L||[] }).catch(function(){ S.mbfb=S.mbfb||[] }) }) }
function go(t){ if(t==='home') t=null; if(S.tab==='feed'&&t!=='feed') fdMark(); if(t==='chk'){ S.ckFresh=0; S.ck=Object.assign(ckS(),{cls:null,day:null,b:null,r:null,msg:null,err:'',code:null,offq:null}) } if(t!=='fb') S.fbPick=null; S.tkFresh=0; if(t==='talk') tkHome(); tkShut(); S.asgOpen=null; S.asgNew=0; S.mbFresh=0; S.wlFresh=0; S.stFresh=0; S.fbFresh=0; S.fbwFresh=0; S.feedFresh=0; S.tab=t;
 if(C.role==='teacher'&&!C.pv){ if(t==='tboard') ckMark('classes'); if(t==='mk') ckMark('makeup') }
 history.pushState({jsTab:t},'',''); render(); window.scrollTo(0,0) }

function load(){
 if(C.pv&&C.pv.sample) return Promise.resolve(sampleLoad(C.role));
 var r=C.role, pv=C.pv, jobs=[rpc('my_notices').then(function(d){ d=d||[];
   if(pv&&r==='parent') d=d.filter(function(n){return n.audience!=='staff'}); if(pv&&r==='teacher') d=d.filter(function(n){return n.audience!=='parents'});
   S.notices=d }).catch(function(){S.notices=[]})];
 if(r==='parent'){ jobs.push(rpc(pv?'admin_preview_children':'my_children',pv?{p_parent:pv.id}:{}).then(function(d){S.kids=d||[]}).catch(function(){S.kids=[]}));
                   jobs.push(rpc(pv?'admin_preview_requests':'my_requests',pv?{p_parent:pv.id}:{}).then(function(d){S.myreq=d||[]}).catch(function(){S.myreq=[]}));
                   if(pv) S.mk=[]; else jobs.push(rpc('my_makeup').then(function(d){S.mk=d||[]}).catch(function(){S.mk=[]})) }
 else { jobs.push(rpc('staff_notes_list').then(function(d){S.notes=d||[]}).catch(function(){S.notes=[]})); jobs.push(rpc('staff_requests').then(function(d){ d=d||[];
   if(pv&&r==='teacher') d=d.filter(function(x){return x.to==='담임'&&String(x.teacher||'').replace(/\s/g,'')===pv.name}).map(function(x){ return Object.assign({},x,{parent:null,phone:null}) });
   S.sreq=d }).catch(function(){S.sreq=[]})) }
 if(r==='parent'&&!pv) jobs.push(rpc('my_feedback',{p_limit:40}).then(function(d){S.myfb=d||[]}).catch(function(){S.myfb=[]}));
 if(r==='parent'&&pv){ S.myfb=[]; S.myfbm=[] }
 if(r==='parent'&&!pv) jobs.push(rpc('feedback_month_mine',{p_limit:6}).then(function(d){S.myfbm=d||[]}).catch(function(){S.myfbm=[]}));
 if((r==='teacher'||r==='admin')&&!pv){ jobs.push(loadFbw(0)); if(fbMonthly()) jobs.push(loadFbm()) }
 if((r==='parent'||r==='teacher'||r==='admin'||r==='desk'||r==='manager')&&!pv) jobs.push(Promise.all([rpc('chat_unread').catch(function(){return 0}),rpc('staff_unread').catch(function(){return 0})]).then(function(a){S.tkUnread=(a[0]||0)+(a[1]||0)}));
 if((r==='parent'||r==='teacher'||r==='admin')&&!pv) jobs.push(loadAsg()); else S.asg=S.asg||[];
 if(r!=='parent') jobs.push(loadMb());
 if((r==='admin'||r==='manager')&&!pv) jobs.push(rpc('admin_enroll_breakdown').then(function(x){S.eb=x}).catch(function(){}));
 if(r==='desk'||r==='admin'||r==='manager') jobs.push(rpc('desk_today').then(function(x){S.dt=x||{}}).catch(function(){S.dt={err:1}}));
 if(r==='admin'||r==='manager'||r==='desk') jobs.push(rpc('branch_overview').then(function(d){S.over=d||[]}).catch(function(){S.over=[]}));
 return Promise.all(jobs);
}

function onClick(e){
 ac();
 var el=e.target.closest('[data-feedall],[data-ckc],[data-ckst],[data-ckq],[data-ckoff],[data-ack],[data-fbpv],[data-fbmpv],[data-fbmgo],[data-fbmmo],[data-tkopen],[data-tkthread],[data-tksend],[data-alt],[data-nk],[data-nsend],[data-nread],[data-go],[data-eball],[data-hk],[data-ev],[data-nimg],[data-kid],[data-br],[data-mon],[data-rk],[data-rf],[data-rs],[data-delnotice],[data-snd],[data-snd-on],[data-pv],[data-smp],[data-pvlive],[data-fbedit],[data-pvexit],[data-mkb],[data-mkc],[data-mkm],[data-mkfb],[data-mks],[data-mkt],[data-mki],[data-wls],[data-fbwk],[data-fbgo],[data-fbskip],[data-asgo],[data-asgr],[data-asgnew],[data-cunb],[data-seatsort],[data-stu],[data-wq],[data-wlmv],[data-abso],[data-pausedo],[data-grp],[data-egrp],[data-snote],#aBack,#aRefresh'); if(!el) return;
 if(el.id==='aBack'){ history.back(); return }
 if(el.id==='aRefresh'){ el.classList.add('spin'); try{ sessionStorage.setItem('js_tab',S.tab||'') }catch(x){}
   var go2=function(){ if(go2.done) return; go2.done=true; location.replace('/member.html?r='+Date.now()) };
   if(C.role==='admin'){ // 메이크에듀 재동기화는 원장만(지점장·데스크는 추후 요청 시 열기)
     C.sb.functions.invoke('makeedu-sync').catch(function(){}).then(go2);
     setTimeout(go2,8000); // 메이크에듀 응답이 늦어도 8초 안에는 넘어감
   } else { setTimeout(go2,350) }
   return }
 var d=el.dataset;
 if(d.ckc!==undefined||d.ckst||d.ckq||d.ckoff){ ckClick(d); return }
 if(d.alt){ C.alt=(d.alt==='parent'); C.pv=null; C.role=C.alt?'parent':C.real; S.tab=null; S.kid=0; S.kids=[]; S.myreq=[]; S.sreq=[]; S.jr=undefined; load().then(function(){ S.sig=sigOf(); render(); window.scrollTo(0,0) }); return }
 if(d.tkthread){ tkEnter(+d.tkthread); return }
 if(d.tkopen){ el.disabled=true; rpc('chat_open',{p_other:d.tkopen==='admin'?null:d.tkopen==='deskpd'?'00000000-0000-0000-0000-000000000000':d.tkopen}).then(function(id){ tkShut(); tkEnter(id) }).catch(function(er){ el.disabled=false; toast(tkErr(er)) }); return }
 if(d.tksend){ var T1=S.tk, tb=$('#tkBody'), body=tb?tb.value.trim():''; if(!T1||!body) return; el.disabled=true; el.dataset.busy='1';
   rpc('chat_send',{p_thread:T1.id,p_body:body,p_as:((C.role==='admin'||C.role==='manager')?tkAs():null)}).then(function(){ T1.draft=''; if(tb) tb.value=''; delete el.dataset.busy; tkGrow(); T1.busy=0; return tkPoll() }).then(tkLists).catch(function(er){ delete el.dataset.busy; el.disabled=false; toast(tkErr(er)) }); return }
 if(d.nk){ var nb=document.getElementById('noteBody'); if(nb) S.nbody=nb.value; S.nk=d.nk; render(); return }
 if(d.nsend){ if(C.pv){ toast('미리보기에서는 보내지 않습니다'); return } var nb2=document.getElementById('noteBody'), nv=nb2?nb2.value.trim():''; if(!nv){ toast('내용을 적어 주세요'); if(nb2) nb2.focus(); return } el.disabled=true;
   rpc('send_staff_note',{p_kind:S.nk||'수업 이야기',p_body:nv}).then(function(){ S.nbody=''; return rpc('staff_notes_list') }).then(function(x){ S.notes=x||[]; render(); toast('원장님께 보냈습니다') }).catch(function(){ el.disabled=false; toast('보내지 못했습니다. 다시 눌러 주세요.') }); return }
 if(d.nread){ el.disabled=true; rpc('staff_note_read',{p_id:+d.nread}).then(function(){ return rpc('staff_notes_list') }).then(function(x){ S.notes=x||[]; render() }).catch(function(){ el.disabled=false; toast('처리하지 못했습니다') }); return }
 if(d.go){ go(d.go); return }
 if(d.nimg){ openNImg(d.nimg); return }
 if(d.ev){ openEvent(d.ev); return }
 if(d.asgo){ var q=d.asgo.split('|'); history.pushState({jsTab:'asg',asg:1},'',''); asgOpen({mode:'do',id:+q[0],student:q[1]}); return }
 if(d.asgr){ var q2=d.asgr.split('|'); history.pushState({jsTab:'asg',asg:1},'',''); asgOpen({mode:'review',id:+q2[0],sub:+q2[1]}); return }
 if(d.asgnew){ S.asgNew=!S.asgNew; render(); return }
 if(d.seatsort){ S.seatSort=d.seatsort; render(); return }
 if(d.wq){ S.wq=S.wq===d.wq?null:d.wq; render(); return }
 if(d.wlmv){ S.wlMove=S.wlMove===d.wlmv?null:d.wlmv; render(); return }
 if(d.abso){ var aid=d.abso; if(S.absOpen===aid){ S.absOpen=null; render(); return } S.absOpen=aid; render();
   if(!S.absData) S.absData={}; if(!S.absData[aid]){ rpc('branch_week_absences',{p_branch:aid}).then(function(x){ S.absData[aid]=x||[]; render() }).catch(function(){ toast('불러오지 못했습니다'); S.absOpen=null; render() }) }
   return }
 if(d.pausedo){ var pid=d.pausedo; if(S.pausedOpen===pid){ S.pausedOpen=null; render(); return } S.pausedOpen=pid; render();
   if(!S.pausedData) S.pausedData={}; if(!S.pausedData[pid]){ rpc('branch_paused_students',{p_branch:pid}).then(function(x){ S.pausedData[pid]=x||[]; render() }).catch(function(){ toast('불러오지 못했습니다'); S.pausedOpen=null; render() }) }
   return }
 if(d.eball){ S.ebAll=!S.ebAll; render(); return }
 if(d.hk){ S.hk=S.hk===d.hk?null:d.hk; render(); return }
  if(d.egrp){ S.egOpen=S.egOpen===d.egrp?null:d.egrp; render(); return }
 if(d.grp){ var gk=d.grp; if(S.grpOpen===gk){ S.grpOpen=null; render(); return } S.grpOpen=gk; render();
   if(!S.grpData) S.grpData={}; if(!S.grpData[gk]){ rpc('admin_ops_group',{p_kind:gk}).then(function(x){ S.grpData[gk]=x||[]; render() }).catch(function(){ toast('불러오지 못했습니다'); S.grpOpen=null; render() }) }
   return }
 if(el.hasAttribute('data-stu')){ if(!d.stu){ toast('메이크에듀에서 이 학생을 찾지 못했습니다'); return } S.stuId=d.stu; S.stuQ=null; go('stu'); return }
 if(d.snote){ if(C.pv){ toast('미리보기에서는 저장하지 않습니다'); return } var mi=document.getElementById('stuMemo'), mv=mi?mi.value.trim():''; if(d.snote==='메모'&&!mv){ toast('메모를 적어 주세요'); if(mi) mi.focus(); return } el.disabled=true;
  rpc('student_note_add',{p_id:S.stuId,p_kind:d.snote,p_memo:mv}).then(function(){ S.stuC=null; S.opsFresh=0; toast(d.snote==='메모'?'메모를 남겼습니다':'「'+d.snote+'」 기록했습니다'); render() }).catch(function(er){ el.disabled=false; toast(er&&er.message?er.message.replace(/^.*?: /,''):'저장하지 못했습니다') }); return }
 if(d.cunb){ if(C.pv){ toast('미리보기에서는 바꾸지 않습니다'); return } el.disabled=true; rpc('capture_unblock',{p_user:d.cunb}).then(function(){ toast('잠금을 풀었습니다'); S.opsFresh=0; render() }).catch(function(x){ el.disabled=false; toast(x.message||'풀지 못했습니다') }); return }
 if(d.fbpv){ fbPvOpen(d.fbpv); return }
 if(d.fbmpv){ fbmPvOpen(d.fbmpv); return }
 if(d.fbmgo){ S.fbmCls=d.fbmgo; S.fbmPost=null; S.fbmLoading=''; go('fb'); return }
 if(d.fbmmo){ S.fbmMo=d.fbmmo; S.fbm=null; loadFbm().then(render); render(); return }
 if(d.fbgo){ var gp=d.fbgo.split('|'), gW=S.fbw2||S.fbw||{rows:[]}; var gr=(gW.rows||[]).filter(function(x){return x.class_id===gp[0]&&x.day===gp[1]})[0]; if(gr){ S.fbPick=gr; go('fb') } return }
 if(d.fbwk!=null){ S.fbwk=(+d.fbwk===0)?0:(S.fbwk||0)+(+d.fbwk); S.fbw2=null; loadFbw(S.fbwk).then(render); return }
 if(d.fbskip){ var ff=$('#fFb'); if(!ff) return; if(C.pv&&!C.pv.live){ toast('미리보기에서는 저장하지 않습니다'); return } if(!confirmSoft(el)) return; rpc('feedback_post',{p_class:ff.cls.value,p_day:ff.day.value,p_body:'',p_kind:'휴강'}).then(function(){ toast('휴강으로 표시했습니다'); S.fbFresh=0; render() }).catch(function(x){ toast(x.message||'저장하지 못했습니다') }); return }
 if(d.smp){ startSample(d.smp); return }
 if(d.pv){ pvPick(d.pv); return }
 if(d.pvexit){ endPv(); return }
 if(d.fbedit){ fbEditOpen(d.fbedit); return }
 if(d.pvlive){ startPv({kind:'teacher',name:d.pvlive,label:d.pvlive+' 선생님 화면',live:true}); return }
 if(d.snd){ var p=sndPref(); p.s=d.snd; p.on=true; p.v2=1; sndSave(p); playSnd(p.s); render(); return }
 if(d.sndOn){ var q=sndPref(); q.on=!q.on; sndSave(q); if(q.on) playSnd(q.s); render(); toast(q.on?'알림음을 켰습니다':'알림음을 껐습니다'); return }
 if(d.kid!=null){ S.kid=+d.kid; S.mon=null; render(); return }
 if(d.br){ S.branch=d.br; render(); return }
 if(d.mon){ S.mon=d.mon; render(); return }
 if(d.rk){ S.rkind=d.rk; render(); return }
 if(d.rf){ S.rf=d.rf; render(); return }
 if(d.rs){ var a=d.rs.split('|'); el.disabled=true;
   rpc('set_request_status',{p_id:+a[0],p_status:a[1]}).then(function(){ return rpc('staff_requests') }).then(function(x){ S.sreq=x||[]; render(); toast(a[1]==='완료'?'처리 완료로 표시했습니다':'확인으로 표시했습니다') })
   .catch(function(){ el.disabled=false; toast('처리하지 못했습니다. 다시 눌러 주세요.') }); return }
 if(d.feedall){ e.preventDefault(); S.feedAll=1; render(); return }
 if(d.mkfb){ var q=d.mkfb.split('|'); mkFbOpen(q[0],q[1],q[2],q[3]); return }
 if(d.mkb||d.mkc||d.mkm||d.mks||d.mkt||d.mki||d.wls){ if(C.pv){ toast('미리보기에서는 바꾸지 않습니다'); return } act(el,d); return }
 if(d.ack){ if(el.disabled) return; el.disabled=true; el.textContent='기록하는 중…';
   rpc('ack_notice',{p_id:+d.ack}).then(function(){ return rpc('my_notices') }).then(function(x){ S.notices=x||[]; render(); toast('확인했습니다. 시각이 기록되었습니다') })
   .catch(function(){ el.disabled=false; el.textContent='읽고 확인했습니다'; toast('기록하지 못했습니다. 다시 눌러 주세요.') }); return }
 if(d.delnotice){ if(!confirm('이 공지를 지울까요?')) return; el.disabled=true;
   rpc('delete_notice',{p_id:+d.delnotice}).then(function(){ return rpc('my_notices') }).then(function(x){ S.notices=x||[]; render(); toast('지웠습니다') })
   .catch(function(){ el.disabled=false; toast('지우지 못했습니다.') }); return }
}
function act(el,d){
 var job, ok, after1;
 if(d.mkb){ var a=d.mkb.split('|'); if(!confirm('이 시간으로 보강을 신청할까요?')) return; job=rpc('makeup_book',{p_ticket:+a[0],p_slot:+a[1]}); ok='보강을 신청했습니다. 담임 선생님과 원장님께 전달됩니다.' }
 if(d.mkc){ if(!confirm('보강 신청을 취소할까요? 보강권은 다시 쓸 수 있습니다.')) return; job=rpc('makeup_cancel',{p_booking:+d.mkc}); ok='취소했습니다' }
 if(d.mkm){ var m=d.mkm.split('|'); job=rpc('makeup_mark',{p_booking:+m[0],p_status:m[1]}); ok=m[1]+'으로 체크했습니다' }
 if(d.mks){ var q=d.mks.split('|'); if(q[1]==='닫힘'&&!confirm('이 보강 시간을 닫을까요? 신청한 학생의 보강권은 다시 쓸 수 있게 됩니다.')) return; job=rpc('makeup_slot_set',{p_slot:+q[0],p_status:q[1]}); ok=q[1]==='열림'?'열었습니다. 학부모 화면에 보입니다.':'닫았습니다' }
 if(d.mkt){ if(!confirm('이 보강권을 취소할까요?')) return; job=rpc('makeup_ticket_cancel',{p_ticket:+d.mkt}); ok='보강권을 취소했습니다' }
 if(d.mki){ job=rpc('makeup_issue_from_request',{p_request:+d.mki}); ok='보강권을 발급했습니다. 학부모 화면에서 날짜를 고를 수 있습니다.'; after1=function(){ return rpc('staff_requests').then(function(x){S.sreq=x||[]}) } }
 if(d.wls){ var w=d.wls.split('|'); if(w[1]!=='연락함'&&!confirm(w[1]==='등록'?'등록으로 옮길까요? 대기에서 빠집니다.':'대기 명단에서 뺄까요?')) return; job=rpc('waitlist_set',{p_id:+w[0],p_status:w[1]}); ok=w[1]==='등록'?'등록으로 옮겼습니다':w[1]==='취소'?'대기에서 뺐습니다':'연락함으로 표시했습니다' }
 el.disabled=true;
 job.then(function(){ return Promise.all([after1?after1():null, C.role==='parent'?rpc('my_makeup').then(function(x){S.mk=x||[]}):(d.wls?rpc('waitlist_board').then(function(x){S.wl=x}):loadMb())]) })
  .then(function(){ render(); toast(ok) })
  .catch(function(er){ el.disabled=false; toast(er&&er.message?er.message.replace(/^.*?: /,''):'처리하지 못했습니다. 다시 눌러 주세요.') });
}
function onSubmit(e){
 var f=e.target;
 if(f.id==='fSlot'||f.id==='fTicket'||f.id==='fClassOff'||f.id==='fWait'){ e.preventDefault(); if(C.pv){ toast('미리보기에서는 저장하지 않습니다'); return } return sub2(f) }
 if(f.id==='fWlMove'){ e.preventDefault(); if(C.pv){ toast('미리보기에서는 바꾸지 않습니다'); return } if(!f.cls.value){ toast('옮길 반을 골라 주세요.'); return }
   var mb=f.querySelector('button.sm'); mb.disabled=true;
   rpc('waitlist_set',{p_id:+f.dataset.wlid,p_status:f.dataset.wlst,p_class:f.cls.value}).then(function(){ S.wlMove=null; return rpc('waitlist_board') }).then(function(x){ S.wl=x; render(); toast('반을 옮겼습니다') })
    .catch(function(er){ mb.disabled=false; toast(er&&er.message?er.message.replace(/^.*?: /,''):'옮기지 못했습니다. 다시 눌러 주세요.') });
   return }
  if(f.id==='fAsg'){ e.preventDefault(); if(C.pv){ toast('미리보기에서는 보내지 않습니다'); return } asgSend(f); return }
 if(f.id==='fFbm'){ e.preventDefault(); fbmSubmit(f); return }
 if(f.id==='fFb'){ e.preventDefault(); if(C.pv&&!C.pv.live){ toast('미리보기에서는 보내지 않습니다'); return }
   if(!(f.ttl.value||'').trim()){ toast('「책 제목」을 적어 주세요.'); f.ttl.focus(); return }
   var mid=(f.mid.value||'').trim(); if(mid.length<40){ toast('「수업 진행 · 토론」을 40자 이상 적어 주세요.'); f.mid.focus(); return }
   var body=fbParts(f);
   if(body.length<150){ toast('전체가 150자 이상이 되도록 조금 더 써 주세요.'); return }
   if(body.length>5000){ toast('전체 5,000자까지입니다. 조금 줄여 주세요.'); return }
   fbModal({p_class:f.cls.value,p_day:f.day.value,p_body:body}); return }
 if(f.id!=='fReq'&&f.id!=='fNotice') return; e.preventDefault();
 var b=f.querySelector('button.btn');
 if(f.id==='fReq'&&C.pv){ toast('미리보기에서는 보내지 않습니다'); return }
 if(f.id==='fReq'){
  var k=S.rkind||'결석 알림', day=f.day.value||null, memo=f.memo.value.trim();
  if(k==='결석 알림'){ if(!day) return toast('결석하는 날을 골라 주세요.'); memo='[사유: '+f.why.value+'] '+memo }
  else if(!memo) return toast('내용을 적어 주세요.');
  b.disabled=true;
  rpc('parent_request',{p_child:f.child.value,p_kind:k,p_to:f.to.value,p_method:f.method?f.method.value:null,p_day:day,p_memo:memo.trim()})
   .then(function(){ return rpc('my_requests') }).then(function(x){ S.myreq=x||[]; render(); toast('보냈습니다. 원장님께도 함께 전달됩니다.') })
   .catch(function(er){ b.disabled=false; toast((er&&er.message&&/오늘|자녀|승인/.test(er.message))?er.message:'보내지 못했습니다. 다시 눌러 주세요.') });
 } else {
  var t=f.t.value.trim(); if(!t) return toast('제목을 적어 주세요.'); if(f.ack&&f.ack.checked&&f.aud.value!=='staff') return toast('「확인 필요」는 받는 대상이 강사·직원일 때만 쓸 수 있습니다.');
  b.disabled=true;
  var up=Promise.resolve(null);
  if(f.img&&f.img.files.length){ up=fileToBlobs([f.img.files[0]],function(){}).then(function(bl){ var path='n/'+Date.now()+'.jpg'; return C.sb.storage.from('notice-img').upload(path,bl[0],{contentType:'image/jpeg',upsert:true}).then(function(r){ if(r.error) throw r.error; return path }) }) }
  up.then(function(path){ return rpc('post_notice',{p_title:t,p_body:f.b.value,p_audience:f.aud.value,p_branch:f.br&&f.br.value?f.br.value:null,p_pinned:f.pin.checked,p_image:path,p_ack:!!(f.ack&&f.ack.checked)}) })
   .then(function(){ return rpc('my_notices') }).then(function(x){ S.notices=x||[]; render(); toast('공지를 올렸습니다') })
   .catch(function(){ b.disabled=false; toast('올리지 못했습니다. 다시 눌러 주세요.') });
 }
}

/* 업데이트 메모의 「둘러보기」: 바뀐 화면으로 바로 이동 (pv:parent = 학부모 화면 미리보기 고르기) */
window.__updGo=function(g){ try{ if(!g||!C) return false; if(g==='pv:parent'){ pvPick('parent'); return true }
 var b=document.createElement('button'); b.setAttribute('data-go',g); b.hidden=true; document.getElementById('app').appendChild(b); b.click(); b.remove(); return true }catch(e){ return false } };
window.JSApp={mount:function(ctx){
 C=ctx; C.real=ctx.role; C.pv=null; S={tab:null,kid:0,branch:'all',rf:'open'};
 var old=document.getElementById('app'); if(old) old.remove(); var rf=document.getElementById('jsRf'); if(rf) rf.remove();
 var root=document.createElement('div'); root.id='app';
 root.innerHTML='<div class="app"><header class="top"><button class="back" id="aBack" hidden>'+I.back+'<span>뒤로</span></button>'+
  '<button class="refresh" id="aRefresh" type="button" aria-label="새로고침" title="새로고침">'+I.refresh+'</button>'+'<a class="homebtn hb-top" href="/?app=1&stay=1" aria-label="홈페이지">'+I.home2+'<span>홈페이지</span></a>'+
  '<div class="brand">주니어솔로몬<small id="aRole"></small></div></header><main class="v" id="aView"><p class="sub" style="padding:40px 0;text-align:center">불러오는 중…</p></main><div class="toast" id="aToast"></div></div>';
 document.body.appendChild(root); document.body.classList.add('app-on');
 root.addEventListener('click',onClick); root.addEventListener('submit',onSubmit);
 root.addEventListener('change',function(e){ if(e.target.id==='nhF'||e.target.id==='nhT'){ nHrsSave(e.target.id); return } if(e.target.id!=='stuSl') return; if(C.pv){ toast('미리보기에서는 저장하지 않습니다'); return } var v=e.target.value; rpc('student_level_set',{p_id:S.stuId,p_sl:v?+v:null}).then(function(){ if(S.stuC) S.stuC.sl=v?+v:null; toast(v?'SL'+v+'로 저장했습니다':'SL을 비웠습니다') }).catch(function(er){ toast(er&&er.message?er.message.replace(/^.*?: /,''):'저장하지 못했습니다') }) });
 root.addEventListener('input',function(e){ if(e.target.classList&&e.target.classList.contains('ssq')) ssRun(e.target) });
 root.addEventListener('input',function(e){ if(e.target.id==='tkBody'&&S.tk) S.tk.draft=e.target.value });
 root.addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('ssq')){ e.preventDefault(); var f=e.target.closest('.ss').nextElementSibling.querySelector('[data-stu],[data-go]'); if(f) f.click() } });
 history.replaceState({jsRoot:1,jsTab:null},'',''); history.pushState({jsTab:null},'','');
 window.onpopstate=function(e){ if(!document.getElementById('app')) return; if(e.state&&e.state.jsRoot){ tkShut(); history.pushState({jsTab:null},'',''); S.asgOpen=null; S.tab=null; render(); window.scrollTo(0,0); return } S.asgOpen=null; tkShut(); S.tab=(e.state&&e.state.jsTab)||null; if(S.tab==='talk'&&!(e.state&&e.state.deep)){ tkHome(); S.tkFresh=0 } if(S.tab==='chk'&&S.ck){ S.ck.cls=null; S.ck.msg=null; S.ck.b=null; S.ckFresh=0 } render() };
 clearInterval(window.__jsPoll); window.__jsPoll=setInterval(poll,120000);
 if(!window.__jsVis){ window.__jsVis=1; document.addEventListener('visibilitychange',function(){ if(!document.hidden){ poll(); showTap() } }) }
 var keep=''; try{ keep=sessionStorage.getItem('js_tab')||''; sessionStorage.removeItem('js_tab') }catch(x){}
 if(!keep&&location.hash) keep=location.hash.slice(1).replace(/[^a-z]/g,'');
 return load().then(function(){ S.sig=sigOf(); if(keep&&VIEWS[keep]){ S.tab=keep; history.pushState({jsTab:keep},'','') } render(); try{ var tk0=parseInt(new URLSearchParams(location.search).get('tk'),10); if(keep==='talk'&&tk0>0&&!C.pv) tkEnter(tk0); var sr0=parseInt(new URLSearchParams(location.search).get('sr'),10); if(keep==='talk'&&sr0>0&&!C.pv) srEnter(sr0) }catch(x){} setTimeout(welcome,400); sndSync(); setTimeout(showTap,700); try{ if(new URLSearchParams(location.search).get('view')==='teacher'&&C.real==='admin'&&!C.pv){ var tn0=(C.p&&C.p.teacher_name)||'장화연'; startPv({kind:'teacher',name:tn0,label:tn0+' 선생님 화면',live:true}) } }catch(x){} });
},
 unmount:function(){ clearInterval(window.__jsPoll); var a=document.getElementById('app'); if(a) a.remove(); document.body.classList.remove('app-on') }
};
window.fbCheck=fbCheck; window.fbFix=fbFix; window.fbCountUpd=fbCountUpd; window.fbReIntro=fbReIntro; window.fbmPick=fbmPick; window.fbmBook=fbmBook; window.fbmComment=fbmComment; window.fbmCheck=fbmCheck; window.fbmFix=fbmFix; window.fbmAddStu=fbmAddStu; window.fbmDel=fbmDel; window.fbmParentHtml=fbmParentHtml; window.gradeRank=gradeRank; window.classRank=classRank; window.classCmp=classCmp;
})();

document.addEventListener('visibilitychange',function(){ if(document.hidden&&S&&S.tab==='feed') fdMark() });
