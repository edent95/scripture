// 《法句经》第 9 章（恶品）十三首偈的画面。没有情节，只画偈里自己举的东西：果子、水瓶、商队、毒药、没有伤口的手、逆风的灰、天空大海和山洞。
// 光的说法和第 1、8 章一样：一点光 = 一颗心，未定蓝白，恶 红，善 金。一善一恶成对的偈，用同一个布景，先红后金。小件来自第 8 章的 dhp()。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, VIO, WHITE, dhp, mod, startOf } from './dhammapada-8.js';

export const BEATS = [
  { at: '做好事要赶快', set: 'haste', dur: 6.5, p: {} },
  { at: '做好事拖拖拉拉', set: 'tardy', dur: 7, p: {} },
  { at: '恶积起来，是苦的', set: 'stones', dur: 7, p: {} },
  { at: '善积起来，是乐的', set: 'petals', dur: 7, p: {} },
  { at: '在恶还没成熟的时候', set: 'badTree', dur: 6, p: { grow: 1 } },
  { at: '等恶成熟了', set: 'badTree', dur: 7, p: { grow: 1, ripe: 1 } },
  { at: '在善还没成熟的时候', set: 'goodTree', dur: 6, p: { grow: 1 } },
  { at: '等善成熟了', set: 'goodTree', dur: 7, p: { grow: 1, ripe: 1 } },
  { at: '别小看恶', set: 'jarBad', dur: 6.5, p: { fill: 0.45 } },
  { at: '愚人就是这样', set: 'jarBad', dur: 6.5, p: { fill: 1 } },
  { at: '也别小看善', set: 'jarGood', dur: 7, p: { fill: 1 } },
  { at: '却没几个同伴', set: 'trader', dur: 7.5, p: {} },
  { at: '想活命的人避开毒药', set: 'poison', dur: 6.5, p: {} },
  { at: '就可以用手拿毒药', set: 'hand', dur: 7.5, p: {} },
  { at: '有人去害一个', set: 'dust', dur: 5.5, p: { throw: 1 } },
  { at: '恶就会回到这个愚人', set: 'dust', dur: 7, p: { throw: 1, back: 1 } },
  { at: '有的人投生到母胎里', set: 'four', dur: 8, p: {} },
  { at: '他可以躲到天空里', set: 'air', dur: 7, p: {} },
  { at: '也可以躲到', set: 'deep', dur: 7, p: {} },
  { at: '还可以', set: 'cave', dur: 7.5, p: {} },
  { at: '死也是这样', set: 'death', dur: 8, p: {} },
];
const START = startOf(BEATS);

const sets = (K) => {
  const { g, jar, moon, sky, water } = K, D = dhp(K);
  const { at, bird, bowl, cloud, coin, curve, dim, eagle, ell, fill, flame, flares, flower, glow, grass, ground, hills, hooks, hut, ink, light, mind, ox, part, path, rays, ring, seg, shape, smoke, snake, tree, waves } = D;
  /** 横着刮的风：dir 1 往右，-1 往左 */
  const gust = (now, a, dir = 1, y0 = 10, y1 = 220) => { for (let n = 0; n < 26; n++) { const [q, w, e] = RND[n], y = lerp(y0, y1, n / 26), x = L - 100 + mod(q * 1400 + dir * now * (140 + w * 90), 1400), len = 70 + e * 110, pts = []; for (let d = 0; d <= len; d += 8) pts.push([x - dir * d, y + Math.sin((x - dir * d) * 0.02 + n) * 5]); path(pts); ink(n % 4 ? PALE : LAMP, a * (0.35 + 0.35 * w), n % 3 ? 0.8 : 1.4); } };
  const tracks = (x0, x1, y, c, a = 0.8) => { const e = Math.sign(x1 - x0) || 1; for (let x = x0, n = 0; (x1 - x) * e > 10; x += 13 * e, n++) { ell(x, y + (n % 2) * 6, 3.4, 1.8); fill(`rgba(${c},${a})`); } };
  const rock = (x, y, r, m, c = '#3a1f2a', edge = RED) => at(x, y, RND[m][0] * 6, () => { path([[-r, r * 0.2], [-r * 0.7, -r * 0.7], [r * 0.1, -r], [r * 0.9, -r * 0.5], [r, r * 0.4], [r * 0.2, r * 0.9], [-r * 0.6, r * 0.8]]); g.closePath(); fill(c); ink(edge, 0.9, 1.2); path([[-r * 0.3, -r * 0.8], [0, 0], [r * 0.7, r * 0.2]]); ink(edge, 0.4, 0.7); });
  /** 堆成的小山：第 n 块落在哪里 */
  const MOUND = (() => { const out = []; for (let r = 0; r < 7; r++) { const w = Math.ceil(11 - r * 1.5); for (let m = 0; m < w; m++) out.push([200 + (m - (w - 1) / 2) * 21 + (RND[out.length][1] - 0.5) * 7, 246 - r * 17 + (RND[out.length][2] - 0.5) * 5]); } return out; })();
  const heap = (s, one) => MOUND.forEach(([x, y], n) => { const k = cl((s - 0.1 - (n / MOUND.length) * 5) / 0.7); if (k > 0) one(x, lerp(-30, y, k * k), n, k); });
  /** 果树上的果子 */
  const FRUIT = [[-66, -128], [-48, -108], [-22, -120], [4, -112], [30, -122], [58, -110], [72, -130], [-34, -152], [-4, -168], [26, -160], [48, -148]];
  const fruits = (x, y, r, c, edge) => { ell(x, y, r, r * 1.12); fill(c); ink(edge, 1, 1.1); seg(x, y - r, x + 1, y - r - 5, LEAF, 0.9, 1.1); };
  const orchard = ({ good }) => ({ s, now, p }) => {
    const ripe = p.ripe; sky(good ? 0.5 + 0.5 * ripe : 1 - 0.4 * ripe); if (!good) moon(338, 48, 1 - ripe * 0.7); hills(234); ground(236); grass(242, 284, 50);
    if (good) gust(now, 1 - ripe, 1); hut(-90, 238, 84, 70, 0.7, now); hut(500, 238, 84, 70, 0.7, now, 2);
    at(200, 238, good ? 0.03 * Math.sin(now * 3) * (1 - ripe) : 0, () => tree(0, 0, 2, now, 1));
    const c0 = [88, 128, 104], c1 = good ? [226, 166, 66] : [122, 26, 32], mixc = `rgb(${c0.map((v, n) => Math.round(lerp(v, c1[n], ripe))).join()})`, edge = ripe > 0.5 ? (good ? '255,232,170' : '255,140,120') : LEAF, r = (5 + 3.6 * ripe) * p.grow, X = 262, Y = 214;
    FRUIT.forEach(([dx, dy], n) => { const drop = n % 2 && ripe > 0.6 ? ramp(s - 2.6 - n * 0.22, 0, 0.9) : 0, gx = X + (good ? ((n % 5) - 2) * 13 : (n - 5) * 11), gy = good ? 240 - (n % 3) * 8 : 246, x = lerp(200 + dx, gx, drop), y = lerp(238 + dy, gy, drop * drop);
      if (!good && drop > 0.98) { for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + n; seg(x + Math.cos(t) * 3, y + Math.sin(t) * 2, x + Math.cos(t) * 12, y + Math.sin(t) * 6, RED, 0.9, 1.5); } glow(x, y, 26, 16, RED, 0.7); ell(x, y, 8, 3); fill('#7a1a20'); } else fruits(x, y, r, mixc, edge); });
    if (good) { bowl(262 + 60 * (1 - p.grow), 252, 2.6, 0); glow(X + 40, Y, 120, 90, GOLD, 0.55 * ripe); const sh = (1 - ripe) * 3; mind(X + 60 + Math.sin(now * 11) * sh, Y + 10, 8.5, now, { gold: 0.35 + 0.65 * ripe }); rays(X + 60, Y + 10, 14, 27, now, ramp(ripe, 0.6, 1)); for (let n = 0; n < 6; n++) { const q = mod(now * 0.5 + n / 6, 1); at(150 + q * 330, 120 + n * 14 + Math.sin(q * 9 + n) * 14, now * 4 + n, () => { ell(0, 0, 5, 2.2); fill(`rgba(63,106,98,${1 - ripe})`); ink(LEAF, 1 - ripe, 0.8); }); } }
    else { const ok = 1 - ripe; glow(X, Y, 80, 60, GOLD, 0.25 * ok); bowl(X + 38, 250, 1.4, ok); for (let n = 0; n < Math.round(7 * p.grow); n++) coin(X + 64 + (n % 4) * 10 + (n > 3 ? 5 : 0), 250 - (n > 3 ? 8 : 0), 4.6, n, 1 - 0.7 * ripe); glow(X, Y, 120, 90, RED, 0.5 * ripe); flares(X, Y + 6, 9, 16, ramp(ripe, 0.6, 1), now); mind(X + 70 * (1 - p.grow), Y + 6, 8 - 1.5 * ripe, now, { red: 0.35 + 0.65 * ripe }); }
  };
  /** 水瓶剖开看：一滴一滴落下来，水位慢慢升；旁边那点光跟着一起变 */
  const jarSet = ({ good }) => ({ now, p }) => {
    const c = good ? GOLD : RED; sky(0.9); hills(244); ground(246);
    const X = 158, body = () => shape([[X - 17, 92], [X - 13, 108], [X - 78, 122, X - 72, 196, X - 26, 246], [X + 26, 246], [X + 72, 196, X + 78, 122, X + 13, 108], [X + 17, 92]]), lv = lerp(243, 116, p.fill);
    body(); g.closePath(); fill('#131d3a'); g.save(); body(); g.closePath(); g.clip(); g.fillStyle = good ? 'rgba(214,166,84,0.8)' : 'rgba(150,40,44,0.85)'; g.beginPath(); g.moveTo(X - 90, 260); for (let x = X - 90; x <= X + 90; x += 6) g.lineTo(x, lv + Math.sin(x * 0.09 + now * 2.2) * 1.8); g.lineTo(X + 90, 260); g.closePath(); g.fill(); for (let n = 0; n < 3; n++) { const q = mod(now * 0.7 + n / 3, 1); ell(X, lv, 8 + q * 46, 1.5 + q * 4); ink(good ? '255,240,200' : '255,170,150', 1 - q, 1); } g.restore();
    body(); ink(GOLD, 1, 2.2); shape([[X - 22, 90], [X, 97, X + 22, 90]]); ink(GOLD, 1, 2.6); for (const y of [134, 142]) { shape([[X - 56, y], [X, y + 8, X + 56, y]]); ink(GOLD, 0.45, 1); }
    for (let n = 0; n < 4; n++) { const q = mod(now * 0.55 + n / 4, 1), y = lerp(42, lv, q * q); shape([[X, y - 9], [X + 5.4, y, X, y + 3.4], [X - 5.4, y, X, y - 9]]); g.closePath(); fill(`rgba(${good ? '255,226,158' : '236,110,90'},1)`); }
    shape([[L, 6], [X - 60, 4, X, 14], [X + 90, 28, R, 6]]); ink(PALE, 0.8, 3); for (let n = -5; n < 9; n++) at(X + n * 44, 15 + (n % 2) * 3, 0.3 + (n % 3) * 0.3, () => { shape([[0, 0], [9, 9, 0, n ? 22 : 24], [-9, 9, 0, 0]]); g.closePath(); fill('#1c3340'); ink(LEAF, 1, 1.2); });
    // 这个人也一样，一点一点装满
    const px = 308, py = 200, f = p.fill; glow(px, py, 60 + 70 * f, 50 + 50 * f, c, 0.6 * f); for (let n = 0; n < 16; n++) { if (n / 16 > f) break; const t = n * 2.4, q = 34 * Math.sqrt((((n * 7) % 16) + 2.5) / 18); light(px + Math.cos(t + now * 0.15) * q, py + Math.sin(t + now * 0.15) * q * 0.9, 2.6, c, 0.95); } mind(px, py, 8 + 4 * f, now, good ? { gold: f } : { red: f }); if (good) rays(px, py, 40, 54, now, ramp(f, 0.8, 1)); else flares(px, py, 34, 12, ramp(f, 0.8, 1), now);
  };
  /** 躲的人和跟着他的恶业：一团红的，一根线连着，走到哪跟到哪 */
  const chased = (pts, k, now, lag = 0.16) => { const n = pts.length - 1, i = Math.round(cl(k) * n), j = Math.round(cl(k - lag) * n), a = pts[i], b = pts[j]; path(pts.slice(0, i + 1).concat([a])); ink(RED, 0.4, 1.2); path(pts.slice(j, i + 1).concat([a])); ink(RED, 1, 2); glow(...b, 70, 60, RED, 0.7); flares(...b, 9, 15, 1, now); light(...b, 8, RED, 1); mind(...a, 7.5, now); };
  /** 地下的那个去处：裂开的地缝里有火 */
  const pit = (x, y, w, now) => { path([[x - w, y], [x - w * 0.6, y + 20], [x - w * 0.7, y + 44], [x - w * 0.3, y + 90], [x + w * 0.4, y + 90], [x + w * 0.62, y + 40], [x + w * 0.5, y + 18], [x + w, y]]); g.closePath(); fill('#2a0f18'); ink(RED, 0.95, 1.4); for (let n = -2; n <= 2; n++) flame(x + n * w * 0.26, y + 62, 34 + (n & 1) * 14, now, n + 3); glow(x, y + 40, w * 1.3, 60, RED, 0.5); };

  return {
    haste({ s, now }) {
      sky(1); hills(218); ground(220); grass(236, 282, 50); hut(-60, 222, 84, 70, 0.8, now); const go = ramp(s, 0.5, 2.6), give = ramp(s, 2.6, 3.8), X = lerp(120, 284, go), Y = 212;
      // 恶事那一头伸过来的钩子，被一道石头垒的墙拦在后面
      hooks(26, 200, 54, 1, now); light(26, 200, 8, RED, 1); for (let r = 0; r < 6; r++) for (let m = 0; m < (r > 3 ? 1 : 2); m++) rock(86 + m * 14 + (r % 2) * 4 + (r > 3 ? 5 : 0), 236 - r * 13, 8.6, r * 2 + m, '#4a3a24', GOLD);
      tracks(100, X, 238, GOLD); if (go < 1) for (let n = 0; n < 5; n++) seg(X - 18 - n * 5, Y - 12 + n * 6, X - 40 - n * 7, Y - 12 + n * 6, GOLD, 0.7, 1.4);
      mind(X, Y, 8.5, now, { gold: 1 }); bowl(lerp(X + 20, 318, give), lerp(Y + 8, 232, give), 1.3, 1); glow(330, 210, 90, 70, GOLD, 0.6 * give); mind(344, 212, 6.6, now, { gold: give, a: 0.6 + 0.4 * give }); rays(X, Y, 14, 26, now, give);
    },
    tardy({ s, now }) {
      sky(0.9); hills(218); ground(220); grass(236, 282, 50); hut(-60, 222, 84, 70, 0.4, now); const wait = ramp(s, 0, 1.4), back = ramp(s, 2.4, 5.6), X = lerp(lerp(120, 196, wait), 62, back), Y = 212 + Math.sin(now * 1.4) * 2;
      // 走两步停下来，碗搁在地上；钩子一点点把他拉回去
      tracks(110, 200, 238, LAMP, 0.7); hooks(26, 200, 58 + 40 * back, 1, now, 13); light(26, 200, 9, RED, 1); path(curve(30, 200, 110, 250 - 60 * back, X, Y)); ink(RED, 0.4 + 0.6 * back, 2);
      bowl(218, 232, 1.3, 1 - 0.4 * back); mind(344, 212, 6.4, now, { a: lerp(0.8, 0.45, back) }); bowl(322, 236, 0.9, 0); mind(X, Y, 8, now, { red: back }); flares(X, Y, 11, 12, ramp(back, 0.7, 1), now);
    },
    stones({ s, now }) {
      sky(0.7); hills(250); ground(252); const k = ramp(s, 0.4, 5.4); glow(200, 190, 170, 120, RED, 0.4 * k);
      heap(s, (x, y, n) => rock(x, y, 12 + RND[n][3] * 3, n)); // 一块一块压上来，光只从缝里漏出一点
      glow(200, 214, 34, 28, LAMP, lerp(0.6, 0.3, k)); mind(200, 214, lerp(8.5, 4.6, k), now, { red: 0.6 * k, a: lerp(1, 0.75, k) });
    },
    petals({ s, now }) {
      sky(1); hills(250); ground(252); const k = ramp(s, 0.4, 5.4); glow(200, 190, 220, 150, GOLD, 0.5 * k);
      heap(s, (x, y, n) => flower(x, y, 13, ['236,150,170', '255,214,150', '246,226,240'][n % 3])); // 花也是一朵一朵堆起来，他坐在上面
      const Y = lerp(230, 122, k); rays(200, Y, 17, 40, now, k, GOLD, 24); mind(200, Y, 9 + 2 * k, now, { gold: 0.4 + 0.6 * k });
    },
    badTree: orchard({ good: false }), goodTree: orchard({ good: true }), jarBad: jarSet({ good: false }), jarGood: jarSet({ good: true }),

    trader({ s, now }) {
      sky(0.8); hills(196, 0.7); ground(198); const come = ramp(s, 0, 2.4), turn = ramp(s, 3, 3.8), away = ramp(s, 3.8, 7.2), X = lerp(lerp(-40, 158, come), 106, away), step = come < 1 || (away > 0 && away < 1) ? now * 5 : 0.8;
      // 险路：密林里藏着拿棍子的红光
      for (const [x, y, k, m] of [[330, 206, 1.5, 1], [384, 200, 1.7, 2], [440, 208, 1.7, 3], [356, 254, 1.5, 4], [410, 258, 1.7, 5], [500, 204, 1.8, 6]]) tree(x, y, k, now, 0.3, m);
      glow(356, 216, 110, 80, '4,6,14', 0.85); for (const [x, y, n] of [[306, 214, 0], [336, 232, 1], [364, 212, 2], [392, 230, 3]]) { glow(x, y, 34, 30, RED, 0.5); light(x, y, 5.4, RED, 0.75 + 0.25 * Math.sin(now * 2 + n)); at(x + 8, y + 12, 0.25 + 0.1 * Math.sin(now * 2 + n), () => seg(0, 0, 0, -30, ORA, 0.95, 2.4)); }
      const e = turn < 0.5 ? 1 : -1; at(X, 0, 0, () => { g.scale(e * Math.max(0.12, Math.abs(1 - 2 * turn)), 1);
        seg(-22, 206, 54, 210, GOLD, 1, 2.4); ox(38, 246, 0.86, step); g.beginPath(); g.rect(-66, 206, 62, 9); fill('#22304f'); ink(PALE, 1, 1.2); K.bale(-50, 206, 24, 20, 1); K.bale(-20, 206, 24, 24, 1); jar(-36, 206, 26, 1); for (let n = 0; n < 5; n++) coin(-60 + n * 5, 183 - (n % 2) * 4, 4, n); ring(-36, 230, 19, GOLD, 1, 2.2); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + X * 0.05 * e; seg(-36, 230, -36 + Math.cos(t) * 18, 230 + Math.sin(t) * 18, GOLD, 0.95, 1.3); } });
      mind(X - 78 * e, 236, 6.4, now, { gold: away }); mind(X + 6, 262, 5, now, { a: 0.85 }); mind(X - 26, 264, 5, now, { a: 0.85 });
    },
    poison({ s, now }) {
      sky(0.8); hills(236); ground(238); const near = ramp(s, 0, 2), off = ramp(s, 2.8, 5), X = lerp(lerp(-10, 152, near), 54, off), Y = 212;
      // 一碗毒，一条蛇绕着；想活命的人看清楚了就往回走
      glow(276, 200, 120, 100, VIO, 0.4); snake(214, 330, 254, now); at(276, 224, 0, () => { g.scale(2.6, 2.6); shape([[-13, -9], [-14, 4, -5, 6], [5, 6], [14, 4, 13, -9]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 0.8); ell(0, -9, 13, 2.8); fill('#4a2a66'); ink(VIO, 1, 0.7); for (let n = 0; n < 4; n++) { const q = mod(now * 0.6 + n / 4, 1); ell(-7 + n * 4.6, -9, 2.4 * q, q); ink('226,206,255', 1 - q, 0.4); } });
      ell(276, 201, 34, 7.4); fill('#4a2a66'); ink(VIO, 1, 1.6);
      tracks(-60, 152 * near, 246, LAMP, 0.35); if (off > 0) tracks(150, X, 232, GOLD, 0.9); if (off > 0.05 && off < 0.95) for (let n = 0; n < 4; n++) seg(X + 16, Y - 9 + n * 6, X + 34, Y - 11 + n * 7, LAMP, 0.8, 1.4); glow(X, Y, 100, 80, GOLD, 0.45 * off); mind(X, Y, 8, now, { gold: off }); rays(X, Y, 14, 25, now, ramp(off, 0.7, 1));
    },
    hand({ s, now }) {
      sky(0.8); hills(262); ground(264);
      const seep = ramp(s, 1, 4), safe = ramp(s, 3.4, 6);
      const drop = (x, y, r) => { ell(x, y, r, r * 0.92); fill('#5a3480'); ink('226,206,255', 1, 1.2); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.32, 3, 5); ink(WHITE, 0.95, 1); };
      // 一点光捧着一碗毒药：左边的碗裂了口，毒渗出来滴到他身上；右边的碗是好的，毒留在碗里，碰不到他
      const cup = (x, c, crack) => { g.beginPath(); g.moveTo(x - 46, 122); g.bezierCurveTo(x - 42, 176, x + 42, 176, x + 46, 122); g.closePath(); fill('#26345c'); ink(c, 1, 2); ell(x, 122, 46, 9); fill('#4a2a66'); ink(VIO, 1, 1.8); for (let n = 0; n < 4; n++) drop(x - 24 + n * 16, 121 + (n % 2) * 3 + Math.sin(now * 1.3 + n), 5); if (crack) { path([[x - 30, 128], [x - 20, 138], [x - 27, 147], [x - 14, 160]]); ink(RED, 1, 3.4); path(part([[x - 27, 128], [x - 20, 138], [x - 27, 147], [x - 14, 160]], seep)); ink(VIO, 1, 2); } };
      glow(96, 226, 80, 60, RED, 0.5 * seep); cup(110, PALE, true); if (seep > 0.3) for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; drop(96, lerp(164, 216, t * t), 3.4 * (1 - 0.3 * t)); } for (let n = 0; n < 6; n++) { const t = n * TAU / 6 + 0.4; path([[96 + Math.cos(t) * 10, 228 + Math.sin(t) * 10], [96 + Math.cos(t + 0.2) * (10 + 10 * seep), 228 + Math.sin(t + 0.2) * (10 + 10 * seep)]]); ink(VIO, 0.95 * seep, 2.2); } light(96, 228, 9, seep > 0.6 ? RED : LAMP, lerp(1, 0.55, seep));
      glow(290, 200, 110, 90, GOLD, 0.45 * safe); cup(290, safe > 0.4 ? GOLD : PALE, false); mind(276, 228, 9, now, { gold: safe }); ring(276, 228, 17, GOLD, 0.9 * safe, 1.3);
    },
    dust({ now, p }) {
      sky(0.7); hills(228); ground(230); const back = p.back, X = 96, Y = 204, IX = 326; gust(now, 0.35 + 0.65 * Math.max(p.throw * 0.5, back), -1, 20, 214);
      hut(470, 232, 84, 70, 0.7, now); glow(IX, 200, 110, 90, GOLD, 0.45); mind(IX, 200, 9.5, now, { gold: 1 }); rays(IX, 200, 15, 26, now, 1);
      // 灰扬出去，还没碰到那个人，就被风整把吹回来
      for (let n = 0; n < 170; n++) { const [q, w, e, z] = RND[n], out = ramp(p.throw * 1.25 - z * 0.25, 0, 1), ret = ramp(back * 1.35 - w * 0.35, 0, 1), th = q * TAU, rr = Math.sqrt(e), fx = X + 18 + out * (112 + Math.cos(th) * rr * 74), fy = Y - 6 - Math.sin(Math.PI * out * 0.7) * 44 + out * Math.sin(th) * rr * 28, bx = X + Math.cos(th) * rr * 46, by = Y + 4 + Math.sin(th) * rr * 38, x = lerp(fx, bx, ret) + Math.sin(now * 3 + n) * 2, y = lerp(fy, by, ret) - Math.sin(Math.PI * ret) * 16 + Math.cos(now * 2.6 + n) * 1.5; if (out <= 0.02) continue; ell(x, y, 1.3 + z * 1.8, 1.1 + z * 1.4); fill(`rgba(${n % 3 ? '176,160,146' : '226,140,112'},0.95)`); }
      glow(X, Y, 90, 76, RED, 0.35 + 0.4 * back); mind(X, Y, 8.5 - 2 * back, now, { red: 1, a: 1 - 0.35 * back }); flares(X, Y, 11, 12, 1 - back, now); if (back > 0.8) for (let n = 0; n < 24; n++) { const [q, w] = RND[n + 200]; ell(X + (q - 0.5) * 90, 238 + w * 8, 4, 1.6); fill('rgba(176,160,146,0.8)'); }
    },
    four({ s, now }) {
      sky(1); hills(206); ground(208); const k = (n) => ramp(s, 0.3 + n * 1.5, 1.8 + n * 1.5), O = [200, 196];
      // 上：云上的天宫；下：地缝里的火；左：母胎里又一条命；右：火灭了，没有影子的安静
      cloud(118, 58, 74, 1, '#24345c'); at(118, 46, 0, () => { g.beginPath(); g.rect(-46, -20, 92, 20); fill('#4a4030'); ink(GOLD, 1, 1.2); for (let q = -40; q <= 40; q += 10) seg(q, -18, q, 0, GOLD, 0.75, 1.6); shape([[-46, -20], [-50, -46, -28, -46], [28, -46], [50, -46, 46, -20]]); g.closePath(); fill('#6a5432'); ink(GOLD, 1, 1.3); for (let q = -36; q <= 36; q += 6) seg(q, -44, q * 1.18, -21, GOLD, 0.35, 0.8); for (const q of [-24, 0, 24]) { shape([[q - 8, -20], [q - 11, -36, q, -37], [q + 11, -36, q + 8, -20]]); g.closePath(); fill('#241d18'); ink(GOLD, 1, 1.1); } for (let q = -24; q <= 24; q += 12) seg(q, -46, q, -52, GOLD, 1, 1.4); }); glow(118, 30, 100, 60, GOLD, 0.5 * k(2));
      pit(286, 208, 62, now); at(52, 176, -0.25, () => { shape([[0, -34], [34, -20, 26, 14], [16, 34, 0, 32], [-26, 30, -26, 4], [-24, -22, 0, -34]]); g.closePath(); fill('rgba(120,60,84,0.7)'); ink('255,190,206', 1, 1.6); shape([[0, -34], [-6, -46, 4, -58]]); ink('255,190,206', 0.9, 2.4); for (let n = 1; n < 4; n++) { shape([[-20 + n * 3, 2], [-10, 26 - n * 3, 12, 24 - n * 4]]); ink('255,190,206', 0.4, 0.8); } });
      glow(328, 108, 90, 70, GOLD, 0.7 * k(3)); D.lamp(322, 126, 1.7, now, 1 - k(3)); smoke(337, 114, ramp(s, 6, 7), now, 0, 30);
      const paths = [[curve(...O, 120, 150, 60, 186), LAMP], [curve(...O, 262, 176, 286, 248), RED], [curve(...O, 180, 110, 118, 60), GOLD], [curve(...O, 262, 130, 328, 116), GOLD]];
      paths.forEach(([c, col], n) => { const q = k(n); if (q <= 0) return; path(part(c, q)); ink(col, 0.85, 1.6); const [x, y] = part(c, q).at(-1); if (n === 3) light(x, y, 6, GOLD, 1 - ramp(q, 0.85, 1)); else light(x, y, n ? 6.4 : 5, col, 1); });
      for (let n = 0; n < 4; n++) light(200 + [-9, 9, -7, 8][n], 196 + [-6, -5, 7, 7][n], 5, LAMP, 1 - ramp(k(n), 0, 0.15)); ell(200, 212, 24, 5); ink(PALE, 0.6, 1);
    },

    air({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 6.4); hills(262); ground(264); moon(60, 44, 1); hut(60, 266, 60, 50, 0.8, now); hut(-60, 266, 70, 56, 0.8, now, 1); tree(330, 270, 0.7, now, 1);
      cloud(96, 128, 60); cloud(330, 156, 64); cloud(470, 60, 80); cloud(-60, 90, 80); eagle(330, 78 + Math.sin(now) * 4, 0.7, now, 0.5); bird(150, 88, 0.9, now, 1); chased([...curve(120, 256, 300, 230, 220, 160), ...curve(220, 160, 160, 110, 236, 52)], k, now); cloud(250, 60, 52, 0.75);
    },
    deep({ s, now }) {
      sky(0.8); const k = ramp(s, 0.2, 6.4), q = g.createLinearGradient(0, 70, 0, 290); water(0, 1, 0.12, 66); q.addColorStop(0, '#1b3a66'); q.addColorStop(1, '#070e22'); g.fillStyle = q; g.fillRect(L, 84, R - L, 700); path(Array.from({ length: 160 }, (_, n) => [L + n * 8, 82 + Math.sin(n * 0.4 + now) * 2])); ink(LAMP, 0.8, 1.3);
      for (let n = 0; n < 7; n++) { const x = -40 + n * 82; shape([[x, 86], [x - 16 + Math.sin(now + n) * 6, 150, x - 40, 220]]); ink(LAMP, 0.12, 5); }
      for (const [x, y, z, a] of [[70, 130, 0.5, 0], [330, 170, 0.62, 1], [120, 214, 0.42, 0], [-60, 180, 0.7, 0], [500, 140, 0.7, 1]]) at(x + Math.sin(now * 0.4 + x) * 14, y, 0, () => { g.scale(a ? -z : z, z); shape([[30, 0], [10, -15, -22, -3], [-40, -13], [-36, 0], [-40, 13], [-22, 3], [10, 15, 30, 0]]); g.closePath(); fill('#28406e'); ink(LAMP, 0.95, 1.8); for (const d of [-8, 0, 8]) { shape([[d, -7], [d + 5, 0, d, 7]]); ink(LAMP, 0.5, 1); } });
      for (let n = -8; n < 18; n++) { const x = n * 46 + 10, h = 26 + RND[n + 20][0] * 26; shape([[x, 292], [x + 8 + Math.sin(now + n) * 4, 280 - h * 0.4, x + Math.sin(now * 1.1 + n) * 7, 286 - h]]); ink(LEAF, 0.8, 2.4); }
      chased([...curve(250, 40, 290, 110, 220, 150), ...curve(220, 150, 150, 186, 214, 232)], k, now); for (let n = 0; n < 6; n++) { const u = mod(now * 0.3 + n / 6, 1), y = lerp(lerp(60, 226, k), 90, u); if (k > 0.4) ring(214 + Math.sin(u * 9 + n) * 6, y, 2.4, LAMP, 0.8 * (1 - u), 1); }
    },
    cave({ s, now }) {
      sky(0.9); moon(48, 42, 1); hills(244); ground(246); const k = ramp(s, 0.2, 6), M = [[60, 246], [92, 178], [118, 160], [150, 96], [176, 84], [214, 26], [250, 74], [282, 88], [318, 150], [346, 164], [400, 246]];
      path(M); g.closePath(); fill('#1d2947'); path(M); ink(LAMP, 1, 1.8); for (const [x, y] of [[176, 92], [214, 34], [282, 96], [118, 168], [340, 172]]) for (let n = 0; n < 5; n++) seg(x + n * 3, y + 6 + n * 9, x + 13 + n * 3, y + 14 + n * 9, PALE, 0.4, 0.9);
      // 洞剖开看：弯弯曲曲钻到最里面，红的也跟进来了
      const C = [...curve(92, 238, 160, 244, 196, 214), ...curve(196, 214, 236, 176, 208, 150), ...curve(208, 150, 190, 118, 236, 122), ...curve(236, 122, 262, 128, 268, 168)]; for (const w of [2, 0]) C.forEach(([x, y], n) => { if (n % 3) return; const r = 15 + 8 * Math.sin(n * 0.13) + 4 * Math.sin(n * 0.9) + 8 * ramp(n, 96, 124) + 10 * ramp(24 - n, 0, 24); ell(x, y - (n < 30 ? 4 : 0), r + w, r * 0.92 + w); fill(w ? `rgb(${PALE})` : '#080c1a'); }); for (const [x, y] of [[150, 224], [200, 190], [206, 134], [244, 110]]) { path([[x - 4, y - 5], [x, y + 7], [x + 4, y - 5]]); ink(PALE, 0.5, 1); }
      chased([...curve(-30, 240, 40, 240, 92, 238), ...C], 0.12 + 0.88 * k, now, 0.13); tree(30, 250, 0.7, now, 1);
    },
    death({ s, now }) {
      sky(0.9); const veil = lerp(-160, 640, ramp(s, 0.6, 7));
      // 一片天、一片海、一座有洞的山，三处各躲着一个人；暗影一路漫过来，一个一个熄掉
      cloud(92, 66, 58, 1, '#24345c'); g.fillStyle = '#17305a'; g.beginPath(); g.moveTo(L, 184); for (let x = L; x <= 214; x += 6) g.lineTo(x, 184 + Math.sin(x * 0.06 + now) * 3); g.lineTo(196, 400); g.lineTo(L, 400); g.closePath(); g.fill(); for (let n = 0; n < 6; n++) { const pts = []; for (let x = L; x <= 212 - n * 3; x += 7) pts.push([x, 184 + n * 13 + Math.sin(x * 0.06 + now + n) * 3]); path(pts); ink(LAMP, 0.6 - n * 0.07, 1.1); }
      path([[196, 400], [214, 180], [246, 160], [270, 92], [306, 48], [336, 98], [364, 120], [410, 210], [R, 214], [R, 400]]); g.closePath(); fill('#1d2947'); ink(LAMP, 0.95, 1.6); shape([[278, 226], [272, 176, 306, 172], [340, 176, 334, 226]]); g.closePath(); fill('#080c1a'); ink(PALE, 0.95, 1.4); for (const [x, y] of [[270, 110], [306, 66], [340, 118], [380, 180], [236, 190]]) for (let n = 0; n < 4; n++) seg(x + n * 3, y + n * 9, x + 12 + n * 3, y + 7 + n * 9, PALE, 0.35, 0.9);
      const q = g.createLinearGradient(veil - 190, 0, veil, 0); q.addColorStop(0, 'rgba(2,3,8,0.6)'); q.addColorStop(0.7, 'rgba(2,3,8,0.6)'); q.addColorStop(1, 'rgba(2,3,8,0)'); g.fillStyle = q; g.fillRect(L, -400, veil - L, 1100); for (let n = 0; n < 11; n++) { const pts = []; for (let y = -60; y <= 300; y += 8) pts.push([veil - 26 - (n % 4) * 12 + Math.sin(y * 0.03 + now * 1.2 + n) * 18, y]); path(pts); ink('90,96,130', 0.3, 1.2); }
      for (const [x, y] of [[96, 46], [120, 232], [306, 206]]) { const out = ramp(veil, x + 4, x + 60); light(x, y, 7.5, LAMP, 1 - out); ring(x, y, 8.5, LAMP, 0.95 * out, 1.5); if (out > 0.3) smoke(x, y - 10, out, now, x, 26); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
