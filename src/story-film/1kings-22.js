// 《列王纪上》第 22 章故事版的画面：四百个先知都说好，只有米该雅说真话；亚哈改了装上战场，随手的一箭射中他；太阳落下，他死在战车里。最后是约沙法的船和两边的新王。
// 光：亚哈 = 紫，约沙法 = 蓝（都有窄金额带），米该雅 = 淡米黄，西底家 = 赭橙，众先知 = 灰粉，亚兰人 = 暗红，亚哈谢 = 浅紫红，约兰 = 浅蓝绿。
// 耶和华和天上的万军只画光；亚哈的死只画战车上的光暗下去、成了一圈。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, BAAL, EARTH, IVORY, JEHOSHAPHAT, MICAIAH, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

const ARAM = '232,112,86', PROPH = '226,186,196', ZED = '236,158,92', AHAZIAH = '226,150,226', JEHORAM = '130,214,214', GREY = '128,122,140';
const RND = (() => { const r = seeded(22022); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '南边犹大的王约沙法来见亚哈', set: 'ally', dur: 7.5, p: {} },
  { at: '亚哈召来约四百个先知', set: 'fourhundred', dur: 7.5, p: {} },
  { at: '还有没有别的先知', set: 'another', dur: 7.5, p: {} },
  { at: '做了几个铁角', set: 'horns', dur: 7.5, p: {} },
  { at: '劝他也说好话', set: 'summon', dur: 7.5, p: {} },
  { at: '亚哈不信', set: 'truth', dur: 7.5, p: {} },
  { at: '像没有牧人的羊群', set: 'sheep', dur: 8, p: {} },
  { at: '天上的万军站在左右', set: 'heaven', dur: 8, p: {} },
  { at: '亚哈把米该雅关进监牢', set: 'prison', dur: 8, p: {} },
  { at: '亚哈改了装', set: 'disguise', dur: 7.5, p: {} },
  { at: '以为他就是', set: 'mistake', dur: 8, p: {} },
  { at: '一箭射中了亚哈', set: 'arrow', dur: 7.5, p: {} },
  { at: '到晚上就死了', set: 'sunset', dur: 8, p: {} },
  { at: '人们在池子边冲洗他的战车', set: 'pool', dur: 8, p: {} },
  { at: '在耶路撒冷作王二十五年', set: 'judah', dur: 7.5, p: {} },
  { at: '他造了大船', set: 'ships', dur: 8, p: {} },
  { at: '约沙法死后', set: 'sons', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = divided(K), { above, chariot, crown, curve, day, fade, folks, haze, jeru, king, land, one, out: ringOut, prints, pts, road, samaria, say, shape, spear, sun, tomb, veil, vision, who, wild } = S;
  /** 巴力的石柱：底宽顶窄、顶上斜着削平的粗石，立在几块矮石上；gray 换成灰的 */
  const baalStone = (x, y, k, gray = 0) => at(x, y, 0, () => { g.scale(k, k); const c = gray ? '232,216,190' : '250,170,140'; for (const [u, w] of [[-10, 9], [1, 10], [11, 8]]) { path([[u - w * 0.6, 1], [u - w * 0.5, -5], [u + w * 0.45, -6], [u + w * 0.6, 1]]); g.closePath(); fill(gray ? '#454b62' : '#5c3834'); ink(c, 0.8, 0.8); } path([[-10, -5], [-8.6, -20], [-7, -38], [-3, -41], [5, -37], [6.4, -26], [8.4, -16], [10, -5]]); g.closePath(); fill(gray ? '#59607c' : '#83483f'); ink(c, 1, 0.9); path([[-7, -38], [-2, -34], [5, -37]]); ink(c, 0.6, 0.7); path([[-2, -34], [-1, -22], [-3, -6]]); ink(c, 0.4, 0.7); });
  const ahab = (x, y, r, now, a = 1) => king(x, y, r, now, AHAB, a), jeho = (x, y, r, now, a = 1) => king(x, y, r, now, JEHOSHAPHAT, a), mic = (x, y, r, now, a = 1) => who(x, y, r, now, MICAIAH, a);
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.3 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  const car = (x, y, k, now, c, { run = 1, dir = 1, horses = 1 } = {}) => chariot(x, y, k, now, { run, dir, horses, c: '#5a3c28', line: '222,176,116', coat: ['#4a3c4c', LAMP, c] });
  /** 一对铁角，绑在一条皮带上，平放着 */
  const irons = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); seg(-26, 0, 26, 0, '150,104,70', 1, 6); for (const d of [-1, 1]) { shape([[d * 13, -3], [d * 40, -4, d * 52, -22], [d * 60, -36, d * 52, -58], [d * 74, -34, d * 62, -12], [d * 48, 8, d * 13, 7]]); g.closePath(); fill('#5d6880'); ink('214,226,246', 1, 1.6); seg(d * 28, -3, d * 30, 5, '214,226,246', 0.7, 1); seg(d * 42, -10, d * 49, -1, '214,226,246', 0.7, 1); seg(d * 53, -24, d * 65, -20, '214,226,246', 0.7, 1); } }));
  /** 狗：侧身低头，头朝左 */
  const dog = (x, y, k, now, n = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, -8, 12, 17]) { path([[e, -14], [e + 1, -7], [e - 1, 0]]); ink('196,160,126', 1, 3); } shape([[-18, -20], [0, -27, 18, -22], [24, -16, 19, -11], [0, -9, -16, -12]]); g.closePath(); fill('#5a4438'); ink('216,180,146', 1, 1.3); shape([[19, -21], [30, -26 + Math.sin(now * 5 + n) * 3, 33, -34]]); ink('216,180,146', 1, 2); const h = Math.sin(now * 4 + n) * 1.4; path([[-14, -21], [-24, -16 + h], [-36, -5 + h], [-33, -1 + h], [-24, -5 + h], [-14, -11]]); g.closePath(); fill('#5a4438'); ink('216,180,146', 1, 1.3); path([[-23, -16 + h], [-20, -24 + h], [-17, -15 + h]]); g.closePath(); fill('#4a362c'); ink('216,180,146', 1, 1); });
  /** 大船：船身弯，两头翘，一根桅，一张方帆。(x, y) 是水线中间；br 0–1 断成两截 */
  const ship = (x, y, k, now, br = 0) => at(x, y, Math.sin(now * 0.9 + x) * 0.03 * (1 - br), () => { g.scale(k, k); for (const d of [-1, 1]) at(d * br * 16, br * 12, d * br * 0.42, () => { path(d < 0 ? [[-86, -40], [-78, -46], [-66, -24], [-36, -14], [3, -13], [-4, -4], [5, 4], [-2, 14], [-44, 12], [-70, -4]] : [[86, -44], [77, -50], [66, -26], [36, -14], [3, -13], [-4, -4], [5, 4], [-2, 14], [44, 12], [70, -4]]); g.closePath(); fill('#5a3f30'); ink('240,200,150', 1, 1.6); for (const v of [-6, 3]) seg(d * 6, v, d * 62, v - 6, '240,200,150', 0.45, 1); for (let n = 0; n < 4; n++) seg(d * (14 + n * 12), -8, d * (22 + n * 13), 20, WOOD, 0.9, 1.8); }); at(0, -12, br * 1.05, () => { seg(0, 0, 0, -92, WOOD, 1, 4); seg(-42, -82, 42, -82, WOOD, 1, 2.6); if (br < 0.5) { path([[-40, -80], [40, -80], [44, -28], [-44, -28]]); g.closePath(); fill('#b9a888'); ink('255,242,214', 1, 1.4); for (const u of [-20, 0, 20]) seg(u, -80, u * 1.08, -28, '110,92,74', 0.6, 1); } else { path([[-40, -80], [-8, -80], [-20, -52], [-36, -34]]); g.closePath(); fill('#b9a888'); ink('255,242,214', 1, 1.2); path([[12, -80], [40, -80], [34, -46], [22, -58]]); g.closePath(); fill('#b9a888'); ink('255,242,214', 1, 1.2); } }); });
  const gateFloor = (now) => { day(0.35); S.gateway(now, { lit: 0.6 }); };
  return {
    ally({ now, s }) {
      day(0.5); land(150); samaria(330, 206, 0.7, now, { lit: 0.8 }); const t = ramp(s, 0, 3.2), k = ramp(s, 4, 6); road(curve([-160, 268], [40, 262], [160, 270], [300, 226]), 36, 14, 0.7); const x = lerp(-70, 82, t); jeho(x - 5, 196, 12, now); car(x, 256, 0.9, now, JEHOSHAPHAT, { run: t < 1 ? 1 : 0 }); ahab(lerp(300, 226, t), lerp(230, 246, t), 13, now); vision(126, 98, 100, 46, ramp(s, 3.2, 4.4), () => { S.hebron(140, 118, 0.42, now, { lit: 0.6, gate: 0.3 }); for (let n = 0; n < 7; n++) one(96 + n * 14, 130, ARAM, 3.4, 1, now); }); say(226, 246, Math.PI, now, AHAB, k * (1 - ramp(s, 6.6, 7.4)), 40, 18, 0.35);
    },
    fourhundred({ now, s }) {
      gateFloor(now); ahab(150, 206, 12.5, now); jeho(226, 206, 12.5, now); const k = ramp(s, 0.2, 3); for (let n = 0; n < 200; n++) { const q = cl(k * 1.5 - RND[n] * 0.5), x = lerp(RND[n + 200] < 0.5 ? L - 40 : R + 40, L + 70 + RND[n + 400] * (R - L - 140), q), y = 234 + RND[n + 600] * 60; one(x, y - Math.abs(Math.sin(s * 4 + n)) * 4 * ramp(s, 3.4, 4.4) * (s < 7.4 ? 1 : 0), PROPH, 4.4, 1, now); } for (const x of [40, 120, 200, 280, 360]) say(x, 236, -1.57, now, PROPH, ramp(s, 3.4, 4.4), 40, 12, 0.6);
    },
    another({ now, s }) {
      gateFloor(now); jeho(262, 216, 13, now); ahab(140, 216, 13, now, 1 - 0.25 * ramp(s, 4, 6)); for (let n = 0; n < 60; n++) one(L + 60 + RND[n] * (R - L - 120), 262 + RND[n + 60] * 30, PROPH, 4.4, 0.6, now); say(262, 216, Math.PI, now, JEHOSHAPHAT, ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.2, 2.8)), 60, 18, 0.4); vision(200, 96, 116, 50, ramp(s, 2.2, 3.6), () => { mic(264, 116, 11, now); const k = ramp(s, 4, 6); ahab(140, 84, 6.5, now); S.haze(264, 114, 50, 40, 0.4); if (k > 0) { path([[172, 136], [190, 118], [188, 108], [210, 92], [208, 82], [232, 62]]); ink(AHAB, k, 2.2); } });
    },
    horns({ now, s }) {
      gateFloor(now); for (const [x, c] of [[118, AHAB], [282, JEHOSHAPHAT]]) { S.box(x - 26, 178, 52, 34, '#4a3c50', IVORY, 1, 1.5); S.box(x - 26, 150, 9, 62, '#4a3c50', IVORY, 1, 1.5); S.folded(x + 42, 214, 0.5, c === AHAB ? '#5a3c78' : '#2f4684', c); } ahab(124, 166, 12.5, now); jeho(288, 166, 12.5, now); for (let n = 0; n < 60; n++) one(L + 60 + RND[n] * (R - L - 120), 270 + RND[n + 60] * 22, PROPH, 4.4, 0.8, now); const k = ramp(s, 0.4, 2), p = s > 2.6 && s < 7 ? Math.sin((s - 2.6) * 2.4) * 16 : 0; who(104, 238, 11, now, ZED); at(166 + p * 0.6, 250, 0.6, () => irons(0, 0, 0.5 * k + 0.01, k)); vision(320, 92, 74, 40, ramp(s, 3, 4.4), () => { for (let n = 0; n < 12; n++) one(296 + (n % 6) * 13 + ramp(s, 4.4, 6.6) * 16, 86 + Math.floor(n / 6) * 14, ARAM, 4, 1 - 0.7 * ramp(s, 4.4, 6.8), now); });
    },
    summon({ now, s }) {
      sky(1); land(156); S.hebron(330, 184, 0.5, now, { lit: 0.7 }); road(curve([-160, 268], [60, 262], [200, 262], [330, 192]), 34, 12, 0.7); const t = ramp(s, 0, 7.4), x = lerp(70, 196, t); one(x + 44, 240, PROPH, 9, 1, now); mic(x, 248, 13, now); say(x + 44, 240, Math.PI, now, PROPH, ramp(s, 0.6, 1.4) * (1 - ramp(s, 3, 3.6)), 20, 13, 0.5); const k = ramp(s, 3.6, 5.4); above(x, 0.8 * k, now); say(x, 248, 0, now, MICAIAH, ramp(s, 5, 5.8), 26, 17, 0.4); prints((q) => [lerp(60, x - 14, q), 264], 1, MICAIAH, 1, 0.09);
    },
    truth({ now, s }) {
      gateFloor(now); jeho(312, 206, 11, now, 0.85); ahab(250, 214, 13, now); const t = ramp(s, 0, 2); mic(lerp(-20, 104, t), 230, 12.5, now); say(104, 230, 0, now, PROPH, ramp(s, 2, 2.6) * (1 - ramp(s, 3.6, 4.2)), 70, 20, 0.4); say(250, 214, Math.PI, now, AHAB, ramp(s, 4.4, 5.2), 80, 20, 0.45); haze(104, 230, 70, 50, 0.7 * ramp(s, 5.6, 7)); for (let n = 0; n < 60; n++) one(L + 60 + RND[n] * (R - L - 120), 274 + RND[n + 60] * 20, PROPH, 4.4, 0.6, now);
    },
    sheep({ now, s }) {
      sky(1); for (const [x, t, w, c] of [[-240, 96, 230, '#1f2f4c'], [70, 74, 230, '#253a4e'], [330, 92, 220, '#1f2f4c'], [640, 84, 260, '#253a4e']]) S.hill(x, t, w, 240, c); g.fillStyle = '#1a2440'; g.fillRect(L, 236, R - L, 400); const k = ramp(s, 1, 6.6), f = ramp(s, 0.4, 2.2); if (f < 0.98) ahab(200, 206, 12, now, 1 - f); S.crown(200, 262, 1.3, 0.6); for (let n = 0; n < 24; n++) { const a = RND[n] * 6.283, x0 = 200 + Math.cos(a) * (18 + RND[n + 30] * 62), y0 = 232 + Math.sin(a) * 18, x1 = -60 + RND[n + 60] * 520, y1 = 128 + RND[n + 90] * 150, q = cl(k * 1.3 - RND[n + 120] * 0.3); S.sheep(lerp(x0, x1, q), lerp(y0, y1, q), lerp(0.4, 0.66, (y1 - 128) / 150), q > 0 && q < 1 ? s * 5 + n : n, 0); } mic(40, 278, 11, now);
    },
    heaven({ now, s }) {
      sky(1); haze(200, 20, 340, 130, 1); haze(200, 16, 110, 70, 1, '255,246,214'); for (let n = 0; n < 90; n++) { const e = n % 2 ? 1 : -1, u = RND[n], x = 200 + e * (96 + u * 420), y = 34 + RND[n + 100] * 62 + Math.abs(u - 0.2) * 20; one(x, y, '255,246,220', 3 + RND[n + 200] * 2, 0.95, now); } land(214); const t = ramp(s, 2, 5), P = curve([276, 64], [250, 110], [230, 160], [200, 222]), [x, y] = P(t); const k = ramp(s, 5, 7.4); for (let n = 0; n < 90; n++) { const X = L + 60 + RND[n + 300] * (R - L - 120), Y = 238 + RND[n + 400] * 52, q = cl(k * 1.8 - Math.abs(X - 200) / 320); one(X, Y, PROPH, 4.8, 1 - q, now); if (q > 0) one(X, Y, GREY, 4.8, q, now); } if (t < 1) one(x, y, t < 0.4 ? '255,246,220' : '196,188,200', 7, 1, now); ahab(200, 224, 11, now, 1); prints((q) => P(q), t, '206,198,216', 1.1, 0.07);
    },
    prison({ now, s }) {
      sky(0.5); land(120); g.fillStyle = '#2a2638'; g.fillRect(L, 120, R - L, 500); for (let r = 0; r < 5; r++) for (let n = 0; n < 24; n++) { const x = L + n * 54 + (r % 2) * 24, y = 124 + r * 38 + (RND[r * 24 + n] - 0.5) * 6, w = 44 + RND[r * 24 + n + 120] * 10; path([[x, y + 4], [x + w * 0.4, y], [x + w, y + 5], [x + w - 2, y + 32], [x + w * 0.5, y + 35], [x + 2, y + 30]]); g.closePath(); fill('#322d44'); ink(EARTH, 0.35, 1); } const a = ramp(s, 0.4, 1.2) * (1 - ramp(s, 1.8, 2.6)); path([[96, 252], [90, 176], [120, 142], [196, 134], [276, 146], [306, 180], [300, 252]]); g.closePath(); fill('#0b0c18'); ink('246,214,170', 1, 2); const d = ramp(s, 2.6, 4.6); who(lerp(330, 356, d), 96, 9, now, ZED, 1 - 0.3 * d); for (let n = 0; n < 6; n++) { const b = n * 1.05; seg(200 + Math.cos(b) * 16, 100 + Math.sin(b) * 16, 200 + Math.cos(b) * 25, 100 + Math.sin(b) * 25, '255,190,140', a, 1.8); } if (s < 2.6) who(lerp(330, 232, ramp(s, 0, 0.8)), 100, 9, now, ZED); mic(lerp(200, 190, d), lerp(100, 226, d), 12, now, lerp(1, 0.75, d)); const f = ramp(s, 4.8, 6); if (f > 0) { S.cakeOn(238, 240, 8, f, 1); fade(f, () => S.bowl(266, 242, 0.7, 0.4, 1)); } const b = ramp(s, 3.8, 5); for (const [y0, y1] of [[166, 158], [194, 200]]) { seg(74, y0, lerp(74, 322, b), lerp(y0, y1, b), '60,40,30', b, 10); seg(74, y0, lerp(74, 322, b), lerp(y0, y1, b), WOOD, b, 6); } ahab(74, 96, 11, now); say(190, 226, -1.2, now, MICAIAH, ramp(s, 6, 7), 50, 18, 0.35);
    },
    disguise({ now, s }) {
      day(0.4); wild(150); S.hebron(350, 166, 0.46, now, { lit: 0.5, gate: 0.2 }); S.booth(70, 206, 1.7, 0.8); const k = ramp(s, 1, 3.4); jeho(258, 222, 13, now); who(140, 230, 12.5, now, k < 0.6 ? AHAB : '196,186,206', 1 - 0.15 * k); crown(lerp(140, 76, k), lerp(215, 256, k) - Math.sin(k * Math.PI) * 20, 1.45, 1); fade(ramp(s, 1, 2.4), () => S.folded(76, 278, 1, '#5a3c78', AHAB)); fade(1, () => { S.shield(176, 262, 0.7, 0.2); spear(196, 270, 56, 1, 0.1); }); folks(pts(18, 300, 272, 170, 10, 5), now, { r: 4.8 }); haze(258, 212, 60, 50, 0.8 * ramp(s, 3.6, 5.6), JEHOSHAPHAT);
    },
    mistake({ now, s }) {
      day(0.5); wild(140); const a = ramp(s, 0, 2.6), y0 = ramp(s, 3.6, 4.6), b = ramp(s, 5, 8); jeho(195, 176, 12, now); car(200, 236, 0.9, now, JEHOSHAPHAT, { run: 0 }); const C = [[-1, 60, 196], [-1, 24, 236], [-1, 70, 276], [1, 340, 196], [1, 376, 240], [1, 334, 278], [-1, -60, 214], [-1, -80, 264], [1, 470, 214], [1, 480, 266]]; C.forEach(([e, x, y], n) => { const far = e < 0 ? -190 : 590, X = b > 0 ? lerp(x, far, b * 0.2) : lerp(far, x, a), dir = (b > 0 ? 1 : -1) * e; one(X - 5 * dir, y - 39, ARAM, 6, 1, now); car(X, y, 0.56, now, ARAM, { run: (a < 1 || b > 0) && s < 7.9 ? 1 : 0, dir }); }); for (const d of [0, Math.PI]) say(195, 176, d, now, JEHOSHAPHAT, y0 * (1 - ramp(s, 6, 7)), 60, 20, 0.5);
    },
    arrow({ now, s }) {
      day(0.45); wild(150); folks(pts(34, 60, 252, 150, 30, 7), now, { r: 4.8, c: ARAM }); one(86, 212, ARAM, 9, 1, now); const d = ramp(s, 0.4, 2.2), t = ramp(s, 2.4, 3.8), k = ramp(s, 3.8, 4.4); S.bow(110, 212, 0.9, 0, d * (1 - ramp(s, 2.35, 2.5))); who(296, 187, 11.5, now, '196,186,206', 1 - 0.45 * ramp(s, 4, 6.4)); car(302, 250, 0.95, now, '196,186,206', { run: 0 }); const P = curve([118, 210], [160, 120], [236, 120], [288, 184]); if (t < 1) { const [x, y] = P(t), [u, v] = P(Math.min(1, t + 0.02)); if (d > 0.5) S.arrow(x, y, 0.8, Math.atan2(v - y, u - x)); } for (let n = 0; n < 24; n++) if (n / 24 < t) { const [x, y] = P(n / 24); ell(x, y, 1.3, 1.3); fill(`rgba(255,226,170,${0.8 * (1 - ramp(s, 5, 7))})`); } haze(296, 187, 50, 44, k * (1 - ramp(s, 4.4, 5.4)), '255,200,160'); vision(196, 84, 78, 44, ramp(s, 4.4, 5.8), () => { for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { const x = 132 + n * 16 + (r % 2) * 8, y = 54 + r * 13; if (r === 2 && n > 2 && n < 6) continue; path([[x - 7, y], [x + 7, y], [x + 6, y + 11], [x, y + 16], [x - 6, y + 11]]); g.closePath(); fill('#7d5a3c'); ink('246,206,150', 0.95, 1); } S.arrow(188, 84, 1, 0.5); });
    },
    sunset({ now, s }) {
      const t = ramp(s, 0, 5); day(lerp(0.75, 0.05, t)); if (t < 0.99) sun(70, lerp(60, 164, t), 14, now); g.fillStyle = '#1d2442'; land(150); g.fillRect(L, 151, R - L, 400); haze(70, 156, 200, 34, 0.7 * (1 - ramp(s, 5, 7.4)), '255,150,90'); const k = ramp(s, 1.6, 5.4), h = ramp(s, 5.4, 8); if (k < 0.98) who(206, 180, 12, now, '196,186,206', 1 - 0.95 * k);  for (const e of [-1, 1]) if (h < 0.5) one(206 + e * 24, 212, LAMP, 5.6, 1 - h, now); car(212, 246, 1, now, '196,186,206', { run: 0 }); if (k > 0.7) out(206, 180, 10.5, AHAB, (k - 0.7) * 3.3); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (90 + RND[n] * 120 + h * 240), 222 + RND[n + 50] * 66, LAMP, lerp(5, 3.6, h), 1 - 0.7 * h, now); } for (const d of [-0.5, Math.PI + 0.5]) say(200, 268, d, now, LAMP, ramp(s, 5.2, 5.8) * (1 - ramp(s, 7, 7.8)), 80, 26, 0.4);
    },
    pool({ now, s }) {
      sky(1); land(150); samaria(326, 192, 0.62, now, { lit: 0.6 }); tomb(56, 212, 0.62, { shut: 1 }); S.pool(236, 230, 74, 16, now); car(126, 236, 0.8, now, AHAB, { run: 0, horses: 0 }); const k = ramp(s, 0.6, 5); for (const [x, y] of [[84, 246], [156, 216]]) one(x, y, LAMP, 7, 1, now); for (let n = 0; n < 10; n++) { const q = (((now * 0.7 + n / 10) % 1) + 1) % 1; ell(lerp(106, 150, RND[n]) + q * 6, lerp(206, 246, q), 1.6, 2.6); fill(`rgba(170,216,250,${0.9 * Math.sin(Math.PI * q) * (1 - ramp(s, 6, 7.6))})`); } fade(k, () => { path([[96, 244], [128, 250], [146, 258], [184, 266], [204, 274], [176, 279], [138, 272], [104, 262]]); g.closePath(); fill('rgba(70,120,170,0.75)'); ink('150,200,240', 0.9, 1.2); }); const t = ramp(s, 2.4, 5); dog(lerp(440, 234, t), 282, 1.05, now, 0); dog(lerp(520, 316, t), 284, 1, now, 2); const u = ramp(s, 5, 7); who(330, 226, 9.5, now, AHAZIAH); crown(330, lerp(180, 214.6, u), 1.12, ramp(s, 4.8, 5.6));
    },
    judah({ now, s }) {
      day(0.5); land(150); jeru(246, 210, 0.86, now, { lit: 1 }); const D = [[-60, 128], [28, 112], [420, 120], [520, 128]]; D.forEach(([x, t], n) => { S.hill(x, t, 100, 190, '#22384c'); S.highPlace(x, t + 2, 0.6, now); S.smoke(x, t - 14, 50, now, 0.6, 0.7); }); const P = curve([-60, 270], [70, 276], [160, 276], [236, 238]), t = ramp(s, 0.4, 6.4); for (let n = 0; n < 16; n++) { const [x, y] = P(n / 16); ell(x, y + (n % 2) * 4, 3, 1.7); fill('rgba(126,226,236,0.6)'); } prints((q) => { const [x, y] = P(q); return [x, y - 5]; }, t, JEHOSHAPHAT, 1, 0.06); const [x, y] = P(t); jeho(x, y - 12, 13, now); haze(246, 180, 150, 60, 0.4 * ramp(s, 5, 7));
    },
    ships({ now, s }) {
      const k = ramp(s, 2.6, 5), b = ramp(s, 4.2, 6.6); day(0.6 * (1 - k)); S.hill(-40, 92, 230, 172, '#4a3238'); S.hill(460, 84, 240, 172, '#4a3238'); g.fillStyle = '#1f4f7a'; g.fillRect(L, 168, R - L, 500); seg(L, 168, R, 168, LAMP, 0.8, 1.2); for (let n = 0; n < 6; n++) S.cloud(L + 80 + n * 220, lerp(-90, 14, k), 220, 60, now, 0.1, 1, 28, n); ship(118, 226, 0.95, now, b); ship(292, 244, 1.05, now + 1, cl(b * 1.2 - 0.1)); for (const [x, y, z] of [[196, 252, 1], [380, 262, 1.1], [30, 258, 1]]) fade(k, () => { path([[x - 28 * z, y + 10], [x - 20 * z, y - 12 * z], [x - 4 * z, y - 24 * z], [x + 10 * z, y - 14 * z], [x + 26 * z, y + 10]]); g.closePath(); fill('#3a3448'); ink(EARTH, 1, 1.4); }); for (let r = 0; r < 6; r++) { const P = [], y = 196 + r * 19, h = 2 + 8 * k; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.045 + now * (0.8 + 1.4 * k) + r * 1.8) * h]); path(P); ink(k > 0.5 ? '206,230,250' : LAMP, 0.55, 1.3 + k); } fade(b, () => { for (let n = 0; n < 14; n++) { const x = 50 + RND[n] * 320, y = 232 + RND[n + 20] * 52 + Math.sin(now * 1.6 + n) * 3; at(x, y, RND[n + 40] * 3, () => seg(-9, 0, 9, 0, WOOD, 1, 3.4)); } }); jeho(24, 184, 10.5, now, 1 - 0.35 * b);
    },
    sons({ now, s }) {
      sky(1); land(160); jeru(72, 198, 0.5, now, { lit: 0.9 }); samaria(320, 192, 0.56, now, { lit: 0.7 }); const c = ramp(s, 0.4, 2), k = ramp(s, 2, 3.6); tomb(54, 254, 0.62); out(56, 243, 4.6, JEHOSHAPHAT); if (c > 0.01) tomb(54, 254, 0.62, { shut: c }); who(142, 252, 11, now, JEHORAM); crown(lerp(56, 142, k), lerp(212, 238.8, k) - Math.sin(k * Math.PI) * 20, 1.3, 1); const t = ramp(s, 3.4, 6.4); haze(364, 236, 70, 70, 0.5 + 0.5 * t, BAAL); baalStone(356, 266, 1.7); baalStone(396, 268, 1.35, 1); king(lerp(228, 312, t), 254, 11.5, now, AHAZIAH, 1 - 0.45 * ramp(s, 5.6, 7.6)); for (const [d, col] of [[0, AHAB], [7, '240,112,172']]) for (let n = 0; n < 7; n++) { ell(230 + n * 12, 268 + d + (n % 2) * 3, 2.6, 1.5); fill(`rgba(${col},0.7)`); } veil(0.16 * ramp(s, 5.6, 7.6));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
