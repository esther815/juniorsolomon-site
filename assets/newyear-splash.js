/* 새해 시작 화면 — 앱으로 열 때 2.5초. 한국 시각 2027-02-01 00:00(UTC 01-31 15:00)에 저절로 끝남. */
(function(){
  try{
    if (Date.now() >= Date.UTC(2027,0,31,15,0,0)) return;
    var app = /[?&]app=1/.test(location.search) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!app) return;
    try { if (sessionStorage.getItem('ny_splash')) return; sessionStorage.setItem('ny_splash','1'); } catch(e){}
    var d = document.createElement('div');
    d.id = 'ny-splash'; d.setAttribute('role','presentation');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#2b2358;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:opacity .6s;cursor:pointer;font-family:"Noto Serif KR",serif;text-align:center';
    d.innerHTML =
      '<svg viewBox="0 0 24 24" width="54" height="54" fill="#F2D58A" aria-hidden="true"><path d="M12 1 14 10 23 12 14 14 12 23 10 14 1 12 10 10Z"/></svg>'
      + '<div style="margin-top:18px;color:#F2D58A;font-weight:700;font-size:15px;letter-spacing:.32em">HAPPY NEW YEAR</div>'
      + '<div style="margin-top:8px;color:#fff;font-weight:700;font-size:46px;letter-spacing:.08em">2027</div>'
      + '<div style="margin-top:14px;color:#E6D9F0;font-size:15px;font-weight:700">질문이 자라 지혜가 되는 한 해</div>'
      + '<img src="assets/icon-512.png" alt="" style="margin-top:28px;width:48px;height:48px;border-radius:11px">';
    var end = function(){ if(!d.parentNode) return; d.style.opacity='0'; setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); },650); };
    d.addEventListener('click', end);
    (document.body || document.documentElement).appendChild(d);
    setTimeout(end, 2500);
  }catch(e){}
})();
