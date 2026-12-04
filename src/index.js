/*!
 * litha-espresso-pour — loader modal "machine à café Litha Espresso"
 * Vanilla JS, zéro dépendance, accessible. Licence MIT.
 */

const NS = 'http://www.w3.org/2000/svg';
const STYLE_ID = 'litha-espresso-pour-styles';
const INDETERMINATE_MAX = 0.85; // le verre ne se remplit jamais à 100 % tant que la fin est inconnue
const FULL = 0.92; // niveau "verre prêt" (on laisse un peu de place, comme un vrai barista)

let uid = 0;

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

export const DRINKS = {
  espresso: {
    glass: { top: 48, height: 52 },
    stops: [[0, '#e0ad66'], [0.1, '#b47431'], [0.2, '#4a2511'], [1, '#2a1308']],
    stream: '#3b1d0c',
  },
  lungo: {
    glass: { top: 52, height: 82 },
    stops: [[0, '#dcab6c'], [0.06, '#a8692c'], [0.14, '#5a3017'], [1, '#371b0b']],
    stream: '#4a2511',
  },
  cappuccino: {
    glass: { top: 60, height: 70 },
    stops: [[0, '#fffaf2'], [0.26, '#f3e6d1'], [0.34, '#cf9f6c'], [0.55, '#8a5530'], [1, '#3d1e0c']],
    stream: '#3b1d0c',
  },
};

const TEXT = {
  fr: {
    title: 'Votre café est en préparation…',
    readyTitle: 'Votre café est prêt !',
    readyMessage: 'Bonne dégustation ☕',
    close: 'Déguster',
    label: 'Chargement',
    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
    announceStart: 'Chargement en cours.',
    announceReady: 'Chargement terminé.',
    eras: ['1905 · La chaudière à vapeur', '1961 · La révolution de la pompe', '2003 · L’expresso à la maison', 'Aujourd’hui · Litha Espresso'],
    messages: [
      'Mouture des grains en cours…',
      'Le barista réchauffe ses neurones…',
      'Torréfaction des octets au feu de bois…',
      'Vos grains traversent l’océan en voilier-cargo ⛵',
      'Compilation de l’arôme…',
      'Pression optimale : 9 bars, 0 bug.',
      'npm install crema…',
      'Un bon espresso, comme un bon code, ne se presse pas.',
      'Détartrage du cache en cours…',
      'Café ou thé ? Trop tard, c’est du café.',
    ],
  },
  en: {
    title: 'Brewing your coffee…',
    readyTitle: 'Your coffee is ready!',
    readyMessage: 'Enjoy ☕',
    close: 'Enjoy',
    label: 'Loading',
    soundOn: 'Turn sound on',
    soundOff: 'Turn sound off',
    announceStart: 'Loading.',
    announceReady: 'Loading complete.',
    eras: ['1905 · The steam boiler', '1961 · The pump revolution', '2003 · Espresso at home', 'Today · Litha Espresso'],
    messages: [
      'Grinding the beans…',
      'Warming up the barista’s neurons…',
      'Roasting bytes over a wood fire…',
      'Your beans are crossing the ocean by sailing ship ⛵',
      'Compiling the aroma…',
      'Optimal pressure: 9 bars, 0 bugs.',
      'npm install crema…',
      'Good espresso, like good code, can’t be rushed.',
      'Descaling the cache…',
      'Coffee or tea? Too late, it’s coffee.',
    ],
  },
};

const DEFAULTS = {
  drink: 'espresso',
  evolution: true, // la machine évolue de 1905 à aujourd'hui au fil de la progression
  locale: 'fr',
  title: null,
  readyTitle: null,
  readyMessage: null,
  closeLabel: null,
  label: null,
  messages: true, // true = messages humoristiques par défaut, false = aucun, ou tableau de chaînes
  messageInterval: 2800,
  showPercent: true,
  autoClose: true,
  closeDelay: 1400,
  dismissible: false,
  sound: false,
  soundToggle: false,
  theme: 'auto', // 'auto' | 'light' | 'dark'
  colors: {},
  reducedMotion: 'auto', // 'auto' | 'always' | 'never'
  container: null,
  zIndex: 9999,
  inertBackground: true,
  lockScroll: true,
  nonce: null,
};

const COLOR_VARS = {
  primary: '--lep-primary',
  accent: '--lep-accent',
  machine: '--lep-machine',
  background: '--lep-bg',
  text: '--lep-text',
  overlay: '--lep-overlay',
};

/* ------------------------------------------------------------------ */
/* CSS (injecté une seule fois)                                         */
/* ------------------------------------------------------------------ */

// `s` = sélecteur de l'overlay concerné (ex. ".lep-overlay.lep-reduced")
const REDUCED_RULES = (s) => `
${s},${s} *{animation:none!important;transition:none!important}
${s} .lep-modal{transform:none}
${s}.lep-ready .lep-steam path{opacity:.55}
${s} .lep-stream{stroke-dasharray:none}
${s}.lep-indet .lep-bar-fill{width:100%;opacity:.45;transform:none}
`;

const CSS = `
.lep-overlay{--lep-primary:#165C2E;--lep-accent:#EC971F;--lep-machine:#0b1414;--lep-bg:#ffffff;--lep-text:#1d2424;--lep-track:#e8ebe9;--lep-overlay:rgba(0,10,10,.55);--lep-cavity:#1f2b2b;
position:fixed;inset:0;display:grid;place-items:center;padding:16px;background:var(--lep-overlay);
-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .25s ease;
font-family:Poppins,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}
.lep-overlay *,.lep-overlay *::before,.lep-overlay *::after{box-sizing:border-box}
.lep-overlay.lep-dark{--lep-bg:#141c1c;--lep-text:#f3eee6;--lep-track:#2a3636;--lep-machine:#050b0b;--lep-cavity:#0f1818}
@media (prefers-color-scheme:dark){.lep-overlay.lep-auto{--lep-bg:#141c1c;--lep-text:#f3eee6;--lep-track:#2a3636;--lep-machine:#050b0b;--lep-cavity:#0f1818}}
.lep-overlay.lep-in{opacity:1}
.lep-modal{position:relative;width:min(100%,340px);max-height:100%;overflow:auto;background:var(--lep-bg);color:var(--lep-text);
border-radius:20px;border-top:6px solid var(--lep-primary);padding:20px 22px 18px;text-align:center;
box-shadow:0 24px 60px rgba(0,0,0,.35);transform:translateY(14px) scale(.97);transition:transform .35s cubic-bezier(.2,.8,.2,1);outline:none}
.lep-in .lep-modal{transform:none}
.lep-modal:focus-visible{box-shadow:0 24px 60px rgba(0,0,0,.35),0 0 0 3px var(--lep-accent)}
.lep-svg{display:block;width:100%;max-width:210px;height:auto;margin:0 auto}
.lep-title{margin:8px 0 2px;font-size:1.08rem;line-height:1.3;font-weight:700}
.lep-msg{min-height:2.7em;margin:0 0 10px;font-size:.9rem;line-height:1.35;opacity:.82;transition:opacity .25s}
.lep-msg.lep-fade{opacity:0}
.lep-bar{height:8px;border-radius:99px;background:var(--lep-track);overflow:hidden}
.lep-bar-fill{height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,var(--lep-primary),var(--lep-accent));transition:width .35s ease}
.lep-indet .lep-bar-fill{width:38%;animation:lep-slide 1.5s ease-in-out infinite}
.lep-pct{display:block;margin-top:6px;font-size:.82rem;font-variant-numeric:tabular-nums;opacity:.75;min-height:1.2em}
.lep-actions{margin-top:12px}
.lep-close{font:inherit;font-weight:600;min-height:44px;padding:10px 22px;border:0;border-radius:99px;cursor:pointer;color:#fff;background:var(--lep-primary)}
.lep-close:hover{filter:brightness(1.1)}
.lep-close:focus-visible,.lep-sound:focus-visible{outline:3px solid var(--lep-accent);outline-offset:2px}
.lep-sound{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:1.15rem;cursor:pointer}
.lep-sound:hover{background:var(--lep-track)}
.lep-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.lep-era{transition:opacity .7s ease}
.lep-needle{transform-box:view-box;transform-origin:110px 79px;transition:transform .6s ease}
.lep-era-label{display:inline-block;margin:6px 0 0;padding:3px 12px;border-radius:99px;background:var(--lep-track);font-size:.74rem;font-weight:600;letter-spacing:.02em;transition:opacity .3s}
.lep-liquid{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);transition:transform .6s ease}
.lep-stream{opacity:0;stroke-dasharray:9 5;transition:opacity .3s}
.lep-brewing .lep-stream{opacity:1;animation:lep-flow .45s linear infinite}
.lep-brewing .lep-led{animation:lep-blink 1.2s ease-in-out infinite}
.lep-ready .lep-led{fill:var(--lep-primary)}
.lep-steam path{opacity:0}
.lep-ready .lep-steam path{animation:lep-steam 2.4s ease-in-out infinite}
.lep-ready .lep-steam path:nth-child(2){animation-delay:.6s}
.lep-ready .lep-steam path:nth-child(3){animation-delay:1.2s}
.lep-ready .lep-glass-group{animation:lep-pop .5s ease}
@keyframes lep-slide{0%{transform:translateX(-110%)}100%{transform:translateX(270%)}}
@keyframes lep-flow{to{stroke-dashoffset:-14}}
@keyframes lep-blink{50%{opacity:.25}}
@keyframes lep-steam{0%{opacity:0;transform:translateY(6px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-16px)}}
@keyframes lep-pop{40%{transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){${REDUCED_RULES('.lep-overlay:not(.lep-motion)')}}
${REDUCED_RULES('.lep-overlay.lep-reduced')}
`;

function injectStyles(doc, nonce) {
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement('style');
  style.id = STYLE_ID;
  if (nonce) style.setAttribute('nonce', nonce);
  style.textContent = CSS;
  (doc.head || doc.documentElement).appendChild(style);
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function svgEl(tag, attrs = {}, parent) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(el);
  return el;
}

function el(tag, className, parent) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (parent) parent.appendChild(e);
  return e;
}

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ------------------------------------------------------------------ */
/* Dessin SVG de la machine                                             */
/* ------------------------------------------------------------------ */

function buildMachine(id) {
  const svg = svgEl('svg', {
    class: 'lep-svg', viewBox: '0 0 220 260', 'aria-hidden': 'true', focusable: 'false',
  });
  const defs = svgEl('defs', {}, svg);
  const grad = svgEl('linearGradient', { id: `lep-grad-${id}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  const clip = svgEl('clipPath', { id: `lep-clip-${id}` }, defs);
  const clipPath = svgEl('path', {}, clip);

  const font = 'Poppins, system-ui, sans-serif';

  // Dégradés métal des machines anciennes
  const copper = svgEl('linearGradient', { id: `lep-copper-${id}`, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  [[0, '#8f4a22'], [0.35, '#e3a06a'], [0.55, '#c47844'], [1, '#7d3f1c']].forEach(([o, c]) => svgEl('stop', { offset: o, 'stop-color': c }, copper));
  const chrome = svgEl('linearGradient', { id: `lep-chrome-${id}`, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  [[0, '#8e999c'], [0.4, '#f4f7f8'], [0.6, '#c4cdd0'], [1, '#7c8689']].forEach(([o, c]) => svgEl('stop', { offset: o, 'stop-color': c }, chrome));

  /* --- Époque 1 : 1905, chaudière à vapeur en cuivre et laiton --- */
  const vintage = svgEl('g', { class: 'lep-era lep-era-vintage' }, svg);
  svgEl('rect', { x: 28, y: 236, width: 164, height: 14, rx: 3, fill: '#5a3a22' }, vintage);
  svgEl('rect', { x: 46, y: 229, width: 128, height: 7, rx: 2, fill: '#c9963a' }, vintage);
  svgEl('rect', { x: 54, y: 112, width: 9, height: 118, rx: 3, fill: '#c9963a' }, vintage);
  svgEl('rect', { x: 157, y: 112, width: 9, height: 118, rx: 3, fill: '#c9963a' }, vintage);
  svgEl('path', { d: 'M60 46 Q110 -2 160 46 Z', fill: '#d4a441' }, vintage);
  svgEl('rect', { x: 106, y: 12, width: 8, height: 12, rx: 2, fill: '#d4a441' }, vintage);
  svgEl('circle', { cx: 110, cy: 11, r: 6, fill: '#e6bb55' }, vintage);
  svgEl('rect', { x: 60, y: 44, width: 100, height: 72, rx: 8, fill: `url(#lep-copper-${id})` }, vintage);
  svgEl('rect', { x: 58, y: 50, width: 104, height: 5, rx: 2, fill: '#d4a441' }, vintage);
  svgEl('rect', { x: 58, y: 104, width: 104, height: 5, rx: 2, fill: '#d4a441' }, vintage);
  svgEl('circle', { cx: 110, cy: 79, r: 15, fill: '#f6eedb', stroke: '#d4a441', 'stroke-width': 3.5 }, vintage);
  for (let a = -120; a <= 120; a += 40) {
    const r = (a - 90) * Math.PI / 180;
    svgEl('line', { x1: 110 + Math.cos(r) * 9.5, y1: 79 + Math.sin(r) * 9.5, x2: 110 + Math.cos(r) * 12, y2: 79 + Math.sin(r) * 12, stroke: '#5a3a22', 'stroke-width': 1.2 }, vintage);
  }
  const needle = svgEl('line', { class: 'lep-needle', x1: 110, y1: 79, x2: 110, y2: 68, stroke: '#b3261e', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, vintage);
  svgEl('circle', { cx: 110, cy: 79, r: 2, fill: '#5a3a22' }, vintage);
  svgEl('rect', { x: 90, y: 112, width: 40, height: 12, rx: 3, fill: '#d4a441' }, vintage);
  svgEl('line', { x1: 126, y1: 116, x2: 178, y2: 66, stroke: '#3a2414', 'stroke-width': 5, 'stroke-linecap': 'round' }, vintage);
  svgEl('circle', { cx: 179, cy: 64, r: 7, fill: '#3a2414' }, vintage);
  svgEl('rect', { x: 104, y: 122, width: 12, height: 9, rx: 2, fill: '#b8862e' }, vintage);

  /* --- Époque 2 : 1961, chrome, crème et rouge --- */
  const retro = svgEl('g', { class: 'lep-era lep-era-retro' }, svg);
  svgEl('rect', { x: 40, y: 116, width: 140, height: 118, rx: 10, fill: '#e3cfa6' }, retro);
  svgEl('rect', { x: 34, y: 228, width: 152, height: 14, rx: 7, fill: `url(#lep-chrome-${id})` }, retro);
  svgEl('rect', { x: 32, y: 22, width: 156, height: 100, rx: 42, fill: '#f3e6c9', stroke: '#d9c49a', 'stroke-width': 2 }, retro);
  svgEl('rect', { x: 32, y: 64, width: 156, height: 11, fill: `url(#lep-chrome-${id})` }, retro);
  svgEl('rect', { x: 32, y: 75, width: 156, height: 4, fill: '#c8102e' }, retro);
  const retroBrand = svgEl('text', { x: 110, y: 52, 'text-anchor': 'middle', fill: '#c8102e', 'font-size': 17, 'font-weight': 700, 'font-style': 'italic', 'font-family': font }, retro);
  retroBrand.textContent = 'Litha';
  svgEl('circle', { cx: 62, cy: 46, r: 7, fill: '#c8102e' }, retro);
  svgEl('circle', { class: 'lep-led', cx: 158, cy: 46, r: 5, fill: '#ffb347' }, retro);
  svgEl('rect', { x: 86, y: 98, width: 48, height: 16, rx: 5, fill: `url(#lep-chrome-${id})` }, retro);
  svgEl('rect', { x: 80, y: 112, width: 60, height: 9, rx: 4, fill: '#9aa4a7' }, retro);
  svgEl('rect', { x: 136, y: 113, width: 42, height: 7, rx: 3.5, fill: '#1b1b1b' }, retro);
  svgEl('rect', { x: 104, y: 120, width: 12, height: 10, rx: 2, fill: '#9aa4a7' }, retro);

  /* --- Époque 3 : 2003, machine domestique argent + écran LCD --- */
  const y2k = svgEl('g', { class: 'lep-era lep-era-y2k' }, svg);
  svgEl('rect', { x: 30, y: 16, width: 160, height: 228, rx: 22, fill: `url(#lep-chrome-${id})` }, y2k);
  svgEl('rect', { x: 40, y: 26, width: 140, height: 82, rx: 14, fill: '#1c1f24' }, y2k);
  svgEl('rect', { x: 52, y: 36, width: 76, height: 26, rx: 4, fill: '#3fa9f5' }, y2k);
  const lcd = svgEl('text', { x: 90, y: 54, 'text-anchor': 'middle', fill: '#08243a', 'font-size': 10, 'font-weight': 700, 'font-family': 'ui-monospace, Menlo, monospace' }, y2k);
  lcd.textContent = 'ESPRESSO';
  svgEl('circle', { cx: 150, cy: 49, r: 13, fill: '#2c3038', stroke: '#8e999c', 'stroke-width': 2 }, y2k);
  svgEl('circle', { class: 'lep-led', cx: 150, cy: 49, r: 4, fill: '#3fa9f5' }, y2k);
  [62, 84, 106].forEach((cx) => svgEl('circle', { cx, cy: 84, r: 7, fill: '#2c3038', stroke: '#5c636e', 'stroke-width': 1.5 }, y2k));
  const y2kBrand = svgEl('text', { x: 150, y: 90, 'text-anchor': 'middle', fill: '#c4cdd0', 'font-size': 8, 'font-weight': 600, 'letter-spacing': 1, 'font-family': font }, y2k);
  y2kBrand.textContent = 'LITHA';
  svgEl('rect', { x: 46, y: 132, width: 128, height: 100, rx: 10, fill: '#2a2e35' }, y2k);
  svgEl('rect', { x: 86, y: 108, width: 48, height: 12, rx: 4, fill: '#5c636e' }, y2k);
  svgEl('rect', { x: 80, y: 118, width: 60, height: 9, rx: 4, fill: '#1c1f24' }, y2k);
  svgEl('rect', { x: 136, y: 119, width: 40, height: 7, rx: 3.5, fill: '#1c1f24' }, y2k);
  svgEl('rect', { x: 104, y: 125, width: 12, height: 7, rx: 2, fill: '#5c636e' }, y2k);
  svgEl('rect', { x: 40, y: 229, width: 140, height: 10, rx: 4, fill: '#1c1f24' }, y2k);

  /* --- Époque 4 : aujourd'hui, Litha Espresso --- */
  const modern = svgEl('g', { class: 'lep-era lep-era-modern' }, svg);
  svgEl('rect', { x: 28, y: 14, width: 164, height: 232, rx: 16, fill: 'var(--lep-machine)', stroke: '#2c3a3a', 'stroke-width': 2 }, modern);
  svgEl('rect', { x: 28, y: 14, width: 164, height: 40, rx: 16, fill: 'var(--lep-primary)' }, modern);
  svgEl('rect', { x: 28, y: 38, width: 164, height: 16, fill: 'var(--lep-primary)' }, modern);
  const brand = svgEl('text', {
    x: 110, y: 40, 'text-anchor': 'middle', fill: '#fff', 'font-size': 15, 'font-weight': 700,
    'letter-spacing': 4, 'font-family': font,
  }, modern);
  brand.textContent = 'LITHA';
  const sub = svgEl('text', {
    x: 110, y: 68, 'text-anchor': 'middle', fill: 'var(--lep-accent)', 'font-size': 7.5, 'font-weight': 600,
    'letter-spacing': 3, 'font-family': font,
  }, modern);
  sub.textContent = 'ESPRESSO';
  svgEl('circle', { cx: 74, cy: 84, r: 5.5, fill: '#3b4a4a' }, modern);
  svgEl('circle', { class: 'lep-led', cx: 110, cy: 84, r: 5.5, fill: 'var(--lep-accent)' }, modern);
  svgEl('circle', { cx: 146, cy: 84, r: 5.5, fill: '#3b4a4a' }, modern);
  svgEl('rect', { x: 84, y: 98, width: 52, height: 14, rx: 3, fill: '#3e4d4d' }, modern);
  svgEl('rect', { x: 76, y: 111, width: 68, height: 11, rx: 5, fill: '#5d6b6b' }, modern);
  svgEl('rect', { x: 140, y: 113, width: 44, height: 7, rx: 3.5, fill: 'var(--lep-accent)' }, modern);
  svgEl('rect', { x: 104, y: 121, width: 12, height: 9, rx: 2, fill: '#5d6b6b' }, modern);
  svgEl('rect', { x: 46, y: 134, width: 128, height: 98, rx: 8, fill: 'var(--lep-cavity)' }, modern);
  svgEl('rect', { x: 40, y: 230, width: 140, height: 8, rx: 3, fill: '#4b5959' }, modern);
  for (let x = 52; x <= 168; x += 12) svgEl('rect', { x, y: 232, width: 6, height: 3, rx: 1, fill: '#2b3737' }, modern);

  const eras = [vintage, retro, y2k, modern];

  // Écoulement du café (derrière le liquide)
  const stream = svgEl('line', { class: 'lep-stream', x1: 110, y1: 130, x2: 110, y2: 226, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);

  // Verre
  const glassGroup = svgEl('g', { class: 'lep-glass-group' }, svg);
  const glassBack = svgEl('path', { fill: 'rgba(255,255,255,.08)' }, glassGroup);
  const liquidGroup = svgEl('g', { 'clip-path': `url(#lep-clip-${id})` }, glassGroup);
  const liquid = svgEl('rect', { class: 'lep-liquid', fill: `url(#lep-grad-${id})` }, liquidGroup);
  const glassOutline = svgEl('path', { fill: 'none', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, glassGroup);
  const shine = svgEl('path', { fill: 'none', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 2, 'stroke-linecap': 'round' }, glassGroup);

  // Vapeur
  const steam = svgEl('g', { class: 'lep-steam', fill: 'none', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, svg);
  const steamPaths = [0, 1, 2].map(() => svgEl('path', {}, steam));

  return { svg, grad, clipPath, stream, glassBack, liquid, glassOutline, shine, steamPaths, eras, needle };
}

function layoutGlass(parts, drinkName) {
  const drink = DRINKS[drinkName] || DRINKS.espresso;
  const { top: wt, height: h } = drink.glass;
  const cx = 110;
  const bottom = 229;
  const wb = wt * 0.8;
  const y0 = bottom - h;
  const outer = `M${cx - wt / 2} ${y0} L${cx - wb / 2} ${bottom} Q${cx} ${bottom + 2} ${cx + wb / 2} ${bottom} L${cx + wt / 2} ${y0}`;
  const inner = `M${cx - wt / 2 + 3} ${y0 + 4} L${cx - wb / 2 + 3} ${bottom - 3} L${cx + wb / 2 - 3} ${bottom - 3} L${cx + wt / 2 - 3} ${y0 + 4} Z`;
  parts.glassOutline.setAttribute('d', outer);
  parts.glassBack.setAttribute('d', `${outer} Z`);
  parts.clipPath.setAttribute('d', inner);
  parts.shine.setAttribute('d', `M${cx - wt / 2 + 7} ${y0 + 8} L${cx - wb / 2 + 6} ${bottom - 10}`);
  for (const a of ['x', 'y', 'width', 'height']) parts.liquid.removeAttribute(a);
  parts.liquid.setAttribute('x', cx - wt / 2);
  parts.liquid.setAttribute('y', y0 + 4);
  parts.liquid.setAttribute('width', wt);
  parts.liquid.setAttribute('height', h - 7);
  parts.stream.setAttribute('stroke', drink.stream);
  parts.stream.setAttribute('y2', bottom - 4);

  while (parts.grad.firstChild) parts.grad.removeChild(parts.grad.firstChild);
  for (const [offset, color] of drink.stops) {
    svgEl('stop', { offset, 'stop-color': color }, parts.grad);
  }

  parts.steamPaths.forEach((p, i) => {
    const x = cx - 12 + i * 12;
    p.setAttribute('d', `M${x} ${y0 - 4} q-5 -7 0 -13 t0 -13`);
  });
}

/* ------------------------------------------------------------------ */
/* Son (optionnel, généré par Web Audio, désactivé par défaut)          */
/* ------------------------------------------------------------------ */

class Sound {
  constructor() { this.ctx = null; this.pour = null; }

  _ctx() {
    if (this.ctx) return this.ctx;
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    this.ctx = new AC();
    return this.ctx;
  }

  startPour() {
    const ctx = this._ctx();
    if (!ctx || this.pour) return;
    if (ctx.state === 'suspended') ctx.resume();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { // bruit brun = filet de liquide
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 520; filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.4);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    this.pour = { src, gain };
  }

  stopPour() {
    if (!this.pour || !this.ctx) return;
    const { src, gain } = this.pour;
    gain.gain.cancelScheduledValues(this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.3);
    src.stop(this.ctx.currentTime + 0.35);
    this.pour = null;
  }

  ding() {
    const ctx = this._ctx();
    if (!ctx) return;
    [880, 1318.5].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + i * 0.12;
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 0.65);
    });
  }

  close() {
    this.stopPour();
    if (this.ctx && this.ctx.close) this.ctx.close();
    this.ctx = null;
  }
}

/* ------------------------------------------------------------------ */
/* Composant                                                           */
/* ------------------------------------------------------------------ */

export class CoffeeLoader {
  /**
   * @param {import('./index').CoffeeLoaderOptions} [options]
   */
  constructor(options = {}) {
    this.options = { ...DEFAULTS, ...options, colors: { ...(options.colors || {}) } };
    this._id = ++uid;
    this._listeners = {};
    this._state = 'idle'; // idle | brewing | ready | hiding
    this._progress = null; // null = indéterminé
    this._level = 0;
    this._timers = { fill: null, msg: null, hide: null, close: null };
    this._dom = null;
    this._sound = null;
    this._soundOn = !!this.options.sound;
    this._hidePromise = null;
    this._inerted = [];
    this._onKeyDown = this._onKeyDown.bind(this);
  }

  /* ----------------------------- getters ----------------------------- */

  get state() { return this._state; }
  get isVisible() { return this._state === 'brewing' || this._state === 'ready'; }
  get progress() { return this._progress; }
  get soundEnabled() { return this._soundOn; }

  _t(key) {
    const custom = this.options[key];
    if (custom != null) return custom;
    const pack = TEXT[this.options.locale] || TEXT.fr;
    return pack[key];
  }

  _messages() {
    const m = this.options.messages;
    if (Array.isArray(m)) return m;
    if (m === false) return [];
    return (TEXT[this.options.locale] || TEXT.fr).messages;
  }

  _reduced() {
    const r = this.options.reducedMotion;
    if (r === 'always') return true;
    if (r === 'never') return false;
    return prefersReducedMotion();
  }

  /* ----------------------------- events ------------------------------ */

  /** Abonne un écouteur : 'show' | 'progress' | 'complete' | 'hide'. Retourne une fonction de désabonnement. */
  on(event, fn) {
    (this._listeners[event] ||= new Set()).add(fn);
    return () => this.off(event, fn);
  }

  off(event, fn) {
    this._listeners[event]?.delete(fn);
    return this;
  }

  _emit(event, detail) {
    this._listeners[event]?.forEach((fn) => {
      try { fn(detail, this); } catch (e) { setTimeout(() => { throw e; }); }
    });
  }

  /* ----------------------------- DOM --------------------------------- */

  _build() {
    const o = this.options;
    const doc = document;
    injectStyles(doc, o.nonce);

    const overlay = el('div', 'lep-overlay');
    overlay.style.zIndex = String(o.zIndex);
    overlay.setAttribute('data-litha-espresso-pour', '');

    const modal = el('div', 'lep-modal', overlay);
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('tabindex', '-1');
    const titleId = `lep-title-${this._id}`;
    modal.setAttribute('aria-labelledby', titleId);

    let soundBtn = null;
    if (o.soundToggle) {
      soundBtn = el('button', 'lep-sound', modal);
      soundBtn.type = 'button';
      soundBtn.addEventListener('click', () => this.setSound(!this._soundOn));
    }

    const parts = buildMachine(this._id);
    modal.appendChild(parts.svg);

    const eraLabel = el('p', 'lep-era-label', modal);
    eraLabel.setAttribute('aria-hidden', 'true'); // décoratif

    const title = el('h2', 'lep-title', modal);
    title.id = titleId;

    const msg = el('p', 'lep-msg', modal);
    msg.setAttribute('aria-hidden', 'true'); // messages décoratifs : non annoncés en boucle

    const bar = el('div', 'lep-bar', modal);
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    const barFill = el('div', 'lep-bar-fill', bar);

    const pct = el('span', 'lep-pct', modal);
    pct.setAttribute('aria-hidden', 'true');

    const actions = el('div', 'lep-actions', modal);
    actions.hidden = true;
    const closeBtn = el('button', 'lep-close', actions);
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', () => this.hide());

    const live = el('div', 'lep-sr', modal);
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('role', 'status');

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && (o.dismissible || this._state === 'ready')) this.hide();
    });

    this._dom = { overlay, modal, parts, eraLabel, title, msg, bar, barFill, pct, actions, closeBtn, live, soundBtn };
    this._applyOptions();
  }

  _applyOptions() {
    if (!this._dom) return;
    const o = this.options;
    const d = this._dom;
    d.overlay.classList.remove('lep-auto', 'lep-dark', 'lep-light');
    d.overlay.classList.add(`lep-${o.theme === 'dark' || o.theme === 'light' ? o.theme : 'auto'}`);
    d.overlay.classList.toggle('lep-reduced', o.reducedMotion === 'always');
    d.overlay.classList.toggle('lep-motion', o.reducedMotion === 'never');
    for (const key in COLOR_VARS) {
      if (o.colors[key]) d.overlay.style.setProperty(COLOR_VARS[key], o.colors[key]);
      else d.overlay.style.removeProperty(COLOR_VARS[key]);
    }
    d.bar.setAttribute('aria-label', this._t('label'));
    d.closeBtn.textContent = `${this._t('close')} ☕`;
    d.pct.hidden = !o.showPercent;
    layoutGlass(d.parts, o.drink);
    this._era = null;
    this._renderLevel();
    this._renderSoundBtn();
    if (this._state === 'ready') {
      d.title.textContent = this._t('readyTitle');
    } else {
      d.title.textContent = this._t('title');
    }
  }

  _renderSoundBtn() {
    const b = this._dom?.soundBtn;
    if (!b) return;
    b.textContent = this._soundOn ? '🔊' : '🔇';
    b.setAttribute('aria-label', this._soundOn ? this._t('soundOff') : this._t('soundOn'));
    b.setAttribute('aria-pressed', String(this._soundOn));
  }

  _renderLevel() {
    if (!this._dom) return;
    const { parts, eraLabel } = this._dom;
    parts.liquid.style.transform = `scaleY(${this._level.toFixed(4)})`;

    // Évolution de la machine : fondu enchaîné entre les époques selon l'avancement
    const eras = parts.eras;
    const last = eras.length - 1;
    if (!this.options.evolution) {
      eras.forEach((g, i) => { g.style.opacity = i === last ? '1' : '0'; });
      eraLabel.hidden = true;
      return;
    }
    const t = this._state === 'ready' ? 1 : clamp(this._level / FULL, 0, 1);
    const pos = t * last;
    let best = 0;
    eras.forEach((g, i) => {
      const w = clamp(1 - Math.abs(pos - i), 0, 1);
      g.style.opacity = w.toFixed(3);
      if (w > clamp(1 - Math.abs(pos - best), 0, 1)) best = i;
    });
    parts.needle.style.transform = `rotate(${(-120 + t * 240).toFixed(1)}deg)`;
    const labels = this._t('eras');
    eraLabel.hidden = false;
    if (this._era !== best) { this._era = best; eraLabel.textContent = labels[best] || ''; }
  }

  _renderProgress() {
    const d = this._dom;
    if (!d) return;
    const indet = this._progress == null && this._state !== 'ready';
    d.overlay.classList.toggle('lep-indet', indet);
    if (indet) {
      d.bar.removeAttribute('aria-valuenow');
      d.bar.removeAttribute('aria-valuetext');
      d.barFill.style.width = '';
      d.pct.textContent = '';
    } else {
      const p = this._state === 'ready' ? 100 : Math.round(this._progress);
      d.bar.setAttribute('aria-valuenow', String(p));
      d.bar.setAttribute('aria-valuetext', `${p} %`);
      d.barFill.style.width = `${p}%`;
      d.pct.textContent = `${p} %`;
    }
  }

  _setState(state) {
    this._state = state;
    const ov = this._dom?.overlay;
    if (!ov) return;
    ov.classList.toggle('lep-brewing', state === 'brewing');
    ov.classList.toggle('lep-ready', state === 'ready');
  }

  /* ----------------------------- timers ------------------------------ */

  _clearTimers() {
    clearInterval(this._timers.fill);
    clearInterval(this._timers.msg);
    clearTimeout(this._timers.hide);
    clearTimeout(this._timers.close);
    this._timers = { fill: null, msg: null, hide: null, close: null };
  }

  _startIndeterminateFill() {
    clearInterval(this._timers.fill);
    this._timers.fill = setInterval(() => {
      if (this._progress != null || this._state !== 'brewing') return;
      this._level += (INDETERMINATE_MAX - this._level) * 0.035;
      this._renderLevel();
    }, 300);
  }

  _startMessages() {
    clearInterval(this._timers.msg);
    const list = this._messages();
    const d = this._dom;
    if (!list.length) { d.msg.textContent = ''; d.msg.hidden = true; return; }
    d.msg.hidden = false;
    let i = Math.floor(Math.random() * list.length);
    d.msg.textContent = list[i];
    if (list.length < 2) return;
    this._timers.msg = setInterval(() => {
      i = (i + 1) % list.length;
      if (this._reduced()) { d.msg.textContent = list[i]; return; }
      d.msg.classList.add('lep-fade');
      setTimeout(() => { d.msg.textContent = list[i]; d.msg.classList.remove('lep-fade'); }, 250);
    }, this.options.messageInterval);
  }

  /* ----------------------------- a11y -------------------------------- */

  _container() {
    return this.options.container || document.body;
  }

  _setInert(on) {
    if (on) {
      if (!this.options.inertBackground) return;
      const parent = this._dom.overlay.parentElement;
      if (!parent) return;
      for (const child of Array.from(parent.children)) {
        if (child === this._dom.overlay || child.tagName === 'SCRIPT' || child.tagName === 'STYLE') continue;
        if (child.hasAttribute('data-litha-espresso-pour')) continue;
        if (child.hasAttribute('inert')) continue;
        child.setAttribute('inert', '');
        this._inerted.push(child);
      }
    } else {
      this._inerted.forEach((c) => c.removeAttribute('inert'));
      this._inerted = [];
    }
  }

  _focusables() {
    return Array.from(this._dom.modal.querySelectorAll('button')).filter((b) => !b.disabled && !b.closest('[hidden]'));
  }

  _onKeyDown(e) {
    if (!this.isVisible) return;
    if (e.key === 'Escape' && (this.options.dismissible || this._state === 'ready')) {
      e.preventDefault();
      this.hide();
      return;
    }
    if (e.key === 'Tab') { // piège de focus dans la modale
      const items = this._focusables();
      if (!items.length) { e.preventDefault(); this._dom.modal.focus(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === this._dom.modal)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      else if (!this._dom.modal.contains(active)) { e.preventDefault(); first.focus(); }
    }
  }

  _announce(text) {
    const live = this._dom?.live;
    if (!live) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = text; }, 50);
  }

  /* ----------------------------- API publique ------------------------ */

  /**
   * Affiche le loader. `progress` (0-100) active le mode déterminé, sinon mode indéterminé.
   * @param {{progress?: number, drink?: string}} [opts]
   */
  show(opts = {}) {
    if (typeof document === 'undefined') return this; // SSR : no-op
    if (opts.drink) this.options.drink = opts.drink;

    if (this._state === 'hiding') {
      clearTimeout(this._timers.hide);
      this._finishHide(true);
    }
    if (this.isVisible) {
      if (typeof opts.progress === 'number') this.setProgress(opts.progress);
      return this;
    }

    if (!this._dom) this._build();
    else this._applyOptions();

    const d = this._dom;
    this._level = 0;
    this._progress = null;
    d.actions.hidden = true;
    d.title.textContent = this._t('title');
    this._renderLevel();
    this._setState('brewing');
    this._renderProgress();

    this._returnFocus = document.activeElement;
    this._container().appendChild(d.overlay);
    this._setInert(true);
    if (this.options.lockScroll) {
      this._prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
    }
    document.addEventListener('keydown', this._onKeyDown, true);

    // force reflow pour déclencher les transitions d'entrée
    void d.overlay.offsetWidth;
    d.overlay.classList.add('lep-in');
    try { d.modal.focus({ preventScroll: true }); } catch { d.modal.focus(); }

    if (typeof opts.progress === 'number') this.setProgress(opts.progress);
    this._startIndeterminateFill();
    this._startMessages();
    this._announce(this._t('announceStart'));
    if (this._soundOn) this._soundInstance().startPour();

    this._emit('show');
    return this;
  }

  /** Met à jour la progression réelle (0-100). `null` repasse en mode indéterminé. */
  setProgress(value) {
    if (value == null) {
      this._progress = null;
      this._renderProgress();
      return this;
    }
    const n = Number(value);
    if (!Number.isFinite(n)) return this;
    this._progress = clamp(n, 0, 100);
    if (this._state === 'brewing') {
      this._level = (this._progress / 100) * FULL;
      this._renderLevel();
      this._renderProgress();
    }
    this._emit('progress', this._progress);
    return this;
  }

  /** Change le message affiché (stoppe la rotation automatique). */
  setMessage(text) {
    if (!this._dom) this.options.messages = [String(text)];
    else {
      clearInterval(this._timers.msg);
      this._dom.msg.hidden = false;
      this._dom.msg.textContent = String(text);
    }
    return this;
  }

  /** Change la boisson : 'espresso' | 'lungo' | 'cappuccino'. */
  setDrink(drink) {
    this.options.drink = drink;
    if (this._dom) layoutGlass(this._dom.parts, drink);
    return this;
  }

  /** Met à jour des options à chaud (couleurs, thème, textes…). */
  setOptions(options = {}) {
    const colors = options.colors ? { ...this.options.colors, ...options.colors } : this.options.colors;
    this.options = { ...this.options, ...options, colors };
    if ('sound' in options) this._soundOn = !!options.sound;
    this._applyOptions();
    return this;
  }

  /** Active / coupe le son (désactivé par défaut). */
  setSound(on) {
    this._soundOn = !!on;
    this._renderSoundBtn();
    if (this._soundOn && this._state === 'brewing') this._soundInstance().startPour();
    if (!this._soundOn) this._sound?.stopPour();
    return this;
  }

  _soundInstance() {
    if (!this._sound) this._sound = new Sound();
    return this._sound;
  }

  /**
   * Termine le chargement : le verre se remplit, la vapeur apparaît, puis la modale se ferme
   * (après `closeDelay` si `autoClose`, sinon au clic sur « Déguster »).
   * @returns {Promise<void>} résolue quand la modale est fermée.
   */
  complete() {
    if (!this.isVisible) return this._hidePromise || Promise.resolve();
    if (this._state === 'ready') return this._readyPromise;

    const d = this._dom;
    this._setState('ready');
    clearInterval(this._timers.fill);
    clearInterval(this._timers.msg);
    this._level = FULL;
    this._renderLevel();
    this._renderProgress();
    d.title.textContent = this._t('readyTitle');
    d.msg.hidden = false;
    d.msg.classList.remove('lep-fade');
    d.msg.textContent = this._t('readyMessage');
    this._announce(this._t('announceReady'));
    if (this._soundOn) { this._sound?.stopPour(); this._soundInstance().ding(); }
    this._emit('progress', 100);
    this._emit('complete');

    this._readyPromise = new Promise((resolve) => { this._resolveReady = resolve; });
    if (this.options.autoClose) {
      this._timers.close = setTimeout(() => this.hide(), this.options.closeDelay);
    } else {
      d.actions.hidden = false;
      d.closeBtn.focus();
    }
    return this._readyPromise;
  }

  /** Ferme immédiatement la modale. @returns {Promise<void>} */
  hide() {
    if (this._state === 'hiding') return this._hidePromise;
    if (!this.isVisible) return Promise.resolve();
    const d = this._dom;
    this._setState('hiding');
    clearInterval(this._timers.fill);
    clearInterval(this._timers.msg);
    clearTimeout(this._timers.close);
    this._sound?.stopPour();
    d.overlay.classList.remove('lep-in');
    this._hidePromise = new Promise((resolve) => {
      this._resolveHide = resolve;
      this._timers.hide = setTimeout(() => this._finishHide(), this._reduced() ? 0 : 260);
    });
    return this._hidePromise;
  }

  _finishHide(silent = false) {
    const d = this._dom;
    document.removeEventListener('keydown', this._onKeyDown, true);
    this._setInert(false);
    if (this.options.lockScroll) document.documentElement.style.overflow = this._prevOverflow || '';
    d.overlay.remove();
    d.overlay.classList.remove('lep-brewing', 'lep-ready', 'lep-indet');
    this._state = 'idle';
    const target = this._returnFocus;
    this._returnFocus = null;
    if (target && typeof target.focus === 'function' && document.contains(target)) {
      try { target.focus({ preventScroll: true }); } catch { /* noop */ }
    }
    const rh = this._resolveHide; this._resolveHide = null;
    const rr = this._resolveReady; this._resolveReady = null;
    this._hidePromise = null;
    rh?.(); rr?.();
    if (!silent) this._emit('hide');
  }

  /** Supprime définitivement le composant (DOM, timers, audio, écouteurs). */
  destroy() {
    if (this._state === 'hiding') { clearTimeout(this._timers.hide); this._finishHide(true); }
    else if (this.isVisible) this._finishHide(true);
    this._clearTimers();
    this._sound?.close();
    this._sound = null;
    this._dom = null;
    this._listeners = {};
    this._state = 'destroyed';
  }

  /**
   * Affiche le loader pendant une tâche asynchrone puis le ferme.
   * - Promise : mode indéterminé
   * - Promise[] : progression réelle (nombre de promesses terminées)
   * - (loader) => Promise : à vous d'appeler loader.setProgress()
   * @template T
   * @param {Promise<T> | Promise<any>[] | ((loader: CoffeeLoader) => Promise<T>)} task
   * @param {object} [options]
   * @returns {Promise<T>}
   */
  static async wrap(task, options = {}) {
    const loader = new CoffeeLoader(options);
    let promise;
    if (Array.isArray(task)) {
      let done = 0;
      loader.show({ progress: 0 });
      promise = Promise.all(task.map((p) => Promise.resolve(p).finally(() => {
        done += 1;
        loader.setProgress((done / task.length) * 100);
      })));
    } else if (typeof task === 'function') {
      loader.show();
      promise = Promise.resolve().then(() => task(loader));
    } else {
      loader.show();
      promise = Promise.resolve(task);
    }
    try {
      const result = await promise;
      await loader.complete();
      return result;
    } catch (err) {
      await loader.hide();
      throw err;
    } finally {
      loader.destroy();
    }
  }
}

/** Raccourci : `createLoader(opts).show()` */
export function createLoader(options) {
  return new CoffeeLoader(options);
}

export default CoffeeLoader;
