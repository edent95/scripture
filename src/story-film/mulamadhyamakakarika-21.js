// 《中论颂》第 21 品（观成坏品）的画面。零件照第 1 品的 mula。
// 生成 = 花开、灯点着；坏灭 = 花瓣落下、灯熄了冒烟。「存在的相续」（一生接一生）= 一排灯，前一盏点亮后一盏。
import { BODHI, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '先说结论', set: 'pair', dur: 7.5, p: {} },
  { at: '就好比没有出生却有死亡', set: 'nofirst', dur: 7, p: {} },
  { at: '从来没有不在的时候', set: 'tree', dur: 7.5, p: {} },
  { at: '出生和死亡不会在同一时间', set: 'once', dur: 6.5, p: {} },
  { at: '两样东西，不论在一起', set: 'either', dur: 8, p: {} },
  { at: '再看正在消尽的东西', set: 'crumble', dur: 7.5, p: {} },
  { at: '离开了事物，生成和坏灭就不存在', set: 'pots', dur: 7.5, p: {} },
  { at: '空的东西谈不上生成和坏灭；', set: 'wind', dur: 7, p: {} },
  { at: '说生成和坏灭是同一个', set: 'split', dur: 7.5, p: {} },
  { at: '明明看得见啊', set: 'haze', dur: 7.5, p: {} },
  { at: '不从自己生，不从别的生', set: 'four', dur: 8, p: {} },
  { at: '就会落入常见和断见', set: 'edges', dur: 8, p: {} },
  { at: '生起、消失的相续', set: 'chain', dur: 7.5, p: {} },
  { at: '消失的东西不再生', set: 'broken', dur: 7.5, p: {} },
  { at: '到涅槃的时候', set: 'ended', dur: 8, p: {} },
  { at: '这一生的最后一刻', set: 'join', dur: 8, p: {} },
  { at: '那就是一个正在灭', set: 'two', dur: 7, p: {} },
  { at: '说是同一个在同时灭', set: 'one', dur: 7, p: {} },
  { at: '三个时间里都找不到', set: 'times', dur: 8.5, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, seg, sky } = K;
  const M = mula(K), { T, fill, faint, lean, motes, smoke, lamp, breeze, bank, boulder, wheel, unlit, plain, road, who, ask, ans, pot, mango } = M, { veil, hills, flood, glow, flame, tree } = T;
  const petal = (r, c = '#c0708c') => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-r * 0.42, -r * 0.5, 0, -r); g.quadraticCurveTo(r * 0.42, -r * 0.5, 0, 0); g.closePath(); fill(c); ink('255,214,226', 1, M.dot ? 1.5 : 1); };
  /** 荷花：open 开了多少，left 还剩几瓣（0–1）；一瓣瓣落到水面 */
  const PET = [-3, 3, -2, 2, -1, 1, 0];
  const flower = (x, y, h, k, open, left = 1, c) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 6 * k, y - h / 2, x, y - h); ink(JADE, 1, M.dot ? 1.6 : 2.4 * k);
    PET.forEach((d, n) => { const f = cl((1 - left) * 7 - n), sx = Math.sign(d || 1); if (f < 1) at(x + sx * f * (20 + n * 6) * k + Math.sin(f * 7 + n) * 5 * f, y - h + f * (h - 2), d * 0.36 * open + f * sx * 1.3, () => petal(30 * k, c ?? (d % 2 ? '#e09ab2' : '#c0708c'))); else at(x + sx * (20 + n * 6) * k, y + 2 + (n % 3) * 5, sx * 1.45, () => petal(26 * k, c ?? '#c0708c')); });
    if (left < 0.99) { g.beginPath(); g.moveTo(x - 7 * k, y - h - 8 * k); g.lineTo(x + 7 * k, y - h - 8 * k); g.quadraticCurveTo(x + 4 * k, y - h, x, y - h + 3 * k); g.quadraticCurveTo(x - 4 * k, y - h, x - 7 * k, y - h - 8 * k); fill('#8a9a4a'); ink(JADE, 1, 1); } };
  const pad = (x, y, k) => { ell(x, y, 22 * k, 6 * k); fill('#2f6a4a'); ink(JADE, 0.9, 1); };
  const pond = (y = 170) => { sky(1); hills(y - 4); flood('#143050', y); for (let n = 0; n < 10; n++) { g.beginPath(); const v = y + 8 + n * 11 + n * n * 0.5; for (let x = L; x <= R; x += 10) g.lineTo(x, v + Math.sin(x * 0.03 + n * 1.3 + T.now * 0.8) * 2); ink(PALE, 0.42, 0.9); } };
  const lampRock = (x, y, k, lit) => { boulder(x, y, k, '#3e4460'); lamp(x - 4, y - 29 * k, k * 1.35, lit); };
  const wick = (x, y, k) => [x - 4 + 12.2 * k, y - 38.4 * k];
  const night = (y, c = '#22263a') => { sky(1); hills(y); flood(c, y); seg(L, y, R, y, PALE, 0.55, 1); for (let n = 0; n < 60; n++) { const v = RND[n + 60]; ell(lerp(L, R, RND[n]), y + 8 + v * v * 100, 1.6 + v * 2, 0.8 + v); K.fill('rgba(170,170,190,0.22)'); } };
  const shards = (x, y, a) => veil(a, () => { for (const [d, e, r, p] of [[-34, 2, -0.5, [[-12, 5], [-9, -9], [6, -12], [12, 4]]], [-8, 10, 0.3, [[-10, 6], [-2, -12], [11, 2]]], [18, 1, 0.7, [[-12, 6], [-8, -10], [8, -9], [13, 7]]], [40, 9, -0.2, [[-9, 5], [0, -10], [10, 5]]]]) at(x + d, y + e, r, () => { path(p); g.closePath(); fill('#8a5434'); ink(GOLD, 1, 1.1); }); });
  /** 一排灯，第 n 盏在 X[n] */
  const XS = Array.from({ length: 13 }, (_, n) => -340 + n * 90), rowLamp = (n, lit) => lampRock(XS[n], 238 + (n % 2) * 8, 1.05, lit), rowWick = (n) => wick(XS[n], 238 + (n % 2) * 8, 1.05);
  return M.stage({
    // 左边一朵开起来，右边一朵一瓣瓣落进水里
    pair: (t) => { pond(); const a = t(0.02, 0.5), b = t(0.3, 0.92); pad(146, 236, 1); pad(262, 232, 1); flower(114, 232, 74, 1.5, lerp(0.15, 1, a)); flower(290, 226, 74, 1.5, 1, 1 - 0.75 * b); },
    // 水面上早有落瓣，上头的花却从来没有：只有虚线
    nofirst: (t) => { pond(); const k = t(0.35, 0.8); pad(150, 230, 1.1); for (const [x, y, r, q] of [[168, 226, 1.4, 0], [214, 238, -1.2, 0.05], [246, 224, 1.7, 0.1], [190, 250, -1.6, 0.15], [282, 240, 1.2, 0.2]]) at(x + Math.sin(T.now * 0.6 + x) * 2, y, r, () => veil(t(q, q + 0.12), () => petal(38, '#c0708c'))); veil(k, () => faint(1, () => flower(214, 222, 92, 1.5, 1), 0.95)); },
    // 满树花正在开，同时已经在落
    tree: (t) => { plain(196); const k = t(0.03, 0.45); tree(200, 244, 1.75, { bloom: k }); for (let n = 0; n < 26; n++) { const v = (T.now * 0.1 + RND[n]) % 1, a = t(0.2, 0.5) * Math.min(1, v * 6), x = 200 + (RND[n + 30] - 0.5) * 170 + Math.sin(v * 6 + n) * 9; at(x, lerp(120, 250, v), v * 5 + n, () => veil(a, () => petal(11, '#e09ab2'))); } for (let n = 0; n < 24; n++) at(200 + (RND[n + 60] - 0.5) * 200, 242 + RND[n + 90] * 20, n, () => veil(t(0.2 + n * 0.028, 0.32 + n * 0.028), () => petal(11, '#c0708c'))); },
    // 一盏灯，点着和熄灭要它同时有：火苗和烟都只剩虚线
    once: (t) => { night(186); boulder(200, 256, 2, '#3e4460'); const k = t(0.35, 0.75), q = 0.5 + 0.5 * Math.sin(T.now * 9); lamp(194, 198, 2.9, 0); veil(1 - k, () => { glow(220, 170, 90, GOLD, 0.4 * q); flame(220, 178, 52, q, GOLD); smoke(220, 160, 90, 1 - q); }); unlit(220, 178, 60, k); veil(k, () => { g.setLineDash([2, 4]); for (const d of [-9, 0, 9]) { g.beginPath(); for (let v = 0; v <= 1; v += 0.05) g.lineTo(220 + d * (0.3 + v * 1.4) + Math.sin(v * 5) * 7 * v, 108 - v * 74); ink(PALE, 0.95, 1.5); } g.setLineDash([]); }); },
    // 一朵正开的、一朵正落的：拉开，两朵都虚；并到一处，两朵还是虚
    either: (t) => { pond(); const a = t(0.05, 0.35), b = t(0.5, 0.85), d = lerp(lerp(58, 122, a), 34, b), k = t(0.2, 0.42); faint(k, () => flower(200 - d, 234, 82, 1.35, 0.55), 1); faint(k, () => flower(200 + d, 230, 82, 1.35, 1, 0.5), 1); lean(200 - d + 14, 150, 200 + d - 14, 150, (1 - k) * 0.9, 12, 14); },
    // 溪里的泥块一点点化掉；旁边的石头一点不变
    crumble: (t) => { pond(150); const k = t(0.05, 0.85), s = lerp(2.6, 1.15, k); for (let n = 0; n < 40; n++) { const v = (T.now * 0.16 + RND[n]) % 1; ell(120 + v * 90 + (RND[n + 40] - 0.5) * 26, 216 + (RND[n + 80] - 0.5) * 34 + v * 12, 2 + v * 3, 1.4 + v); K.fill(`rgba(176,112,70,${0.75 * (1 - v) * Math.min(1, k * 4) * (1 - 0.4 * k)})`); } at(112, 218, 0, () => M.clod(s)); boulder(304, 246, 1.75); for (const [x, w] of [[112, 34 * s / 2], [304, 74]]) { g.beginPath(); g.ellipse(x, 242, w + 6, 7, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.7, 1.2); } },
    // 泥团、做好的罐子、碎片。罐子一虚，做成和打碎也跟着虚
    pots: (t) => { night(186, '#2a2a30'); const k = t(0.25, 0.5), m = t(0.55, 0.9); faint(m, () => { wheel(76, 236, 0.95, 0, 0.25); }, 1); faint(k, () => pot(200, 248, 96), 1); faint(m, () => shards(322, 236, 1), 1); lean(100, 212, 172, 200, 1 - k, 10, 14); lean(228, 200, 306, 224, 1 - k, 10, 14); },
    // 风吹过来：左边只有轮廓的花，右边石头一样的花，都不开也不落；中间的草在弯
    wind: (t) => { plain(196); const a = Math.max(0.35, Math.sin(Math.PI * t(0.02, 0.98))); const z = t(0.08, 0.35); faint(z, () => flower(108, 246, 96, 1.7, 0.7), 1); flower(292, 246, 96, 1.7, 0.7); veil(z, () => { flower(292, 246, 96, 1.7, 0.7, 1, '#5a5e7e'); for (const [x, y, u, v] of [[280, 130, 286, 142], [298, 122, 294, 136], [306, 138, 300, 146]]) seg(x, y, u, v, '30,34,54', 0.9, 1.2); }); for (let n = 0; n < 60; n++) { const x = L + n * 21, d = (9 + 5 * Math.sin(T.now * 3 + n)) * a; g.beginPath(); g.moveTo(x, 262 - (n % 3) * 6); g.quadraticCurveTo(x + 2, 250 - (n % 3) * 6, x + d, 242 - (n % 3) * 6); ink(JADE, 0.85, 1.3); } for (const [x, y] of [[80, 90], [210, 130], [330, 70], [-140, 100], [500, 110]]) breeze(x, y, 90, a); },
    // 同一朵又开又落，叠在一起分不清；分成两朵，一朵只会开、一朵只会落，中间隔着水
    split: (t) => { pond(); const a = 1 - t(0.42, 0.55), b = t(0.5, 0.7); veil(a, () => { flower(200, 236, 92, 1.7, 0.2 + 0.8 * t(0, 0.35)); faint(1, () => flower(200, 236, 92, 1.7, 1, 1 - 0.8 * t(0.05, 0.4)), 1); }); veil(b, () => { const d = 96 + 26 * t(0.6, 0.95); faint(t(0.75, 0.95), () => flower(200 - d, 236, 76, 1.4, 0.15), 1); faint(t(0.75, 0.95), () => { for (const [x, y, r] of [[-20, 0, -1.4], [6, 10, 1.3], [28, -2, 1.6], [-2, -8, -1.1]]) at(200 + d + x, 238 + y, r, () => petal(34, '#c0708c')); }, 1); }); },
    // 岸上的人看着花开花落；雾漫过来，看不分明。青光问，橙光答
    haze: (t) => { pond(150); for (const [x, y, h, k, n] of [[196, 206, 62, 1.1, 0], [264, 226, 72, 1.3, 1], [334, 204, 60, 1.1, 2], [470, 214, 66, 1.2, 3], [600, 222, 70, 1.2, 4], [-160, 210, 64, 1.2, 5]]) { const v = cl(t(0, 0.6) * 1.4 - 0.1 * (n % 3)); flower(x, y, h, k, 0.2 + 0.8 * cl(v * 2), 1 - 0.55 * cl(v * 2 - 1)); } const m = t(0.4, 0.9); for (let n = 0; n < 16; n++) { const x = lerp(L, R, n / 15) + Math.sin(T.now * 0.3 + n) * 16; g.save(); g.translate(x, 176 + (n % 4) * 14); g.scale(1, 0.24); glow(0, 0, 92, '196,208,232', 0.62 * m); g.restore(); } bank([[L, 236], [40, 226], [120, 236], [150, 300]], '#1b2a2c'); ask(52, 238); ans(100, 252, t(0.35, 0.5)); },
    // 实的罐、虚的罐，两两相对：哪一对都连不起来，中间只有断掉的金点
    four: (t) => { night(110); const Q = [[62, 148, 0, 0], [262, 148, 0, 1], [62, 236, 1, 1], [262, 236, 1, 0]]; Q.forEach(([x, y, p, q], n) => { const a = t(0.02 + n * 0.21, 0.12 + n * 0.21), c = t(0.12 + n * 0.21, 0.22 + n * 0.21); veil(a, () => { faint(p, () => mango(x, y, 21), 1); faint(q, () => mango(x + 84, y, 21), 1); }); const z = a * (1 - 0.5 * c); for (let u = 0; u < 5; u++) for (const e of [0, 1]) { const v = 0.05 + u * 0.07; ell(lerp(x + 26, x + 58, e ? 1 - v : v), y - 2 + c * (u - 1) * (u - 1) * 1.6, 1.8, 1.8); K.fill(`rgba(${GOLD},${z})`); } }); },
    // 一条窄堤，走的人往左偏：石头似的灯，永远一个样；往右偏：灯灭了，什么也不剩
    edges: (t) => { sky(1); hills(150); flood('#143050', 154); g.beginPath(); g.moveTo(184, 154); g.quadraticCurveTo(186, 220, 150, 320); g.lineTo(250, 320); g.quadraticCurveTo(214, 220, 216, 154); g.closePath(); K.fill('#5a4736'); ink(OCHRE, 0.9, 1.3); for (let n = 0; n < 7; n++) { const u = n / 7, X = 200 + Math.sin(n * 1.9) * 7; seg(X - 12 - u * 12, 164 + n * n * 2.6, X - 6 - u * 6, 165 + n * n * 2.6, JADE, 0.7, 1.1); ell(X + 6 + u * 10, 170 + n * n * 2.5, 3 + u * 3, 1.4 + u); K.fill('rgba(30,20,16,0.7)'); } for (let n = 0; n < 9; n++) { ell(-60 + n * 70 + (n % 2) * 14, 190 + (n % 4) * 24, 24, 2); ink(PALE, 0.3, 0.8); }
      boulder(84, 230, 1.35, '#3e4460'); lamp(80, 192, 1.9, 0); g.beginPath(); g.moveTo(97, 178); g.bezierCurveTo(80, 164, 94, 150, 97, 134); g.bezierCurveTo(102, 150, 114, 164, 97, 178); K.fill('#d8b878'); ink('255,246,220', 1, 1.6); glow(97, 160, 54, GOLD, 0.4); boulder(316, 230, 1.35, '#3e4460'); const off = t(0.55, 0.75); lamp(312, 192, 1.9, 1 - off); smoke(329, 176, 70, off * (1 - t(0.88, 1))); unlit(329, 178, 44, off);
      const w = t(0.05, 0.3), v = t(0.4, 0.65), e = t(0.82, 1), x = 200 - 44 * w + 92 * v - 48 * e; who(x, 208, 1, 7); },
    // 一排灯，火一盏一盏传过去
    chain: (t) => { night(176); moon(330, 54, 1); const u = 2 + t(0, 0.95) * 7.5; XS.forEach((_, n) => rowLamp(n, cl(u - n + 0.5) * (1 - 0.45 * cl(u - n - 1.5)))); for (let n = 0; n < 12; n++) { const v = u - n - 0.5, [x0, y0] = rowWick(n), [x1, y1] = rowWick(n + 1); lean(x0, y0 - 10, x1, y1 - 10, cl(v), 7, 18); } ask(36, 268); },
    // 中间一盏灭了：后面的火没有来处，一盏盏只剩虚线
    broken: (t) => { night(176); moon(330, 54, 1); const off = t(0.12, 0.3); XS.forEach((_, n) => { const k = t(0.3 + (n - 6) * 0.08, 0.42 + (n - 6) * 0.08); if (n < 6) rowLamp(n, 0.6); else { rowLamp(n, n === 6 ? 1 - off : 0.9 * (1 - k)); const [x, y] = rowWick(n); if (n === 6) smoke(x, y, 60, off); else unlit(x, y, 30, k); } }); for (let n = 0; n < 12; n++) { const [x0, y0] = rowWick(n), [x1, y1] = rowWick(n + 1); lean(x0, y0 - 10, x1, y1 - 10, n < 5 ? 0.9 : 1 - off, 7, 18); } ans(36, 268); },
    // 灯一盏盏都灭了，烟也散了：对方就落进「什么都没了」那一头。月光、水、山都还在
    ended: (t) => { sky(1); hills(150); flood('#143050', 154); moon(326, 62, 1); for (let n = 0; n < 15; n++) { const w = (6 + RND[n] * 12) * (0.7 + 0.3 * Math.sin(T.now + n * 2)), c = 326 + Math.sin(n * 2.3) * 5; seg(c - w, 162 + n * 3.4, c + w, 162 + n * 3.4, GOLD, 0.55 - n * 0.03, 1); }; bank([[L, 214], [60, 206], [200, 214], [330, 208], [R, 216]], '#22263a'); [40, 120, 200, 280, 360, -50, -140, 460, 560].forEach((x, n) => { const o = t(0.05 + (n % 5) * 0.13, 0.17 + (n % 5) * 0.13); lampRock(x, 246 + (n % 2) * 6, 1.05, 1 - o); const [a, b] = wick(x, 246 + (n % 2) * 6, 1.05); smoke(a, b, 60, o * (1 - t(0.3 + (n % 5) * 0.12, 0.5 + (n % 5) * 0.12))); }); },
    // 左：前一盏灭了，隔着一道水，后一盏接不上；右：前一盏还亮着，后一盏也亮了，成了两盏
    join: (t) => { night(166); g.beginPath(); g.moveTo(190, 166); g.bezierCurveTo(172, 200, 206, 236, 168, 310); g.lineTo(214, 310); g.bezierCurveTo(234, 240, 198, 204, 206, 166); g.closePath(); K.fill('#1c4468'); ink(LAMP, 0.8, 1); for (let n = 0; n < 7; n++) seg(196 + (n % 2) * 3, 182 + n * 17, 203 + (n % 3) * 2, 183 + n * 17, LAMP, 0.6, 0.9); const off = t(0.05, 0.2), gh = t(0.25, 0.42), b = t(0.55, 0.75); lampRock(52, 236, 1.15, 1 - off); lampRock(140, 236, 1.15, 0); const [x0, y0] = wick(52, 236, 1.15), [x1, y1] = wick(140, 236, 1.15); smoke(x0, y0, 66, off); unlit(x1, y1, 38, gh); lampRock(262, 236, 1.15, 1); lampRock(350, 236, 1.15, b); },
    // 一盏慢慢暗下去，另一盏慢慢亮起来：明明是两盏
    two: (t) => { sky(1); hills(166); flood('#143050', 170); for (let n = 0; n < 9; n++) { ell(-100 + n * 80, 184 + (n % 4) * 9, 30, 2); ink(PALE, 0.35, 0.9); } bank([[L, 236], [40, 214], [130, 212], [166, 300]], '#22263a'); bank([[234, 300], [270, 212], [360, 214], [R, 230]], '#22263a'); const k = t(0.08, 0.7), a = lerp(1, 0.16, k), b = lerp(0.05, 1, k); lampRock(98, 250, 1.6, a); lampRock(304, 250, 1.6, b); const [x0, y0] = wick(98, 250, 1.6); smoke(x0, y0 - 14, 60, 0.7 * k); },
    // 一盏灯里，一半的火往下灭，一半往上长：同一处又死又生，灯自己也跟着虚了
    one: (t) => { night(186); boulder(200, 258, 1.9, '#3e4460'); const k = t(0.5, 0.88); faint(k, () => lamp(194, 204, 3, 0), 1); const a = t(0.05, 0.45); veil(1 - k, () => { glow(204, 170, 100, GOLD, 0.35); flame(180, 188, lerp(58, 14, a), 1, FIRE); flame(222, 186, lerp(10, 58, a), 1, GOLD); smoke(180, 170, 70, a); }); unlit(180, 188, 26, k); unlit(222, 186, 58, k); motes(200, 180, 40, 60, k, 24); },
    // 路上三盏灯：过去、现在、未来，都是虚的；远处人家的灯火照样一盏接一盏
    times: (t) => { plain(166); for (let n = 0; n < 34; n++) { const x = L + ((n / 5) | 0) * 175 + 60 + RND[n] * 70, y = 158 + RND[n + 40] * 14, h = n % 5 === 0; if (h) T.hut(x, 172, 0.55, 0.95, 0.5); const a = cl(t(0.35, 0.9) * 2.2 - RND[n + 80]); glow(x, y, 12, GOLD, 0.6 * a); ell(x, y, 1.6, 1.6); K.fill(`rgba(${BODHI},${a})`); } road(226, 26); const k = [t(0.05, 0.2), t(0.22, 0.4), t(0.42, 0.58)]; [70, 200, 330].forEach((x, n) => { faint(k[n], () => { boulder(x, 238, 1.15, '#3e4460'); lamp(x - 4, 204, 1.6, 0); }, 1); const [a, b] = [x + 10, 194]; if (k[n] < 1) { glow(a, b - 10, 50, GOLD, 0.4 * (1 - k[n])); flame(a, b, 32, 1 - k[n], GOLD); } unlit(a, b, 34, k[n]); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
