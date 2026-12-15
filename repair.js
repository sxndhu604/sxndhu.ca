/* SXNDHU media repair, 2026-12-15: no white wide YouTube title bar,
   no broken-image boxes, hero photos always visible. */
(function () {
  var FALLBACK = 'assets/opt/img-0ff45a92e1-1100.webp';
  function fixImage(img) {
    if (!img || img.dataset.repairFixed) return;
    img.addEventListener('error', function () {
      if (!img.src.endsWith(FALLBACK)) img.src = FALLBACK;
    });
    if (img.complete && img.naturalWidth === 0 && img.src && !img.src.endsWith(FALLBACK)) {
      img.src = FALLBACK;
    }
    img.dataset.repairFixed = '1';
  }
  function showHeroes() {
    document.querySelectorAll('.hero img.bg,.hero-bg').forEach(function (el) {
      el.style.setProperty('display', 'block', 'important');
      el.style.setProperty('opacity', '1', 'important');
      el.style.setProperty('visibility', 'visible', 'important');
      el.style.setProperty('transform', 'none', 'important');
      el.style.setProperty('filter', 'none', 'important');
      el.style.setProperty('clip-path', 'none', 'important');
      el.style.setProperty('-webkit-mask-image', 'none', 'important');
      el.style.setProperty('mask-image', 'none', 'important');
    });
    document.querySelectorAll('.card,.reveal').forEach(function (el) {
      el.style.setProperty('opacity', '1', 'important');
      el.style.setProperty('transform', 'none', 'important');
    });
  }
  function facade(frame) {
    var src = frame.getAttribute('src') || '';
    var match = src.match(/youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]+)/);
    if (!match || frame.dataset.repairFacade) return;
    if(src.includes('autoplay=1'))return;
    frame.dataset.repairFacade = '1';
    var id = match[1];
    var title = frame.getAttribute('title') || 'Watch on YouTube';
    var button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Play video: ' + title);
    button.style.cssText = 'position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;border-radius:18px;overflow:hidden;background:#000;cursor:pointer';
    var thumb = document.createElement('img');
    thumb.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    thumb.alt = title;
    thumb.loading = 'lazy';
    thumb.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block';
    var play = document.createElement('span');
    play.textContent = '\u25B6';
    play.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:64px;text-shadow:0 4px 24px rgba(0,0,0,.8)';
    var label = document.createElement('span');
    label.textContent = title;
    label.style.cssText = 'position:absolute;left:0;right:0;bottom:0;padding:28px 18px 14px;color:#fff;font:700 18px system-ui,sans-serif;text-align:left;background:linear-gradient(transparent,rgba(0,0,0,.85))';
    button.append(thumb, play, label);
    button.addEventListener('click', function () {
      var player = document.createElement('iframe');
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      player.title = title;
      player.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture';
      player.allowFullscreen = true;
      player.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:18px;background:#000';
      button.replaceWith(player);
    });
    frame.replaceWith(button);
  }
  function repair(root) {
    (root || document).querySelectorAll('img').forEach(fixImage);
    (root || document).querySelectorAll('iframe').forEach(facade);
    showHeroes();
  }
  document.addEventListener('DOMContentLoaded', function () { repair(document); });
  window.addEventListener('load', function () { repair(document); });
  [300, 1000, 2500].forEach(function (ms) {
    setTimeout(function () { repair(document); }, ms);
  });
  new MutationObserver(function () { repair(document); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
