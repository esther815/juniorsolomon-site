/* 앱 시작 화면 「내가 만난 소우주를 보여주는 일」 — 앱으로 열 때(/?app=1 또는 홈 화면 앱) 세션당 한 번.
   1) 보라색 카드(별 + JUNIOR SOLOMON) 2) 별·궤도·책 그림과 문구. 화면을 누르면 바로 넘어갑니다. */
(function(){
  try{
    var app = /[?&]app=1/.test(location.search) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (!app) return;
    try { if (sessionStorage.getItem('js_opening')) return; sessionStorage.setItem('js_opening','1'); sessionStorage.setItem('xm_splash','1'); } catch(e){}
    var st = document.createElement('style');
    st.textContent = '@keyframes opIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes opCard{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}@keyframes opOrbit{to{transform:rotate(360deg)}}@keyframes opTw{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}'
      + '#js-open{position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column;overflow:hidden;cursor:pointer;transition:opacity .7s;font-family:"Noto Serif KR",serif}'
      + '#js-open .s1{position:absolute;inset:0;background:#472E4C;display:flex;align-items:center;justify-content:center;transition:opacity .9s .9s;perspective:1100px}#js-open .bk{position:relative;width:min(52vw,210px);aspect-ratio:3/4}#js-open .pg{position:absolute;inset:0;border-radius:2px 6px 6px 2px;background:linear-gradient(90deg,#E7D9B8,#FBF4E2 14%,#FFFDF6);box-shadow:0 18px 40px rgba(0,0,0,.4)}'
      + '#js-open .card{position:absolute;inset:0;z-index:2;transform-origin:left center;transition:transform 1.6s cubic-bezier(.6,.05,.25,1),box-shadow 1.6s;backface-visibility:hidden;border-radius:2px 6px 6px 2px;background:linear-gradient(160deg,#6A3F70,#3F2745);box-shadow:0 18px 40px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center}#js-open .bk{animation:opCard .9s ease-out both}'
      + '#js-open .card:before{content:"";position:absolute;inset:7%;border:1px solid #C9A24C;border-radius:2px}'
      + '#js-open .card svg{width:34%;animation:opTw 2.2s ease-in-out infinite;margin-top:-10%}'
      + '#js-open .card span{position:absolute;bottom:20%;left:0;right:0;text-align:center;color:#D9BE7C;font-size:clamp(8px,2.3vw,10px);letter-spacing:.32em}'
      + '#js-open .s2{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .9s}'
      + '#js-open.two .s1{opacity:0}#js-open.two .card{transform:rotateY(-172deg)}#js-open.two .s2{opacity:1;transition:opacity .9s .8s}'
      + '#js-open .art{width:min(78vw,330px);height:auto}#js-open .orb{transform-origin:100px 60px;animation:opOrbit 40s linear infinite}'
      + '#js-open h1{margin:22px 24px 0;text-align:center;font-weight:600;font-size:clamp(20px,6.2vw,27px);line-height:1.55;color:#3E2843;letter-spacing:-.4px;opacity:0}'
      + '#js-open.two h1{animation:opIn .9s .3s ease-out forwards}'
      + '#js-open .rule{width:56px;height:1px;background:#C9A24C;margin:22px 0 18px;opacity:0}#js-open.two .rule{animation:opIn .8s .8s ease-out forwards}'
      + '#js-open .nm{color:#5F3D66;font-weight:600;font-size:17px;letter-spacing:.28em;opacity:0}#js-open.two .nm{animation:opIn .8s 1s ease-out forwards}'
      + '#js-open .sn{margin-top:8px;color:#B8975A;font-size:11px;letter-spacing:.34em;opacity:0}#js-open.two .sn{animation:opIn .8s 1.2s ease-out forwards}';
    document.head.appendChild(st);
    var star = '<svg viewBox="-50 -50 100 100"><path d="M0,-46 C4,-10 10,-4 46,0 C10,4 4,10 0,46 C-4,10 -10,4 -46,0 C-10,-4 -4,-10 0,-46 Z" fill="#E3C474"/></svg>';
    var art = '<svg class="art" viewBox="0 0 200 150" aria-hidden="true"><defs>'
      + '<radialGradient id="opg"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="opb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF1D6"/><stop offset="1" stop-color="#E7CF98"/></linearGradient>'
      + '<radialGradient id="o1" cx="35%" cy="30%"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#E3C45C"/></radialGradient>'
      + '<radialGradient id="o2" cx="35%" cy="30%"><stop offset="0" stop-color="#E6D5F0"/><stop offset="1" stop-color="#A98BC4"/></radialGradient>'
      + '<radialGradient id="o3" cx="35%" cy="30%"><stop offset="0" stop-color="#D7F0E3"/><stop offset="1" stop-color="#8FCDB0"/></radialGradient>'
      + '<radialGradient id="o4" cx="35%" cy="30%"><stop offset="0" stop-color="#DCE6FA"/><stop offset="1" stop-color="#98AEE0"/></radialGradient>'
      + '<radialGradient id="o5" cx="35%" cy="30%"><stop offset="0" stop-color="#FBD9CF"/><stop offset="1" stop-color="#E7A592"/></radialGradient></defs>'
      + '<circle cx="100" cy="60" r="34" fill="url(#opg)"/>'
      + '<g class="orb"><ellipse cx="100" cy="60" rx="66" ry="26" transform="rotate(-12 100 60)" fill="none" stroke="#7E5C86" stroke-width="2.2"/><ellipse cx="100" cy="60" rx="46" ry="18" transform="rotate(24 100 60)" fill="none" stroke="#7E5C86" stroke-width="2"/>'
      + '<circle cx="35" cy="75" r="7" fill="url(#o1)"/><circle cx="62" cy="40" r="5" fill="url(#o2)"/><circle cx="150" cy="30" r="6" fill="url(#o3)"/><circle cx="116" cy="22" r="4" fill="url(#o4)"/><circle cx="136" cy="80" r="3.6" fill="url(#o5)"/></g>'
      + '<path d="M100 40 C103 56 108 58 124 60 C108 62 103 64 100 80 C97 64 92 62 76 60 C92 58 97 56 100 40 Z" fill="#E3C474"/>'
      + '<path d="M100 104 C84 96 56 97 40 101 L40 128 C56 124 84 124 100 132 Z" fill="url(#opb)" stroke="#C9A24C" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="M100 104 C116 96 144 97 160 101 L160 128 C144 124 116 124 100 132 Z" fill="url(#opb)" stroke="#C9A24C" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="M100 104 L100 136" stroke="#B8975A" stroke-width="1.6"/></svg>';
    var d = document.createElement('div');
    d.id = 'js-open'; d.setAttribute('role','presentation');
    d.innerHTML = '<div class="s1"><div class="bk"><div class="pg"></div><div class="card">' + star + '<span>JUNIOR SOLOMON</span></div></div></div>'
      + '<div class="s2">' + art + '<h1>내가 만난 소우주를<br>보여주는 일</h1><div class="rule"></div><div class="nm">주니어솔로몬</div><div class="sn">SINCE 2017 · ICHON</div></div>';
    var gone = false, end = function(){ if(gone) return; gone = true; d.style.opacity = '0'; setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 750); };
    var next = function(){ if(d.className.indexOf('two') < 0){ d.className = 'two'; clearTimeout(t1); t2 = setTimeout(end, 5200); } else end(); };
    var t1, t2;
    d.addEventListener('click', next);
    (document.body || document.documentElement).appendChild(d);
    t1 = setTimeout(next, 1600);
  }catch(e){}
})();
