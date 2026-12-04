/* 새 소식(업데이트) 알림: 보라 하트가 뜨고, 누르면 폭죽이 터진 뒤 새로 고침됩니다.
   원장님이 앱을 고칠 때마다 /version.json 의 v 값이 바뀌고, 그러면 모두의 앱에 하트가 뜹니다. */
(function(){
 var KEY='js_ver_seen', cur=null, busy=false;
 function get(){ try{return localStorage.getItem(KEY)}catch(e){return null} }
 function set(v){ try{localStorage.setItem(KEY,v)}catch(e){} }
 function css(){ if(document.getElementById('updCss')) return; var s=document.createElement('style'); s.id='updCss';
  s.textContent='@keyframes updBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.12)}30%{transform:scale(1)}45%{transform:scale(1.09)}}'+
  '#updHeart{position:fixed;z-index:9998;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:10px 16px 10px 12px;border:0;border-radius:999px;background:#5F3D66;color:#fff;font:700 14px/1.2 system-ui,"Noto Sans KR",sans-serif;box-shadow:0 6px 20px rgba(95,61,102,.45);cursor:pointer}'+
  '#updHeart .h{font-size:22px;animation:updBeat 1.4s infinite}#updHeart small{display:block;font-weight:400;font-size:12px;opacity:.85}'+
  '#updFx{position:fixed;inset:0;z-index:9999;background:rgba(40,22,48,.72);display:grid;place-items:center;text-align:center;color:#fff;font-family:system-ui,"Noto Sans KR",sans-serif}'+
  '#updFx canvas{position:absolute;inset:0;width:100%;height:100%}#updFx .t{position:relative;padding:0 28px}#updFx b{display:block;font-size:30px;margin:6px 0 8px}#updFx span{font-size:15px;opacity:.9}';
  document.head.appendChild(s) }
 function show(note){ if(document.getElementById('updHeart')) return; css(); var b=document.createElement('button'); b.id='updHeart'; b.type='button';
  b.innerHTML='<span class="h">💜</span><span>새 소식이 도착했어요<small>눌러서 새로 고침</small></span>'; b.onclick=boom; document.body.appendChild(b) }
 function boom(){ if(busy) return; busy=true; var h=document.getElementById('updHeart'); if(h) h.remove(); css();
  var o=document.createElement('div'); o.id='updFx'; o.innerHTML='<canvas></canvas><div class="t"><div style="font-size:64px">💜</div><b>업데이트 되었어요!</b><span>새 기능으로 바꾸는 중입니다</span></div>'; document.body.appendChild(o);
  var cv=o.querySelector('canvas'), W=cv.width=innerWidth*devicePixelRatio, H=cv.height=innerHeight*devicePixelRatio, x=cv.getContext('2d'), P=[], cols=['#D5C1DE','#B58BC4','#F6E765','#E8CF98','#fff','#8E5FA0'];
  function burst(cx,cy){ for(var i=0;i<90;i++){ var a=Math.random()*6.283, s=(4+Math.random()*9)*devicePixelRatio; P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3*devicePixelRatio,r:(3+Math.random()*5)*devicePixelRatio,c:cols[i%cols.length],l:1,rot:Math.random()*6,heart:Math.random()<.2}) } }
  var n=0, bt=setInterval(function(){ burst(W*(.2+Math.random()*.6),H*(.2+Math.random()*.35)); if(++n>=5) clearInterval(bt) },380); burst(W/2,H*.4);
  var t0=Date.now();
  (function f(){ x.clearRect(0,0,W,H); P.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.vy+=.18*devicePixelRatio; p.vx*=.992; p.l-=.008; p.rot+=.15; x.globalAlpha=Math.max(p.l,0); x.fillStyle=p.c;
    if(p.heart){ x.font=(p.r*4)+'px serif'; x.fillText('💜',p.x,p.y) } else { x.save(); x.translate(p.x,p.y); x.rotate(p.rot); x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6); x.restore() } });
   P=P.filter(function(p){return p.l>0}); if(Date.now()-t0<3300) requestAnimationFrame(f) })();
  if(cur) set(cur);
  setTimeout(function(){ location.replace(location.pathname+'?r='+Date.now()) },3400) }
 function check(){ fetch('/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){ if(!j||!j.v) return; cur=j.v; var s=get(); if(!s){ set(cur); return } if(s!==cur) show(j.note) }).catch(function(){}) }
 window.__updBoom=boom;
 check(); document.addEventListener('visibilitychange',function(){ if(!document.hidden) check() }); setInterval(check,300000);
})();
