// 《罗马书》第 11 章的画面：七千人；筵席变网罗；橄榄树（折下、接上、根托着枝、再接回去）；圈在一处蒙怜悯；深。
// 光色照第 9 章：保罗 橙，以色列人 蓝白，外族人 浅海绿 GENT（野橄榄枝的叶子也是这个颜色），以利亚 青，上帝 金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, PAUL, POTS, RED, WARM, mix, romanProps, scatter } from './romans-9.js';

export const GENT = '136,214,176', TEAL = '112,208,200', OLIVE = '168,190,140';

export const BEATS = [
  { at: '上帝丢弃了他的子民吗', set: 'twelve', dur: 7, p: {} },
  { at: '难道你们不知道经上讲到以利亚', set: 'elijah', dur: 7, p: {} },
  { at: '我为自己留下了七千人', set: 'seven', dur: 7.5, p: {} },
  { at: '既然是靠恩典', set: 'bowl', dur: 7.5, p: {} },
  { at: '麻木的灵', set: 'dull', dur: 7.5, p: {} },
  { at: '他们的筵席变成网罗', set: 'snare', dur: 7, p: {} },
  { at: '他们绊了一下', set: 'spill', dur: 7.5, p: { full: 0 } },
  { at: '他们的满数更要怎样', set: 'spill', dur: 7, p: { full: 1 } },
  { at: '希望能惹我的骨肉同胞', set: 'apostle', dur: 7.5, p: {} },
  { at: '从死人中得生命', set: 'life', dur: 7, p: {} },
  { at: '头一块面团', set: 'dough', dur: 7, p: {} },
  { at: '树根如果是圣的', set: 'whole', dur: 7, p: {} },
  { at: '有几根树枝被折了下来', set: 'broken', dur: 6.5, p: {} },
  { at: '而你这野橄榄枝', set: 'graft', dur: 9, p: {} },
  { at: '不是你托着根', set: 'root', dur: 7.5, p: {} },
  { at: '是为了让我接上去', set: 'proud', dur: 7, p: {} },
  { at: '上帝的恩慈和严厉', set: 'both', dur: 7, p: {} },
  { at: '也会被接上去，因为', set: 'back', dur: 8, p: {} },
  { at: '不愿意你们不知道这个奥秘', set: 'enter', dur: 8, p: {} },
  { at: '拯救者要从锡安来', set: 'zion', dur: 7.5, p: {} },
  { at: '是不后悔的', set: 'keep', dur: 8, p: {} },
  { at: '你们从前不顺从上帝', set: 'cross', dur: 7.5, p: {} },
  { at: '都圈在不顺从里', set: 'pen', dur: 7.5, p: {} },
  { at: '智慧和知识多么深', set: 'deep', dur: 7.5, p: {} },
  { at: '他的道路多么难寻', set: 'trace', dur: 7.5, p: {} },
  { at: '谁先给了他什么', set: 'repay', dur: 7.5, p: {} },
  { at: '因为万有都是出于他', set: 'all', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), spill: { full: 0 } };

const FAR = scatter(18, L, R, 234, 262, 67, 30).filter(([x]) => x < -10 || x > 410);
const HID = scatter(170, L, R, 104, 262, 29, 15);
const JIT = (() => { const q = seeded(211); return Array.from({ length: 200 }, () => q() - 0.5); })();

/** 橄榄树的六根大枝：[根部, 弯, 梢, 粗]，原点在树干脚下 */
const LIMBS = [[-10, -66, -52, -94, -116, -76, 7], [-8, -74, -46, -120, -96, -126, 7], [-2, -78, -16, -126, -36, -160, 6.4], [4, -78, 22, -124, 42, -158, 6.4], [9, -74, 50, -118, 102, -122, 7], [11, -66, 58, -92, 122, -72, 7]];

export const oliveProps = (K) => {
  const { g, at, ell, fill, ink, path, seg, haze, fade } = K;
  const curve = ([x0, y0, cx, cy, x1, y1], t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  /** 一根枝：叶子细长、成对；k 叶子长出多少，dry 枯了多少 */
  const limb = (l, { c = OLIVE, k = 1, dry = 0, now = 0, fruit = 1, seed = 0, from = 0, glow = 0, wood = '#5a4a3c' } = {}) => {
    const w = l[6], P = (t) => curve(l, t); if (glow > 0.02) for (const t of [0.35, 0.65, 0.95]) haze(...P(t), 34, glow);
    for (let m = Math.round(from * 12); m < 12; m++) { const [a, b] = P(m / 12), [d, e] = P((m + 1) / 12), q = w * (1 - (m / 12) * 0.72); seg(a, b, d, e, CLAY, 0.9 - dry * 0.3, q + 2); } for (let m = Math.round(from * 12); m < 12; m++) { const [a, b] = P(m / 12), [d, e] = P((m + 1) / 12), q = w * (1 - (m / 12) * 0.72); g.strokeStyle = wood; g.lineWidth = q; g.lineCap = 'round'; g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); }
    let i = seed; for (const [t, s, len] of [[0.34, -1, 30], [0.46, 1, 32], [0.6, -1, 30], [0.72, 1, 26], [0.86, -1, 22], [0.98, 0, 24]]) { const [x, y] = P(t), [u, v] = P(Math.max(0, t - 0.05)), r = Math.atan2(y - v, x - u) + s * 0.75, ex = x + Math.cos(r) * len, ey = y + Math.sin(r) * len; seg(x, y, ex, ey, CLAY, 0.8 - dry * 0.3, 1.5); for (let m = 1; m <= 5; m++) { const q = m / 5; for (const e of [-1, 1]) { const j = JIT[i++ % 200], lx = lerp(x, ex, q), ly = lerp(y, ey, q), a = r + e * (0.72 + j * 0.5) + Math.sin(now * 0.8 + i) * 0.05 + dry * e * 0.5, z = (11 + j * 4) * k * (1 - dry * 0.25); if (z < 0.5) continue; ell(lx + Math.cos(a) * z * 0.62, ly + Math.sin(a) * z * 0.62, z * 0.6, 2.3 * k, a); fill(dry > 0.5 ? 'rgba(122,96,74,0.9)' : `rgba(${c},${0.62 + (e > 0 ? 0.28 : 0)})`); } } if (fruit && dry < 0.5 && k > 0.9 && s) { const fx = lerp(x, ex, 0.55), fy = lerp(y, ey, 0.55) + 5; ell(fx, fy, 2.4, 3.3); fill('#4b3a63'); ink('206,176,240', 0.9, 0.8); } }
  };
  /** 挪开的枝：根部移到 (x, y)，转 r */
  const loose = (l, x, y, r, o = {}, z = 1) => at(x, y, r, () => { g.scale(z, z); g.translate(-l[0], -l[1]); limb(l, o); });
  /** 折断处：一圈浅色的断口 */
  const stub = (l, a = 1) => fade(a, () => { const [x, y] = curve(l, 0.1), r = Math.atan2(l[3] - l[1], l[2] - l[0]); seg(l[0], l[1], x, y, CLAY, 1, l[6] + 2); at(x, y, r, () => { ell(0, 0, 2.6, l[6] * 0.62); fill('#e2c08c'); ink(CLAY, 1, 1); ell(0, 0, 1.1, l[6] * 0.28); ink('120,80,50', 1, 0.8); }); });
  /** 接口：麻绳一圈圈缠住 */
  const wrap = (l, a = 1) => fade(a, () => { const r = Math.atan2(l[3] - l[1], l[2] - l[0]); for (let n = 0; n < 5; n++) { const [x, y] = curve(l, 0.05 + n * 0.032); at(x, y, r, () => { ell(0, 0, 2, l[6] * 0.8); fill('#caa66c'); ink('70,46,28', 1, 0.8); }); } });
  const trunk = (glow = 0) => { if (glow > 0.02) haze(0, -36, 90, glow); g.beginPath(); g.moveTo(-34, 4); g.bezierCurveTo(-16, -6, -24, -26, -17, -42); g.bezierCurveTo(-13, -54, -22, -62, -17, -78); g.quadraticCurveTo(0, -90, 17, -78); g.bezierCurveTo(20, -62, 11, -52, 18, -38); g.bezierCurveTo(24, -24, 16, -8, 36, 4); g.closePath(); fill('#4e4036'); ink(CLAY, 1, 1.7); for (const [a, b, c, d, e, f] of [[-20, 0, -8, -22, -12, -46], [-6, 2, -2, -30, -8, -72], [8, 2, 2, -28, 8, -74], [20, 0, 10, -20, 12, -48]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); ink(CLAY, 0.5, 1); } ell(1, -34, 4.6, 9, 0.15); fill('#241c1c'); ink(CLAY, 0.8, 1); };
  /** 整棵树，脚在 (x, y)；skip 不画哪几根 */
  const olive = (x, y, z, now, { skip = [], glow = 0, c = OLIVE, ...o } = {}) => at(x, y, 0, () => { g.scale(z, z); LIMBS.forEach((l, n) => { if (!skip.includes(n)) limb(l, { now, c, seed: n * 31, glow, ...o }); }); trunk(glow); });
  const knife = (x, y, r, z = 1) => at(x, y, r, () => { g.scale(z, z); g.beginPath(); g.moveTo(0, -3); g.lineTo(26, -4); g.quadraticCurveTo(38, -3, 40, 8); g.quadraticCurveTo(30, 3, 0, 4); g.closePath(); fill('#5b6484'); ink(PALE, 1, 1.2); g.beginPath(); g.roundRect(-20, -4, 21, 9, 3); fill('#5a4030'); ink(CLAY, 1, 1.2); });
  return { curve, limb, loose, stub, wrap, trunk, olive, knife };
};

const sets = (K0) => {
  const K1 = romanProps(K0), K = { ...K1, ...oliveProps(K1) }, { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, table, rays, flow, house, tileHouse, me, walk, turned, tent, round, crowd, fire, coins, jar, limb, loose, stub, wrap, trunk, olive, knife } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const drops = (k, now, { x0 = 0, x1 = 400, y0 = -40, y1 = 230, n = 40, sp = 0.2 } = {}) => { for (let m = 0; m < n; m++) { const [u, v, z] = DOTS[m], t = (((now * sp + u) % 1) + 1) % 1; ell(lerp(x0, x1, v) + Math.sin(t * 6 + m) * 4, lerp(y0, y1, t), 1.3 + z, 1.3 + z); fill(`rgba(255,226,158,${cl(k * Math.min(1, (1 - t) * 6, t * 8))})`); } };
  const plain = (H) => { sky(1); hills(H - 6, L, R, 0.7); ground(H, 0.4); };
  return {
    twelve({ s, now }) {
      const H = 210; scene(H, 1, 0.5); const k = ramp(s, 0.4, 3); [[18, 40, 9], [50, 52, 10], [82, 38, 9], [116, 56, 11], [150, 44, 8], [184, 50, 10], [222, 58, 11], [258, 42, 9], [290, 54, 10], [322, 40, 9], [354, 50, 11], [386, 44, 9]].forEach(([x, h, w], n) => { const own = n === 6, y = H + 6 - Math.sin((n / 11) * Math.PI) * 14, c = own && k > 0.5 ? GOLD : PALE, e = n % 2 ? 1 : -1; if (own) haze(x, y - 24, 74, 0.95 * k); poly([[x - w, y], [x - w * 1.1, y - h * 0.4], [x - w * 0.6, y - h * 0.86], [x + e * w * 0.2, y - h], [x + w * 0.8, y - h * 0.8], [x + w, y - h * 0.36], [x + w * 0.9, y]], own ? '#5c4a34' : '#263258', c, 1, 1.5); path([[x + e * w * 0.2, y - h], [x - e * w * 0.1, y - h * 0.5], [x + e * w * 0.2, y - h * 0.1]]); ink(c, 0.45, 1); }); // 十二块石头代表十二族，他自己就出在其中一族
      const x = lerp(40, 222, k); K.feet(20, x - 8, 244, 1, 0.6, PAUL); me(x, 234 - walk(now, k < 1), 9.5, now); [[90, 244, 1], [140, 250, 2], [280, 246, 3], [330, 250, 4], [372, 242, 5]].forEach(([a, b, t], n) => light(a, b, 5.8, LAMP, 0.45 + 0.55 * ramp(s, 2.6 + n * 0.4, 4 + n * 0.4))); far(now);
    },
    elijah({ s, now }) {
      sky(0.9); hills(204, L, R, 0.9); ground(206, 0.4); const k = ramp(s, 0.6, 3); // 祭坛的石头被拆得满地都是；他一个人缩在矮树底下
      [[250, 222, 34, 0], [286, 224, 36, 0.02], [322, 222, 34, -0.03], [264, 204, 34, 0.05], [300, 206, 32, -0.04], [282, 188, 34, 0.03]].forEach(([x, y, w, r], n) => { const q = n > 2 ? ramp(s, 1.3 + (n - 3) * 0.7, 2.7 + (n - 3) * 0.7) : 0, X = x + q * [0, 0, 0, -76, 66, 100][n], Y = lerp(y, [0, 0, 0, 238, 240, 232][n] || y, q) - Math.sin(Math.PI * q) * 14; at(X, Y, r + q * [0, 0, 0, -1.2, 0.8, 1.7][n], () => box(-w / 2, -8, w, 17, '#33416b', LAMP, 1, 1.5)); }); for (let n = 0; n < 6; n++) { const t = (((now * 0.12 + n / 6) % 1) + 1) % 1; haze(286 + Math.sin(n * 2 + t * 4) * 12, 200 - t * 90, 12 + t * 20, 0.4 * (1 - t), '130,120,140'); }
      for (let n = 0; n < 26; n++) { const a = -Math.PI * (0.08 + (n / 26) * 0.84), r = 42 + (n % 4) * 7; g.beginPath(); g.moveTo(84, 236); g.quadraticCurveTo(84 + Math.cos(a) * r * 0.4, 236 + Math.sin(a) * r * 0.9, 84 + Math.cos(a) * r, 236 + Math.sin(a) * r + 10); ink(OLIVE, 0.8, 1.2); } const x = lerp(196, 112, k); haze(x, 238, 40, 0.5, TEAL); light(x, 240 - walk(now, k < 1), 8, TEAL, 1); for (let n = 0; n < 8 * k; n++) { ell(lerp(196, 118, n / 8), 249 + (n % 2) * 3, 2.2, 1.1); fill(`rgba(${TEAL},0.6)`); }
    },
    seven({ s, now }) {
      sky(0.9); hills(120, L, R, 0.9); ground(116, 0.3); for (const y of [150, 186, 222]) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.02 + y) * 7]); path([...P, [R, 400], [L, 400]]); g.closePath(); fill(`rgba(17,26,51,0.9)`); path(P); ink(PALE, 0.4, 1); } HID.forEach(([x, y, t], n) => { const d = Math.hypot(x - 112, (y - 240) * 1.6), q = ramp(s, 0.9 + d / 90, 1.9 + d / 90); if (q > 0) light(x, y, lerp(1.6, 4.4, (y - 100) / 160), WARM, q); }); // 他以为只剩自己；四面的暗处一点一点亮起来，数不过来
      haze(112, 240, 46, 0.6, TEAL); light(112, 240, 8, TEAL, 1); haze(200, 120, 260, 0.35 * ramp(s, 3, 7));
    },
    bowl({ s, now }) {
      const H = 212; scene(H, 0.6, 0.3); table(200, H, 340, 38); const k = ramp(s, 0.4, 2.8), f = ramp(s, 2.6, 6.4); haze(236, 0, 170, 0.35 + 0.6 * f); // 干了活挣来的钱推到一边；空碗自己并没有去挣，是上头白白倒满的
      for (const [dx, dy, r] of [[-60, 0, 0], [-42, 4, 1], [-24, -1, 0], [-50, -5, 1], [-32, -7, 0], [-10, 3, 1], [-72, 5, 1], [-41, -11, 0]]) { const x = lerp(196, 128, k) + dx, y = H - 6 + dy * 0.8; ell(x, y, 9, 3.6, r * 0.14); fill('#8a6a3a'); ink(GOLD, 1, 1.1); ell(x, y, 5, 1.8, r * 0.14); ink(GOLD, 0.6, 0.8); } flow((t) => [236 + Math.sin(t * 8) * 9, lerp(-60, H - 34, t * t)], now, { k: ramp(s, 2.2, 4), n: 18, sp: 0.34, r: 2.4 }); flow((t) => [236 - Math.sin(t * 7) * 11, lerp(-60, H - 34, t * t)], now, { k: ramp(s, 2.2, 4), n: 14, sp: 0.3, ph: 0.4 }); haze(236, H - 34, 90, 0.8 * f); bowl(236, H - 3, 48, '255,220,140', f); if (f > 0.9) for (let n = 0; n < 7; n++) { const t = (((now * 0.3 + n / 7) % 1) + 1) % 1, e = n % 2 ? 1 : -1; ell(236 + e * (46 + t * 12), H - 36 + t * t * 60, 2, 2.6); fill(`rgba(255,226,158,${1 - t})`); } round(330, H - 4, 1.1); far(now);
    },
    dull({ s, now }) {
      const H = 214; sky(0.8); hills(H - 4, L, R, 0.5); ground(H, 0.4); const x = lerp(-40, 300, cl(s / 6.6)), v = ramp(s, 1, 5.6); haze(x, 92, 190, 0.95); light(x, 92, 15, GOLD, 1); K.rays(x, 92, 23, 42, now, 0.8); // 光从头上过去，照得满地都亮；他们却越来越暗，像睡着了
      const W = [[26, 230, 0], [58, 244, 0], [92, 228, 1], [126, 246, 0], [160, 232, 0], [196, 246, 0], [230, 230, 1], [264, 244, 0], [300, 230, 0], [336, 246, 0], [368, 232, 0]]; W.forEach(([a, b, y], n) => { const q = ramp(x, a - 40, a + 40); if (y) turn(a, b, q, 6.6); else { light(a, b, 6.6, LAMP, lerp(0.9, 0.22, q)); if (q > 0.1) { const u = b - 1; g.beginPath(); for (let m = -3; m < 4; m++) { g.moveTo(a - 17 + m, u + m * 4.4); g.quadraticCurveTo(a, u + m * 4.4 + 3, a + 17 - m, u + m * 4.4); } ink('86,94,128', 0.75 * q, 1.7); } } });
    },
    snare({ s, now }) {
      const H = 200, k = ramp(s, 1.4, 5); scene(H, 0.8, 0.4); haze(200, 190, 170, 0.6 * (1 - k * 0.8), '244,176,96'); haze(200, 190, 190, 0.4 * k, RED); table(200, H, 260, 40); round(110, H - 3, 1.2); round(286, H - 3, 1.2); turned(150, H - 3, 40, POTS.jug); bowl(204, H - 3, 24, '196,120,70', 1); K.grapes(250, H - 24, 1); turned(318, H - 3, 24, POTS.cook); // 摆好的一桌菜，四角的网绳一拉，全兜在里头
      const T = (u, v) => { const top = lerp(H + 62, H - 78, k), w = lerp(196, lerp(30, 150, v), k); return [200 + (u - 0.5) * 2 * w, lerp(top, H + 62, v) + Math.sin(u * 9) * 3 * (1 - k)]; }; g.beginPath(); for (let n = 0; n <= 16; n++) { for (let m = 0; m <= 10; m++) { const p = T(cl(n / 16 + (m / 10) * 0.5 - 0.25), m / 10); m ? g.lineTo(...p) : g.moveTo(...p); } for (let m = 0; m <= 10; m++) { const p = T(cl(n / 16 - (m / 10) * 0.5 + 0.25), m / 10); m ? g.lineTo(...p) : g.moveTo(...p); } } ink('60,34,24', 0.9 * (0.3 + 0.7 * k), 2.6); ink(CLAY, 0.4 + 0.6 * k, 1.2); if (k > 0.1) { const y = lerp(H + 62, H - 78, k); for (let n = -3; n < 4; n++) seg(200 + n * 8, y, 200 + n * 2, y - 14, CLAY, k, 1.6); g.beginPath(); g.moveTo(200, y - 12); g.quadraticCurveTo(206, y - 60, 230, -80); ink(CLAY, k, 2.4); }
      for (const [x, y] of [[44, 240], [74, 250], [330, 250], [364, 240]]) light(x, y, 6, LAMP, 1 - 0.55 * k); far(now, 0.4);
    },
    spill({ s, now, p, B }) {
      const f = p.full, k = B.p.full ? 1 : ramp(s, 0.8, 5.6), tip = (B.p.full ? 1 : ramp(s, 0.4, 1.8)) * (1 - f); sky(1 - 0.4 * f); dawn(0.5 * f); hills(166, L, R, 0.7); ground(168, 0.3); haze(200, 120, 280, 0.7 * f); // 一只罐子绊倒了，里面的光流出去，流到外头的村子；扶正以后，还要多得多
      const F = (n) => (t) => [lerp(118, [236, 300, 366, 200][n], t) + Math.sin(t * 4 + n) * 9, lerp(228, [184, 214, 190, 262][n], ease(t))]; for (let n = 0; n < 4; n++) { const P = []; for (let m = 0; m <= 24 * k; m++) P.push(F(n)(m / 24)); for (const [c, w] of [['190,140,70', lerp(13, 20, f)], ['255,226,158', lerp(7, 13, f)]]) for (let m = 1; m < P.length; m++) seg(...P[m - 1], ...P[m], c, 0.9, w * (1 - m / 30)); if (k > 0.9) { const [ex, ey] = F(n)(1); ell(ex, ey + 2, 22 * ramp(k, 0.9, 1) * (1 + 0.4 * f), 5); fill('rgba(255,226,158,0.9)'); } flow(F(n), now, { k, n: 8, sp: 0.25, c: '255,248,224' }); } [[236, 180, 44, 34], [300, 206, 48, 38], [366, 184, 44, 36], [430, 206, 48, 38]].forEach(([x, y, w, h], n) => tileHouse(x, y, w, h, ramp(k, 0.55 + n * 0.08, 0.85 + n * 0.04))); [[262, 226], [296, 236], [334, 224], [368, 238], [410, 230]].forEach(([x, y], n) => turn(x, y, ramp(k, 0.6 + n * 0.06, 0.9), 6.2, GENT, WARM));
      haze(88, 210, 120, 0.9 * f); turned(lerp(82, 88, tip), 234, 74, POTS.jar, { rot: 1.32 * tip, full: Math.max(f, 0.6 * (1 - k)), glow: 0.6 * f }); [[24, 240], [46, 250], [34, 222], [130, 250]].forEach(([x, y], n) => turn(x, y, ramp(f, 0.3 + n * 0.12, 0.8 + n * 0.05), 6.6)); if (f > 0) flow((t) => [88 + Math.sin(t * 7) * 6, lerp(-30, 160, t)], now, { k: f, n: 14 }); far(now, 0.4);
    },
    apostle({ s, now }) {
      const H = 206; plain(H); const k = ramp(s, 0.2, 3), j = ramp(s, 3, 6.6); [[250, 46, 34], [304, 52, 42], [360, 46, 36], [424, 52, 40]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.3 + 0.7 * k)); [[-24, 50, 44], [34, 54, 40], [90, 48, 50]].forEach(([x, w, h]) => house(x, H, w, h, 0.3)); // 他在外族人中间点灯；自己的同胞在另一边看见了，有几个跟着过来
      me(300, 226, 10, now); [[250, 238, 0], [276, 248, 1], [330, 246, 2], [356, 236, 3], [384, 248, 4]].forEach(([x, y, n]) => { const q = ramp(s, 0.4 + n * 0.4, 1.8 + n * 0.4); flow((t) => [lerp(300, x, t), lerp(222, y - 6, t) - Math.sin(Math.PI * t) * 8], now, { k: q, n: 4, sp: 0.4, ph: n * 0.2 }); turn(x, y, q, 6.4, GENT, WARM); }); [[20, 232, 0], [48, 246, 0], [76, 230, 1], [104, 246, 2], [128, 232, 3], [6, 250, 0]].forEach(([x, y, c], n) => { const q = c ? ramp(s, 3 + c * 0.4, 5.6 + c * 0.3) : 0, X = lerp(x, x + 92, q); if (c) for (let m = 0; m < 6 * q; m++) { ell(lerp(x, X, m / 6), y + 9, 2, 1); fill(`rgba(${LAMP},0.5)`); } if (q > 0) haze(X, y, 32, 0.6 * q); light(X, y - walk(now + n, q > 0 && q < 1), 6.6, LAMP, 1 - q); light(X, y - walk(now + n, q > 0 && q < 1), 6.8, WARM, q); }); haze(200, 236, 60, 0.4 * j);
    },
    life({ s, now }) {
      const H = 196, d = ramp(s, 1.2, 5.6); sky(1 - 0.5 * d); dawn(0.8 * d); hills(H - 2, L, R, 0.9); haze(200, H - 10, 230, 0.8 * d); g.save(); g.beginPath(); g.rect(L, -100, R - L, H + 98); g.clip(); light(200, lerp(H + 20, H - 16, d), 20, GOLD, 1); rays(200, lerp(H + 20, H - 16, d), 28, 56, now, d); g.restore(); ground(H, 0.4); // 地上一个个熄了的空圈，天一亮，一个个重新点着
      [[60, 218], [104, 240], [146, 216], [190, 236], [232, 214], [272, 240], [316, 218], [352, 240], [12, 238], [-50, 224], [-110, 240], [410, 222], [470, 240], [540, 224]].forEach(([x, y], n) => { const q = ramp(s, 2 + ((n * 5) % 9) * 0.4, 3.2 + ((n * 5) % 9) * 0.4); ring(x, y, 7.4, PALE, 0.8 * (1 - q), 1.3); if (q > 0) { haze(x, y, 40, 0.8 * q); light(x, y, 7.4 * q, WARM, q); } });
    },
    dough({ s, now }) {
      const H = 210; g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); table(200, H, 340, 40); jar(-70, H + 18, 60, 0.8); jar(452, H + 18, 54, 0.8); K.lamp(346, H - 4, 1, now); const k = ramp(s, 0.6, 2.6), f = ramp(s, 2.8, 6); // 先从大面团上掐下一小块献上；那一小块亮了，整团也跟着亮
      const B = (x, y, w, h, q) => { if (q > 0) haze(x, y - h * 0.5, w * 1.4, 0.8 * q); g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.12, y - h * 0.8, x - w * 0.5, y - h * 1.05, x - w * 0.08, y - h); g.bezierCurveTo(x + w * 0.5, y - h * 1.16, x + w * 1.14, y - h * 0.7, x + w, y); g.closePath(); fill(`rgb(${Math.round(lerp(142, 240, q))},${Math.round(lerp(116, 204, q))},${Math.round(lerp(92, 140, q))})`); ink(FAIR, 1, 1.5); for (let n = 0; n < 16; n++) { const [u, v] = DOTS[n]; ell(x + (u - 0.5) * w * 1.4, y - h * (0.12 + v * 0.6), 1.1, 0.8); fill('rgba(96,66,44,0.45)'); } }; box(96, H - 9, 176, 7, '#4a3428', CLAY, 1, 1.2); B(186, H - 9, 68, 66, f); const x = lerp(232, 288, k), y = lerp(H - 48, H - 78, k); haze(x, y - 8, 60, 0.9 * k); B(x, y, 17, 19, k); haze(288, 10, 120, 0.6 * k); flow((t) => [288 + Math.sin(t * 8) * 6, lerp(-20, H - 104, t)], now, { k, n: 9 }); flow((t) => [lerp(282, 200, t), lerp(H - 80, H - 50, t) - Math.sin(Math.PI * t) * 18], now, { k: ramp(s, 2.4, 3.8), n: 8, sp: 0.3 });
    },
    whole({ s, now }) {
      const Y = 206, k = ramp(s, 0.4, 3), f = ramp(s, 2, 6); sky(1); ground(Y, 0.3); g.fillStyle = '#17131f'; g.fillRect(L, Y, R - L, 300); seg(L, Y, R, Y, CLAY, 0.8, 1.5); haze(200, Y + 34, 170, 0.8 * k); // 光从根里起，顺着树干一直到每一根枝
      for (const [a, b, c, d] of [[-30, 8, -110, 24], [-18, 22, -70, 52], [-2, 30, -10, 74], [14, 24, 60, 54], [30, 8, 116, 22]]) { g.beginPath(); g.moveTo(200 + a * 0.4, Y - 4); g.quadraticCurveTo(200 + a, Y + b, 200 + c, Y + d); ink(CLAY, 1, 9); g.beginPath(); g.moveTo(200 + a * 0.4, Y - 4); g.quadraticCurveTo(200 + a, Y + b, 200 + c, Y + d); ink(k > 0.02 ? `${Math.round(lerp(78, 240, k))},${Math.round(lerp(64, 196, k))},${Math.round(lerp(54, 110, k))}` : '78,64,54', 1, 6); flow((t) => [200 + lerp(c, a * 0.3, t), Y + lerp(d, 0, t)], now, { k, n: 5, sp: 0.35, c: '255,248,224' }); } olive(200, Y, 1, now, { glow: 0.5 * f, c: f > 0.02 ? `${Math.round(lerp(168, 214, f))},${Math.round(lerp(190, 214, f))},${Math.round(lerp(140, 130, f))}` : OLIVE }); flow((t) => [200 + Math.sin(t * 6) * 5, lerp(Y, Y - 84, t)], now, { k: ramp(s, 1.6, 3), n: 9, sp: 0.4, c: '255,240,190' });
    },
    broken({ s, now }) {
      const Y = 226; plain(Y - 16); const q0 = ramp(s, 0.7, 2.6), q1 = ramp(s, 2, 4); olive(200, Y, 1, now, { skip: [0, 4] }); at(200, Y, 0, () => { stub(LIMBS[0], q0 > 0 ? 1 : 0); stub(LIMBS[4], q1 > 0 ? 1 : 0); }); // 两根枝从断口处折下来，落在地上，叶子慢慢发干
      loose(LIMBS[0], lerp(190, 158, q0), lerp(Y - 66, Y + 18, q0 * q0), lerp(0, -0.32, q0), { now, dry: ramp(s, 3, 5.6) }); loose(LIMBS[4], lerp(209, 246, q1), lerp(Y - 74, Y + 20, q1 * q1), lerp(0, 0.42, q1), { now, seed: 124, dry: ramp(s, 4.2, 6.2) });
    },
    graft({ s, now }) {
      sky(0.8); haze(200, 120, 210, 0.35); const k = ramp(s, 0.4, 2.6), w = cl((s - 2.6) / 1.8), f = ramp(s, 4.4, 7.6); olive(-60, 300, 1.5, now, {}); olive(500, 320, 1.4, now, {}); // 近看接口：老枝锯平劈开，野枝削成尖楔插进去，麻绳缠紧，树根的汁往上走
      at(196, 176, 0.12, () => {
        const sap = f > 0.02; haze(0, 40, 130, 0.6 * f); g.beginPath(); g.moveTo(-34, 2); g.bezierCurveTo(-30, 60, -46, 100, -40, 190); g.lineTo(44, 190); g.bezierCurveTo(38, 100, 40, 60, 34, 2); g.closePath(); fill('#54443a'); ink(CLAY, 1, 2.4); for (const [a, b, c] of [[-26, 14, 90], [-14, 60, 130], [16, 54, 120], [26, 16, 100]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a - 5, (b + c) / 2, a + 2, c); ink(CLAY, 0.55, 1.6); }
        ell(0, 2, 34, 9); fill('#d9b684'); ink(CLAY, 1, 1.8); for (const r of [0.7, 0.42]) { ell(0, 2, 34 * r, 9 * r); ink('140,98,62', 0.8, 1); } poly([[-11, 3], [11, 3], [1.5, 58], [-1.5, 58]], '#1a1214', '120,80,50', 1, 1.6); // 劈开的口子
        const lift = lerp(-64, 0, k); at(0, lift, lerp(0.16, 0, k), () => { const l = [0, -12, 4, -70, 34, -118, 12]; at(0, 0, 0, () => limb(l, { c: GENT, now, k: 1.15 + 0.15 * f, glow: 0.55 * f, wood: '#4a5a4e' })); limb([-2, -34, -40, -62, -72, -66, 6], { c: GENT, now, k: 1.1, seed: 60, glow: 0.45 * f, wood: '#4a5a4e', fruit: 0 }); poly([[-9, -16], [9, -16], [9, 4], [1.4, 54], [-1.4, 54], [-9, 4]], '#6d8068', GENT, 1, 1.8); poly([[-7.5, 2], [7.5, 2], [1, 50], [-1, 50]], '#e4d6a6', GENT, 0.9, 1); });
        if (k > 0.98) { g.beginPath(); g.moveTo(-34, 3); g.bezierCurveTo(-31, 30, -34, 50, -37, 70); g.lineTo(36, 70); g.bezierCurveTo(37, 50, 36, 30, 34, 3); g.quadraticCurveTo(0, 20, -34, 3); g.closePath(); fade(cl(w * 1.6), () => { fill('#54443a'); ink(CLAY, 1, 1.6); }); } for (let n = 0; n < 9; n++) { const q = cl(w * 9 - n); if (q <= 0) continue; const y = 14 + n * 6.2, W = 35 + (n > 4 ? (n - 4) * 0.4 : 0); g.beginPath(); g.moveTo(-W, y - 1); g.quadraticCurveTo(lerp(-W, 0, q), y + 9 * q, lerp(-W, W, q), y - 1); ink('70,46,28', 1, 6.4); g.beginPath(); g.moveTo(-W, y - 1); g.quadraticCurveTo(lerp(-W, 0, q), y + 9 * q, lerp(-W, W, q), y - 1); ink('214,178,118', 1, 4); }
        if (sap) { for (const e of [-16, 0, 16]) flow((t) => [e * (1 - t) + Math.sin(t * 6 + e) * 3 + t * t * 20, lerp(180, -90, t)], now, { k: f, n: 12, sp: 0.3, ph: e * 0.02, r: 2.6 }); }
      });
    },
    root({ s, now }) {
      const Y = 142, k = ramp(s, 0.5, 5); sky(1); g.fillStyle = '#17131f'; g.fillRect(L, Y, R - L, 400); seg(L, Y, R, Y, CLAY, 0.9, 1.6); for (let n = 0; n < 60; n++) { const [u, v] = DOTS[n]; ell(lerp(-130, 530, u), Y + 12 + v * 130, 2.4, 1.4); ink(CLAY, 0.3, 0.8); } // 地底下那一大片根，托着上头整棵树，也托着新接的那一小枝
      const Q = [[-34, 30, -150, 44], [-26, 60, -118, 96], [-12, 70, -60, 128], [2, 60, 8, 140], [14, 64, 70, 122], [26, 54, 122, 88], [34, 28, 158, 40]]; haze(200, Y + 60, 190, 0.75 * k); Q.forEach(([a, b, c, d], n) => { const f = (t) => { const u = 1 - t; return [200 + u * u * a * 0.3 + 2 * u * t * a * 1.6 + t * t * c, Y + 2 * u * t * b + t * t * d]; }; for (let m = 0; m < 14; m++) seg(...f(m / 14), ...f((m + 1) / 14), CLAY, 1, 13 * (1 - m / 15) + 2); for (let m = 0; m < 14; m++) seg(...f(m / 14), ...f((m + 1) / 14), `${Math.round(lerp(78, 224, k))},${Math.round(lerp(64, 176, k))},${Math.round(lerp(54, 92, k))}`, 1, 13 * (1 - m / 15)); for (const t of [0.5, 0.75]) { const [x, y] = f(t), e = n < 3 ? -1 : 1; seg(x, y, x + e * 16, y + 20, CLAY, 0.8, 2); seg(x, y, x - e * 6, y + 24, CLAY, 0.7, 1.6); } flow((t) => f(1 - t), now, { k, n: 5, sp: 0.28, ph: n * 0.17, c: '255,248,224', r: 2.3 }); });
      at(200, Y, 0, () => { g.scale(0.74, 0.74); LIMBS.forEach((l, n) => { if (n === 4) return; limb(l, { now, seed: n * 31 }); }); limb([9, -74, 40, -108, 72, -112, 6], { c: GENT, now, fruit: 0, glow: 0.7 * k }); trunk(0.3 * k); wrap(LIMBS[4]); });
    },
    proud({ s, now }) {
      const Y = 226, k = ramp(s, 0.4, 2.8), d = ramp(s, 3.6, 6); plain(Y - 16); olive(200, Y, 1, now, { skip: [0, 4] }); at(200, Y, 0, () => { stub(LIMBS[0]); at(9, -74, lerp(0.1, -0.24, k) + 0.3 * d, () => { g.scale(lerp(0.85, 1.12, k) - 0.16 * d, lerp(0.85, 1.12, k) - 0.16 * d); g.translate(-9, 74); limb(LIMBS[4], { c: GENT, now, fruit: 0, seed: 40, glow: 0.4 * (1 - d) }); }); wrap(LIMBS[4]); }); // 新枝翘得老高；树下还躺着落下来的那几根，和那把刀
      loose(LIMBS[0], 158, Y + 18, -0.32, { now, dry: 1 }); haze(296, 240, 46, 0.7 * d, RED); knife(286, 244, -0.1, 1.15);
    },
    both({ s, now }) {
      const Y = 226; plain(Y - 16); const k = ramp(s, 0.4, 3.4), c = ramp(s, 3.4, 6); { const q = g.createLinearGradient(-60, 0, 210, 0); q.addColorStop(0, `rgba(4,6,16,${0.75 * c})`); q.addColorStop(1, 'rgba(4,6,16,0)'); g.fillStyle = q; g.fillRect(L, -400, 210 - L, 1000); } haze(312, 70, 170, 0.9 * k); drops(k, now, { x0: 210, x1: 400, y1: 170, n: 26 }); // 同一棵树：一边是断口和地上的枯枝，一边是接上的枝子有光有露水
      olive(200, Y, 1, now, { skip: [0, 1, 4] }); at(200, Y, 0, () => { stub(LIMBS[0]); stub(LIMBS[1]); limb(LIMBS[4], { c: GENT, now, fruit: 1, seed: 40, glow: 0.8 * k }); wrap(LIMBS[4]); }); loose(LIMBS[0], 156, Y + 18, -0.32, { now, dry: 1 }); loose(LIMBS[1], 276, Y + 20, -0.52, { now, seed: 31, dry: 1 }, 0.9);
    },
    back({ s, now }) {
      const Y = 226; plain(Y - 16); const a = ramp(s, 0.6, 3), b = ramp(s, 2.2, 4.8), f = ramp(s, 4.6, 7.4); haze(200, 90, 230, 0.35 + 0.5 * f); drops(f, now, { x0: 80, x1: 330, y1: 150, n: 24 }); olive(200, Y, 1, now, { skip: [0, 1, 4], glow: 0.25 * f }); at(200, Y, 0, () => { limb(LIMBS[4], { c: GENT, now, seed: 40, glow: 0.3 * f }); wrap(LIMBS[4]); if (a < 1) stub(LIMBS[0]); if (b < 1) stub(LIMBS[1]); }); // 落在地上的枝子一根根被扶起来，接回自己的树，叶子又绿了
      loose(LIMBS[0], lerp(156, 190, a), lerp(Y + 18, Y - 66, a), lerp(-0.32, 0, a), { now, dry: 1 - ramp(s, 2.4, 4), glow: 0.5 * a * (1 - 0.4 * f) }); loose(LIMBS[1], lerp(276, 192, b), lerp(Y + 20, Y - 74, b), lerp(-0.52, 0, b), { now, seed: 31, dry: 1 - ramp(s, 4.2, 5.8), glow: 0.5 * b * (1 - 0.4 * f) }, lerp(0.9, 1, b)); at(200, Y, 0, () => { wrap(LIMBS[0], ramp(a, 0.96, 1)); wrap(LIMBS[1], ramp(b, 0.96, 1)); });
    },
    enter({ s, now }) {
      const H = 196; plain(H); const k = cl(s / 7.4); haze(200, 150, 170, 0.4 + 0.5 * k); box(L, H - 62, 162 - L, 62, '#1b2747', PALE, 1, 1.5); box(238, H - 62, R - 238, 62, '#1b2747', PALE, 1, 1.5); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(L, H - 62 + r * 12.4); g.lineTo(R, H - 62 + r * 12.4); } for (let n = 0; n < 40; n++) { g.moveTo(-140 + n * 17, H - 62 + (n % 2) * 12.4); g.lineTo(-140 + n * 17, H - 49.6 + (n % 2) * 12.4); } ink(PALE, 0.2, 0.9); K.arch(200, H + 2, 92, 104, { inside: 'rgba(255,214,140,0.95)' }); // 外族的人从四面八方来，一个接一个进门；门边有一群人还停着没动
      for (let n = 0; n < 26; n++) { const t = cl(k * 1.8 - n * 0.035), e = n % 2 ? 1 : -1, x0 = 200 + e * (150 + (n % 7) * 40), y0 = 224 + (n % 5) * 9, x = lerp(x0, 200, ease(t)), y = lerp(y0, H - 4, ease(cl(t * 1.1 - 0.1))); if (t < 0.98) light(x, y - walk(now + n, t > 0 && t < 1), lerp(6, 4.6, t), t > 0.82 ? WARM : GENT, 1 - ramp(t, 0.92, 0.98)); } haze(200, H - 20, 90, 0.7 * k); [[78, 214, 1], [100, 222, 2], [122, 214, 3], [58, 224, 4]].forEach(([x, y, t]) => { light(x, y, 6.4, LAMP, 0.55); });
    },
    zion({ s, now }) {
      const k = ramp(s, 0.4, 3.6); sky(1); poly([[L, 330], [L, 214], [40, 196], [150, 120], [208, 92], [330, 92], [400, 128], [500, 190], [R, 214], [R, 330]], '#18233f', PALE, 0.9, 1.6); haze(268, 66, 150, 0.95); for (const [x, w, h] of [[222, 26, 22], [250, 24, 30], [290, 26, 26], [316, 24, 20]]) house(x, 94, w, h, 1); box(204, 88, 130, 14, '#22305a', LAMP, 0.95, 1.2); light(268, 58, 11, GOLD, 1); // 光从锡安山上下来，走到他们中间；身上暗红的一层退掉了
      const f = (t) => [lerp(262, 112, t) + Math.sin(t * 7) * 20, lerp(100, 226, t)]; const P = []; for (let n = 0; n <= 30; n++) P.push(f(n / 30)); path(P); ink('70,76,110', 1, 6); for (let n = 0; n < 26 * k; n++) { const [x, y] = f(n / 26); ell(x + (n % 2) * 3, y, 2.4, 1.3); fill('rgba(255,226,158,1)'); } const [x, y] = f(k); haze(x, y - 8, 90, 0.95); light(x, y - 8, 11, GOLD, 1); [[62, 232, 0], [88, 246, 1], [138, 246, 2], [164, 234, 3], [40, 246, 4], [186, 248, 5]].forEach(([a, b, n]) => { const q = ramp(s, 3.4 + n * 0.4, 5.2 + n * 0.4); haze(a, b, 32, 0.75 * (1 - q), RED); if (q > 0) haze(a, b, 36, 0.8 * q); light(a, b, 6.6, '196,120,120', 1 - q); light(a, b, 6.9, WARM, q); });
    },
    keep({ s, now }) {
      const H = 222, k = cl(s / 7.2); g.fillStyle = '#16182c'; const day = (k * 3 + 0.5) % 1, v = k >= 1 ? 0 : Math.max(0, Math.sin(day * TAU)); sky(1 - 0.5 * v); dawn(0.4 * v); hills(H - 4, L, R, 0.8); ground(H, 0.4); for (const [x, w, h, t] of [[60, 90, 62, 0], [150, 64, 40, 0.34], [330, 84, 56, 0.66]]) tent(x, H - 2, w, h, 0.5 * (1 - ramp(k, t, t + 0.3))); // 从前给列祖的那一罐，人换了几代，草长了又枯，光还在里头，没有收回去
      haze(236, H - 30, 120, 0.9); turned(236, H + 18, 78, POTS.jar, { full: 1, ears: 0, glow: 0.9 }); for (let n = 0; n < 22; n++) { if (n > 6 && n < 14) continue; const x = 172 + n * 6.2 + (n % 3) * 3, h = (10 + (n % 4) * 7) * Math.abs(Math.sin(k * Math.PI * 1.5 + 0.2 + (n % 3) * 0.1)); g.beginPath(); g.moveTo(x, H + 24); g.quadraticCurveTo(x + 1, H + 24 - h * 0.6, x + 4 + Math.sin(now + n) * 1.5, H + 24 - h); ink(k > 0.66 ? OLIVE : '176,160,120', 0.9, 1.3); } for (let g1 = 0; g1 < 4; g1++) { const t = k * 4 - g1; if (t <= 0 || t > 1.4) { if (g1 === 3 && t > 0) crowd([[176, 244, 1], [304, 246, 2], [330, 238, 3]], now, { r: 6 }); continue; } const a = Math.sin(Math.PI * cl(t / 1.4)); if (g1 < 3) crowd([[172, 244, 1], [306, 244, 2]], now, { a, r: 6 }); }
    },
    cross({ s, now }) {
      const H = 206; plain(H); const k = ramp(s, 0.4, 3), j = ramp(s, 3.4, 6.6), A = [[34, 230], [64, 246], [96, 228], [126, 244]], B = [[272, 230], [302, 246], [334, 228], [366, 244]]; haze(70, 230, 120, 0.6 * (1 - k) + 0.7 * j); haze(320, 230, 120, 0.75 * k); // 光先从这一边过到那一边，再从那一边照回来，两边都亮
      const f = (t) => [lerp(116, 278, t), 226 - Math.sin(Math.PI * t) * 62], b = (t) => [lerp(278, 116, t), 236 - Math.sin(Math.PI * t) * 96]; flow(f, now, { k, n: 12, sp: 0.2, r: 2.4 }); flow(b, now, { k: j, n: 14, sp: 0.2, r: 2.4 }); [[20, 50, 40], [80, 48, 48], [-46, 52, 44]].forEach(([x, w, h]) => house(x, H, w, h, Math.max(1 - k, j))); [[300, 50, 36], [362, 48, 42], [430, 52, 38]].forEach(([x, w, h]) => tileHouse(x, H, w, h, k)); A.forEach(([x, y], n) => { const q = Math.max(1 - ramp(k, 0.1 * n, 0.5 + 0.1 * n), ramp(j, 0.3 + n * 0.1, 0.6 + n * 0.1)); light(x, y, 6.6, LAMP, 0.4 * (1 - q)); haze(x, y, 34, 0.7 * q); light(x, y, 6.8, WARM, q); }); B.forEach(([x, y], n) => { const q = ramp(k, 0.4 + n * 0.1, 0.7 + n * 0.1); light(x, y, 6.6, GENT, 0.5 * (1 - q)); haze(x, y, 34, 0.7 * q); light(x, y, 6.8, WARM, q); });
    },
    pen({ s, now }) {
      sky(1); hills(130, L, R, 0.6); ground(132, 0.3); const k = ramp(s, 2.6, 5.4); haze(200, 20, 240, 0.95 * k); // 一圈石墙把所有的人都关在里头，没有一个在外面；怜悯从上头落下来，也没有漏掉一个
      const E = (r, y0) => { ell(200, y0, 176 * r, 56 * r); }; E(1, 200); fill('#0c1226'); const P = [[96, 192, 0], [130, 214, 1], [152, 184, 0], [178, 222, 0], [198, 194, 1], [226, 214, 0], [246, 184, 1], [272, 206, 0], [302, 190, 1], [112, 220, 1], [286, 226, 0], [66, 204, 1], [334, 206, 0], [214, 176, 0], [172, 200, 1]]; const wall = (a0, a1, h, f, c) => { const A = [], B = [], C = (t, dy) => [200 + Math.cos(t) * 176, 200 + Math.sin(t) * 56 + dy]; for (let n = 0; n <= 40; n++) { const t = lerp(a0, a1, n / 40); A.push(C(t, 6)); B.push(C(t, -h - Math.sin(n * 2.3) * 1.6)); } poly([...A, ...B.reverse()], f, c, 1, 1.6); g.beginPath(); for (let r = 1; r < 4; r++) for (let n = 0; n < 40; n++) { const v = 6 - (r * (h + 6)) / 4; g.moveTo(...C(lerp(a0, a1, n / 40), v)); g.lineTo(...C(lerp(a0, a1, (n + 1) / 40), v)); } for (let r = 0; r < 4; r++) for (let n = 1; n < 20; n++) { const t = lerp(a0, a1, (n + (r % 2) * 0.5 + 0.12 * Math.sin(n * 5 + r)) / 20), v = 6 - (r * (h + 6)) / 4; g.moveTo(...C(t, v)); g.lineTo(...C(t, v - (h + 6) / 4)); } ink(c, 0.4, 1); }; wall(Math.PI, TAU, 26, '#1f2a4c', PALE); P.sort((a, b) => a[1] - b[1]).forEach(([x, y, c], n) => { const q = ramp(s, 3.2 + ((n * 7) % 15) * 0.17, 4.6 + ((n * 7) % 15) * 0.17); turn(x, y, q, 6.2, c ? GENT : LAMP, WARM); }); drops(k, now, { x0: 40, x1: 360, y1: 200, n: 46 }); wall(0, Math.PI, 22, '#2b3860', LAMP);
    },
    deep({ s, now }) {
      sky(1); const k = cl(s / 7.2); g.fillStyle = '#0d1730'; g.fillRect(L, 62, R - L, 500); water(0, 1, 0.04, 62); for (let n = 0; n < 7; n++) { const y = 104 + n * 26, q = ramp(k, n * 0.11, n * 0.11 + 0.24); const G = g.createLinearGradient(0, y, 0, y + 60); G.addColorStop(0, `rgba(${Math.round(lerp(40, 255, n / 6))},${Math.round(lerp(80, 214, n / 6))},${Math.round(lerp(130, 130, n / 6))},${0.34 * q})`); G.addColorStop(1, 'rgba(20,40,80,0)'); g.fillStyle = G; g.fillRect(L, y, R - L, 60); g.beginPath(); for (let x = L; x <= R; x += 16) { const v = y + Math.sin(x * 0.018 + n * 1.3 + now * 0.3) * 4; x === L ? g.moveTo(x, v) : g.lineTo(x, v); } ink(n > 3 ? GOLD : LAMP, 0.15 + 0.5 * q, 1.1); } K.voyage(200, 58, 0.62, now, 0.05); // 船上放一根测深的绳子，绳子放完了，底下还有一层一层的光
      const y = lerp(78, 214, ease(k)); seg(228, 58, 230, y, FAIR, 1, 1.6); for (let u = 74; u < y; u += 14) seg(227, u, 232, u, FAIR, 0.8, 1.4); poly([[225, y], [235, y], [238, y + 14], [222, y + 14]], '#5b6484', FAIR, 1, 1.3); haze(200, 330, 260, 0.95 * k); haze(230, y + 8, 34, 0.5); for (let n = 0; n < 40; n++) { const [u, v, z] = DOTS[n]; ell(lerp(-130, 530, u) + Math.sin(now * 0.4 + n) * 4, 214 + v * 60, 1.2 + z, 1.2 + z); fill(`rgba(255,226,158,${0.9 * k})`); }
    },
    trace({ s, now }) {
      sky(1); const k = ramp(s, 0.3, 3.6), d = ramp(s, 3.4, 6.6); g.fillStyle = '#0f1a36'; g.fillRect(L, 110, R - L, 400); water(0, 6, 0.03, 112); poly([[L, 330], [L, 226], [40, 214], [130, 212], [196, 224], [232, 250], [250, 330]], '#33303f', CLAY, 0.8, 1.4); // 他跟着脚印走到海边，脚印下了水就看不见了；只看见海面上一条光，通到看不清的地方
      for (let n = 0; n < 13; n++) { ell(-20 + n * 17, 240 - Math.sin((n / 13) * 2.6) * 10 + (n % 2) * 6, 4, 2); fill('rgba(255,226,158,0.95)'); } const x = lerp(-30, 176, k); haze(x, 236, 44, 0.4, LAMP); light(x, 236 - walk(now, k < 1), 7.4, LAMP, 1); haze(300, 100, 170, 0.9 * d); for (let n = 0; n < 20; n++) { const t = n / 19, w = lerp(30, 5, t) * (0.6 + 0.4 * Math.sin(now * 1.6 + n * 1.9)), yy = lerp(236, 114, t), xx = lerp(236, 306, t) + Math.sin(now * 0.7 + n) * 3; seg(xx - w, yy, xx + w, yy, GOLD, d * 0.95 * ramp(s, 3.2 + t * 2, 4 + t * 2), 2.2 - t); } 
    },
    repay({ s, now }) {
      const k = ramp(s, 0.4, 2.8), p = ramp(s, 3, 6.4); sky(1); poly([[L, 330], [L, 90], [30, 60], [96, 52], [150, 74], [176, 120], [190, 190], [210, 330]], '#1b2547', PALE, 0.95, 1.6); const F = (t) => [lerp(168, 214, t), lerp(96, 222, t * t)], P = []; for (let n = 0; n <= 20; n++) P.push(F(n / 20)); haze(196, 160, 110, 0.7); for (let m = 1; m < P.length; m++) seg(...P[m - 1], ...P[m], '190,140,70', 0.8, 12 + m * 1.1); for (const e of [-7, -2, 3, 8]) { path(P.map(([x, y], m) => [x + e * (0.6 + m * 0.05) + Math.sin(m * 1.4 + e + now * 2) * 1.2, y])); ink('255,232,176', 0.8, e === 3 ? 2 : 3.2); } for (const e of [-6, 0, 6]) flow((t) => { const [x, y] = F(t); return [x + e, y]; }, now, { n: 7, sp: 0.5, ph: e * 0.05, c: '255,250,230' }); // 山上的泉水一直流下来；他舀起一小杯倒回去，那杯里的本来就是从泉里来的
      ell(260, 262, 220, 44); fill('#7a6040'); ink('255,232,176', 1, 1.8); for (let n = 1; n < 5; n++) { const t = (((now * 0.2 + n / 5) % 1) + 1) % 1; ell(222, 238, 14 + t * 120, 3 + t * 22); ink('255,248,224', 0.8 * (1 - t), 1.3); } haze(260, 250, 210, 0.6); const cx = lerp(350, 324, k), cy = lerp(226, 178, k); at(cx, cy, -1.5 * ramp(s, 2.8, 4), () => turned(0, 12, 24, POTS.cook, { full: 1 - 0.8 * p })); if (p > 0) flow((t) => [lerp(cx - 14, cx - 26, t), lerp(cy + 6, 244, t * t)], now, { k: p, n: 8, sp: 0.7, r: 2 }); light(370, 208, 7.6, LAMP, 1); light(394, 220, 6, LAMP, 0.7);
    },
    all({ s, now }) {
      sky(1); const k = cl(s / 7), X = 200, Y = 118; haze(X, Y, 260, 0.95); light(X, Y, 22, GOLD, 1); rays(X, Y, 32, 58, now, 1, GOLD, 36); poly([[L, 330], [L, 220], [-60, 206], [40, 222], [150, 212], [280, 224], [400, 208], [520, 222], [R, 212], [R, 330]], '#121b36', PALE, 0.7, 1.4); // 星、山、树、房子、船、人，都从这一点光里出来，绕一圈，又回到它这里
      [[60, 206], [100, 208], [148, 234], [204, 236], [258, 232], [300, 200], [338, 196], [-40, 226], [440, 226]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, out = (t) => [lerp(X + e * 24, x, t) + e * Math.sin(Math.PI * t) * 30, lerp(Y, y, t) - Math.sin(Math.PI * t) * 26], home = (t) => [lerp(x, X + e * 14, t) - e * Math.sin(Math.PI * t) * 10, lerp(y, Y + 26, t) + Math.sin(Math.PI * t) * 8]; flow(out, now, { k: cl(k * 2.4), n: 8, sp: 0.16, ph: n * 0.13, r: 2.3 }); flow(home, now, { k: cl(k * 2 - 0.9), n: 8, sp: 0.16, ph: n * 0.17, r: 1.8, c: '255,248,224' }); haze(x, y, 40, 0.6 * cl(k * 2 - 0.6)); });
      house(54, 226, 34, 28, k); tileHouse(94, 228, 36, 24, k); olive(336, 226, 0.34, now, { fruit: 0 }); K.palm(300, 226, 30, 0.8); crowd([[130, 240, 1], [166, 236, 2], [204, 242, 3], [240, 237, 4], [276, 243, 5]], now, { c: WARM }); far(now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
