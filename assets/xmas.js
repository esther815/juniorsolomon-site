/* 크리스마스 장식 — 홈페이지 첫 화면 보라 띠. 한국 시각 2026-12-26 00:00(= UTC 12-25 15:00)에 저절로 꺼짐.
   내년에 쓰려면 아래 날짜만 바꾸면 됨. */
(function(){
  if (Date.now() >= Date.UTC(2026,11,25,15,0,0)) return;
  var tries = 0;
  (function wait(){
    var j = document.querySelector('.js-join');
    if (!j) { if (++tries < 60) setTimeout(wait, 200); return; }
    if (j.getAttribute('data-xm')) return; j.setAttribute('data-xm','1');
    var s = document.createElement('style');
    s.textContent = '.js-join{position:relative;overflow:hidden;background:linear-gradient(180deg,#8E1B2C,#B02A3A)!important}'
      + '.js-join>*{position:relative;z-index:1}.js-join p,.js-join small{color:#FBE3E3!important}.js-join small a{color:#fff!important}'
      + '.xm-wish{display:block;margin:0 0 10px;font:700 15px/1 "Noto Serif KR",serif;letter-spacing:.28em;color:#F2D58A}'
      + '.xm-star{position:absolute!important;z-index:0!important;pointer-events:none}'
      + '.xm-f{position:absolute!important;top:0;border-radius:50%;background:#fff;pointer-events:none;z-index:0!important;animation:xmf linear infinite}'
      + '@keyframes xmf{0%{transform:translate(0,-8px);opacity:0}12%{opacity:.9}88%{opacity:.9}100%{transform:translate(14px,230px);opacity:0}}'
      + '@media (prefers-reduced-motion:reduce){.xm-f{animation:none;opacity:.5}}';
    document.head.appendChild(s);
    var st = '<svg viewBox="0 0 24 24" fill="#F2D58A" aria-hidden="true"><path d="M12 1 14 10 23 12 14 14 12 23 10 14 1 12 10 10Z"/></svg>';
    function star(l,t,w,o){ var d=document.createElement('span'); d.className='xm-star'; d.setAttribute('aria-hidden','true'); d.style.cssText='left:'+l+';top:'+t+';width:'+w+'px;opacity:'+o; d.innerHTML=st; j.appendChild(d); }
    star('7%','14%',16,.9); star('88%','10%',22,.95); star('14%','72%',11,.7); star('92%','66%',13,.75); star('50%','4%',9,.6);
    for (var i=0;i<26;i++){ var f=document.createElement('i'); f.className='xm-f'; f.setAttribute('aria-hidden','true'); var z=2+(i*7)%3;
      f.style.cssText='left:'+((i*37)%100)+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+(7+(i*5)%6)+'s;animation-delay:-'+((i*3.7)%13)+'s;opacity:.8'; j.appendChild(f); }
    var w=document.createElement('span'); w.className='xm-wish'; w.textContent='MERRY CHRISTMAS'; j.insertBefore(w,j.firstChild);
  })();
})();
