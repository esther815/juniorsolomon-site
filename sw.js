// 주니어솔로몬 앱 서비스워커: 설치 + 휴대폰 푸시 알림 (회원 정보는 저장하지 않고 항상 새로 받아 옵니다)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 네트워크 그대로 사용 */ });

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: e.data ? e.data.text() : '새 소식' }; }
  var title = '📖 ' + (d.title || '주니어솔로몬 새 소식');
  var opt = {
    body: d.body || '',
    icon: '/assets/push-icon-192.png',
    badge: '/assets/badge-star.png',
    image: d.star ? '/assets/push-star.png' : undefined,
    tag: d.tag || 'js',
    renotify: true,
    requireInteraction: !!d.star,
    vibrate: [80, 60, 80, 60, 220],
    data: { url: d.url || '/member.html' }
  };
  e.waitUntil(caches.open('js-pref').then(function (c) {
    return Promise.all([c.match('/__nmode'), c.match('/__snd')]).then(function (rs) {
      return Promise.all([rs[0] ? rs[0].text() : '', rs[1] ? rs[1].text() : '']);
    });
  }).catch(function () { return ['', '']; }).then(function (pr) {
    var m = pr[0], snd = pr[1];
    // 알림 방식: 소리(기본) / 진동(길게) / 무음(알림만)
    if (m === '무음') { opt.silent = true; delete opt.vibrate; }
    else if (m === '진동') { opt.vibrate = [300, 120, 300, 120, 600]; }
    // 학부모: 앱에서 소리를 꺼 둔 분은 소리 없이 알림만(푸시)
    if (snd === 'off') { opt.silent = true; delete opt.vibrate; }
    // 모두: 한국 시간 밤 10시~아침 8시는 소리·진동 없이 알림만
    // 학부모가 「울리는 시간」을 정했으면(d.hrs, 예 '14~20') 그 밖의 시간도 같음. 등·하원(d.now)은 시간과 상관없이 바로 울림
    var h = new Date(Date.now() + 9 * 3600e3).getUTCHours(), hr = /^(\d\d)~(\d\d)$/.exec(d.hrs || '');
    if (d.now !== true && (h >= 22 || h < 8 || (hr && (h < +hr[1] || h >= +hr[2])))) { opt.silent = true; delete opt.vibrate; }
    return Promise.all([
    self.registration.showNotification(title, opt),
    // 앱 아이콘 위 숫자: 앱을 열 때까지 온 알림 개수
    caches.open('js-pref').then(function (c) {
      return c.match('/__badge').then(function (r) { return r ? r.text() : '0'; }).then(function (t) {
        var n = (parseInt(t, 10) || 0) + 1;
        return c.put('/__badge', new Response(String(n))).then(function () {
          if (self.navigator && self.navigator.setAppBadge) return self.navigator.setAppBadge(n).catch(function () {});
        });
      });
    }).catch(function () {}),
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
      cs.forEach(function (c) { c.postMessage({ jsPush: true, title: d.title || '새 소식', body: d.body || '', now: d.now === true }); });
    })
  ]);
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/member.html';
  var n = e.notification, tap = JSON.stringify({ title: String(n.title || '').replace(/^(📖|✦)\s*/, ''), body: n.body || '', url: url, t: Date.now() });
  // 눌렀을 때 어떤 소식인지 앱이 먼저 안내하도록 기록해 둔다(앱이 열려 있으면 바로 알려 준다)
  e.waitUntil(caches.open('js-pref').then(function (c) { return c.put('/__tap', new Response(tap)); }).catch(function () {}).then(function () {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if (cs[i].url.indexOf('/member.html') >= 0) { cs[i].postMessage({ jsTap: true }); return cs[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
