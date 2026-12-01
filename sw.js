/* YL 솔루션 — 체험판용 최소 서비스 워커
   화면을 캐시하지 않습니다(항상 최신 배포본을 그대로 받아옵니다).
   목적: company.html이 등록하는 ./sw.js 404를 없애고, 설치·활성만 처리합니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
