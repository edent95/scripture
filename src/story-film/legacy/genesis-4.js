// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 4 章故事版的画面：该隐和亚伯、两份供物、罪趴在门口、田野里、记号、该隐的后代、塞特。
// 光的说法照第 2、3 章：上帝 = 没有轮廓的金光；亚当 金带光圈，夏娃 桃色；该隐 = 橙金，发怒时变红；亚伯 = 很淡的金。
// 杀人只画一点光灭了、剩一个空圈，不画伤口和血；血从地里呼喊 = 地里升起来的光和声音。罪照经文的比方画成伏在门口的黑影子。
// 记号是什么样子经文没说，只画一团光落在他身上。琴和笛照古代近东的样子（不对称的里拉琴、双管笛），不画音符。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { LEAF, RED, WOODC } from '../genesis-kit.js';
import { CLAY, EVE, crackle, eden } from './genesis-2.js';
import { fall } from './genesis-3.js';

export const BEATS = [
  { at: '得了一个男人', set: 'birth', dur: 6.5, p: { a: 1 } },
  { at: '该隐的弟弟亚伯', set: 'birth', dur: 6, p: { a: 1, b: 1 } },
  { at: '亚伯是放羊的', set: 'work', dur: 7, p: { on: 1 } },
  { at: '拿土地的出产', set: 'offer', dur: 6.5, p: { cain: 1 } },
  { at: '头生的羊', set: 'offer', dur: 6.5, p: { cain: 1, abel: 1, zoom: 1.8, zx: 306, zy: 215 } },
  { at: '没有看中该隐', set: 'offer', dur: 7, p: { cain: 1, abel: 1, favor: 1 } },
  { at: '该隐非常生气', set: 'offer', dur: 6.5, p: { cain: 1, abel: 1, favor: 1, mad: 1, zoom: 1.8, zx: 96, zy: 222 } },
  { at: '不就可以抬起头来吗', set: 'lift', dur: 6.5, p: { on: 1 } },
  { at: '罪就趴在门口', set: 'door', dur: 7, p: { on: 1 } },
  { at: '对弟弟亚伯说了话', set: 'field', dur: 6, p: { talk: 1 } },
  { at: '该隐起来扑向亚伯', set: 'field', dur: 7, p: { talk: 1, strike: 1 } },
  { at: '难道我是看守我弟弟的人', set: 'where', dur: 7, p: { on: 1 } },
  { at: '从土地里向我呼喊', set: 'cry', dur: 7, p: { on: 1 } },
  { at: '不会再把它的力气给你', set: 'barren', dur: 7, p: { on: 1 } },
  { at: '你要在地上流离漂泊', set: 'wander', dur: 7, p: { on: 1 } },
  { at: '凡遇见我的都会杀我', set: 'fear', dur: 6.5, p: { fear: 1 } },
  { at: '凡杀该隐的，要受', set: 'fear', dur: 7, p: { fear: 1, seven: 1 } },
  { at: '立了一个记号', set: 'fear', dur: 7, p: { fear: 1, seven: 0, sign: 1 } },
  { at: '离开耶和华的面前', set: 'nod', dur: 7, p: { on: 1 } },
  { at: '他建了一座城', set: 'city', dur: 7.5, p: { on: 1 } },
  { at: '娶了两个妻子', set: 'line', dur: 7.5, p: { on: 1 } },
  { at: '住帐棚、养牲畜', set: 'tents', dur: 7, p: { on: 1 } },
  { at: '一切弹琴吹笛的人', set: 'music', dur: 7, p: { on: 1 } },
  { at: '打造各种铜器铁器', set: 'forge', dur: 7.5, p: { on: 1 } },
  { at: '因为他伤了我', set: 'boast', dur: 7, p: { on: 1 } },
  { at: '就要受七十七倍', set: 'count', dur: 7.5, p: { on: 1 } },
  { at: '代替亚伯', set: 'seth', dur: 6.5, p: { on: 1 } },
  { at: '开始呼求耶和华的名', set: 'call', dur: 7.5, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  birth: { a: 0, b: 0 }, work: { on: 0 }, offer: { cain: 0, abel: 0, favor: 0, mad: 0, ...FULL }, lift: { on: 0 }, door: { on: 0 }, field: { talk: 0, strike: 0 }, where: { on: 0 }, cry: { on: 0 }, barren: { on: 0 }, wander: { on: 0 },
  fear: { fear: 0, seven: 0, sign: 0 }, nod: { on: 0 }, city: { on: 0 }, line: { on: 0 }, tents: { on: 0 }, music: { on: 0 }, forge: { on: 0 }, boast: { on: 0 }, count: { on: 0 }, seth: { on: 0 }, call: { on: 0 },
};

export const CAIN = '246,158,84', ABEL = '255,240,206';
const CLODS = crackle(77, 40, 170, 292);
const STALKS = (() => { const q = seeded(515), out = []; for (let n = 0; n < 230; n++) out.push([L + q() * (R - L), q(), q() * 9]); return out.sort((a, b) => a[1] - b[1]); })();
const FOLK = (() => { const q = seeded(66), out = []; for (let n = 0; n < 900 && out.length < 52; n++) { const x = L + q() * (R - L), u = q(); if (out.some((o) => Math.hypot(o[0] - x, (o[1] - u) * 90) < 34)) continue; out.push([x, u, q()]); } return out; })();
// 城：一座座平顶的泥砖房 [x, 宽, 高]
const TOWN = [[92, 50, 14], [140, 40, 26], [180, 48, 17], [224, 42, 30], [266, 50, 20], [306, 36, 12], [334, 36, 23]];
const HUNTERS = [[52, 150], [128, 118], [272, 116], [350, 152], [374, 226], [26, 232], [96, 272], [316, 274], [-70, 180], [480, 190], [-160, 240], [580, 236]];

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, jar, light, path, rage, ring, seg, sky, voice } = K;
  const E = eden(K), { air, cracks, garden, glory, ground, haze, him, hut, ox, plant, see, shape, she, sheep, steps, veil } = E, { bramble } = fall(K);
  const cain = (x, y, now, a = 1, r = 6.4, mad = 0) => { haze(x, y, r * 6, r * 5, 0.8 * a, mad > 0.5 ? RED : CAIN); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), CAIN, a * (1 - mad)); light(x, y, r, RED, a * mad); ring(x, y, r * 2, mad > 0.5 ? RED : CAIN, 0.8 * a, 1.2); };
  const abel = (x, y, now, a = 1, r = 5.8) => { haze(x, y, r * 6, r * 5, 0.8 * a, ABEL); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), ABEL, a); ring(x, y, r * 2, ABEL, 0.7 * a, 1.1); };
  /** 灭了的光：一个空圈 */
  const gone = (x, y, r, a = 1) => { ell(x, y, r, r); fill(`rgba(10,14,28,${0.8 * a})`); ring(x, y, r, PALE, a, 1.7); };
  const stone = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-44, 2], [-48, -12, -36, -19], [-10, -25, 24, -22], [46, -20, 45, -4], [44, 6, 0, 6], [-40, 7, -44, 2]]); g.closePath(); fill('#3f4664'); ink(PALE, 1, 1.4); shape([[-36, -19], [-4, -12, 40, -16]]); ink(PALE, 0.7, 1); for (const [a, b] of [[-28, -8], [-6, -4], [18, -8], [30, 0]]) seg(a, b, a + 9, b + 3, PALE, 0.4, 0.8); });
  const sheaf = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = -4; n <= 4; n++) { shape([[n * 1.2, 0], [n * 1.4, -14, n * 4, -29]]); ink(GOLD, 1, 1.6); ell(n * 4.3, -33, 2.4, 5, n * 0.14); fill(`rgb(${GOLD})`); } seg(-6, -13, 6, -13, WOODC, 1, 3); });
  const fire = (x, y, k, now, wood = true) => { haze(x, y - 8 * k, 60 * k, 48 * k, 1.2, '255,170,90'); for (const [dx, h, c] of [[-6, 17, '240,120,60'], [6, 19, '240,120,60'], [0, 27, '255,176,80'], [0, 15, '255,232,160']]) { const w = Math.sin(now * 6 + dx * 2 + h) * 2.4, hh = h * (0.88 + 0.12 * Math.sin(now * 8 + h)); shape([[x + (dx - 6) * k, y], [x + (dx - 7) * k, y - hh * 0.5 * k, x + (dx + w) * k, y - hh * k], [x + (dx + 7) * k, y - hh * 0.5 * k, x + (dx + 6) * k, y]]); g.closePath(); fill(`rgba(${c},0.95)`); } if (wood) for (const r of [-0.25, 0.25]) at(x, y + 1, r, () => { g.beginPath(); g.roundRect(-15 * k, -2.4 * k, 30 * k, 4.8 * k, 2); fill('#4a3524'); ink(WOODC, 1, 0.9); }); };
  /** 一株麦子；droop 垂下去、枯掉几成 */
  const ear = (x, y, k, now, t, droop = 0) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 1.1 + t) * 2 * (1 - droop), c = droop > 0.5 ? '150,126,98' : GOLD, tx = lerp(2 + w, 17, droop), ty = lerp(-36, -9, droop); shape([[0, 0], [lerp(0, 1, droop), lerp(-22, -34, droop), tx, ty]]); ink(droop > 0.5 ? '132,112,90' : LEAF, 1, 1.5); at(tx, ty, lerp(0, 2.6, droop), () => { for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { ell(e * 2, -n * 3.4, 1.5, 2.6, e * 0.5); fill(`rgb(${c})`); } seg(0, -12, 0, -18, c, 0.8, 0.8); }); });
  /** 罪：伏在门边的一头兽，只有黑影和红边，头朝左 */
  const beast = (x, y, k, now, a) => see(a, () => at(x, y, 0, () => { g.scale(k, k); const b = Math.sin(now * 1.6) * 1.6, dark = '#07070f';
    shape([[88, -12], [118, -8, 122, -30], [124, -48, 108, -54]]); ink(RED, 1, 5.4); shape([[88, -12], [118, -8, 122, -30], [124, -48, 108, -54]]); ink('7,7,15', 1, 2.6);
    shape([[-84, 0], [-92, -8, -80, -11], [-56, -12, -44, -16], [-50, -40, -34, -52 + b], [-16, -70, 4, -52 + b], [24, -38, 46, -50 + b], [72, -62, 88, -38], [100, -14, 86, 0], [0, 2, -84, 0]]); g.closePath(); fill(dark); ink(RED, 1, 2.2); shape([[2, -48], [-10, -30, -26, -10]]); ink(RED, 0.65, 1.4); shape([[54, -46], [38, -26, 58, -7], [72, -4, 84, -7]]); ink(RED, 0.65, 1.4); for (let n = 0; n < 3; n++) seg(-78 + n * 6, -5, -82 + n * 6, 2, RED, 1, 1.6);
    path([[-34, -58 + b], [-44, -72 + b], [-52, -60 + b], [-64, -60 + b], [-70, -72 + b], [-78, -56 + b], [-84, -44 + b], [-98, -32 + b], [-96, -24 + b], [-76, -20 + b], [-52, -18 + b], [-36, -28 + b]]); g.closePath(); fill(dark); ink(RED, 1, 2.2); path([[-86, -42 + b], [-78, -46 + b], [-72, -41 + b]]); g.closePath(); fill('rgb(255,206,120)'); path([[-97, -25 + b], [-82, -28 + b], [-68, -25 + b]]); ink(RED, 0.9, 1.4); for (const q of [-91, -84, -77]) seg(q, -27 + b, q + 1.5, -22 + b, '255,236,214', 0.95, 1.4); }));
  const tent = (x, y, k, up = 1) => { if (up > 0.02) at(x, y, 0, () => { g.scale(k, k * up); path([[-58, 0], [-34, -30], [0, -42], [34, -30], [58, 0]]); g.closePath(); fill('#2a2230'); ink(CLAY, 1, 1.6); for (const q of [0.25, 0.5, 0.75]) { path([[-58 + 24 * q, -30 * q], [58 - 24 * q, -30 * q]]); ink(CLAY, 0.3, 0.8); } path([[-16, 0], [-10, -27], [10, -27], [16, 0]]); g.closePath(); fill('#c98f4e'); ink(CLAY, 1, 1.2); for (const e of [-1, 1]) { seg(e * 34, -30, e * 72, 3, CLAY, 0.8, 1); seg(e * 72, -2, e * 74, 5, WOODC, 1, 2); seg(e * 34, -30, e * 34, -35, WOODC, 1, 2); } seg(0, -42, 0, -49, WOODC, 1, 2.4); }); };
  const flame = (x, y, h, c, m, t, now) => { if (m <= 0.01) return; const w = Math.sin(now * 5 + t) * h * 0.08, z = h * m; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - h * 0.44, y - z * 0.06, x - h * 0.34, y - z * 0.5, x - h * 0.06 + w * 0.4, y - z * 0.66); g.quadraticCurveTo(x + h * 0.03, y - z * 0.8, x + h * 0.06 + w, y - z); g.bezierCurveTo(x + h * 0.14, y - z * 0.66, x + h * 0.46, y - z * 0.3, x, y); g.closePath(); fill(`rgba(${c},${m})`); };
  const wide = (now, day, y, c, k = 1) => { air(day, y + 40); hills(y, L, R, 0.85); ground(y, c); garden(y, 292 - y, k, now, (x, u) => u > 0.2 && x > -20 && x < 420, 0.6); };

  return {
    birth({ now, p }) {
      // 夜里，火堆旁两点光；草铺上多了一点小光，后来又多一点
      sky(1); hills(182, L, R, 0.9); ground(182, '#2a2830'); for (const [x, y, r] of [[60, 216, 20], [88, 222, 15], [38, 230, 17], [348, 214, 19], [324, 222, 14], [372, 228, 18], [-60, 214, 24], [470, 218, 26], [-190, 230, 30], [600, 226, 28]]) { path([[x - r, y + r * 0.5], [x - r * 0.86, y - r * 0.2], [x - r * 0.3, y - r * 0.66], [x + r * 0.42, y - r * 0.54], [x + r * 0.96, y - r * 0.02], [x + r, y + r * 0.5]]); g.closePath(); fill('#343a56'); ink(PALE, 0.7, 1.1); path([[x - r * 0.3, y - r * 0.66], [x - r * 0.06, y - r * 0.1], [x + r * 0.96, y - r * 0.02]]); ink(PALE, 0.35, 0.9); }
      fire(200, 262, 1, now); him(130, 220, now, 1, 7.4); she(166, 226, now, 1, 7.2);
      const nest = (x, y, k) => { if (k <= 0.01) return; for (let n = -8; n <= 8; n++) { shape([[x + n * 3, y + 12], [x + n * 4, y + 4, x + n * 4.4 + 3, y - 1 - Math.abs(n) * 0.4]]); ink(GOLD, 0.85 * k, 1.5); } }; nest(238, 224, 1); nest(284, 232, cl(p.b * 3));
      const a = ease(p.a), b = ease(p.b); cain(238, 218 + (1 - a) * 4, now, a, 5 * a + 0.01); if (a > 0.02) for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(238 + Math.cos(t) * 15, 218 + Math.sin(t) * 14, 238 + Math.cos(t) * 22, 218 + Math.sin(t) * 20, CAIN, a * (1 - b), 1.4); } abel(284, 226 + (1 - b) * 4, now, b, 4.6 * b + 0.01); if (b > 0.02) for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(284 + Math.cos(t) * 14, 226 + Math.sin(t) * 13, 284 + Math.cos(t) * 21, 226 + Math.sin(t) * 19, ABEL, b, 1.4); }
    },
    work({ now, p }) {
      // 左边亚伯跟着一群羊走，右边该隐一行一行翻土种麦
      const k = p.on; air(0.62, 180); hills(150, L, R, 0.9); ground(150, '#23404a'); path([[214, 150], [196, 200], [220, 250], [204, 320], [R, 320], [R, 150]]); g.closePath(); fill('#4b3a33'); ink(CLAY, 0.7, 1.2); garden(150, 128, 1, now, (x, u) => x > 180 || u > 0.7, 0.55);
      const dx = lerp(-60, 0, k), t = k > 0.02 && k < 0.98 ? now * 5 : 0; for (const [x, y, z, e] of [[64, 208, 0.85, 1], [126, 200, 0.8, 0], [96, 238, 1.05, 0], [164, 232, 1, 1], [40, 262, 1.15, 1], [-60, 226, 1, 0], [-150, 214, 1, 1], [-230, 246, 1.1, 0]]) sheep(x + dx, y, z, t, e * k); abel(150 + dx, 262, now, 1, 7);
      const X = lerp(226, 366, k); for (let r = 0; r < 4; r++) { const y = 182 + r * 28, z = 0.62 + r * 0.16; for (let n = 0; n < 66; n++) { const x = 226 + n * 14 * z + r * 3; if (x > R) break; if (x < X || x > 420) { g.beginPath(); g.arc(x, y + 3, 6 * z, Math.PI, TAU); fill('#6b5040'); ink(CLAY, 0.95, 1); if (n % 3 === 1) { const m = x > 420 ? 1 : ease(cl((X - x - 8) / 60)); if (m > 0.02) ear(x, y - 2, 0.78 * z * m, now, n + r); } } else seg(x, y, x + 5, y - 1, CLAY, 0.6, 1); } }
      at(X + 10, 236, Math.sin(now * 3.4) * 0.4 * (1 - k * 0.8), () => { seg(0, 6, 14, -32, WOODC, 1, 3); path([[0, 6], [-4, 17], [6, 15]]); g.closePath(); fill('#8b93a8'); ink(LAMP, 1, 1); }); cain(X - 6, 228, now, 1, 7);
    },
    offer({ now, p }) {
      // 两块平石头：左边该隐的麦子和果子，右边亚伯的羊；光落在右边，左边暗着；该隐的光往下沉、变红
      zoomIn(p);
      const f = p.favor, m = p.mad; air(0.36, 190); hills(158, L, R, 0.9); ground(158, '#25303f'); garden(158, 116, 1, now, (x, u) => u > 0.12 && x > 0 && x < 400, 0.5);
      const gx = lerp(200, 300, f); glory(gx, 4, 0.95, now, 72); if (f > 0.01) { haze(300, 170, 90, 120, 1.5 * f, '255,232,176'); for (let n = 0; n < 11; n++) seg(262 + n * 7.6, 74 + ((n * 7) % 5) * 5, 248 + n * 10.4, 196, '255,240,204', 0.42 * f, 1.3); }
      stone(104, 226, 1.15); stone(300, 226, 1.15); const a = ease(p.cain), b = ease(p.abel);
      see(cl(a * 3), () => { const y = lerp(260, 206, a), x = lerp(60, 104, a); sheaf(x - 20, y, 0.95); sheaf(x + 2, y - 2, 1.05); for (const [dx, dy, r, c] of [[24, -5, 8, '#a24a3c'], [36, -3, 6, '#6d8a4c'], [18, 1, 5.4, '#b9682e'], [32, 4, 5, '#5a4a7c']]) { ell(x + dx, y + dy, r, r * 0.95); fill(c); ink('255,220,184', 1, 1.2); } });
      see(cl(b * 3), () => { const y = lerp(262, 209, b), x = lerp(350, 296, b); sheep(x - 4, y, 0.98, 0); jar(x + 32, y + 1, 22, 1); });
      veil('5,8,19', 0.12 * f); if (f > 0.02) { ell(104, 214, 78 * f, 40 * f); fill(`rgba(6,9,22,${0.34 * f})`); } cain(40, lerp(244, 262, m), now, 1, lerp(7.4, 9, m), m); if (m > 0.3) { rage(40, 262, (m - 0.3) * 1.5); for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1; ring(40, 262, 14 + t * 30, RED, (1 - t) * m * 0.9, 1.5); } } abel(364, 244, now, 1, 7 + f);
      g.restore();
    },
    lift({ now, p }) {
      // 他的光沉在一个黑坑里，又红又低；上面的话落下来，他慢慢升出坑口，颜色回暖
      const k = ease(p.on), x = lerp(168, 296, ease(cl(k * 2 - 1))), y = lerp(262, 206, ease(cl(k * 1.7))); air(lerp(0.16, 0.34, k), 210); hills(180, L, R, 0.8); ground(180, '#33333c'); garden(180, 104, 1, now, (px, u) => Math.abs(px - 200) > 110 || u < 0.15, 0.5); glory(200, 6, 1, now, 78); voice(200, 160, 1 - 0.5 * k);
      // 地上裂开的一道深沟，边上参差不齐
      const back = [[92, 240], [108, 226], [136, 229], [150, 217], [178, 222], [204, 214], [222, 224], [246, 232]], front = [[232, 246], [214, 243], [196, 258], [168, 252], [150, 262], [124, 250], [92, 240]]; path([...back, ...front]); g.closePath(); fill('#0b0b14'); ink(CLAY, 0.9, 1.5); haze(x, y, 80, 60, 1.1 * k, '255,214,140');
      g.save(); g.beginPath(); g.moveTo(L, -400); g.lineTo(R, -400); g.lineTo(R, x > 262 ? 500 : 240); if (x > 262) g.lineTo(L, 500); else for (const [u, v] of [[246, 232], ...front]) g.lineTo(u, v); g.lineTo(L, 240); g.closePath(); g.clip(); cain(x, y, now, 1, 9.4, lerp(1, 0, k)); g.restore(); path([[246, 232], ...front]); ink(CLAY, 1, 2);
    },
    door({ now, p }) {
      // 夜里的门口：里面是该隐的光，门边伏着一头黑影，一点点挨过来
      const k = p.on; sky(0.7); veil('5,8,19', 0.2); hills(172, L, R, 0.7); ground(214, '#2a2830'); shape([[-60, 216], [-56, 100, -50, 62], [60, 52, 196, 60], [200, 140, 204, 216]]); g.closePath(); fill('#54412f'); ink(CLAY, 1, 1.8); for (let n = 0; n < 46; n++) { const x = -46 + ((n * 53) % 234), y = 78 + ((n * 37) % 128); if (x > 76 && x < 184 && y > 86) continue; seg(x, y, x + 9, y - 1, CLAY, 0.4, 0.9); } for (let x = -40; x < 196; x += 24) { ell(x, 72, 3.6, 3.2); fill('#3a2c22'); ink(WOODC, 1, 1); } shape([[-58, 62], [70, 48, 204, 58]]); ink(CLAY, 1, 6);
      path([[98, 216], [98, 104], [166, 104], [166, 216]]); g.closePath(); fill('#a8743c'); haze(132, 176, 60, 80, 1, '255,226,158'); for (const x of [94, 170]) { g.beginPath(); g.rect(x - 5, 98, 10, 120); fill('#5a4028'); ink(WOODC, 1, 1.4); } g.beginPath(); g.rect(84, 92, 96, 12); fill('#5a4028'); ink(WOODC, 1, 1.4); g.beginPath(); g.rect(90, 214, 84, 7); fill('#6b5a50'); ink(CLAY, 1, 1.2); path([[98, 221], [166, 221], [230, 290], [70, 290]]); g.closePath(); fill('rgba(224,164,88,0.2)');
      cain(132, 188, now, 1, 9, 0.35); const x = lerp(330, 280, k); haze(x, 236, 120, 50, 0.8 * k, RED); beast(x, 262, 1.02, now, cl(0.3 + k)); if (k > 0.6) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ell(x - 108 - t * 26, 236 - t * 10, 3 + t * 5, 2 + t * 3); ink(RED, (1 - t) * (k - 0.6) * 2, 1.2); }
    },
    field({ now, p }) {
      // 麦田里两点光并排说话；然后一点变红扑过去，另一点灭了，只剩空圈，麦子倒下一片
      const t = p.talk, z = p.strike, hit = ease(cl(z * 2 - 0.5)); air(lerp(0.5, 0.2, z), 180); hills(156, L, R, 0.9); ground(156, '#4a3c30');
      const X = 238, Y = 232, cx = lerp(lerp(24, 168, t), 222, ease(cl(z * 2.6))) + (z > 0.6 ? lerp(0, -34, (z - 0.6) / 0.4) : 0), cy = 232 - 30 * Math.sin(Math.PI * ease(cl(z * 2.6)));
      const row = (near) => STALKS.forEach(([x, u, q]) => { const y = 168 + u * 124; if ((y > 236) !== near) return; const d = Math.hypot(x - 206, (y - 236) * 1.5); if (d < 74 && y > 200 && y < 262) return; ear(x, y, 0.62 + u * 0.62, now * (1 + z), q, d < 120 ? cl(hit * 1.4 - d / 200) * 0.7 : 0); }); row(false);
      ell(206, 246, 78, 17); fill('rgba(30,22,24,0.55)'); if (hit > 0.02) for (let n = 0; n < 15; n++) { const a = n * 0.42; seg(X + Math.cos(a) * 20, 246 + Math.sin(a) * 7, X + Math.cos(a) * (20 + 24 * hit), 246 + Math.sin(a) * (7 + 8 * hit), '176,146,96', 0.9 * hit, 1.6); }
      abel(lerp(376, X, t), Y + hit * 11, now, 1 - hit, 7.4); if (hit > 0.02) gone(X, Y + hit * 11, 7.4, hit); if (z > 0.05 && z < 0.95) for (let n = 1; n < 6; n++) light(cx - n * 7, cy + n * 1.5, 5 - n * 0.6, RED, 0.5 * (1 - n / 6) * Math.sin(Math.PI * z)); cain(cx, cy, now, 1, 7.6, cl(z * 4)); if (z > 0.2) rage(cx, cy, z);
      if (z < 0.1) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(cx, cy, 14 + q * 34, -0.5, 0.5); ink(CAIN, 0.95 * (1 - q) * t * (1 - z * 10), 1.8); } row(true);
    },
    where({ now, p }) {
      // 上面问下来；该隐背过去走开，远处草里只有一个空圈，羊没有人看
      const k = p.on; wide(now, 0.26, 156, '#2a3436'); glory(200, 4, 1, now, 78); voice(180, 184, 1); const x = lerp(236, 52, k); for (const [gx, z] of [[256, 1], [272, 1.2], [318, 1.2], [332, 1]]) plant('grass', gx, 214, z, now, gx); gone(294, 206, 7.4, 1); haze(294, 206, 40, 28, 0.7 * k, LAMP); plant('grass', 284, 222, 0.8, now, 1); plant('grass', 304, 222, 0.8, now, 2);
      sheep(160, 200, 0.72, 0); sheep(lerp(330, 360, k), 254, 1, now * 2 * (k < 0.98)); at(262, 176, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.62, 0); }); for (let n = 0; n < 16; n++) { const q = x + 14 + n * 13; if (q < 262) { ell(q, 248 + (n % 2) * 5, 3.6, 1.6); fill(`rgba(${CAIN},0.75)`); } } cain(x, 238, now, 1, 7.6, 0.6); plant('round', x + 34, 262, 2.1 * 1, now, 3);
    },
    cry({ now, p }) {
      // 地里一处亮起来，光和声音从土里一直升到上面
      const k = p.on, x = 200, y = 232; air(0.12, 200); hills(176, L, R, 0.8); ground(176, '#3a2e2c'); cracks(CLODS, 0.8, '18,12,14', 1.5); glory(200, -2, 0.7 + 0.3 * k, now, 72);
      haze(x, y, 120, 50, 1.5 * k, '255,190,130'); path([[136, 254], [148, 243], [166, 240], [178, 230], [196, 226], [214, 231], [230, 238], [250, 243], [266, 254]]); g.closePath(); fill('#5b453a'); ink(CLAY, 1, 1.5); for (let n = 0; n < 16; n++) { const px = 158 + ((n * 37) % 88), py = 252 - ((n * 5) % 9); ell(px, py, 2.6, 1.8); fill('#7a614c'); }
      for (let n = 0; n < 7; n++) { const pts = [], top = lerp(y - 6, 44, ease(cl(k * 1.4 - n * 0.05))); for (let yy = y - 6; yy > top; yy -= 5) pts.push([x + (n - 3) * lerp(3, 11, (y - yy) / 180) + Math.sin(yy * 0.05 + now * 1.4 + n * 0.3) * 5, yy]); if (pts.length > 1) { path(pts); ink(n % 2 ? ABEL : '255,190,130', 0.8, n === 3 ? 2.2 : 1.4); } for (let m = 0; m < 3; m++) { const q = (now * 0.16 + m / 3 + n * 0.13) % 1, yy = lerp(y - 6, top, q); light(x + (n - 3) * lerp(3, 11, (y - yy) / 180) + Math.sin(yy * 0.05 + now * 1.4 + n * 0.3) * 5, yy, 2.2, ABEL, Math.sin(Math.PI * q) * k); } }
      cain(58, 262, now, 1, 6, 0.6);
    },
    barren({ now, p }) {
      // 该隐的光一路翻土，走过的麦子却一株株垂下去、枯了，地裂开
      const k = p.on, X = lerp(60, 330, k); air(lerp(0.5, 0.26, k), 180); hills(150, L, R, 0.9); ground(150, '#4b3a33'); cracks(CLODS, k * 1.1, '20,13,16', 2);
      STALKS.forEach(([x, u, q]) => { const y = 164 + u * 122; if (Math.abs(y - 236) < 13) return; ear(x, y, 0.72 + u * 0.66, now, q, ease(cl((x > 420 ? k * 1.6 - 0.4 : (X - x + 30) / 110)))); }); for (let x = L; x < R; x += 15) { g.beginPath(); g.arc(x, 246, 8, Math.PI, TAU); if (x < X || x > 440) { fill('#5b453a'); ink(CLAY, 0.85, 1); } }
      at(X + 12, 238, Math.sin(now * 3.4) * 0.4, () => { seg(0, 6, 16, -36, WOODC, 1, 3.2); path([[0, 6], [-4, 18], [6, 16]]); g.closePath(); fill('#8b93a8'); ink(LAMP, 1, 1); }); cain(X - 4, 230, now, 1, 7.6, 0.3);
    },
    wander({ now, p }) {
      // 一行脚印在空旷的地上绕来绕去，越走越远、越小
      const k = p.on, way = (q) => { const a = q * 12.6; return [196 + Math.sin(a) * lerp(128, 22, q), lerp(262, 160, q ** 0.8) - Math.sin(a * 2) * lerp(17, 1.5, q)]; }; sky(0.8); hills(142, L, R, 0.9); ground(142, '#4a3d38'); for (let n = 0; n < 6; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 158 + n * 22 + Math.sin(x * 0.02 + n * 2) * (3 + n)]); path(pts); ink(CLAY, 0.42, 1); } for (const [x, y, z] of [[52, 190, 0.6], [350, 204, 0.7], [300, 164, 0.36], [-90, 220, 1], [520, 230, 1], [-230, 190, 0.8], [660, 200, 0.8]]) bramble(x, y, z, now, x);
      const N = 58; for (let n = 0; n < N; n++) { const q = n / N; if (q > k) break; const [x, y] = way(q), [x1, y1] = way(q + 0.01), t = Math.atan2(y1 - y, x1 - x), z = lerp(1.25, 0.3, q), e = n % 2 ? 1 : -1; at(x - Math.sin(t) * 5 * z * e, y + Math.cos(t) * 3 * z * e, t, () => { ell(0, 0, 5 * z, 2.4 * z); fill(`rgba(${CAIN},${lerp(0.55, 0.95, q)})`); ell(-6 * z, 0, 2 * z, 1.8 * z); fill(`rgba(${CAIN},${lerp(0.5, 0.9, q)})`); }); }
      const [x, y] = way(k); cain(x, y - 6, now, 1, lerp(9, 3.6, k), 0.2);
    },
    fear({ now, p }) {
      // 该隐在当中，四面的红光逼过来；七道金光立在他周围；然后一团光落到他身上，红光退开
      const f = p.fear, v = p.seven, g1 = p.sign, x = 200, y = 210; air(0.12, 190); hills(150, L, R, 0.7); ground(150, '#241f2c'); garden(150, 120, 1, now, (px, u) => u > 0.12, 0.35); glory(200, -6, Math.max(0.35, v, g1), now, 70);
      HUNTERS.forEach(([hx, hy], n) => { const d = lerp(0, 0.4, f) * (1 - 0.85 * g1) - 0.16 * v * (1 - g1), px = lerp(hx, x, d) + Math.sin(now * 1.4 + n) * 2, py = lerp(hy, y, d); light(px, py, 5.6, RED, cl(f * 2) * (1 - 0.45 * g1)); ring(px, py, 10, RED, 0.7 * f * (1 - 0.6 * g1), 1.1); const a = Math.atan2(py - y, px - x); for (let m = 1; m < 5; m++) light(px + Math.cos(a) * m * 8, py + Math.sin(a) * m * 8, 5 - m * 0.8, RED, 0.5 * (1 - m / 5) * f * (1 - g1) * (1 - v)); });
      if (v > 0.01) for (let n = 0; n < 7; n++) { const m = ease(cl(v * 3 - n * 0.3)), a = -Math.PI / 2 + (n / 7) * TAU, px = x + Math.cos(a) * 68, py = y + 6 + Math.sin(a) * 40; haze(px, py - 14, 20, 34, 1.1 * m); flame(px, py, 40, '255,206,120', m, n, now); flame(px, py - 1, 21, '255,246,216', m, n, now); }
      if (g1 > 0.01) { const d = ease(cl(g1 * 1.8)), sy = lerp(40, y, d); haze(x, sy, 90, 76, 1.5 * g1, '255,240,204'); for (let n = 0; n < 9; n++) { const q = n / 9; if (lerp(40, y, q) < sy) { ell(x + Math.sin(n * 2 + now) * 5, lerp(50, y - 14, q), 1.7, 1.7); fill(`rgba(255,240,204,${g1 * 0.8})`); } } }
      cain(x, y, now, 1, lerp(7.6, 5.6, f * (1 - g1)) + 2 * g1, 0); { const m = ease(cl(g1 * 2 - 1)); light(x, y, 4.6 * m, '255,250,232', m); ring(x, y, 19, '255,246,216', m, 3); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + 0.13; seg(x + Math.cos(a) * 25, y + Math.sin(a) * 25, x + Math.cos(a) * (n % 2 ? 33 : 39), y + Math.sin(a) * (n % 2 ? 33 : 39), '255,240,204', 0.9 * m, 1.5); } } if (g1 < 0.5) for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU; seg(x + Math.cos(a) * 17, y + Math.sin(a) * 17, x + Math.cos(a) * (20 + 2 * Math.sin(now * 16 + n)), y + Math.sin(a) * (20 + 2 * Math.sin(now * 16 + n)), PALE, f * (1 - 2 * g1), 1.4); }
    },
    nod({ now, p }) {
      // 左边的光越来越远、越来越小，该隐往右（东边）走进空旷的暗处
      const k = p.on, x = lerp(110, 330, k), wy = (q) => 246 + 5 * Math.sin(q * 0.03); air(0.16, 190); glory(lerp(70, 14, k), lerp(70, 128, k), lerp(1, 0.6, k), now, lerp(88, 30, k)); hills(158, L, R, 0.9); ground(158, '#2f2b34'); { const q = g.createLinearGradient(120, 0, 420, 0); q.addColorStop(0, 'rgba(5,8,19,0)'); q.addColorStop(1, 'rgba(5,8,19,0.55)'); g.fillStyle = q; g.fillRect(120, -400, R, 1100); } garden(158, 110, 1, now, (px) => px > 40, 0.6); cracks(CLODS.filter((c) => c[0][0] > 160), 0.9, '16,11,16', 1.6); for (const [a, b, z] of [[356, 200, 0.7], [270, 188, 0.5], [386, 262, 1], [500, 236, 1.1], [640, 210, 1]]) bramble(a, b, z, now, a);
      const st = []; for (let q = 40; q < 340; q += 13) st.push([q, wy(q)]); steps(st, (x - 52) / 300, CAIN, 0.8); cain(x, wy(x) - 6, now, 1, 7, 0); for (let n = 0; n < 2; n++) { ell(x, wy(x) - 6, 24 + n * 9, 19 + n * 7); ink('255,240,204', 0.6 - n * 0.2, 1.3); }
    },
    city({ now, p }) {
      // 泥砖一层一层砌上去：先是围墙，再是一座座平顶房子；该隐身边多了一点小光（以诺）
      const k = p.on; air(0.46, 180); hills(164, L, R, 0.9); ground(164, '#4a3d38'); const Y = 232;
      TOWN.slice().sort((a, b) => b[2] - a[2]).forEach(([x, w, h], n) => { const m = ease(cl(k * 2.3 - 0.45 - (n % 4) * 0.17)), hh = h * m + 24; if (m <= 0.01) return; g.beginPath(); g.rect(x - w / 2, Y - hh, w, hh); fill(n % 2 ? '#5e4a3a' : '#6b5442'); ink(CLAY, 1, 1.3); for (let r = 0; r * 7 < hh; r++) { seg(x - w / 2, Y - r * 7, x + w / 2, Y - r * 7, CLAY, 0.3, 0.6); for (let q = (r % 2) * 5 + 4; q < w; q += 11) seg(x - w / 2 + q, Y - r * 7, x - w / 2 + q, Y - Math.min(hh, r * 7 + 7), CLAY, 0.24, 0.6); } if (m > 0.95) { g.beginPath(); g.rect(x - w / 2, Y - hh - 3, w, 4); fill('#7a614c'); ink(CLAY, 1, 1); for (let q = -w / 2 + 5; q < w / 2; q += 9) { ell(x + q, Y - hh + 5, 1.7, 1.7); fill('#3a2c22'); } g.beginPath(); g.rect(x - 4, Y - hh + 12, 7, 9); fill('#e0a458'); } });
      const wall = ease(cl(k * 2)), wh = 22 * wall; g.beginPath(); g.rect(70, Y - wh + 6, 284, wh); fill('#4f3e31'); ink(CLAY, 1, 1.5); for (let r = 0; r * 6 < wh; r++) { seg(70, Y + 6 - r * 6, 354, Y + 6 - r * 6, CLAY, 0.4, 0.7); for (let q = 74 + (r % 2) * 6; q < 354; q += 12) seg(q, Y + 6 - r * 6, q, Y + 6 - Math.min(wh, r * 6 + 6), CLAY, 0.36, 0.7); } if (wall > 0.9) { g.beginPath(); g.rect(200, Y - 13, 17, 19); fill('#120d14'); ink(WOODC, 1, 1.8); }
      for (const [x, n] of [[24, 4], [44, 3], [378, 3], [-60, 4], [440, 4]]) for (let r = 0; r < n; r++) for (let q = 0; q < n - r; q++) { g.beginPath(); g.rect(x - 16 + q * 11 + r * 5, 262 - r * 7, 10, 6); fill('#7a614c'); ink(CLAY, 1, 0.9); } plant('palm', -110, 226, 1.8, now, 1); plant('palm', 470, 222, 1.7, now, 2); plant('palm', -240, 214, 1.6, now, 3); plant('palm', 610, 220, 1.8, now, 3);
      cain(150, 266, now, 1, 7, 0); const c = cl(k * 3); light(180, 270, 4.6 * c, ABEL, c); ring(180, 270, 9, ABEL, 0.8 * c, 1.1);
    },
    line({ now, p }) {
      // 一代传一代：六点光一站一站亮过去，最后一点（拉麦）两边各多一点光
      const k = p.on, P = [[34, 246], [86, 224], [136, 236], [186, 212], [226, 224], [306, 196]]; air(0.3, 190); hills(160, L, R, 0.9); ground(160, '#2c3340'); garden(160, 116, 1, now, (x, u) => u > 0.1 && x > 0 && x < 400, 0.5);
      P.forEach(([x, y], n) => { const m = ease(cl(k * 4 - n * 0.52)); if (n) { const [ax, ay] = P[n - 1]; for (let q = 0.18; q < 0.86; q += 0.12) if (q < m * 1.1) { ell(lerp(ax, x, q), lerp(ay, y, q) - 9 * Math.sin(Math.PI * q), 1.7, 1.7); fill(`rgba(${GOLD},0.9)`); } } if (m <= 0.01) return; const r = (n === 5 ? 9.4 : 6.2) * m; if (!n) cain(x, y, now, m, r, 0); else { haze(x, y, 34 * m, 28 * m, 0.9 * m, CAIN); light(x, y, r, n === 5 ? CAIN : GOLD, m); ring(x, y, r * 1.9, GOLD, 0.8 * m, 1.2); } });
      const w = ease(cl(k * 3.4 - 2.3)); for (const [e, c] of [[-1, EVE], [1, '222,190,236']]) { const x = 306 + e * lerp(80, 50, w), y = 212; haze(x, y, 34 * w, 28 * w, w, c); light(x, y, 6.6 * w, c, w); ring(x, y, 12.6, c, 0.9 * w, 1.2); }
    },
    tents({ now, p }) {
      // 羊毛织的帐棚一顶一顶支起来，牛羊围在旁边
      const k = p.on; air(0.42, 180); haze(200, 160, 420, 50, 0.8, '240,170,110'); hills(156, L, R, 0.9); ground(156, '#3a4038'); garden(156, 116, 1, now, (x, u) => u > 0.12 && x > -20 && x < 420, 0.6); const u = (n) => ease(cl(k * 2.2 - n * 0.24));
      tent(84, 204, 0.8, u(0)); tent(318, 202, 0.8, u(1)); tent(-90, 210, 1, u(1)); tent(490, 212, 1, u(2)); tent(640, 206, 0.9, 1); tent(-240, 206, 0.9, 1); tent(200, 226, 1.35, u(2)); haze(200, 220, 60, 40, 0.8 * u(2), '255,190,110');
      const w = (1 - k) * 160, t = k > 0.02 && k < 0.98 ? now * 5 : 0; ox(66 - w, 262, 0.72, t); sheep(132 - w, 270, 0.95, t, 1); sheep(16 - w, 246, 0.8, t); at(330 + w, 262, 0, () => { g.scale(-1, 1); ox(0, 0, 0.72, t); }); sheep(272 + w, 272, 0.95, t, 1); sheep(382 + w, 246, 0.8, t); ox(-150, 256, 0.8, 0); sheep(540, 262, 1, 0); light(200, 250, 6.6, CAIN, 1); ring(200, 250, 12.6, CAIN, 0.8, 1.2);
    },
    music({ now, p }) {
      // 一张古代的里拉琴、一对芦苇笛，琴弦在动，声音一圈圈散开
      const k = p.on; air(0.2, 230); haze(200, 160, 300, 160, 0.7, '240,170,110'); hills(236, L, R, 0.7); ground(236, '#2c2a34'); garden(236, 56, 1, now, null, 0.4); const a = ease(cl(k * 2)), b = ease(cl(k * 2 - 0.6));
      const arcs = (x, y, d, m, c) => { for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; g.beginPath(); g.arc(x, y, 16 + t * 74, d - 0.45, d + 0.45); ink(c, 1.1 * Math.sin(Math.PI * t) * m, 1.9); } };
      see(a, () => at(116, 224, -0.05, () => { shape([[-40, -46], [-52, -90, -30, -142]]); ink(WOODC, 1, 7); shape([[42, -46], [60, -84, 56, -120]]); ink(WOODC, 1, 7); path([[-42, -146], [70, -116]]); ink(WOODC, 1, 7); path([[-42, -146], [70, -116]]); ink('92,66,40', 1, 3.4); for (let n = 0; n < 8; n++) { const q = n / 7, tx = lerp(-24, 50, q), ty = lerp(-141, -121, q), bx = lerp(-22, 22, q), v = Math.sin(now * 16 + n * 2) * 1.8 * Math.max(0, Math.sin(now * 1.6 + n)); shape([[tx, ty], [(tx + bx) / 2 + v, -80, bx, -20]]); ink('255,240,204', 1, 1.3); at(tx, ty, 0.26, () => { g.beginPath(); g.rect(-3, -5, 6, 10); fill('#8a6438'); }); } shape([[-48, -52], [0, -40, 48, -52], [56, -20, 42, 4], [0, 14, -42, 4], [-56, -20, -48, -52]]); g.closePath(); fill('#6a4a2c'); ink(WOODC, 1, 2.2); shape([[-38, -40], [0, -30, 38, -40]]); ink(WOODC, 0.6, 1.1); seg(-24, -20, 24, -20, '255,226,158', 1, 3.2); for (let n = 0; n < 8; n++) seg(lerp(-24, 50, n / 7) * 0.26 + lerp(-22, 22, n / 7) * 0.74, -50, lerp(-22, 22, n / 7), -20, '255,240,204', 1, 1.2); }));
      see(b, () => at(286, 214, 0, () => { for (const [r, o] of [[-0.62, 0], [-0.36, 4]]) at(-34, 14 + o, r, () => { g.beginPath(); g.roundRect(0, -4, 128, 8, 4); fill('#a88650'); ink('255,232,176', 1, 1.5); for (const q of [26, 64, 104]) seg(q, -4, q, 4, WOODC, 1, 1.6); for (let n = 0; n < 4; n++) { ell(74 + n * 12, -1, 2, 1.7); fill('#2a1c12'); } g.beginPath(); g.rect(-12, -2, 13, 4); fill('#d6bc82'); ink('255,232,176', 1, 1); }); }));
      cain(196, 238, now, a, 7.4); cain(376, 236, now, b, 7); arcs(180, 120, -0.5, a, GOLD); arcs(356, 128, -0.8, b, '255,214,170');
    },
    forge({ now, p }) {
      // 地炉烧得通红，石砧上一片刚打的刀刃，锤子落下来溅出火星；旁边是打好的镰刀、斧头、矛头
      const k = p.on; air(0.12, 220); hills(176, L, R, 0.6); ground(176, '#2a2228'); haze(110, 200, 200, 110, 1.1, '240,120,60');
      shape([[48, 238], [52, 196, 84, 186], [110, 180, 138, 186], [170, 198, 172, 238]]); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 2); ell(111, 188, 27, 8); fill('#ffcf80'); ink('255,170,90', 1, 2); fire(111, 190, 1.35, now, false); path([[92, 238], [94, 216], [128, 216], [130, 238]]); g.closePath(); fill('#ff9a4c'); ink('255,226,158', 1, 1.6); seg(130, 230, 176, 246, CLAY, 1, 6); shape([[172, 238], [196, 226, 210, 246], [200, 264, 176, 254]]); g.closePath(); fill('#5a4030'); ink(WOODC, 1, 1.6); // 皮囊鼓风
      stone(276, 262, 1.1); const t = (now * 0.9) % 1, up = t < 0.72 ? ease(t / 0.72) : 1 - (t - 0.72) / 0.28, hit = t > 0.95 || t < 0.12, heat = lerp(1, 0.75, k); haze(276, 236, 60, 34, 1.1, '255,150,70'); at(258, 238, 0.02, () => { shape([[-32, -2], [0, -7 - 2 * k, lerp(18, 56, k), 0], [0, 6, -32, 4]]); g.closePath(); fill(`rgba(255,${Math.round(150 + 60 * heat)},90,1)`); ink('255,240,190', 1, 1.6); seg(-52, 1, -32, 1, WOODC, 1, 5); });
      at(338, 214, -up * 0.85, () => { seg(4, 4, -56, 12, WOODC, 1, 4.6); g.beginPath(); g.ellipse(-61, 13, 11, 15, 0.1, 0, TAU); fill('#5a6076'); ink(PALE, 1, 1.6); for (const q of [-4, 0, 4]) seg(-71, 12 + q, -51, 10 + q, CLAY, 1, 1.5); }); if (hit) for (let n = 0; n < 16; n++) { const a = Math.PI + 0.15 + (n / 15) * (Math.PI - 0.3), q = 12 + ((n * 7) % 5) * 6; seg(276 + Math.cos(a) * q, 236 + Math.sin(a) * q * 0.8, 276 + Math.cos(a) * (q + 8), 236 + Math.sin(a) * (q + 8) * 0.8, '255,220,140', 1, 1.8); }
      { seg(20, 66, 380, 66, WOODC, 1, 7); seg(20, 66, 380, 66, '92,66,40', 1, 3.6); for (const x of [26, 374]) { seg(x, 60, x, 178, WOODC, 1, 7); seg(x, 60, x, 178, '92,66,40', 1, 3.6); } } const tool = (n, f) => { const m = ease(cl(k * 3 - 0.7 - n * 0.45)); if (m > 0.01) see(m, f); }, bz = '#c08848'; // 上面一排是打好的
      tool(0, () => at(52, 120, 0, () => { seg(0, -54, 0, -26, CLAY, 1, 1.4); g.beginPath(); g.arc(0, 0, 22, 2.5, 5.9); ink('255,214,150', 1, 7.4); g.beginPath(); g.arc(0, 0, 22, 2.5, 5.9); ink('192,136,72', 1, 4.6); seg(-17, 13, -8, 34, WOODC, 1, 5); })); tool(1, () => at(150, 120, 0, () => { seg(0, -54, 0, -24, CLAY, 1, 1.4); seg(0, -20, 0, 34, WOODC, 1, 5); shape([[-3, -18], [18, -24, 26, -30], [32, -10, 26, 8], [16, 0, -3, -4]]); g.closePath(); fill(bz); ink('255,214,150', 1, 1.6); })); tool(2, () => at(246, 120, 0, () => { seg(0, -54, 0, -40, CLAY, 1, 1.4); seg(0, 0, 0, 36, WOODC, 1, 4.4); shape([[0, -36], [13, -14, 6, 2], [0, 6, -6, 2], [-13, -14, 0, -36]]); g.closePath(); fill('#8e98b2'); ink(LAMP, 1, 1.6); seg(0, -30, 0, 0, LAMP, 0.8, 1); })); tool(3, () => at(342, 120, 0, () => { seg(0, -54, 0, -40, CLAY, 1, 1.4); path([[-6, -26], [6, -26], [12, 18], [-12, 18]]); g.closePath(); fill('#8e98b2'); ink(LAMP, 1, 1.6); seg(0, -26, 0, -36, WOODC, 1, 6); seg(-12, 18, 12, 18, '240,246,255', 1, 2.6); }));
      light(362, 238, 7, CAIN, 1); ring(362, 238, 13, CAIN, 0.8, 1.2);
    },
    boast({ s, now, p }) {
      // 别人碰了他一小下（一点小红痕），他的光一下子胀得很大、通红，把那两点光都扑灭了
      const k = p.on, b = ramp(s, 2.2, 4.8), x = 128, y = 206; air(0.14, 190); hills(176, L, R, 0.7); ground(176, '#2a2228'); garden(176, 100, 1, now, (px, u) => u > 0.1 && px > -20 && px < 420, 0.35); haze(x, y, 60 + 210 * b, 50 + 130 * b, 1.3, b > 0.4 ? RED : CAIN);
      const j = Math.sin(Math.PI * ramp(s, 0.2, 2)); light(x, y, lerp(8, 30, b), CAIN, 1 - b); light(x, y, lerp(8, 30, b), RED, b); seg(x + 5, y - 7, x + 10, y + 1, '255,250,232', cl(k * 5), 2.4); if (b > 0.02) { for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; ring(x, y, 34 + t * 130, RED, b * (1 - t), 2.6 - t * 1.4); } }
      [[256, 204, 8, 0], [322, 228, 5.4, 0.45]].forEach(([a, c, r, d]) => { const out = ramp(s, 3.6 + d, 4.8 + d), px = a - j * (d ? 60 : 96) * 1.02 + out * 10; light(px, c, r, LAMP, 1 - out); if (out > 0.01) gone(px, c + out * 8, r, out); });
      she(28, 262, now, 1, 5.4); light(56, 268, 5.2, '222,190,236', 1); ring(56, 268, 10, '222,190,236', 0.8, 1.1);
    },
    count({ s, now }) {
      // 该隐那一边是七道火，拉麦这一边一道接一道烧到七十七道
      air(0.1, 230); hills(250, L, R, 0.5); ground(250, '#241f2c'); haze(280, 170, 190, 130, 0.9 * ramp(s, 1.8, 6.6), RED);
      for (let n = 0; n < 7; n++) flame(28 + n * 15, 232, 30, '255,206,130', ramp(s, 0.3 + n * 0.16, 0.8 + n * 0.16), n, now); cain(73, 262, now, 1, 6, 0); 
      for (let n = 0; n < 77; n++) { const r = Math.floor(n / 11), c = n % 11, q = 1.8 + (n / 77) * 4.6; flame(172 + c * 21 + Math.sin(n * 7.3) * 6, 232 - r * 25 + Math.sin(n * 4.1) * 6 * (r > 0), 22 + 7 * Math.sin(n * 2.7), r % 2 ? '240,130,80' : RED, ramp(s, q, q + 0.4), n, now); } cain(277, 262, now, 1, 9.4, 1); rage(277, 262, ramp(s, 2, 4));
    },
    seth({ now, p }) {
      // 亚当和夏娃中间：一个空圈还在，旁边亮起一点新的光
      const k = ease(p.on); sky(1); hills(182, L, R, 0.9); ground(182, '#2a2e38'); garden(182, 100, 1, now, (x) => Math.abs(x - 200) < 150, 0.45); hut(56, 212, 1.1); hut(-130, 214, 1.1, 0.7); hut(520, 214, 1.1, 0.7); plant('palm', 356, 208, 1.7, now, 1); him(122, 232, now, 1, 7.6); she(284, 234, now, 1, 7.4); gone(180, 236, 7, 1); haze(180, 236, 32, 26, 0.7, LAMP);
      for (let n = -8; n <= 8; n++) { shape([[228 + n * 3, 250], [228 + n * 4, 242, 228 + n * 4.4 + 3, 238 - Math.abs(n) * 0.4]]); ink(GOLD, 0.85, 1.5); } haze(228, 230, 80 * k, 64 * k, 1.3 * k); light(228, 231, 7 * k, '255,240,190', k); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU; seg(228 + Math.cos(a) * 15, 231 + Math.sin(a) * 14, 228 + Math.cos(a) * (n % 2 ? 23 : 29), 231 + Math.sin(a) * (n % 2 ? 21 : 27), '255,240,204', k, 1.5); } if (k > 0.4) for (let n = 0; n < 5; n++) { ell(lerp(190, 214, n / 4), 236 - 5 * Math.sin((n / 4) * Math.PI), 1.4, 1.4); fill(`rgba(${LAMP},${(k - 0.4) * 1.5})`); }
    },
    call({ now, p }) {
      // 傍晚，一家一家的光都亮着，声音一缕一缕升起来，上面的光也近了
      const k = p.on; air(0.24, 200); glory(200, lerp(-30, 24, k), lerp(0.4, 1, k), now, lerp(56, 92, k)); hills(170, L, R, 0.9); ground(170, '#28303c'); garden(170, 110, 1, now, (x, u) => u > 0.1 && FOLK.some(([a, b]) => Math.hypot(a - x, (b - u) * 90) < 22), 0.45); for (const [x, y, z] of [[44, 196, 0.8], [352, 194, 0.8], [-90, 200, 1], [490, 200, 1], [-260, 196, 0.9], [650, 198, 0.9]]) hut(x, y, z, 1);
      FOLK.forEach(([x, u, q], n) => { const m = ease(cl(k * 2.4 - q * 1.1)), y = 206 + u * 66, r = 3.4 + u * 2.4; if (m > 0.05) { const pts = [], len = (110 + 50 * q) * m; for (let z = 8; z < len; z += 7) pts.push([x + (200 - x) * 0.0022 * z + Math.sin(z * 0.03 + now + n) * 3, y - z]); for (let i = 1; i < pts.length; i++) seg(...pts[i - 1], ...pts[i], '255,232,176', 0.6 * m * (1 - i / pts.length), 1.4); for (let z = 0; z < 3; z++) { const t = (now * 0.14 + z / 3 + q) % 1, o = pts[Math.floor(t * pts.length)]; if (o) light(o[0], o[1], 2.1, '255,240,204', Math.sin(Math.PI * t) * m); } } light(x, y, r, n % 3 === 1 ? EVE : GOLD, 0.55 + 0.45 * m); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
