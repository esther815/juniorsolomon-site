/* 새해 장식 — 홈페이지 첫 화면 보라 띠. 한국 시각 2027-02-01 00:00(= UTC 01-31 15:00)에 저절로 꺼짐. 내년에 쓰려면 날짜만 바꾸면 됨. */
(function(){
  if (Date.now() >= Date.UTC(2027,0,31,15,0,0)) return;
  var tries = 0;
  (function wait(){
    var j = document.querySelector('.js-join');
    if (!j) { if (++tries < 60) setTimeout(wait, 200); return; }
    if (j.getAttribute('data-ny')) return; j.setAttribute('data-ny','1');
    var s = document.createElement('style');
    s.textContent = '.js-join{position:relative;overflow:hidden}.js-join>*{position:relative;z-index:1}'
      + '.ny-wish{display:block;margin:0 0 10px;font:700 15px/1 "Noto Serif KR",serif;letter-spacing:.28em;color:#F2D58A}'
      + '.ny-star{position:absolute!important;z-index:0!important;pointer-events:none}'
      + '.ny-msg{display:block;margin:-2px 0 0;font:700 15px/1.5 "Noto Serif KR",serif;color:#F2D58A}';
    document.head.appendChild(s);
    var st = '<svg viewBox="0 0 24 24" fill="#F2D58A" aria-hidden="true"><path d="M12 1 14 10 23 12 14 14 12 23 10 14 1 12 10 10Z"/></svg>';
    function star(l,t,w,o){ var d=document.createElement('span'); d.className='ny-star'; d.setAttribute('aria-hidden','true'); d.style.cssText='left:'+l+';top:'+t+';width:'+w+'px;opacity:'+o; d.innerHTML=st; j.appendChild(d); }
    star('7%','14%',16,.9); star('88%','10%',22,.95); star('14%','72%',11,.7); star('92%','66%',13,.75); star('50%','4%',9,.6);
    var w=document.createElement('span'); w.className='ny-wish'; w.textContent='HAPPY NEW YEAR 2027'; j.insertBefore(w,j.firstChild);
    var b=j.querySelector('b'); if(b) b.textContent='새해에도 묻는 힘이 자랍니다';
  })();
})();
