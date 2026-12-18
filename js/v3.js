/* NAPPÉ v3. English lives in the HTML; Italian here. */
(() => {
  const IT = {
    'title': 'NAPPÉ — Quattro cosmetici a forma di dolce',
    'description': 'NAPPÉ è una linea beauty concept: una crema viso, un gloss, un profumo e un blush, ognuno a forma di dolce e posato sulla sua glassa.',
    'skip': 'Vai ai quattro prodotti', 'nav': 'Principale', 'nav.four': 'I quattro', 'nav.matter': 'Materia', 'nav.shop': 'Shop',
    'hero.lede': 'Quattro cosmetici a forma di dolce', 'hero.cta': 'Guarda i quattro',
    'hero.alt': 'I quattro prodotti NAPPÉ su una base ovale bassa coperta di glassa a specchio rosa, su un set color cacao',
    'four.title': 'I quattro', 'four.index': 'Prodotti', 'open': 'Apri',
    'matter.title': 'La materia, da vicino', 'matter.index': 'Texture',
    'm1.w': 'Montata', 'm1.l': 'Pistachio, una texture montata come una ganache, mai pesante', 'm1.alt': 'Una stesura di crema verde pistacchio chiaro con una morbida punta arricciata',
    'm2.w': 'Specchio', 'm2.l': 'Raspberry, un gloss che asciuga con un finish a specchio', 'm2.alt': 'Una stesura bagnata di gloss rosso lampone con riflessi a specchio',
    'm3.w': 'Ambra', 'm3.l': 'Caramel, caldo e avvolgente', 'm3.alt': 'Una goccia densa color ambra che si allunga da un filo lucido',
    'm4.w': 'Polvere', 'm4.l': 'Confetto, una polvere impalpabile che si sfuma con un tocco', 'm4.alt': 'Polvere rosa chiaro finissima che cade su un piccolo mucchio',
    'counter.title': 'Quattro dolci da indossare', 'k1': 'Crema viso', 'k2': 'Gloss labbra', 'k4': 'Blush compatto',
    'add': 'Aggiungi', 'added': 'Nella borsa', 'bag.empty': 'La tua borsa è vuota', 'bag.one': '1 prodotto nella borsa', 'bag.n': '{n} prodotti nella borsa',
    'demo': 'Shop dimostrativo: NAPPÉ è un concept, non si vende nulla.',
    'foot.concept': 'Una linea beauty concept. Prodotti e set sono render 3D costruiti su design generati con IA; le texture sono immagini IA. Non si vende nulla.', 'foot.top': 'Torna su',
  };
  const P = [
    { k: 'pistachio', name: 'Pistachio', set: '#acaf9a', tone: 'dark', fy: .5,
      kind: ['Face cream', 'Crema viso'],
      text: ['Dense in the jar, it whips like a ganache and melts into a light veil on the skin.', 'Densa nel vasetto, si monta come una ganache e si scioglie sulla pelle in un velo leggero.'],
      alt: ['The Pistachio face cream jar, shaped like a split pistachio macaron, on a plinth of sage-green mirror glaze', 'Il vasetto di crema Pistachio, a forma di macaron al pistacchio aperto, su una base di glassa a specchio verde salvia'] },
    { k: 'raspberry', name: 'Raspberry', set: '#a5585f', tone: 'light', fy: .48,
      kind: ['Lip gloss', 'Gloss labbra'],
      text: ['A glossy ribbon that glides like warm glaze and sets into full colour.', 'Un nastro lucido che scivola come glassa calda e si ferma in un colore pieno.'],
      alt: ['The Raspberry lip gloss, a clear bottle with a charlotte cap topped by a raspberry, on a plinth of raspberry-red mirror glaze', 'Il gloss Raspberry, flacone trasparente con tappo a charlotte e un lampone in cima, su una base di glassa a specchio rosso lampone'] },
    { k: 'caramel', name: 'Caramel', set: '#c1a189', tone: 'dark', fy: .5,
      kind: ['Eau de parfum', 'Eau de parfum'],
      text: ['An amber mist of cooked sugar and clouds of cotton candy that stays warm on the skin.', 'Una nebbia ambrata che sa di zucchero cotto e nuvole di zucchero filato, poi resta calda sulla pelle.'],
      alt: ['The Caramel eau de parfum, a fluted amber bottle shaped like a kugelhopf, on a plinth of caramel glaze', "L'eau de parfum Caramel, flacone ambrato scanalato a forma di kugelhopf, su una base di glassa al caramello"] },
    { k: 'confetto', name: 'Confetto', set: '#c8bdb4', tone: 'dark', fy: .5,
      kind: ['Compact blush', 'Blush compatto'],
      text: ['A pink powder that settles like icing sugar and leaves the colour of sugared almonds on the cheeks.', 'Una polvere rosa che si posa come zucchero a velo e lascia sulle guance il colore dei confetti.'],
      alt: ['The Confetto compact blush, open, its gold lid raised behind the pink powder embossed with an almond, on a plinth of pale pink glaze', 'Il blush compatto Confetto, aperto, con il coperchio dorato alzato dietro la polvere rosa con una mandorla in rilievo, su una base di glassa rosa pallido'] },
  ];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = localStorage.getItem('nappe-lang') || (navigator.language || 'en').slice(0, 2);
  if (lang !== 'it') lang = 'en';
  const L = () => (lang === 'it' ? 1 : 0);
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(e => { EN[e.dataset.i18n] = e.textContent; });
  document.querySelectorAll('[data-i18n-alt]').forEach(e => { EN[e.dataset.i18nAlt] = e.alt; });
  document.querySelectorAll('[data-i18n-label]').forEach(e => { EN[e.dataset.i18nLabel] = e.getAttribute('aria-label'); });
  EN.description = document.querySelector('meta[name=description]').content;
  Object.assign(EN, { open: 'Open', added: 'In your bag', 'bag.one': '1 product in your bag', 'bag.n': '{n} products in your bag' });
  const extra = document.getElementById('it'); if (extra) Object.assign(IT, JSON.parse(extra.textContent));
  const t = key => (lang === 'it' ? IT[key] : EN[key]) ?? EN[key];

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-alt]').forEach(e => { e.alt = t(e.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-label]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nLabel)); });
    document.title = t('title');
    document.querySelector('meta[name=description]').content = t('description');
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (four) fill(cur, false); bagUI();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem('nappe-lang', lang); applyLang();
  }));

  /* clips: play once and hold the last frame; reduced motion, no video support or a stall show the still instead */
  function clip(v, onLand, landAt = 1900) {
    const box = v.closest('.hero, .stage');
    const run = v.run = (v.run || 0) + 1; /* a newer call wins: older listeners and timers do nothing */
    let landed = false;
    const land = () => { if (!landed && v.run === run) { landed = true; onLand && onLand(); } };
    const still = () => { if (v.run !== run) return; v.classList.remove('play'); box.classList.add('still', 'lit'); land(); };
    if (reduce || !v.canPlayType('video/mp4')) return still();
    box.classList.remove('still'); v.classList.remove('play');
    v.onplaying = () => { if (v.run !== run) return; v.onplaying = null; v.classList.add('play'); box.classList.add('lit'); setTimeout(land, landAt); };
    v.onerror = still;
    v.src = v.dataset.src;
    v.play().catch(still);
    setTimeout(() => { if (v.run === run && !v.classList.contains('play')) { v.pause(); still(); } }, 6000);
  }
  const pp = document.querySelector('.pp');
  if (pp) clip(pp.querySelector('.clip'), () => pp.classList.add('done'));
  /* lines and pictures further down rise once when they come into view */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .3 });
  document.querySelectorAll('.rv:not(.pp-copy .rv), .rv-img').forEach(el => rio.observe(el));

  /* hero: the clip plays once; on its last frame the product layer goes over it and the word rises from behind the plinth */
  const hero = document.querySelector('.hero:not(.pp-stage)');
  if (hero) {
    const hv = hero.querySelector('.clip');
    const lp = hero.querySelector('.l-prod');
    lp.decode().catch(() => {}).then(() => clip(hv, () => hero.classList.add('go'), 4950));
  }

  /* the four */
  const four = document.querySelector('.four');
  const stage = four?.querySelector('.stage');
  const iFinal = stage?.querySelector('.l-final');
  const vid = stage?.querySelector('.clip');
  const card = four?.querySelector('.card');
  const btns = four ? [...four.querySelectorAll('.index button')] : [];
  let cur = 0, busy = false, seen = false;
  /* the other three scenes load once the hero has played, not before */
  if (four) addEventListener('load', () => setTimeout(() => P.forEach(p => { const i = new Image(); i.src = `assets/v3/${p.k}.webp`; }), 2500));

  function fill(i, withImages = true) {
    const p = P[i];
    if (withImages) {
      iFinal.src = `assets/v3/${p.k}.webp`; vid.dataset.src = `assets/v3/${p.k}.mp4`;
      four.style.setProperty('--set', p.set); four.style.setProperty('--mfy', p.fy); four.dataset.tone = p.tone; if (p.k === 'raspberry') four.dataset.scrim = ''; else delete four.dataset.scrim; stage.dataset.k = p.k;
    }
    iFinal.alt = p.alt[L()];
    card.querySelector('.cur').textContent = `N°${i + 1}`;
    card.querySelector('.name').textContent = p.name;
    card.querySelector('.kind').textContent = p.kind[L()];
    card.querySelector('.text').textContent = p.text[L()];
    const more = card.querySelector('.more');
    more.href = `${p.k}.html`; more.querySelector('span').textContent = `${t('open')} ${p.name}`;
    btns.forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function show(i) {
    if (busy || i === cur) return;
    busy = true; cur = i;
    if (!reduce) { stage.classList.add('out'); card.classList.add('swap'); await wait(450); }
    fill(i); stage.classList.remove('out', 'still');
    await new Promise(r => clip(vid, r));
    card.classList.remove('swap'); ink();
    await wait(reduce ? 0 : 900); busy = false;
  }
  if (four) {
  btns.forEach((b, j) => b.addEventListener('click', () => show(j)));
  four.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show((cur + 1) % 4);
    if (e.key === 'ArrowLeft') show((cur + 3) % 4);
  });
  fill(0); card.classList.add('swap');
  new IntersectionObserver((es, ob) => es.forEach(e => {
    if (e.isIntersecting && !seen) {
      seen = true; ob.disconnect(); busy = true;
      clip(vid, () => { card.classList.remove('swap'); busy = false; });
    }
  }), { threshold: 0.35 }).observe(stage);
  }
  /* header ink follows what is under it */
  const top = document.querySelector('.top');
  const ink = () => {
    const sec = document.elementsFromPoint(innerWidth / 2, 30).map(e => e.closest('[data-tone], section')).find(Boolean);
    top.classList.toggle('on-light', !!sec && (sec.dataset.ink || sec.dataset.tone) === 'dark');
  };
  addEventListener('scroll', ink, { passive: true }); addEventListener('resize', ink);
  /* matter: plays once when reached, 2.5 s per texture with a 1 s dissolve from the dark; stops for good once a control is used */
  const matter = document.querySelector('.matter');
  if (matter) {
  const slides = [...matter.querySelectorAll('.m-slides li')];
  const mb = [...matter.querySelectorAll('.m-index button')];
  let mi = 0, mt = 0, paused = false;
  const mshow = i => {
    mi = i; slides.forEach((s, j) => s.classList.toggle('on', j === i));
    mb.forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
    matter.dataset.ink = slides[i].dataset.tone; ink();
  };
  const step = () => { clearTimeout(mt); if (mi < slides.length - 1) mt = setTimeout(() => { if (!paused) { mshow(mi + 1); step(); } }, 3500); };
  mb.forEach((b, j) => b.addEventListener('click', () => { mshow(j); paused = true; clearTimeout(mt); }));
  matter.querySelector('.m-index').addEventListener('focusin', () => { paused = true; clearTimeout(mt); });
  mshow(0);
  if (!reduce) new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { ob.disconnect(); step(); } }), { threshold: .5 }).observe(matter);
  }

  /* demo bag */
  let bag = []; try { bag = JSON.parse(localStorage.getItem('nappe-bag') || '[]'); } catch (e) {}
  const shop = document.querySelector('.top nav a[href$="#counter"]');
  function bagUI() {
    document.querySelectorAll('.add').forEach(b => {
      const on = bag.includes(b.closest('[data-k]').dataset.k);
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? t('added') : t('add');
    });
    const n = bag.length;
    const bc = document.querySelector('.bag-count'); if (bc) bc.textContent = n === 0 ? t('bag.empty') : n === 1 ? t('bag.one') : t('bag.n').replace('{n}', n);
    shop.textContent = t('nav.shop') + (n ? ` (${n})` : '');
  }
  document.querySelectorAll('.add').forEach(b => b.addEventListener('click', () => {
    const k = b.closest('[data-k]').dataset.k;
    bag = bag.includes(k) ? bag.filter(x => x !== k) : [...bag, k];
    localStorage.setItem('nappe-bag', JSON.stringify(bag)); bagUI();
  }));
  applyLang(); ink();
})();
