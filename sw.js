// 앱 파일을 기기에 저장해 두고, 인터넷이 없어도 그대로 연다.
// 파일을 고쳐 다시 올릴 때는 아래 버전 숫자를 올려야 새 파일이 받아진다.
const CACHE = "trip-bc8c6ab3e4";
const FILES = ["./", "index.html", "manifest.webmanifest", "PretendardVariable.woff2",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "leaflet.js", "leaflet.css"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
