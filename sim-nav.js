/* ============================================================================
   ME Surveying · رابط معمل الأجهزة
   ملف صغير بيضيف زرار «معمل الأجهزة» في شريط الأقسام وفي قايمة الموبايل.
   مش بيلمس أي حاجة موجودة — بيضيف زرار واحد بس في الآخر.

   التركيب: سطر واحد قبل </body> في index.html:
       <script src="sim-nav.js" defer></script>
   لو مش عايز تضيفه، المعمل شغال عادي على simulator.html لوحده.
   ============================================================================ */
(function () {
  'use strict';
  var LINKS = [
    { href: 'track.html', label: 'المسار التعليمي', icon: '📐' },
    { href: 'simulator.html', label: 'معمل الأجهزة', icon: '🎛️' }
  ];
  var HREF = 'simulator.html';
  var LABEL = 'معمل الأجهزة';
  var ICON = '🎛️';
  var CLS = 'tab-btn whitespace-nowrap px-3.5 py-2 rounded-xl transition flex items-center gap-2 ' +
            'text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 hover:bg-emerald-500 hover:text-slate-950';

  function alreadyThere(root, href) {
    return root.querySelectorAll('a[href="' + href + '"]').length > 0;
  }

  /* شريط الأقسام في الكمبيوتر */
  function addToTabNav() {
    var nav = document.getElementById('mainTabNav');
    if (!nav) return;
    LINKS.forEach(function (L) {
      if (alreadyThere(nav, L.href)) return;
      var a = document.createElement('a');
      a.href = L.href;
      a.className = CLS;
      a.setAttribute('data-gm-lab-link', '1');
      a.innerHTML = '<span>' + L.icon + '</span><span>' + L.label + '</span>';
      nav.appendChild(a);
    });
  }

  /* قايمة الموبايل — بتتبني بالجافاسكريبت، فبنستنى محتواها */
  function addToMobileList() {
    var list = document.getElementById('mobileNavList');
    if (!list || !list.children.length) return;
    LINKS.slice().reverse().forEach(function (L) {
      if (alreadyThere(list, L.href)) return;
      var a = document.createElement('a');
      a.href = L.href;
      a.setAttribute('data-gm-lab-link', '1');
      a.style.cssText = 'display:flex;align-items:center;gap:8px;padding:11px 12px;border-radius:12px;' +
        'background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.45);color:#6ee7b7;' +
        'font-size:13px;font-weight:800;text-decoration:none;margin-bottom:6px';
      a.innerHTML = '<span>' + L.icon + '</span><span>' + L.label + '</span>';
      list.insertBefore(a, list.firstChild);
    });
  }

  function boot() {
    try { addToTabNav(); } catch (e) {}
    try { addToMobileList(); } catch (e) {}
    try {
      var list = document.getElementById('mobileNavList');
      if (list && window.MutationObserver) {
        var mo = new MutationObserver(function () {
          try { addToMobileList(); } catch (e) {}
        });
        mo.observe(list, { childList: true });
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
  /* احتياط: بعض نسخ المنصة بتبني الشريط متأخر */
  setTimeout(boot, 1200);
})();
