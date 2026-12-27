/* 앱 시작 화면 「내가 만난 소우주를 보여주는 일」 — 앱으로 열 때(/?app=1 또는 홈 화면 앱) 세션당 한 번.
   닫힌 책(보라 표지·금박) → 표지가 열리며 펼침면 → 책 속에서 별과 궤도가 떠오름 → 문구. 화면을 누르면 바로 넘어갑니다. */
(function(){
  try{
    var NY = Date.now() < Date.UTC(2027,0,31,15,0,0); // 새해 문구: 한국 시각 2027-02-01 0시에 저절로 끝남
    var K = .7; // 재생 속도: 1이 원래 속도, 작을수록 빠름
    var app = /[?&]app=1/.test(location.search) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    // 하루(한국 시각)에 한 번만 자동으로 보여 줍니다. 다시 보려면 앱의 「오프닝 보기」 단추를 누릅니다.
    var day = new Date(Date.now() + 9*3600*1000).toISOString().slice(0,10), run = false;
    if (app) { try { if (localStorage.getItem('js_opening_off') !== '1' && localStorage.getItem('js_opening_day') !== day) { localStorage.setItem('js_opening_day', day); run = true; } sessionStorage.setItem('xm_splash','1'); sessionStorage.setItem('ny_splash','1'); } catch(e){ run = !sessionStorage.getItem('js_opening'); } }
    function play(){
    if (document.getElementById('js-open')) return;
    var T = 'var(--T)';
    var css = ''
    + '#js-open{--W:min(42vw,21vh,180px);--H:calc(var(--W)*1.34);--T:calc(var(--W)*.075);position:fixed;inset:0;z-index:2147483000;overflow:hidden;cursor:pointer;background:#40294A;transition:background 1.6s ease 1.5s,opacity .8s;font-family:"Noto Serif KR",serif;-webkit-tap-highlight-color:transparent}'
    + '#js-open.open{background:#F6F0F8}'
    + '#js-open .glow{position:absolute;left:50%;top:48%;width:140vmin;height:140vmin;margin:-70vmin 0 0 -70vmin;background:radial-gradient(circle,rgba(160,110,175,.45),rgba(64,41,74,0) 62%);transition:opacity 1.6s ease 1.5s}'
    + '#js-open.open .glow{opacity:0}'
    + '#js-open .stage{position:absolute;left:50%;top:48%;width:0;height:0;perspective:1500px}'
    + '#js-open .shadow{position:absolute;left:calc(var(--W)*-.55);top:calc(var(--H)*.5);width:calc(var(--W)*1.1);height:calc(var(--W)*.16);border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.5),rgba(0,0,0,0) 70%);transition:transform 1.8s cubic-bezier(.6,.05,.25,1),opacity 1.6s;transform-origin:center}'
    + '#js-open.open .shadow{transform:translateX(calc(var(--W)*.5)) scaleX(1.9);opacity:.45}'
    + '#js-open .rig{position:absolute;left:calc(var(--W)*-.5);top:calc(var(--H)*-.5);width:var(--W);height:var(--H);transform-style:preserve-3d;transform:rotateX(10deg) rotateY(-22deg);transition:transform 1.9s cubic-bezier(.6,.05,.25,1);animation:opIn0 1s ease-out both}'
    + '#js-open.open .rig{transform:translateX(calc(var(--W)*.5)) rotateX(0deg) rotateY(0deg)}'
    + '@keyframes opIn0{from{opacity:0;margin-top:14px}to{opacity:1;margin-top:0}}'
    + '#js-open .f{position:absolute;backface-visibility:hidden}'
    + '#js-open .base{inset:0;transform:translateZ(calc(var(--T)*-.5));background:#35203D;border-radius:2px 7px 7px 2px}'
    + '#js-open .spine{left:calc(var(--T)*-.5);top:0;width:var(--T);height:100%;transform:rotateY(-90deg);background:linear-gradient(90deg,#2C1833,#4F2F58 50%,#2C1833);border-radius:2px 0 0 2px}'
    + '#js-open .edge{left:calc(var(--W) - var(--T)*.5);top:1.5%;width:var(--T);height:97%;transform:rotateY(90deg);background:repeating-linear-gradient(0deg,#FBF4E2 0 1.4px,#D9C9A0 1.4px 2.4px)}'
    + '#js-open .etop{left:1%;top:calc(var(--T)*-.5 + 1.5%);width:98%;height:var(--T);transform:rotateX(90deg);background:repeating-linear-gradient(90deg,#FBF4E2 0 1.4px,#D9C9A0 1.4px 2.4px)}'
    + '#js-open .ebot{left:1%;top:calc(var(--H) - var(--T)*.5 - 1.5%);width:98%;height:var(--T);transform:rotateX(-90deg);background:repeating-linear-gradient(90deg,#FBF4E2 0 1.4px,#D9C9A0 1.4px 2.4px)}'
    + '#js-open .page{inset:1.5% 1% 1.5% 0;transform:translateZ(calc(var(--T)*.5 - 1px));background:linear-gradient(90deg,#DCCDA8,#F7EFDC 6%,#FFFDF7 30%,#FBF6E8);border-radius:0 5px 5px 0}'
    + '#js-open .page:after{content:"";position:absolute;inset:60% 12% 12% 14%;background:repeating-linear-gradient(0deg,rgba(185,169,198,.55) 0 1.2px,transparent 1.2px 9px);opacity:.55}'
    + '#js-open .cover{left:0;top:0;width:100%;height:100%;transform-style:preserve-3d;transform-origin:left center;transform:translateZ(calc(var(--T)*.5));transition:transform 1.9s cubic-bezier(.55,.05,.2,1)}'
    + '#js-open.open .cover{transform:translateZ(calc(var(--T)*.5)) rotateY(-178deg)}'
    + '#js-open .cover .fr,#js-open .cover .bk{position:absolute;inset:0;backface-visibility:hidden;border-radius:2px 7px 7px 2px}'
    + '#js-open .cover .fr{background:linear-gradient(150deg,#7A4B82,#5A3563 45%,#3F2548);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),inset 7px 0 12px rgba(0,0,0,.25)}'
    + '#js-open .cover .fr:before{content:"";position:absolute;inset:7%;border:1px solid #D4B268;border-radius:2px;box-shadow:0 0 0 3px rgba(212,178,104,.0),inset 0 0 0 4px rgba(212,178,104,.12)}'
    + '#js-open .cover .fr svg{position:absolute;left:50%;top:38%;width:36%;margin:-18% 0 0 -18%;filter:drop-shadow(0 0 8px rgba(227,196,116,.6));animation:opTw 2.4s ease-in-out infinite}'
    + '#js-open .cover .fr span{position:absolute;left:0;right:0;bottom:17%;text-align:center;color:#DCC488;font-size:calc(var(--W)*.056);letter-spacing:.18em;padding-left:.18em;white-space:nowrap}'
    + '#js-open .cover .fr i{position:absolute;left:0;top:0;bottom:0;width:7%;background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.05) 55%,rgba(0,0,0,.18))}'
    + '#js-open .cover .bk{transform:rotateY(180deg);background:linear-gradient(270deg,#DCCDA8,#F7EFDC 6%,#FFFDF7 34%,#FBF6E8);border-radius:7px 2px 2px 7px}'
    + '#js-open .cover .bk:after{content:"";position:absolute;inset:60% 14% 12% 12%;background:repeating-linear-gradient(0deg,rgba(185,169,198,.55) 0 1.2px,transparent 1.2px 9px);opacity:.55}'
    + '#js-open .pt{position:absolute;left:15%;right:12%;top:13%;color:#5F3D66;font-weight:600;font-size:calc(var(--W)*.096);line-height:1.55;letter-spacing:-.02em}#js-open .pt:after{content:"";display:block;width:26%;height:1px;background:#C9A24C;margin-top:calc(var(--W)*.07)}#js-open .pl{position:absolute;left:14%;right:14%;top:15%;text-align:center;color:#8A6F93;font-size:calc(var(--W)*.062);letter-spacing:.2em;padding-left:.2em}#js-open .pl svg{display:block;width:calc(var(--W)*.13);margin:0 auto calc(var(--W)*.06)}'
    + '@keyframes opTw{0%,100%{opacity:.8;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}'
    + '@keyframes opOrbit{to{transform:rotate(360deg)}}'
    + '#js-open .cosmos{position:absolute;left:calc(var(--W)*-1);top:calc(var(--W)*-1.3);width:calc(var(--W)*2);opacity:0;transform:translateY(calc(var(--W)*.8)) scale(.35);transform-origin:50% 100%;transition:transform 1.9s cubic-bezier(.2,.7,.2,1),opacity 1.1s ease;pointer-events:none}'
    + '#js-open.rise .cosmos{opacity:1;transform:none}'
    + '#js-open .cosmos svg{display:block;width:100%;height:auto;overflow:visible}#js-open .orb{transform-origin:100px 60px;animation:opOrbit 38s linear infinite}'
    + '#js-open .txt{position:absolute;left:0;right:0;top:calc(48% + var(--H)*.5 + 6.5vh);text-align:center;color:#3E2843}'
    + '#js-open h1{margin:0 20px;font-weight:600;font-size:clamp(20px,6.2vw,27px);line-height:1.55;letter-spacing:-.4px;opacity:0;transform:translateY(10px);transition:opacity .9s,transform .9s}'
    + '#js-open .rule{width:56px;height:1px;background:#C9A24C;margin:20px auto 16px;opacity:0;transition:opacity .8s .5s}'
    + '#js-open .nm{color:#5F3D66;font-weight:600;font-size:17px;letter-spacing:.28em;padding-left:.28em;opacity:0;transform:translateY(8px);transition:opacity .8s .7s,transform .8s .7s}'
    + '#js-open .sn{margin-top:8px;color:#B8975A;font-size:11px;letter-spacing:.34em;padding-left:.34em;opacity:0;transition:opacity .8s 1s}'
    + '#js-open.txt h1,#js-open.txt .nm{opacity:1;transform:none}#js-open.txt .rule,#js-open.txt .sn{opacity:1}'
    + '@media (prefers-reduced-motion:reduce){#js-open .orb,#js-open .cover .fr svg{animation:none}}';
    var st = document.createElement('style'); st.textContent = css.replace(/(\d*\.?\d+)s\b/g, function(m,n){ return (+n*K).toFixed(2)+'s'; }); document.head.appendChild(st);
    var star = '<svg viewBox="-50 -50 100 100"><path d="M0,-46 C4,-10 10,-4 46,0 C10,4 4,10 0,46 C-4,10 -10,4 -46,0 C-10,-4 -4,-10 0,-46 Z" fill="#E8CB7C"/></svg>';
    var cosmos = '<svg viewBox="0 0 200 120" aria-hidden="true"><defs>'
      + '<radialGradient id="opg"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="o1" cx="35%" cy="30%"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#E3C45C"/></radialGradient>'
      + '<radialGradient id="o2" cx="35%" cy="30%"><stop offset="0" stop-color="#E6D5F0"/><stop offset="1" stop-color="#A98BC4"/></radialGradient>'
      + '<radialGradient id="o3" cx="35%" cy="30%"><stop offset="0" stop-color="#D7F0E3"/><stop offset="1" stop-color="#8FCDB0"/></radialGradient>'
      + '<radialGradient id="o4" cx="35%" cy="30%"><stop offset="0" stop-color="#DCE6FA"/><stop offset="1" stop-color="#98AEE0"/></radialGradient>'
      + '<radialGradient id="o5" cx="35%" cy="30%"><stop offset="0" stop-color="#FBD9CF"/><stop offset="1" stop-color="#E7A592"/></radialGradient></defs>'
      + '<circle cx="100" cy="60" r="38" fill="url(#opg)"/>'
      + '<g class="orb"><ellipse cx="100" cy="60" rx="70" ry="27" transform="rotate(-12 100 60)" fill="none" stroke="#7E5C86" stroke-width="2.2"/><ellipse cx="100" cy="60" rx="48" ry="19" transform="rotate(24 100 60)" fill="none" stroke="#7E5C86" stroke-width="2"/>'
      + '<circle cx="31" cy="76" r="7.5" fill="url(#o1)"/><circle cx="60" cy="38" r="5" fill="url(#o2)"/><circle cx="153" cy="28" r="6.5" fill="url(#o3)"/><circle cx="117" cy="19" r="4" fill="url(#o4)"/><circle cx="139" cy="83" r="3.6" fill="url(#o5)"/></g>'
      + '<path d="M100 36 C103 54 109 57 128 60 C109 63 103 66 100 84 C97 66 91 63 72 60 C91 57 97 54 100 36 Z" fill="#E3C474"/></svg>';
    var d = document.createElement('div'); d.id = 'js-open'; d.setAttribute('role','presentation');
    d.innerHTML = '<div class="glow"></div><div class="stage"><div class="shadow"></div><div class="rig">'
      + '<div class="f base"></div><div class="f spine"></div><div class="f edge"></div><div class="f etop"></div><div class="f ebot"></div><div class="f page"><div class="pt">묻는 힘이<br>생각을<br>짓는다</div></div>'
      + '<div class="cosmos">' + cosmos + '</div>'
      + '<div class="cover"><div class="fr"><i></i>' + star + '<span>' + (NY ? 'HAPPY NEW YEAR' : 'JUNIOR SOLOMON') + '</span></div><div class="bk"><div class="pl">' + star.replace('#E8CB7C','#C9A24C') + '주니어솔로몬</div></div></div>'
      + '</div></div>'
      + '<div class="txt"><h1>' + (NY ? '새해에도 질문이 자라<br>지혜가 됩니다' : '내가 만난 소우주를<br>보여주는 일') + '</h1><div class="rule"></div><div class="nm">주니어솔로몬</div><div class="sn">' + (NY ? 'HAPPY NEW YEAR 2027' : 'SINCE 2017 · ICHON') + '</div></div>';
    var timers = [], gone = false;
    var end = function(){ if(gone) return; gone = true; timers.forEach(clearTimeout); d.style.opacity = '0'; setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); }, 850); };
    d.addEventListener('click', end);
    (document.body || document.documentElement).appendChild(d);
    timers.push(setTimeout(function(){ d.classList.add('open'); }, 1500*K));
    timers.push(setTimeout(function(){ d.classList.add('rise'); }, 2900*K));
    timers.push(setTimeout(function(){ d.classList.add('txt'); }, 4300*K));
    timers.push(setTimeout(end, 9000*K));
    }
    window.jsOpening = play; if (run) play();
  }catch(e){}
})();
