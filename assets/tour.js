/* 첫 실행 안내(학부모): 버튼을 하나씩 밝게 비추며 설명. 기기마다 한 번, 내 정보 → 「사용법 다시 보기」로 다시 열기 */
(function(){
 var KEY='js_tour_v1', ST=null;
 function done(){ try{return localStorage.getItem(KEY)==='1'}catch(e){return true} }
 function mark(){ try{localStorage.setItem(KEY,'1')}catch(e){} }
 function q(s){ return document.querySelector(s) }
 var STEPS=[
  ['.bell.tel','① 학원으로 전화하기','이 버튼을 누르면 학원으로 바로 전화가 걸립니다.'],
  ['.ptab [data-go="fb"]','② 피드백 보기','여기에서 선생님이 보낸 수업 피드백을 봅니다.'],
  ['.pq [data-go="talk"]','③ 메시지 보내기','여기에서 선생님께 메시지를 보냅니다.'],
  ['.pq [data-go="req"]','④ 보강·상담','결석 연락과 상담 신청은 여기에서 합니다.'],
  ['.pq [data-go="att"]','⑤ 출결 기록','등원·하원 기록을 달력으로 확인합니다.'],
  ['.ptab [data-go="notice"]','⑥ 공지','학원의 새 소식과 일정을 확인합니다.'],
  ['.ptab [data-go="mine"]','⑦ 내 정보','자녀 정보와 로그아웃은 여기에 있습니다.'],
  ['#pushOn','⑧ 알림 허용','알림을 켜 두어야 등원·하원과 새 소식이 휴대폰으로 옵니다.']
 ];
 var ov=null, i=0, list=[];
 function css(){ if(q('#tourCss')) return; var s=document.createElement('style'); s.id='tourCss';
  s.textContent='#tourHole{position:fixed;z-index:9990;border-radius:16px;box-shadow:0 0 0 9999px rgba(30,15,40,.7),0 0 0 3px #d4af37;pointer-events:none;transition:all .25s}'+
  '#tourTip{position:fixed;z-index:9991;left:16px;right:16px;max-width:420px;margin:0 auto;background:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 12px 36px rgba(30,15,40,.35);font-family:"Noto Sans KR",system-ui,sans-serif;color:#3a2a40}'+
  '#tourTip b{display:block;font-size:17px;margin-bottom:6px}#tourTip p{margin:0;font-size:15px;line-height:1.6}'+
  '#tourTip .r{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:13px;color:#888}'+
  '#tourTip button{border:0;font:inherit;cursor:pointer}#tourTip .nx{background:#5F3D66;color:#fff;border-radius:999px;padding:10px 22px;font-size:14px;font-weight:700}#tourTip .sk{background:none;color:#888;text-decoration:underline;font-size:13px}';
  document.head.appendChild(s) }
 function end(){ mark(); ['#tourHole','#tourTip'].forEach(function(s){ var e=q(s); if(e) e.remove() }); ov=null }
 function step(){
  if(i>=list.length) return end();
  var d=list[i], el=q(d[0]); if(!el){ i++; return step() }
  try{ el.scrollIntoView({block:'center'}) }catch(e){}
  setTimeout(function(){
   var r=el.getBoundingClientRect(), pad=6, h=q('#tourHole'), t=q('#tourTip');
   if(!h){ h=document.createElement('div'); h.id='tourHole'; document.body.appendChild(h); t=document.createElement('div'); t.id='tourTip'; document.body.appendChild(t) }
   h.style.left=(r.left-pad)+'px'; h.style.top=(r.top-pad)+'px'; h.style.width=(r.width+pad*2)+'px'; h.style.height=(r.height+pad*2)+'px';
   var last=i===list.length-1, isPush=d[0]==='#pushOn';
   t.innerHTML='<b>'+d[1]+'</b><p>'+d[2]+'</p><div class="r"><span>'+(i+1)+' / '+list.length+'</span><span><button type="button" class="sk">건너뛰기</button> <button type="button" class="nx">'+(isPush?'알림 켜기':last?'시작하기':'다음')+'</button></span></div>';
   var below=(r.bottom+pad+190)<innerHeight; t.style.top=below?(r.bottom+pad+14)+'px':'auto'; t.style.bottom=below?'auto':(innerHeight-r.top+pad+14)+'px';
   t.querySelector('.sk').onclick=end;
   t.querySelector('.nx').onclick=function(){ if(isPush){ end(); el.click(); return } i++; step() };
  },180) }
 function start(force){
  if(!force&&done()) return;
  if(q('#tourTip')) return;
  list=STEPS.filter(function(d){ return q(d[0]) }); if(list.length<3) return;
  css(); i=0; step() }
 window.__tour=function(){ try{ location.hash=''; }catch(e){} var h=q('.ptab [data-go="home"]'); if(h) h.click(); setTimeout(function(){ start(true) },400) };
 document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('#tourAgain'); if(b){ e.preventDefault(); window.__tour() } },true);
 var n=0, tm=setInterval(function(){ n++;
  if(n>40||done()){ clearInterval(tm); return }
  if(q('#updModal')||q('#xm-splash')||q('#updCrown')) return;
  if(q('.bell.tel')&&q('.pq')&&q('.ptab')){ clearInterval(tm); setTimeout(function(){ start(false) },900) } },500);
})();
