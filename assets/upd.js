/* 새 소식(업데이트) 알림: 금색 왕관이 반짝이며 떠 있고, 위 말풍선에 무엇이 바뀌었는지 설명이 나옵니다. 누르면 폭죽이 터진 뒤 새로 고침됩니다.
   원장님이 앱을 고칠 때마다 /version.json 의 v 값이 바뀌고, 그러면 모두의 앱에 하트가 뜹니다. */
(function(){
 var KEY='js_ver_seen', cur=null, busy=false, role=null, pend=null;
 function get(){ try{return localStorage.getItem(KEY)}catch(e){return null} }
 function set(v){ try{localStorage.setItem(KEY,v)}catch(e){} }
 function css(){ if(document.getElementById('updCss')) return; var s=document.createElement('style'); s.id='updCss';
  s.textContent='@keyframes updBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes updPop{0%{opacity:0;transform:translateY(-18px) scale(.6)}70%{transform:translateY(3px) scale(1.04)}100%{opacity:1;transform:none}}@keyframes updTw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}@keyframes updGlow{0%,100%{filter:drop-shadow(0 0 4px rgba(227,196,116,.7))}50%{filter:drop-shadow(0 0 14px rgba(255,226,140,1))}}'+
  '#updCrown{position:fixed;z-index:9998;top:max(10px,env(safe-area-inset-top));left:50%;margin-left:-60px;width:120px;display:flex;flex-direction:column;align-items:center;border:0;background:none;padding:0;cursor:pointer;animation:updPop .6s ease-out both;-webkit-tap-highlight-color:transparent}'+
  '#updCrown .bub{position:relative;width:max-content;max-width:min(300px,86vw);margin:0 0 12px;padding:11px 15px;border-radius:16px;background:#fffaf0;color:#3b2f12;border:1.5px solid #C9A24C;box-shadow:0 8px 22px rgba(120,90,20,.28);font:600 13.5px/1.5 system-ui,"Noto Sans KR",sans-serif;text-align:center;transition:opacity .5s,transform .5s}'+
  '#updCrown .bub:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-7px;width:12px;height:12px;background:#fffaf0;border-right:1.5px solid #C9A24C;border-bottom:1.5px solid #C9A24C;transform:rotate(45deg)}'+
  '#updCrown .bub b{display:block;font-size:15px;color:#8a6a1f;margin-bottom:3px}#updCrown .bub small{display:block;margin-top:5px;font-weight:400;font-size:11.5px;color:#8a7a52}'+
  '#updCrown.q .bub{opacity:0;transform:translateY(6px);pointer-events:none}'+
  '#updCrown .cw{position:relative;width:76px;animation:updBob 1.8s ease-in-out infinite}#updCrown .cw img{display:block;width:100%;animation:updGlow 1.6s ease-in-out infinite}'+
  '#updCrown .sp{position:absolute;color:#F6D774;font-size:16px;line-height:1;animation:updTw 1.5s ease-in-out infinite;text-shadow:0 0 6px #fff3b0}'+
  '#updFx{position:fixed;inset:0;z-index:9999;background:rgba(24,12,28,.84);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:grid;place-items:center;text-align:center;color:#fff;font-family:system-ui,"Noto Sans KR",sans-serif}#updFx .t{animation:updPop .5s ease-out both}'+
  '#updFx canvas{position:absolute;inset:0;width:100%;height:100%}#updFx .t{position:relative;padding:0 28px}#updFx b{display:block;font:600 22px/1.4 "Noto Serif KR",serif;letter-spacing:-.3px;margin:10px 0 6px;color:#F6E3A1}#updFx span{font-size:13px;opacity:.8}';
  document.head.appendChild(s) }
 function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}) }
 function show(note){ if(document.getElementById('updCrown')) return; css(); var b=document.createElement('button'); b.id='updCrown'; b.type='button'; b.setAttribute('aria-label','업데이트 되었어요. 눌러서 새로 고침');
  b.innerHTML='<div class="bub"><b>👑 업데이트 되었어요!</b>'+esc(note||'새 기능이 추가되었어요')+'<small>왕관을 누르면 새로 고침돼요</small></div>'+
   '<div class="cw"><img src="/assets/crown_gold.svg" alt="">'+
   '<span class="sp" style="left:-8px;top:2px">✦</span><span class="sp" style="right:-6px;top:-4px;animation-delay:.5s">✧</span><span class="sp" style="left:30px;top:-12px;animation-delay:1s">✦</span><span class="sp" style="right:8px;bottom:-4px;animation-delay:.25s">✧</span><span class="sp" style="left:6px;bottom:0;animation-delay:.8s">✦</span></div>';
  b.onclick=boom; document.body.appendChild(b);
  setTimeout(function(){ b.classList.add('q') },12000) }
 function boom(quiet){ if(busy) return; busy=true; if(quiet!==true) quiet=false; var h=document.getElementById('updCrown'); if(h) h.remove(); css();
  var o=document.createElement('div'); o.id='updFx'; o.innerHTML='<canvas></canvas><div class="t"><div style="width:46px;margin:0 auto;filter:drop-shadow(0 0 10px rgba(246,215,116,.7))"><img src="/assets/crown_gold.svg" alt="" style="width:100%;display:block"></div><b>'+(quiet?'업데이트 되었습니다':'업데이트 되었어요!')+'</b><span>'+(quiet?'화면을 새로 고치고 있습니다':'새 기능으로 바꾸는 중입니다')+'</span></div>'; document.body.appendChild(o);
  var cv=o.querySelector('canvas'), W=cv.width=innerWidth*devicePixelRatio, H=cv.height=innerHeight*devicePixelRatio, x=cv.getContext('2d'), P=[], cols=['#F6D774','#E3C474','#C9A24C','#FFF3B0','#fff','#A9802F'];
  function burst(cx,cy){ for(var i=0;i<90;i++){ var a=Math.random()*6.283, s=(4+Math.random()*9)*devicePixelRatio; P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3*devicePixelRatio,r:(3+Math.random()*5)*devicePixelRatio,c:cols[i%cols.length],l:1,rot:Math.random()*6,heart:Math.random()<.2}) } }
  var n=0, bt=setInterval(function(){ burst(W*(.2+Math.random()*.6),H*(.2+Math.random()*.35)); if(++n>=5) clearInterval(bt) },380); burst(W/2,H*.4);
  var t0=Date.now();
  (function f(){ x.clearRect(0,0,W,H); P.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.vy+=.18*devicePixelRatio; p.vx*=.992; p.l-=.008; p.rot+=.15; x.globalAlpha=Math.max(p.l,0); x.fillStyle=p.c;
    if(p.heart){ x.font=(p.r*4)+'px serif'; x.fillText('✦',p.x,p.y) } else { x.save(); x.translate(p.x,p.y); x.rotate(p.rot); x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6); x.restore() } });
   P=P.filter(function(p){return p.l>0}); if(Date.now()-t0<3300) requestAnimationFrame(f) })();
  if(cur) set(cur);
  setTimeout(function(){ location.replace(location.pathname+'?r='+Date.now()) },3400) }
 function check(){ fetch('/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){ if(!j||!j.v) return; cur=j.v; var s=get(); if(!s){ set(cur); return } if(s!==cur){ pend=j; tryShow() } }).catch(function(){}) }

 /* 업데이트 안내 창: 강사·지점장·원장에게만, 기기마다 하루(한국 날짜) 한 번만 띄운다. 학부모는 위에서 따로 처리한다(왕관·폭죽만, 소리 없음). */
 function tryShow(){ if(!pend||role===null) return; var j=pend;
  if(role==='parent'){ /* 학부모: 소리·푸시 없이, 화면을 열었을 때 왕관과 폭죽으로만 알린다(하루 한 번) */
   var pk=new Date(Date.now()+9*3600e3).toISOString().slice(0,10), PK='js_upd_day_p', pl=null; try{ pl=localStorage.getItem(PK) }catch(e){}
   pend=null; if(pl===pk||document.hidden){ if(cur&&pl===pk) set(cur); return }
   try{ localStorage.setItem(PK,pk) }catch(e){} boom(true); return }
  if(['teacher','desk','manager','admin'].indexOf(role)<0){ pend=null; if(cur) set(cur); return }
  /* 강사·데스크·지점장·원장: 본인 계정에 해당하는 기술적 변경만 짧게 알린다. 해당 항목이 없으면 조용히 넘어간다. */
  var mine=(j.roles&&j.roles[role])||[]; if(!mine.length){ pend=null; if(cur) set(cur); return }
  if(document.getElementById('updModal')) return;
  var kd=new Date(Date.now()+9*3600e3).toISOString().slice(0,10), DK='js_upd_day', last=null; try{ last=localStorage.getItem(DK) }catch(e){}
  if(last===kd){ pend=null; if(cur) set(cur); return }
  try{ localStorage.setItem(DK,kd) }catch(e){}
  if(cur) set(cur); /* 띄우는 순간 본 것으로 기록: 확인을 안 눌러도 같은 소식은 다시 뜨지 않는다 */
  pend=null;
  var d=new Date(Date.now()+9*3600e3), md=(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일';
  var memo=(role==='admin'), it=mine.map(function(x){ var t=(typeof x==='string')?x:x.t, g=(typeof x==='string')?'':(x.go||''); return '<li style="margin:0 0 10px">'+esc(t)+(memo&&g?' <button type="button" data-ugo="'+esc(g)+'" style="display:inline-block;width:auto;margin:6px 0 0;min-height:34px;padding:0 14px;border:1px solid #C9A24C;border-radius:999px;background:#fff;color:#5F3D66;font:700 13px inherit;cursor:pointer">둘러보기 ›</button>':'')+'</li>' }).join('');
  var o=document.createElement('div'); o.id='updModal'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true');
  o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(24,12,28,.55);display:grid;place-items:center;padding:24px';
  o.innerHTML='<div style="width:100%;max-width:380px;background:#FBF8F2;border:1px solid #E6D6B0;border-radius:14px;padding:24px 22px 20px;box-shadow:0 24px 60px rgba(40,20,48,.4);font-family:\'Noto Sans KR\',system-ui,sans-serif;color:#231A26">'+
   '<div style="font:600 21px/1.4 \'Noto Serif KR\',serif;letter-spacing:-.4px">'+(memo?'📝 업데이트 메모':'업데이트되었습니다')+'</div>'+
   '<div style="font-size:13px;color:#8A7F8E;margin-top:6px">'+md+' · '+esc(j.note||'앱이 새로워졌습니다')+'</div>'+
   (it?'<ul style="margin:16px 0 0;padding-left:18px;font-size:14.5px;line-height:1.75">'+it+'</ul>':'')+
   '<button type="button" id="updOk" style="margin-top:20px;min-height:44px;padding:0 28px;border:0;border-radius:999px;background:#3E2843;color:#fff;font:700 15px inherit">확인</button></div>';
  document.body.appendChild(o);
  o.addEventListener('click',function(e){ var g=e.target.closest&&e.target.closest('[data-ugo]'); if(!g) return; var to=g.getAttribute('data-ugo'); if(cur) set(cur); o.remove(); if(!(window.__updGo&&window.__updGo(to))) location.replace(location.pathname+'?r='+Date.now()) });
  o.querySelector('#updOk').onclick=function(){ if(cur) set(cur); o.remove(); location.replace(location.pathname+'?r='+Date.now()) } }
 window.__updRole=function(r){ role=r||null; tryShow() };
 window.__updBoom=boom;
 check(); document.addEventListener('visibilitychange',function(){ if(!document.hidden) check() }); setInterval(check,300000);
})();
