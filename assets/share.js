/* 카카오톡으로 공유하기: 오른쪽 아래 노란 단추. 누르면 카톡 친구·채팅방 고르는 창이 열리고 홈페이지 카드(그림·제목·설명·「홈페이지 보기」)가 간다. */
(function(){
 if(document.getElementById('jsShare')) return;
 var KEY='97039e0f33da59ce7c6fb9efb383b59f', IMG='https://juniorsolomon.com/assets/og-share-sq-v2.jpg';
 var T='주니어솔로몬 | 묻는 힘이 생각을 짓는다', D='이촌동 하브루타 독서토론·글쓰기. 수업 안내와 상담 신청';
 var st=document.createElement('style');
 st.textContent='#jsShare{position:fixed;right:14px;bottom:calc(150px + env(safe-area-inset-bottom));z-index:8989;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:58px;height:58px;border:0;border-radius:50%;background:#FEE500;color:#191600;font:800 12px/1 "Noto Sans KR",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(47,18,51,.3);-webkit-tap-highlight-color:transparent;padding:0}#jsShare svg{width:24px;height:24px;fill:#191600}#jsShare:active{transform:scale(.96)}#jsShareToast{position:fixed;left:50%;bottom:calc(220px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;max-width:86vw;padding:12px 18px;border-radius:12px;background:rgba(35,26,38,.92);color:#fff;font:600 14px/1.5 "Noto Sans KR",system-ui,sans-serif;text-align:center}';
 document.head.appendChild(st);
 function toast(m){ var o=document.getElementById('jsShareToast'); if(o) o.remove(); o=document.createElement('div'); o.id='jsShareToast'; o.textContent=m; document.body.appendChild(o); setTimeout(function(){ o.remove() },3200) }
 function url(){ return location.origin+location.pathname }
 function copy(u){ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(u).then(function(){ toast('링크를 복사했습니다. 카카오톡에 붙여 넣어 보내 주세요.') }).catch(function(){ toast(u) }) } else toast(u) }
 function ready(f){ if(window.Kakao){ try{ if(!Kakao.isInitialized()) Kakao.init(KEY) }catch(e){} return f() }
  var s=document.createElement('script'); s.src='https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; s.crossOrigin='anonymous';
  s.onload=function(){ try{ Kakao.init(KEY) }catch(e){} f() }; s.onerror=f; document.head.appendChild(s) }
 function share(){ var u=url();
  ready(function(){
   try{ if(window.Kakao&&Kakao.isInitialized()){ Kakao.Share.sendDefault({objectType:'feed',content:{title:T,description:D,imageUrl:IMG,imageWidth:1080,imageHeight:1080,link:{mobileWebUrl:u,webUrl:u}},buttons:[{title:'홈페이지 보기',link:{mobileWebUrl:u,webUrl:u}}]}); return } }catch(e){}
   if(navigator.share){ navigator.share({title:T,text:D,url:u}).catch(function(){}); return }
   copy(u) }) }
 var b=document.createElement('button'); b.id='jsShare'; b.type='button'; b.setAttribute('aria-label','카카오톡으로 공유하기');
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.8 5.3 4.6 6.7l-1 3.6c-.1.3.2.5.5.4l4.2-2.8c.6.1 1.1.1 1.7.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg><span>공유</span>';
 b.onclick=share; document.body.appendChild(b);
})();
