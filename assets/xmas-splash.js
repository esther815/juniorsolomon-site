/* 크리스마스 시작 화면 — 앱으로 열 때(/?app=1 또는 홈 화면 앱) 2.5초. 한국 시각 2026-12-26 00:00(UTC 12-25 15:00)에 저절로 끝남. */
(function(){
  try{
    if (Date.now() >= Date.UTC(2026,11,25,15,0,0)) return;
    var app = /[?&]app=1/.test(location.search) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!app) return;
    try { if (sessionStorage.getItem('xm_splash')) return; sessionStorage.setItem('xm_splash','1'); } catch(e){}
    var d = document.createElement('div');
    d.id = 'xm-splash'; d.setAttribute('role','presentation');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:linear-gradient(180deg,#141a3a 0%,#2b2358 45%,#5F3D66 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:opacity .6s;cursor:pointer;font-family:"Noto Serif KR",serif';
    d.innerHTML =
      '<svg viewBox="0 0 390 560" preserveAspectRatio="xMidYMid meet" style="width:min(100vw,62vh);height:auto;max-height:68vh" aria-hidden="true"><defs>'
      + '<radialGradient id="xg"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="xb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".55"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></linearGradient>'
      + '<linearGradient id="xp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC"/><stop offset="1" stop-color="#E9D6A6"/></linearGradient></defs>'
      + '<g fill="#FFE7A3"><circle cx="50" cy="60" r="1.6" opacity=".8"/><circle cx="335" cy="40" r="1.3" opacity=".7"/><circle cx="90" cy="170" r="1.1" opacity=".6"/><circle cx="315" cy="190" r="1.8" opacity=".8"/><circle cx="40" cy="270" r="1.2" opacity=".5"/><circle cx="355" cy="300" r="1.2" opacity=".6"/><circle cx="140" cy="20" r="1.2" opacity=".6"/><circle cx="250" cy="100" r="1.1" opacity=".6"/></g>'
      + '<polygon points="195,100 280,430 110,430" fill="url(#xb)" opacity=".55"/><circle cx="195" cy="100" r="70" fill="url(#xg)"/>'
      + '<path d="M195 46 L202 93 L249 100 L202 107 L195 154 L188 107 L141 100 L188 93 Z" fill="#FFF3C4"/><path d="M195 72 L198 97 L223 100 L198 103 L195 128 L192 103 L167 100 L192 97 Z" fill="#fff"/>'
      + '<ellipse cx="195" cy="478" rx="120" ry="12" fill="#000" opacity=".25"/>'
      + '<path d="M195 390 C160 375 105 375 70 386 L70 466 C105 455 160 455 195 470 Z" fill="url(#xp)"/><path d="M195 390 C230 375 285 375 320 386 L320 466 C285 455 230 455 195 470 Z" fill="url(#xp)"/><path d="M195 390 L195 470" stroke="#C9B27A" stroke-width="1.5"/>'
      + '<g fill="none" stroke="#C9B27A" stroke-width="1.2" opacity=".8"><path d="M90 405 C120 400 160 402 182 410"/><path d="M90 420 C120 415 160 417 182 425"/><path d="M90 435 C120 430 160 432 182 440"/><path d="M208 410 C230 402 270 400 300 405"/><path d="M208 425 C230 417 270 415 300 420"/><path d="M208 440 C230 432 270 430 300 435"/></g>'
      + '<ellipse cx="195" cy="386" rx="90" ry="22" fill="url(#xg)" opacity=".7"/></svg>'
      + '<div style="margin-top:6px;color:#FFF3C4;font-weight:700;font-size:30px;letter-spacing:1.5px;text-align:center">Merry Christmas</div>'
      + '<div style="margin-top:8px;color:#E6D9F0;font-size:14px;letter-spacing:1px;font-weight:700;text-align:center">묻는 힘이 생각을 짓는다</div>'
      + '<img src="assets/icon-512.png" alt="" style="margin-top:22px;width:48px;height:48px;border-radius:11px">';
    var end = function(){ if(!d.parentNode) return; d.style.opacity='0'; setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); },650); };
    d.addEventListener('click', end);
    (document.body || document.documentElement).appendChild(d);
    setTimeout(end, 2500);
  }catch(e){}
})();
