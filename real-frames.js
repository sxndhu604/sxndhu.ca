/* Real Frames — one manageable gallery for sxndhu.ca and the links portal.
   Photos only, from the RESPECT CODE Drive PHOTOS + STILLS folders.
   Curated: good professional frames only; unusual / bad-position shots,
   car-only crops, backs, feet/interior details and near-duplicates skipped.
   No Drive folder link is shown to visitors. To manage: add or remove one
   ID line below (first two IDs are the main pictures shown outside). */
(function () {
  'use strict';
  var PHOTOS = [
    '141sQFqWlEYHogi6m0hPOL3CVsYX5Bvn-', // main — STILLS RESPECT CODE55
    '1pW6UG5T1twm9AJzAYGcAZ4PO1VB6U2tN', // main — PHOTOS DSC00495
    '1AXPNQWCQeQr51LuLBaW8pMdbV2-ucYeh', // PHOTOS DSC00491
    '1PijZhXy1yfjn2EF9yZ-LPT4-KGD30b2P', // PHOTOS DSC00497
    '1vde1-FImDmDvP5c-tZjGLQZNv8MtSmbM', // PHOTOS DSC00501
    '1P5qYSRIoPLDKAMfG3pURUVWF97XM8Tqn', // PHOTOS DSC00508
    '1zCScc1Oy85cvbga1gyCaJNgEh8bVvnjf', // PHOTOS DSC00510
    '1sp4JhfjoYxv69NZ5ysd_1c-YacaUQWLr', // PHOTOS DSC00513
    '1KCQ6Ox4UvWNQab8V9YVYZyoDY2-82j2b', // PHOTOS DSC00517
    '1RDDjXgKdzh5yBHadcgCtjLy8BbD96J-L', // PHOTOS DSC00519
    '1I24beY5pjt7Uhuox5i8Qf90ra5zGMZ_O', // PHOTOS DSC00521
    '1RtcC-9cP7B9EKvxOY8S-NdzYFo6l-uSf', // PHOTOS DSC00534
    '1uxH5oeFLtxgu1yIb5Oc6wRgORC6VwtzB', // PHOTOS DSC00535
    '1pwHC-nROErFcqgp-P-Ipx-zVU5z3B1eJ', // PHOTOS DSC00540
    '1ABRTeOG_get3EQB9VJId0tiUeqReiBPq', // STILLS RESPECT CODE1
    '1jyoIcqmxIEDNJ3-gZuGua8WqZWpN2j6V', // STILLS RESPECT CODE3
    '1UKSB_8W86UTehQ4m7_yFuxbHBDCmhk_u', // STILLS RESPECT CODE14
    '1knUdUvuSlT_It9dFC819_0C7GRhjAtvC', // STILLS RESPECT CODE15
    '1M-xrRigJK6mCkQCUz3nIvu5GQbJkDRQS', // STILLS RESPECT CODE17
    '1N1n4eB9uqLOjTUJzrblwGdxjVR1AdIDM', // STILLS RESPECT CODE18
    '1cNYkUr9f64TaNS473jOlDtNYDod9tY8q', // STILLS RESPECT CODE23
    '18gX87aImCKiAiowqrymkg4Y3bD5iRVv8', // STILLS RESPECT CODE24
    '18ErXrCgd3BoLN0Jd2R2hV-X3qxpY5_wI', // STILLS RESPECT CODE28
    '1YIEYsXQx6h1B1JN3cOYoxvWeSjYscFPz', // STILLS RESPECT CODE31
    '1JnEDpB0gSP16BbAMkdu83L9HH6gTzVZv', // STILLS RESPECT CODE36
    '1gbqlsx8fxp23iRoTIWXgfPh5RDOqrzBJ', // STILLS RESPECT CODE38
    '1Tjszl_6D-30wp2wOU4R-e38NtyiPFF1K', // STILLS RESPECT CODE42
    '1SajSGmitD0sW4vYxOi0ncDncdc9v5hL9', // STILLS RESPECT CODE43
    '1X6hCuQQfEVLPj_lwjx_oIkhukR4_mf0C', // STILLS RESPECT CODE46
    '1sJqZE083Ye4KmHekja7r_ArS3Ml_gdln', // STILLS RESPECT CODE50
    '1xYzNzl8mwQ3-1BkyQ07Z8Sq62ayBHIVt', // STILLS RESPECT CODE53
    '16wY3JW8Da-RWNYJdo1Mrfos20NYjgWV1', // STILLS RESPECT CODE57
    '1QTopG3NPTdx8I-fKgzdiy6YRQBuIiiBL', // STILLS RESPECT CODE63
    '1REZljKrHvdr7iZXM9Kci_w6psPgwQCK9', // STILLS RESPECT CODE66
    '1t_1UvaPZz9F3MgAzR6rId7eaxOizqJ6I', // STILLS RESPECT CODE69
    '1jDovADCDbgFnmQ3Lg_S3FBoXx8xZ_t4-', // STILLS RESPECT CODE74
    '1efa8Hzdg4-farpEdKhhKinu3IgfWz-bb'  // STILLS RESPECT CODE75
  ];
  function src(id, w) { return 'https://lh3.googleusercontent.com/d/' + id + '=w' + w; }
  function css() {
    if (document.getElementById('sx-rf-style')) return;
    var s = document.createElement('style'); s.id = 'sx-rf-style';
    s.textContent =
      '.sx-rf{--gold:#d4a017;--gold2:#e8c766;--ink:#f2f0ea;--muted:#b8b0a0;background:linear-gradient(160deg,#1c1a15,#0d0d0c 70%);border:1px solid rgba(212,160,23,.38);border-radius:18px;padding:22px 18px;color:var(--ink);font-family:inherit;box-shadow:0 18px 44px rgba(0,0,0,.35);max-width:980px;margin:0 auto}' +
      '.sx-rf h2{margin:0;font-size:1.55rem;letter-spacing:.02em;color:var(--ink)}' +
      '.sx-rf .sx-rf-sub{margin:6px 0 16px;color:var(--muted);font-size:.95rem}' +
      '.sx-rf .sx-rf-main{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
      '.sx-rf button.sx-rf-ph{padding:0;border:1px solid rgba(212,160,23,.45);border-radius:14px;overflow:hidden;background:#14120e;cursor:pointer;line-height:0}' +
      '.sx-rf .sx-rf-main img{width:100%;height:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 30%;display:block}' +
      '.sx-rf .sx-rf-folder{margin-top:14px;width:100%;padding:14px 16px;border-radius:999px;border:1px solid var(--gold);background:rgba(212,160,23,.12);color:var(--gold2);font:inherit;font-weight:700;cursor:pointer}' +
      '.sx-rf .sx-rf-folder:hover{background:rgba(212,160,23,.22)}' +
      '.sx-rf .sx-rf-grid{margin-top:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}' +
      '.sx-rf .sx-rf-grid[hidden]{display:none}' +
      '.sx-rf .sx-rf-grid img{width:100%;height:100%;aspect-ratio:4/3;object-fit:cover;object-position:center 25%;display:block}' +
      '@media(min-width:760px){.sx-rf .sx-rf-grid{grid-template-columns:repeat(4,1fr)}.sx-rf{padding:28px}}' +
      '.sx-rf-lb{position:fixed;inset:0;z-index:9999;background:rgba(8,8,7,.94);display:flex;align-items:center;justify-content:center}' +
      '.sx-rf-lb img{max-width:94vw;max-height:88vh;border-radius:12px;border:1px solid rgba(212,160,23,.5)}' +
      '.sx-rf-lb button{position:absolute;background:rgba(20,18,14,.85);color:#e8c766;border:1px solid rgba(212,160,23,.55);border-radius:999px;width:46px;height:46px;font-size:22px;cursor:pointer}' +
      '.sx-rf-lb .sx-rf-x{top:16px;right:16px}.sx-rf-lb .sx-rf-prev{left:12px;top:50%}.sx-rf-lb .sx-rf-next{right:12px;top:50%}' +
      '.sx-rf-lb .sx-rf-count{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:#b8b0a0;font-size:.9rem}';
    document.head.appendChild(s);
  }
  function photoBtn(i, main) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sx-rf-ph';
    b.setAttribute('aria-label', 'Open Real Frames photo ' + (i + 1));
    var img = document.createElement('img');
    img.src = src(PHOTOS[i], main ? 900 : 600);
    img.alt = 'SXNDHU — Real Frames photo ' + (i + 1);
    img.loading = main ? 'eager' : 'lazy'; img.decoding = 'async';
    img.onerror = function () { b.style.display = 'none'; };
    b.appendChild(img);
    b.addEventListener('click', function () { openLb(i); });
    return b;
  }
  var lb = null, cur = 0;
  function openLb(i) {
    cur = i; closeLb();
    lb = document.createElement('div'); lb.className = 'sx-rf-lb';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Real Frames photo viewer');
    lb.innerHTML = '<button class="sx-rf-x" aria-label="Close">×</button>' +
      '<button class="sx-rf-prev" aria-label="Previous photo">‹</button>' +
      '<img alt="SXNDHU — Real Frames">' +
      '<button class="sx-rf-next" aria-label="Next photo">›</button>' +
      '<div class="sx-rf-count"></div>';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), count = lb.querySelector('.sx-rf-count');
    function show() { img.src = src(PHOTOS[cur], 1600); count.textContent = (cur + 1) + ' / ' + PHOTOS.length; }
    function step(d) { cur = (cur + d + PHOTOS.length) % PHOTOS.length; show(); }
    lb.querySelector('.sx-rf-x').addEventListener('click', closeLb);
    lb.querySelector('.sx-rf-prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.sx-rf-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    lb._key = function (e) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', lb._key);
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx; tx = null;
      if (dx > 45) step(-1); else if (dx < -45) step(1);
    }, { passive: true });
    show();
  }
  function closeLb() {
    if (!lb) return;
    document.removeEventListener('keydown', lb._key);
    lb.remove(); lb = null;
  }
  function render(host) {
    css();
    host.innerHTML = '';
    var root = document.createElement('div'); root.className = 'sx-rf';
    var h = document.createElement('h2'); h.textContent = 'Real Frames'; root.appendChild(h);
    var sub = document.createElement('p'); sub.className = 'sx-rf-sub';
    sub.textContent = 'Genuine professional frames — tap a photo to view it full screen.';
    root.appendChild(sub);
    var main = document.createElement('div'); main.className = 'sx-rf-main';
    main.appendChild(photoBtn(0, true)); main.appendChild(photoBtn(1, true));
    root.appendChild(main);
    var grid = document.createElement('div'); grid.className = 'sx-rf-grid'; grid.hidden = true;
    for (var i = 2; i < PHOTOS.length; i++) grid.appendChild(photoBtn(i, false));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'sx-rf-folder'; btn.setAttribute('aria-expanded', 'false');
    function label() {
      btn.textContent = grid.hidden
        ? '📁 Tap to open the folder · ' + (PHOTOS.length - 2) + ' more photos'
        : 'Close the folder';
      btn.setAttribute('aria-expanded', String(!grid.hidden));
    }
    btn.addEventListener('click', function () { grid.hidden = !grid.hidden; label(); });
    label(); root.appendChild(btn); root.appendChild(grid);
    host.appendChild(root);
  }
  function mount() {
    var host = document.querySelector('[data-real-frames]');
    if (host) { render(host); return true; }
    var photos = document.getElementById('photos');
    if (photos) {
      render(photos);
      var nav = document.querySelectorAll('a[href="#photos"]');
      nav.forEach(function (a) { if (/photos/i.test(a.textContent)) a.textContent = 'Real Frames'; });
      return true;
    }
    var gallery = document.querySelector('#sx-frames .sx-grid, .sx-gallery');
    if (gallery) {
      var card = gallery.closest('section') || gallery.parentElement;
      if (card) {
        card.querySelectorAll('h1,h2,h3,p').forEach(function (el) {
          if (/real frames|tap a photo/i.test(el.textContent)) el.style.display = 'none';
        });
      }
      var wrap = document.createElement('div');
      gallery.replaceWith(wrap); render(wrap);
      return true;
    }
    return false;
  }
  function start() {
    if (mount()) return;
    var tries = 0;
    var t = setInterval(function () { if (mount() || ++tries > 40) clearInterval(t); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
