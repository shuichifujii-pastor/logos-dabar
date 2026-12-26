// オフラインで動かすための仕組み(Service Worker)。make_pwa.py が pwa/sw.js を作ります。
const CACHE = 'logos-dabar-43c38f29fb7a';
// 新しい版への切り替えが止まらないように、ここでは小さい部品だけを保存する。
// 辞書などの大きい部品は、アプリが開いたあとに使ったものから保存される
const APP_FILES = [
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/apple-touch-icon.png',
];

// アプリ本体を './index.html' の名前で保存する。
// Cloudflare は index.html を / へ転送するので、転送の跡のない形に作り直してから保存する(跡があると画面を開けない)
function saveShell(res) {
  const type = res.headers.get('content-type') || 'text/html; charset=utf-8';
  return res.blob().then((body) => caches.open(CACHE).then((cache) =>
    cache.put('./index.html', new Response(body, { headers: { 'content-type': type } }))));
}

// ログイン画面(別のサイト)へ転送された返事は、アプリの部品ではない
function sameSite(res) {
  return !res.url || new URL(res.url).origin === self.location.origin;
}

function wait(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // 1つ保存できなくても、10秒たっても、切り替えは進める
  event.waitUntil(Promise.race([
    caches.open(CACHE).then((cache) => Promise.all(APP_FILES.map((u) =>
      cache.add(new Request(u, { cache: 'reload' })).catch(() => {}))
      .concat(fetch(new Request('./', { cache: 'reload' })).then((res) =>
        (res.ok && sameSite(res) ? saveShell(res) : undefined)).catch(() => {})))),
    wait(10000),
  ]).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  const clean = caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .catch(() => {});
  event.waitUntil(Promise.race([clean, wait(5000)]).then(() => self.clients.claim()));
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

  // 修復用のページは、いつもネットから開く
  if (/\/repair(\.html)?$/.test(new URL(req.url).pathname)) return;

  if (req.mode === 'navigate') {
    // まずネットの最新版。5秒で届かなければ(オフラインなど)保存したものを開く
    const net = fetch(req).then((res) => {
      // ログインの期限が切れたときなどの転送は、そのまま渡してログイン画面を出す
      if (res.type === 'opaqueredirect') return res;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      saveShell(res.clone()).catch(() => {});
      return res;
    });
    net.catch(() => {});
    const saved = () => fromCache('./index.html');
    event.respondWith(
      Promise.race([net, wait(5000)]).catch(() => undefined)
        .then((res) => res || saved()).then((res) => res || net)
    );
    return;
  }

  // それ以外(アイコン・Tailwind など)はキャッシュ優先、なければ取得して保存
  event.respondWith(
    fromCache(req).then((hit) => hit || fetch(req).then((res) => {
      // 同じサイトの部品なのに中身を確かめられない返事は、ログイン画面への転送なので保存しない
      const own = new URL(req.url).origin === self.location.origin;
      if (own ? res.ok && sameSite(res) : res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
      }
      return res;
    }))
  );
});
