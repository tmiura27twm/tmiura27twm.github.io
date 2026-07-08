// 明幸薬品ポータル Service Worker（インストール用・最小構成）
// scope "/" のため倉庫・営業ツールもこのアプリ内でシームレスに開ける。
// 通信はネット優先・失敗時のみキャッシュ（データは常に最新）。
const CACHE = 'meiko-v2';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/', '/index.html', '/manifest.json']).catch(() => {})));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
