// 《利未记》第 21 章故事版的画面：祭司的条件。死人、婚姻、大祭司不出圣所、身上有残疾的后代：不可近坛，却照样吃圣物。
// 光色照全书：祭司 橙（亚伦、大祭司 大一点），妇人 淡粉，以色列人 蓝白，摩西 金加杖；死了 = 灭了只剩一圈。残疾不画：只画会幕的门和各人站的位置。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, RED, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { ROSE, landProps } from './leviticus-19.js';

const RND = (() => { const r = seeded(2121); return Array.from({ length: 700 }, () => r()); })();
export const BEATS = [
  { at: '为本族里死了的人', set: 'dead', dur: 7, p: { on: 1 } },
  { at: '最近的骨肉可以例外', set: 'kin', dur: 7, p: { on: 1 } },
  { at: '把头剃秃一块', set: 'razor', dur: 6.5, p: { on: 1 } },
  { at: '所以他们要圣洁', set: 'food', dur: 7, p: { on: 1 } },
  { at: '不可娶妓女', set: 'wed', dur: 7, p: { on: 1 } },
  { at: '祭司的女儿', set: 'girl', dur: 7, p: { on: 1 } },
  { at: '他头上倒过膏油', set: 'oil', dur: 7.5, p: { on: 1 } },
  { at: '任何死人那里他都不可去', set: 'far', dur: 7, p: { on: 1 } },
  { at: '他不可走出圣所', set: 'stay', dur: 7, p: { on: 1 } },
  { at: '本族中的处女为妻', set: 'bride', dur: 7, p: { on: 1 } },
  { at: '凡身上有残疾的', set: 'line', dur: 7, p: { on: 1 } },
  { at: '经文一样一样列出来', set: 'list', dur: 7.5, p: { on: 1 } },
  { at: '无论是至圣的还是圣的', set: 'eat', dur: 7.5, p: { on: 1 } },
  { at: '也不可走近坛', set: 'veil', dur: 7.5, p: { on: 1 } },
  { at: '摩西把这些话', set: 'told', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, seg, sky } = K, F = landProps(K);
  const { ash, cake, earth, fade, far, fire, flour, fold, folk, gate, glow, gone, inside, lamp, leg, loaf, longTent, mat, moses, oilHorn, one, prints, puffs, pyre, rows, say, shape, shrine, stick, stone, stream, tent, vest, view } = F;
  const night = (y = 118, warm = 0.12, c = '#262038') => { sky(1); K.dawn(warm); far(y, 0.7); earth(y, c, SAND, 0.5); };
  const out = (x, y, c, r, q, now) => { one(x, y, c, r, 1 - q, now); if (q > 0.02) gone(x, y, r * 0.8, q); };
  const pr = (x, y, now, r = 7.4, a = 1) => one(x, y, AARON, r, a, now);
  return {
    dead: ({ s, now }) => { night(116, 0.08); const V = view({ x: 52, y: 154, k: 4.4, ox: 15 }); shrine(V, now, { screen: 1 }); longTent(318, 170, 1.15, 0.35); const e = ramp(s, 0.2, 2), q = ramp(s, 1.2, 3.4), b = ramp(s, 4.4, 6.6); out(300, 206, LAMP, 7, e, now); [[352, 214, ROSE], [336, 236, LAMP], [272, 236, LAMP]].forEach(([x, y, c], n) => one(x, y, c, 5 - (n % 2), 1, now)); const x = lerp(lerp(116, 214, q), 150, b); prints((t) => [lerp(116, 206, t), 244], q, AARON, 1.2, 0.12); glow(110, 180, 110, 0.4 * b, CORE); pr(x, 218, now, 8); },
    kin: ({ s, now }) => { night(116, 0.12); longTent(210, 166, 1.5, 0.8); const e = ramp(s, 0.2, 1.6), q = ramp(s, 1.2, 4.6); [[112, 212, ROSE, 6.6], [140, 194, LAMP, 7], [262, 196, LAMP, 4.6], [288, 210, ROSE, 4.4], [312, 230, LAMP, 6.2], [92, 234, ROSE, 5.6]].forEach(([x, y, c, r]) => one(x, y, c, r, 1, now)); out(204, 214, LAMP, 7, e, now); fold(150, 254, 44, 3); prints((t) => [lerp(410, 246, t), lerp(262, 248, t)], q, AARON, 1.2, 0.07); pr(lerp(420, 240, q), lerp(238, 226, q), now, 8); glow(210, 212, 110, 0.4 * ramp(s, 4.6, 6.6), GOLD); },
    razor: ({ s, now }) => { inside(210); const q = ramp(s, 1.2, 4.2); mat(130, 240, 90, 20); at(lerp(120, 330, q), lerp(236, 262, q), 0.1 + q * 0.5, () => { shape([[-6, -4], [16, -16, 40, -6], [42, 4, 34, 7], [12, 6, -6, 4]]); g.closePath(); fill('#a8663c'); ink('255,206,160', 1, 1.4); shape([[36, 6], [14, 5, 0, 3]]); ink('255,240,220', 1, 1.6); seg(-6, 0, -34, 2, '70,46,30', 1, 8); seg(-6, 0, -34, 2, WOOD, 1, 5.4); }); fade(ramp(s, 3, 5), () => { fold(110, 244, 60, 3); }); lamp(306, 132, 1, now); pr(96, 172, now, 8); pr(136, 158, now, 6); glow(116, 180, 120, 0.4 * ramp(s, 4, 6.4), GOLD); },
    food: ({ s, now }) => { F.wild(114, 0.24, 4); const q = ramp(s, 0.2, 2.4), b = ramp(s, 2.6, 6.4); pyre(210, 236, 25, now, { fire: lerp(0.5, 1.2, b), smoke: 240 * b, thick: 0.9, load: 'bread', q }); pr(70, 210, now, 9); pr(94, 232, now, 6); pr(48, 236, now, 6); glow(70, 214, 100, 0.55 * b, GOLD); [[330, 230], [352, 212], [368, 238]].forEach(([x, y]) => one(x, y, LAMP, 5, 1, now)); },
    wed: ({ s, now }) => { night(118, 0.14); const q = ramp(s, 0.4, 4.2), w = ramp(s, 2.4, 6); longTent(116, 182, 1.6, 1); pr(98, 206, now, 8.6); one(lerp(226, 142, q), 210, ROSE, 7.4, 1, now); glow(118, 200, 110, 0.5 * ramp(s, 3.6, 6), GOLD); [[262, 204], [292, 224], [268, 246]].forEach(([x, y]) => { prints((t) => [lerp(x - 10, x + 90, t), y + 18], w, ROSE, 1, 0.12); one(lerp(x, x + 84, w), y, ROSE, 6.2, 0.8, now); }); },
    girl: ({ s, now }) => { night(120, 0.03); rows(126, 0.4, 0.5); const e = ramp(s, 2, 5), f = 1 - ramp(s, 3.6, 6.4); if (f > 0.03) fire(346, 196, 0.9, now, f); ash(346, 200, 26, 1); puffs(346, 184, 130, 13, now, 0.8, 12); out(226, 214, ROSE, 7.4, e, now); pr(104, 206, now, 8.6, 1 - 0.45 * e); F.stone(150, 252, 9, 1); },
    oil: ({ s, now }) => { inside(216); vest(270, 40, 0.98, now); const q = ramp(s, 0.2, 1.2), h = 1 - ramp(s, 5, 6); oilHorn(lerp(160, 106, q), lerp(90, 104, q), 0.9, q * h); if (q > 0.9 && h > 0.4) stream(104, 108, 92, 180, '255,222,120', 2.6, now); pr(92, 190, now, 11); glow(92, 190, 120, 0.65 * ramp(s, 1.8, 5), '255,222,120'); if (s > 2) for (let n = 0; n < 8; n++) { const t = (now * 0.4 + n / 8) % 1; ell(92 + (RND[n] - 0.5) * 34, 196 + t * 40, 1.8, 2.8); fill(`rgba(255,222,120,${0.9 * (1 - t)})`); } },
    far: ({ s, now }) => { night(112, 0.04); const q = ramp(s, 0.4, 3.4); tent(now, 110, 214, 11.6, 1); pr(150, 196, now, 9); longTent(318, 178, 1, 0.6 * (1 - q)); out(298, 204, LAMP, 6.6, q, now); out(344, 224, ROSE, 6.2, ramp(s, 1.6, 4.4), now); const w = ramp(s, 3.6, 6.4); [[250, 236, LAMP], [270, 254, ROSE], [368, 244, LAMP]].forEach(([x, y, c]) => one(lerp(x - 30, x, w), y, c, 4.6, 1, now)); },
    stay: ({ s, now }) => { night(108, 0.06); tent(now, 196, 232, 15.4, 1); const a = ramp(s, 0.2, 2), b = ramp(s, 2.6, 5), t = a - b; const x = lerp(230, 296, t), y = lerp(200, 230, t); pr(x, y, now, 10); glow(x, y, 80, 0.7 * b, '255,222,120'); seg(204, 238, 344, 238, GOLD, 0.35 + 0.6 * b, 2.6); if (b > 0) for (let n = 0; n < 9; n++) { const u = (now * 0.35 + n / 9) % 1; ell(x + Math.sin(n * 2.4) * 16, y - 8 + u * 28, 1.7, 2.6); fill(`rgba(255,230,140,${b * (1 - u)})`); } },
    bride: ({ s, now }) => { night(118, 0.16); const q = ramp(s, 0.3, 4.8); longTent(46, 166, 1, 0.8); longTent(324, 176, 1.3, 1); [[24, 184, LAMP, 7], [66, 188, ROSE, 6.6], [40, 206, LAMP, 4]].forEach(([x, y, c, r]) => one(x, y, c, r, 1, now)); prints((t) => [lerp(84, 262, t), lerp(224, 234, t)], q, ROSE, 1.2, 0.06); const x = lerp(88, 280, q), y = lerp(200, 208, q); one(x, y, ROSE, 7.4, 1, now); lamp(x - 22, y + 14, 0.62, now); pr(326, 200, now, 9.4); glow(306, 200, 120, 0.55 * ramp(s, 4, 6.4), GOLD); },
    line: ({ s, now }) => { gate(now, { x: 164, y: 146, k: 6.4, light: 0.2 }); const q = ramp(s, 0.4, 4); for (let n = 0; n < 13; n++) { const t = n / 12; stone(lerp(34, 372, t), 226 + Math.sin(n * 1.7) * 3, 6, n); } [[232, 184, 7.6], [260, 206, 6]].forEach(([x, y, r], n) => { pr(lerp(200 + n * 30, x, q), lerp(262, y, q), now, r); loaf(lerp(200 + n * 30, x, q) + 18, lerp(262, y, q) + 8, 7); }); [[92, 7], [134, 5.6], [316, 7]].forEach(([x, r], n) => { pr(lerp(x - 20 + n * 10, x, q), lerp(292, 252, q), now, r); }); stick(334, 272, 40 * q, 0.12, 3); },
    list: ({ s, now }) => { night(106, 0.08); tent(now, 206, 196, 11.4, 0.9); for (let n = 0; n < 15; n++) stone(lerp(10, 392, n / 14), 214 + Math.sin(n * 1.9) * 2.4, 5.6, n + 3); const P = [[52, 244, 6], [92, 262, 7.6], [130, 240, 5], [166, 264, 6.4], [206, 246, 7.6], [244, 264, 4.4], [280, 242, 6.6], [318, 260, 7], [354, 244, 5.6]]; P.forEach(([x, y, r], n) => { const a = ramp(s, 0.2 + n * 0.55, 1.5 + n * 0.55); if (a > 0) { pr(x, lerp(y + 40, y, a), now, r, a); if (n === 1 || n === 7) stick(x + 16, y + 18, 36 * a, -0.1, 2.8); } }); },
    eat: ({ s, now }) => { night(112, 0.2); const V = view({ x: 60, y: 146, k: 4, ox: 15 }); shrine(V, now, { screen: 1 }); mat(214, 226, 112, 27); loaf(166, 220, 15); cake(196, 232, 15); flour(236, 218, 0.62, now, { oil: 1 }); leg(280, 226, 0.7); [[118, 206, 8], [158, 190, 6], [214, 184, 7], [272, 188, 6], [320, 206, 7]].forEach(([x, y, r]) => pr(x, y, now, r)); [[136, 252, 6.6], [206, 266, 7], [286, 258, 5.6]].forEach(([x, y, r], n) => { const a = ramp(s, 0.4 + n * 0.7, 3 + n * 0.7); pr(lerp(x + (n - 1) * 150, x, a), lerp(300, y, a), now, r); if (n === 1) stick(lerp(224, 228, a), 288, 38, 0.1, 3); }); glow(212, 224, 170, 0.45 * ramp(s, 3.6, 6.6), GOLD); },
    veil: ({ s, now }) => { night(100, 0.06); const V = view({ x: 206, y: 212, k: 11.4, ox: 16, oy: 5, ax: 0.94, ay: 0.12, bx: 0.42, by: 0.34 }); shrine(V, now, { cut: 1, veil: 1, table: 1, lamps: 1, incense: 1 }); const q = ramp(s, 0.2, 2.8), b = ramp(s, 3.8, 6.4), p0 = V(33, 3, 1.6), p1 = V(21, 3, 1.6), x = lerp(p0[0], p1[0], q - b), y = lerp(p0[1], p1[1], q - b); pr(x, y, now, 8); },
    told: ({ s, now }) => { night(114, 0.16); rows(134, 0.6, 0.6); const q = ramp(s, 0.4, 6); moses(196, 170, 2); pr(248, 186, now, 9); [[276, 176], [296, 192], [272, 206], [306, 172]].forEach(([x, y]) => pr(x, y, now, 5.4)); say(196, 170, 0.2, now, GOLD, 0.8, 34, 14, 0.5); for (let n = 0; n < 60; n++) { const t = n * 2.4, r = Math.sqrt((n + 0.5) / 60), x = 190 + Math.cos(t) * 260 * r, y = 246 + Math.sin(t) * 26 * r, k = cl((q * 330 - Math.hypot(x - 196, y - 200)) / 60); folk(x, y, 1 - 0.7 * k, 3); light(x, y, 3.6, GOLD, k); } },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
