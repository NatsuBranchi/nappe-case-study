/* NAPPÉ — vanilla, no dependencies (D-56). SPEC §8, §12. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var wide = matchMedia('(min-width: 900px)');
  var FRAMES = 81;
  var EASE = 'cubic-bezier(.16,1,.3,1)';

  /* ---------- language (D-08, D-57) ---------- */
  var dict = window.NAPPE_I18N || { it: {}, en: {} };
  var en = {};                       // English read once from the HTML
  var lang = 'en';
  var bindings = [
    ['[data-i18n]', 'data-i18n', function (el, v) { el.textContent = v; }, function (el) { return el.textContent; }],
    ['[data-i18n-alt]', 'data-i18n-alt', function (el, v) { el.alt = v; }, function (el) { return el.alt; }],
    ['[data-i18n-label]', 'data-i18n-label', function (el, v) { el.setAttribute('aria-label', v); }, function (el) { return el.getAttribute('aria-label'); }],
    ['[data-i18n-content]', 'data-i18n-content', function (el, v) { el.content = v; }, function (el) { return el.content; }],
    ['[data-i18n-html]', 'data-i18n-html', function (el, v) { el.innerHTML = v; }, function (el) { return el.innerHTML; }]   // trusted strings from i18n.js only
  ];
  bindings.forEach(function (b) { $$(b[0]).forEach(function (el) { var k = el.getAttribute(b[1]); if (!(k in en)) en[k] = b[3](el); }); });
  function t(key) { return (dict[lang] && dict[lang][key]) || en[key] || dict.en[key] || ''; }
  function setLang(l, save) {
    lang = l === 'it' ? 'it' : 'en';
    root.lang = lang;
    bindings.forEach(function (b) { $$(b[0]).forEach(function (el) { var v = t(el.getAttribute(b[1])); if (v) b[2](el, v); }); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-current', String(b.dataset.lang === lang)); });
    updateCount();
    if (save) { try { localStorage.setItem('nappe-lang', lang); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem('nappe-lang'); } catch (e) {}
  var startLang = saved || ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
  $('.lang').hidden = false;
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang, true); }); });

  /* ---------- menu ---------- */
  var menuBtn = $('.menu-btn'), menu = $('#menu');
  menuBtn.hidden = false;
  function setMenu(open, focusBtn) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) { var a = $('a', menu); if (a) a.focus(); }
    else if (focusBtn) menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false, true); });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== menuBtn) setMenu(false);
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- vitrine ---------- */
  var shelf = $('.shelf');
  var products = {};
  $$('.closed').forEach(function (a) {
    var b = document.createElement('button');       // links become buttons with JS (SPEC §11)
    b.type = 'button';
    b.className = a.className;
    b.dataset.product = a.dataset.product;
    while (a.firstChild) b.appendChild(a.firstChild);
    a.replaceWith(b);
    var id = b.dataset.product, sec = document.getElementById(id);
    products[id] = { id: id, button: b, section: sec, home: sec.parentNode, next: sec.nextSibling, frames: null, ready: false, opened: false };
    b.addEventListener('click', function () { if (order.indexOf(id) === active) open(id, b); else turnTo(order.indexOf(id)); });
    var soon = function () { setTimeout(function () { preload(id); }, 60); };   // off the input frame (INP)
    b.addEventListener('pointerenter', soon);
    b.addEventListener('focus', soon);
  });
  var order = Object.keys(products);

  /* ---------- carousel (D-60): one product in front, the other three behind on an oval ring ---------- */
  var vitrine = $('.vitrine'), lis = $$('.shelf > li'), active = 0;
  var live = document.createElement('p'); live.className = 'sr-only'; live.setAttribute('aria-live', 'polite'); vitrine.appendChild(live);
  vitrine.classList.add('ring');
  function layout() {
    // D-62: the front product stands centred; the other three are scattered in the space around it at different depths
    var W = innerWidth, H = shelf.offsetHeight || 500, phone = W < 600;
    var slots = [                                 // x, y (px from the front product's base), scale, rotation, depth
      [0, 0, 1, 0, 0],
      [W * (phone ? .27 : .27), -H * (phone ? .5 : .16), phone ? .42 : .52, 7, .5],
      [W * (phone ? .16 : .13), -H * (phone ? .76 : .52), phone ? .3 : .34, -11, 1],
      [-W * (phone ? .27 : .25), -H * (phone ? .52 : .22), phone ? .4 : .44, -7, .7]
    ];
    lis.forEach(function (li, i) {
      var r = ((i - active) % 4 + 4) % 4, t = slots[r];
      li.style.transform = 'translateX(-50%) translate(' + t[0].toFixed(1) + 'px,' + t[1].toFixed(1) + 'px) scale(' + t[2] + ') rotate(' + t[3] + 'deg)';
      li.style.zIndex = String([30, 20, 10, 15][r]);
      li.classList.toggle('front', r === 0);
      li.style.setProperty('--depth', t[4]);
      li.style.setProperty('--i', r);
    });
  }
  /* menu card (D-61): the carte selects the front product; its ingredients follow it */
  var picks = $$('.carte a').map(function (a) {
    var b = document.createElement('button'); b.type = 'button'; b.dataset.pick = a.dataset.pick;
    while (a.firstChild) b.appendChild(a.firstChild); a.replaceWith(b);
    b.addEventListener('click', function () { turnTo(+b.dataset.pick); });
    return b;
  });
  var ings = $('.deco .ings');
  var ING = { pistachio: 'pistachio', raspberry: 'raspberry', caramel: 'caramel', confetto: 'almond' };
  // x %, y %, width px, blur px, (unused), rotation deg: far ones small and soft, mid ones sharp; all still (unslop, D-63)
  var SPOTS = [[-30, 12, 64, 3, .2, -20], [24, 6, 84, 2, .25, 25], [36, 30, 58, 4, .2, 40], [-26, 46, 104, 0, .45, 10],
               [22, 52, 112, 0, .45, -35]];   // unslop: the two large blurred near ones (blobs over the arrows) removed
  function dress() {
    var id = order[active], kind = ING[id];
    picks.forEach(function (b, i) { b.setAttribute('aria-current', String(i === active)); });
    ings.innerHTML = SPOTS.map(function (t, i) {
      return '<img src="assets/img/ing/' + kind + '-' + (i % 6 + 1) + '.webp" alt="" width="' + t[2] + '" height="' + t[2] + '" style="--x:' + t[0] + '%;--y:' + t[1] + '%;--w:' + t[2] + 'px;--b:' + t[3] + 'px;--d:' + t[4] + ';--r:' + t[5] + 'deg;--i:' + i + '">';
    }).join('');
  }
  function turnTo(i) {
    active = ((i % 4) + 4) % 4;
    layout(); dress();
    var b = products[order[active]].button;
    live.textContent = b.querySelector('.tag').textContent;
    if (lis.some(function (li) { return li.contains(document.activeElement); })) b.focus({ preventScroll: true });
    preload(order[active]);
  }
  shelf.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    turnTo(active + (e.key === 'ArrowRight' ? 1 : -1)); e.preventDefault();
  });
  var nav = $('.shelf-nav'), prev = $('.shelf-prev'), next = $('.shelf-next');
  nav.hidden = false;
  prev.addEventListener('click', function () { turnTo(active - 1); });
  next.addEventListener('click', function () { turnTo(active + 1); });
  var sx = null;   // swipe / drag
  shelf.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  addEventListener('pointerup', function (e) {
    if (sx === null) return; var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { turnTo(active + (dx < 0 ? 1 : -1)); shelf.dataset.dragged = '1'; setTimeout(function () { delete shelf.dataset.dragged; }, 0); }
  });
  shelf.addEventListener('click', function (e) { if (shelf.dataset.dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
  addEventListener('resize', layout);
  layout();
  dress();

  $$('[data-open]', menu).forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); var p = products[a.dataset.open]; open(p.id, p.button); });
  });

  /* ---------- frames (D-56 Q120: load on hover/focus/click, only where the scrub runs) ---------- */
  function scrubMode() { return wide.matches && !reduce.matches; }
  function preload(id) {
    var p = products[id];
    stillImg(p, 'closed').loading = 'eager';
    if (p.frames || !scrubMode()) return;
    var base = p.section.dataset.frames, left = FRAMES, failed = false;
    p.frames = [];
    for (var i = 1; i <= FRAMES; i++) {
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () { if (--left === 0 && !failed) { p.ready = true; if (current === p) draw(true); } };
      img.onerror = function () { failed = true; p.failed = true; if (current === p) fallBackToStills(); };
      img.src = base + 'f_' + String(i).padStart(3, '0') + '.webp';
      p.frames.push(img);
    }
  }

  /* ---------- scene ---------- */
  var scene = $('.scene'), stage = $('.stage', scene), canvas = $('canvas', scene), ctx = canvas.getContext('2d');
  var closeBtn = $('.close', scene), track = $('.scene-track', scene), hint = $('.hint', scene);
  var current = null, opener = null, playhead = 1, target = 1, raf = 0, drawn = 0;

  function rect(el) { return el.getBoundingClientRect(); }
  /* M-02 / M-06 (D-59): the cut-out product flies between its vitrine place and the middle of the scene frame,
     where it dissolves into the frame (the frame shows the clip's own product, so a short cross-fade joins them) */
  function landing(frame, tile) {
    var h = frame.height * 0.6, w = h * tile.width / tile.height;
    return { left: frame.left + (frame.width - w) / 2, top: frame.top + frame.height * 0.36, width: w, height: h };
  }
  function fly(src, tile, frame, reverse, done) {
    if (reduce.matches || !tile.width || !frame.width) { done(); return; }
    var to = landing(frame, tile), img = new Image();
    img.src = src; img.alt = '';
    img.style.cssText = 'position:fixed;margin:0;z-index:30;pointer-events:none;transform-origin:0 0;max-width:none;left:' + to.left + 'px;top:' + to.top + 'px;width:' + to.width + 'px;height:' + to.height + 'px';
    (reverse ? document.body : scene).appendChild(img);
    var k = tile.height / to.height;
    var a = { transform: 'translate(' + (tile.left - to.left) + 'px,' + (tile.top - to.top) + 'px) scale(' + k + ')', opacity: 1 };
    var b = { transform: 'none', opacity: 1 }, c = { transform: 'none', opacity: 0 };
    var frames = reverse ? [c, Object.assign({}, b, { offset: .25 }), a] : [a, Object.assign({}, b, { offset: .7 }), c];
    var anim = img.animate(frames, { duration: reverse ? 420 : 650, easing: reverse ? 'cubic-bezier(.7,0,.84,0)' : EASE, fill: 'forwards' });
    anim.onfinish = function () { done(); requestAnimationFrame(function () { img.remove(); }); };
  }
  function reveal(el) {   // the scene frame fades in under the landing product
    if (reduce.matches) return;
    el.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: 650, easing: 'linear' });
  }

  function stillImg(p, which) { return $('.still-' + which + ' img', p.section); }

  function open(id, from) {
    var p = products[id];
    if (current) return;
    current = p; opener = from;
    var scrub = scrubMode() && !p.failed;
    if (scrub) preload(id);
    scene.classList.toggle('scrub', scrub);
    scene.classList.remove('shown', 'frozen', 'closing');
    (scrub ? stage : scene).appendChild(p.section);
    scene.setAttribute('aria-labelledby', id + '-name');
    scene.style.setProperty('--hi', p.section.style.getPropertyValue('--hi'));
    scene.style.setProperty('--lo', p.section.style.getPropertyValue('--lo'));
    canvas.setAttribute('aria-label', stillImg(p, 'open').alt);
    var tile = $('img', from), tileRect = rect(tile);
    var others = $$('.shelf > li').filter(function (li) { return !li.contains(from); });
    others.forEach(function (li) { li.animate([{ opacity: getComputedStyle(li).opacity }, { opacity: 0 }], { duration: reduce.matches ? 200 : 450, easing: EASE }); });
    scene.showModal();
    scene.scrollTop = 0;
    closeBtn.focus();
    var cut = tile.currentSrc || tile.src;
    var pic = $('picture', from); pic.style.visibility = 'hidden';
    var back = function () { pic.style.visibility = ''; };
    if (scrub) {
      playhead = target = 1; drawn = 0;
      paintClosed(p);
      reveal(canvas);
      fly(cut, tileRect, rect(canvas), false, back);
      loop();
    } else {
      var still = $('.still-closed', p.section);
      reveal(still);
      fly(cut, tileRect, rect(still), false, function () {
        back();
        requestAnimationFrame(function () { scene.classList.add('shown'); });
      });
    }
  }

  function paintClosed(p) {
    var img = stillImg(p, 'closed');
    var go = function () { if (current === p && !p.ready) ctx.drawImage(img, 0, 0, canvas.width, canvas.height); };
    if (img.complete && img.naturalWidth) go(); else { img.loading = 'eager'; img.addEventListener('load', go, { once: true }); }
  }

  function progress() {
    var max = track.offsetHeight - scene.clientHeight;
    return max > 0 ? Math.min(1, Math.max(0, scene.scrollTop / max)) : 0;
  }
  function draw(force) {
    var f = Math.round(playhead);
    if (current && current.ready && (force || f !== drawn)) {
      ctx.drawImage(current.frames[f - 1], 0, 0, canvas.width, canvas.height);
      drawn = f;
      canvas.dataset.frame = f;
    }
    scene.classList.toggle('frozen', f >= FRAMES && current && current.ready);
  }
  function loop() {
    cancelAnimationFrame(raf);
    (function tick() {
      if (!current || !scene.classList.contains('scrub')) return;
      target = 1 + progress() * (FRAMES - 1);
      var now = performance.now(), dt = Math.min(100, now - (tick.t || now)); tick.t = now;
      playhead += (target - playhead) * (1 - Math.exp(-dt / 90));   // eased playhead (M-03), same feel at any frame rate
      if (Math.abs(target - playhead) < 0.02) playhead = target;
      draw(false);
      raf = requestAnimationFrame(tick);
    })();
  }
  function fallBackToStills() {
    if (!current) return;
    cancelAnimationFrame(raf);
    scene.classList.remove('scrub', 'frozen');
    scene.appendChild(current.section);
    canvas.style.visibility = '';
    requestAnimationFrame(function () { scene.classList.add('shown'); });
  }

  function requestClose() {
    if (!current || scene.classList.contains('closing')) return;
    var frame = rect(scene.classList.contains('scrub') ? canvas : $('.still-open', current.section));
    var tile = $('img', opener);
    if (reduce.matches) { scene.classList.add('closing'); setTimeout(function () { scene.close(); }, 200); return; }
    var tileRect = rect(tile), o = $('picture', opener);
    o.style.visibility = 'hidden';
    scene.close();
    fly(tile.currentSrc || tile.src, tileRect, frame, true, function () { o.style.visibility = ''; });
  }
  closeBtn.addEventListener('click', requestClose);
  scene.addEventListener('cancel', function (e) { e.preventDefault(); requestClose(); });
  scene.addEventListener('close', function () {
    var p = current;
    if (!p) return;
    cancelAnimationFrame(raf);
    p.home.insertBefore(p.section, p.next);
    scene.classList.remove('scrub', 'shown', 'frozen', 'closing');
    delete canvas.dataset.frame;
    current = null;
    markOpened(p);
    // T-19: focus comes back without the lift and glow (a heavy repaint on the first close); the outline stays
    var o = opener; o.classList.add('settle');
    o.addEventListener('blur', function () { o.classList.remove('settle'); }, { once: true });
    o.focus();
  });

  /* ---------- finale (D-30) ---------- */
  var finale = $('.finale'), lock = $('.finale-lock'), count = $('.finale-count');
  finale.classList.add('locked');
  lock.hidden = false;
  function opened() { return order.filter(function (id) { return products[id].opened; }).length; }
  function updateCount() { if (count) count.textContent = t('fin.locked').replace('{n}', opened()); }
  function revealFinale() {   // T-12: was reveal(), which overrode the scene fade reveal(el) above
    if (!finale.classList.contains('locked')) return;
    finale.classList.remove('locked');
    finale.classList.add('revealed');
    lock.hidden = true;
  }
  function markOpened(p) {
    if (!p.opened) { p.opened = true; $('.opened-mark', p.button).hidden = false; }
    updateCount();
    if (opened() === order.length) revealFinale();
  }
  $('.finale-unlock').addEventListener('click', function () { revealFinale(); finale.focus(); });


  setLang(startLang, false);
})();
