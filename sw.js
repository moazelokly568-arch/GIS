/* ============================================================================
   ME Surveying - service worker (النسخة اللي بتشتغل من غير نت)

   بيحفظ هيكل المنصة على الجهاز: index.html + simulator.html + track.html +
   manifest.json، وكمان خط Cairo وملفات Firebase SDK أول ما تتحمّل، عشان
   المنصة تفتح وتشتغل والنت مقطوع.

   مهم: كل مرة ترفع نسخة جديدة من index.html، غيّر رقم SW_VERSION تحت
   (v7 -> v8 -> v9 ...) عشان المتصفح ينزّل النسخة الجديدة ويحذف الكاش القديم.

   نسخة v2: بتحفظ كل صفحة بمفتاحها.
   نسخة v3: بتحفظ track.html مع التثبيت.
   نسخة v4: تحديث مركز ملفات التدريب.
   نسخة v6: أيقونة صف الأدوات الهندسية في درج الأقسام.
   نسخة v7: تنزيل الـAPK بقى بيعدي على الشبكة (كان بياخد index.html ويتحفظ باسم .apk).
   نسخة v10: التنضيف في activate بقى على كاشات me-surveying-* بس. الموقع فيه تطبيق
              تاني (moaz-academy) على نفس الأصل، وكان كاشه بيتمسح مع كل نشر هنا.
   نسخة v9: الهيكل بقى الشبكة الأول بمهلة 2 ثانية وبعدها الكاش، عشان أول فتحة بعد
             أي نشر تاخد النسخة الجديدة بدل النسخة المحفوظة.
   نسخة v8: أوفلاين حقيقي — الهيكل بيتقدّم من الكاش فورًا (مش بيستنى الشبكة)،
             وخط Cairo وملفات Firebase SDK بيتحفظوا من أي أصل مسموح، عشان
             الجلسة تفتح من غير نت. طلبات السيرفر (Firestore / الدخول) مش بتتحفظ.
   ============================================================================ */
const SW_VERSION = 'v10';
const CACHE_PREFIX = 'me-surveying-';
const CACHE_NAME = CACHE_PREFIX + SW_VERSION;

/* الملفات اللي بتتحفظ مع التثبيت */
const PRECACHE = [
  './index.html',
  './simulator.html',
  './track.html',
  './manifest.json'
];

/* خط Cairo: بيتحفظ مع التثبيت، وملفات الخط نفسه بتتحفظ أول ما تتحمّل */
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap';

/* الأصول اللي مسموح تتحفظ: نفس الموقع + الخط + Firebase SDK.
   أي أصل تاني (Firestore / identitytoolkit / أي API) بيعدي للشبكة زي ما هو. */
function cacheableAsset(url) {
  if (url.origin === self.location.origin) return true;
  const h = url.hostname;
  return h === 'fonts.googleapis.com' || h === 'fonts.gstatic.com' || h === 'www.gstatic.com';
}

function looksLikePage(pathname) {
  /* أي مسار من غير امتداد، أو بينتهي بـ/ أو .html = صفحة من هيكل المنصة.
     أي ملف بامتداد تاني (.apk، .zip، .png) مش صفحة ومش بيتعامل معاملة الهيكل. */
  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) return /\.html?$/i.test(pathname);
  return true;
}

const OFFLINE_HTML =
  '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<body style="background:#020617;color:#e2e8f0;font-family:system-ui;text-align:center;padding:48px 24px">' +
  '<h1 style="color:#10b981">ME Surveying</h1>' +
  '<p>مفيش اتصال بالإنترنت، والنسخة المحفوظة على الجهاز لسه مش جاهزة.</p>' +
  '<p>اتصل بالنت وافتح المنصة مرة واحدة، وبعدها هتفتح offline.</p></body></html>';

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    try {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(PRECACHE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
      await cache.add(new Request(FONT_CSS, { cache: 'reload' })).catch(function () {});
    } catch (e) {}
    try { await self.skipWaiting(); } catch (e) {}
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    /* بنمسح كاشاتنا إحنا بس (me-surveying-*). الموقع فيه تطبيق تاني
       (moaz-academy) على نفس الأصل، وكاشه مالوش علاقة بينا — كان بيتمسح معانا غلط. */
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (k) {
        if (k.indexOf(CACHE_PREFIX) !== 0) return null;   /* مش بتاعنا */
        if (k === CACHE_NAME) return null;                /* الكاش الحالي */
        return caches.delete(k);
      }));
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
  })());
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  /* الأصول اللي مسموح تتحفظ بس */
  if (!cacheableAsset(url)) return;
  /* الـAPK بيتنزّل من الشبكة ومش بيتحفظ */
  if (/\.apk$/i.test(url.pathname)) return;

  const isShell = looksLikePage(url.pathname) &&
                  (request.mode === 'navigate' || url.pathname.endsWith('/') || /\/index\.html?$/i.test(url.pathname));

  if (isShell) {
    /* الهيكل: الشبكة الأول بمهلة قصيرة (2 ثانية) وبعدها الكاش.
       الكاش-الأول كان بيخلي أول فتحة بعد كل نشر تفتح النسخة القديمة، وده اللي رجّع
       صف الأقسام في وضع الكمبيوتر. أوفلاين الشبكة بتفشل فورًا فالكاش بياخد دوره. */
    event.respondWith((async function () {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(request)) || (await cache.match('./index.html'));
      const net = fetch(request, { cache: 'no-store' }).then(function (fresh) {
        if (fresh && fresh.ok) {
          cache.put(request, fresh.clone()).catch(function () {});
          /* نفس الصفحة كمان بمفتاح index.html، عشان أول فتحة أوفلاين من أي لينك */
          if (!url.search) cache.put('./index.html', fresh.clone()).catch(function () {});
        }
        return fresh;
      }).catch(function () { return null; });

      if (!cached) {
        const fresh = await net;
        if (fresh) return fresh;
        return new Response(OFFLINE_HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
      const quick = await Promise.race([
        net,
        new Promise(function (res) { setTimeout(function () { res(null); }, 2000); })
      ]);
      if (quick) return quick;
      /* الكاش موجود: بنرجّعه على طول، والتحديث بيكمل في الخلفية */
      event.waitUntil(net.catch(function () {}));
      return cached;
    })());
    return;
  }

  /* أصول تانية (خط، Firebase SDK، manifest، صفحات تانية): الكاش الأول مع تحديث في الخلفية */
  event.respondWith((async function () {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const net = fetch(request).then(function (fresh) {
      if (fresh && (fresh.ok || fresh.type === 'opaque')) {
        cache.put(request, fresh.clone()).catch(function () {});
      }
      return fresh;
    }).catch(function () { return null; });

    if (cached) {
      event.waitUntil(net.catch(function () {}));
      return cached;
    }
    const fresh = await net;
    if (fresh) return fresh;
    return new Response('', { status: 504, statusText: 'offline' });
  })());
});
