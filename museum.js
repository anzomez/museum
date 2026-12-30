/* museum of failure or gallery of trying: the rooms.
   works.json holds everything that hangs here:
     walls  in walking order: id, room (A, F, S, T, E, Y, Z), g = collection, works, r = shape of the frames (null: every work keeps its own shape). one collection, one wall;
            only the first room (A) differs: it holds those of the anzomez collection that are not sold yet, and its walls have a name of their own (t) and a line under it (k).
            and if it has them: say = a line for the wall text, go = a button there [label, address], vol = total volume [amount, where], rows = how many hang in each row [wide screens, narrow ones]
            the wall of a year holds no works but numbers, year = { n sold, eth, usd, of how many collectors, who = [name, works, eth, usd], m = twelve months of [works, eth, usd] }
     works  n = its number, t = title, d = minted, by = held by, o = 1 when it is sold, s = pieces (editions), x = the artist's words, w and h = its size,
            m = 1 when it moves: g/<n>.mp4 is the loop, a = 1 when that has sound, c = 1 when it is cut out of the video of its wall
            (there it is nearly full size, and needs no file of its own). a still one is i/<n>.webp
            nm = 1 when it is not minted yet, buy = where to collect it [label, address], pr = what the platform asks for it [[starting bid | reserve price | buy now | price, amount], ...], shown only when the work is opened
     atlas  one looping video a/<id>.mp4 per wall with its first picture a/<id>.webp, and where in it each work is; s = 1 when there is a small one, a/<id>-s.mp4, for the view from the door
   To add a work: put its picture in i/ (and g/ when it moves), add its line to works, put its number on a wall. Without a place in an atlas it hangs as a still picture.
   The camera never travels: every wall is seen straight on, from the same distance, and one view fades into the next. */
(function () {
'use strict';

/* ---------- collections: name, contract, chain, OpenSea page ---------- */
const A = '0xc35b0e7c5cb0d0f7441d763c9ae920faac9fbb78';
const COL = {
anz: ['anzomez', A, 'ethereum', 'anzomez'],
  dies: ['Dies Irae', '0x96811b74cda0743dfed9f42ef9200cb9d5c57aa4', 'ethereum', 'dies-irae-959409403'],
  clown: ['Clown Show', '0x7897c130b5c925a2864b3ef432699f97e09d393b', 'ethereum', ''],
  age: ['Age of Decentralization', '0x5e582ee74b218d8a5fc362f8fb70d4973a329170', 'ethereum', ''],
  forever: ['our forever only lasted in dreams', '0xd61ffa877e76e8063e151bbcaf6cc2bca9f211b9', 'ethereum', 'our-forever-only-lasted-in-dreams'],
  between: ['between two worlds', '0x6edb4f993f62574c43e269f35e81909a448baa4c', 'ethereum', 'between-two-worlds-733886845'],
  feel: ['something you can/can\u2019t feel', '0xc53edb1428e0fa21989a6a7efcf0737c0c39d6ec', 'ethereum', 'something-you-can-cant-feel'],
  networked: ['Anzomez\u2019s Networked Collection', '0x38251a36c6da60dde5638b90b332df454b21eaab', 'ethereum', 'anzomezs-networked-collection'],
  textural: ['Textural Essence', '0x994ec8b899802831f7511463a5fbe770dbe210de', 'ethereum', 'textural-essence'],
  octglitch: ['OctGlitchMadness', '0xb3e406d01705e210fa5796cef29cbd257c176b84', 'shape', 'octglitchmadness'],
  conseq: ['Consequences', A, 'avalanche', 'consequences-12'],
  gradient: ['Me & My Gradient World', '0x4bdd7564e399631d31bf918b58d9ac84d8b3e9df', 'ethereum', 'me-my-gradient-world'],
  onchain: ['On-chain purple', '0x1146afb79357c6e0d69abf52336bc521c405ae46', 'ethereum', 'on-chain-purple'],
  mona: ['MyMona', '0x144097d88eb0daf7dede7b8b8223b09ca659c00d', 'ethereum', 'mymona-1'],
  renaissance: ['Purple Renaissance Era', '0x8b7e939d27c33993b4caf260c64eb4bf05301781', 'ethereum', 'purple-renaissance-era'],
  flower: ['LAST FLOWER', '0x17fc97a260d7ce88536562a7e1fb360a9cdbad62', 'ethereum', 'last-flower-1'],
  freak: ['Freak as Me', '0xaf3a678b9bdabafcc412174c2d84d4a5b0ca310d', 'ethereum', 'freak-as-me'],
  uncon: ['unconsious', '0x40e022cef4028999fdcbe776dfe1b8f0c7d3c61f', 'ethereum', 'anzomez-v2'],
  inside: ['Inside of Me', '0xc7637514cd7a28abed1628e07489c868922fbc9f', 'ethereum', 'inside-of-me-5'],
  archive: ['anzarchive', '0xe11afb3415380a71f7a05972fe1050a1b9dad392', 'ethereum', 'anzarchive'],
  avax: ['avax archive', '0x23e07e18fb2352e0bdb93cb72f492e5f162e5bba', 'avalanche', 'avax-archive'],
  feels: ['FEELSs', '0x5b45d35aceee8c3d192c2df9cc55b1bdd32905dc', 'ethereum', 'feels-umhrmgxsp0'],
  verse: ['PURPLE VERSE UTILITY', '0x9672807270284d28a8d7f7e282b47d4c7db2ab12', 'ethereum', 'purple-verse-card'],
  glitch: ['GLITCH EDITIONS', '0x3eae46c145f6c9f355ae3e28f0a30a48c40111d1', 'ethereum', 'unidentified-contract-dbpt8c7g4t'],
  frag: ['Fragment\u2019s editions', '0x1a60aae8b048250cd266b725a8711525612d86b9', 'ethereum', 'fragments-editions'],
  ocean: ['ocean cry', '0x2f0cd52648c474c84f1c259309a54c8aea7beebf', 'ethereum', 'ocean-cry'],
  xcopy: ['anz ft xcopy', '0x59c3268da1f30957d441b48f1321ca8c6182274b', 'base', 'anz-ft-xcopy'],
  tober: ['GLITCHTOBER 24/31', '0xef807454030db4133e730cb4ac5ff6cceea4179d', 'shape', 'glitchtober-24-31-expedition'],
  begin: ['the beginning of everything.', '0x3ad1a10f224497a1d6a5b977323fdeb6252dd484', 'ethereum', 'the-beginning-of-everything-112292953']
};
const ROOM = { A: 'available works', F: 'our forever only lasted in dreams', S: 'the series', T: 'the collections', E: 'the editions', Y: 'the year 2026', Z: 'the archive' }, ORDER = Object.keys(ROOM); /* in walking order. the first is the one you come in by. a room with a single wall has no view from the door, you stand in front of the wall at once. the last is not part of the walk: you get there from the map or the catalogue */
/* where a work can be seen outside the museum. the works of the series are interactive, and live on Transient; what is still for sale has a button of its own */
const LIVE = { dies: 1, clown: 1, age: 1 };
const doors = x => { const c = COL[x.g], l = []; if (x.nm || x.g === 'forever') return l;
  if (LIVE[x.g]) l.push(['see it live on Transient', `https://www.transient.xyz/nfts/${c[2]}/${c[1]}/${x.id}`]);
  if (c[3]) l.push(['see it on OpenSea', x.g === 'ocean' ? 'https://opensea.io/collection/' + c[3] : `https://opensea.io/item/${c[2]}/${c[1]}/${x.id}`]); return l; };
/* the works that play a film, with sound, when they are opened: video/<slug>.mp4 and its first picture video/<slug>-poster.webp. flash = it flickers fast over most of the picture */
const FILM = { 128: { slug: 'fallen-angel', r: 1920 / 1106 }, 126: { slug: 'incursion', r: 1920 / 1106, flash: 1 }, 123: { slug: 'dead-man-walk', r: 1920 / 1080 } };
for (const f of Object.values(FILM)) { f.video = `video/${f.slug}.mp4`; f.poster = `video/${f.slug}-poster.webp`; }

/* ---------- the colours of the building ---------- */
const PAINT = { wall: '#eeece9', floor: '#dad7d3', ceil: '#f6f5f3', glow: '#ffffff', frame: '#fdfcfa', shine: .42, shadow: .30 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), PI = Math.PI, HALF = PI / 2;
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
const TOUCH = matchMedia('(hover: none)').matches;
const M = window.museum = { NAME: ['museum of failure', 'or gallery of trying'], COL, ROOM, LIVE, order: ORDER, works: [], walls: [], pages: [], stops: [], halls: {}, on: {}, webgl: false, ready: false, paused: matchMedia('(prefers-reduced-motion: reduce)').matches };
const emit = (k, v) => { (M.on[k] || (() => {}))(v); };

/* ---------- the list of works ---------- */
M.load = async function () {
  const r = await fetch('works.json'); if (!r.ok) throw new Error('works.json ' + r.status);
  const d = await r.json(), by = new Map(d.works.map(w => [w.n, w])); M.atlas = d.atlas; M.by = by;
  M.walls = d.walls.map(w => {
    const list = w.works.map(n => by.get(n)).filter(Boolean), ys = list.map(x => x.d && x.d.slice(0, 4)).filter(Boolean).sort(), a = ys[0], z = ys[ys.length - 1];
    return Object.assign(w, { list, n: list.length, nm: list.filter(x => x.nm).length, ed: w.room === 'E', sold: list.filter(x => x.o).length, years: !a ? '' : a === z ? a : a + ' to ' + z });
  });
  for (const w of M.walls) {
    w.hero = w.n === 1 && !!FILM[w.list[0].n]; w.name = w.head = w.t || (w.hero ? w.list[0].t : COL[w.g][0]);
    for (const x of w.list) { x.wall = w; x.room = w.room; x.r = x.w / x.h; x.film = FILM[x.n] || null; x.slug = x.film ? x.film.slug : 'w' + x.n; x.doors = doors(x); }
  }
  for (const [id, a] of Object.entries(M.atlas)) for (const n in a.at) { const w = by.get(+n); if (w) w.at = [id, ...a.at[n]]; }
  for (const w of by.values()) if (!w.at && w.wall) { M.atlas['i' + w.n] = { w: w.w, h: w.h, src: `i/${w.n}.webp`, at: {} }; w.at = ['i' + w.n, 0, 0, w.w, w.h]; }
  M.works = M.walls.flatMap(w => w.list);
  return M.works;
};

/* ---------- how a wall hangs. metres on the wall: u to the right from its middle, v up from the floor ----------
   a collection hangs on one wall, whole: the more works, the smaller the frames. the outline is always a full rectangle, and the wall text is part of it */
const HANG = 2.8, FULL = HANG - .06; /* the height kept for works */
function look() { /* the screen decides the distance: the same for every wall */
  const W = innerWidth, H = innerHeight, wide = W / H > 1.08, low = H < 560, top = low ? 54 : wide ? 80 : 68;
  const floor = low ? H - 60 : Math.round(Math.min(H * (wide ? .892 : .872), H - 76)), gap = Math.round(H * (low ? .05 : wide ? .07 : .045)), s = (floor - gap - top) / HANG;
  return { W, H, wide, low, top, floor, s, w: W / s, v0: gap / s, aw: W / s - 2 * (wide ? Math.max(.24, 40 / s) : 18 / s) };
}
const edge = h => clamp(Math.min(.045 * h + .016, .085 * h), .009, .105); /* how wide the white frame is, for a frame of height h */
const gap = h => clamp(.13 * h, .036, .09); /* between two frames */
const frame = (w, u, v, fw, fh, e) => { const iw = fw - 2 * e, ih = fh - 2 * e, a = iw / ih > w.r ? [ih * w.r, ih] : [iw, iw / w.r]; return { w, u, v, fw, fh, aw: a[0], ah: a[1], e }; };
/* the room the wall text asks for, in metres: beside the works (w, h), or over all of them (band) */
function need(w, V) { const vol = w.vol ? 1 : 0, long = Math.max(...w.head.split(' ').map(q => q.length)), px = V.wide ? [Math.max(w.go ? 190 : 150, long * 13), (w.go ? 150 : 92) + 20 * vol, 66] : [Math.max(w.go ? 158 : 100, long * 7), (w.go ? 168 : 90) + 32 * vol, (w.nm ? 172 : w.go ? 150 : 88) + 20 * vol]; return { w: px[0] / V.s, h: px[1] / V.s, band: px[2] / V.s }; }
/* a page from its rows: every row runs from edge to edge */
function set(w, V, W, H, g, rows, text, band) {
  const pg = { items: [], w: W, h: H, g }, v1 = V.v0 + (HANG + H) / 2 - .03; let v = v1 - (band ? band + g : 0);
  for (const r of rows) { let u = -W / 2 + (r.skip || 0); for (const x of r.items) { pg.items.push(frame(x.w, u + x.fw / 2, v - r.h / 2, x.fw, r.h, x.e)); u += x.fw + g; } v -= r.h + g; }
  pg.text = band ? { u: -W / 2, v: v1, w: V.wide ? W : (W + V.aw) / 2, h: band, band: V.wide } : { u: -W / 2, v: v1, w: text.w, h: text.h }; return pg;
}
function grid(w, V) { /* one shape for all: equal frames in full columns and full rows. the wall text takes the first places, or a line over the works when they fill every place themselves */
  const n = w.n, r = w.r, N = need(w, V), wOf = h => (h - 2 * edge(h)) * r + 2 * edge(h); let best = null;
  for (let c = 1; c < 21; c++) {
    const t = (c - n % c) % c, band = t ? 0 : N.band, R = (n + t) / c; if (R < 1) continue; let h = 2.4, g, fw;
    for (; h > .06; h -= .002) { g = gap(h); fw = wOf(h); if (c * fw + (c - 1) * g <= V.aw && R * h + (R - 1) * g + (band && band + g) <= FULL) break; }
    const tw = t * fw + (t - 1) * g; if (t && (tw < N.w * (V.wide ? 1 : .9) || h < N.h)) continue;
    const k = h * (t > c / 2 ? .94 : 1); if (!best || k > best.k) best = { k, c, t, R, h, g, fw, band, tw };
  }
  if (!V.wide && n < 17) { const s = steps(w, V, N), W = best.c * best.fw + (best.c - 1) * best.g; if (s && s.k > 1.15 * n * best.fw * best.h * Math.sqrt(W / V.aw)) return s.page(); }
  const { c, t, R, h, g, fw, band, tw } = best, e = edge(h), rows = []; for (let i = 0, k = 0; i < R; i++) { const m = i ? c : c - t; rows.push({ h, skip: i ? 0 : t * (fw + g), items: w.list.slice(k, k + m).map(x => ({ w: x, fw, e })) }); k += m; }
  return set(w, V, c * fw + (c - 1) * g, R * h + (R - 1) * g + (band && band + g), g, rows, { w: tw, h }, band);
}
function steps(w, V, N) { /* a phone: equal shapes in rows of two lengths, the short ones first (1+2+2, 2+3), every row from edge to edge. used where equal frames would only make a narrow column */
  const r = w.r; let best = null;
  for (const t of [0, 1]) for (let a = 1 + t; a < 9; a++) for (let p = 1; a * p < w.n + t; p++) { /* t: the wall text takes the first place, or stands over the works */
    const q = (w.n + t - a * p) / (a + 1), band = t ? 0 : N.band; if (q < 1 || q % 1) continue;
    const rows = [...Array(p).fill(a), ...Array(q).fill(a + 1)]; let W = V.aw, hs, e = .03, g = .05, H = 9;
    for (; W > .5; W -= .01) { for (let i = 0; i < 2; i++) { hs = rows.map(c => (W - 2 * e * c - g * (c - 1)) / c / r); const m = hs.reduce((x, h) => x + h, 0) / hs.length; e = edge(m * 1.1); g = gap(m * 1.1); } H = hs.reduce((x, h) => x + h + 2 * e, 0) + g * (rows.length - 1) + (band && band + g); if (H <= FULL) break; }
    const tw = hs[0] * r + 2 * e; if (H > FULL || t && (tw < N.w * .9 || hs[0] + 2 * e < N.h)) continue;
    const k = rows.reduce((x, c, i) => x + (c - (i ? 0 : t)) * (hs[i] * r + 2 * e) * (hs[i] + 2 * e), 0) * Math.sqrt(W / V.aw);
    if (!best || k > best.k) best = { k, page: () => { let j = 0; return set(w, V, W, H, g, rows.map((c, i) => { const m = c - (i ? 0 : t), l = w.list.slice(j, j += m); return { h: hs[i] + 2 * e, skip: i || !t ? 0 : tw + g, items: l.map(x => ({ w: x, fw: hs[i] * r + 2 * e, e })) }; }), { w: tw, h: hs[0] + 2 * e }, band); } };
  }
  return best;
}
/* the sizes of given rows at width W: heights come out so that every row is exactly W wide */
function sizes(rows, W, first, e, g) { return rows.map((r, i) => (W - (i ? 0 : first) - 2 * e * r.length - g * (r.length - 1)) / r.reduce((a, x) => a + x.r, 0)); }
function loose(w, V) { /* many shapes: every work keeps its own, and the rows are cut so that they come out equally high */
  const l = w.list, n = l.length, N = need(w, V); let best = null;
  const test = (rows, band) => { /* the widest these rows can be */
    let W = V.aw, hs, e = .03, g = .05, H, first = band ? 0 : N.w; const l0 = rows[0].length, r0 = rows[0].reduce((a, x) => a + x.r, 0);
    for (; W > .8; W -= .01) { hs = sizes(rows, W, first && first + g, e, g); const m = hs.reduce((a, h) => a + h, 0) / hs.length; e = edge(m * 1.15); g = gap(m * 1.15);
      if (!band) { const q = sizes(rows.slice(1), W, 0, e, g); first = Math.max(N.w, W - g - 2 * e * l0 - g * (l0 - 1) - r0 * q.reduce((a, h) => a + h, 0) / q.length); } /* the wall text takes what the first row leaves, so that this row is no taller than the others */
      hs = sizes(rows, W, first && first + g, e, g); H = hs.reduce((a, h) => a + h + 2 * e, 0) + g * (rows.length - 1) + (band && band + g); if (H <= FULL) break; }
    const lo = Math.min(...hs), hi = Math.max(...hs); if (H > FULL || lo <= 0 || !band && hs[0] + 2 * e < N.h) return; const k = rows.reduce((a, r, i) => a + hs[i] * hs[i] * r.reduce((b, x) => b + x.r, 0), 0) * Math.pow(lo / hi, .8); if (!best || k > best.k) best = { k, rows, W, H, hs, e, g, band, first };
  };
  if (w.rows) { const f = w.rows.map(c => fixed(w, V, c)).sort((a, b) => b.area - a.area)[0]; if (f.area) return f; }
  for (let R = 2; R < Math.min(n, 19); R++) for (const band of [0, N.band]) for (const h0 of [FULL / R * .8, FULL / R * .6]) test(cut(l.map(x => x.r * h0 + .1), band ? 0 : N.w, R).map(([a, b]) => l.slice(a, b)), band);
  const { rows, W, H, hs, e, g, band, first } = best;
  return set(w, V, W, H, g, rows.map((r, i) => ({ h: hs[i] + 2 * e, skip: i || !first ? 0 : first + g, items: r.map(x => ({ w: x, fw: hs[i] * x.r + 2 * e, e })) })), { w: first, h: hs[0] + 2 * e }, band);
}
function cut(q, first, R) { /* the list in R parts, in order, as equal as they get */
  const n = q.length, S = [0]; q.forEach((x, i) => S.push(S[i] + x)); const goal = (S[n] + first) / R, cost = (a, b) => { const d = S[b] - S[a] + (a ? 0 : first) - goal; return d * d; };
  let prev = S.map((_, b) => b ? cost(0, b) : 1e9), from = []; for (let k = 1; k < R; k++) { const now = Array(n + 1).fill(1e9), at = Array(n + 1).fill(0); for (let b = k + 1; b <= n; b++) for (let a = k; a < b; a++) { const c = prev[a] + cost(a, b); if (c < now[b]) { now[b] = c; at[b] = a; } } prev = now; from.push(at); }
  const out = []; let b = n; for (let k = R - 2; k >= 0; k--) { const a = from[k][b]; out.unshift([a, b]); b = a; } out.unshift([0, b]); return out;
}
function fixed(w, V, counts) { /* rows set by hand: the wall text stands in the first row, as wide as the work beside it */
  const l = w.list, rows = []; let k = 0; for (const m of counts) { rows.push(l.slice(k, k + m)); k += m; } const ghost = { r: l[0].r }, all = [[ghost, ...rows[0]], ...rows.slice(1)]; let W = V.aw, hs, e = .03, g = .05, H;
  for (; W > .6; W -= .01) { hs = sizes(all, W, 0, e, g); const m = hs.reduce((a, h) => a + h, 0) / hs.length; e = edge(m * 1.1); g = gap(m * 1.1); hs = sizes(all, W, 0, e, g); H = hs.reduce((a, h) => a + h + 2 * e, 0) + g * (all.length - 1); if (H <= FULL) break; }
  const tw = hs[0] * ghost.r + 2 * e, area = H > FULL || hs[0] + 2 * e < need(w, V).h * .8 ? 0 : rows.reduce((a, r, i) => a + hs[i] * hs[i] * r.reduce((b, x) => b + x.r, 0), 0); return Object.assign(set(w, V, W, H, g, rows.map((r, i) => ({ h: hs[i] + 2 * e, skip: i ? 0 : tw + g, items: r.map(x => ({ w: x, fw: hs[i] * x.r + 2 * e, e })) })), { w: tw, h: hs[0] + 2 * e }, 0), { area });
}
function few(w, V) { /* one, two or three works: every row runs from edge to edge, the text stands to the left */
  const l = w.list, n = l.length, GAP = .09, tw = V.wide ? clamp(330 / V.s, 1.1, 1.9) : 0, tg = V.wide ? .26 : 0, head = V.wide ? 0 : clamp(118 / V.s, .3, .8) + (n > 1 ? .04 : 0), W = V.aw - tw - tg, H = FULL - head; let best = null;
  const e = n === 1 ? .1 : .085, big = V.wide ? 2.3 : 2.4;
  for (let m = 0; m < 1 << (n - 1); m++) { /* every way to break the list into rows */
    const rows = [[l[0]]]; for (let i = 1; i < n; i++) (m >> (i - 1)) & 1 ? rows.push([l[i]]) : rows[rows.length - 1].push(l[i]);
    const hs = x => rows.map(r => (x - 2 * e * r.length - (r.length - 1) * GAP) / r.reduce((a, i) => a + i.r, 0)), sum = x => hs(x).reduce((a, h) => a + h + 2 * e, 0) + (rows.length - 1) * GAP;
    let x = W; while (x > .3 && (sum(x) > H || hs(x).some((h, j) => h > big || rows[j].some(i => h * V.s > 1.5 * (i.at ? i.at[4] : i.h))))) x -= .01;
    const h = hs(x), area = h.reduce((a, q, j) => a + q * q * rows[j].reduce((b, i) => b + i.r, 0), 0); if (!best || area > best.area * 1.04) best = { area, x, h, rows, H: sum(x) };
  }
  const bw = tw + tg + best.x, bh = head + best.H, u0 = -bw / 2, v1 = V.v0 + (HANG + bh) / 2 - .03, pg = { items: [], w: bw, h: bh, g: GAP }; let v = v1 - head;
  best.rows.forEach((r, j) => { let u = u0 + tw + tg; const fh = best.h[j] + 2 * e; for (const i of r) { const fw = best.h[j] * i.r + 2 * e; pg.items.push(frame(i, u + fw / 2, v - fh / 2, fw, fh, e)); u += fw + GAP; } v -= fh + GAP; });
  pg.text = V.wide ? { u: u0, v: v1, w: tw, h: Math.max(best.H, 1.2) } : { u: u0, v: v1, w: bw, h: head - .08 };
  return pg;
}
function hero(w, V) { /* one work with a wall to itself, in the middle and as large as the screen lets it. the words stand beside it or over it, whichever leaves it larger */
  const x = w.list[0], m = q => q / V.s, e = V.wide ? .1 : .07, lo = V.v0 * .55, hi = V.v0 + HANG + (V.wide ? m(6) : 0), G = m(V.wide ? 14 : 12);
  const size = (W, H) => { const h = Math.min(H - 2 * e, (W - 2 * e) / x.r); return [h * x.r + 2 * e, h + 2 * e]; };
  const head = m(V.wide ? 58 : V.W > 620 ? 118 : 150), side = m(128), a = V.wide ? size(V.aw - 2 * side, hi - lo) : [0, 0], b = size(V.wide ? V.aw : V.w - m(20), hi - lo - head - G), by = a[0] >= b[0], [fw, fh] = by ? a : b;
  const top = by ? (lo + hi + fh) / 2 : (lo + hi + fh + G + head) / 2, v = (by ? top : top - head - G) - fh / 2, pg = { items: [frame(x, 0, v, fw, fh, e)], w: fw, h: fh, g: .09 };
  pg.text = by ? { u: -V.aw / 2, v: top, w: Math.min((V.aw - fw) / 2 - m(18), m(250)), h: fh } : { u: -fw / 2, v: top, w: fw, h: head, band: V.wide }; return pg;
}
/* a few works as one block, H high: every way to break the list into rows, all rows equally wide */
function blocks(l, H) {
  const out = [], n = l.length;
  for (let m = 0; m < 1 << (n - 1); m++) {
    const rows = [[l[0]]]; for (let i = 1; i < n; i++) (m >> (i - 1)) & 1 ? rows.push([l[i]]) : rows[rows.length - 1].push(l[i]);
    const R = rows.length, e = edge(H / R * .85), g = gap(H / R * .85), sum = W => sizes(rows, W, 0, e, g).reduce((a, h) => a + h + 2 * e, 0) + g * (R - 1); let W = .3; while (W < 9 && sum(W) < H) W += .005;
    out.push({ rows, W, H, e, g, hs: sizes(rows, W, 0, e, g) });
  }
  return out;
}
function entrance(h, V) { /* the room you come in by is a small one: from the door you see all of it. one work fills its far wall, the others hang left and right of it in two blocks of one height.
     up close those others share a wall. nobody travels from one view to the other, so each only has to look right by itself */
  const [big, ...side] = h.pages, q = V.hall, i = big.items[0], CH = V.wide ? 4.35 : 4.1, mid = CH / 2, l = side.flatMap(p => p.wall.list), S = V.wide ? 2.55 : 1.9; let best = null;
  h.hx = Math.max(V.wide ? 3.4 : 1.9, V.w / 2 + .3); for (const p of side) p.x = Math.sign(p.x) * h.hx;
  for (let k = 1; k < l.length; k++) for (const a of blocks(l.slice(0, k), S)) for (const b of blocks(l.slice(k), S)) { const d = Math.abs(a.W - b.W) / S + .35 * Math.abs((a.W + b.W) / 2 / S - .85); if (!best || d < best.d) best = { d, two: [a, b] }; }
  const two = best ? best.two : [], L = Math.max(0, ...two.map(b => b.W)), z0 = V.wide ? .55 : .35, zc = z0 + L / 2;
  const H = Math.min(CH - .9, (2 * h.hx - (V.wide ? .8 : .24)) * i.fh / i.fw), up = mid + H / 2 - q.eye;
  /* as near as the menu above and the words on the floor allow */
  const h1 = V.low ? .056 * V.W : V.W > 1000 ? clamp(Math.min(.072 * V.W, .17 * V.H), 40, 132) : V.W > 620 ? Math.min(.11 * V.W, .1 * V.H) : Math.min(.13 * V.W, .11 * V.H), rows = ORDER.length - 1;
  const top = V.low ? 42 : 60, down = V.low ? q.eye - mid + H / 2 : q.eye, end = V.H - (V.low ? rows * 30 + 28 : h1 * .92 + (V.W > 1000 ? 58 + 36 : rows * 44 + 78 + 24) + clamp(.042 * V.H, 20, 42)), s = Math.min(q.f / (z0 + L + (V.wide ? .35 : .2) + h.hx * q.f / (V.W / 2)), (end - top) / (up + down));
  h.D = q.f / s; h.hor = clamp(Math.max(q.hor, V.wide && !V.low ? 34 + (CH - q.eye) * s : 0), top + up * s, Math.max(top + up * s, end - down * s));
  big.far = { k: H / i.fh, w: H * i.fw / i.fh, h: H, at: [0, mid, 0], from: [0, i.v, 0] };
  h.door = two.map((b, j) => { const x = (j ? 1 : -1) * h.hx, p = { wall: side[0].wall, items: [], w: b.W, h: b.H, g: b.g, side: 1, x, z: zc, ry: j ? -HALF : HALF, far: { k: 1, w: b.W, h: b.H, at: [x, mid, zc], from: [x, mid, zc] } }; let v = mid + b.H / 2;
    b.rows.forEach((r, m) => { const fh = b.hs[m] + 2 * b.e; let u = -b.W / 2; for (const x of r) { const fw = b.hs[m] * x.r + 2 * b.e; p.items.push(frame(x, u + fw / 2, v - fh / 2, fw, fh, b.e)); u += fw + b.g; } v -= fh + b.g; }); return p; });
}
const blank = (w, V) => ({ items: [], w: V.aw, h: FULL, g: .09, text: null }); /* a wall for words and numbers: the page writes them */
function plan() {
  const V = M.view = look(); M.pages = [];
  for (const w of M.walls) { const p = (w.year ? blank : w.hero ? hero : w.r ? grid : w.n > 3 ? loose : few)(w, V); p.wall = w; w.page = p; M.pages.push(p); }
  /* the view into a hall */
  const ang = (V.wide ? 40 : 56) * PI / 360; V.hall = { f: V.H / 2 / Math.tan(ang), eye: 1.58, hor: V.H * (V.low ? .29 : V.wide ? .425 : V.W > 620 ? .325 : .40) };
  /* each room is one long hall: its first wall closes the far end, the others follow along both sides */
  const Ls = V.aw + .7, hx = Math.max(V.wide ? 4.5 : 1.9, V.w / 2 + (V.wide ? 1.2 : .35));
  for (const R of ORDER) {
    const l = M.pages.filter(p => p.wall.room === R), z0 = .45;
    l.forEach((p, k) => { const i = (k - 1) >> 1; Object.assign(p, k ? { side: 1, x: k % 2 ? -hx : hx, z: z0 + Ls * (i + .5), ry: k % 2 ? HALF : -HALF } : { side: 0, x: p.items.length === 1 ? -p.items[0].u : 0, z: 0, ry: 0 }); });
    const deep = Math.ceil((l.length - 1) / 2); M.halls[R] = { R, pages: l, hx, Ls, z0, len: Math.max(7, z0 + Ls * deep + .45), D: z0 + Ls * Math.min(deep, V.wide ? 2 : 3) + hx * V.hall.f / (V.W / 2) }; /* D: from the door, as many walls as fit */
  }
  entrance(M.halls[ORDER[0]], V);
  if (V.W <= 620 && !V.wide) V.hall.hor = Math.min(V.hall.hor, V.H - 164 - 44 * (ORDER.length - 1) - 1.35 * V.W / 2 / hx); /* a small phone: the words need the floor */
  M.stops = ORDER.flatMap(R => [...(M.halls[R].pages.length > 1 ? [{ hall: R }] : []), ...M.halls[R].pages.map(p => ({ page: p, room: R }))]);
  for (const s of M.stops) s.room = s.room || s.hall;
  V.f = V.H / 2 / Math.tan(19 * PI / 180); V.d = V.f / V.s; V.eye = 1.5;
}
/* where something on a wall is on the screen, in the view of that wall */
M.box = (u, v, w, h) => { const V = M.view; return { x: V.W / 2 + (u - w / 2) * V.s, y: V.floor - (v + h / 2) * V.s, w: w * V.s, h: h * V.s }; };

/* ---------- drawing the building ---------- */
let T, renderer, cam, rt, cv, dirty = true; const rooms = {}, arts = {}, U = {};
const HEAD_GL = `precision highp float;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 dith(vec3 c){return c+(h12(gl_FragCoord.xy)-.5)/200.;}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
`;
const VS = `varying vec2 vP;varying vec3 vW;void main(){vP=position.xy;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const mat = (vs, fs, u, o) => new T.ShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: HEAD_GL + fs, uniforms: Object.assign({ uWall: U.wall, uGlow: U.glow, uSh: U.sh }, u) }, o));
const col = c => ({ value: new T.Vector3(...rgb(c)) });

function building(R) { /* walls, floor, ceiling and the light of one hall */
  const h = M.halls[R], V = M.view, g = new T.Group(), D = Math.max(h.len, h.D + 6), CH = V.wide ? 4.35 : 4.1; h.CH = CH;
  const wall = (x, z, ry, w, u0, per) => { const ge = new T.PlaneGeometry(w, CH); ge.translate(0, CH / 2, 0);
    const m = new T.Mesh(ge, mat(VS, `varying vec2 vP;varying vec3 vW;uniform vec3 uWall;uniform float uU,uL,uH;
void main(){float pu=uL>0.?cos((vP.x-uU)/uL*6.28318)*.5+.5:exp(-pow(vP.x/3.4,2.));float pv=exp(-pow((vP.y-2.05)/1.7,2.));
float l=.93+.075*pv*mix(.45,1.,pu);l*=1.-.13*exp(-vP.y*3.4);l*=1.-.07*exp(-(uH-vP.y)*2.6);l+=.006*(n2(vP*3.1)-.5);
vec3 c=uWall*l;c=mix(c,uWall*.55,smoothstep(.013,.009,vP.y)*.8);gl_FragColor=vec4(dith(c),1.);}`, { uU: { value: u0 }, uL: { value: per }, uH: { value: CH } }));
    m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); return m; };
  wall(0, 0, 0, 2 * h.hx, 0, 0);
  /* along the sides, the light is brightest in front of each collection */
  const c0 = h.z0 + h.Ls / 2, mid = D / 2; wall(-h.hx, mid, HALF, D, mid - c0, h.Ls); wall(h.hx, mid, -HALF, D, c0 - mid, h.Ls);
  /* ceiling: plain, with two long lights */
  const ce = new T.Mesh(new T.PlaneGeometry(2 * h.hx, D), mat(VS, `varying vec2 vP;varying vec3 vW;uniform vec3 uCeil,uGlow;uniform float uX;void main(){float x=abs(abs(vW.x)-uX),w=max(fwidth(vW.x),.001);float on=smoothstep(.055+w,.055-w,x);float halo=exp(-x*2.2)*.07;vec3 c=uCeil*(.9+halo);gl_FragColor=vec4(dith(mix(c,uGlow,on)),1.);}`, { uCeil: U.ceil, uX: { value: h.hx * .52 } })); ce.rotation.x = HALF; ce.position.set(0, CH, mid); g.add(ce);
  /* floor: pale and polished, it holds a soft reflection */
  const fl = new T.Mesh(new T.PlaneGeometry(2 * h.hx + 40, D + 40), mat(VS, `varying vec2 vP;varying vec3 vW;uniform vec3 uFloor;uniform sampler2D tR;uniform vec2 uRes;uniform float uShine,uHx,uLen;
void main(){vec3 V=normalize(cameraPosition-vW);vec2 uv=gl_FragCoord.xy/uRes;float a=n2(vW.xz*.55)*.6+n2(vW.xz*2.3)*.28+n2(vW.xz*9.)*.12;
float e=min(min(uHx-abs(vW.x),vW.z),6.);float ao=1.-.20*exp(-max(e,0.)*3.2);vec3 c=uFloor*(.965+.07*(a-.5))*ao;
float fr=.10+.9*pow(1.-max(V.y,0.),3.2);vec3 r=vec3(0.);float ws=0.;float j=h12(gl_FragCoord.xy)-.5;
for(int i=-4;i<=4;i++){float t=float(i)+j*.8;float w=exp(-t*t*.12);vec2 o=vec2((h12(gl_FragCoord.xy+float(i)*7.7)-.5)*.006,t*.0065);r+=textureLod(tR,clamp(uv+o,.002,.998),2.2).rgb*w;ws+=w;}
r/=ws;c=mix(c,r*mix(vec3(1.),uFloor*1.12,.35),clamp(fr*uShine*(.86+.28*a),0.,1.));gl_FragColor=vec4(dith(c),1.);}`, { uFloor: U.floor, tR: { value: null }, uRes: U.res, uShine: U.shine, uHx: { value: h.hx }, uLen: { value: D } })); fl.rotation.x = -HALF; fl.position.set(0, 0, mid); g.add(fl);
  const hang = new T.Group(); g.add(hang); rooms[R] = { g, hang, floor: fl }; for (const p of [...h.pages, ...(h.door || [])]) hangOn(p, hang); return g;
}
const o3 = () => new T.Object3D();
function put(o, p, u, v, off) { const c = Math.cos(p.ry), s = Math.sin(p.ry); o.position.set(p.x + c * u + s * off, v, p.z - s * u + c * off); o.rotation.set(0, p.ry, 0); }
/* one wall: frames, their shadows, the pictures and the red dots */
let kit;
function tools() { /* the materials every wall shares */
  const DEP = .035, sq = new T.PlaneGeometry(1, 1), clear = { transparent: true, depthWrite: false };
  return kit = { DEP, sq, box: new T.BoxGeometry(1, 1, 1),
    shadow: mat(`attribute vec4 aS;varying vec2 vP;varying vec4 vS;void main(){vS=aS;vP=position.xy*(aS.xy+.9);gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(vP,0.,1.);}`,
      `varying vec2 vP;varying vec4 vS;uniform float uSh;float bx(vec2 p,vec2 b,float s){vec2 a=(p+b)/s,c=(p-b)/s;vec2 e=1./(1.+exp(-1.7*a))-1./(1.+exp(-1.7*c));return clamp(e.x*e.y,0.,1.);}
void main(){vec2 b=vS.xy*.5;float k=clamp(min(b.x,b.y)*2.2,.22,1.);float a=bx(vP+vec2(0.,.055*k),b-.02*k,.075*k)*.62+bx(vP+vec2(0.,.014*k),b,.016*k)*.5;gl_FragColor=vec4(vec3(.10,.085,.075),a*uSh);}`, {}, clear),
    frame: mat(`attribute vec4 aS;attribute float aE;varying vec2 vP;varying vec4 vS;varying float vE;varying vec3 vN;void main(){vS=aS;vE=aE;vN=normal;vP=position.xy*aS.xy;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(vP,position.z*${DEP},1.);}`,
      `varying vec2 vP;varying vec4 vS;varying float vE;varying vec3 vN;uniform vec3 uTone;
void main(){if(vN.z<.5){float s=.80+.18*max(vN.y,0.)-.16*max(-vN.y,0.);gl_FragColor=vec4(uTone*s,1.);return;}
vec2 q=vS.xy*.5-abs(vP);float e=min(q.x,q.y),b=vE*.46,px=max(fwidth(vP.x),fwidth(vP.y));
float lip=1.-smoothstep(0.,max(.004,px),e);float cut=smoothstep(b-px*.6,b+px*.6,e);
float topL=(q.y<q.x&&vP.y>0.)?1.:(q.x<=q.y&&vP.x<0.)?.55:.22;float inn=cut*exp(-(e-b)/.011)*.17*topL;
vec2 r=vS.zw*.5-abs(vP);float bev=1.-smoothstep(0.,max(.005,px*1.2),max(-r.x,-r.y));
vec3 c=uTone*mix(1.,.982,cut);c*=1.-inn-.045*lip;c*=1.-.10*bev*cut;gl_FragColor=vec4(c,1.);}`, { uTone: U.tone }),
    dot: mat(`varying vec2 vP;void main(){vP=position.xy*2.6;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`, `varying vec2 vP;void main(){float r=length(vP),w=fwidth(r);float a=clamp((1.-r)/w+.5,0.,1.);gl_FragColor=vec4(.80,.13,.09,a);}`, {}, clear),
    ring: mat(`varying vec2 vP;void main(){vP=position.xy*2.6;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`, `varying vec2 vP;void main(){float r=length(vP),w=fwidth(r);float a=clamp((1.-r)/w+.5,0.,1.)*clamp((r-.60)/w+.5,0.,1.);gl_FragColor=vec4(.80,.13,.09,a);}`, {}, clear) };
}
function hangOn(p, hang) {
  const k = kit || tools(), l = p.items, n = l.length, o = o3(), g = p.group = new T.Group(); hang.add(g); if (!n) return;
  const inst = (geo, m, c, attrs) => { const q = geo.clone(); for (const [a, d, z] of attrs) q.setAttribute(a, new T.InstancedBufferAttribute(d, z)); const x = new T.InstancedMesh(q, m, c); x.frustumCulled = false; return x; };
  const S = new Float32Array(n * 4), E = new Float32Array(n); l.forEach((i, j) => { S.set([i.fw, i.fh, i.aw, i.ah], j * 4); E[j] = i.e; });
  const sh = inst(k.sq, k.shadow, n, [['aS', S, 4]]), fr = inst(k.box, k.frame, n, [['aS', S, 4], ['aE', E, 1]]); sh.renderOrder = 1;
  l.forEach((i, j) => { put(o, p, i.u, i.v, .004); o.updateMatrix(); sh.setMatrixAt(j, o.matrix); put(o, p, i.u, i.v, k.DEP / 2); o.updateMatrix(); fr.setMatrixAt(j, o.matrix); }); g.add(sh, fr);
  /* a red dot under the right corner of every frame that is sold, a red ring where a work is not minted yet */
  const ds = clamp(p.g * .4, 4 / M.view.s, 9 / M.view.s); for (const [mat, q] of [[k.dot, l.filter(i => i.w.o)], [k.ring, l.filter(i => i.w.nm)]]) if (q.length) { const m = inst(k.sq, mat, q.length, []); q.forEach((i, j) => { put(o, p, i.u + i.fw / 2 - ds / 2, i.v - i.fh / 2 - p.g / 2 - .002, .003); o.scale.set(ds * 1.3, ds * 1.3, 1); o.updateMatrix(); m.setMatrixAt(j, o.matrix); }); o.scale.set(1, 1, 1); m.renderOrder = 2; g.add(m); }
  /* the pictures: one draw for every wall video */
  const by = {}; for (const i of l) (by[i.w.at[0]] = by[i.w.at[0]] || []).push(i);
  for (const id in by) {
    const q = by[id], a = M.atlas[id], rc = new Float32Array(q.length * 4), sz = new Float32Array(q.length * 2); q.forEach((i, j) => { const [, x, y, w, h] = i.w.at; rc.set([(x + 1) / a.w, (y + 1) / a.h, (w - 2) / a.w, (h - 2) / a.h], j * 4); sz.set([i.aw, i.ah], j * 2); });
    const x = arts[id] || (arts[id] = { id, a, m: mat(`attribute vec4 aR;attribute vec2 aZ;varying vec2 vUv,vP,vZ;void main(){vUv=aR.xy+vec2(uv.x,1.-uv.y)*aR.zw;vZ=aZ;vP=position.xy*aZ;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(vP,0.,1.);}`,
      `varying vec2 vUv,vP,vZ;uniform sampler2D tP,tV;uniform float uA,uV;uniform vec3 uTone;void main(){vec3 c=uV>.5?texture2D(tV,vUv).rgb:texture2D(tP,vUv).rgb;vec2 q=vZ*.5-vP;float s=exp(-q.y/.008)*.16;c*=1.-s;gl_FragColor=vec4(mix(uTone*.94,c,uA),1.);}`, { tP: { value: null }, tV: { value: null }, uA: { value: 0 }, uV: { value: 0 }, uTone: U.tone }) }); x.u = x.m.uniforms;
    const m = inst(k.sq, x.m, q.length, [['aR', rc, 4], ['aZ', sz, 2]]); q.forEach((i, j) => { put(o, p, i.u, i.v, k.DEP + .0025); o.updateMatrix(); m.setMatrixAt(j, o.matrix); }); g.add(m);
  }
}
/* the name of a collection on its wall, for whoever looks in from the door. up close the page writes it */
function tag(p) {
  const t = p.text, k = 300, c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = Math.round(Math.min(t.w, 2.6) * k), H = c.height = Math.round(t.h * k), words = p.wall.head.split(' '); let f = Math.min(H * (t.band ? .86 : .36), .26 * k), lines;
  for (; f > 10; f -= 1) { x.font = `500 ${f}px "Cormorant Garamond"`; lines = ['']; for (const w of words) { const s = lines[lines.length - 1], q = s ? s + ' ' + w : w; if (s && x.measureText(q).width > W) lines.push(w); else lines[lines.length - 1] = q; } if (lines.length * f <= H && lines.every(q => x.measureText(q).width <= W)) break; }
  x.fillStyle = '#24211e'; x.textBaseline = 'alphabetic'; lines.forEach((q, i) => x.fillText(q, 0, f * (i + .78)));
  const m = new T.Mesh(new T.PlaneGeometry(W / k, H / k), new T.MeshBasicMaterial({ map: texture(c, true), transparent: true, depthWrite: false })); m.material.map.flipY = true; put(m, p, t.u + W / k / 2, t.v - H / k / 2, .004); m.renderOrder = 1; return m;
}
M.tags = () => { M.letters = true; for (const p of M.pages) { if (!p.tag && p.text && p.wall.room !== ORDER[0]) p.group.add(p.tag = tag(p)); } stand(); };

/* ---------- pictures and their moving versions ---------- */
function texture(img, mip) { const t = new T.Texture(img); t.flipY = false; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; }
async function still(x) {
  if (x.u.tP.value || x.busy) return x.wait; x.busy = true;
  return x.wait = (async () => { try { const r = await fetch(x.a.src || `a/${x.id}.webp`); if (!r.ok) throw 0; const bm = await createImageBitmap(await r.blob()); x.u.tP.value = texture(bm, true); x.born = performance.now(); } catch (e) { /* the frame stays empty, and is asked for again next time */ } x.busy = false; dirty = true; })();
}
function moving(x, far) { /* one muted, looping video for a whole wall; from the door of a hall a small one is enough */
  if (!x.a.mp4 || x.broken) return null; far = !!(far && x.a.s); if (x.v && x.far === far) return x.v; rest(x); x.far = far;
  const v = x.v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.crossOrigin = 'anonymous'; v.width = x.a.w; v.height = x.a.h; v.onerror = () => { if (x.v === v) { x.broken = true; rest(x); dirty = true; } }; v.src = `a/${x.id}${far ? '-s' : ''}.mp4`;
  const t = x.vt = new T.Texture(v); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.isVideoTexture = true; t.update = () => {};
  const fresh = () => { if (x.v !== v || v.readyState < 2) return; t.needsUpdate = true; x.u.tV.value = t; x.u.uV.value = 1; dirty = true; };
  if (v.requestVideoFrameCallback) { const loop = () => { fresh(); if (x.v === v) v.requestVideoFrameCallback(loop); }; v.requestVideoFrameCallback(loop); } else { x.poll = () => { if (!v.paused && v.currentTime !== x.ct) { x.ct = v.currentTime; fresh(); } }; }
  return v;
}
function rest(x) { if (!x.v) return; x.u.uV.value = 0; x.v.onerror = null; x.v.pause(); x.v.removeAttribute('src'); x.v.load(); x.vt.dispose(); x.v = x.vt = x.poll = null; x.u.tV.value = null; }
function tend() { /* what the view in front of you needs; the walls beside it get ready, the others rest */
  const s = M.stops[M.at]; if (!s) return; const now = new Set(), soon = new Set(), add = (q, st) => (st.page ? [st.page] : near(st.hall)).forEach(p => p.items.forEach(i => q.add(i.w.at[0])));
  const still_ = M.paused || M.open || M.covered || document.hidden, t = performance.now(); add(now, s); for (const q of [M.stops[beside(1)], M.stops[beside(-1)]]) if (q.page) add(soon, q);
  for (const id of now) { arts[id].used = t; still(arts[id]); } Promise.all([...now].map(id => arts[id].wait)).then(() => { if (M.stops[M.at] === s) for (const id of soon) if (!now.has(id)) still(arts[id]); });
  for (const id in arts) { const x = arts[id];
    if (now.has(id)) { const v = still_ ? x.v : moving(x, s.hall); if (!v) continue; if (still_) v.pause(); else if (v.paused) { const p = v.play(); if (p) p.catch(() => { M.shy = true; }); } }
    else if (soon.has(id) && !TOUCH && !still_) { const v = moving(x); if (v) v.pause(); } else rest(x); }
  const old = Object.values(arts).filter(x => x.u.tP.value && !now.has(x.id) && !soon.has(x.id)).sort((p, q) => (q.used || 0) - (p.used || 0)).slice(TOUCH ? 3 : 12);
  for (const x of old) { x.u.tP.value.dispose(); x.u.tP.value = null; x.u.uA.value = 0; x.born = 0; x.wait = null; }
}
/* the walls you can see from the door of a hall */
function near(R) { const h = M.halls[R], V = M.view; if (h.door) return [h.pages[0], ...h.door]; const zEnd = h.D - h.hx * V.hall.f / (V.W / 2); return h.pages.filter(p => !p.side || p.z - h.Ls * .45 < zEnd); }
M.warm = R => { for (const p of near(R)) for (const i of p.items) { const x = arts[i.w.at[0]]; x.used = performance.now(); still(x); } }; /* the pictures of a hall, before anyone enters it */
M.cover = on => { if (!M.ready) return; M.covered = on; tend(); }; /* a sheet lies over the rooms */
M.pause = on => { M.paused = on; tend(); emit('pause', on); };
M.wake = () => { if (M.shy) { M.shy = false; tend(); } };

/* ---------- the camera: it stands still ---------- */
function stand() {
  const s = M.stops[M.at], V = M.view, hall = !!s.hall, f = hall ? V.hall.f : V.f, eye = hall ? V.hall.eye : V.eye, hor = hall ? M.halls[s.hall].hor || V.hall.hor : V.floor - V.eye * V.s;
  cam.fov = 2 * Math.atan(V.H / 2 / f) * 180 / PI; cam.aspect = V.W / V.H; cam.near = .1; cam.far = 160; cam.setViewOffset(V.W, V.H, 0, V.H / 2 - hor, V.W, V.H);
  if (hall) { cam.position.set(0, eye, M.halls[s.hall].D); cam.rotation.set(0, 0, 0); } else { const p = s.page; cam.position.set(p.x + Math.sin(p.ry) * V.d, eye, p.z + Math.cos(p.ry) * V.d); cam.rotation.set(0, p.ry, 0); }
  cam.updateMatrixWorld(true); for (const R in rooms) rooms[R].g.visible = R === s.room; const front = hall ? new Set(near(s.hall)) : null; const h = M.halls[s.room]; for (const p of [...h.pages, ...(h.door || [])]) { p.group.visible = !M.open && (hall ? front.has(p) : p === s.page); if (p.tag) p.tag.visible = hall && (V.wide || V.H > 700); /* on a small phone the menu is where the names would be */ if (p.far) { const { k, at, from } = p.far; p.group.scale.setScalar(hall ? k : 1); p.group.position.set(...at.map((x, i) => hall ? x - k * from[i] : 0)); } } dirty = true;
}
function draw() {
  dirty = false; const s = M.stops[M.at], r = rooms[s.room];
  r.floor.visible = false; r.g.scale.y = -1; renderer.setRenderTarget(rt); renderer.render(M.scene, cam); r.g.scale.y = 1; r.floor.visible = true; renderer.setRenderTarget(null); r.floor.material.uniforms.tR.value = rt.texture; renderer.render(M.scene, cam);
}
/* the old view stays on top as a photograph and fades away */
function swap(fn) {
  const c = document.getElementById('shot'), k = c.getContext('2d'); draw(); if (c.width !== cv.width || c.height !== cv.height) { c.width = cv.width; c.height = cv.height; } k.drawImage(cv, 0, 0);
  c.classList.remove('off'); fn(); stand(); tend(); draw(); void c.offsetWidth; requestAnimationFrame(() => c.classList.add('off'));
}
M.go = i => { const n = M.stops.length; i = (i % n + n) % n; if (i === M.at || !M.ready) return; swap(() => { M.at = i; }); emit('stop', M.stops[i]); };
/* one wall on, or back. the walk ends where the archive begins, and starts again at the door */
const beside = d => { const n = M.stops.length, k = M.stops.findIndex(s => s.room === ORDER[ORDER.length - 1]), [a, b] = M.at < k ? [0, k] : [k, n], i = M.at + d; return i >= a && i < b ? i : i < 0 ? k - 1 : 0; };
M.step = d => M.go(beside(d));
M.goHall = R => M.go(M.stops.findIndex(s => s.room === R));
M.goWall = w => M.go(M.stops.findIndex(s => s.page && s.page.wall === w));
M.pageOf = w => w.wall.page;
M.clear = (w, on) => { /* an opened work hangs alone: the wall behind it is empty */
  if (!M.ready) return; swap(() => { M.open = on ? w : null; if (w) { const i = M.stops.findIndex(s => s.page === M.pageOf(w)); if (i >= 0 && M.at !== i) { M.at = i; M.moved = true; } } }); if (M.moved) { M.moved = false; emit('stop', M.stops[M.at]); }
};
M.point = (x, y) => { /* the wall under the pointer, in the view of a hall */
  const s = M.stops[M.at]; if (!s || !s.hall || M.open) return null; const V = M.view, h = M.halls[s.hall], q = V.hall, dx = (x - V.W / 2) / q.f, dy = ((h.hor || q.hor) - y) / q.f; let best = null;
  for (const p of near(s.hall)) { let t, u; if (p.far) { const { w, h: b, at } = p.far; t = p.side ? h.hx / Math.abs(dx) : h.D; if (p.side && Math.sign(dx) !== Math.sign(p.x)) continue; u = p.side ? h.D - t - at[2] : dx * t; if (Math.abs(u) < w / 2 + .06 && Math.abs(q.eye + dy * t - at[1]) < b / 2 + .06) best = p; continue; } if (!p.side) { t = h.D; u = dx * t - p.x; } else { if (Math.sign(dx) !== Math.sign(p.x)) continue; t = h.hx / Math.abs(dx); const z = h.D - t; u = p.x < 0 ? p.z - z : z - p.z; } const v = q.eye + dy * t; if (t > 0 && Math.abs(u) < p.w / 2 + .15 && v > V.v0 - .1 && v < V.v0 + HANG + .15) best = p; } return best;
};

function size() { const V = M.view; renderer.setPixelRatio(M.dpr); renderer.setSize(V.W, V.H, false); const b = renderer.getDrawingBufferSize(new T.Vector2()); U.res.value.copy(b); rt.setSize(Math.max(64, b.x >> 1), Math.max(64, b.y >> 1)); }
function raise() { for (const R in rooms) { M.scene.remove(rooms[R].g); rooms[R].g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && !o.isInstancedMesh) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } if (o.isInstancedMesh) o.dispose(); }); delete rooms[R]; } for (const R of ORDER) M.scene.add(building(R)); }

M.start = async function (canvas) {
  T = window.THREE; if (!T) throw new Error('no 3D library'); cv = canvas; const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('no WebGL2');
  T.ColorManagement.enabled = false; renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true }); renderer.outputColorSpace = T.LinearSRGBColorSpace; M.dpr = Math.min(devicePixelRatio || 1, 2); M.webgl = true;
  M.scene = new T.Scene(); cam = new T.PerspectiveCamera(40, 1, .1, 160); cam.rotation.order = 'YXZ'; rt = new T.WebGLRenderTarget(4, 4, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter });
  Object.assign(U, { wall: col(PAINT.wall), floor: col(PAINT.floor), ceil: col(PAINT.ceil), glow: col(PAINT.glow), tone: col(PAINT.frame), shine: { value: PAINT.shine }, sh: { value: PAINT.shadow }, res: { value: new T.Vector2(1, 1) } });
  plan(); size(); raise(); M.at = 0; stand();
  let wait; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { const s = M.stops[M.at], w = s.page && s.page.wall; plan(); size(); raise(); M.at = Math.max(0, M.stops.findIndex(q => w ? q.page && q.page.wall === w : q.hall === s.hall)); M.letters ? M.tags() : stand(); tend(); emit('stop', M.stops[M.at]); }, 120); });
  document.addEventListener('visibilitychange', tend); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });
  M.ready = true; tend(); await Promise.race([still(arts[M.halls[ORDER[0]].pages[0].items[0].w.at[0]]), new Promise(r => setTimeout(r, 6000))]); const tick = now => { requestAnimationFrame(tick); let more = false; for (const id in arts) { const x = arts[id]; if (x.poll) x.poll(); if (x.born && x.u.tP.value && x.u.uA.value < 1) { x.u.uA.value = Math.min(1, (now - x.born) / 500); more = true; } } if ((dirty || more) && !document.hidden && !M.covered) draw(); }; requestAnimationFrame(tick);
};
/* without 3D the lists still work */
M.flat = () => {};
/* the plan of the building, for the map */
M.plan = () => ORDER.map(R => ({ R, hx: M.halls[R].hx, len: M.halls[R].len, Ls: M.halls[R].Ls, pages: M.halls[R].pages }));
})();
