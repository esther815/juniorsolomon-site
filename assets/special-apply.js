// 겨울 특강 등록 신청: 카드 → 등록 신청 → 신청하기 (3번). 마감이면 「대기 등록」.
// 접수는 기존 consult_ping(홈페이지 상담·대기 접수함)으로 들어가 원장 앱에 보이고 원장님께 알림이 갑니다.
(function () {
  var ACCT = '3333-01-1690533', ACCT_RAW = '3333011690533', BANK = '카카오뱅크', HOLDER = '장화연(주니어솔로몬)';
  var css = '#sa-bg{position:fixed;inset:0;z-index:2147483000;background:rgba(20,16,24,.72);overflow-y:auto;-webkit-overflow-scrolling:touch}' +
    '#sa{max-width:460px;margin:0 auto;padding:18px 16px 40px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1E1A22}' +
    '#sa .bx{background:#fff;border-radius:22px;padding:22px 20px 20px;box-shadow:0 12px 40px rgba(0,0,0,.25)}' +
    '#sa .x{float:right;width:40px;height:40px;border:0;border-radius:50%;background:#F1ECF3;font-size:20px;cursor:pointer}' +
    '#sa h2{margin:2px 0 4px;font-family:"Noto Serif KR",serif;font-size:22px;font-weight:600;color:#5F3D66;letter-spacing:-.02em;word-break:keep-all}' +
    '#sa .tt{display:inline-block;margin:0 0 14px;padding:4px 12px;border-radius:999px;background:#F1ECF3;color:#5F3D66;font-size:13px;font-weight:700}' +
    '#sa label{display:block;margin:12px 0 5px;font-size:14px;font-weight:700}' +
    '#sa input,#sa select{width:100%;box-sizing:border-box;height:52px;padding:0 14px;border:1.5px solid #CFC8D4;border-radius:14px;font-size:17px;font-family:inherit;background:#fff;color:#1E1A22}' +
    '#sa input:focus,#sa select:focus{outline:0;border-color:#5F3D66}' +
    '#sa .go{display:block;width:100%;margin-top:18px;height:56px;border:0;border-radius:999px;background:#5F3D66;color:#fff;font-size:18px;font-weight:700;font-family:inherit;cursor:pointer}' +
    '#sa .go:disabled{opacity:.6}' +
    '#sa .er{margin:10px 0 0;color:#b3261e;font-size:14px;min-height:18px}' +
    '#sa .sm{margin:12px 0 0;font-size:12.5px;line-height:1.6;color:#6E6676;word-break:keep-all}#sa .sm a{color:#5F3D66}' +
    '#sa .ok{margin:6px 0 12px;font-size:15px;line-height:1.7;word-break:keep-all}' +
    '#sa .ac{margin:14px 0;padding:16px;border-radius:16px;background:#FBF8E6;border:1.5px solid #E8DFA8}' +
    '#sa .ac small{display:block;font-size:13px;color:#6E6676}#sa .ac b{display:block;margin:2px 0;font-size:22px;letter-spacing:.01em}' +
    '#sa .row{display:flex;gap:10px;margin-top:12px}#sa .row>*{flex:1}' +
    '#sa .bt{display:flex;align-items:center;justify-content:center;height:52px;border:0;border-radius:14px;font-size:16px;font-weight:700;font-family:inherit;text-decoration:none;cursor:pointer}' +
    '#sa .cp{background:#5F3D66;color:#fff}#sa .ts{background:#0064FF;color:#fff}' +
    '#sa .st{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:#F1ECF3;font-size:14px;line-height:1.7;word-break:keep-all}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function close() { var e = document.getElementById('sa-bg'); if (e) e.remove(); }
  function copy(t, b) {
    var done = function () { var o = b.textContent; b.textContent = '복사했습니다 ✓'; setTimeout(function () { b.textContent = o; }, 1800); };
    try { navigator.clipboard.writeText(t).then(done, function () { fb(t); done(); }); } catch (e) { fb(t); done(); }
  }
  function fb(t) { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
  var GR = ['예비 초1', '초1', '초2', '초3', '초4', '초5', '초6', '중1', '중2', '중3', '고1 이상'];
  window.jsApply = function (title, closed) {
    close();
    var bg = document.createElement('div'); bg.id = 'sa-bg';
    bg.innerHTML = '<div id="sa" role="dialog" aria-modal="true"><div class="bx"><button class="x" type="button" aria-label="닫기">×</button>' +
      '<h2>' + (closed ? '대기 등록' : '등록 신청') + '</h2><span class="tt">' + esc(title) + '</span>' +
      (closed ? '<p class="sm" style="margin:0 0 4px">모집이 마감되었습니다. 대기 등록을 해 두시면 자리가 나는 순서대로 연락드립니다.</p>' : '') +
      '<label for="sa-n">학부모님 성함</label><input id="sa-n" autocomplete="name" placeholder="예) 김하늘">' +
      '<label for="sa-k">자녀 이름</label><input id="sa-k" placeholder="예) 이서준">' +
      '<label for="sa-g">자녀 학년</label><select id="sa-g"><option value="">선택해 주세요</option>' + GR.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select>' +
      '<label for="sa-p">연락처</label><input id="sa-p" type="tel" inputmode="numeric" autocomplete="tel" value="010">' +
      '<p class="er" id="sa-e" role="alert"></p>' +
      '<button class="go" id="sa-go" type="button">' + (closed ? '대기 등록하기' : '신청하기') + '</button>' +
      '<p class="sm">신청하기를 누르시면 <a href="privacy.html" target="_blank" rel="noopener">개인정보 수집·이용</a>(학부모 성함·자녀 이름·학년·연락처, 특강 등록 안내 목적, 상담·등록 종료 시까지 보관)에 동의하신 것으로 봅니다. 실명이 아니면 등록이 어렵습니다.</p></div></div>';
    document.body.appendChild(bg);
    var $ = function (i) { return document.getElementById(i); };
    bg.querySelector('.x').onclick = close;
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    $('sa-go').onclick = function () {
      var n = $('sa-n').value.trim(), k = $('sa-k').value.trim(), g = $('sa-g').value, p = $('sa-p').value.trim(), er = $('sa-e');
      if (!n) { er.textContent = '학부모님 성함을 적어 주세요.'; return; }
      if (!k) { er.textContent = '자녀 이름을 적어 주세요. 입금자명으로 쓰입니다.'; return; }
      if (!g) { er.textContent = '자녀 학년을 선택해 주세요.'; return; }
      if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(p)) { er.textContent = '연락처를 010-0000-0000 형식으로 적어 주세요.'; return; }
      er.textContent = ''; var b = $('sa-go'); b.disabled = true; b.textContent = '보내는 중…';
      var wish = '[겨울 특강 ' + (closed ? '대기' : '등록') + '] ' + title + ' · 자녀 ' + k;
      var job = window.jsConsult ? window.jsConsult(closed ? 'wait' : 'form', wish, n, p, null, g, '') : Promise.resolve('error');
      job.then(function (r) {
        if (r === 'ok' || r === 'dup') done(n, k, closed); else { b.disabled = false; b.textContent = closed ? '대기 등록하기' : '신청하기'; er.textContent = r === 'busy' ? '지금 신청이 몰렸습니다. 잠시 뒤 다시 눌러 주세요.' : '접수하지 못했습니다. 010-3212-8123으로 문의해 주세요.'; }
      });
    };
  };
  function done(n, k, closed) {
    var bx = document.querySelector('#sa .bx');
    var toss = 'supertoss://send?bank=' + encodeURIComponent(BANK) + '&accountNo=' + ACCT_RAW;
    bx.innerHTML = '<button class="x" type="button" aria-label="닫기">×</button>' +
      '<h2>' + (closed ? '대기 등록되었습니다' : '신청이 접수되었습니다') + '</h2>' +
      '<p class="ok">' + esc(n) + ' 학부모님, 원장님께 바로 전달되었습니다.' + (closed ? ' 자리가 나면 먼저 연락드립니다.' : ' 아래 계좌로 입금해 주시면 등록이 확정됩니다.') + '</p>' +
      (closed ? '' : '<div class="ac"><small>' + BANK + ' · 예금주 ' + esc(HOLDER) + '</small><b>' + ACCT + '</b><small>입금자명: <strong style="color:#1E1A22">' + esc(k) + '</strong> (자녀 이름)</small></div>' +
        '<div class="row"><button class="bt cp" id="sa-cp" type="button">계좌번호 복사</button><a class="bt ts" href="' + toss + '">토스로 송금</a></div>' +
        '<p class="st">특강 금액은 포스터에 안내된 금액입니다. 형제자매는 아이별로 각각 입금해 주세요.<br><b>카드 결제</b>를 원하시면 학원에서 결제 링크를 문자로 보내 드립니다. 방문하지 않고 결제하실 수 있습니다.<br>서울페이·제로페이는 학원에서 결제할 수 있습니다. <a href="fees.html" style="color:#5F3D66;font-weight:700">결제 방법 보기</a></p>') +
      '<p class="sm">문의 010-3212-8123 (전화·문자·카카오톡) · 02-794-8123</p>';
    bx.querySelector('.x').onclick = close;
    var c = document.getElementById('sa-cp'); if (c) c.onclick = function () { copy(ACCT_RAW, c); };
  }
})();
