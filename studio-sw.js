/* YL솔루션 작업장(studio.html) — 홈 화면 설치 요건용 가벼운 서비스워커
   화면(navigate)과 자료(studio-data.js)는 네트워크 우선: 재배포하면 바로 새 내용이 뜬다. */
var CACHE = 'yl-studio-v11';
var FILES = [
  './studio.html',
  './studio-data.js',
  './studio-manifest.json',
  './studio-icon-180.png',
  './studio-icon-192.png',
  './studio-icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var same = false, isData = false;
  try {
    var u = new URL(req.url);
    same = u.origin === self.location.origin;
    isData = /\/studio-data\.js$/.test(u.pathname);
  } catch (err) { same = false; }
  if (!same) return;

  /* 화면·자료는 네트워크 우선(자료는 브라우저 캐시도 건너뜀) — 배포한 내용이 바로 반영됨 */
  if (req.mode === 'navigate' || isData) {
    var net = isData ? fetch(req, { cache: 'no-store' }) : fetch(req);
    e.respondWith(
      net.then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match(isData ? './studio-data.js' : './studio.html');
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
