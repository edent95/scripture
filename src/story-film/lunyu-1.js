// 《论语》第一篇的画面：十六段话，一段一个意思。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 lunyu-kit.js：孔子、君子 = 金；学生和一般人 = 蓝白，子贡 = 青；父母、祖先 = 橙；君主 = 紫；讨好人的样子 = 粉；过错、作乱 = 红。
// 仁 = 心里那一点金：真的有，光就从里面出来；只有外表，中间就是空的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, mod, props } from './lunyu-kit.js';

export const BEATS = [
  { at: '又按时去温习', set: 'study', dur: 7, p: {} },
  { at: '从远方来', set: 'friend', dur: 7, p: {} },
  { at: '不也是君子吗', set: 'crowd', dur: 5.5, p: {} },
  { at: '喜欢造反作乱', set: 'serve', dur: 7, p: {} },
  { at: '在根本上下功夫', set: 'root', dur: 7.5, p: {} },
  { at: '一脸讨好人的表情', set: 'mask', dur: 7.5, p: {} },
  { at: '每天拿三件事反省自己', set: 'three', dur: 8, p: {} },
  { at: '一千辆兵车', set: 'state', dur: 6.5, p: {} },
  { at: '叫百姓来出工', set: 'season', dur: 8, p: {} },
  { at: '在家要孝顺父母', set: 'out', dur: 7.5, p: { x: 1 } },
  { at: '还有余力', set: 'out', dur: 5, p: { x: 2 } },
  { at: '就算他说自己没读过书', set: 'learned', dur: 7.5, p: {} },
  { at: '如果不庄重', set: 'weight', dur: 6, p: {} },
  { at: '不要怕改正', set: 'mend', dur: 8, p: {} },
  { at: '追念、祭祀久远的祖先', set: 'rite', dur: 7, p: {} },
  { at: '老师每到一个国家', set: 'visit', dur: 6, p: { go: 1 } },
  { at: '温和、善良', set: 'visit', dur: 6.5, p: { go: 1, five: 1 } },
  { at: '看一个儿子孝不孝', set: 'father', dur: 8, p: {} },
  { at: '最可贵的是和谐', set: 'court', dur: 5.5, p: {} },
  { at: '一味求和谐', set: 'court2', dur: 6.5, p: {} },
  { at: '许下的诺言', set: 'vow', dur: 7.5, p: {} },
  { at: '要依靠别人', set: 'rely', dur: 7.5, p: {} },
  { at: '吃饭不求吃得饱足', set: 'plain', dur: 7, p: {} },
  { at: '来纠正自己', set: 'ask', dur: 7, p: {} },
  { at: '却不去巴结人', set: 'rich', dur: 5.5, p: { level: 1 } },
  { at: '照样过得快乐', set: 'rich', dur: 5.5, p: { level: 1, better: 1 } },
  { at: '加工玉石', set: 'jade', dur: 8, p: {} },
  { at: '推想出下一件', set: 'next', dur: 6.5, p: {} },
  { at: '该担心的是我不了解别人', set: 'crowd', dur: 7, p: { look: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { crowd: { look: 0 }, out: { x: 0 }, visit: { go: 0, five: 0 }, rich: { level: 0, better: 0 } });

const JADE = '160,222,196';
const bump = (s, a, b) => Math.sin(Math.PI * cl((s - a) / (b - a)));
/** 路过的人：[x, y, 半径, 快慢]。中间留给君子 */
const PASS = RND.slice(0, 74).map(([a, b, c, d], n) => { const y = n % 2 ? lerp(128, 168, b) : lerp(232, 264, b); return [a * (R - L), y, lerp(3, 4.4, (y - 128) / 130) + c * 0.6, 16 + d * 14]; });
/** 大树：主干分枝，叶子 */
const TREE = (() => { let q = 0; const limbs = [], leaves = [], rnd = () => RND[(q = (q + 1) % 400)][1]; const go = (x, y, a, len, w, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; limbs.push([x, y, x1, y1, w, d]); if (d >= 2) for (let n = 0; n < 6; n++) leaves.push([x1 + (rnd() - 0.5) * 26, y1 + (rnd() - 0.5) * 20, rnd() * 3, d]); if (d < 4) for (const e of d ? [-1, 1] : [-1.1, 0, 1.1]) go(x1, y1, a + e * (0.36 + rnd() * 0.22), len * 0.72, w * 0.62, d + 1); }; go(200, 178, -Math.PI / 2, 44, 9, 0); return { limbs, leaves }; })();
/** 田里的庄稼：[x, 第几排] */
const CROP = Array.from({ length: 5 }, (_, r) => Array.from({ length: 58 }, (_, n) => [L + n * 11 + (r % 2) * 5 + RND[n + r * 58][0] * 3, r, RND[n + r * 58][1]])).flat().filter(([x, r]) => x < 214 - r * 3);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, bale } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart, jag } = props(K);
  let drift = 0, was = 0;

  const court = ({ s, now, broken }) => {
    const mess = broken ? ramp(s, 1.2, 5) : 0, li = 1 - mess, k = broken ? 1 : ramp(s, 0.3, 3.4), X = 200, Y = 178;
    sky(0.9); hills(96, L, R, 0.8); ground(98); hall(200, 104, 0.62); for (const x of [-250, -90, 490, 650]) hall(x, 102, 0.55, 0.8);
    ell(X, Y, 186, 80); fill('#17223f'); ink(PALE, 0.7, 1.2); glow(X, Y, 210, 95, GOLD, 0.34 * k * li);
    // 礼：地上画好的位置，一圈一圈，一人一席
    for (const [rx, ry, n0] of [[164, 66, 12], [92, 36, 7]]) { ell(X, Y, rx, ry); ink(GOLD, 0.85 * li, 1.4); for (let n = 0; n < n0; n++) { const t = (n / n0) * TAU + 0.26; dim(0.15 + 0.85 * li, () => mat(X + Math.cos(t) * rx, Y + Math.sin(t) * ry + 5, 11)); } }
    for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.26; seg(X + Math.cos(t) * 24, Y + Math.sin(t) * 10, X + Math.cos(t) * 150, Y + Math.sin(t) * 60, GOLD, 0.28 * li, 0.8); }
    let q = 0; for (const [rx, ry, n0] of [[164, 66, 12], [92, 36, 7]]) for (let n = 0; n < n0; n++, q++) {
      const t = (n / n0) * TAU + 0.26, [a, b] = RND[q + 30], hop = Math.abs(Math.sin(now * 1.5)) * 5 * li * k, off = 1 - k;
      const hx = X + Math.cos(t) * rx + off * (a - 0.5) * 30, hy = Y + Math.sin(t) * ry - 5 - hop - off * Math.abs(Math.sin(now * 3 + q * 2)) * 10;
      const mx = X + (a - 0.5) * 84 + Math.sin(now * 3 + q * 2) * 5, my = Y + (b - 0.5) * 44 + Math.cos(now * 3.6 + q) * 4;
      light(lerp(hx, mx, mess), lerp(hy, my, mess), 4.6, LAMP, 1); if (li * k > 0.05) ring(lerp(hx, mx, mess), lerp(hy, my, mess), 9, GOLD, 0.75 * li * k, 1);
    }
    if (li * k > 0.05) for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ell(X, Y, t * 180, t * 74); ink(GOLD, 0.5 * (1 - t) * li * k, 1.1); }
    if (mess > 0.05) for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 60]; rays(X + (a - 0.5) * 84, Y + (b - 0.5) * 40, 6, 12, 6, RED, 0.85 * mess * Math.abs(Math.sin(now * 3 + n)), n); }
  };

  return {
    study({ s, now }) {
      const q = 2.5 * cl(s / 6.6), f = mod(q, 1), day = Math.sin(Math.PI * f), F = 206; sky(1);
      g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L; x < R; x += 100) { g.fillStyle = '#26345a'; g.fillRect(x - 4, -400, 8, 400 + F); seg(x - 4, -400, x - 4, F, PALE, 0.5, 0.9); seg(x + 4, -400, x + 4, F, PALE, 0.5, 0.9); } seg(L, 14, R, 14, GOLD, 0.6, 1.4); seg(L, 24, R, 24, GOLD, 0.35, 0.9);
      // 窗外：一天又一天
      g.save(); g.beginPath(); g.rect(112, 36, 176, 96); g.clip(); { const c = g.createLinearGradient(0, 36, 0, 132); c.addColorStop(0, '#0a1124'); c.addColorStop(1, '#1c2c50'); g.fillStyle = c; g.fillRect(112, 36, 176, 96); c && (g.globalAlpha = day); const d = g.createLinearGradient(0, 36, 0, 132); d.addColorStop(0, '#3a5488'); d.addColorStop(1, '#c79660'); g.fillStyle = d; g.fillRect(112, 36, 176, 96); g.globalAlpha = 1; }
      for (let n = 0; n < 18; n++) { const [a, b] = RND[n]; ell(112 + a * 176, 36 + b * 70, 0.9, 0.9); fill(`rgba(${LAMP},${0.8 * (1 - day)})`); }
      { const x = 200 - Math.cos(Math.PI * f) * 104, y = 136 - Math.sin(Math.PI * f) * 74; glow(x, y, 60, 60, GOLD, 0.7); ell(x, y, 11, 11); fill('#ffe29e'); } hills(132, 60, 340, 1); g.restore();
      g.beginPath(); g.rect(112, 36, 176, 96); ink(PALE, 0.95, 3); for (const x of [156, 244]) seg(x, 36, x, 132, PALE, 0.7, 1.4); seg(112, 84, 288, 84, PALE, 0.7, 1.4);
      ground(F); for (const x of [-330, -170, 520, 690]) { desk(x, F - 18, 44, 20); slips(x - 30, F - 18, 52, 14); }
      // 同一卷竹简，每天从头练一遍，一遍比一遍亮
      desk(200, 190, 112, 34); const N = 34; for (let n = 0; n < N; n++) { const u = n / (N - 1), lit = (Math.floor(q) + (f > u ? 1 : 0)) / 3 + (q >= 2.5 ? 0.35 : 0); slip(107 + n * 5.5, 172, 4.6, 32, lit); } for (const y of [163, 181]) seg(104, y, 294, y, PALE, 0.6, 0.7);
      glow(200, 172, 130, 46, GOLD, 0.16 * q); const x = 104 + f * 190; light(x, 144 - Math.abs(Math.sin(now * 4)) * 3, 6, LAMP, 1); light(x, 144 - Math.abs(Math.sin(now * 4)) * 3, 3.2 * cl(q / 2.5), GOLD, cl(q / 2)); seg(x, 151, x, 157, LAMP, 0.8, 1.2); rays(x, 144, 12, 19, 10, GOLD, ramp(s, 6, 7), now * 0.3);
    },

    friend({ s, now }) {
      const H = 108, k = ramp(s, 0.3, 5), hot = ramp(s, 4.8, 6.4); sky(1); moon(82, 34, 0.9); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.6, R, H + n * n * 2.6, PALE, 0.12, 0.6);
      // 从远山一路弯过来的路
      const P = []; for (let q = 0; q <= 60; q++) { const u = q / 60; P.push([292 - 88 * u + Math.sin(u * 8.5) * (16 + 46 * u) * (1 - u * 0.75), H + 122 * u ** 1.4]); }
      const road = [...P, [203, 246], [196, 268], [186, 300], [176, 340]], W = (y) => 1.2 + (y - H) * 0.085, A = road.map(([x, y]) => [x - W(y) * 1.7, y]), B = road.map(([x, y]) => [x + W(y) * 1.7, y]); path([...A, ...B.slice().reverse()]); g.closePath(); fill('#2c385c'); path(A); ink(PALE, 0.7, 1); path(B); ink(PALE, 0.7, 1);
      for (const [x, y, z] of [[338, 150, 0.8], [372, 200, 1.4], [150, 134, 0.6], [28, 160, 0.9], [-60, 190, 1.4], [-190, 160, 1], [-310, 200, 1.6], [480, 176, 1.2], [590, 150, 0.9], [710, 206, 1.6]]) tree(x, y, z, now);
      hut(96, 226, 1.8, 1); { const D = part(P, k); path(D); ink(GOLD, 0.85, 1.8); }
      const [x, y] = along(P, k), z = 1.8 + (y - H) * 0.044; glow(178, 212, 60 + 60 * hot, 50 + 50 * hot, GOLD, 0.35 + 0.45 * hot);
      for (const [a, b, r, c] of [[166, 216, 7, LAMP], [x, y - z, z, LAMP]]) { light(a, b, r, c, 1); ell(a, b, r * 0.5, r * 0.5); fill('rgba(236,180,70,1)'); ring(a, b, r * 1.9, GOLD, 0.85, 1.1); }
      if (hot > 0.01) { rays(185, 218, 32, 40 + 5 * Math.sin(now * 2), 18, GOLD, hot, now * 0.15); }
    },

    crowd({ s, now, p }) {
      drift += cl(now - was, 0, 0.1) * (1 - 0.92 * p.look); was = now; const X = 200, Y = 200;
      sky(1); hills(112, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 112, R - L, 600); seg(L, 112, R, 112, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, 112 + n * n * 2.1, R, 112 + n * n * 2.1, PALE, 0.13, 0.6);
      for (const [x, k] of [[60, 0.9], [340, 1], [-80, 0.9], [-230, 1.1], [-370, 0.9], [470, 1.1], [610, 0.9], [750, 1.1]]) hut(x, 122, k, 0.5);
      mat(X, Y + 12, 26); glow(X, Y, 90, 70, GOLD, 0.35);
      const list = PASS.map(([x0, y, r, v], n) => [L + mod(x0 + (n % 2 ? 1 : -1) * drift * v, R - L), y, r, n]);
      // 路过的人彼此认得，一根根线连着；只有他身边没有
      if (p.look < 0.98) list.forEach(([x, y, , n], i) => list.slice(i + 1).forEach(([a, b, , m]) => { const d = Math.hypot(x - a, (y - b) * 1.4), q = cl((62 - d) / 24) * ramp(s, 0.2 + (n % 7) * 0.4, 1.4 + (n % 7) * 0.4) * (1 - p.look); if (q > 0.02 && n % 2 === m % 2) { path(bez(x, y, (x + a) / 2, Math.min(y, b) - 12, a, b, 10)); ink(LAMP, 0.85 * q, 1.4); } }));
      if (p.look < 0.98) for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; ell(X, Y, 58, 24, 0, t, t + 0.13); ink(PALE, 0.7 * (1 - p.look), 1.2); }
      // 该担心的是：我了解他们吗？一根根线伸过去，才看见每个人心里都有一点金
      if (p.look > 0.01) list.forEach(([x, y, , n]) => { const d = Math.hypot(x - X, y - Y), q = cl(p.look * 9 - d / 60); if (q > 0.01) { const Q = bez(X, Y, (X + x) / 2, Math.min(Y, y) - 14, x, y, 14); path(part(Q, q)); ink(GOLD, 0.42 * q * cl(1.25 - d / 420), 1); } });
      list.forEach(([x, y, r, n]) => { const d = Math.hypot(x - X, y - Y), q = cl(p.look * 9 - d / 60 - 0.8), dir = n % 2 ? -1 : 1; if (p.look < 0.98) for (let m = 1; m < 4; m++) { ell(x + dir * m * 5, y, r * (0.7 - m * 0.15), r * (0.7 - m * 0.15)); fill(`rgba(${LAMP},${(0.4 - m * 0.1) * (1 - p.look)})`); } light(x, y, r + q * 1.4, LAMP, 0.9); if (q > 0.01) { ell(x, y, r * 0.62 * q, r * 0.62 * q); fill('rgba(240,176,58,1)'); ring(x, y, r * 2, GOLD, 0.8 * q, 0.9); } });
      sage(X, Y, 9, now);
    },

    serve({ s, now }) {
      const G = 226, calm = ramp(s, 2.6, 5.6), t = ramp(s, 0.6, 2.8); sky(1); hills(G - 6, L, R, 0.9); ground(G); for (const [x, k] of [[-60, 1.5], [-180, 1.9], [-310, 1.5], [440, 1.4], [560, 1.8], [700, 1.5]]) tree(x, G + 3, k, now);
      // 左边是家：给父母端饭，哥哥在旁边。右边是宫室：门外作乱的红线自己退了
      home(104, G, 88, 92); desk(68, G - 22, 30, 22); bowl(56, G - 22, 7, 0.9, 1, now); light(46, G - 54, 8.5, ORA, 1); light(74, G - 42, 6.6, ORA, 1); light(166, G - 14, 6.5, LAMP, 1); ring(166, G - 14, 12, LAMP, 0.7, 1);
      const x = lerp(150, 104, t), y = G - 26 - Math.sin(Math.PI * t) * 8 + 8 * ramp(s, 2.8, 3.6); { const q = bez(x, y, 90, y - 34, 60, G - 48); path(q); ink(GOLD, 0.9 * t, 1.5); const w = bez(x, y, 136, y - 26, 166, G - 14); path(w); ink(GOLD, 0.9 * t, 1.5); }
      light(x, y, 6, LAMP, 1); light(x, y, 3.6 * t, GOLD, t); bowl(x - 13, y + 4, 6, 0.9 * (1 - 0.4 * t), 1, now);
      hall(304, G, 0.92); glow(304, G - 28, 50, 40, KING, 0.5); light(304, G - 28, 7, KING, 1); rays(304, G - 28, 13, 18, 12, GOLD, 0.8 * calm, now * 0.1);
      const hot = 1 - calm; if (hot > 0.02) for (let m = 0; m < 3; m++) { const pts = []; for (let q = 0; q <= 16; q++) pts.push([210 + q * 11.5, G + 14 + m * 6 - 22 * hot * RND[(q * 3 + m * 30 + Math.floor(now * 7) * 11) % 400][0]]); jag(pts, hot * (0.95 - m * 0.2)); }
    },

    root({ s, now }) {
      const G = 178, k = ramp(s, 0.2, 3.6), up = ramp(s, 3, 7); sky(1); moon(344, 30, 0.8); hills(G, L, R, 0.9);
      { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#2a2433'); q.addColorStop(1, '#14121f'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); } seg(L, G, R, G, PALE, 0.9, 1.4); for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n]; ell(L + a * (R - L), G + 8 + b * 110, 1 + c * 3, 0.8 + d * 1.6); ink('190,160,140', 0.24, 0.7); }
      for (const [x, z] of [[40, 1], [-70, 1.3], [-200, 1], [-330, 1.4], [470, 1.3], [600, 1], [730, 1.4]]) tree(x, G + 1, z, now);
      // 两条主根：孝（橙）和敬重兄长（蓝白），先扎下去；然后树才长上来
      glow(200, G + 40, 170 * k, 80 * k, GOLD, 0.5 * k);
      for (const [e, c] of [[-1, ORA], [1, LAMP]]) for (let n = 0; n < 6; n++) { const Q = bez(200 + e * 3, G, 200 + e * (22 + n * 11), G + 8 + (n % 2) * 14, 200 + e * (18 + n * 27), G + 92 - n * 13 + (n % 2) * 9), q = cl(k * 1.7 - n * 0.12); if (q > 0.03) { path(part(Q, q)); ink(c, 0.95, 4.6 - n * 0.5); for (const m of [12, 19]) if (q * 30 > m + 4) { const [x, y] = Q[m]; const S = bez(x, y, x + e * 8, y + 12, x + e * (4 + n * 3), y + 24, 8); path(S); ink(c, 0.8, 1.4); } const [x, y] = Q[Math.floor((1 - mod(now * 0.25 + n * 0.21, 1)) * q * 30)]; light(x, y, 1.8, GOLD, up); } }
      if (up > 0.01) { TREE.limbs.forEach(([x0, y0, x1, y1, w, d]) => { const q = ease(up * 7 - d); if (q > 0) { seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), '206,184,146', 1, w * lerp(0.5, 1, up)); if (d < 2) seg(x0 - w * 0.2, y0, lerp(x0, x1, q) - w * 0.2, lerp(y0, y1, q), GOLD, 0.8, 1); } }); TREE.leaves.forEach(([x, y, t, d], n) => { const q = ease(up * 7 - d - 1); if (q > 0.02) { ell(x + Math.sin(now + t) * 0.8, y, 5.4 * q, 3 * q, t); fill('#24504f'); ink(LEAF, 0.9 * q, 0.8); if (n % 9 === 0) light(x, y, 2.5 * q, GOLD, q); } }); }
      // 君子在树脚下做工
      const x = 160 + Math.sin(now * 1.3) * 3; sage(x, G - 9, 6.5, now); if (up < 0.6) seg(x + 6, G - 5, 188, G + 3, GOLD, 0.8 * (1 - up), 1.6);
    },

    mask({ s, now }) {
      const X = 170, Y = 138, out = ramp(s, 0.2, 2.6), bare = ramp(s, 3.8, 6.4), F = 226; sky(0.8); hills(F - 6, L, R, 0.7); ground(F); for (const [x, k] of [[-30, 1.4], [-150, 1.8], [-290, 1.5], [430, 1.5], [560, 1.9], [700, 1.5]]) tree(x, F + 3, k, now);
      const shine = 1 - 0.62 * bare; glow(X, Y, 130 * out, 120 * out, PINK, 0.5 * shine);
      // 好听的话：一串串花边飘向对面的人
      for (let m = 0; m < 5; m++) { const pts = []; for (let q = 0; q <= out; q += 0.02) pts.push([X + 40 + q * 118, Y - 4 + (m - 2) * 17 * (1 - q) + Math.sin(q * 10 - now * 2 + m) * 8]); if (pts.length > 1) { path(pts); ink(m % 2 ? GOLD : PINK, 0.85 * shine, 1.5); const [a, b] = pts[Math.floor(mod(now * 0.25 + m * 0.2, 1) * (pts.length - 1))]; for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + now; ell(a + Math.cos(t) * 3.4, b + Math.sin(t) * 3.4, 2.4, 2.4); fill(`rgba(${PINK},${shine})`); } } }
      // 讨好的脸色：一层层花瓣
      for (const [n0, r, w] of [[14, 56, 15], [11, 43, 13]]) for (let n = 0; n < n0; n++) { const t = (n / n0) * TAU + now * (r > 50 ? 0.12 : -0.15); ell(X + Math.cos(t) * r * out, Y + Math.sin(t) * r * out, w * out, w * 0.5 * out, t); fill(`rgba(120,62,96,${0.85 * shine})`); ink(PINK, shine, 1.2); }
      // 花瓣里面：空的，只有一点点快看不见的金
      ell(X, Y, 31, 31); fill(`rgba(255,214,232,${out * (1 - bare)})`); ell(X, Y, 31, 31); fill(`rgba(5,9,20,${bare})`); ring(X, Y, 31, PINK, 0.95, 1.6); for (let n = 1; n < 4; n++) ring(X, Y, 31 - n * 6, PALE, 0.32 * bare, 0.8); ell(X, Y, 1.6, 1.6); fill(`rgba(${GOLD},${bare * (0.5 + 0.3 * Math.sin(now * 2))})`);
      light(340, Y, 8, LAMP, 1);
    },

    three({ s, now }) {
      const F = 232, X = 200, Y = 208; sky(0.8); hills(F - 6, L, R, 0.7); ground(F); moon(-120, 30, 0.8); for (const [x, k] of [[-60, 1.6], [-190, 1.3], [-320, 1.8], [470, 1.6], [600, 1.3], [730, 1.8]]) tree(x, F + 3, k, now);
      mat(X, 224, 34); lamp(262, 234, 34, 1, now);
      [[72, 102], [200, 72], [328, 102]].forEach(([x, y], n) => {
        const k = ramp(s, 0.4 + n * 2.3, 2.2 + n * 2.3); const [a, b] = [x + (X - x) * 0.46, y + (Y - y) * 0.46];
        for (let m = 0; m < 5; m++) { const q = m / 5; ell(lerp(X, a, 0.25 + q * 0.75), lerp(Y, b, 0.25 + q * 0.75), 1.4 + q * 1.8, 1.4 + q * 1.8); fill(`rgba(${GOLD},${k})`); }
        ell(x, y, 53, 47); fill('#131c37'); ink(k > 0.02 ? GOLD : PALE, 0.35 + 0.6 * k, 1.5); glow(x, y, 54, 48, GOLD, 0.35 * k);
        dim(0.22 + 0.78 * k, () => {
          if (n === 0) { hut(x + 20, y + 22, 0.95, k); seg(x - 44, y + 22, x + 44, y + 22, PALE, 0.7, 1); const q = x - 38 + 20 * k; light(q, y + 15, 5.5, LAMP, 1); bale(q, y + 7, 22, 17, 1); } // 替人办事：把东西扛到人家门口
          if (n === 1) { const w = 2 + (1 - k) * 16; g.beginPath(); g.moveTo(x - 30, y); g.quadraticCurveTo(x, y + w * 2, x + 30, y); ink(GOLD, 1, 2.2); for (const e of [-1, 1]) { light(x + e * 30, y, 6.5, LAMP, 1); ring(x + e * 30, y, 11.5, GOLD, k, 1.1); } } // 朋友：中间那根线绷得直
          if (n === 2) { slips(x - 33, y + 20, 58, 24, k); const q = x - 30 + 52 * mod(k * 2 - 0.02, 1); light(q, y - 14, 5, LAMP, 1); seg(q, y - 8, q, y - 4, LAMP, 0.9, 1.2); } // 老师教的：一片一片练
        });
      });
      light(X, Y, 8, LAMP, 1); light(X, Y, 4.6, GOLD, ramp(s, 1, 7)); ring(X, Y, 15, LAMP, 0.7, 1.1);
    },

    state({ s, now }) {
      const H = 118, k = ramp(s, 0.6, 5.4); sky(0.95); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.6, R, H + n * n * 2.6, PALE, 0.13, 0.6);
      for (const [x, z] of [[62, 0.9], [100, 0.7], [300, 0.7], [340, 0.9], [-20, 0.8], [-110, 1], [-220, 0.8], [-340, 1], [420, 0.8], [520, 1], [640, 0.8], [760, 1]]) hut(x, H + 14, z, cl(k * 3 - Math.abs(x - 200) / 220));
      hall(200, H + 18, 0.92); glow(200, H - 12, 60, 50, KING, 0.5); light(200, H - 11, 7.5, KING, 1); ring(200, H - 11, 14, GOLD, k, 1.2);
      g.save(); g.beginPath(); g.rect(L, H + 15, R - L, 400); g.clip(); for (let n = 0; n < 4; n++) { const r = k * 620 - n * 40; if (r > 20) { ell(200, H + 20, r, r * 0.34); ink(GOLD, (0.6 - n * 0.13) * (1 - 0.8 * k), 1.3); } } g.restore();
      // 一排排兵车，停得整整齐齐
      [[166, 0.36, 60], [202, 0.5, 82], [250, 0.68, 112]].forEach(([y, z, step], m) => { for (let x = 200 - step * 0.62 - step * 9; x < R; x += step) if (x > L - 40) { const q = cl(k * 3.2 - Math.hypot(x - 200, (y - H) * 2) / 210); cart(x, y, z, 1.57, 0.3 + m); light(x - 2 * z, y - 42 * z, 6 * z + 1, LAMP, 0.95); if (q > 0.02) ring(x - 2 * z, y - 42 * z, 11 * z + 2, GOLD, q, 1.1); } });
    },

    season({ s, now }) {
      const H = 126, ripe = ramp(s, 0.2, 2.2), cut = cl((s - 2.4) / 1.9), go = ramp(s, 4.2, 5.4), rise = ramp(s, 5, 7.6); sky(0.95); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1);
      const row = (r) => H + 22 + r * 24 + r * r * 1.6; for (let r = 0; r < 5; r++) seg(L, row(r) + 2, 222 - r * 3, row(r) + 2, PALE, 0.3, 0.8);
      // 左边是田：从青长到黄，再收割
      CROP.forEach(([x, r, t]) => { const y = row(r), done = cut * 1.15 > (x + 60) / 290 + 0.06 * t || (cut > 0.99); const h = (done ? 4 : lerp(9, 19, ripe)) * (0.75 + r * 0.1), w = done ? 0 : Math.sin(now * 1.4 + x * 0.05) * 1.8, c = ripe > 0.5 ? GOLD : LEAF; seg(x, y, x + w, y - h, c, 0.9, 1.2); if (!done) { ell(x + w, y - h, 1.6, 3.2, 0.25); fill(`rgba(${c},0.95)`); for (const e of [-1, 1]) seg(x, y - h * 0.4, x + e * 3, y - h * 0.7, c, 0.6, 0.8); } });
      const sheaf = (x, y, k) => dim(k, () => { for (let n = -4; n <= 4; n++) { seg(x + n * 1.5, y, x + n * 2.8, y - 19, GOLD, 0.95, 1.3); ell(x + n * 2.8, y - 20, 1.6, 3, n * 0.12); fill(`rgba(${GOLD},1)`); } seg(x - 5, y - 9, x + 5, y - 9, ORA, 1, 1.8); }); for (const [x, r] of [[42, 1], [104, 1], [160, 2], [74, 3], [20, 3], [-60, 2], [-140, 1], [-220, 3], [-330, 2]]) sheaf(x, row(r) + 2, cl(cut * 5 - (x + 60) / 60));
      // 右边是要筑的城墙：收完了才开工
      const N = 6, y0 = 226; g.save(); g.beginPath(); g.rect(256, 60, 700, 240); g.clip(); for (let r = 0; r < N; r++) for (let x = 256 - (r % 2) * 13, n = 0; x < R; x += 26, n++) { const q = r < 1 ? 1 : cl(rise * (N + 1) - r - RND[(n * 7 + r) % 400][0]); if (q > 0.02) dim(q, () => { g.beginPath(); g.rect(x, y0 - (r + 1) * 14 - (1 - q) * 14, 26, 14); fill('#26345a'); ink(PALE, 0.85, 1.1); }); } g.restore(); seg(256, y0, R, y0, PALE, 0.8, 1.2);
      for (let n = 0; n < 11; n++) { const [a, b, c] = RND[n + 90], r = n % 5, fx = -10 + a * 205 + Math.sin(now * 1.2 + n) * 5, fy = row(r) - 7, wx = 262 + b * 126, wy = 236 + c * 20 - Math.abs(Math.sin(now * 2.4 + n)) * 5, q = ease(go * 1.5 - c * 0.5); light(lerp(fx, wx, q), lerp(fy, wy, q) - Math.sin(Math.PI * q) * 10, 4.6, LAMP, 1); }
    },

    out({ now, p }) {
      const G = 214; sky(1); hills(G - 6, L, R, 0.9); ground(G); for (const [x, k] of [[-80, 1.5], [-210, 1.9], [-340, 1.4], [472, 1.6], [600, 1.3], [730, 1.8]]) tree(x, G + 3, k, now);
      const P = [[78, G - 12], [104, G - 12], [150, G + 14], [198, G + 22], [250, G + 14], [270, G + 18], [316, G + 26]], u = p.x <= 1 ? (p.x * 5) / 6 : (5 + p.x - 1) / 6, [x, y] = along(P, u), near = (a) => cl((x - a + 26) / 26);
      home(48, G, 50, 74); for (const [a, b] of [[24, 0], [46, 2]]) { light(a, G - 14 - b, 7, ORA, 1); ring(a, G - 14 - b, 13, GOLD, near(70), 1); }
      // 出门：年长的人（大一点的光），大家，有仁德的人
      light(148, G - 10, 7.8, '236,226,206', 1); ring(148, G - 10, 14, GOLD, near(148), 1.1); for (const [a, b, r] of [[186, 0, 4], [202, -8, 4.4], [217, 2, 4], [231, -7, 4.2]]) { light(a, G + b, r, LAMP, 0.95); ring(a, G + b, r * 2, GOLD, near(a), 0.9); }
      mat(274, G - 4, 20); sage(274, G - 16, 8, now);
      // 还有余力：最后才走到书桌前
      const read = cl(p.x - 1); desk(350, G - 12, 38, 30); slips(319, G - 12, 58, 30, read); glow(350, G - 26, 80 * read, 70 * read, GOLD, 0.75 * read); rays(350, G - 27, 42, 52, 22, GOLD, read, 0.1);
      path(Array.from({ length: 40 }, (_, n) => along(P, (u * n) / 39))); ink(GOLD, 0.9, 1.9); light(x, y, 8.4, LAMP, 1); light(x, y, 5 * cl(p.x), GOLD, cl(p.x)); ring(x, y, 15, LAMP, 0.95, 1.6);
    },

    learned({ s, now }) {
      const X = 200, Y = 172, F = 236, k = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 1.3, 1.9 + n * 1.3)), all = ramp(s, 4.6, 6.8); sky(1); hills(F - 6, L, R, 0.8); ground(F); for (const [x, z] of [[-90, 1.6], [-220, 1.9], [-350, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]) tree(x, F + 3, z, now);
      for (const [a, b, w] of [[64, 150, 62], [200, 92, 72], [346, 150, 58]]) { path([[a - w, b], [a + w, b], [a + w * 0.7, b + 9], [a + w * 0.2, b + 15], [a - w * 0.6, b + 11]]); g.closePath(); fill('#1a2544'); ink(PALE, 0.75, 1.1); } home(64, 150, 40, 48); light(50, 130, 6.6, ORA, 1); light(76, 138, 5.4, ORA, 1); hall(200, 92, 0.72); light(200, 70, 6, KING, 1); hut(346, 150, 1.4, 0.9); light(312, 142, 6, LAMP, 1);
      [[66, 140, 100, 190], [200, 78, 178, 122], [312, 142, 270, 180]].forEach(([a, b, c, d], n) => { const Q = bez(X, Y, c, d, a, b); if (k[n] > 0.02) { path(part(Q, k[n])); ink(GOLD, 0.95, 2.6); const [u, v] = Q[Math.floor(mod(now * 0.4 + n / 3, 1) * k[n] * 30)]; light(u, v, 2.2, GOLD, 1); } });
      // 一卷没打开过的竹简；可是他身边亮起了一圈一样的简片
      g.beginPath(); g.roundRect(X - 26, F - 4, 52, 15, 7); fill('#38342a'); ink(PALE, 0.9, 1.2); for (let n = 1; n < 9; n++) seg(X - 24 + n * 5.4, F - 3, X - 24 + n * 5.4, F + 10, PALE, 0.35, 0.7); for (const e of [-1, 1]) seg(X + e * 13, F - 4, X + e * 13, F + 11, RED, 0.9, 1.8);
      for (let n = 0; n < 25; n++) { const q = cl(all * 30 - Math.abs(n - 12) * 2); if (q > 0.01) dim(q, () => slip(X + (n - 12) * 5.4, Y + 32, 4.6, 28, 1)); } for (const e of [-7, 7]) seg(X - 66 * all, Y + 32 + e, X + 66 * all, Y + 32 + e, PALE, 0.7 * all, 0.9); glow(X, Y, 40 + 50 * all, 40 + 50 * all, GOLD, 0.25 + 0.4 * all);
      light(X, Y, 9, LAMP, 1); light(X, Y, 5.6, GOLD, (k[0] + k[1] + k[2]) / 3);
    },

    weight({ s, now }) {
      const loose = ramp(s, 1.3, 4.4), set = 1 - loose, F = 222; sky(0.9); hills(F - 6, L, R, 0.8); ground(F); for (const [x, k] of [[-20, 1.6], [-150, 1.9], [-290, 1.5], [430, 1.6], [560, 1.9], [700, 1.5]]) tree(x, F + 3, k, now);
      if (loose > 0.02) for (let n = 0; n < 16; n++) { const y = 46 + n * 11, x = L + mod(n * 211 + now * 170, R - L + 200) - 100; path(Array.from({ length: 12 }, (_, q) => [x + q * 8, y + Math.sin(q * 0.6 + n) * 4])); ink(PALE, 0.45 * loose, 1); }
      // 坐得稳的时候，学到的一片片都收得住；人一飘，全散了
      const x = 112 + loose * Math.sin(now * 1.9) * 42, y = lerp(F - 16, 122, loose) + loose * Math.sin(now * 2.7) * 16; mat(112, F + 2, 36); if (set > 0.02) for (let n = 0; n < 3; n++) { ell(112, F + 4, (30 + n * 15) * set, (7 + n * 4) * set); ink(GOLD, set * (0.8 - n * 0.22), 1.4); }
      glow(x, y, 40 + 40 * set, 40 + 40 * set, GOLD, 0.2 + 0.4 * set); light(x, y, 7 + 3.5 * set, GOLD, 1); if (loose > 0.05) for (let n = 1; n < 6; n++) { ell(112 + loose * Math.sin((now - n * 0.12) * 1.9) * 42, lerp(F - 16, 122, loose) + loose * Math.sin((now - n * 0.12) * 2.7) * 16, 3, 3); fill(`rgba(${GOLD},${loose * (0.45 - n * 0.07)})`); }
      desk(280, F - 24, 68, 32); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 120]; slip(228 + n * 5.4 + loose * (a - 0.35) * 96, F - 41 - loose * (b * 120 - 6) + loose * Math.sin(now * 2 + n) * 5, 4.6, 30, 0.2 + 0.8 * set, loose * (c - 0.5) * 5); } if (set > 0.6) for (const q of [-49, -33]) seg(226, F + q, 334, F + q, PALE, (set - 0.6) * 1.8, 0.9);
    },

    mend({ s, now }) {
      sky(0.9); hills(84, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 84, R - L, 600); seg(L, 84, R, 84, PALE, 0.6, 1); for (let n = 1; n < 11; n++) seg(L, 84 + n * n * 2, R, 84 + n * n * 2, PALE, 0.11, 0.6);
      const A = bez(-60, 236, 90, 236, 160, 196, 24), good = bez(160, 196, 240, 150, 312, 92, 24), bad = bez(160, 196, 230, 214, 372, 214, 24), W = (y) => 3 + (y - 84) * 0.13;
      const road = (P, c, a) => { const u = P.map(([x, y]) => [x, y - W(y)]), d = P.map(([x, y]) => [x, y + W(y)]); path([...u, ...d.slice().reverse()]); g.closePath(); dim(a, () => fill(c)); path(u); ink(PALE, 0.7 * a, 1.1); path(d); ink(PALE, 0.7 * a, 1.1); };
      road(bez(-420, 232, -240, 262, -60, 236, 24), '#2a3556', 1); road(bad, '#231f33', 0.9); road(good, '#2a3556', 1); road(A, '#2a3556', 1); g.save(); ell(160, 196, 22, 11); fill('#2a3556'); g.restore();
      glow(312, 84, 80, 56, GOLD, 0.55); for (const [x, y, k] of [[64, 176, 1.1], [120, 140, 0.8], [228, 128, 0.7], [-60, 180, 1.3], [-200, 150, 1], [-330, 200, 1.6], [480, 130, 0.9], [560, 210, 1.6], [700, 160, 1.2]]) tree(x, y, k, now);
      // 走错的那条路越走越暗，尽头是荆棘
      glow(390, 214, 90, 50, '4,6,14', 1); for (let n = 0; n < 7; n++) { const x = 350 + n * 15, h = 26 + RND[n][0] * 20; const Q = bez(x, 232, x - 14, 214 - h, x + 22, 220 - h * 0.6, 12); path(Q); ink('176,110,130', 0.95, 1.8); for (let m = 2; m < 12; m += 2) seg(Q[m][0], Q[m][1], Q[m][0] + (m % 4 ? 5 : -5), Q[m][1] - 5, RED, 0.9, 1.2); }
      const a = cl(s / 1.5), b = 0.74 * ramp(s, 1.4, 3.2) * (1 - ramp(s, 4.1, 5.5)), c = 0.86 * ramp(s, 5.4, 7.8), [x, y] = c > 0 ? along(good, c) : b > 0 ? along(bad, b) : along(A, a);
      path(part(A, a)); ink(GOLD, 0.9, 2.2); if (s > 1.4) { const Q = part(bad, 0.74 * ramp(s, 1.4, 3.2)); for (let n = 1; n < Q.length; n++) { ell(...Q[n], 1.8, 1.8); fill(`rgba(${RED},0.85)`); } } if (c > 0) { path(part(good, c)); ink(GOLD, 1, 2.4); }
      const stop = bump(s, 3, 4.4); if (stop > 0.02) rays(x, y, 13, 22, 10, RED, stop, 0.2); if (s > 7) rays(x, y, 13, 19, 12, GOLD, ramp(s, 7, 8), now * 0.2); light(x, y, 7, s > 3 && s < 5.4 ? '244,176,130' : GOLD, 1);
    },

    rite({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3.6), warm = ramp(s, 3.4, 6.4); sky(1); hills(F - 6, L, R, 0.8); ground(F); for (const [x, z] of [[-30, 1.5], [-160, 1.9], [-300, 1.5], [430, 1.5], [560, 1.9], [700, 1.5]]) tree(x, F + 3, z, now);
      // 走了的人只剩一圈光：一代在一代后面，越远越小
      [[2, 142, 74, 11], [4, 106, 62, 8.5], [8, 74, 40, 6.5], [14, 48, 27, 4.6], [22, 28, 21, 3]].forEach(([n0, y, gap, r], m) => { for (let n = 0; n < n0; n++) { const x = 200 + (n - (n0 - 1) / 2) * gap, q = cl(k * 6 - m), yy = y + Math.sin(now * 0.8 + n + m) * 1.2; if (q <= 0.01) continue; glow(x, yy, r * 4, r * 4, ORA, 0.32 * q); ring(x, yy, r, ORA, 0.95 * q, 1.5); if (m < 2) { const t = bez(x, yy + r, x, F - 40, 200 + (x - 200) * 0.4, F - 34, 14); path(t); ink(ORA, 0.4 * q, 0.9); } } });
      desk(200, F - 20, 82, 26); for (let n = 0; n < 5; n++) bowl(144 + n * 28, F - 20, 10, 0.9, k, now); jar(98, F + 4, 34); jar(302, F + 4, 34);
      light(200, F + 22, 8, KING, 1); ring(200, F + 22, 15, GOLD, k, 1.2);
      // 后面的百姓看着，心里也厚实起来
      for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 150], x = n < 18 ? 30 + n * 20 + a * 8 : L + a * (R - L), y = F + 36 + b * 24 + (n % 2) * 6, q = cl(warm * 3 - Math.abs(x - 200) / 190); light(x, y, 4.2 + q * 1.4, LAMP, 0.95); if (q > 0.01) { ell(x, y, 3 * q, 3 * q); fill('rgba(240,176,58,1)'); ring(x, y, 8.5, GOLD, 0.7 * q, 1); } }
    },

    visit({ now, p }) {
      const G = 226, x = lerp(-90, 56, p.go), X = lerp(x - 2, 166, ramp(p.go, 0.8, 1)), Y = lerp(G - 44, G - 18, ramp(p.go, 0.8, 1)), HX = 300; sky(1); hills(128, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 128, R - L, 600); seg(L, 128, R, 128, PALE, 0.6, 1); path([[L, G - 10], [R, G - 10], [R, G + 10], [L, G + 10]]); g.closePath(); fill('#212c4c'); seg(L, G - 10, R, G - 10, PALE, 0.5, 1); seg(L, G + 10, R, G + 10, PALE, 0.5, 1);
      const far = [[52, 140, 0.4], [150, 134, 0.34], [232, 138, 0.38], [-60, 142, 0.44], [-190, 136, 0.36], [-330, 142, 0.44], [440, 140, 0.42], [560, 136, 0.36], [700, 142, 0.44]]; for (const [a, b, z] of far) { hall(a, b, z); light(a, b - 13 * 2.3 * z, 9 * z, KING, 1); }
      hall(HX, G, 1.05); glow(HX, G - 32, 60, 50, KING, 0.5); light(HX, G - 32, 8.5, KING, 1);
      cart(x, G + 4, 0.95, p.go < 0.97 ? now * 7 * (1 - ramp(p.go, 0.85, 0.97)) + 1.57 : 1.57, x * 0.08);
      // 那里的政事：从君主那里一段段传过来
      const talk = ramp(p.go, 0.9, 1); if (talk > 0.01) { const Q = bez(HX, G - 32, 232, G - 92, X, Y); path(Q); ink(KING, 0.6 * talk, 1.6); for (let n = 0; n < 6; n++) { const [a, b] = along(Q, mod(now * 0.2 + n / 6, 1)); light(a, b, 2.6, KING, talk); } }
      if (p.five > 0.01) for (const [n, [a, b, z]] of far.slice(0, 5).entries()) { const Q = bez(a, b - 30 * z, (a + X) / 2 + 12, b + 26, X, Y); path(part(Q, p.five * 1.3)); ink(KING, 0.75 * p.five, 1.3); const [u, v] = along(Q, mod(now * 0.2 + n * 0.23, 1)); light(u, v, 2.4, KING, p.five); }
      // 五样：温和、善良、恭敬、节俭、谦让
      if (p.five > 0.01) for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU - Math.PI / 2 + now * 0.08, q = cl(p.five * 5 - n * 0.7), a = X + Math.cos(t) * 21 * q, b = Y + Math.sin(t) * 21 * q; ell(a, b, 12 * q, 7.5 * q, t); g.globalAlpha = 0.35; fill(`rgba(${GOLD},1)`); g.globalAlpha = 1; ink(GOLD, q, 1.4); }
      sage(X, Y, 8, now);
    },

    father({ s, now }) {
      const H = 120, Y = (x) => 196 + Math.sin(x * 0.034) * 17, go = lerp(150, 176, ramp(s, 0, 1.6)), gone = ramp(s, 1.7, 2.9), son = lerp(96, 346, ease((s - 0.2) / 7.4) * 0.86 + 0.14 * cl(s / 7.6)); sky(1); hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1);
      for (let m = -7; m <= 9; m++) if (m) { path(Array.from({ length: 104 }, (_, n) => { const x = L + n * 12; return [x, 196 + m * 9 + (Y(x) - 196) * 0.25]; }).filter(([, y]) => y > H + 6)); ink(PALE, 0.13, 0.7); }
      home(38, H + 34, 32, 34); for (const [x, k] of [[-80, 1.2], [-210, 1.5], [-340, 1.2], [470, 1.3], [610, 1.5], [740, 1.2]]) tree(x, H + 24, k, now);
      // 三年：同一棵树，冬天空枝，夏天满叶，走过一棵就是一年
      [218, 278, 338].forEach((x, n) => { const q = ramp(son, x - 46, x - 4), y = H + 38; seg(x, y, x, y - 44, PALE, 0.95, 3); for (const e of [-1, 1]) for (const [a, b] of [[18, 26], [12, 38]]) seg(x, y - b, x + e * a, y - b - 17, PALE, 0.95, 1.8); for (let m = 0; m < 22; m++) { const [a, b, c] = RND[m + n * 22 + 200], t = a * TAU, r = 25 * Math.sqrt(b); if (q > 0.02) { ell(x + Math.cos(t) * r, y - 50 + Math.sin(t) * r * 0.72, 5.4 * q, 3.4 * q, c * 3); fill('#24504f'); ink(LEAF, q, 0.9); } } });
      // 父亲走出来的路（橙），儿子一步不差地踩着走（金）
      for (let x = 60; x <= 392; x += 9) { ell(x, Y(x), 2, 1.5); fill(`rgba(${ORA},${x < go ? 1 : 0.6})`); } path(Array.from({ length: 50 }, (_, n) => { const x = lerp(64, son, n / 49); return [x, Y(x)]; })); ink(GOLD, 0.95, 2.4);
      light(go, Y(go) - 9, 9, ORA, 1 - gone); ring(go, Y(go) - 9 - 26 * gone, 13, ORA, gone, 2.2); glow(go, Y(go) - 9 - 26 * gone, 50, 50, ORA, 0.6 * gone);
      light(son, Y(son) - 7, 7, LAMP, 1); light(son, Y(son) - 7, 4 * ramp(s, 2, 7), GOLD, ramp(s, 2, 7));
    },

    court: ({ s, now }) => court({ s, now, broken: false }),
    court2: ({ s, now }) => court({ s, now, broken: true }),

    vow({ s, now }) {
      const a = ramp(s, 0.3, 1.8), fall = ramp(s, 1.9, 3.4), b = ramp(s, 3.8, 5.8), hit = ramp(s, 5.7, 6.8), X = 104, Y = 178, Z = 296, F = 226; sky(0.95); hills(F - 6, L, R, 0.8); ground(F); hut(30, F, 1.4, 0.9); hut(370, F, 1.4, 0.4 + 0.6 * hit); for (const [x, k] of [[-80, 1.6], [-210, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]]) tree(x, F + 3, k, now);
      // 道理：一条直直的线。没照着它许的诺，半路就断了；照着它的，才到得了对方手里
      for (let x = X + 18; x < Z - 12; x += 12) seg(x, Y, x + 6, Y, PALE, 0.75, 1.3);
      { const Q = Array.from({ length: 40 }, (_, n) => { const u = n / 39; return [X + u * 128, Y + 5 + Math.sin(u * 15) * 15 * u + u * u * 22]; }); const n1 = Math.round(a * 39); for (let n = 1; n <= n1; n++) { const e = (RND[n][1] - 0.5) * 16 * fall; at((Q[n][0] + Q[n - 1][0]) / 2 + e, lerp((Q[n][1] + Q[n - 1][1]) / 2, F + 5 + RND[n][2] * 13, fall), (RND[n][3] - 0.5) * fall, () => seg(-2.8, 0, 2.8, 0, RED, 0.95 - 0.6 * fall, 2.2)); } }
      if (b > 0.01) { const x = lerp(X, Z, b); seg(X, Y, x, Y, GOLD, 1, 3.2); glow((X + x) / 2, Y, (x - X) / 2, 26, GOLD, 0.35); light(x, Y, 4.4, GOLD, 1); }
      light(X, Y, 9, LAMP, 1); light(Z, Y, 9, LAMP, 1); light(Z, Y, 5.6 * hit, GOLD, hit); light(X, Y, 5.6 * hit, GOLD, hit); if (hit > 0.01) { for (const x of [X, Z]) ring(x, Y, 17, GOLD, hit, 1.4); rays(Z, Y, 21, 28, 14, GOLD, hit, now * 0.2); }
    },

    rely({ s, now }) {
      const F = 222, lean = ramp(s, 0.3, 1.5), slip1 = ramp(s, 1.7, 3), go = ramp(s, 3.6, 5.2), hold = ramp(s, 5.1, 6.6); sky(0.95); hills(F - 6, L, R, 0.8); ground(F); for (const [x, k] of [[-40, 1.6], [-180, 1.9], [-320, 1.5], [450, 1.6], [580, 1.9], [720, 1.5]]) tree(x, F + 3, k, now);
      // 左边这个看着大，里面是空的，一靠就散；右边这个不起眼地亮着，靠得住
      const A = 104, B = 300, puff = 1 - slip1; for (let n = 0; n < 5; n++) { ring(A + (RND[n][0] - 0.5) * 60 * slip1, F - 48 - slip1 * n * 12, 40 - n * 6 + slip1 * 12, PINK, 0.85 * puff + 0.1, 1.5); } glow(A, F - 48, 80, 80, PINK, 0.4 * puff);
      glow(B, F - 36, 100, 90, GOLD, 0.35 + 0.35 * hold); light(B, F - 34, 22, GOLD, 1); for (let n = 0; n < 7; n++) { const Q = bez(B, F, B + (n - 3) * 9, F + 14, B + (n - 3) * 20, F + 30 + (n % 2) * 8, 10); path(Q); ink(GOLD, 0.85, 1.7); } ell(B, F, 32, 7); ink(GOLD, 0.95, 1.6);
      const x = go > 0 ? lerp(A + 34, B - 60, go) : lerp(200, A + 46, lean) - 10 * slip1, y = go > 0 ? F - 9 - Math.abs(Math.sin(go * 9)) * 5 - 24 * hold : F - 28 + 19 * ease(slip1 * 1.4) - 0 * lean; if (slip1 > 0.3 && go < 0.1) rays(x, F, 9, 17, 7, RED, 1 - go * 10, Math.PI); light(x, y, 7, LAMP, 1); light(x, y, 4 * hold, GOLD, hold);
      if (hold > 0.02) for (let n = 0; n < 3; n++) ring(B - 20, F - 34, 58 + n * 10, GOLD, hold * (0.75 - n * 0.22), 1.2);
    },

    plain({ s, now }) {
      const G = 222, k = ramp(s, 0.6, 6.4), done = Math.floor(k * 5.99); sky(1); moon(338, 36, 0.8); hills(G - 6, L, R, 0.9); ground(G); for (const [x, z] of [[-60, 1.6], [-190, 1.9], [-330, 1.5], [450, 1.6], [580, 1.9], [720, 1.5]]) tree(x, G + 3, z, now);
      // 小小一间屋：一张薄席，一碗饭只盛一半。人不在屋里享福，在外面一趟一趟做事
      home(94, G, 70, 74); mat(64, G - 5, 24); desk(122, G - 24, 26, 24); bowl(122, G - 24, 13, 0.35, 1, now); jar(154, G, 22);
      const t = k < 1 ? mod(k * 5.99, 1) : 0.25, x = lerp(196, 254, Math.sin(Math.PI * t)), y = G - 6 - Math.abs(Math.sin(now * 6)) * 4 * (k < 1 ? 1 : 0.2);
      const pos = (n) => { const r = n < 3 ? 0 : n < 5 ? 1 : 2, i = n - [0, 3, 5][r]; return [296 + r * 19 + i * 38, G + 2 - r * 27]; }; for (let n = 0; n < 6; n++) if (n < done + (k >= 1 ? 1 : 0)) { const [bx, by] = pos(n); bale(bx, by, 35, 26, 1); path([[bx - 4, by - 26], [bx - 9, by - 32], [bx, by - 27], [bx + 9, by - 32], [bx + 4, by - 26]]); ink(GOLD, 0.95, 1.2); } if (k < 1 && t < 0.5) bale(x, y - 8, 28, 21, 1);
      for (let n = 1; n < 5; n++) { ell(x - (t < 0.5 ? 1 : -1) * n * 7, y, 3.4 - n * 0.6, 3.4 - n * 0.6); fill(`rgba(${GOLD},${k < 1 ? 0.55 - n * 0.1 : 0})`); } sage(x, y, 7.5, now);
    },

    ask({ s, now }) {
      const F = 218, k = ramp(s, 1.6, 6), X = 176, Y = F - 16, S = 304; sky(1); hills(F - 6, L, R, 0.8); ground(F); for (const [x, z] of [[-80, 1.6], [-210, 1.9], [-340, 1.5], [390, 1.5], [500, 1.9], [640, 1.5], [770, 1.7]]) tree(x, F + 3, z, now);
      mat(S, F + 2, 36); mat(X, F + 2, 26, PALE); desk(S - 46, F - 8, 18, 18); slips(S - 62, F - 8, 26, 10, 1);
      // 自己身上弯弯扭扭的那一条，听了，一段一段直起来
      const wob = (u) => 1 - ease(k * 2.1 - u * 1.05); const P = Array.from({ length: 61 }, (_, n) => { const u = n / 60; return [X - Math.sin(u * 13) * 34 * wob(u) * Math.sin(Math.PI * (0.12 + 0.88 * u)), Y - 12 - u * 138]; }); for (let y = Y - 12; y > Y - 150; y -= 10) seg(X, y, X, y - 5, GOLD, 0.35, 1); path(P); ink(RED, 0.9 * (1 - k), 3.4); path(P); ink(GOLD, k, 3.4); if (k > 0.9) glow(X, Y - 82, 26, 84, GOLD, (k - 0.9) * 4);
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.28 + n / 5, 1); g.beginPath(); g.arc(S, Y, 20 + t * 112, Math.PI * 0.95, Math.PI * 1.36); ink(GOLD, 0.8 * Math.sin(Math.PI * t), 1.5); }
      sage(S, Y, 9.5, now); light(X, Y, 8, LAMP, 1); light(X, Y, 4.8 * k, GOLD, k);
    },

    rich({ now, p }) {
      const G = 214, k = p.level, b = p.better, Y = G + 18, A = 92, B = 288; sky(1); hills(G - 6, L, R, 0.9); ground(G); for (const [x, z] of [[-60, 1.6], [-190, 1.9], [-330, 1.5], [450, 1.6], [580, 1.9], [720, 1.5]]) tree(x, G + 3, z, now);
      hut(A, G, 1.55, 0.35 + 0.65 * b); hall(B, G, 1.15); for (const [x, h] of [[182, 28], [196, 24], [380, 28], [394, 24]]) jar(x, G + 6, h);
      for (let x = 20; x < 384; x += 14) seg(x, Y, x + 7, Y, GOLD, 0.8 * k * (1 - 0.6 * b), 1.3);
      // 穷的那个原来缩得低低的，富的那个胀得高高的；后来一样高
      const ya = Y + 20 * (1 - k), yb = Y - 26 * (1 - k), rb = lerp(17, 8.5, k), ra = lerp(5, 8.5, k); light(A, ya, ra, LAMP, 1); light(B, yb, rb, LAMP, 1); if (k < 0.98) rays(B, yb, rb + 5, rb + 12, 14, RED, 0.8 * (1 - k), now * 0.3);
      // 更好的：穷的那个自己乐起来；富的那个摆好席，低头请客人坐
      if (b > 0.01) { glow(A, Y, 80 * b, 64 * b, GOLD, 0.7 * b); light(A, Y - Math.abs(Math.sin(now * 2.6)) * 7 * b, 6 * b, GOLD, b); rays(A, Y - Math.abs(Math.sin(now * 2.6)) * 7 * b, 14, 22 + Math.sin(now * 3) * 2, 14, GOLD, b, now * 0.4); for (const e of [-1, 1]) { dim(b, () => mat(B + e * 56, Y + 12, 20)); light(B + e * lerp(110, 56, b), Y + 2, 6.4, LAMP, b); ring(B + e * lerp(110, 56, b), Y + 2, 12, GOLD, b, 1); } const bow = Math.sin(now * 1.1) ** 2 * 7 * b; dim(b, () => mat(B, Y + 12, 20)); light(B, Y + bow * 0.7, 6 * b, GOLD, b); glow(B, Y, 70 * b, 50 * b, GOLD, 0.5 * b); }
    },

    jade({ s, now }) {
      const X = 200, Y = 132, F = 214, cut = ramp(s, 1, 2.6), carve = ramp(s, 3, 4.8), polish = ramp(s, 5.2, 7.2); sky(0.8); hills(F - 6, L, R, 0.7); ground(F); for (const [x, z] of [[-40, 1.6], [-180, 1.9], [-320, 1.5], [440, 1.6], [570, 1.9], [710, 1.5]]) tree(x, F + 3, z, now);
      g.beginPath(); g.rect(X - 92, F - 14, 184, 24); fill('#27324f'); ink(PALE, 0.95, 1.4); for (let n = 1; n < 14; n++) seg(X - 92 + n * 13, F - 13, X - 95 + n * 13, F + 9, PALE, 0.25, 0.7);
      glow(X, Y, 90 + 70 * polish, 90 + 70 * polish, JADE, 0.15 + 0.5 * polish);
      const rock = Array.from({ length: 13 }, (_, n) => { const t = (n / 13) * TAU, r = 66 + RND[n + 40][0] * 20; return [X + Math.cos(t) * r * 1.12, Math.min(F - 14, Y + 6 + Math.sin(t) * r)]; });
      // 一块粗料：切开、锉平、雕琢、打磨
      dim(1 - cut, () => { path(rock); g.closePath(); fill('#3a4460'); ink(PALE, 0.95, 1.8); for (let n = 0; n < 13; n += 2) seg(...rock[n], lerp(rock[n][0], X, 0.45), lerp(rock[n][1], Y, 0.4), PALE, 0.4, 1); });
      dim(cut * (1 - carve), () => { g.beginPath(); g.roundRect(X - 62, Y - 56, 124, 122, 4); fill('#46625f'); ink(JADE, 0.95, 1.8); for (let n = 1; n < 9; n++) seg(X - 56, Y - 56 + n * 13.5, X + 56, Y - 56 + n * 13.5, JADE, 0.28, 0.8); });
      dim(carve, () => { ell(X, Y + 4, 63, 63); fill(`rgb(${[0, 1, 2].map((n) => Math.round(lerp([76, 108, 102][n], [140, 200, 172][n], polish))).join()})`); ink('220,250,236', 1, 2.2); for (const r of [57, 26]) ring(X, Y + 4, r, '220,250,236', 0.7, 1.1); for (const [m, r] of [[24, 49], [18, 40], [13, 32]]) for (let n = 0; n < m; n++) { const q = cl(carve * (m + 4) - n), t = (n / m) * TAU; if (q > 0) { g.beginPath(); g.arc(X + Math.cos(t) * r, Y + 4 + Math.sin(t) * r, 3, t, t + 4.4 * q); ink('30,66,60', 0.95, 1.3); } } ell(X, Y + 4, 19, 19); fill('#141d38'); ink('220,250,236', 1, 1.8); });
      { const k = bump(s, 0.5, 2.9), x = X + Math.sin(now * 7) * 26; if (k > 0.01) { path([[x - 74, Y - 66], [x + 74, Y - 66], [x + 74, Y - 58], [x - 74, Y - 58]]); g.closePath(); dim(k, () => fill('#6b5c36')); ink(GOLD, k, 1.6); for (let n = 0; n < 24; n++) seg(x - 72 + n * 6, Y - 58, x - 69 + n * 6, Y - 53, GOLD, k, 1.2); for (let n = 0; n < 12; n++) { const t = mod(now * 1.3 + n / 12, 1); ell(X + (n - 6) * 11 + t * 8, Y - 40 + t * 90, 1.4, 1.4); fill(`rgba(${LAMP},${k * (1 - t)})`); } } }
      { const k = bump(s, 2.9, 5.1), t = now * 2.4, x = X + Math.cos(t) * 44, y = Y + 4 + Math.sin(t) * 44; if (k > 0.01) { seg(x, y, x + 34, y - 44, GOLD, k, 3.4); light(x, y, 2, GOLD, k); } }
      if (polish > 0.01) { for (const [r, w] of [[52, 5], [35, 3]]) { g.beginPath(); g.arc(X, Y + 4, r, -2.5 + Math.sin(now) * 0.25, -1.5 + Math.sin(now) * 0.25); ink('255,255,255', 0.85 * polish, w); } rays(X, Y + 4, 72, 82 + 5 * Math.sin(now * 1.6), 24, JADE, 0.8 * polish, now * 0.08); }
    },

    next({ s, now }) {
      const F = 228, one = ramp(s, 0.6, 2), go = ramp(s, 2.4, 4.2), two = ramp(s, 4.2, 5.6); sky(0.75); hills(F - 6, L, R, 0.5 + 0.2 * two); ground(F); for (const [x, z] of [[-90, 1.6], [-220, 1.9], [-350, 1.5], [470, 1.6], [600, 1.9], [740, 1.5]]) tree(x, F + 3, z, now);
      mat(66, F + 4, 28); sage(66, F - 14, 9.5, now);
      // 老师点亮第一盏；第二盏，是学生自己去点亮的
      lamp(148, F + 2, 96, one, now); lamp(300, F + 2, 96, two, now); glow(148, F - 100, 90 * one, 90 * one, GOLD, 0.45 * one); glow(300, F - 100, 110 * two, 110 * two, GOLD, 0.6 * two);
      { const Q = bez(66, F - 14, 84, F - 106, 148, F - 102); path(part(Q, ramp(s, 0.2, 1.2))); ink(GOLD, 0.95, 1.8); }
      const x = lerp(184, 258, go), y = F - 13 - Math.abs(Math.sin(go * 9)) * 5; { const Q = bez(x, y, 262, F - 96, 300, F - 102); if (two > 0.01 || s > 3.9) { path(part(Q, ramp(s, 3.9, 4.9))); ink(TEAL, 0.95, 2); } }
      light(x, y, 9, TEAL, 1); ring(x, y, 16, TEAL, 0.8, 1.2); light(x, y, 5 * two, GOLD, two); if (two > 0.02) rays(300, F - 102, 17, 27 + 2 * Math.sin(now * 2), 14, GOLD, two, now * 0.15);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
