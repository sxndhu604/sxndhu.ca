// Compact merch (2 items) + small transparent final logo, top right.
(function(){var s=document.createElement('style');s.textContent='.sx-logo{display:none!important}.corner-logo{width:46px!important;height:auto!important;background:transparent!important}.mshow{padding:10px 14px!important}.mshow .mgrid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}.mshow .mprod:nth-child(n+3){display:none!important}.mshow .mprod{padding:8px!important}.mshow .mprod img{height:96px!important;width:100%!important;object-fit:cover!important}.mshow .mstores a{padding:9px 4px!important;font-size:12px!important}';(document.head||document.documentElement).appendChild(s);})();
// SXNDHU links portal — manageable updates in one place.
// RULE: Ask permission before updating the Latest Update / latest official song below.
// Real Frames: stills/photos only, no videos and no folder link. To manage it,
// add or remove one photo ID line in PHOTOS below — the gallery updates itself.
const LATEST = { title: 'Respect Code', label: 'Official Video', youtube: '8-kZOkszb1I' };
const PHOTOS = [
  '1afGvIM2MrHGf0qYI8-86GLPE9bldnKX9',
  '11U_6-uENlW60LdFOl74QlBE2oW2heGtk',
  '1rdHOQKqTI_D6APGTQTNIa7tHVIUHafOp',
  '1rgD2y81GiW0j1MNHn4l1o8kPdBaeWkpd',
  '1T6-B5foxBGiUMgo-iqgfeWUeTJ8NilCn',
  '1OuD9j5fFb_ZXHgcYaG0lm1Ozb3IosgKW',
  '1BFoT0S91oaBRRwgHGXy01ceOk2PCTuHG',
  '1UhdU4gCv1gWfuFVZOFXdbwmBz3PubKB3',
  '1XwWJc2W6Vs5UC0OdUBqTlqf16EP54f5t',
  '1gX6hFYZrN2IGd1k0vgEzZFDlXkh9_N-g',
  '1MT4jxa3e9xZnuvNXFqQXfd4i-7HTF_Qp',
  '1gjqvjn0n72AH4Gts3bZqNNMMBSrGpT3-',
  '1-Qf1nx2oSjKrfURhn4NqmeDzc3skGv1i',
  '1wH8GY-Chsav3sF2goRQNdlCxR32r8xsC'
];
(function () {
  var css = `
  .sx-logo{position:absolute;top:10px;right:12px;width:46px;height:46px;object-fit:contain;background:transparent;border-radius:50%;mix-blend-mode:screen;z-index:50}
  .sx-portal{max-width:640px;margin:14px auto;padding:0 14px;box-sizing:border-box}
  .sx-card{background:rgba(255,255,255,.06);border:1px solid rgba(212,175,55,.45);border-radius:18px;padding:14px}
  .sx-kicker{letter-spacing:.18em;text-transform:uppercase;font-size:11px;color:#d4af37;font-weight:800;margin:0 0 6px}
  .sx-title{margin:0 0 10px;font-size:22px;line-height:1.15;color:#fff}
  .sx-video{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}
  .sx-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .sx-watch{display:block;text-align:center;margin-top:10px;padding:11px;border-radius:999px;background:#d4af37;color:#111;font-weight:800;text-decoration:none}
  .sx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .sx-grid button{padding:0;border:0;border-radius:12px;overflow:hidden;background:#111;cursor:pointer}
  .sx-grid img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
  .sx-light{position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:999;display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:16px;box-sizing:border-box}
  .sx-light.open{display:flex}
  .sx-light img{max-width:100%;max-height:78vh;border-radius:14px}
  .sx-light nav{display:flex;gap:10px}
  .sx-light button{padding:10px 18px;border-radius:999px;border:1px solid #d4af37;background:#111;color:#fff;font-weight:700}
  .mshow{padding:10px 14px!important;margin:10px auto!important;max-width:640px;box-sizing:border-box}
  .mshow .mgrid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
  .mshow .mcard:nth-child(n+3){display:none!important}
  .mshow .mcard{padding:8px!important;border-radius:14px!important}
  .mshow .mcard img{height:96px!important;width:100%!important;object-fit:cover!important;border-radius:10px!important}
  .mshow .mname{font-size:13px!important}
  .mshow .mprice,.mshow .mcta{font-size:12px!important}
  .mshow .mstores{display:flex!important;gap:8px!important;margin-top:10px!important}
  .mshow .mstores a{flex:1;padding:9px 4px!important;font-size:12px!important;text-align:center}
  `;
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  var busy = false, idx = 0;
  function img(id, w) { return 'https://lh3.googleusercontent.com/d/' + id + '=w' + w; }
  function cleanup() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (!h || h === '#' || h.indexOf('javascript:') === 0 || h.indexOf('drive.google') > -1) { a.remove(); return; }
      if (/^https?:\/\//.test(h) && a.hostname !== location.hostname) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      if (h.indexOf('http://') === 0) a.href = 'https://' + h.slice(7);
    });
  }
  function ensure() {
    if (busy) return; busy = true;
    try {
      cleanup();
      if (!document.querySelector('.sx-logo')) {
        var logo = document.createElement('img');
        logo.className = 'sx-logo'; logo.alt = 'SXNDHU';
        logo.src = '/assets/opt/sxndhu-logo-256.webp';
        document.body.appendChild(logo);
      }
      var search = document.querySelector('.search');
      var merch = document.querySelector('.mshow');
      if (!document.getElementById('sx-latest')) {
        var s = document.createElement('section');
        s.id = 'sx-latest'; s.className = 'sx-portal';
        s.innerHTML = '<div class="sx-card"><p class="sx-kicker">Latest Update</p>' +
          '<h2 class="sx-title">' + LATEST.title + ' — ' + LATEST.label + '</h2>' +
          '<div class="sx-video"><iframe loading="lazy" allowfullscreen title="' + LATEST.title + ' ' + LATEST.label + '" src="https://www.youtube-nocookie.com/embed/' + LATEST.youtube + '?rel=0"></iframe></div>' +
          '<a class="sx-watch" target="_blank" rel="noopener noreferrer" href="https://youtu.be/' + LATEST.youtube + '">Watch the official video</a></div>';
        if (search && search.parentNode) search.parentNode.insertBefore(s, search.nextSibling);
        else if (merch && merch.parentNode) merch.parentNode.insertBefore(s, merch);
        else document.body.appendChild(s);
      }
      if (!document.getElementById('sx-frames')) {
        var g = document.createElement('section');
        g.id = 'sx-frames'; g.className = 'sx-portal';
        var thumbs = PHOTOS.map(function (id, i) {
          return '<button type="button" data-i="' + i + '" aria-label="Real Frames photo ' + (i + 1) + '"><img loading="lazy" alt="Real Frames" src="' + img(id, 500) + '"></button>';
        }).join('');
        g.innerHTML = '<div class="sx-card"><p class="sx-kicker">Gallery</p><h2 class="sx-title">Real Frames</h2><div class="sx-grid">' + thumbs + '</div></div>';
        var anchor = document.querySelector('.mshow') || document.getElementById('sx-latest');
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(g, anchor.nextSibling);
        else document.body.appendChild(g);
        g.querySelectorAll('button').forEach(function (b) {
          b.addEventListener('click', function () { openLight(+b.getAttribute('data-i')); });
        });
      }
      if (!document.getElementById('sx-light')) {
        var l = document.createElement('div');
        l.id = 'sx-light'; l.className = 'sx-light';
        l.innerHTML = '<img alt="Real Frames"><nav><button type="button" data-a="p">Prev</button><button type="button" data-a="c">Close</button><button type="button" data-a="n">Next</button></nav>';
        document.body.appendChild(l);
        l.addEventListener('click', function (e) {
          var a = e.target.getAttribute && e.target.getAttribute('data-a');
          if (a === 'c' || e.target === l) l.classList.remove('open');
          if (a === 'p') openLight((idx + PHOTOS.length - 1) % PHOTOS.length);
          if (a === 'n') openLight((idx + 1) % PHOTOS.length);
        });
      }
    } finally { busy = false; }
  }
  function openLight(i) {
    idx = i;
    var l = document.getElementById('sx-light'); if (!l) return;
    l.querySelector('img').src = img(PHOTOS[idx], 1400);
    l.classList.add('open');
  }
  function start() {
    ensure();
    new MutationObserver(function () { ensure(); }).observe(document.body, { childList: true, subtree: true });
    var baseline = null;
    function hash(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h; }
    function check() {
      Promise.all([
        fetch(location.pathname + '?live=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.text(); }),
        fetch('/links-portal.js?live=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.text(); })
      ]).then(function (parts) {
        var h = hash(parts[0]) + ':' + hash(parts[1]);
        var typing = document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
        if (baseline && h !== baseline && !typing) { location.reload(); return; }
        baseline = h;
      }).catch(function () {});
    }
    setTimeout(check, 4000);
    setInterval(check, 45000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    window.addEventListener('focus', check);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
