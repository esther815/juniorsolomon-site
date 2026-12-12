/* 홈페이지 전화 버튼: 오른쪽 아래에 떠 있고, 누르면 학원 대표번호로 바로 전화가 걸린다 */
(function(){
 if(document.getElementById('jsCall')) return;
 var s=document.createElement('style');
 s.textContent='#jsCall{position:fixed;right:14px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:8990;display:flex;align-items:center;gap:8px;height:52px;padding:0 20px 0 16px;border-radius:999px;background:linear-gradient(145deg,#7a5185,#4b2f55);border:2px solid #d9b95a;color:#fff;font:700 15px/1 "Noto Sans KR",system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 22px rgba(47,18,51,.38);-webkit-tap-highlight-color:transparent}#jsCall svg{width:22px;height:22px;fill:#fff;flex:none}#jsCall:active{transform:scale(.97)}';
 document.head.appendChild(s);
 var a=document.createElement('a'); a.id='jsCall'; a.href='tel:01032128123'; a.setAttribute('aria-label','학원 대표번호 010-3212-8123으로 전화하기');
 a.innerHTML='<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg><span>학원 전화</span>';
 document.body.appendChild(a);
})();
