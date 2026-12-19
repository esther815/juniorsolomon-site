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
  // 금액표: 포스터 기재 정가(얼리 등록 2026-12-15 마감 후). 세션 합산, 형제 할인은 접수 후 학원이 확인해 안내.
  var S3 = [['1세션 1/11–1/22', 1], ['2세션 1/25–2/5', 2], ['3세션 2/15–2/26', 3]];
  function oceanFeb() { return new Date() <= new Date('2027-01-15T23:59:59') ? 420000 : 450000; }
  var PLAN = {
    maum: { classes: [['문학으로 마음여행 (월·수·금)', 480000], ['생각 기술 하브루타 (화·목)', 320000], ['매일반 · 두 반 함께 (월~금)', 800000]], each: S3 },
    lab: { classes: [['CORE (화·목) 초3~4', 320000], ['ADVANCED (월·수) 초5~6', 340000]], each: S3 },
    premium: { sessions: [['1세션 10회 1/8–1/29', 500000], ['2세션 8회 2/10–2/26', 400000]] },
    ocean: { classes: [['1월반 1/6–1/29', 450000], ['2월반 2/1–2/26', 0]], single: true, times: ['오전반 9~12시', '오후반 1~4시'] }
  };
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  var GR = ['예비 초1', '초1', '초2', '초3', '초4', '초5', '초6', '중1', '중2', '중3', '고1 이상'];
  window.jsApply = function (title, closed, id) {
    close();
    var plan = PLAN[id] || null; if (plan && plan.classes && plan.single) plan.classes[1][1] = oceanFeb();
    var bg = document.createElement('div'); bg.id = 'sa-bg';
    bg.innerHTML = '<div id="sa" role="dialog" aria-modal="true"><div class="bx"><button class="x" type="button" aria-label="닫기">×</button>' +
      '<h2>' + (closed ? '대기 등록' : '등록 신청') + '</h2><span class="tt">' + esc(title) + '</span>' +
      (closed ? '<p class="sm" style="margin:0 0 4px">모집이 마감되었습니다. 대기 등록을 해 두시면 자리가 나는 순서대로 연락드립니다.</p>' : '') +
      '<div id="sa-pl"></div>' +
      '<label for="sa-n">학부모님 성함</label><input id="sa-n" autocomplete="name" placeholder="예) 김하늘">' +
      '<label for="sa-k">자녀 이름</label><input id="sa-k" placeholder="예) 이서준">' +
      '<label for="sa-g">자녀 학년</label><select id="sa-g"><option value="">선택해 주세요</option>' + GR.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select>' +
      '<label for="sa-p">연락처</label><input id="sa-p" type="tel" inputmode="numeric" autocomplete="tel" value="010">' +
      '<p id="sa-tot" class="st" style="display:none"></p><p class="er" id="sa-e" role="alert"></p>' +
      '<button class="go" id="sa-go" type="button">' + (closed ? '대기 등록하기' : '신청하기') + '</button>' +
      '<p class="sm">신청하기를 누르시면 <a href="privacy.html" target="_blank" rel="noopener">개인정보 수집·이용</a>(학부모 성함·자녀 이름·학년·연락처, 특강 등록 안내 목적, 상담·등록 종료 시까지 보관)에 동의하신 것으로 봅니다. 실명이 아니면 등록이 어렵습니다.</p></div></div>';
    document.body.appendChild(bg);
    var $ = function (i) { return document.getElementById(i); };
    var pick = { c: -1, s: [], t: -1, sib: false };
    function total() {
      if (!plan) return 0; var t = 0;
      if (plan.sessions) pick.s.forEach(function (i) { t += plan.sessions[i][1]; });
      else if (plan.single) t = pick.c >= 0 ? plan.classes[pick.c][1] : 0;
      else if (pick.c >= 0) t = plan.classes[pick.c][1] * pick.s.length;
      return pick.sib && id !== 'ocean' ? Math.round(t * 0.95) : t;
    }
    function paint() {
      var h = '';
      var chip = function (grp, i, txt, on, multi) { return '<button type="button" data-g="' + grp + '" data-i="' + i + '" style="margin:0 6px 8px 0;min-height:44px;padding:0 14px;border-radius:12px;font-size:15px;font-family:inherit;border:1.5px solid ' + (on ? '#5F3D66' : '#CFC8D4') + ';background:' + (on ? '#5F3D66' : '#fff') + ';color:' + (on ? '#fff' : '#3A3440') + ';cursor:pointer">' + txt + '</button>'; };
      if (plan) {
        if (plan.classes) { h += '<label>반 선택</label>' + plan.classes.map(function (c, i) { return chip('c', i, esc(c[0]) + (plan.single || closed ? '' : ' · ' + won(c[1])), pick.c === i); }).join(''); }
        if (plan.each) { h += '<label>세션 선택 (여러 개 선택 가능)</label>' + plan.each.map(function (c, i) { return chip('s', i, esc(c[0]), pick.s.indexOf(i) >= 0); }).join(''); }
        if (plan.sessions) { h += '<label>세션 선택 (여러 개 선택 가능)</label>' + plan.sessions.map(function (c, i) { return chip('s', i, esc(c[0]) + ' · ' + won(c[1]), pick.s.indexOf(i) >= 0); }).join(''); }
        if (id !== 'ocean' && !closed) { h += '<label>할인</label>' + chip('b', 0, '재원생 형제입니다 · 5% 할인', pick.sib); }
        if (plan.times) { h += '<label>시간</label>' + plan.times.map(function (c, i) { return chip('t', i, esc(c), pick.t === i); }).join(''); }
      }
      $('sa-pl').innerHTML = h;
      var t = total(), el = $('sa-tot');
      if (!closed && t) {
        var base = id === 'ocean' ? '1월반은 얼리 특가(12/15)가 끝나 마지막 특가 금액이고, 2월반은 얼리 특가(1/15까지) 금액입니다. 형제 할인은 접수 후 학원이 안내합니다.' : '정가 기준입니다(얼리 등록은 12/15에 마감). 재원생 형제 할인 5%는 재원 여부를 학원이 확인하며, 해당되지 않으면 정정 금액을 안내해 드립니다.';
        el.style.display = 'block'; el.innerHTML = '입금하실 금액 <b style="font-size:20px">' + won(t) + '</b><br><span style="font-size:12.5px;color:#6E6676">' + base + '</span>';
      } else el.style.display = 'none';
    }
    $('sa-pl').onclick = function (e) {
      var b = e.target.closest('button[data-g]'); if (!b) return; var g = b.dataset.g, i = +b.dataset.i;
      if (g === 'b') pick.sib = !pick.sib; else if (g === 'c') pick.c = i; else if (g === 't') pick.t = i;
      else { var k = pick.s.indexOf(i); if (k >= 0) pick.s.splice(k, 1); else pick.s.push(i); pick.s.sort(); }
      paint();
    };
    paint();
    bg.querySelector('.x').onclick = close;
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    $('sa-go').onclick = function () {
      var n = $('sa-n').value.trim(), k = $('sa-k').value.trim(), g = $('sa-g').value, p = $('sa-p').value.trim(), er = $('sa-e');
      if (plan) {
        if (plan.classes && pick.c < 0) { er.textContent = '반을 선택해 주세요.'; return; }
        if ((plan.each || plan.sessions) && !pick.s.length) { er.textContent = '세션을 선택해 주세요.'; return; }
        if (plan.times && pick.t < 0) { er.textContent = '시간(오전·오후)을 선택해 주세요.'; return; }
      }
      if (!n) { er.textContent = '학부모님 성함을 적어 주세요.'; return; }
      if (!k) { er.textContent = '자녀 이름을 적어 주세요. 입금자명으로 쓰입니다.'; return; }
      if (!g) { er.textContent = '자녀 학년을 선택해 주세요.'; return; }
      if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(p)) { er.textContent = '연락처를 010-0000-0000 형식으로 적어 주세요.'; return; }
      er.textContent = ''; var b = $('sa-go'); b.disabled = true; b.textContent = '보내는 중…';
      var parts = [];
      if (plan) {
        if (plan.classes && pick.c >= 0) parts.push(plan.classes[pick.c][0]);
        if (plan.each) parts.push(pick.s.map(function (i) { return plan.each[i][0].split(' ')[0]; }).join('+'));
        if (plan.sessions) parts.push(pick.s.map(function (i) { return plan.sessions[i][0].split(' ')[0]; }).join('+'));
        if (plan.times && pick.t >= 0) parts.push(plan.times[pick.t]);
        if (pick.sib && id !== 'ocean') parts.push('재원생 형제 5%');
      }
      var amt = closed ? 0 : total();
      var wish = '[겨울 특강 ' + (closed ? '대기' : '등록') + '] ' + title + (parts.length ? ' · ' + parts.join(' · ') : '') + (amt ? ' · ' + won(amt) : '') + ' · 자녀 ' + k;
      var job = window.jsConsult ? window.jsConsult(closed ? 'wait' : 'form', wish, n, p, null, g, '') : Promise.resolve('error');
      job.then(function (r) {
        if (r === 'ok' || r === 'dup') { if (!closed && r === 'ok') { try { fetch('https://gyuuimwalbxsocnamtqk.supabase.co/functions/v1/special-notice', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_Kj2bX4fe9CRSkhvGzBbaJw_y1ZqkjOz' }, body: JSON.stringify({ action: 'received', phone: p }) }).catch(function () {}); } catch (e) {} } done(n, k, closed, amt); } else { b.disabled = false; b.textContent = closed ? '대기 등록하기' : '신청하기'; er.textContent = r === 'busy' ? '지금 신청이 몰렸습니다. 잠시 뒤 다시 눌러 주세요.' : '접수하지 못했습니다. 010-3212-8123으로 문의해 주세요.'; }
      });
    };
  };
  function done(n, k, closed, amt) {
    var bx = document.querySelector('#sa .bx');
    var toss = 'supertoss://send?bank=' + encodeURIComponent(BANK) + '&accountNo=' + ACCT_RAW + (amt ? '&amount=' + amt : '');
    bx.innerHTML = '<button class="x" type="button" aria-label="닫기">×</button>' +
      '<h2>' + (closed ? '대기 등록되었습니다' : '신청이 접수되었습니다') + '</h2>' +
      '<p class="ok">' + esc(n) + ' 학부모님, 원장님께 바로 전달되었습니다.' + (closed ? ' 자리가 나면 먼저 연락드립니다.' : ' 아래 계좌로 입금해 주시면 등록이 확정됩니다.') + '</p>' +
      (closed ? '' : '<div class="ac"><small>' + BANK + ' · 예금주 ' + esc(HOLDER) + '</small><b>' + ACCT + '</b><small>입금 금액 <strong style="color:#1E1A22;font-size:17px">' + (amt ? won(amt) : '상담 후 안내') + '</strong></small><small>입금자명: <strong style="color:#1E1A22">' + esc(k) + '</strong> (자녀 이름)</small></div>' +
        '<div class="row"><button class="bt cp" id="sa-cp" type="button">계좌번호 복사</button><a class="bt ts" href="' + toss + '">토스로 송금</a></div>' +
        '<p class="st">재원생 형제 할인은 학원이 확인하며, 해당되지 않으면 정정 금액을 안내해 드립니다. 형제자매는 아이별로 각각 입금해 주세요.<br><b>카드 결제</b>를 원하시면 학원에서 결제 링크를 문자로 보내 드립니다. 방문하지 않고 결제하실 수 있습니다.<br>서울페이·제로페이는 학원에서 결제할 수 있습니다. <a href="fees.html" style="color:#5F3D66;font-weight:700">결제 방법 보기</a></p>') +
      '<p class="sm">문의 010-3212-8123 (전화·문자·카카오톡) · 02-794-8123</p>';
    bx.querySelector('.x').onclick = close;
    var c = document.getElementById('sa-cp'); if (c) c.onclick = function () { copy(ACCT_RAW, c); };
  }
})();
