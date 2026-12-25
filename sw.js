// オフラインで動かすための仕組み(Service Worker)。make_pwa.py が pwa/sw.js を作ります。
const CACHE = 'logos-dabar-e1a3b607dc78';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  // 聖書全巻の目次と辞書。各書のデータ(bible/gen.js など)は開いたときに保存されます
  './bible/books.js',
  './bible/lexicon.js',
  './bible/usage_H.js',
  './bible/usage_G.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(APP_FILES.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 保存済みの部品を探す。4秒たっても返事がなければ、ないものとしてネットから取る
function fromCache(req) {
  return Promise.race([
    caches.match(req).catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, 4000)),
  ]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // 発音の読み上げ音声は毎回ネットから取得
  if (req.url.includes('translate.googleapis.com')) return;
  // Googleログインとクラウド同期(Firebase)の通信はキャッシュしない
  if (/googleapis\.com|firebaseapp\.com|firebaseio\.com|accounts\.google\.com|apis\.google\.com/.test(req.url)) return;
  // 地図のタイル画像は量が多いので保存しない（毎回ネットから取得）
  if (req.url.includes('tile.openstreetmap.org')) return;

  // 取り直し(アプリ側の loadBibleScript)は保存済みの部品を通さない
  if (req.url.includes('ldretry=')) return;

  if (req.mode === 'navigate') {
    event.respondWith(fromCache('./index.html').then((hit) => hit || fetch(req)));
    return;
  }

  // それ以外(アイコン・Tailwind など)はキャッシュ優先、なければ取得して保存
  event.respondWith(
    fromCache(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
      }
      return res;
    }))
  );
});
