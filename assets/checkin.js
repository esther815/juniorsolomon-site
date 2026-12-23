/* 데스크 아이패드 출석 화면(/checkin.html). 이 화면은 번호를 보내고 이름(성 제외)·학년만 받는다. 명단과 전화번호는 오지 않는다. */
(function(){
'use strict';
var URL0='https://gyuuimwalbxsocnamtqk.supabase.co/rest/v1/rpc/', KEY='sb_publishable_Kj2bX4fe9CRSkhvGzBbaJw_y1ZqkjOz', TK='js_kiosk';
var m=document.getElementById('m'), S={v:'pad',no:'',msg:'',bad:0,who:null,id:null,busy:0}, tm=null, seq=0, AC=null, mem='';
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] }) }
function tok(){ try{ return localStorage.getItem(TK)||mem }catch(e){ return mem } }
function setTok(v){ mem=v||''; try{ if(v) localStorage.setItem(TK,v); else localStorage.removeItem(TK) }catch(e){} }
function rpc(n,a){ var c=window.AbortController?new AbortController():null, t=setTimeout(function(){ if(c) c.abort() },12000);
 return fetch(URL0+n,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(a),signal:c?c.signal:undefined,cache:'no-store'})
  .then(function(r){ if(!r.ok) throw new Error('http '+r.status); return r.json() }).then(function(d){ clearTimeout(t); return d },function(e){ clearTimeout(t); throw e }) }
function hm(t){ var h=+t.slice(0,2); return (h<12?'오전 ':'오후 ')+(h>12?h-12:h||12)+':'+t.slice(3,5) }
function ding(){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); [[784,0],[1046.5,.14]].forEach(function(x){ var o=AC.createOscillator(), g=AC.createGain(), t=AC.currentTime+x[1]; o.frequency.value=x[0]; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.2,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+.5); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+.55) }) }catch(e){} }
function later(f,ms){ clearTimeout(tm); tm=setTimeout(f,ms) }
function reset(msg,bad){ clearTimeout(tm); seq++; S={v:tok()?'pad':'pair',no:'',msg:msg||'',bad:bad?1:0,who:null,id:null,busy:0}; draw(); if(msg) later(function(){ S.msg=''; S.bad=0; draw() },6000) }
var NET='저장되지 않았습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.';
function pad(n,title,sub){ var d='',i; for(i=0;i<n;i++) d+='<i class="'+(i<S.no.length?'on':'')+'">'+(S.no[i]||'')+'</i>';
 return '<div class="pad"><div><h1>'+title+'</h1><p class="sub'+(S.bad?' bad':'')+'">'+esc(S.msg||sub)+'</p><div class="dots'+(n>4?' six':'')+'" aria-label="누른 숫자 '+S.no.length+'개">'+d+'</div></div>'+
  '<div class="keys'+(S.busy?' wait':'')+'">'+[1,2,3,4,5,6,7,8,9].map(function(x){ return '<button type="button" data-n="'+x+'">'+x+'</button>' }).join('')+
  '<button type="button" class="t" data-a="clr">모두 지우기</button><button type="button" data-n="0">0</button><button type="button" class="t" data-a="del">지우기</button></div></div>' }
function draw(){
 if(S.v==='pair') m.innerHTML=pad(6,'연결 번호를 눌러 주세요','앱의 「출석체크」 화면에서 「연결 번호 받기」를 누르면 나옵니다');
 else if(S.v==='pad') m.innerHTML=pad(4,'출석번호 4자리를 눌러 주세요','원생번호나 보호자 휴대폰 뒤 4자리');
 else if(S.v==='who'){ var w=S.who;
  m.innerHTML=w.length===1?'<div class="who"><p class="name">'+esc(w[0].n)+'</p><p class="big" style="margin:0 0 18px">'+esc(w[0].g)+'</p><button type="button" class="go" data-w="0">네, 저예요</button><button type="button" class="no" data-a="back">아니에요</button></div>'
   :'<div class="who"><h1>이름을 눌러 주세요</h1>'+w.map(function(x,i){ return '<button type="button" class="p" data-w="'+i+'">'+esc(x.n)+'<small>'+esc(x.g)+'</small></button>' }).join('')+'<button type="button" class="no" data-a="back">제 이름이 없어요</button></div>' }
 else if(S.v==='done') m.innerHTML='<div class="done'+(S.old?' old':'')+'"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" stroke="'+(S.old?'#B8975A':'#2F6B4A')+'" stroke-width="2.5"/><path d="M14 25l7 7 14-15" stroke="'+(S.old?'#B8975A':'#2F6B4A')+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><p class="name">'+esc(S.n)+'</p><h1>'+(S.old?'이미 출석했습니다':'출석했습니다')+'</h1><p class="big">'+hm(S.at)+'</p></div>' }
function off(){ setTok(''); reset('연결이 해제되었습니다. 새 연결 번호를 눌러 주세요.',1) }
function look(){ var my=++seq; S.busy=1; draw();
 rpc('kiosk_lookup',{p_token:tok(),p_no:S.no}).then(function(d){ if(my!==seq) return;
  if(d.err==='device') return off();
  if(d.err==='wait') return reset('잠시 쉬었다가 다시 눌러 주세요.',1);
  if(d.err) return reset('없는 번호입니다. 다시 누르거나 선생님께 말씀해 주세요.',1);
  S.busy=0; S.no=''; S.v='who'; S.id=d.id; S.who=d.who; draw(); later(function(){ reset() },15000)
 }).catch(function(){ if(my===seq) reset(NET,1) }) }
function check(i,again){ if(S.busy&&!again) return; var my=again||++seq, id=S.id; S.busy=1; clearTimeout(tm);
 rpc('kiosk_checkin',{p_token:tok(),p_try:id,p_i:i}).then(function(d){ if(my!==seq) return;
  if(d.err==='device') return off();
  if(!d.ok) return reset('시간이 지났습니다. 번호를 다시 눌러 주세요.',1);
  S={v:'done',no:'',n:d.n,at:d.already||d.at,old:!!d.already}; draw(); if(!d.already) ding(); later(function(){ reset() },3500)
 }).catch(function(){ if(my!==seq) return; if(!again) return setTimeout(function(){ if(my===seq) check(i,my) },800); reset(NET,1) }) }
function pair(){ var my=++seq; S.busy=1; draw();
 rpc('kiosk_pair',{p_code:S.no}).then(function(d){ if(my!==seq) return; if(d.token){ setTok(d.token); return reset('연결되었습니다') } reset(d.err==='wait'?'여러 번 틀렸습니다. 10분 뒤 다시 눌러 주세요.':'번호가 맞지 않거나 10분이 지났습니다.',1) }).catch(function(){ if(my===seq) reset(NET,1) }) }
function num(n){ if(S.busy||(S.v!=='pad'&&S.v!=='pair')) return; var L=S.v==='pad'?4:6; if(S.no.length>=L) return; clearTimeout(tm); S.no+=n; S.msg=''; S.bad=0; draw(); if(S.no.length===L){ if(L===4) look(); else pair() } else later(function(){ reset() },20000) }
m.addEventListener('click',function(e){ if(S.v==='done') return reset(); var b=e.target.closest('button'); if(!b) return; var d=b.dataset;
 if(d.n) return num(d.n); if(d.w) return check(+d.w); if(d.a==='back') return reset(); if(S.busy) return; S.no=d.a==='del'?S.no.slice(0,-1):''; draw() });
document.addEventListener('keydown',function(e){ if(e.repeat) return; if(/^\d$/.test(e.key)) num(e.key); else if(e.key==='Backspace'&&!S.busy&&S.no){ S.no=S.no.slice(0,-1); draw() } });
document.addEventListener('contextmenu',function(e){ e.preventDefault() });
function clock(){ var d=new Date(Date.now()+9*36e5), h=d.toISOString().slice(11,16); document.getElementById('clock').textContent=(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일 '+'일월화수목금토'[d.getUTCDay()]+'요일 '+hm(h);
 if(h==='04:00'&&!clock.r&&S.v==='pad'&&!S.no){ clock.r=1; location.reload() } }
function awake(){ try{ if(!document.hidden&&navigator.wakeLock) navigator.wakeLock.request('screen').catch(function(){}) }catch(e){} }
function ping(){ if(!tok()||document.hidden) return; rpc('kiosk_ping',{p_token:tok()}).then(function(d){ if(d.err==='device'&&!S.busy) off() }).catch(function(){}) }
document.addEventListener('visibilitychange',function(){ if(!document.hidden){ awake(); ping() } });
document.addEventListener('click',awake);
clock(); setInterval(clock,5000); setInterval(ping,6e5); awake(); reset(); ping();
})();
