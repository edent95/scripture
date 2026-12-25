// 《利未记》第 5 章故事版的画面：四件容易放过的事；献不起羊的可以献两只鸟、一点面粉；赎愆祭（照数赔还，再加五分之一）。
// 光上罩着灰影 = 自己还不知道、或还没说出来的错。赔还：一样东西分成五份，再添一份（金色的就是多加的那五分之一）。
// 零件从第 1 章的 offering(K) 来。倒下的牲畜只画暗下去、侧躺着的样子。
import { GOLD, LAMP, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, SAND, STRAW } from './legacy/exodus-1.js';
import { SILVER } from './exodus-26.js';
import { offering } from './leviticus-1.js';

const RND = (() => { const r = seeded(3005); return Array.from({ length: 500 }, () => r()); })();

export const BEATS = [
  { at: '有人看见了，或者知道一件事', set: 'silent', dur: 7.5, p: { on: 1 } },
  { at: '像野兽、牲畜、爬虫的尸体', set: 'carcass', dur: 7, p: { on: 1 } },
  { at: '人身上的不洁净', set: 'touch', dur: 7, p: { on: 1 } },
  { at: '嘴里冒失发誓', set: 'swear', dur: 7, p: { on: 1 } },
  { at: '头一步是开口', set: 'confess', dur: 7, p: { on: 1 } },
  { at: '再带一只母绵羊羔', set: 'ewe', dur: 6.5, p: { on: 1 } },
  { at: '两只斑鸠或两只雏鸽', set: 'birds', dur: 7, p: { on: 1 } },
  { at: '弹洒在坛的侧壁上', set: 'side', dur: 7, p: { on: 1 } },
  { at: '十分之一伊法', set: 'flour', dur: 7, p: { on: 1 } },
  { at: '祭司抓满满一把', set: 'handful', dur: 7, p: { on: 1 } },
  { at: '带羊的，带鸟的，带面粉的', set: 'same', dur: 8, p: { on: 1 } },
  { at: '该归给耶和华的东西，他亏欠了', set: 'holy', dur: 7, p: { on: 1 } },
  { at: '那时候付钱是称银子', set: 'weigh', dur: 7.5, p: { on: 1 } },
  { at: '亏欠多少就还多少', set: 'fifth', dur: 7.5, p: { on: 1 } },
  { at: '他自己并不知道', set: 'unknown', dur: 7, p: { on: 1 } },
  { at: '他不认账', set: 'deny', dur: 7, p: { on: 1 } },
  { at: '又或是捡到别人丢的东西', set: 'lost', dur: 7, p: { on: 1 } },
  { at: '他先要把东西还回去', set: 'repay', dur: 8, p: { on: 1 } },
  { at: '然后才牵一只公绵羊来', set: 'then', dur: 7, p: { on: 1 } },
  { at: '他无论做了哪一件事', set: 'forgiven', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, seg, sky } = K, O = offering(K), { altar, bowl, cake, dove, earth, elder, fade, far, flour, giver, glow, goat, handful, longTent, mat, plate, pot, prints, pyre, ram, rope, shade, shape, sheep, silver, sons, tray, weave, wild } = O;
  const tents = (a = 0.6, y = 0) => { for (const [x, d] of [[-330, 4], [-220, 0], [-110, 4], [0, 0], [110, 4], [220, 0], [330, 4], [440, 0], [550, 4]]) longTent(x, 132 + d + y, 0.52, a); };
  /** 说出来的话：从 (x,y) 散到 (X,Y) 的光粒；q 说了几成 */
  const words = (x, y, X, Y, now, q, c = '232,238,255', n = 16) => { if (q <= 0) return; for (let m = 0; m < n; m++) { const t = (now * 0.3 + m / n) % 1; if (t > q) continue; light(lerp(x, X, t) + (RND[m] - 0.5) * 36 * t, lerp(y, Y, t) + (RND[m + 40] - 0.5) * 44 * t, 1.8, c, Math.sin(Math.PI * t) * 0.95); } };
  /** 天平：木架、横梁、两个盘；t 横梁斜多少（正 = 左重） */
  const scales = (x, y, k, t, left, right) => { shade(x, y + 2, 46 * k, 6 * k); for (const [c, w] of [['60,40,28', 8], ['176,120,74', 5.6]]) { seg(x, y, x, y - 104 * k, c, 1, w * k); seg(x - 26 * k, y, x + 26 * k, y, c, 1, w * k); } const E = (d) => [x + d * 74 * k, y - 104 * k - d * t * 15 * k]; const [a, b] = [E(-1), E(1)]; for (const [c, w] of [['60,40,28', 6.4], ['206,150,96', 4.2]]) seg(a[0], a[1], b[0], b[1], c, 1, w * k); ell(x, y - 104 * k, 4 * k, 4 * k); fill('#e8c79a'); for (const [[u, v], f] of [[a, left], [b, right]]) { const V = v + 58 * k; for (const e of [-1, 0, 1]) seg(u, v, u + e * 27 * k, V - (e ? 0 : 3) * k, STRAW, 0.8, 1); shape([[u - 30 * k, V], [u, V + 17 * k, u + 30 * k, V]]); g.closePath(); fill('#8a5230'); ink('255,190,130', 1, 1.3); f?.(u, V); } };
  /** 一块碎银子 */
  const bit = (x, y, k = 1, c = SILVER) => at(x, y, 0, () => { shape([[-9 * k, 3 * k], [-8 * k, -4 * k, 0, -5 * k], [9 * k, -5 * k, 9 * k, 1 * k], [6 * k, 6 * k, -9 * k, 3 * k]]); g.closePath(); fill(c === GOLD ? '#a87b2c' : '#7f8aa8'); ink(c, 1, 1.3); });
  /** 一只陶罐：寄存在人家那里的东西 */
  const jar = (x, y, k = 1, a = 1) => { shade(x, y + 2, 20 * k, 4 * k); pot(x, y, 40 * k, a); };
  return {
    silent: ({ s, now }) => { wild(120, 0.42, 4); tents(0.6); mat(200, 176, 88, 12); for (const [x, y] of [[158, 166], [186, 160], [214, 160], [242, 166]]) elder(x, y, 1, 6.6); const q = ramp(s, 0.4, 2.4), h = ramp(s, 2.6, 6); words(200, 170, 96, 232, now, q); words(200, 170, 306, 232, now, q); giver(296, 236, now, 6); giver(320, 246, now, 5.4); giver(270, 250, now, 5); words(300, 232, 212, 172, now, ramp(s, 2.6, 4.4), '196,216,255', 10); giver(92, 238, now, 11, h); },
    carcass: ({ s, now }) => { wild(114, 0.4, 7); tents(0.5, -8); const q = ramp(s, 0.2, 6.4), x = lerp(-20, 336, q), y = 214 + Math.sin(q * 5) * 6; shade(170, 252, 52, 6); g.save(); g.beginPath(); g.rect(60, 100, 240, 153); g.clip(); g.globalAlpha *= 0.66; at(164, 266, 0.3, () => goat(0, 0, 1.5, 0, { he: 0, c: '#4a4450' })); g.restore(); prints((t) => [lerp(-24, 336, t), 226 + Math.sin(t * 5) * 6], Math.min(q, 0.52), LAMP, 1.4, 0.05); if (q > 0.54) prints((t) => [lerp(-24, 336, t), 226 + Math.sin(t * 5) * 6], q, '104,96,114', 1.4, 0.05, 0.54); giver(x, y, now, 11, ramp(q, 0.5, 0.72)); },
    touch: ({ s, now }) => { sky(0.9); far(110, 0.5); earth(110, '#262138', SAND, 0.4); longTent(96, 214, 1.9, 0.5); longTent(338, 160, 0.8, 0.7); giver(96, 190, now, 9, 0.9); mat(96, 214, 34, 6); const q = ramp(s, 0.2, 2.6), b = ramp(s, 3.6, 6.4), x = b > 0 ? lerp(132, 306, b) : lerp(330, 132, q); prints((t) => [lerp(140, 314, t), 224], b, '104,96,114', 1.4, 0.07); giver(x, 210 - Math.sin((b || q) * Math.PI) * 8, now, 10, ramp(s, 2.2, 3.6) * 0.95); },
    swear: ({ s, now }) => { wild(116, 0.42, 5); tents(0.6); const q = ramp(s, 0.2, 1.4), b = ramp(s, 3.2, 6); giver(70, 216, now, 11, b); for (const [x, y, r] of [[316, 210, 6], [340, 224, 5.4], [296, 230, 5]]) giver(x, y, now, r); for (let m = 0; m < 34; m++) { const v = 0.6 + RND[m] * 0.7, d = cl((s - 0.2 - RND[m + 50] * 1.6) * v * 0.7); if (d <= 0) continue; const x = lerp(82, 160 + RND[m + 100] * 190, ease(d)), y = lerp(214, 120 + RND[m + 150] * 120, ease(d)); light(x, y + 26 * b * RND[m + 200], 2.4, '255,214,150', q * (1 - 0.72 * b)); } },
    confess: ({ s, now }) => { const q = ramp(s, 0.6, 6); O.gate(now, { x: 236, y: 146, k: 6.2, horizon: 96, light: 0.36 + 0.4 * q }); giver(112, 226, now, 13, 1 - q); words(118, 214, 214, 142, now, q, '255,246,224', 26); glow(112, 226, 90, 0.35 * q, CORE); },
    ewe: ({ s, now }) => { O.gate(now, { x: 230, y: 136, k: 5.8, horizon: 92, light: 0.4 }); const q = ramp(s, 0, 4.4), w = q < 0.985 ? s * 5 : 0, x = lerp(-150, 96, q); sheep(x, 252, 1.75, w); goat(x + 116, 252, 1.6, w + 1, { he: 0, c: '#8a6e60' }); giver(x + 192, 226, now, 9, 0.5); prints((t) => [lerp(-160, x, t), 262], q, STRAW, 1.1, 0.08); },
    birds: ({ s, now }) => { wild(112, 0.4, 5); tents(0.55, -4); const a = ramp(s, 0, 1.8), b = ramp(s, 2, 5.4); sheep(lerp(120, -120, b), 236, 1.5, b > 0 && b < 0.985 ? s * 5 : 0); const x = lerp(-90, 220, b); shade(x, 256, 80, 7); weave(x, 246, 2); dove(x - 42, 240, 0.95, 1, now); dove(x + 34, 240, 0.95, 1, now + 2, 'pigeon'); giver(lerp(180, 330, a), 200, now, 9, 0.5); },
    side: ({ s, now }) => { const a = ramp(s, 0.4, 2.6), b = ramp(s, 2.8, 6.2); wild(114, 0.26, 4); const V = pyre(206, 236, 29, now, { fire: lerp(0.6, 1, b), smoke: 230 * b, load: b > 0.05 ? 'bird' : 0, q: cl(b * 2) }); for (let m = 0; m < 9; m++) O.blood(...V(-1.6 + m * 0.4, -2.5, 1.9 - (m % 3) * 0.35), 3, cl(a * 9 - m)); for (let m = 0; m < 8; m++) O.blood(...V(-1.5 + m * 0.42, -2.8, 0), 2.6, cl(ramp(s, 1.8, 3.4) * 8 - m)); dove(lerp(330, 344, a), 246, 1.3, -1, now, 'pigeon'); sons([[lerp(60, 82, a), 176, 1.7], [48, 214]], now); giver(362, 200, now, 7, 0.4); },
    flour: ({ s, now }) => { wild(112, 0.38, 4); const a = ramp(s, 0.2, 2.2), b = ramp(s, 2.6, 5.6); shade(200, 250, 56, 7); flour(200, 228, 1.55, now, { oil: 0, inc: 0, full: a }); const o = lerp(96, 40, b), i = lerp(304, 364, b); fade(1 - 0.55 * b, () => { shade(o, 238, 18, 4); pot(o, 236, 40, 1); ell(o, 197, 7, 2.4); fill('#e0b84a'); shade(i, 238, 22, 4); bowl(i, 224, 0.42, 0.01); for (let m = 0; m < 15; m++) { ell(i - 13 + (m % 6) * 5 + RND[m] * 3, 223 - Math.floor(m / 6) * 3.6 - RND[m + 20] * 2, 2.6 + RND[m + 40], 2); fill('#e8dcc0'); ink('255,246,220', 0.8, 0.8); } }); giver(110, 176, now, 9, 0.5); },
    handful: ({ s, now }) => { wild(112, 0.26, 4); const a = ramp(s, 0.4, 3.2), b = ramp(s, 3.4, 6.4); pyre(250, 236, 26, now, { fire: lerp(0.55, 0.9, b), smoke: 200 * b, load: a > 0.96 ? 'plain' : 0, q: 1 }); shade(82, 252, 44, 6); flour(82, 238, 1.25, now, { oil: 0, inc: 0, scoop: cl(a * 3) }); const x = lerp(88, 256, a), y = lerp(212, 134, a) - Math.sin(a * Math.PI) * 44; if (a > 0.05 && a < 0.96) handful(x, y, 1.2, 1, 1); sons([[lerp(x - 6, 150, b), lerp(y - 18, 196, b), 1.7]], now); giver(356, 236, now, 7, 0.5 * (1 - b)); },
    same: ({ s, now }) => { const q = ramp(s, 2, 6.6); sky(1); K.dawn(0.14); far(130, 0.6); earth(130, '#262038', SAND, 0.5); glow(200, -10, 260, 0.6 * q, CORE); [['fat', 66], ['birds', 200], ['plain', 334]].forEach(([l, x], n) => { const a = ramp(s, 0.2 + n * 0.8, 1.6 + n * 0.8); fade(a, () => { pyre(x, 208, 13, now, { fire: 0.8, load: l, q: 1, smoke: 190 * q, thick: 0.6 }); if (n === 0) sheep(x - 16, 258, 0.95, 0); if (n === 1) { dove(x - 40, 256, 0.5, 1, now); dove(x - 2, 256, 0.5, 1, now + 2, 'pigeon'); } if (n === 2) flour(x - 16, 250, 0.66, now, { oil: 0, inc: 0 }); }); giver(x + 32, 240, now, 7.4, a * (1 - q)); glow(x + 32, 240, 44, 0.6 * q, CORE); }); },
    holy: ({ s, now }) => { O.gate(now, { x: 214, y: 134, k: 6, horizon: 92, light: 0.5 }); const q = ramp(s, 0.6, 3.6), b = ramp(s, 3.6, 6.2); tray(226, 220, 70); for (let m = 0; m < 5; m++) { const back = m > 2, x = 186 + m * 20, y = 212 - (m % 2) * 5, u = back ? b : 0; cake(lerp(x, 74 + (m - 3) * 24, u), lerp(y, 246, u) - Math.sin(u * Math.PI) * 36, 13); } for (let m = 3; m < 5; m++) { g.save(); g.setLineDash([3, 4]); ell(186 + m * 20, 212 - (m % 2) * 5, 13, 6); ink(LAMP, 0.7 * b, 1.2); g.restore(); } giver(lerp(330, 88, q), lerp(236, 212, q), now, 10, b); },
    weigh: ({ s, now }) => { wild(112, 0.38, 4); const q = ramp(s, 0.6, 5.6), t = lerp(1, 0, q) + Math.sin(now * 2) * 0.03; ram(66, 254, 1.7, 0); giver(116, 176, now, 8, 0.5); scales(268, 254, 1.2, t, (u, v) => { ell(u, v - 6, 15, 9); fill('#5a5f78'); ink('190,200,226', 1, 1.4); }, (u, v) => { for (let m = 0; m < 7; m++) { const a = cl(q * 8 - m); if (a > 0) bit(u - 16 + (m % 4) * 11 + (m > 3 ? 5 : 0), v - 3 - (m > 3 ? 9 : 0) - (1 - a) * 50, 0.86 * cl(a * 3)); } }); sons([[318, 226, 1.5]], now); },
    fifth: ({ s, now }) => { O.gate(now, { x: 226, y: 128, k: 5.4, horizon: 88, light: 0.4 }); mat(200, 232, 150, 18); for (let m = 0; m < 5; m++) { const a = ramp(s, 0.3 + m * 0.45, 1.4 + m * 0.45), x = 82 + m * 46; fade(a, () => silver(x, 236 - (1 - a) * 46, 6, 0.86)); } const b = ramp(s, 3.6, 5.6); glow(322, 230, 60, 0.75 * b, GOLD); fade(b, () => silver(322, 236 - (1 - b) * 70, 6, 0.86, GOLD)); giver(56, 186, now, 9, 0.7 * (1 - b)); sons([[352, 180, 1.6]], now); },
    unknown: ({ s, now }) => { wild(112, 0.34, 5); tents(0.55, -4); const q = ramp(s, 0.2, 2.4), b = ramp(s, 2.8, 6); giver(244, 208, now, 11, 0.95 * q); for (const [x, y, r] of [[324, 190, 5], [346, 200, 5], [30, 190, 5], [54, 200, 5]]) giver(x, y, now, r); const x = lerp(-100, 140, b); ram(x, 254, 1.9, b > 0 && b < 0.985 ? s * 5 : 0); rope([[x + 34, 214], [x + 42, 250, x + 78, 252]]); },
    deny: ({ s, now }) => { wild(118, 0.4, 0); longTent(280, 206, 1.7, 0.6); const a = ramp(s, 0.2, 2.2), b = ramp(s, 2.8, 4), c = ramp(s, 4, 6.4); jar(lerp(110, 262, a), lerp(240, 212, a) - Math.sin(a * Math.PI) * 14, 1.1); giver(lerp(80, 106, a) + 60 * c, 224, now, 9); if (b > 0) { shape([[232, 214], [238, 172, 282, 158], [326, 172, 332, 214]]); g.closePath(); g.save(); g.globalAlpha *= b * 0.74; fill('#33262c'); ink(STRAW, 0.6, 1.2); g.restore(); } giver(318, 230, now, 10, b); words(178, 220, 300, 226, now, c, '196,216,255', 12); },
    lost: ({ s, now }) => { wild(114, 0.42, 6); tents(0.5, -6); const q = ramp(s, 0.2, 2.4), b = ramp(s, 2.6, 6), x = lerp(-10, 176, q) + 130 * b; silver(lerp(196, x + 12, cl(b * 3)), lerp(248, 236, cl(b * 3)), 7, 0.86); glow(196, 244, 44, 0.6 * (1 - cl(b * 3)), CORE); giver(x, 214, now, 10, cl(b * 1.6)); prints((t) => [lerp(-10, 300, t), 258], lerp(q * 0.6, 1, b), LAMP, 1.2, 0.05); /* 丢东西的人回来找，来回走 */ const c = ramp(s, 3, 4); fade(c, () => { giver(110 + Math.sin(now * 0.9) * 34, 232 + Math.sin(now * 1.7) * 5, now, 7); }); },
    repay: ({ s, now }) => { wild(114, 0.44, 0); tents(0.6, -6); longTent(330, 176, 1.1, 1); const go = (n) => ramp(s, 0.4 + n * 0.55, 2.6 + n * 0.55); mat(286, 244, 84, 11); for (let m = 0; m < 5; m++) { const a = go(m), x = lerp(48 + m * 15, 226 + m * 24, a), y = lerp(248, 244, a) - Math.sin(a * Math.PI) * 44; silver(x, y, 4, 0.66); } const b = ramp(s, 4.6, 6.8); if (b > 0) { const x = lerp(80, 346, b), y = lerp(246, 244, b) - Math.sin(b * Math.PI) * 60; glow(x, y - 4, 40, 0.8 * b, GOLD); silver(x, y, 4, 0.66, GOLD); } giver(88, 206, now, 10, 1 - ramp(s, 3, 7) * 0.6); giver(296, 206, now, 9); },
    then: ({ s, now }) => { const V = O.gate(now, { x: 150, y: 142, k: 6, horizon: 94, light: 0.4, alt: 0 }); altar(V, 40, 5, now, { fire: 0.8, poles: 0 }); const q = ramp(s, 0.2, 5), x = lerp(-80, 176, q); prints((t) => [lerp(-100, 176, t), 262], q, STRAW, 1.2, 0.06); ram(x, 252, 1.9, q < 0.985 ? s * 4.5 : 0); rope([[x + 34, 212], [x + 42, 248, x + 76, 250]]); giver(x + 84, 214, now, 10, 0.5); giver(18, 192, now, 7); silver(20, 218, 6, 0.6); },
    forgiven: ({ s, now }) => plate('guilt', now, s),
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
