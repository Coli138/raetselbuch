'use strict';

/* ---------- Farben, Formen, Fahrzeuge (alles Vektor, nichts Gerastertes) ---------- */
const C = { blau: '#1f4e9e', gruen: '#23744f', gelb: '#f4be0c', rot: '#cf2a22', tinte: '#171614', papier: '#faf9f6' };
const T = C.tinte, P = C.papier;
const FARBEN = ['blau', 'gruen', 'gelb', 'rot'];
const FARBNAME = { blau: 'blaue', gruen: 'grüne', gelb: 'gelbe', rot: 'rote' };
const FORM = {
  kreis: '<circle cx="50" cy="50" r="42"/>',
  quadrat: '<rect x="10" y="10" width="80" height="80"/>',
  dreieck: '<polygon points="50,10 94,88 6,88"/>',
  viertel: '<path d="M10 90V10A80 80 0 0 1 90 90Z"/>',
};
const FORMEN = Object.keys(FORM);
const FORMNAME = { kreis: 'Kreise', quadrat: 'Quadrate', dreieck: 'Dreiecke', viertel: 'Viertelkreise' };
const svg = (inner, cls, vb) => `<svg viewBox="${vb || '0 0 100 100'}"${cls ? ` class="${cls}"` : ''}>${inner}</svg>`;
const form = (k, farbe, t) => `<g fill="${C[farbe] || farbe}"${t ? ` transform="${t}"` : ''}>${FORM[k]}</g>`;
const rad = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${T}"/><circle cx="${x}" cy="${y}" r="${r * .36}" fill="${P}"/>`;
const box = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const poly = (pts, f) => `<polygon points="${pts}" fill="${f}"/>`;

const FAHRZEUGE = [
  { name: 'das Auto', farbe: 'rot', bild: c => `<path d="M26 52A24 24 0 0 1 74 52Z" fill="${c}"/><path d="M34 52A16 16 0 0 1 66 52Z" fill="${P}"/>${box(48, 34, 4, 18, c)}${box(8, 52, 84, 20, c)}${rad(28, 74, 11)}${rad(72, 74, 11)}` },
  { name: 'der Bus', farbe: 'gelb', bild: c => box(6, 28, 88, 44, c) + [14, 34, 54].map(x => box(x, 36, 14, 14, P)).join('') + box(76, 36, 10, 36, T) + rad(26, 74, 10) + rad(62, 74, 10) },
  { name: 'die Lokomotive', farbe: 'blau', bild: c => box(50, 22, 34, 50, c) + box(58, 30, 18, 16, P) + box(12, 44, 38, 28, T) + box(20, 24, 10, 20, c) + poly('12,72 2,72 12,56', c) + rad(24, 76, 9) + rad(46, 76, 9) + rad(70, 74, 12) },
  { name: 'der Lastwagen', farbe: 'gruen', bild: c => box(6, 30, 54, 42, c) + box(62, 44, 30, 28, T) + box(72, 50, 14, 10, P) + rad(22, 76, 10) + rad(46, 76, 10) + rad(78, 76, 10) },
  { name: 'der Traktor', farbe: 'gruen', bild: c => box(12, 46, 46, 20, c) + box(48, 20, 30, 34, c) + box(54, 26, 18, 16, P) + box(20, 28, 6, 18, T) + rad(24, 76, 10) + rad(68, 68, 18) },
  { name: 'das Segelboot', farbe: 'blau', bild: c => poly('8,64 92,64 78,84 22,84', T) + box(47, 10, 4, 54, T) + poly('55,12 55,58 90,58', c) + poly('43,26 43,58 16,58', c === C.gelb ? C.rot : C.gelb) },
  { name: 'die Rakete', farbe: 'rot', bild: c => poly('50,6 66,34 34,34', T) + box(34, 34, 32, 40, c) + `<circle cx="50" cy="50" r="8" fill="${P}"/>` + poly('34,54 34,82 16,82', T) + poly('66,54 66,82 84,82', T) + poly('40,74 60,74 50,96', c === C.gelb ? C.rot : C.gelb) },
  { name: 'das Flugzeug', farbe: 'blau', bild: c => `<rect x="6" y="42" width="84" height="18" rx="9" fill="${c}"/>` + poly('40,50 62,50 44,88 32,88', T) + poly('44,44 60,44 52,18 44,18', T) + poly('8,44 24,44 14,22 6,22', c) + `<circle cx="78" cy="50" r="4" fill="${P}"/>` },
  { name: 'der Helikopter', farbe: 'gelb', bild: c => box(10, 24, 72, 4, T) + box(44, 28, 4, 10, T) + box(62, 54, 32, 6, c) + `<circle cx="46" cy="58" r="22" fill="${c}"/><path d="M46 58V40A18 18 0 0 0 28 58Z" fill="${P}"/><circle cx="92" cy="56" r="7" fill="${T}"/>` + box(34, 78, 4, 8, T) + box(54, 78, 4, 8, T) + box(24, 86, 46, 4, T) },
  { name: 'das Velo', farbe: 'rot', bild: c => `<g fill="none" stroke-width="5"><g stroke="${T}"><circle cx="24" cy="66" r="18"/><circle cx="76" cy="66" r="18"/></g><g stroke="${c}"><polygon points="24,66 42,38 68,38 50,66"/><path d="M68 38L76 66M68 38V26M62 26H76M42 38V30M34 30H50"/></g></g>` },
  { name: 'das Schiff', farbe: 'rot', bild: c => poly('4,58 96,58 84,82 14,82', c) + box(26, 42, 48, 16, T) + box(34, 22, 12, 20, c) + box(54, 22, 12, 20, c) + [36, 50, 64].map(x => `<circle cx="${x}" cy="50" r="3" fill="${P}"/>`).join('') },
  { name: 'der Heissluftballon', farbe: 'rot', bild: c => `<circle cx="50" cy="38" r="32" fill="${c}"/><path d="M50 6A32 32 0 0 1 50 70Z" fill="${T}"/><path d="M30 63L42 80M70 63L58 80" stroke="${T}" stroke-width="3"/>` + box(40, 80, 20, 14, T) },
];
const fz = (v, farbe) => svg(v.bild(C[farbe || v.farbe]), 'fz');

const PFEIL = d => `<polygon points="50,14 90,82 10,82" transform="rotate(${d * 90} 50 50)"/>`;
const ICON = {
  tonAn: `<polygon points="10,36 32,36 56,14 56,86 32,64 10,64" fill="${T}"/><path d="M68 30A24 24 0 0 1 68 70" fill="none" stroke="${T}" stroke-width="9"/>`,
  tonAus: `<polygon points="10,36 32,36 56,14 56,86 32,64 10,64" fill="${T}"/><path d="M66 36L92 64M92 36L66 64" stroke="${C.rot}" stroke-width="9"/>`,
  heim: poly('50,8 96,50 4,50', C.rot) + box(18, 50, 64, 40, T),
  weiter: poly('8,36 52,36 52,12 94,50 52,88 52,64 8,64', P),
  los: `<g fill="${P}">${PFEIL(1)}</g>`,
  weg: box(8, 20, 84, 60, T) + `<path d="M36 36L64 64M64 36L36 64" stroke="${P}" stroke-width="9"/>`,
};

/* ---------- Helfer ---------- */
const $ = s => document.querySelector(s);
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
function wobble(n) { n.classList.remove('wobble'); void n.offsetWidth; n.classList.add('wobble'); }

/* ---------- Speicher ---------- */
const S = { stars: 0, sound: true, level: 0, at: 0 };
try {
  const old = JSON.parse(localStorage.getItem('raetselbuch') || '{}');
  if (old.level == null && old.hard) old.level = 1;
  delete old.hard;
  Object.assign(S, old);
} catch (e) {}
function save() { try { localStorage.setItem('raetselbuch', JSON.stringify(S)); } catch (e) {} }

/* ---------- Ton ---------- */
let ac;
function tone(freq, at, dur, type, gain) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain || 0.16, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch (e) {}
}
const ok = () => { tone(660, 0, .15); tone(880, .1, .25); };
const no = () => { tone(190, 0, .22, 'triangle', .12); };
const win = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .35, 'triangle'));
// Keine Stimme: die Aufgabe steht als Satz in der Kopfzeile
function tell(text) { $('#hint').textContent = text || ''; }

/* ---------- Gemeinsame Bausteine ---------- */
let mode = null, queue = [], current = null, solved = false, frozen = false, round = 0;

// Antippen zählt nur, solange das Rätsel offen und nicht gesperrt ist
function tap(n, fn) { n.addEventListener('click', () => { if (!frozen && !solved) fn(); }); }
// Falsche Antwort. Auf «schwer» gibt es kein Durchprobieren: es kommt ein neues Rätsel.
function fail(n) {
  no(); wobble(n);
  if (S.level < 2) return;
  frozen = true;
  const r = round;
  setTimeout(() => { if (r === round) show(current); }, 800);
}
// Auswahlreihe: genau eine Antwort stimmt
function choose(stage, items, done, cls) {
  stage.style.setProperty('--n', items.length);
  const row = el('div', 'row');
  shuffle(items).forEach(it => {
    const b = el('button', 'pick ' + (cls || ''), it.html);
    tap(b, () => { if (!it.right) return fail(b); b.classList.add('right'); ok(); done(b); });
    row.append(b);
  });
  stage.append(row);
}
// Zufälliges Mosaik: count gefärbte Felder, jede Farbe kommt vor
function muster(cols, rows, count, farben) {
  const g = Array(cols * rows).fill('');
  pick(g.map((_, i) => i), count).forEach((i, k) => { g[i] = farben[k % farben.length]; });
  return g;
}
function bild(cols, rows, g) {
  const b = el('div', 'mosaik', g.map(f => `<i${f ? ` style="background:${C[f]}"` : ''}></i>`).join(''));
  b.style.setProperty('--cols', cols);
  return b;
}
// Mosaik zum Ausmalen: Farbe wählen, Feld antippen (nochmals antippen löscht)
function painter(cols, rows, farben, onChange) {
  const b = el('div', 'mosaik malen'), pal = el('div', 'row palette'), val = Array(cols * rows).fill('');
  b.style.setProperty('--cols', cols);
  let cur = farben[0];
  const cells = val.map((_, i) => {
    const c = el('button');
    tap(c, () => { val[i] = val[i] === cur ? '' : cur; c.style.background = val[i] ? C[val[i]] : ''; tone(440, 0, .05); onChange(val); });
    b.append(c); return c;
  });
  const chips = farben.map(f => {
    const c = el('button', 'farbe' + (f === cur ? ' sel' : '')); c.style.background = C[f];
    tap(c, () => { cur = f; chips.forEach(o => o.classList.toggle('sel', o === c)); tone(520, 0, .05); });
    pal.append(c); return c;
  });
  if (farben.length < 2) pal.hidden = true;
  return { box: b, pal, clear() { val.fill(''); cells.forEach(c => { c.style.background = ''; }); } };
}

/* ---------- Rätsel ---------- */
const KINDS = [
  { id: 'memory', title: 'memory', color: 'blau', say: 'Finde die gleichen Paare.',
    icon: box(8, 22, 38, 56, P) + box(54, 22, 38, 56, T) + `<circle cx="27" cy="50" r="11" fill="${T}"/>`,
    build(stage, done) {
      const L = S.level, pairs = [6, 8, 10][L], cols = L === 2 ? 5 : 4;
      // Auf «schwer» gibt es jedes Fahrzeug in zwei Farben: genau hinschauen
      const kinds = L === 2 ? pick(FAHRZEUGE, 5).flatMap(v => pick(FARBEN, 2).map(f => [v, f])) : pick(FAHRZEUGE, pairs).map(v => [v, v.farbe]);
      const b = el('div', 'board');
      b.style.setProperty('--cols', cols); b.style.setProperty('--rows', pairs * 2 / cols);
      let open = [], left = pairs;
      shuffle(kinds.flatMap(k => [k, k])).forEach(k => {
        const c = el('button', 'card', `<i class="face">${fz(k[0], k[1])}</i>`);
        tap(c, () => {
          if (c.classList.contains('open')) return;
          c.classList.add('open'); tone(520, 0, .08); open.push([c, k]);
          if (open.length < 2) return;
          const [[a, ka], [bb, kb]] = open; open = [];
          if (ka === kb) {
            a.classList.add('found'); bb.classList.add('found'); ok();
            if (--left === 0) done();
          } else {
            frozen = true;
            const r = round;
            setTimeout(() => { if (r !== round) return; a.classList.remove('open'); bb.classList.remove('open'); frozen = false; }, 800);
          }
        });
        b.append(c);
      });
      stage.append(b);
    } },

  { id: 'zwilling', title: 'zwillinge', color: 'rot', say: 'Zwei Bilder sind genau gleich. Finde sie.',
    icon: `<circle cx="28" cy="50" r="20" fill="${P}"/><circle cx="72" cy="50" r="20" fill="${P}"/>` + box(21, 43, 14, 14, T) + box(65, 43, 14, 14, T),
    build(stage, done) {
      const L = S.level, n = [9, 12, 20][L], cols = [3, 4, 5][L];
      const outer = L === 2 ? pick(FORMEN, 2) : FORMEN, farben = L === 2 ? pick(FARBEN, 2) : FARBEN;
      const inner = L === 0 ? ['', 'kreis', 'quadrat'] : ['kreis', 'quadrat', 'dreieck'];
      const one = a => a[rnd(a.length)];
      const set = new Set();
      while (set.size < n - 1) set.add([one(outer), one(farben), one(inner), L ? one(['tinte', 'papier']) : 'tinte', L ? rnd(4) * 90 : 0].join('|'));
      const keys = [...set];
      const draw = key => {
        const [o, oc, i, ic, rot] = key.split('|'), [x, y, s] = L ? [36, 68, .24] : [50, 60, .3];
        return svg(`<g transform="rotate(${rot} 50 50)">${form(o, oc)}${i ? form(i, ic, `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`) : ''}</g>`);
      };
      const b = el('div', 'board');
      b.style.setProperty('--cols', cols); b.style.setProperty('--rows', n / cols);
      let sel = null;
      shuffle([...keys, keys[0]]).forEach(key => {
        const c = el('button', 'pick', draw(key));
        tap(c, () => {
          if (c === sel) { c.classList.remove('sel'); sel = null; return; }
          if (!sel) { sel = c; c.classList.add('sel'); tone(520, 0, .06); return; }
          const other = sel; sel = null; other.classList.remove('sel');
          if (other._key !== key) { no(); wobble(c); wobble(other); return; }
          c.classList.add('right'); other.classList.add('right'); ok(); done();
        });
        c._key = key; b.append(c);
      });
      stage.append(b);
    } },

  { id: 'schichten', title: 'schichten', color: 'gelb', say: 'Welche Form liegt zuunterst? Tippe die Formen von unten nach oben an.',
    icon: box(10, 34, 46, 46, T) + `<circle cx="58" cy="44" r="26" fill="${P}"/>` + poly('66,40 92,84 40,84', T),
    build(stage, done) {
      const L = S.level, n = [3, 4, 5][L], step = [46, 38, 31][L], a = Math.random() * Math.PI * 2;
      const items = shuffle([...FARBEN, 'tinte']).slice(0, n).map((f, i) => {
        const d = (i - (n - 1) / 2) * step;
        return { k: FORMEN[rnd(4)], f, rot: rnd(4) * 90, x: 150 + Math.cos(a) * d + rnd(17) - 8, y: 150 + Math.sin(a) * d + rnd(17) - 8 };
      });
      const pic = el('div', 'stapel', svg(items.map(it => form(it.k, it.f, `translate(${it.x - 65} ${it.y - 65}) scale(1.3) rotate(${it.rot} 50 50)`)).join(''), '', '0 0 300 300'));
      stage.style.setProperty('--n', n);
      const row = el('div', 'row');
      let p = 0;
      const btns = [];
      shuffle(items).forEach(it => {
        const b = el('button', 'pick', svg(form(it.k, it.f, `rotate(${it.rot} 50 50)`)) + '<b></b>');
        tap(b, () => {
          if (b.classList.contains('right')) return;
          if (it !== items[p]) {
            no(); wobble(b);
            if (L) { p = 0; btns.forEach(o => { o.classList.remove('right'); o.lastChild.textContent = ''; }); }
            return;
          }
          b.classList.add('right'); b.lastChild.textContent = ++p; tone(440 + p * 60, 0, .1);
          if (p === n) { ok(); done(); }
        });
        btns.push(b); row.append(b);
      });
      stage.append(pic, row);
    } },

  { id: 'spiegel', title: 'spiegel', color: 'gruen', say: 'Male das Spiegelbild auf die andere Seite der roten Linie.',
    icon: `<path d="M42 22A28 28 0 0 0 42 78Z" fill="${T}"/>` + box(47, 8, 6, 84, P) + `<path d="M58 22A28 28 0 0 1 58 78Z" fill="${P}"/>`,
    build(stage, done) {
      const L = S.level, quer = L === 2 && rnd(2) === 1;
      const W = quer ? 5 : [3, 4, 4][L], H = quer ? 3 : [4, 4, 5][L];
      const farben = pick(['blau', 'gruen', 'gelb', 'tinte'], [1, 2, 3][L]);
      const src = muster(W, H, [5, 7, 10][L], farben);
      const target = src.map((_, i) => { const r = Math.floor(i / W), c = i % W; return quer ? src[(H - 1 - r) * W + c] : src[r * W + W - 1 - c]; });
      stage.style.setProperty('--gc', quer ? W : 2 * W + 1); stage.style.setProperty('--gr', quer ? 2 * H + 1 : H);
      const p = painter(W, H, farben, val => { if (String(val) === String(target)) { ok(); done(); } });
      const wrap = el('div', 'spiegel' + (quer ? ' quer' : ''));
      wrap.append(bild(W, H, src), el('i', 'achse'), p.box);
      stage.append(wrap, p.pal);
    } },

  { id: 'bauplan', title: 'bauplan', color: 'blau',
    icon: box(14, 14, 34, 34, P) + box(52, 14, 34, 34, T) + box(14, 52, 34, 34, T) + box(52, 52, 34, 34, P),
    build(stage, done) {
      const L = S.level, n = [3, 4, 5][L], count = [4, 6, 9][L], farben = pick(FARBEN, [1, 2, 3][L]), r = round;
      const target = muster(n, n, count, farben), pic = bild(n, n, target);
      stage.style.setProperty('--gc', n); stage.style.setProperty('--gr', n);
      const p = painter(n, n, farben, val => {
        if (String(val) === String(target)) { ok(); return done(); }
        if (val.filter(Boolean).length >= count) { no(); wobble(p.box); setTimeout(() => { if (r === round) reveal(1800); }, 450); frozen = true; }
      });
      // Bild zeigen, dann verdecken: nachgebaut wird aus dem Kopf
      function reveal(ms) {
        frozen = true; p.clear();
        p.box.hidden = true; p.pal.style.visibility = 'hidden'; pic.hidden = false;
        setTimeout(() => {
          if (r !== round) return;
          pic.hidden = true; p.box.hidden = false; p.pal.style.visibility = ''; frozen = false;
          tell('Baue das Bild aus dem Kopf nach.');
        }, ms);
      }
      stage.append(pic, p.box, p.pal);
      reveal([2600, 3200, 3800][L]);
      return 'Merke dir das Bild.';
    } },

  { id: 'muster', title: 'muster', color: 'rot', say: 'Welches Bild fehlt im Muster?',
    icon: [0, 1, 2].flatMap(r => [0, 1, 2].map(c => r === 2 && c === 2 ? box(68, 68, 20, 20, T) : `<circle cx="${22 + c * 28}" cy="${22 + r * 28}" r="10" fill="${P}"/>`)).join(''),
    build(stage, done) {
      const L = S.level, fs = pick(FORMEN, 3), cs = pick(FARBEN, 3), flip = rnd(2);
      // leicht: Form je Zeile, Farbe je Spalte. mittel: dazu die Anzahl schräg. schwer: Form und Farbe wandern beide schräg.
      const at = (r, c) => {
        if (flip) [r, c] = [c, r];
        return L === 0 ? [fs[r], cs[c], 1] : L === 1 ? [fs[r], cs[c], 1 + (r + c) % 3] : [fs[(r + c) % 3], cs[(r + 2 * c) % 3], 1 + c];
      };
      const draw = ([f, c, k]) => svg(L === 0 ? form(f, c, 'translate(14 14) scale(.72)') :
        Array.from({ length: k }, (_, j) => form(f, c, `translate(${50 + (j - (k - 1) / 2) * 31 - 14} 36) scale(.28)`)).join(''));
      const gap = L === 0 ? 8 : rnd(9), right = at(Math.floor(gap / 3), gap % 3);
      const m = el('div', 'matrix');
      for (let i = 0; i < 9; i++) m.append(el('div', i === gap ? 'gap' : '', i === gap ? '?' : draw(at(Math.floor(i / 3), i % 3))));
      const wrong = new Map();
      while (wrong.size < [3, 3, 5][L]) {
        const w = [...right];
        for (let t = 0; t < (L === 2 ? 1 + rnd(2) : 1); t++) {
          const a = rnd(L ? 3 : 2);
          w[a] = a === 0 ? fs[rnd(3)] : a === 1 ? cs[rnd(3)] : 1 + rnd(3);
        }
        if (String(w) !== String(right)) wrong.set(String(w), w);
      }
      stage.append(m);
      choose(stage, [{ html: draw(right), right: true }, ...[...wrong.values()].map(w => ({ html: draw(w) }))], () => {
        const g = m.querySelector('.gap'); g.innerHTML = draw(right); g.classList.add('filled');
        done();
      });
    } },

  { id: 'drehung', title: 'drehung', color: 'gelb', say: 'Welches Bild ist das gleiche, nur gedreht?',
    icon: box(14, 14, 24, 72, T) + box(38, 62, 30, 24, T) + `<path d="M56 16A30 30 0 0 1 86 46" fill="none" stroke="${P}" stroke-width="8"/>` + poly('74,44 98,44 86,60', P),
    build(stage, done) {
      const L = S.level, n = [3, 3, 4][L], count = [4, 5, 7][L], farben = pick(FARBEN, [2, 2, 3][L]);
      const rot = g => g.map((_, i) => g[(n - 1 - i % n) * n + Math.floor(i / n)]); // 90 Grad im Uhrzeigersinn
      const mir = g => g.map((_, i) => g[Math.floor(i / n) * n + n - 1 - i % n]);
      const all = g => { const o = []; for (let k = 0, h = g; k < 4; k++, h = rot(h)) o.push(h, mir(h)); return o; };
      // Nur Bilder ohne Symmetrie: sonst wäre ein Spiegelbild auch eine Drehung
      let g, forms;
      do { g = muster(n, n, count, farben); forms = all(g); } while (new Set(forms.map(String)).size < 8);
      const draw = h => svg(box(0, 0, n * 10, n * 10, P) + h.map((f, i) => {
        if (!f) return '';
        const x = i % n * 10, y = Math.floor(i / n) * 10;
        return f === farben[0] ? `<circle cx="${x + 5}" cy="${y + 5}" r="5" fill="${C[f]}"/>` : box(x, y, 10, 10, C[f]);
      }).join(''), 'gitter', `0 0 ${n * 10} ${n * 10}`);
      const items = [{ html: draw(forms[2 * (1 + rnd(3))]), right: true }];
      pick([1, 3, 5, 7], [2, 3, 3][L]).forEach(i => items.push({ html: draw(forms[i]) }));
      if (L === 2) {
        // Zwei Fälschungen: richtig gedreht, aber ein Feld ist verrutscht
        const known = new Set(forms.map(String));
        while (items.length < 6) {
          const h = [...g], full = pick(h.map((f, i) => f ? i : -1).filter(i => i >= 0), 1)[0], empty = pick(h.map((f, i) => f ? -1 : i).filter(i => i >= 0), 1)[0];
          h[empty] = h[full]; h[full] = '';
          const v = all(h)[2 * rnd(4)];
          if (!known.has(String(v))) { known.add(String(v)); items.push({ html: draw(v) }); }
        }
      }
      stage.append(el('div', 'vorlage', draw(g)));
      choose(stage, items, done);
    } },

  { id: 'fracht', title: 'fracht', color: 'gruen',
    icon: box(10, 30, 80, 38, P) + rad(30, 74, 10) + rad(70, 74, 10) + [30, 50, 70].map(x => `<circle cx="${x}" cy="48" r="6" fill="${T}"/>`).join(''),
    build(stage, done) {
      const L = S.level, n = [4, 5, 6][L], [lo, hi] = [[1, 5], [2, 8], [3, 9]][L], take = [2, 2 + rnd(2), 3][L];
      let vals;
      do { vals = Array.from({ length: n }, () => lo + rnd(hi - lo + 1)); } while (new Set(vals).size < n - 1);
      const target = pick(vals.map((_, i) => i), take).reduce((s, i) => s + vals[i], 0);
      const dots = k => svg(Array.from({ length: k }, (_, i) => `<circle cx="${12 + i % 3 * 18}" cy="${12 + Math.floor(i / 3) * 18}" r="7" fill="${T}"/>`).join(''), 'punkte', '0 0 60 60');
      stage.style.setProperty('--n', n);
      const head = el('div', 'row zug', fz(FAHRZEUGE[2]) + `<span class="ziel">${target}</span>`);
      const row = el('div', 'row');
      const sel = new Set();
      vals.forEach((v, i) => {
        const b = el('button', 'pick wagen', L === 2 ? `<b>${v}</b>` : dots(v) + (L ? `<b>${v}</b>` : ''));
        tap(b, () => {
          if (sel.has(i)) { sel.delete(i); b.classList.remove('sel'); return; }
          sel.add(i); b.classList.add('sel'); tone(440 + sel.size * 60, 0, .08);
          const sum = [...sel].reduce((s, j) => s + vals[j], 0);
          if (sum === target) { [...row.children].forEach((o, j) => { if (sel.has(j)) o.classList.add('right'); }); ok(); done(); }
          else if (sum > target) { sel.clear(); [...row.children].forEach(o => o.classList.remove('sel')); fail(row); }
        });
        row.append(b);
      });
      stage.append(head, row);
      return `Welche Wagen ergeben zusammen genau ${target}? Tippe sie an.`;
    } },

  { id: 'kurier', title: 'kurier', color: 'blau', say: 'Tippe die Pfeile für den ganzen Weg zum gelben Kreis. Dann drücke auf Los.',
    icon: box(10, 62, 24, 24, T) + `<path d="M22 62V26H62" fill="none" stroke="${P}" stroke-width="8"/><circle cx="76" cy="26" r="15" fill="${P}"/>`,
    build(stage, done) {
      const L = S.level, W = [4, 5, 6][L], H = [3, 4, 5][L], r = round;
      const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
      const nb = (i, d) => { const x = i % W + DX[d], y = Math.floor(i / W) + DY[d]; return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
      let start, goal, blocked, dist;
      do {
        const cells = shuffle(Array.from({ length: W * H }, (_, i) => i));
        [start, goal] = cells; blocked = new Set(cells.slice(2, 2 + [2, 5, 9][L]));
        const d = new Map([[start, 0]]), q = [start];
        for (let h = 0; h < q.length; h++) for (let k = 0; k < 4; k++) {
          const j = nb(q[h], k);
          if (j >= 0 && !blocked.has(j) && !d.has(j)) { d.set(j, d.get(q[h]) + 1); q.push(j); }
        }
        dist = d.get(goal);
      } while (!(dist >= [4, 6, 9][L]));
      const max = dist + [2, 1, 0][L], v = pick(FAHRZEUGE, 1)[0], xy = i => [i % W * 100, Math.floor(i / W) * 100];
      let s = box(0, 0, W * 100, H * 100, P) + '<path class="linien" d="';
      for (let x = 1; x < W; x++) s += `M${x * 100} 0V${H * 100}`;
      for (let y = 1; y < H; y++) s += `M0 ${y * 100}H${W * 100}`;
      s += '"/>' + [...blocked].map(i => box(...xy(i), 100, 100, T)).join('');
      s += `<circle cx="${xy(goal)[0] + 50}" cy="${xy(goal)[1] + 50}" r="34" fill="${C.gelb}"/>`;
      s += `<g class="kfz"><svg x="12" y="12" width="76" height="76" viewBox="0 0 100 100">${v.bild(C[v.farbe === 'gelb' ? 'rot' : v.farbe])}</svg></g>`;
      s += `<rect class="rahmen" width="${W * 100}" height="${H * 100}"/>`;
      const board = el('div', 'feld', svg(s, '', `0 0 ${W * 100} ${H * 100}`));
      board.style.setProperty('--w', W); board.style.setProperty('--h', H);
      const car = board.querySelector('.kfz');
      const place = i => { const [x, y] = xy(i); car.style.transform = `translate(${x}px,${y}px)`; };
      place(start);
      const prog = [], slots = el('div', 'slots'), ctrl = el('div', 'row ctrl');
      slots.style.setProperty('--n', max);
      const draw = () => { slots.innerHTML = Array.from({ length: max }, (_, i) => `<i>${prog[i] != null ? svg(PFEIL(prog[i])) : ''}</i>`).join(''); };
      draw();
      let running = false;
      [3, 0, 2, 1].forEach(d => {
        const b = el('button', 'btn', svg(PFEIL(d)));
        tap(b, () => { if (running) return; if (prog.length >= max) { no(); wobble(slots); return; } prog.push(d); draw(); tone(480, 0, .05); });
        ctrl.append(b);
      });
      const del = el('button', 'btn', svg(ICON.weg)), go = el('button', 'btn go', svg(ICON.los));
      tap(del, () => { if (running) return; prog.pop(); draw(); });
      tap(go, () => {
        if (running || !prog.length) return;
        running = true;
        let pos = start, k = 0;
        const step = () => {
          if (r !== round) return;
          const j = k < prog.length ? nb(pos, prog[k]) : -1;
          if (j < 0 || blocked.has(j)) { // Wand, Rand oder Befehle zu Ende
            no(); wobble(board);
            setTimeout(() => { if (r !== round) return; place(start); if (L === 2) { prog.length = 0; draw(); } running = false; }, 700);
            return;
          }
          pos = j; k++; place(pos); tone(330 + k * 30, 0, .08);
          if (pos === goal) { ok(); done(); return; }
          setTimeout(step, 360);
        };
        step();
      });
      ctrl.append(del, go);
      stage.append(board, slots, ctrl);
    } },

  { id: 'inventur', title: 'inventur', color: 'rot',
    icon: `<circle cx="26" cy="30" r="14" fill="${P}"/><circle cx="70" cy="66" r="14" fill="${P}"/><circle cx="30" cy="72" r="14" fill="${T}"/>` + poly('68,14 86,46 50,46', T),
    build(stage, done) {
      const L = S.level, total = [10, 16, 22][L], n = [3, 4, 5][L] + rnd([3, 4, 5][L]);
      const tf = pick(FORMEN, 1)[0], tc = pick(FARBEN, 1)[0], of = FORMEN.filter(f => f !== tf), oc = FARBEN.filter(c => c !== tc);
      const items = [];
      const add = (f, c) => {
        const s = L === 2 ? 26 + rnd(15) : [46, 38][L];
        let x, y, t = 0;
        do { x = s / 2 + 4 + Math.random() * (392 - s); y = s / 2 + 4 + Math.random() * (232 - s); }
        while (++t < 400 && items.some(o => Math.hypot(o.x - x, o.y - y) < (o.s + s) / 2 * (L === 2 ? .9 : 1.1)));
        items.push({ f, c, s, x, y, rot: L ? rnd(4) * 90 : 0 });
      };
      for (let i = 0; i < n; i++) add(tf, tc);
      // Die übrigen gleichen dem Gesuchten in Form oder Farbe
      for (let i = n; i < total; i++) i % 2 ? add(tf, oc[rnd(3)]) : add(of[rnd(3)], L ? tc : FARBEN[rnd(4)]);
      const pic = el('div', 'lager', svg(shuffle(items).map(o => form(o.f, o.c, `translate(${o.x - o.s / 2} ${o.y - o.s / 2}) scale(${o.s / 100}) rotate(${o.rot} 50 50)`)).join(''), '', '0 0 400 240'));
      // Aufeinanderfolgende Zahlen; die richtige steht an zufälliger Stelle, auch am Rand
      const k = [3, 4, 5][L], first = Math.max(1, n - rnd(k)), opts = Array.from({ length: k }, (_, i) => first + i);
      stage.append(el('div', 'frage', svg(form(tf, tc)) + '<b>?</b>'), pic);
      choose(stage, opts.map(v => ({ html: `<b>${v}</b>`, right: v === n })), done, 'num');
      // Zahlen bleiben in der Reihenfolge
      const row = stage.lastChild;
      [...row.children].sort((a, b) => a.textContent - b.textContent).forEach(b => row.append(b));
      return `Wie viele ${FARBNAME[tc]} ${FORMNAME[tf]} zählst du?`;
    } },
];

/* ---------- Ablauf ---------- */
const home = $('#home'), play = $('#play'), stage = $('#stage'), cheer = $('#cheer');
const STUFEN = ['leicht', 'mittel', 'schwer'];

function garageSize() { return Math.min(FAHRZEUGE.length, Math.floor(S.stars / 3)); }
function refresh() {
  document.querySelectorAll('.starcount').forEach(n => { n.textContent = S.stars; });
  $('#sound').innerHTML = svg(S.sound ? ICON.tonAn : ICON.tonAus);
  $('#level').innerHTML = `<span class="lv">${[0, 1, 2].map(i => `<i${i <= S.level ? ' class="on"' : ''}></i>`).join('')}</span><span>${STUFEN[S.level]}</span>`;
  const g = garageSize();
  $('#garage').innerHTML = FAHRZEUGE.map((v, i) => `<span class="${i < g ? '' : 'locked'}">${fz(v)}</span>`).join('');
}

function show(kind) {
  current = kind; solved = false; frozen = false; round++;
  cheer.hidden = true;
  stage.innerHTML = ''; stage.removeAttribute('style'); stage.className = kind.id;
  tell(kind.build(stage, onSolved) || kind.say);
  $('#task').textContent = kind.title;
}
function nextPuzzle() {
  if (mode !== 'mix') return show(mode);
  if (!queue.length) { queue = shuffle(KINDS); if (queue[0] === current) queue.push(queue.shift()); }
  show(queue.shift());
}
function onSolved() {
  if (solved) return;
  solved = true;
  const before = garageSize();
  S.stars++; save(); refresh();
  const gained = garageSize() > before ? FAHRZEUGE[before] : null, r = round;
  setTimeout(() => {
    if (r !== round) return; // inzwischen wurde weitergeblättert
    win(); confetti();
    $('#prize').innerHTML = gained ? `${fz(gained)}<small>neu in deiner garage</small>` : '<i class="dot"></i>';
    cheer.hidden = false;
    document.querySelectorAll('.stars').forEach(wobble);
  }, 650);
}
function confetti() {
  for (let i = 0; i < 18; i++) {
    const c = el('span', 'confetti ' + ['kreis', 'quadrat', 'dreieck'][i % 3]);
    const a = Math.random() * Math.PI * 2, d = 25 + Math.random() * 30;
    c.style.background = C[FARBEN[i % 4]];
    c.style.setProperty('--dx', Math.cos(a) * d + 'vmin');
    c.style.setProperty('--dy', Math.sin(a) * d + 'vmin');
    c.style.setProperty('--rot', rnd(360) - 180 + 'deg');
    play.append(c);
    setTimeout(() => c.remove(), 1400);
  }
}
function start(m) {
  mode = m; queue = [];
  home.hidden = true; play.hidden = false;
  nextPuzzle();
}

/* ---------- Bauen: Gleise, Strassen, Wasser, Stadt und Natur frei auf ein Raster legen; dann fahren Züge, Autos, Schiffe und Flieger ---------- */
// Seiten eines Feldes: 0 oben, 1 rechts, 2 unten, 3 links. Jedes Teil ist für Drehung 0 gezeichnet.
const BW = 16, BH = 10, BPLAETZE = 6, GRAU = '#b9b5aa';
const linie = (d, f, w, extra) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"${extra || ''}/>`;
const kreis = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const klein = (bild, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${bild}</g>`;
const stand = s => `<g class="nurstand">${s}</g>`; // nur sichtbar, solange nichts fährt
const SCHWELLEN = [10, 30, 50, 70, 90].map(x => `M${x} 36V64`).join('');
const BOGEN = 'M0 50A50 50 0 0 1 50 100';
const BOGENSCHWELLEN = [-75, -45, -15].map(g => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return `M${36 * c} ${100 + 36 * s}L${64 * c} ${100 + 64 * s}`; }).join('');
const gleis = f => linie(SCHWELLEN, f || T, 5) + linie('M0 50H100', f || T, 7);
const gleisbogen = f => linie(BOGENSCHWELLEN, f || T, 5) + linie(BOGEN, f || T, 7);
const hoch = s => `<g transform="translate(0 100) scale(1 -1)">${s}</g>`;
const strich = ' stroke-dasharray="12 13" stroke-dashoffset="6"';
const fahrbahn = linie('M0 50H100', T, 40) + linie('M0 50H100', P, 4, strich);
const fenster = (xs, ys, w, h) => ys.flatMap(y => xs.map(x => box(x, y, w, h, P))).join('');
const MEERFELD = box(0, 0, 100, 100, C.blau), WELLEN = linie('M12 30H48M52 60H88M20 84H44', P, 5);
const ALLE = [[3, 1], [0, 2], [3, 0], [0, 1], [1, 2], [2, 3]];
const TEILE = {
  // Schiene
  gerade: { gleis: [[3, 1]], bild: () => gleis() },
  kurve: { gleis: [[3, 2]], bild: () => gleisbogen() },
  kreuzung: { gleis: [[3, 1], [0, 2]], bild: () => gleis() + `<g transform="rotate(90 50 50)">${gleis()}</g>` },
  // Weichen: von links kommend geht es je nach Stellung geradeaus oder zur Seite (abzweig)
  weiche: { gleis: [[3, 1], [3, 2]], abzweig: 2, bild: s => s ? gleis(GRAU) + gleisbogen() : gleisbogen(GRAU) + gleis() },
  weiche2: { gleis: [[3, 1], [3, 0]], abzweig: 0, bild: s => s ? gleis(GRAU) + hoch(gleisbogen()) : hoch(gleisbogen(GRAU)) + gleis() },
  bahnhof: { gleis: [[3, 1]], start: true, halt: true, bild: () => box(8, 6, 84, 22, C.gelb) + box(8, 0, 84, 8, T) + box(40, 10, 20, 14, C.rot) + gleis() },
  depot: { gleis: [[3, 3]], start: true, bild: () => linie('M10 36V64M30 36V64', T, 5) + linie('M0 50H50', T, 7) + box(46, 18, 50, 66, C.rot) + box(46, 10, 50, 10, T) + box(46, 36, 20, 28, T) },
  tunnel: { gleis: [[3, 1]], bild: () => gleis(), drueber: `<path d="M22 86V46A28 28 0 0 1 78 46V86Z" fill="${T}"/>` + box(40, 8, 20, 10, C.rot) },
  bruecke: { gleis: [[3, 1]], wasser: [[0, 2]], bild: () => MEERFELD + linie('M8 16H40M58 86H92', P, 5) + box(0, 30, 100, 40, P) + gleis() + box(0, 26, 100, 6, C.gelb) + box(0, 68, 100, 6, C.gelb) },
  uebergang: { gleis: [[3, 1]], strasse: [[0, 2]], bild: () => linie('M50 0V100', T, 40) + gleis() + linie('M30 50H70', P, 7) + linie('M50 36V64', P, 5) + box(14, 14, 8, 8, C.rot) + box(78, 78, 8, 8, C.rot) },
  // Strasse
  strasse: { strasse: [[3, 1]], bild: () => fahrbahn },
  skurve: { strasse: [[3, 2]], bild: () => linie(BOGEN, T, 40) + linie(BOGEN, P, 4, ' stroke-dasharray="12 14" stroke-dashoffset="6"') },
  sdrei: { strasse: [[3, 1], [3, 2], [1, 2]], bild: () => linie('M0 50H100M50 50V100', T, 40) },
  skreuz: { strasse: ALLE, bild: () => linie('M0 50H100M50 0V100', T, 40) },
  zebra: { strasse: [[3, 1]], bild: () => linie('M0 50H100', T, 40) + [33, 43, 53, 63].map(y => box(36, y, 28, 5, P)).join('') + box(36, 20, 28, 6, C.gelb) + box(36, 74, 28, 6, C.gelb) },
  parkplatz: { strasse: [[3, 3]], bild: () => linie('M0 50H40', T, 40) + box(34, 8, 60, 84, T) + linie('M54 8V38M74 8V38M54 62V92M74 62V92', P, 3) + box(58, 13, 12, 22, C.rot) + box(78, 66, 12, 22, C.gelb) + box(38, 66, 12, 22, C.blau) },
  tankstelle: { strasse: [[3, 1]], bild: () => fahrbahn + box(16, 0, 68, 9, C.gelb) + box(28, 9, 7, 16, C.rot) + box(65, 9, 7, 16, C.rot) + box(46, 9, 8, 12, T) },
  sbruecke: { strasse: [[3, 1]], wasser: [[0, 2]], bild: () => MEERFELD + linie('M8 12H40M58 90H92', P, 5) + fahrbahn + box(0, 24, 100, 6, C.gelb) + box(0, 70, 100, 6, C.gelb) },
  // Wasser und Luft
  wasser: { arten: 2, wasser: ALLE, bild: s => MEERFELD + (s ? '' : WELLEN) },
  hafen: { wasser: ALLE, hafen: true, bild: () => MEERFELD + linie('M52 60H88M20 84H44', P, 5) + box(0, 0, 100, 22, GRAU) + box(22, 22, 10, 26, GRAU) + box(64, 2, 8, 16, C.rot) + box(64, 2, 26, 5, C.rot) + box(10, 5, 14, 12, C.gelb) + box(40, 5, 14, 12, C.rot) },
  insel: { arten: 2, bild: s => MEERFELD + (s ? kreis(50, 52, 34, C.gruen) + kreis(40, 46, 11, C.gelb) + kreis(62, 60, 7, T) : kreis(50, 60, 30, C.gelb) + box(47, 26, 6, 34, T) + kreis(50, 24, 15, C.gruen)) },
  leuchtturm: { arten: 1, bild: () => MEERFELD + box(24, 84, 52, 10, T) + poly('36,84 43,28 57,28 64,84', P) + poly('40.5,48 59.5,48 61.5,64 38.5,64', C.rot) + box(40, 14, 20, 14, C.gelb) + poly('36,14 50,2 64,14', T) },
  flughafen: { arten: 1, luft: 'flugzeug', bild: () => box(0, 0, 100, 100, GRAU) + box(0, 28, 100, 44, T) + linie('M6 50H94', P, 4, strich) + box(8, 6, 16, 14, C.gelb) + stand(klein(FAHRZEUGE[7].bild(C.blau), 18, 18, .64)) },
  heli: { arten: 1, luft: 'heli', bild: () => box(8, 8, 84, 84, T) + kreis(50, 50, 33, C.gelb) + linie('M40 36V64M60 36V64M40 50H60', T, 6) + stand(klein(FAHRZEUGE[8].bild(C.rot), 18, 18, .64)) },
  rampe: { arten: 1, luft: 'rakete', bild: () => box(12, 86, 76, 8, T) + box(74, 16, 6, 70, C.rot) + linie('M56 36H74M56 62H74', C.rot, 4) + stand(klein(FAHRZEUGE[6].bild(C.rot), 10, 8, .8)) },
  // Stadt: nochmals antippen wechselt die Ausführung
  haus: { arten: 3, bild: s => box(20, 46, 60, 42, C[['rot', 'blau', 'gelb'][s]]) + poly('10,46 50,12 90,46', T) + box(44, 62, 14, 26, P) },
  hochhaus: { arten: 3, bild: s => box(26, 8, 48, 80, C[['blau', 'rot', 'tinte'][s]]) + fenster([34, 54], [16, 32, 48, 64], 12, 9) },
  laden: { arten: 3, bild: s => box(14, 36, 72, 52, C[['gelb', 'rot', 'blau'][s]]) + box(8, 26, 84, 12, T) + [8, 32, 56, 80].map(x => box(x, 26, 12, 12, P)).join('') + box(22, 50, 28, 22, P) + box(58, 52, 16, 36, T) },
  schule: { arten: 1, bild: () => box(8, 42, 84, 46, C.gelb) + poly('34,42 50,16 66,42', C.rot) + kreis(50, 33, 5, P) + fenster([16, 72], [50, 68], 12, 10) + box(43, 62, 14, 26, T) },
  spital: { arten: 1, bild: () => box(16, 16, 68, 72, T) + box(21, 21, 58, 67, P) + box(44, 28, 12, 34, C.rot) + box(33, 39, 34, 12, C.rot) + box(43, 70, 14, 18, T) },
  kirche: { arten: 1, bild: () => box(14, 30, 22, 58, T) + poly('10,30 25,4 40,30', C.rot) + kreis(25, 46, 5, P) + box(36, 54, 50, 34, C.blau) + poly('36,54 61,32 86,54', T) + kreis(61, 68, 7, P) },
  feuerwehr: { arten: 1, bild: () => box(70, 8, 14, 22, C.rot) + box(66, 4, 22, 6, T) + box(10, 36, 80, 52, C.rot) + box(10, 28, 80, 10, T) + box(18, 54, 28, 34, P) + box(54, 54, 28, 34, P) + linie('M18 66H46M54 66H82M18 77H46M54 77H82', C.rot, 2) },
  fabrik: { arten: 2, bild: s => box(70, 10, 12, 44, T) + poly('10,54 10,34 36,54 36,34 62,54', C[['rot', 'blau'][s]]) + box(10, 54, 80, 34, C[['rot', 'blau'][s]]) + fenster([20, 44, 68], [64], 12, 12) },
  kran: { arten: 1, bild: () => box(28, 82, 34, 8, T) + box(41, 16, 8, 68, C.gelb) + box(18, 16, 76, 7, C.gelb) + box(18, 23, 12, 12, T) + linie('M82 22V54', T, 3) + box(74, 54, 16, 12, C.rot) },
  burg: { arten: 1, bild: () => box(49, 10, 3, 32, T) + poly('52,10 70,16 52,22', C.rot) + box(22, 42, 56, 46, GRAU) + [8, 70].map(x => box(x, 26, 22, 62, T) + box(x, 16, 6, 10, T) + box(x + 16, 16, 6, 10, T)).join('') + `<path d="M40 88V68A10 10 0 0 1 60 68V88Z" fill="${T}"/>` },
  zelt: { arten: 1, bild: () => box(49, 4, 3, 16, T) + poly('52,4 68,9 52,14', C.blau) + poly('8,88 50,18 92,88', C.rot) + poly('36,88 50,18 64,88', C.gelb) + poly('43,88 50,62 57,88', T) },
  spielplatz: { arten: 1, bild: () => box(4, 4, 92, 92, C.gelb) + linie('M18 84L30 22H70L82 84', T, 5) + linie('M42 22V58M58 22V58', T, 3) + box(38, 58, 24, 6, C.rot) + kreis(20, 20, 8, C.blau) },
  // Natur
  baum: { arten: 3, bild: s => box(46, 56, 8, 32, T) + [kreis(50, 38, 26, C.gruen), poly('50,8 80,62 20,62', C.gruen), kreis(34, 44, 18, C.gruen) + kreis(64, 38, 22, C.gruen)][s] },
  wiese: { arten: 3, bild: s => box(0, 0, 100, 100, C.gruen) + (s === 1 ? kreis(28, 34, 7, C.gelb) + kreis(68, 62, 7, C.gelb) + kreis(40, 78, 7, P) : s === 2 ? kreis(50, 50, 30, C.gelb) : '') },
  tier: { arten: 2, bild: s => box(0, 0, 100, 100, C.gruen) + (s ? box(34, 62, 6, 18, T) + box(58, 62, 6, 18, T) + kreis(48, 52, 21, P) + kreis(72, 44, 10, T)
    : box(28, 62, 7, 20, T) + box(60, 62, 7, 20, T) + box(22, 38, 52, 28, P) + box(64, 28, 20, 20, P) + kreis(38, 50, 8, T) + kreis(58, 46, 5, T) + box(78, 40, 6, 8, C.rot)) },
  feld: { arten: 3, bild: s => box(0, 0, 100, 100, s === 2 ? C.gruen : C.gelb) + (s === 1 ? [20, 50, 80].flatMap(y => [20, 50, 80].map(x => kreis(x, y, 6, C.rot))).join('') : linie('M0 20H100M0 40H100M0 60H100M0 80H100', s ? C.gelb : C.gruen, 5)) },
  teich: { arten: 1, bild: () => box(0, 0, 100, 100, C.gruen) + `<ellipse cx="50" cy="52" rx="38" ry="28" fill="${C.blau}"/>` + kreis(36, 46, 7, C.gruen) + kreis(64, 60, 5, C.gruen) },
  berg: { arten: 2, bild: s => s ? `<path d="M2 90A32 32 0 0 1 66 90Z" fill="${C.gruen}"/><path d="M40 90A29 24 0 0 1 98 90Z" fill="${T}"/>` : poly('4,90 50,10 96,90', T) + poly('50,22 61,42 53,37 47,44 40,40', P) },
  fels: { arten: 2, bild: s => s ? kreis(34, 68, 20, GRAU) + kreis(66, 60, 26, T) : poly('12,86 26,44 54,28 82,52 90,86', GRAU) + poly('54,28 82,52 90,86 60,86', T) },
  sand: { arten: 3, bild: s => box(0, 0, 100, 100, C.gelb) + (s === 1 ? box(48, 50, 4, 36, T) + `<path d="M20 52A30 30 0 0 1 80 52Z" fill="${C.rot}"/>` : s === 2 ? box(26, 30, 42, 24, C.blau) + kreis(72, 72, 9, C.rot) : '') },
  windrad: { arten: 1, bild: () => box(47, 40, 6, 50, T) + `<g class="dreh">${box(46, 8, 8, 64, C.blau) + box(18, 36, 64, 8, C.blau)}</g>` + kreis(50, 40, 6, T) },
};
const GRUPPEN = [
  { name: 'Schiene', bild: () => gleis(), teile: ['gerade', 'kurve', 'weiche', 'weiche2', 'kreuzung', 'bahnhof', 'depot', 'tunnel', 'bruecke', 'uebergang'] },
  { name: 'Strasse', bild: () => fahrbahn, teile: ['strasse', 'skurve', 'sdrei', 'skreuz', 'zebra', 'parkplatz', 'tankstelle', 'sbruecke'] },
  { name: 'Wasser und Luft', bild: () => MEERFELD + klein(FAHRZEUGE[5].bild(C.gelb), 14, 14, .72), teile: ['wasser', 'hafen', 'insel', 'leuchtturm', 'flughafen', 'heli', 'rampe'] },
  { name: 'Stadt', bild: () => TEILE.haus.bild(0), teile: ['haus', 'hochhaus', 'laden', 'schule', 'spital', 'kirche', 'feuerwehr', 'fabrik', 'kran', 'burg', 'zelt', 'spielplatz'] },
  { name: 'Natur', bild: () => TEILE.baum.bild(0), teile: ['baum', 'wiese', 'tier', 'feld', 'teich', 'berg', 'fels', 'sand', 'windrad'] },
];
const BAU = { id: 'bauen', title: 'bauen', color: 'tinte', icon: box(10, 56, 80, 30, P) + box(20, 26, 26, 30, C.gelb) + poly('52,56 71,20 90,56', C.rot) };

const bau = $('#bau'), brett = $('#brett'), palette = $('#teile');
let B = { cur: 0, plots: Array.from({ length: BPLAETZE }, () => Array(BW * BH).fill(null)) };
// Gespeicherte Bauplätze laden; solche vom früheren Feld (12 × 8) kommen in die Mitte des grösseren
try {
  const alt = JSON.parse(localStorage.getItem('raetselbuch-bau'));
  if (alt && Array.isArray(alt.plots)) {
    alt.plots.slice(0, BPLAETZE).forEach((p, k) => {
      if (!Array.isArray(p)) return;
      if (p.length === BW * BH) B.plots[k] = p;
      else if (p.length === 96) p.forEach((c, i) => { if (c) B.plots[k][(Math.floor(i / 12) + 1) * BW + i % 12 + 2] = c; });
    });
    B.cur = Math.max(0, Math.min(BPLAETZE - 1, alt.cur | 0));
  }
} catch (e) {}
const bauSave = () => { try { localStorage.setItem('raetselbuch-bau', JSON.stringify(B)); } catch (e) {} };
let werkzeug = 'gerade', gruppe = 0, faehrt = false, fahrer = [], bauLauf = 0, rueck = [];
const feld = () => B.plots[B.cur];

function seiten(c, m) { return c && TEILE[c[0]] && TEILE[c[0]][m] ? TEILE[c[0]][m].map(([a, b]) => [(a + c[1]) % 4, (b + c[1]) % 4]) : []; }
function nachbar(i, s) { const x = i % BW + [0, 1, 0, -1][s], y = Math.floor(i / BW) + [-1, 0, 1, 0][s]; return x < 0 || y < 0 || x >= BW || y >= BH ? -1 : y * BW + x; }
const offen = (i, m, s) => i >= 0 && seiten(feld()[i], m).some(p => p.includes(s));
// Wohin geht es von der Einfahrtseite aus? Bevorzugt dorthin, wo es weitergeht; Schiffe halten meist den Kurs.
function ausfahrt(i, m, ein) {
  const c = feld()[i], d = TEILE[c[0]];
  let aus = seiten(c, m).filter(p => p.includes(ein)).map(p => p[0] === ein ? p[1] : p[0]);
  if (m === 'gleis' && d.abzweig != null && ein === (3 + c[1]) % 4) aus = [((c[2] ? d.abzweig : 1) + c[1]) % 4];
  const gut = aus.filter(s => s !== ein && offen(nachbar(i, s), m, (s + 2) % 4)), voraus = (ein + 2) % 4;
  if (m === 'wasser' && gut.includes(voraus) && Math.random() < .75) return voraus;
  const wahl = gut.length ? gut : aus;
  return wahl.length ? wahl[rnd(wahl.length)] : -1;
}
const MITTE = [[50, 0], [100, 50], [50, 100], [0, 50]];
function punkt(a, b, t) {
  const [x1, y1] = MITTE[a], [x2, y2] = MITTE[b];
  if (a === b) { const k = (1 - Math.abs(1 - 2 * t)) * .9; return [x1 + (50 - x1) * k, y1 + (50 - y1) * k]; } // Sackgasse: hinein und wieder hinaus
  if ((a + 2) % 4 === b) return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  // Bogen um die gemeinsame Ecke
  const ex = a % 2 ? x1 : x2, ey = a % 2 ? y2 : y1, w1 = Math.atan2(y1 - ey, x1 - ex);
  let d = Math.atan2(y2 - ey, x2 - ex) - w1;
  if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
  return [ex + 50 * Math.cos(w1 + d * t), ey + 50 * Math.sin(w1 + d * t)];
}

function zeichneBrett() {
  let raster = '';
  for (let x = 1; x < BW; x++) raster += `M${x * 100} 0V${BH * 100}`;
  for (let y = 1; y < BH; y++) raster += `M0 ${y * 100}H${BW * 100}`;
  let teile = '', drueber = '';
  feld().forEach((c, i) => {
    if (!c || !TEILE[c[0]]) return;
    const d = TEILE[c[0]], t = `translate(${i % BW * 100} ${Math.floor(i / BW) * 100})` + (d.arten ? '' : ` rotate(${c[1] * 90} 50 50)`);
    teile += `<g transform="${t}">${d.bild(d.arten ? c[1] % d.arten : c[2])}</g>`;
    if (d.drueber) drueber += `<g transform="${t}">${d.drueber}</g>`;
  });
  brett.innerHTML = svg(box(0, 0, BW * 100, BH * 100, '#fff') + linie(raster, '#e4e1d6', 2) + teile + '<g id="fahrer"></g>' + drueber + '<g id="flieger"></g>' + `<rect width="${BW * 100}" height="${BH * 100}" fill="none" stroke="${T}" stroke-width="6"/>`, '', `-3 -3 ${BW * 100 + 6} ${BH * 100 + 6}`);
}
function zeichnePalette() {
  $('#gruppen').innerHTML = GRUPPEN.map((g, i) => `<button data-g="${i}" class="${i === gruppe ? 'sel' : ''}" aria-label="${g.name}">${svg(g.bild())}</button>`).join('');
  $('#stuecke').innerHTML = GRUPPEN[gruppe].teile.map(t => `<button data-t="${t}" aria-label="${t}">${svg(TEILE[t].bild(0) + (TEILE[t].drueber || ''))}</button>`).join('') + `<button data-t="weg" aria-label="entfernen">${svg(ICON.weg)}</button>`;
}
function zeichneLeiste() {
  $('#plaetze').innerHTML = B.plots.map((p, i) => `<button class="btn${i === B.cur ? ' sel' : ''}" data-i="${i}" aria-label="Bauplatz ${i + 1}">${i + 1}</button>`).join('');
  $('#los').innerHTML = svg(faehrt ? box(22, 22, 56, 56, P) : ICON.los);
  $('#los').classList.toggle('stop', faehrt);
  palette.classList.toggle('aus', faehrt);
  brett.classList.toggle('faehrt', faehrt);
  palette.querySelectorAll('#stuecke button').forEach(b => b.classList.toggle('sel', b.dataset.t === werkzeug));
}

// Rückgängig: vor jedem Strich wird der Bauplatz gemerkt
function merke() { const s = JSON.stringify(feld()); if (rueck[rueck.length - 1] !== s) { rueck.push(s); if (rueck.length > 40) rueck.shift(); } }
// Setzen: leeres oder anderes Feld bekommt das Teil; dasselbe Teil nochmals antippen dreht es bzw. wechselt die Ausführung
function setze(i, neu) {
  const f = feld(), c = f[i];
  if (werkzeug === 'weg') { if (!c) return; f[i] = null; }
  else if (c && c[0] === werkzeug) { if (!neu) return; c[1] = (c[1] + 1) % (TEILE[werkzeug].arten || 4); }
  else f[i] = [werkzeug, 0, 0];
  tone(werkzeug === 'weg' ? 300 : 520, 0, .05); bauSave(); zeichneBrett();
}
function ort(e) { return new DOMPoint(e.clientX, e.clientY).matrixTransform(brett.firstChild.getScreenCTM().inverse()); }
function zelle(e) {
  const q = ort(e), x = Math.floor(q.x / 100), y = Math.floor(q.y / 100);
  return x < 0 || y < 0 || x >= BW || y >= BH ? -1 : y * BW + x;
}
let zieht = false, letzte = -1;
brett.addEventListener('pointerdown', e => {
  const i = zelle(e);
  if (i < 0) return;
  if (faehrt) { // während der Fahrt: Weichen stellen, Fahrzeuge hupen und hüpfen beim Antippen
    const c = feld()[i], q = ort(e), nah = fahrer.find(v => Math.hypot(v.x - q.x, v.y - q.y) < 70);
    if (c && TEILE[c[0]] && TEILE[c[0]].abzweig != null) { c[2] = c[2] ? 0 : 1; tone(600, 0, .06); bauSave(); zeichneBrett(); zeichneFahrer(); }
    else if (nah) { nah.hupf = .4; tone(nah.m === 'gleis' ? 392 : 494, 0, .12, 'square', .06); tone(nah.m === 'gleis' ? 392 : 494, .16, .2, 'square', .06); }
    return;
  }
  merke(); zieht = true; letzte = i; setze(i, true);
});
brett.addEventListener('pointermove', e => { if (!zieht || faehrt) return; const i = zelle(e); if (i >= 0 && i !== letzte) { letzte = i; setze(i, false); } });
['pointerup', 'pointercancel', 'pointerleave'].forEach(n => brett.addEventListener(n, () => { zieht = false; }));

// Fahren: Züge mit Wagen ab Bahnhof und Depot, Autos auf den Strassen, Schiffe auf dem Wasser, Flieger ab Flughafen, Landeplatz und Rampe
const WAGEN = (c, k) => box(6, 40, 88, 30, c) + (k % 2 ? box(18, 28, 26, 12, C.gelb) + box(52, 24, 24, 16, T) : box(14, 46, 16, 12, P) + box(42, 46, 16, 12, P) + box(70, 46, 16, 12, P)) + box(0, 60, 6, 5, T) + box(94, 60, 6, 5, T) + rad(28, 76, 9) + rad(72, 76, 9);
// [Fahrzeug, Farbe, zeigt nach links, Tempo]
const AUTOS = [[0, 'rot', false, 2.3], [1, 'gelb', false, 1.8], [3, 'gruen', false, 1.6], [0, 'blau', false, 2.6], [4, 'gruen', true, 1.2], [9, 'rot', false, 1.4]];
const BOOTE = [[5, 'gelb', 1.1], [10, 'rot', .9], [5, 'rot', 1.3]];
const bildAn = (x, y, bild, s, spiegeln, unten) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="translate(${-50 * s} ${-(unten ? 69 : 50) * s}) scale(${s.toFixed(3)})"><g${spiegeln ? ' transform="translate(100 0) scale(-1 1)"' : ''}>${bild}</g></g></g>`;
function zeichneFahrer() {
  const g = brett.querySelector('#fahrer'), l = brett.querySelector('#flieger');
  if (!g) return;
  let boden = '', luft = '';
  fahrer.forEach(v => {
    const hupf = v.hupf > 0 ? -18 * Math.sin(Math.PI * (1 - v.hupf / .4)) : 0, spiegeln = v.rechts === v.linksbild;
    if (v.m === 'luft') { if (!v.weg) luft += bildAn(v.x, v.y + hupf, v.bild, v.s, v.fest ? false : spiegeln, false); return; }
    (v.wg || []).forEach((w, k) => { boden += bildAn(w[0], w[1], WAGEN(v.farbe, k), .64, false, true); });
    boden += bildAn(v.x, v.y + hupf, v.bild, .64, spiegeln, true);
  });
  g.innerHTML = boden; l.innerHTML = luft;
}
function fliege(v, dt) {
  v.zeit += dt;
  const z = v.zeit;
  if (v.art === 'flugzeug') { // startet nach rechts, kommt von links zurück und landet
    const L = BW * 100 + 240, s = Math.max(0, Math.min(L, (z - 1.5) * 330)), h = Math.sin(Math.PI * s / L);
    v.x = v.hx + s; if (v.x > BW * 100 + 120) v.x -= L;
    v.y = v.hy - 60 * h; v.s = .64 + .4 * h; v.rechts = true;
    if (z > 1.5 + L / 330 + 2) v.zeit = 0;
  } else if (v.art === 'heli') { // dreht eine Runde über dem Bauplatz
    const a = Math.max(0, Math.min(1, (z - 1.2) / 7)) * 2 * Math.PI, rx = v.hx > BW * 50 ? -1 : 1, ry = v.hy < 330 ? 1 : -1;
    v.x = v.hx + rx * 300 * Math.sin(a); v.y = v.hy + ry * 110 * (1 - Math.cos(a)); v.s = .64 + .15 * (1 - Math.cos(a));
    if (a > 0 && a < 2 * Math.PI) v.rechts = rx * Math.cos(a) > 0;
    if (z > 1.2 + 7 + 1.5) v.zeit = 0;
  } else { // Rakete: steigt auf, ist kurz weg und landet wieder
    const tr = Math.sqrt((v.hy + 200) / 220), u = z - 2;
    const hoehe = u < 0 ? 0 : u < tr ? 220 * u * u : u < tr + 1.5 ? -1 : u < 2 * tr + 1.5 ? 220 * (2 * tr + 1.5 - u) ** 2 : 0;
    v.weg = hoehe < 0; v.y = v.hy - Math.max(0, hoehe);
    if (u > 2 * tr + 1.5) v.zeit = 0;
  }
}
function losfahren() {
  const f = feld(), mit = m => f.map((c, i) => seiten(c, m).length ? i : -1).filter(i => i >= 0);
  const verteilt = (a, n) => Array.from({ length: n }, (_, k) => a[Math.floor(k * a.length / n)]);
  const gleise = mit('gleis'), strassen = mit('strasse'), starts = gleise.filter(i => TEILE[f[i][0]].start).slice(0, 4);
  const neu = (i, m, bild, linksbild, tempo) => { const ein = seiten(f[i], m)[0][0]; return { i, m, ein, aus: ausfahrt(i, m, ein), t: .5, bild, linksbild, tempo, rechts: true, x: i % BW * 100 + 50, y: Math.floor(i / BW) * 100 + 50 }; };
  fahrer = (starts.length ? starts : gleise.slice(0, 1)).map((i, k) => {
    const farbe = C[['blau', 'rot', 'gruen', 'gelb'][k]];
    return Object.assign(neu(i, 'gleis', FAHRZEUGE[2].bild(farbe), true, 1.9), { farbe, wagen: 2, spur: [], wg: [], pfad: [i] });
  });
  if (strassen.length) verteilt(strassen, Math.min(AUTOS.length, 1 + Math.floor(strassen.length / 6))).forEach((i, k) => { const [n, farbe, links, tempo] = AUTOS[k]; fahrer.push(neu(i, 'strasse', FAHRZEUGE[n].bild(C[farbe]), links, tempo)); });
  // Schiffe brauchen offenes Wasser: Felder mit mindestens einem Wassernachbarn, Häfen zuerst
  const see = mit('wasser').filter(i => TEILE[f[i][0]].wasser === ALLE && [0, 1, 2, 3].some(s => offen(nachbar(i, s), 'wasser', (s + 2) % 4)));
  const haefen = see.filter(i => TEILE[f[i][0]].hafen);
  if (see.length >= 2) [...haefen, ...verteilt(see, 3)].slice(0, Math.min(BOOTE.length, 1 + Math.floor(see.length / 8))).forEach((i, k) => { const [n, farbe, tempo] = BOOTE[k]; fahrer.push(neu(i, 'wasser', FAHRZEUGE[n].bild(C[farbe]), false, tempo)); });
  const zahl = {};
  f.forEach((c, i) => {
    const art = c && TEILE[c[0]] && TEILE[c[0]].luft;
    if (!art) return;
    zahl[art] = (zahl[art] || 0) % 6 + 1; // jeder Platz fliegt, gestaffelt in Sechsergruppen
    const hx = i % BW * 100 + 50, hy = Math.floor(i / BW) * 100 + (art === 'rakete' ? 48 : 50);
    fahrer.push({ m: 'luft', art, hx, hy, x: hx, y: hy, zeit: -zahl[art] * 1.5 + 1.5 - (art === 'heli' ? .6 : 0), rechts: true, fest: art === 'rakete', linksbild: art === 'heli', s: art === 'rakete' ? .8 : .64,
      bild: FAHRZEUGE[{ flugzeug: 7, heli: 8, rakete: 6 }[art]].bild(art === 'flugzeug' ? C.blau : C.rot) });
  });
  if (!fahrer.length) { no(); wobble(brett); return; }
  faehrt = true; zeichneLeiste(); tone(392, 0, .18, 'triangle', .1); tone(392, .25, .3, 'triangle', .1);
  const lauf = ++bauLauf;
  let zuvor = performance.now();
  const bild = jetzt => {
    if (lauf !== bauLauf || !faehrt) return;
    const dt = Math.min(.1, (jetzt - zuvor) / 1000); zuvor = jetzt;
    const zuege = fahrer.filter(v => v.m === 'gleis');
    fahrer.forEach(v => {
      if (v.hupf > 0) v.hupf -= dt;
      if (v.m === 'luft') return fliege(v, dt);
      if (v.aus < 0) return;
      if (v.halt > 0) { v.halt -= dt; return; }
      const zuvorT = v.t;
      v.t += dt * v.tempo;
      // Züge halten an jedem Bahnhof kurz an
      if (v.m === 'gleis' && zuvorT < .5 && v.t >= .5 && TEILE[f[v.i][0]].halt) { v.t = .5; v.halt = 1.3; tone(330, 0, .12, 'triangle', .05); }
      while (v.t >= 1) {
        const n = nachbar(v.i, v.aus), weiter = offen(n, v.m, (v.aus + 2) % 4);
        // Autos warten vor dem Bahnübergang, solange ein Zug darauf ist
        if (v.m === 'strasse' && weiter && f[n][0] === 'uebergang' && zuege.some(z => z.pfad.includes(n))) { v.t = .999; break; }
        v.t -= 1;
        // Geht es weiter, ins nächste Feld; sonst am Ende wenden
        if (weiter) { v.i = n; v.ein = (v.aus + 2) % 4; if (v.pfad) { v.pfad.unshift(n); v.pfad.length = Math.min(v.pfad.length, 3); } } else v.ein = v.aus;
        v.aus = ausfahrt(v.i, v.m, v.ein);
        if (v.aus < 0) break;
      }
      if (v.aus < 0) return;
      const [px, py] = punkt(v.ein, v.aus, v.t), x = v.i % BW * 100 + px, y = Math.floor(v.i / BW) * 100 + py;
      if (Math.abs(x - v.x) > .5) v.rechts = x > v.x;
      v.x = x; v.y = y;
      if (v.wagen) { // die Wagen folgen der Spur der Lok in festem Abstand
        v.spur.unshift([x, y]); if (v.spur.length > 260) v.spur.pop();
        v.wg = [];
        let weg = 0, k = 1;
        for (let j = 1; j < v.spur.length && k <= v.wagen; j++) {
          weg += Math.hypot(v.spur[j][0] - v.spur[j - 1][0], v.spur[j][1] - v.spur[j - 1][1]);
          if (weg >= k * 62) { v.wg.push(v.spur[j]); k++; }
        }
      }
    });
    zeichneFahrer();
    requestAnimationFrame(bild);
  };
  requestAnimationFrame(bild);
}
function anhalten() { faehrt = false; bauLauf++; fahrer = []; zeichneFahrer(); zeichneLeiste(); }

palette.innerHTML = '<div id="gruppen"></div><div id="stuecke"></div>';
palette.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || faehrt) return;
  if (b.dataset.g != null) { gruppe = +b.dataset.g; werkzeug = GRUPPEN[gruppe].teile[0]; zeichnePalette(); } else werkzeug = b.dataset.t;
  tone(520, 0, .05); zeichneLeiste();
});
$('#plaetze').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; anhalten(); B.cur = +b.dataset.i; rueck = []; bauSave(); zeichneBrett(); zeichneLeiste(); });
$('#los').addEventListener('click', () => { if (faehrt) anhalten(); else losfahren(); });
$('#zurueck').innerHTML = svg(linie('M30 40H62A20 20 0 0 1 62 80H34', T, 9) + poly('8,40 34,20 34,60', T));
$('#zurueck').addEventListener('click', () => {
  if (faehrt) return;
  const jetzt = JSON.stringify(feld());
  while (rueck.length && rueck[rueck.length - 1] === jetzt) rueck.pop();
  if (!rueck.length) { no(); return; }
  B.plots[B.cur] = JSON.parse(rueck.pop()); tone(300, 0, .05); bauSave(); zeichneBrett();
});
// Leeren braucht zwei Antipper, damit nichts aus Versehen verschwindet
let leerenBereit = 0;
$('#leeren').innerHTML = svg(box(20, 30, 60, 58, T) + box(12, 16, 76, 10, T) + box(40, 6, 20, 10, T));
$('#leeren').addEventListener('click', e => {
  const b = e.currentTarget;
  if (Date.now() - leerenBereit > 2500) { leerenBereit = Date.now(); b.classList.add('sicher'); setTimeout(() => b.classList.remove('sicher'), 2500); return; }
  leerenBereit = 0; b.classList.remove('sicher'); anhalten(); merke(); B.plots[B.cur] = Array(BW * BH).fill(null); bauSave(); zeichneBrett(); no();
});
$('#bauheim').innerHTML = svg(ICON.heim);
$('#bauheim').addEventListener('click', () => { anhalten(); bau.hidden = true; home.hidden = false; buildMap(); });
function openBau() { home.hidden = true; bau.hidden = false; zeichnePalette(); zeichneBrett(); zeichneLeiste(); }

/* ---------- Weltkarte: Land antippen, Name und Hauptstadt werden gezeigt und gesagt ---------- */
const WELTK = { id: 'welt', title: 'weltkarte', color: 'blau', icon: `<circle cx="50" cy="50" r="40" fill="${P}"/><path d="M50 10A40 40 0 0 0 50 90A22 40 0 0 1 50 10Z" fill="${C.gelb}"/>` + box(10, 47, 80, 6, T) };
const welt = $('#welt'), karte = $('#karte'), WFARBE = ['blau', 'gruen', 'gelb', 'rot'];
let wv = [0, 0, WELT.w], wahl = null, wtext = '', wkey = '';
// Ersatzstimme des Geräts, falls eine Aufnahme fehlt
function sprich(text) {
  if (!S.sound || !text || !('speechSynthesis' in window)) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {}
}
// Jedes Land hat eine fertige Aufnahme (ton/l12.m4a, ton/p3.m4a). Sie folgt dem Ton-Knopf der Startseite.
const aufnahmen = new Map();
let sagLauf = 0, quelle = null;
function schweig() { sagLauf++; if (quelle) { try { quelle.stop(); } catch (e) {} quelle = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); }
async function sage(key, text) {
  schweig();
  if (!S.sound || !key) return;
  const lauf = sagLauf;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    let buf = aufnahmen.get(key);
    if (!buf) {
      const r = await fetch('ton/' + key + '.m4a');
      if (!r.ok) throw new Error('fehlt');
      buf = await ac.decodeAudioData(await r.arrayBuffer()); aufnahmen.set(key, buf);
    }
    if (lauf !== sagLauf) return;
    quelle = ac.createBufferSource(); quelle.buffer = buf; quelle.connect(ac.destination); quelle.start();
  } catch (e) { if (lauf === sagLauf) sprich(text); }
}
function sicht(x, y, w) {
  const r = karte.getBoundingClientRect(), q = r.height / r.width, max = Math.max(WELT.w, WELT.h / q);
  w = Math.max(WELT.w / 16, Math.min(max, w));
  const h = w * q, klemme = (v, len, ganz) => len >= ganz ? (ganz - len) / 2 : Math.max(0, Math.min(ganz - len, v));
  wv = [klemme(x, w, WELT.w), klemme(y, h, WELT.h), w];
  const s = karte.firstChild;
  s.setAttribute('viewBox', `${wv[0]} ${wv[1]} ${w} ${h}`);
  // Die Punkte der Kleinstaaten bleiben auf dem Bildschirm gleich gross
  const k = w / r.width;
  s.querySelectorAll('circle[data-p]').forEach(c => { c.setAttribute('r', 8 * k); c.setAttribute('stroke-width', 2.5 * k); });
}
function zoom(f, cx, cy) {
  const r = karte.getBoundingClientRect(), k = wv[2] / r.width, mx = wv[0] + (cx - r.left) * k, my = wv[1] + (cy - r.top) * k;
  const w = Math.max(WELT.w / 16, Math.min(Math.max(WELT.w, WELT.h * r.width / r.height), wv[2] * f)), k2 = w / r.width;
  sicht(mx - (cx - r.left) * k2, my - (cy - r.top) * k2, w);
}
function waehle(n) {
  if (wahl) wahl.classList.remove('sel');
  wahl = n; n.classList.add('sel');
  if (n.tagName === 'path') n.parentNode.append(n); // nach vorne, damit der Rand ganz sichtbar ist
  const c = n.dataset.p != null ? WELT.p[n.dataset.p] : WELT.l[n.dataset.i], hinweis = c[4] || '';
  $('#wname').textContent = c[0];
  const fl = $('#wflagge'); fl.src = 'flaggen/' + c[5] + '.svg'; fl.hidden = false;
  $('#whaupt').textContent = hinweis || 'Hauptstadt: ' + c[1];
  wtext = c[0] + '. ' + (hinweis ? hinweis : 'Hauptstadt: ' + c[1]) + '.';
  wkey = n.dataset.p != null ? 'p' + n.dataset.p : 'l' + n.dataset.i;
  sage(wkey, wtext);
}
// Schiffe und Tiere im Meer: gezeichnet in einem Feld von 40 × 40, reine Zierde (nicht antippbar)
const wstrich = (d, f, w) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const MEER = {
  segler: `<path d="M4 26H36L31 34H9Z" fill="${T}"/>` + box(19, 5, 2, 21, T) + `<path d="M22 7L35 23H22Z" fill="${C.rot}"/><path d="M18 11L8 23H18Z" fill="${P}"/>`,
  dampfer: `<path d="M2 26H38L33 34H7Z" fill="${C.rot}"/>` + box(9, 19, 22, 7, P) + box(14, 9, 6, 10, T) + box(23, 12, 5, 7, C.gelb) + `<circle cx="18" cy="5" r="3" fill="${P}"/><circle cx="25" cy="2.5" r="2" fill="${P}"/>`,
  wal: `<path d="M3 29A15 13 0 0 1 33 29Z" fill="${C.blau}"/><path d="M30 29L37 17L40 29Z" fill="${C.blau}"/><circle cx="10" cy="24" r="1.6" fill="${P}"/>` + wstrich('M15 14V8M15 8Q11 3 8 7M15 8Q19 3 22 7', P, 1.8),
  krake: ['M12 20Q5 26 10 35', 'M17 23Q13 30 17 37', 'M23 23Q27 30 23 37', 'M28 20Q35 26 30 35'].map(d => wstrich(d, C.rot, 3.6)).join('') +
    `<circle cx="20" cy="14" r="11" fill="${C.rot}"/><circle cx="16" cy="13" r="2.8" fill="${P}"/><circle cx="24" cy="13" r="2.8" fill="${P}"/><circle cx="16.6" cy="13.4" r="1.2" fill="${T}"/><circle cx="24.6" cy="13.4" r="1.2" fill="${T}"/>`,
  fisch: `<ellipse cx="17" cy="20" rx="13" ry="8" fill="${C.gelb}"/><path d="M27 20L38 12V28Z" fill="${C.gelb}"/><circle cx="10" cy="18" r="1.7" fill="${T}"/>`,
  hai: `<path d="M11 30Q15 12 28 7Q25 20 30 30Z" fill="${T}"/>` + wstrich('M3 31Q8 27 13 31T23 31T33 31T38 30', P, 2),
  kroete: `<path d="M12 24L7 32H16Z" fill="${C.gruen}"/><path d="M26 24L24 32H32Z" fill="${C.gruen}"/><circle cx="35" cy="21" r="4" fill="${C.gruen}"/><path d="M6 25A13 12 0 0 1 32 25Z" fill="${C.gruen}"/>` + box(16, 17, 6, 4, C.gelb) + `<circle cx="36.4" cy="20" r="1" fill="${T}"/>`,
  eisberg: `<path d="M3 33L14 7L20 18L26 12L37 33Z" fill="${P}"/><path d="M14 7L20 18L17 33H3Z" fill="#dfe9f3"/>`,
  welle: wstrich('M6 20Q11 15 16 20T26 20T36 20', P, 2)
};
// [Bild, x, y, Grösse, gespiegelt]
const MEERORTE = [
  ['segler', 285, 128, 26], ['dampfer', 500, 252, 28, 1], ['segler', 52, 138, 24, 1], ['dampfer', 40, 95, 22],
  ['wal', 80, 242, 30], ['wal', 318, 272, 28, 1], ['wal', 610, 312, 26],
  ['krake', 140, 296, 28], ['krake', 452, 302, 24],
  ['fisch', 286, 192, 20], ['fisch', 172, 206, 18, 1], ['fisch', 505, 332, 18], ['fisch', 540, 216, 16, 1],
  ['hai', 400, 322, 22], ['hai', 30, 196, 22, 1], ['kroete', 330, 215, 20], ['kroete', 694, 150, 20, 1],
  ['eisberg', 270, 336, 24], ['eisberg', 560, 340, 20], ['eisberg', 60, 334, 22],
  ['welle', 120, 170, 22], ['welle', 180, 260, 22], ['welle', 300, 158, 22], ['welle', 360, 300, 22], ['welle', 520, 300, 22],
  ['welle', 20, 280, 22], ['welle', 190, 330, 22], ['welle', 660, 125, 22], ['welle', 100, 110, 22], ['welle', 572, 272, 22]
];
const meer = () => MEERORTE.map(([b, x, y, g, sp], i) => {
  const k = g / 40;
  return `<g transform="translate(${x - g / 2} ${y - g / 2}) scale(${k})"><g class="wipp" style="animation-delay:${-(i * .37 % 3).toFixed(2)}s">${sp ? `<g transform="translate(40 0) scale(-1 1)">${MEER[b]}</g>` : MEER[b]}</g></g>`;
}).join('');
// Inseln, die in den Kartendaten fehlen: Umrisse in Länge und Breite, leicht vergrössert, damit man sie sieht.
// Sie gehören zum Pfad ihres Landes und werden mit ihm zusammen gewählt.
const rund = (lon, lat, r) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => [lon + r * Math.cos(i * Math.PI / 4), lat + r * .9 * Math.sin(i * Math.PI / 4)]);
const INSELN = { Spanien: [ // Kanarische Inseln
  [[-13.87, 28.86], [-13.75, 29.08], [-13.5, 29.23], [-13.42, 29.12], [-13.48, 28.95], [-13.7, 28.86]], // Lanzarote
  [[-14.5, 28.07], [-14.22, 28.2], [-14.02, 28.7], [-13.87, 28.75], [-13.82, 28.4], [-13.95, 28.2], [-14.3, 28.05]], // Fuerteventura
  rund(-15.6, 27.96, .27), // Gran Canaria
  [[-16.92, 28.35], [-16.5, 28.42], [-16.12, 28.58], [-16.25, 28.3], [-16.45, 28.02], [-16.68, 28]], // Teneriffa
  rund(-17.23, 28.12, .13), // La Gomera
  [[-17.92, 28.84], [-17.76, 28.82], [-17.73, 28.6], [-17.84, 28.45], [-17.95, 28.6]], // La Palma
  [[-18.16, 27.72], [-18, 27.85], [-17.9, 27.8], [-17.97, 27.65]] // El Hierro
] };
const inseln = name => (INSELN[name] || []).map(r => {
  const mx = r.reduce((a, q) => a + q[0], 0) / r.length, my = r.reduce((a, q) => a + q[1], 0) / r.length;
  return 'M' + r.map(([lon, lat]) => `${((mx + (lon - mx) * 1.4 + 180) * 2).toFixed(2)} ${(209.9 - 2.5 * (my + (lat - my) * 1.4)).toFixed(2)}`).join('L') + 'Z';
}).join('');
function openWelt() {
  home.hidden = true; welt.hidden = false;
  if (!karte.firstChild) karte.innerHTML = svg(
    `<g class="meer">${meer()}</g><clipPath id="wrand"><rect width="${WELT.w}" height="${WELT.h}"/></clipPath><g clip-path="url(#wrand)">${WELT.l.map((c, i) => `<path data-i="${i}" d="${c[3]}${inseln(c[0])}" fill="${c[2] === 4 ? GRAU : C[WFARBE[c[2]]]}"/>`).join('')}</g>` +
    WELT.p.map((c, i) => `<circle data-p="${i}" cx="${c[2]}" cy="${c[3]}" r="3"/>`).join(''), '', `0 0 ${WELT.w} ${WELT.h}`);
  sicht(0, 0, 1e9);
}
// Ein Finger schiebt, zwei Finger zoomen, kurzes Antippen wählt
const finger = new Map();
let bewegt = false, abstand = 0;
karte.addEventListener('pointerdown', e => { finger.set(e.pointerId, [e.clientX, e.clientY]); if (finger.size === 1) bewegt = false; else { bewegt = true; abstand = 0; } });
karte.addEventListener('pointermove', e => {
  const alt = finger.get(e.pointerId);
  if (!alt) return;
  finger.set(e.pointerId, [e.clientX, e.clientY]);
  const k = wv[2] / karte.getBoundingClientRect().width;
  if (finger.size === 1) {
    if (Math.hypot(e.clientX - alt[0], e.clientY - alt[1]) > 0) { if (!bewegt && Math.hypot(e.clientX - alt[0], e.clientY - alt[1]) < 4) return void finger.set(e.pointerId, alt); bewegt = true; sicht(wv[0] - (e.clientX - alt[0]) * k, wv[1] - (e.clientY - alt[1]) * k, wv[2]); }
  } else if (finger.size === 2) {
    const [a, b] = [...finger.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (abstand && d) zoom(abstand / d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    abstand = d;
  }
});
const los_ = e => {
  if (!finger.delete(e.pointerId)) return;
  abstand = 0;
  if (bewegt || e.type !== 'pointerup') return;
  const n = document.elementFromPoint(e.clientX, e.clientY);
  if (n && karte.contains(n) && (n.dataset.i != null || n.dataset.p != null)) waehle(n);
};
['pointerup', 'pointercancel', 'pointerleave'].forEach(n => karte.addEventListener(n, los_));
karte.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY); }, { passive: false });
const mitte = f => { const r = karte.getBoundingClientRect(); zoom(f, r.left + r.width / 2, r.top + r.height / 2); };
$('#wplus').addEventListener('click', () => mitte(1 / 1.6));
$('#wminus').addEventListener('click', () => mitte(1.6));
$('#winfo').addEventListener('click', () => sage(wkey, wtext));
$('#weltheim').innerHTML = svg(ICON.heim);
$('#weltheim').addEventListener('click', () => { schweig(); welt.hidden = true; home.hidden = false; buildMap(); });

// Hauptmenü: eine Insel mit Gleisring. Die Lok fährt zur angetippten Station, dort beginnt das Rätsel.
const map = $('#map');
let driving = false, lokAngle = 0;
function buildMap() {
  const hoch = innerHeight > innerWidth, VW = hoch ? 700 : 1000, VH = hoch ? 1000 : 700, cx = VW / 2, cy = VH / 2;
  const [gx, gy] = hoch ? [176, 310] : [310, 168], [sx, sy] = hoch ? [262, 415] : [415, 268];
  const ORTE = [...KINDS, BAU, WELTK], ang = i => i / ORTE.length * Math.PI * 2 - Math.PI / 2;
  let schwellen = '';
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2, x = cx + gx * Math.cos(a), y = cy + gy * Math.sin(a);
    const nx = gy * Math.cos(a), ny = gx * Math.sin(a), nl = Math.hypot(nx, ny) / 13;
    schwellen += `M${x - nx / nl} ${y - ny / nl}L${x + nx / nl} ${y + ny / nl}`;
  }
  const stations = ORTE.map((k, i) => {
    const a = ang(i), x = cx + sx * Math.cos(a), y = cy + sy * Math.sin(a), oben = Math.sin(a) < -.01;
    return `<g class="station" data-i="${i}" transform="translate(${x - 48} ${y - 48})">${box(0, 0, 96, 96, C[k.color])}<svg x="12" y="12" width="72" height="72" viewBox="0 0 100 100">${k.icon}</svg><text x="48" y="${oben ? -10 : 119}">${k.title}</text></g>`;
  }).join('');
  map.innerHTML = svg(`
    <rect x="6" y="6" width="${VW - 12}" height="${VH - 12}" rx="210" fill="${P}"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${gx}" ry="${gy}" fill="${C.gelb}"/>
    <path d="${schwellen}" stroke="${T}" stroke-width="5"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${gx}" ry="${gy}" fill="none" stroke="${T}" stroke-width="6"/>
    <g transform="translate(${cx} ${cy}) scale(${hoch ? .78 : 1})">
      ${poly('-170,70 -96,-104 -22,70', C.rot)}${poly('-84,70 -24,-56 36,70', T)}
      <path d="M176 70H86A90 90 0 0 1 176 -20Z" fill="${C.gruen}"/>${box(118, 22, 30, 48, C.blau)}
      <g class="station" data-i="mix"><circle cx="40" cy="26" r="56" fill="${T}"/><circle cx="22" cy="14" r="20" fill="${C.rot}"/>${box(32, 14, 36, 36, C.blau)}${poly('12,58 36,16 60,58', C.gelb)}<text x="40" y="108">alles gemischt</text></g>
    </g>
    ${stations}
    <g class="lok"><g transform="translate(-35 -57) scale(.7)"><g>${FAHRZEUGE[2].bild(C.blau)}</g></g></g>`, '', `0 0 ${VW} ${VH}`);
  const lok = map.querySelector('.lok'), body = lok.firstChild.firstChild;
  // Die Lok ist nach links gezeichnet; fährt sie nach rechts, wird sie gespiegelt
  const put = (a, rechts) => {
    lokAngle = a;
    lok.setAttribute('transform', `translate(${cx + gx * Math.cos(a)} ${cy + gy * Math.sin(a)})`);
    body.setAttribute('transform', rechts ? 'translate(100 0) scale(-1 1)' : '');
  };
  put(ang(S.at % ORTE.length), true);
  const drive = (to, then) => {
    const from = lokAngle, dur = Math.min(2600, 350 + Math.abs(to - from) * 650), t0 = performance.now();
    if (Math.abs(to - from) < .01) return then();
    driving = true; tone(392, 0, .18, 'triangle', .1); tone(392, .25, .3, 'triangle', .1);
    const frame = now => {
      if (!lok.isConnected) { driving = false; return; }
      const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t), a = from + (to - from) * e;
      put(a, (Math.sin(a) < 0) === (to > from));
      if (t < 1) return requestAnimationFrame(frame);
      driving = false; then();
    };
    requestAnimationFrame(frame);
  };
  map.querySelectorAll('.station').forEach(g => g.addEventListener('click', () => {
    if (driving) return;
    // «alles gemischt»: eine ganze Runde um die Insel
    if (g.dataset.i === 'mix') return drive(lokAngle + Math.PI * 2, () => start('mix'));
    const i = +g.dataset.i;
    let d = (ang(i) - lokAngle) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2;
    drive(lokAngle + d, () => { S.at = i; save(); if (ORTE[i] === BAU) openBau(); else if (ORTE[i] === WELTK) openWelt(); else start(ORTE[i]); });
  }));
}
$('#back').innerHTML = svg(ICON.heim);
$('#next').innerHTML = svg(ICON.weiter);

$('#sound').addEventListener('click', () => { S.sound = !S.sound; save(); refresh(); if (S.sound) ok(); });
$('#level').addEventListener('click', () => { S.level = (S.level + 1) % 3; save(); refresh(); tone(440 + S.level * 220, 0, .15); });
$('#back').addEventListener('click', () => { round++; play.hidden = true; home.hidden = false; buildMap(); });
$('#next').addEventListener('click', nextPuzzle);

// Nach dem Drehen des iPads die Seite neu aufbauen (die Grössen stimmen sonst nicht mehr)
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (!home.hidden) { if (!driving) buildMap(); } else if (!welt.hidden) sicht(wv[0], wv[1], wv[2]); else if (play.hidden) return; else if (!solved && current) show(current); }, 250);
});
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());

refresh();
buildMap();

// Offline: lokal nur mit ?sw=1, damit beim Entwickeln nichts Altes aus dem Speicher kommt
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
if ('serviceWorker' in navigator && (!local || location.search.includes('sw=1'))) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
