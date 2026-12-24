// 《历代志上》第 13 章故事版的画面：大家商议把约柜运回来，新车，乌撒，俄别以东的家。
// 光照《撒母耳记下》第 6 章：大卫 = 金加窄金额带，乌撒 = 沙黄，亚希约 = 橄榄绿，俄别以东一家 = 浅青，以色列人 = 蓝白，利未人与祭司 = 近白。
// 上帝不画样子，只有约柜上面的金光和从上面来的金光。乌撒那一刻不画击打：约柜的光亮起来，他的光灭了。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, SAUL, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const UZZAH = '240,206,150', AHIO = '190,214,140', OBED = '150,214,220', LEVI = '244,244,250';
const RND = (() => { const r = seeded(11013); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '所有的领袖，一同商议', set: 'council', dur: 7, p: {} },
  { at: '就派人到以色列各地', set: 'send', dur: 7.5, p: {} },
  { at: '我们没有去求问它', set: 'forgot', dur: 8, p: {} },
  { at: '全会众都说要这样做', set: 'agreed', dur: 7, p: {} },
  { at: '一直到北边的哈马口', set: 'far', dur: 8, p: {} },
  { at: '约柜就在那里', set: 'name', dur: 7.5, p: {} },
  { at: '放在一辆新车上', set: 'load', dur: 8, p: {} },
  { at: '拼尽全力欢庆', set: 'music', dur: 8, p: {} },
  { at: '他们到了基顿的禾场', set: 'stumble', dur: 7.5, p: {} },
  { at: '他就死在那里', set: 'uzza', dur: 7.5, p: {} },
  { at: '大卫发怒了', set: 'perez', dur: 7.5, p: {} },
  { at: '那一天大卫害怕上帝', set: 'fear', dur: 7.5, p: {} },
  { at: '而是转到迦特人俄别以东的家里', set: 'aside', dur: 7.5, p: {} },
  { at: '住了三个月', set: 'blessed', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, ring, seg, sky } = K;
  const S = chron(K), { above, ark, box, cart, curve, dav, day, dots, fade, folks, gone, haze, house, land, mat, mount, one, prints, pts, road, saul, shape, sheaf, shield, village, vine, wheat, who, words, zion } = S;
  /** 打粮食的平地：一圈石头围着，gap 石头圈破开几成 */
  const floor = (x, y, rx, ry, gap = 0) => { ell(x, y, rx, ry); fill('#3a3444'); ink(EARTH, 0.7, 1.2); for (let n = 0; n < 70; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 70]) * 0.88, u = x + Math.cos(a) * rx * d, v = y + Math.sin(a) * ry * d; seg(u, v, u + 6, v - 2 + RND[n + 140] * 4, '232,196,120', 0.7, 1); } for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU, near = Math.abs(a - 1.5) < 0.62, o = near ? gap * (0.35 + RND[n + 220] * 0.6) : 0; ell(x + Math.cos(a) * rx * (1 + o), y + Math.sin(a) * ry * (1 + o * 0.9), 8, 5.4, RND[n] - 0.5 + o * 3); fill(n % 2 ? '#46506c' : '#565e78'); ink(STONE, 0.9, 1); } };
  /** 乐声：一把小光点朝 dir 散开 */
  const notes = (x, y, now, a, dir, c, reach) => { if (a <= 0.01) return; for (let n = 0; n < 11; n++) { const q = (now * 0.4 + RND[n + 90]) % 1, d = dir + (RND[n + 130] - 0.5) * 1.3, u = 6 + q * (reach + 8); ell(x + Math.cos(d) * u, y + Math.sin(d) * u, 1.7, 1.7); fill(`rgba(${c},${0.9 * a * Math.sin(Math.PI * q)})`); } };
  return {
    council({ now, s }) {
      const k = ramp(s, 1, 5.4); S.cedarRoom(now, { win: 330, view: () => { sky(1); zion(330, 150, 0.12, now, {}); } }); mat(200, 256, 150); S.lamp(120, 246, now, 1, 1.1); S.lamp(280, 246, now + 2, 1, 1.1); dav(200, 204, 14, now, { crown: 1 }); [[70, 222], [96, 246], [58, 252], [140, 262], [262, 262], [304, 246], [330, 222], [344, 252]].forEach(([x, y], n) => { const big = n % 2; one(x, y, LAMP, big ? 9 : 6.6, 1, now); if (big) shield(x + (x < 200 ? -24 : 24), y + 4, 1); words(x, y - 6, 200, 210, LAMP, now + n * 0.7, k * 0.8, 6, 12); }); haze(200, 214, 150, 60, 0.7 * k);
    },
    send({ now, s }) {
      // 送信的人走到带牧场的城，那里的灯亮起来，人从那里出来
      const V = [[52, 152, 0.3], [346, 150, 0.3], [36, 224, 0.36], [366, 226, 0.36], [122, 262, 0.34], [286, 264, 0.34]]; day(0.36); land(122); zion(200, 176, 0.42, now, { lit: 0.9, wall: 1 }); dav(200, 192, 11, now, { crown: 1 }); V.forEach(([x, y, k], n) => { const q = ramp(s, 0.3 + n * 0.25, 3 + n * 0.25), a = ramp(s, 2.8 + n * 0.25, 4 + n * 0.25), P = curve([200, 196], [lerp(200, x, 0.3), 204], [lerp(200, x, 0.7), y + 8], [x, y]); village(x, y, k, 0.15 + 0.85 * a, now, n * 0.17); haze(x, y - 10, 46, 30, 0.8 * a); for (const d of [-1, 1]) S.sheep(x + d * 34, y + 11, 0.3, now, 1); prints(P, q, GOLD, 0.8, 0.07); if (q < 1) one(...P(q), LAMP, 5.6, 1, now); for (let m = 0; m < 4; m++) { const u = ramp(s, 4.4 + n * 0.15 + m * 0.2, 7.4) * 0.6; if (a > 0.6) { const [px, py] = P(1 - u + m * 0.16 * u); one(px + (RND[n * 4 + m] - 0.5) * 22, py + (RND[n * 4 + m + 40] - 0.5) * 16, m % 2 ? LEVI : LAMP, 4.6, a, now); } } });
    },
    forgot({ now, s }) {
      // 山上那间屋子里约柜一直在；路上的草长起来，没有人上去
      const k = ramp(s, 0.4, 6.8); sky(1); land(180); mount(120, 108, 128, 236, '#1f2a4c', PALE); house(120, 112, 1.05, now, { lit: 0.25 }); haze(120, 94, 60, 40, 0.8 + 0.15 * Math.sin(now)); const P = curve([330, 262], [250, 262], [216, 210], [150, 116]); road(P, 28, 8, 0.8 * (1 - 0.6 * k)); for (let n = 0; n < 90; n++) { const [x, y] = P(RND[n]), h = 15 * k * (0.5 + RND[n + 90] * 0.7) * lerp(1.2, 0.5, RND[n]), u = x + (RND[n + 180] - 0.5) * lerp(34, 9, RND[n]); shape([[u, y], [u + 1, y - h * 0.6, u + Math.sin(now + n) * 2, y - h]]); ink('140,190,140', 0.9, 1.3); } { const q = (s / 2.9) % 1; ell(lerp(440, 60, q), 40 - Math.sin(q * Math.PI) * 18, 7.5, 7.5); fill(`rgba(233,215,166,${0.85 * Math.sin(Math.PI * q)})`); } saul(lerp(300, 392, k), 232, 11, now, { a: lerp(0.9, 0.5, k) });
    },
    agreed({ now, s }) {
      const k = ramp(s, 0.6, 5); sky(1); land(140); dav(200, 164, 14, now, { crown: 1 }); pts(80, 200, 224, 190, 42, 4).forEach(([x, y], n) => { const e = Math.hypot((x - 200) / 200, (y - 190) / 80), a = ramp(k, e * 0.6, e * 0.6 + 0.3); haze(x, y, 18, 15, 0.5 * a); one(x, y - Math.sin(Math.PI * a) * 9, a > 0.5 ? '255,236,196' : LAMP, 5.2, lerp(0.6, 1, a), now); if (n % 3 === 0) { const q = (now * 0.35 + RND[n]) % 1; ell(lerp(x, 200, q), lerp(y - 6, 168, q) - Math.sin(Math.PI * q) * 12, 1.7, 1.7); fill(`rgba(255,226,158,${a * Math.sin(Math.PI * q)})`); } });
    },
    far({ now, s }) {
      // 一条长长的地：左下是埃及边上的河，右上是哈马的雪山；两头的人都往中间走
      const t = ramp(s, 0.4, 7); day(0.34); land(92); shape([[210, 92], [250, 74, 272, 70], [294, 56, 312, 58], [330, 44, 352, 50], [376, 42, 398, 56], [430, 58, 520, 92]]); g.closePath(); fill('#25315a'); ink(PALE, 0.9, 1.4); shape([[284, 66], [298, 56, 312, 58], [330, 44, 352, 50], [376, 42, 398, 56], [412, 58, 424, 63], [404, 62, 392, 66], [378, 56, 362, 64], [344, 58, 330, 66], [314, 62, 284, 66]]); g.closePath(); fill('#cfd9ee'); S.town(376, 118, 0.3, now, 0.8); shape([[-60, 300], [-20, 262, 20, 256], [44, 250, 40, 226], [36, 212, -20, 206], [L, 200]]); ink('30,84,128', 1, 22); shape([[-60, 300], [-20, 262, 20, 256], [44, 250, 40, 226], [36, 212, -20, 206], [L, 200]]); ink('120,180,226', 0.8, 1.2); for (const [x, y, h] of [[66, 238, 44], [84, 250, 34], [16, 200, 36]]) K.palm(x, y, h, 0.9);
      mount(206, 146, 66, 196, '#2a3356', EARTH); house(206, 150, 0.52, now, { lit: 0.9 }); haze(206, 136, 60, 40, 0.9); const A = curve([60, 262], [120, 262], [150, 232], [186, 200]), Z = curve([372, 124], [330, 170], [280, 170], [228, 200]); road(A, 18, 10, 0.7); road(Z, 6, 12, 0.7); for (const [P, sd] of [[A, 0], [Z, 100]]) for (let n = 0; n < 32; n++) { const q = cl(t * 1.3 - RND[n + sd] * 0.75); if (q <= 0) continue; const [x, y] = P(q * (0.75 + RND[n + sd + 50] * 0.25)); one(x + (RND[n + sd + 200] - 0.5) * 12, y + (RND[n + sd + 300] - 0.5) * 18, LAMP, 4.4, 1, now); } dav(206, 218, 11, now, { crown: 1 });
    },
    name({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.4, 6.4); S.room(now, { FY: 206 }); g.save(); g.beginPath(); g.rect(296, 96, 66, 110); fill('#101a36'); g.clip(); sky(1); for (let n = 0; n < 9; n++) one(306 + RND[n + 7] * 46, 192 + RND[n + 27] * 20, LAMP, 5.2, t, now); g.restore(); box(296, 96, 66, 110, null, WOOD, 1, 4); box(288, 88, 82, 9, '#6a4a2e', WOOD, 1, 1.2); haze(166, 150, 120 + 60 * k, 100 + 40 * k, 0.6 + 0.8 * k, '255,236,190'); ark(166, 244, 1.5, now, { glow: 0.4 + 0.8 * k }); for (let n = 0; n < 40; n++) { const q = (RND[n] + now * 0.06) % 1; ell(166 + (RND[n + 50] - 0.5) * 110 * (0.4 + q), 112 - q * 96, 1.9, 1.9); fill(`rgba(255,240,196,${k * Math.sin(Math.PI * q)})`); } dav(lerp(372, 332, t), 232, 12, now, { crown: 1 });
    },
    load({ now, s }) {
      const t = ramp(s, 0.6, 4.4), up = t >= 1; day(0.55); land(146); mount(40, 116, 150, 212, '#26304e', EARTH); house(44, 122, 0.95, now, { lit: 0.7 }); cart(196, 252, 0.92, now, { load: up ? 1 : 0, gifts: 0, cows: 1, step: s > 5 ? now * 3 : 1.6 }); if (!up) { const x = lerp(66, 238, t), y = lerp(136, 216, t) - Math.sin(Math.PI * t) * 16; ark(x, y, 0.62, now, { glow: 1 }); for (const e of [-1, 1]) for (const d of [0, 7]) one(x + e * (48 + d * 0.6), y - 4 + d, LAMP, 5.6, 1, now); } who(lerp(96, 146, ramp(s, 4, 5.4)), 236, 9.5, now, UZZAH); who(lerp(330, 372, ramp(s, 4, 5.4)), 212, 9.5, now, AHIO); haze(238, 206, 90, 60, 0.8 * ramp(s, 4, 6));
    },
    music({ now, s }) {
      const a = (n) => ramp(s, 0.2 + n * 0.9, 1.2 + n * 0.9), x0 = lerp(-12, 14, s / 8); day(0.5); land(138); cart(x0 + 104, 180, 0.52, now, { load: 1, gifts: 0, cows: 1, step: now * 3 }); who(x0 + 82, 170, 6.6, now, UZZAH); who(x0 + 226, 168, 6.6, now, AHIO); dav(x0 + 266, 158, 12, now, { crown: 1 }); folks(pts(34, 200, 262, 210, 7, 3).map(([x, y], n) => [x, y - Math.abs(Math.sin(s * 3.2 + n)) * 6]), now, { r: 5, a: 0.9 }); [[40, 0], [112, 1], [186, 2], [252, 3], [312, 4]].forEach(([x, n]) => { const y = 242 + (n % 2) * 3; haze(x, y - 22, 54, 48, 0.8 * a(n)); fade(0.35 + 0.65 * a(n), () => { if (n === 0) S.lyre(x, y, 0.98, now, a(0)); else if (n === 1) S.harp(x, y, 0.9, now, a(1)); else if (n === 2) S.drum(x, y - 18, 1.15, Math.sin(s * 9) * 0.09); else if (n === 3) S.cymbals(x, y - 18, 1.2, 0.5 + 0.5 * Math.sin(s * 6)); else S.trumpet(x, y - 14, 1.15, -0.35); }); notes(n === 4 ? x + 66 : x, n === 4 ? y - 40 : y - 50, now + n * 0.3, a(n), n === 4 ? -0.35 : -1.57, GOLD, 30); });
    },
    stumble({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.7, 3.3), h = ramp(s, 3.6, 5); day(0.46); land(140); floor(200, 238, 206, 34); for (const [x, y] of [[26, 176], [54, 170], [362, 176], [336, 170]]) sheaf(x, y, 1); const x = lerp(-10, 96, t); at(x + 46, 258, 0.1 * k, () => cart(-46, 0, 1.12, now, { roll: x / 26, load: 1, gifts: 0, cows: 1, step: k > 0 ? 1.6 : now * 4 })); S.dust(306, 262, 50, now, k * (1 - 0.7 * h)); ell(318, 266, 15, 6); fill('#565e78'); ink('196,206,230', 1, 1.3); who(lerp(x - 34, x - 4, h), lerp(236, 196, h), 12, now, UZZAH); who(x + 266, 222, 10, now, AHIO); if (h > 0) for (let n = 0; n < 7; n++) { const q = n / 6; ell(lerp(x + 6, x + 30, q), lerp(192, 188, q), 1.7, 1.7); fill(`rgba(${UZZAH},${h})`); }
    },
    uzza({ now, s }) {
      const k = ramp(s, 0.6, 2.4), d = ramp(s, 3, 5.4); sky(0.7); land(150); floor(200, 244, 214, 34); haze(248, 170, 130 + 70 * k, 100 + 60 * k, 1.2 * k * (1 - 0.45 * d), '255,240,204'); ark(248, 224, 1.25, now, { glow: 0.6 + 0.7 * k, poles: 1 }); const x = lerp(136, 92, k), y = lerp(212, 236, k); who(x, y, 13, now, UZZAH, 1 - ramp(s, 2, 3.4)); gone(92, 236, 13, UZZAH, ramp(s, 2.4, 3.6)); who(lerp(372, 404, d), lerp(238, 206, d), 9.5, now, AHIO); S.veil(0.16 * d);
    },
    perez({ now, s }) {
      const g0 = ramp(s, 1.4, 4.4), t = ramp(s, 0.4, 3); sky(0.8); land(146); floor(178, 212, 142, 32, g0); gone(178, 212, 12, UZZAH); haze(330, 176, 60 + 60 * t, 50 + 40 * t, 1.1 * t, '255,120,90'); dav(334, 180, lerp(12, 16, t), now, { crown: 1 }); folks([[30, 182], [52, 172], [16, 200], [72, 180]], now, { r: 5.6, a: 0.7 });
    },
    fear({ now, s }) {
      // 路通到城门，约柜停在半路；他自己往后退
      const t = ramp(s, 1.2, 5.6); sky(1); land(136); zion(68, 164, 0.5, now, { lit: 0.7, wall: 1, house: 1 }); const P = curve([84, 180], [110, 230], [200, 262], [330, 252]); road(P, 12, 40, 0.7); haze(300, 206, 150, 100, 1, '255,236,190'); ark(300, 246, 1.05, now, { glow: 1.1 }); const x = lerp(196, 122, t), y = lerp(232, 210, t); prints((q) => [lerp(200, x + 14, q), lerp(252, y + 18, q)], t, GOLD, 1.2, 0.1); dav(x, y, lerp(14, 9, t), now, { crown: 1, a: lerp(1, 0.6, t) });
    },
    aside({ now, s }) {
      const t = ramp(s, 0.2, 6.4), A = curve([200, 268], [204, 230], [150, 200], [84, 176]), Z = curve([200, 268], [220, 236], [270, 236], [316, 228]); sky(0.95); land(140); zion(70, 162, 0.46, now, { lit: 0.6, wall: 1, house: 1 }); house(340, 218, 1.05, now, { lit: 0.4 + 0.6 * t }); road(A, 28, 10, 0.55); road(Z, 28, 20, 0.85); const [x, y] = Z(t * 0.62); S.borne(x, y, 0.6, now, 1, t < 1 ? s * 4 : 0); who(312, 236, 9.5, now, OBED); const [u, v] = A(0.2 + t * 0.62); dav(u, v - 6, lerp(12, 8.5, t), now, { crown: 1, a: 0.85 });
    },
    blessed({ now, s }) {
      // 三个月：月亮缺了又圆三次；葡萄、羊、麦子、孩子都多起来
      const u = cl(s / 7) * 3, t = ramp(s, 0.4, 7); sky(1); { const a = u >= 3 ? 1 : u % 1; g.save(); ell(330, 40, 14, 14); g.clip(); ell(330, 40, 14, 14); fill('#e9d7a6'); ell(330 - 30 * a, 40, 15, 15); fill('#0d1530'); g.restore(); ring(330, 40, 14, GOLD, 0.4, 1); haze(330, 40, 40, 40, 0.7 * a); } land(146); above(200, 0.55 * t, now); g.save(); g.beginPath(); g.rect(L, 0, 100 - L, 400); g.rect(300, 0, R, 400); g.clip(); wheat(166, 20, now, { n: 170, a: t }); g.restore(); house(200, 218, 1.35, now, { lit: 1 }); haze(200, 184, 140, 80, 1); ark(200, 250, 0.52, now, { glow: 1 }); for (const [x, d] of [[34, 0.1], [76, 0.3]]) fade(ramp(t, d, d + 0.3), () => vine(x, 224, 1.15, now)); for (let n = 0; n < 8; n++) fade(n < 2 ? 1 : ramp(t, n * 0.1, n * 0.1 + 0.15), () => S.sheep(312 + (n % 4) * 25 + (n > 3 ? 12 : 0), 222 + ((n / 4) | 0) * 18, 0.72, now, 0)); for (let n = 0; n < 9; n++) who(24 + n * 15 + (n % 2) * 4, 240 + (n % 3) * 11, n < 3 ? 8 : 5, now, OBED, n < 3 ? 1 : ramp(t, n * 0.09, n * 0.09 + 0.2)); for (let n = 0; n < 3; n++) fade(ramp(t, 0.4 + n * 0.15, 0.6 + n * 0.15), () => jar(284 + n * 17, 262, 24, 1));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
