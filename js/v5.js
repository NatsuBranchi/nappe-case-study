/* NAPPÉ v5. English lives in the HTML; Italian here. */
(() => {
  const IT = {
    'title': 'NAPPÉ — Quattro cosmetici a forma di dolce',
    'description': 'NAPPÉ è una linea beauty concept: una crema viso, un gloss, un profumo e un blush, ognuno a forma di dolce e glassato come quello vero.',
    'skip': 'Vai alla collezione', 'nav': 'Principale', 'nav.collection': 'La collezione', 'nav.shop': 'Borsa',
    'hero.lede': 'Quattro cosmetici a forma di dolce, glassati come quelli veri.', 'hero.cta': 'Guarda la collezione',
    'hero.alt': 'NAPPÉ in rilievo di glassa rosa su un muro color lampone scuro; i quattro prodotti sulla mensola glassata davanti',
    'collection.title': 'La collezione',
    'collection.alt': 'I quattro prodotti NAPPÉ su carta velina rosa in una scatola da pasticceria aperta, il coperchio dietro con NAPPÉ in oro a caldo',
    'k1': 'Crema viso', 'k2': 'Gloss labbra', 'k4': 'Blush compatto', 'open': 'Apri',
    'pistachio.text': 'Densa nel vasetto, si monta come una ganache e si scioglie sulla pelle in un velo leggero.',
    'pistachio.t1': 'Texture montata, mai pesante', 'pistachio.t2': 'Ispirata al verde del pistacchio', 'pistachio.t3': 'Si prende con le dita, come una crema pasticcera',
    'pistachio.alt': 'Il vasetto di crema Pistachio, a forma di macaron al pistacchio, in cima a una torre di tre macaron, su un set verde salvia',
    'raspberry.text': 'Un nastro lucido che scivola come glassa calda e si ferma in un colore pieno.',
    'raspberry.t1': 'Finish a specchio', 'raspberry.t2': 'Il rosso profondo del lampone', 'raspberry.t3': 'Applicatore morbido, un solo gesto',
    'raspberry.alt': 'Il gloss Raspberry, flacone trasparente con tappo a charlotte e un lampone in cima, su una piccola crostata glassata al lampone in una lama di luce',
    'caramel.text': 'Una nebbia ambrata che sa di zucchero cotto e nuvole di zucchero filato, poi resta calda sulla pelle.',
    'caramel.t1': 'Note di caramello e zucchero filato', 'caramel.t2': 'Ambrato, avvolgente', 'caramel.t3': 'Una nuvola, poi un ricordo',
    'caramel.alt': "L'eau de parfum Caramel, flacone ambrato scanalato a forma di kugelhopf, su un'alzatina di vetro ambra, la campana di vetro sollevata",
    'confetto.text': 'Una polvere rosa che si posa come zucchero a velo e lascia sulle guance il colore dei confetti.',
    'confetto.t1': 'Polvere impalpabile', 'confetto.t2': 'Il rosa dei confetti', 'confetto.t3': 'Si sfuma con un tocco',
    'confetto.alt': 'Il blush compatto Confetto, aperto, con il coperchio dorato e il fiore di perle alzato a sinistra, accanto a un mucchio di confetti color pastello',
    'shop.title': 'Quattro dolci da indossare',
    'finale.alt': 'I quattro prodotti NAPPÉ in fila su una lunga mensola glassata color crema, nella luce del giorno',
    'add': 'Aggiungi', 'added': 'Nella borsa', 'bag.empty': 'La tua borsa è vuota', 'bag.one': '1 prodotto nella borsa', 'bag.n': '{n} prodotti nella borsa',
    'demo': 'Borsa dimostrativa: NAPPÉ è un concept, non si vende nulla.',
    'foot.concept': 'Una linea beauty concept. Prodotti e set sono render 3D costruiti su design generati con IA. Non si vende nulla.', 'foot.top': 'Torna su',
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = localStorage.getItem('nappe-lang') || (navigator.language || 'en').slice(0, 2);
  if (lang !== 'it') lang = 'en';
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(e => { EN[e.dataset.i18n] = e.textContent; });
  document.querySelectorAll('[data-i18n-alt]').forEach(e => { EN[e.dataset.i18nAlt] = e.alt; });
  document.querySelectorAll('[data-i18n-label]').forEach(e => { EN[e.dataset.i18nLabel] = e.getAttribute('aria-label'); });
  EN.description = document.querySelector('meta[name=description]').content; EN.title = document.title;
  Object.assign(EN, { added: 'In your bag', 'bag.one': '1 product in your bag', 'bag.n': '{n} products in your bag' });
  const extra = document.getElementById('it'); if (extra) Object.assign(IT, JSON.parse(extra.textContent));
  const t = key => (lang === 'it' ? IT[key] : EN[key]) ?? EN[key];

  /* descriptions come into focus word by word (css .w); the words stay real text for search and screen readers */
  function words(el) {
    const parts = el.textContent.trim().split(/\s+/);
    el.replaceChildren(...parts.flatMap((w, i) => {
      const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i); s.textContent = w;
      return i ? [' ', s] : [s];
    }));
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-alt]').forEach(e => { e.alt = t(e.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-label]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nLabel)); });
    document.title = t('title');
    document.querySelector('meta[name=description]').content = t('description');
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelectorAll('.text, .lede').forEach(words);
    bagUI();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem('nappe-lang', lang); applyLang();
  }));

  /* a clip plays once and holds its last frame (= the still). Reduced motion, a narrow screen where data-min says so,
     no mp4 support, an error or a stall all leave the still. done() runs once either way. */
  function clip(v, done) {
    let fin = false; const end = () => { if (!fin) { fin = true; done && done(); } };
    if (reduce || ('landscape' in v.dataset && innerWidth <= innerHeight) || !v.canPlayType('video/mp4')) return end();
    v.onloadeddata = () => v.classList.add('ready');
    v.onended = end; v.onerror = end;
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(end);
    setTimeout(() => { if (v.paused || v.readyState < 2) { v.classList.remove('ready'); end(); } }, 7000);
  }
  /* load a scene's clip a screen early so its first frame is there when the scene arrives */
  const warm = v => { if (v && !v.src && !reduce) { v.preload = 'auto'; v.src = v.dataset.src; v.onloadeddata = () => v.classList.add('ready'); } };

  const hero = document.querySelector('.hero');
  if (hero) {
    hero.classList.add('wait');
    const show = () => hero.classList.remove('wait');
    const v = hero.querySelector('.clip');
    clip(v, show);
    v.addEventListener('playing', show, { once: true });
    setTimeout(show, 2500);
  }

  const scenes = [...document.querySelectorAll('.pdt, .collection')];
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { warm(e.target.querySelector('.clip')); near.unobserve(e.target); } }), { rootMargin: '100% 0px' });
  const on = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    on.unobserve(e.target);
    const v = e.target.querySelector('.clip');
    if (!v) return e.target.classList.add('done'); /* a still scene: its copy arrives on entry */
    v.addEventListener('playing', () => e.target.classList.add('setting'), { once: true });
    clip(v, () => e.target.classList.add('done'));
    setTimeout(() => e.target.classList.add('done'), +e.target.dataset.wait || 2600); /* the copy does not wait for the whole clip */
  }), { threshold: .45 });
  scenes.forEach(s => { near.observe(s); on.observe(s); });

  /* header ink follows what is under it */
  const top = document.querySelector('.top');
  const ink = () => {
    const sec = document.elementsFromPoint(innerWidth / 2, 34).map(e => e.closest('[data-tone]')).find(Boolean);
    top.classList.toggle('on-light', !!sec && sec.dataset.tone === 'light');
  };
  addEventListener('scroll', ink, { passive: true }); addEventListener('resize', ink);

  /* demo bag: a list kept in this browser, nothing is sent anywhere */
  let bag = []; try { bag = JSON.parse(localStorage.getItem('nappe-bag') || '[]'); } catch (e) {}
  const shop = document.querySelector('.top .shop');
  function bagUI() {
    document.querySelectorAll('.add').forEach(b => {
      const k = b.closest('[data-k]').dataset.k, on = bag.includes(k);
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? t('added') : t('add');
    });
    const n = bag.length;
    const bc = document.querySelector('.bag-count'); if (bc) bc.textContent = n === 0 ? t('bag.empty') : n === 1 ? t('bag.one') : t('bag.n').replace('{n}', n);
    if (shop) shop.textContent = t('nav.shop') + (n ? ` (${n})` : '');
  }
  document.querySelectorAll('.add').forEach(b => b.addEventListener('click', () => {
    const k = b.closest('[data-k]').dataset.k;
    bag = bag.includes(k) ? bag.filter(x => x !== k) : [...bag, k];
    localStorage.setItem('nappe-bag', JSON.stringify(bag)); bagUI();
  }));
  applyLang(); ink();
})();
