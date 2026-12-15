/* ============================================================================
   ME Surveying - service worker (نسخة الملفين: index.html + manifest.json)

   بيحفظ هيكل المنصة على الجهاز عشان تفتح من غير نت، وبيخلي زر التثبيت يشتغل.
   الأيقونات مش ملفات منفصلة - جوه manifest.json نفسها، فمفيش أي ملف ناقص.

   مهم: كل مرة ترفع نسخة جديدة من index.html، غيّر رقم SW_VERSION تحت
   (v2 -> v3 -> v4 ...) عشان المتصفح ينزّل النسخة الجديدة ويحذف الكاش القديم.

   نسخة v2: بتحفظ كل صفحة بمفتاحها (كانت بتحفظ أي صفحة تحت اسم index.html،
   فلو فتحت simulator.html وانت أونلاين، الأوفلاين كان ممكن يفتح المعمل بدل
   المنصة)، وبتحفظ simulator.html مع التثبيت.

   نسخة v3: بتحفظ track.html (صفحة الكورس/التراك) مع التثبيت كمان، عشان أول
   فتحة أوفلاين لصفحة التراك تلاقي حاجة محفوظة.
   نسخة v4: تحديث مركز ملفات التدريب (الملفات اللي كانت فاضية بقت ملفات سليمة،
   والبطاقات بقت بتوصف اللي جوه الملف فعلاً) — تغيير في index.html.
   نسخة v6: أيقونة صف الأدوات الهندسية في درج الأقسام بقت زي باقي الصفوف.
   نسخة v7: تنزيل الـAPK بقى بيعدي على الشبكة (كان بياخد index.html ويتحفظ باسم .apk).
   ============================================================================ */
const SW_VERSION = 'v7';
const CACHE_NAME = 'me-surveying-' + SW_VERSION;

/* الملفين اللي بيتحفظوا مع التثبيت - مش أكتر، ومفيش ملفات أيقونات */
const PRECACHE = [
  './index.html',
  './simulator.html',
  './track.html',
  './manifest.json'
];

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    try {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(PRECACHE.map(function (url) {
        /* كل ملف لوحده: لو واحد فشل، التاني يتحفظ والتثبيت يكمل */
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    } catch (e) { /* أي فشل هنا ما بيكسرش المنصة */ }
    try { await self.skipWaiting(); } catch (e) {}
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (k) {
        return k === CACHE_NAME ? null : caches.delete(k);
      }));
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
  })());
});

self.addEventListener('fetch', function (event) {
  const request = event.request;

  /* طلبات GET بس */
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }

  /* أي حاجة مش من نفس الموقع (Firebase / Firestore / googleapis / gstatic
     وأي API تاني) بتسيب المتصفح يتعامل معاها زي ما هي - مش بتتحفظ أبداً */
  if (url.origin !== self.location.origin) return;
  if (/^\/(firestore|identitytoolkit|securetoken|v1\/)/.test(url.pathname)) return;

  /* A download is a navigation request too. The shell test has to look at the path as
     well: anything with a file extension other than .html is a file (the APK, a zip),
     and it must go to the network untouched. Serving the shell for those saved
     index.html under the .apk name, and that file cannot be installed. */
  const looksLikeFile = /\.[a-z0-9]{2,5}$/i.test(url.pathname) && !/\.html?$/i.test(url.pathname);
  const isShell = !looksLikeFile &&
                  (request.mode === 'navigate' ||
                   url.pathname.endsWith('/') ||
                   url.pathname.endsWith('/index.html'));

  /* هيكل المنصة: الشبكة الأول (عشان أي build جديد يظهر فوراً)،
     ولو مفيش نت نرجّع النسخة المحفوظة */
  if (isShell) {
    event.respondWith((async function () {
      try {
        const fresh = await fetch(request, { cache: 'no-store' });
        if (fresh && fresh.ok) {
          try {
            const cache = await caches.open(CACHE_NAME);
            /* بنحفظ كل صفحة بمفتاحها هي — مش بمفتاح index.html */
            cache.put(request, fresh.clone());
          } catch (e) {}
        }
        return fresh;
      } catch (e) {
        const cached = (await caches.match(request)) ||
                       (await caches.match('./index.html')) ||
                       (await caches.match('./'));
        if (cached) return cached;
        return new Response(
          '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
          '<meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<body style="background:#020617;color:#e2e8f0;font-family:system-ui;text-align:center;padding:48px 24px">' +
          '<h1 style="color:#10b981">ME Surveying</h1>' +
          '<p>مفيش اتصال بالإنترنت، والنسخة المحفوظة على الجهاز لسه مش جاهزة.</p>' +
          '<p>اتصل بالنت وافتح المنصة مرة واحدة، وبعدها هتفتح offline.</p></body></html>',
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  /* أي ملف تاني من نفس الموقع (manifest.json مثلاً): الشبكة الأول وبعدين الكاش.
     مفيش أي طلب على ملفات أيقونات، فمفيش أي احتمال يفشل. */
  event.respondWith((async function () {
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok && fresh.type === 'basic') {
        try {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, fresh.clone());
        } catch (e) {}
      }
      return fresh;
    } catch (e) {
      const cached = await caches.match(request);
      if (cached) return cached;
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
