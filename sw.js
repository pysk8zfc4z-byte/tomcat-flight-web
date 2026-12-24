// オフライン用のサービスワーカー。ビルドの時に vite.config.ts が dist/sw.js に書き出す
// （__VERSION__・__FILES__・__LATER__ を中身の印とファイルの一覧に置き換える）。
//
// - 画面の部品（index.html・JS・CSS・アイコン・タイトル絵）は入れる時にまとめて保存し、保存した物を先に使う
// - 宇宙シューティングの絵（LATER。約 1 MB）は、黙って取らない。開いた時に保存する（まとめての読み込みは src/bulkLater.ts が同じ所へ入れる）
// - models/manifest.json は回線を先に見る。2.5 秒で返事が無い時・正常でない返事の時・つながらない時は、保存した物を使う
// - モデル（.glb）と models/sea/（潜水艇の生き物）はここでは扱わない。src/net.ts が自分で Cache Storage（tomcat-models-v1）に入れている
// - 新しい版を入れる時、assets/ の部品（名前に中身の印入り）は前の版の保存にあればそれを写す。変わった部品だけ取りに行く
// - 新しい版が来たら古い画面の保存だけを消す。モデルの保存は消さない
// - 画面の保存だけ消えていたら、開いた時に入れ直す（refill）
const VERSION = "e74bc881e6";
const FILES = ["LICENSES.txt","app.webmanifest","apple-touch-icon.png","assets/earthTour-7J-l0FGb.css","assets/earthTour-BqbBgEn0.js","assets/fish-kit-BDwFkfE9.js","assets/flightEntry-CJDwoJmF.js","assets/index-B4tgJ9ck.js","assets/index-CJayNpin.css","assets/net-CYKRJyDH.js","assets/openingSpace-Dk4LX3MB.js","assets/paintWorker-DPMH1WiL.js","assets/quizView-Cdhwdakl.css","assets/quizView-cdYu_pIx.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/seaEntry-Df6XmJB9.css","assets/seaEntry-r_x0ZJ11.js","assets/shoalWorker-3xs-RmZI.js","assets/shrimp-kit-7Ik_yYD3.js","assets/spaceFindsView-uxTawNzm.js","assets/spaceView-D4KvNluU.js","assets/squid-kit-CWbWWpoB.js","assets/stars-BCPZ87Hr.js","assets/surge-B-IKRZ_B.js","assets/surge-C-nXwmst.css","assets/three-CcNGZX1e.js","assets/view-C8Xv8FYl.css","assets/view-DWen7CGE.js","assets/visibleGroup-jX89VrMD.js","favicon.svg","icon-192.png","icon-512.png","index.html","models/manifest.json","title/f14_title.webp"];
const LATER = ["assets/fleet-Cbg5oPis.webp","assets/guardians-Bubt_4-z.webp","assets/orbit-VbT-oA2w.webp"];
const SHELL = `tomcat-shell-${VERSION}`;
const LATER_CACHE = 'tomcat-later-v1';   // 名前に中身の印が入っているので、版が替わっても残す（src/bulkLater.ts と同じ名前）
const MANIFEST = 'models/manifest.json';
const MANIFEST_WAIT = 2500;   // 一覧の返事を待つ長さ（ms）
// Vary の付いた返事を ignoreVary なしで探すと見つからず、オフラインで JS が読めなくなる
const MATCH = { ignoreSearch: true, ignoreVary: true };

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const c = await caches.open(SHELL);
    const olds = [c];   // 途中で切れて入れ直す時は、前に入れた分も使う
    for (const k of await caches.keys()) if (k.startsWith('tomcat-shell-') && k !== SHELL) olds.push(await caches.open(k));
    await Promise.all(FILES.map(f => save(c, f, olds)));
    await keepLater(olds).catch(() => {});   // 写せなくても、開いた時に取り直せる
    await self.skipWaiting();
  })());
});

/** 画面の部品を 1 つ保存する */
async function save(c, f, olds) {
  // assets/ の部品は名前に中身の印が入っている。前の版の保存に同じ名前があれば取り直さずに写す（three.js の部品など）
  if (f.startsWith('assets/')) {
    for (const o of olds) {
      const hit = await o.match(f, MATCH);
      if (hit) { if (o !== c) await c.put(f, hit); return; }
    }
  }
  // HTTP の保存（GitHub Pages は 10 分）を通さずに取り直す
  const res = await fetch(new Request(f, { cache: 'reload' }));
  if (!res.ok) throw new Error(`${f} ${res.status}`);
  // index.html は名前に印が無いので、公開の直後は、途中の中継が前の版を返す事がある。そのまま入れると、もう無い部品を頼んで黒い画面のまま直らない。
  // 頼んでいる部品が一覧に無ければ、入れるのをやめる（今の版のまま。次に開いた時にもう一度）
  if (f === 'index.html') for (const m of (await res.clone().text()).matchAll(/(?:src|href)="[^"]*?(assets\/[^"]+)"/g)) if (!FILES.includes(m[1])) throw new Error(`index.html が別の版 ${m[1]}`);
  await c.put(f, res);
}

/**
 * 画面の保存だけ消えていたら入れ直す（同じ公開先のほかのゲームが全部消していた。2026-12-24）。
 * install は版が替わらないと動かないので、前は「全部保存」をし直しても、次の版まで電波なしで始まらなかった。
 * 1 つずつ入れ、index.html は最後（途中で切れても、部品の足りない画面を出さない。次に開いた時に続きから）
 */
async function refill() {
  const c = await caches.open(SHELL), has = f => c.match(f, MATCH);
  if (await has('index.html')) return;
  for (const f of [...FILES.filter(f => f !== 'index.html'), 'index.html']) if (!await has(f)) await save(c, f, [c]);
}

/** 後から取る絵：前の版（2026-12-21 まで）が画面の部品として保存していた端末では、それを写すだけ（取りには行かない） */
async function keepLater(olds) {
  const c = await caches.open(LATER_CACHE);
  for (const f of LATER) {
    if (await c.match(f, MATCH)) continue;
    for (const o of olds) {
      const hit = await o.match(f, MATCH);
      if (hit) { await c.put(f, hit); break; }
    }
  }
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('tomcat-shell-') && k !== SHELL) await caches.delete(k);
    const c = await caches.open(LATER_CACHE);
    for (const r of await c.keys()) if (!isLater(new URL(r.url))) await c.delete(r);   // 前の版だけが使った絵
    await self.clients.claim();
  })());
});

const isLater = url => LATER.some(f => url.pathname.endsWith(`/${f}`));

/** 後から取る絵：保存した物を先に。無ければ取ってきて保存する（次からは電波が無くても開ける） */
async function later(req) {
  const c = await caches.open(LATER_CACHE);
  const hit = await c.match(req, MATCH);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) await c.put(req, res.clone()).catch(() => {});   // 保存できなくても絵は出す
  return res;
}

/**
 * 容量と中身の印の一覧。電波が弱いと返事が来ないまま何十秒も待たされ、保存済みでも始まらなかった（2026-12-24）。
 * 待つのをやめた後で届いた分も、次に開く時のために保存する
 */
async function manifest(event) {
  const net = fetch(event.request).then(async res => {
    if (res.ok) await caches.open(SHELL).then(c => c.put(MANIFEST, res.clone())).catch(() => {});   // 端末がいっぱいで保存できなくても、届いた物は使う
    return res;
  });
  event.waitUntil(net.catch(() => {}));
  const res = await Promise.race([net, new Promise(r => setTimeout(r, MANIFEST_WAIT))]).catch(() => {});
  if (res?.ok) return res;
  return await caches.match(MANIFEST, { ...MATCH, cacheName: SHELL }) ?? net;   // 保存が無い時は、そのまま返事を待つ
}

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
  if (url.pathname.includes('/models/atlas/')) return; // 地球めぐりの海岸線も
  if (url.pathname.includes('/models/relief/')) return; // 機体の継ぎ目の地図も

  if (url.pathname.endsWith(`/${MANIFEST}`)) { event.respondWith(manifest(event)); return; }
  if (isLater(url)) { event.respondWith(later(req)); return; }

  if (req.mode === 'navigate') event.waitUntil(refill().catch(() => {}));
  event.respondWith((async () => {
    const c = await caches.open(SHELL);
    const hit = req.mode === 'navigate' ? await c.match('index.html', MATCH) : await c.match(req, MATCH);
    return hit ?? fetch(req);
  })());
});
