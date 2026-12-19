// オフライン用のサービスワーカー。ビルドの時に vite.config.ts が dist/sw.js に書き出す
// （__VERSION__ と __FILES__ を中身の印とファイルの一覧に置き換える）。
//
// - 画面の部品（index.html・JS・CSS・アイコン・タイトル絵）は入れる時にまとめて保存し、保存した物を先に使う
// - models/manifest.json は回線を先に見て、つながらない時だけ保存した物を使う
// - モデル（.glb）と models/sea/（潜水艇の生き物）はここでは扱わない。src/net.ts が自分で Cache Storage（tomcat-models-v1）に入れている
// - 新しい版を入れる時、assets/ の部品（名前に中身の印入り）は前の版の保存にあればそれを写す。変わった部品だけ取りに行く
// - 新しい版が来たら古い画面の保存だけを消す。モデルの保存は消さない
const VERSION = "7c77a8c13e";
const FILES = ["app.webmanifest","apple-touch-icon.png","assets/earthLook-lcZBEn5E.js","assets/fish-kit-D8ecCsUs.js","assets/flightEntry-DiTHDurc.js","assets/index-C-YhFbOK.css","assets/index-nX6LoA7u.js","assets/net-AKlp52aa.js","assets/openingSea-Mv0jZM0O.js","assets/openingSpace-B61zc_qX.js","assets/quizView-CcQdsGmP.css","assets/quizView-Ctyk21Mm.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/seaEntry-DbTYz4hD.js","assets/seaEntry-Df6XmJB9.css","assets/shrimp-kit-BYbVM-CU.js","assets/spaceFindsView-DyVIPbtZ.js","assets/spaceView-Dwa2t312.js","assets/squid-kit-C9ed4Ypv.js","assets/stars-ByYbVmjW.js","assets/subModel-BoUIYJdZ.js","assets/three-BMEwJAW3.js","assets/view-Bs8cmFV0.css","assets/view-C-vkhkyh.js","assets/visibleGroup-BV-jUX1m.js","favicon.svg","icon-192.png","icon-512.png","index.html","models/manifest.json","title/f14_title.webp"];
const SHELL = `tomcat-shell-${VERSION}`;
const MANIFEST = 'models/manifest.json';
// Vary の付いた返事を ignoreVary なしで探すと見つからず、オフラインで JS が読めなくなる
const MATCH = { ignoreSearch: true, ignoreVary: true };

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const c = await caches.open(SHELL);
    const olds = [];
    for (const k of await caches.keys()) if (k.startsWith('tomcat-shell-') && k !== SHELL) olds.push(await caches.open(k));
    await Promise.all(FILES.map(async f => {
      // assets/ の部品は名前に中身の印が入っている。前の版の保存に同じ名前があれば取り直さずに写す（three.js の部品など）
      if (f.startsWith('assets/')) {
        for (const o of olds) {
          const hit = await o.match(f, MATCH);
          if (hit) { await c.put(f, hit); return; }
        }
      }
      // HTTP の保存（GitHub Pages は 10 分）を通さずに取り直す
      const res = await fetch(new Request(f, { cache: 'reload' }));
      if (!res.ok) throw new Error(`${f} ${res.status}`);
      await c.put(f, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('tomcat-shell-') && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('.glb')) return; // モデルは src/net.ts に任せる
  if (url.pathname.includes('/models/sea/')) return; // 潜水艇の生き物（絵・json も）も src/net.ts に任せる
  if (url.pathname.includes('/models/audio/')) return; // 曲・効果音も src/net.ts に任せる
  if (url.pathname.includes('/models/clouds/')) return; // 雲の絵も src/net.ts に任せる
  if (url.pathname.includes('/models/earth/')) return; // 宇宙から見た地球の絵も
  if (url.pathname.includes('/models/relief/')) return; // 機体の継ぎ目の地図も

  if (url.pathname.endsWith(`/${MANIFEST}`)) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) { const c = await caches.open(SHELL); await c.put(MANIFEST, res.clone()); }
        return res;
      } catch (e) {
        const hit = await caches.match(MANIFEST, { ...MATCH, cacheName: SHELL });
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const c = await caches.open(SHELL);
    const hit = req.mode === 'navigate' ? await c.match('index.html', MATCH) : await c.match(req, MATCH);
    return hit ?? fetch(req);
  })());
});
