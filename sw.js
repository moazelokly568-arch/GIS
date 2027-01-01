/* ============================================================================
   ME Surveying - service worker (يفتح فورًا من الكاش، ويحدّث نفسه في الخلفية)

   مهم: كل مرة ترفع نسخة جديدة من index.html، غيّر رقم SW_VERSION تحت
   (v10 -> v11 -> v12 ...) عشان المتصفح ينزّل النسخة الجديدة.

   نسخة v39: الهيكل بقى صفحة المنصة بس. تنقل المعمل/المسار مبقاش بيتكتب فوق
   index.html في الكاش، ومبقاش ياخد index.html بداله لو مش موجود في الكاش.
   نسخة v12: التحديث في الخلفية بيبعت طلب جديد من اللينك، وبيحفظ ./index.html دايمًا.
   نسخة v11:
   - الهيكل بيتقدّم من الكاش فورًا (first paint سريع)، والتحديث من الشبكة بيحصل
     في الخلفية. ?refresh=1 بيفضّل الشبكة الأول.
   - التثبيت بيبني الكاش الجديد جنب القديم، ولو index.html مش موجود جواه التثبيت
     بيفشل فالعامل القديم بيفضل شغال (مفيش شاشة سوداء).
   - التنضيف في activate على كاشات me-surveying-* بس، ولو البيلد الجديد ملوش هيكل
     الكاشات القديمة بتفضل.
   - صفحة إعادة محاولة مقروءة بدل خطأ الشبكة.
   ============================================================================ */
const SW_VERSION = 'v100';
const CACHE_PREFIX = 'me-surveying-';
const CACHE_NAME = CACHE_PREFIX + SW_VERSION;

const PRECACHE = [
  './index.html',
  './simulator.html',
  './track.html',
  './manifest.json'
];

const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap';

function cacheableAsset(url) {
  if (url.origin === self.location.origin) return true;
  const h = url.hostname;
  return h === 'fonts.googleapis.com' || h === 'fonts.gstatic.com' || h === 'www.gstatic.com';
}

function looksLikePage(pathname) {
  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) return /\.html?$/i.test(pathname);
  return true;
}

const RETRY_HTML =
  '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1"><title>ME Surveying</title>' +
  '<style>body{background:#020617;color:#e2e8f0;font-family:system-ui,Tahoma,Arial;text-align:center;' +
  'padding:56px 24px;line-height:1.9}h1{color:#10b981;font-size:22px;margin:0 0 12px}' +
  'p{color:#94a3b8;font-size:14px;margin:0 0 22px}' +
  'button{background:#10b981;color:#04120c;border:0;border-radius:14px;padding:14px 26px;' +
  'font:800 15px/1 system-ui,Tahoma,Arial;cursor:pointer}</style></head><body>' +
  '<h1>ME Surveying</h1>' +
  '<p>مفيش اتصال بالإنترنت، والنسخة المحفوظة على الجهاز لسه مش جاهزة.<br>' +
  'جرّب تفتح النت وتضغط إعادة المحاولة.</p>' +
  '<button onclick="location.reload()">إعادة المحاولة</button></body></html>';

function retryPage() {
  return new Response(RETRY_HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

/* ---------------- install: ابني الكاش الجديد جنب القديم ---------------- */
self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(PRECACHE.map(function (url) {
      return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
    }));
    try { await cache.add(new Request(FONT_CSS, { cache: 'reload' })); } catch (e) {}

    /* لو الهيكل مش جوه الكاش الجديد، منسيبش العامل الجديد ياخد السيطرة:
       التثبيت بيفشل، والعامل القديم بيفضل شغال، والمستخدم مش هيشوف شاشة سوداء. */
    const shell = (await cache.match('./index.html')) || (await cache.match('./'));
    if (!shell) {
      try { await caches.delete(CACHE_NAME); } catch (e) {}
      throw new Error('shell-not-cached');
    }
    try { await self.skipWaiting(); } catch (e) {}
  })());
});

/* ---------------- activate: نظّف كاشاتنا القديمة بس ---------------- */
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      const current = await caches.open(CACHE_NAME);
      const shell = (await current.match('./index.html')) || (await current.match('./'));
      const keys = await caches.keys();
      await Promise.all(keys.map(function (k) {
        if (k.indexOf(CACHE_PREFIX) !== 0) return null;   /* مش بتاعنا: متلمسوش */
        if (k === CACHE_NAME) return null;                /* الكاش الحالي */
        if (!shell) return null;                          /* البيلد الجديد ملوش هيكل: سيب القديم */
        return caches.delete(k);
      }));
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
  })());
});

/* ---------------- fetch ---------------- */
self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
  if (!cacheableAsset(url)) return;
  if (/\.apk$/i.test(url.pathname)) return;
  /* الفيديو والصوت: نسيبها للمتصفح. طلبات المدى (Range) بترجع 206،
     ولو الكاش خزّن 206 مرة، كل طلب مدى بعده بياخد نفس الجزء الناقص
     والفيديو يقف عند 0:00. مفيش تدخل هنا خالص. */
  if (/\.(mp4|m4v|webm|mov|ogv|mp3|m4a|aac)$/i.test(url.pathname)) return;

  /* قايمة الفيديوهات (videos/series.json): متتخزنش في الكاش خالص، عشان الحلقة
     الجديدة تظهر أول ما تتنشر، مش بعد تحديث تاني للصفحة. */
  if (/\/videos\/series\.json$/i.test(url.pathname)) return;

  const forceRefresh = url.searchParams.get('refresh') === '1';

  /* الهيكل هو صفحة المنصة نفسها بس: '/' أو '/index.html'.
     أي صفحة تانية (simulator.html / track.html) مش هيكل. قبل كده كان أي تنقل
     لصفحة .html بيتعامل كإنه الهيكل، فكان بيحصل حاجتين:
     - لو صفحة المعمل مش في الكاش، الإطار كان بياخد index.html بدالها،
       فالطالب يشوف المنصة جوه المعمل.
     - وتنقل المعمل كان بيكتب صفحة المعمل فوق index.html في الكاش،
       فالمنصة بعد كده تفتح على صفحة المعمل.
     دلوقتي كل نوع ليه مساره. */
  const isShellPath = url.pathname.endsWith('/') || /\/index\.html?$/i.test(url.pathname);
  const isShell = isShellPath && request.mode === 'navigate';
  const isOtherPage = !isShell && request.mode === 'navigate' && /\.html?$/i.test(url.pathname);

  /* طلب جديد من اللينك بدل ما نعيد استخدام طلب التنقل نفسه: طلب الـnavigate
     مش بيتبعت من fetch() في كل الحالات، وده كان بيخلي التحديث في الخلفية ميحصلش. */
  function freshRequest(target) {
    try { return new Request(target.href, { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' }); }
    catch (e) { return new Request(target.href); }
  }

  /* writeShell بيتفعّل لطلب الهيكل بس، عشان صفحة تانية متكتبش فوق index.html */
  async function putInCache(cache, req, res, writeShell) {
    /* 206 جزء من ملف: ميتخزنش، وإلا الكاش يخدم أجزاء ناقصة بعد كده */
    if (res && res.status === 206) return res;
    if (req && req.headers && req.headers.get && req.headers.get('range')) return res;
    if (res && (res.ok || res.type === 'opaque')) {
      try { await cache.put(req, res.clone()); } catch (e) {}
      if (writeShell) { try { await cache.put('./index.html', res.clone()); } catch (e) {} }
    }
    return res;
  }

  if (isShell) {
    event.respondWith((async function () {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(request)) || (await cache.match('./index.html'));

      const fromNetwork = fetch(freshRequest(url))
        .then(function (fresh) { return putInCache(cache, request, fresh, true); })
        .catch(function () { return null; });

      /* ?refresh=1 أو مفيش كاش: الشبكة الأول */
      if (forceRefresh || !cached) {
        const fresh = await fromNetwork;
        if (fresh) return fresh;
        return cached || retryPage();
      }

      /* الكاش فورًا، والتحديث بيحصل في الخلفية */
      event.waitUntil(fromNetwork.catch(function () {}));
      return cached;
    })());
    return;
  }

  /* صفحة تانية غير الهيكل (المعمل/المسار): الشبكة الأول، وبعدها نسختها هي بس
     من الكاش. ممنوع نرجع index.html هنا، وإلا الصفحة تفتح على المنصة. */
  if (isOtherPage) {
    event.respondWith((async function () {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      const fresh = await fetch(freshRequest(url))
        .then(function (res) { return putInCache(cache, request, res, false); })
        .catch(function () { return null; });
      if (fresh) return fresh;
      if (cached) return cached;
      return retryPage();
    })());
    return;
  }

  event.respondWith((async function () {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const fromNetwork = fetch(request)
      .then(function (fresh) { return putInCache(cache, request, fresh, false); })
      .catch(function () { return null; });

    if (cached) {
      event.waitUntil(fromNetwork.catch(function () {}));
      return cached;
    }
    const fresh = await fromNetwork;
    if (fresh) return fresh;
    return new Response('', { status: 504, statusText: 'offline' });
  })());
});
