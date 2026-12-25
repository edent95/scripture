// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《历代志下》第 10 章故事版的画面：罗波安到示剑，百姓求他减轻重轭，他说要加重；北边的人各回帐篷，国分成两半。
// 光（照《列王纪上》12–22 章）：罗波安 = 蓝紫加窄金额带，耶罗波安 = 橙，以色列人 = 蓝白，老年人 = 暖白，年轻人 = 青绿，亚希雅 = 米黄，哈多兰 = 灰米。
//
// ── 第 11–20 章共用：judah(K)，后面各章从这一章 import ──
// S = judah(K) 里有 1kings-12.js 的 divided(K) 全部零件（耶路撒冷 jeru、殿 solTemple、坛 bigAltar、车 chariot……），再加：
//   S.gone(x, y, r, c, a)                     灭了的光，只剩一圈
//   S.block(x, y, k, r)、S.beam(x, y, w, r)    一块凿平的石头（底边中间）、一根木头
//   S.words(x0, y0, x1, y1, c, now, a)         一句话像光点一样递过去
//   S.trumpet(x, y, k, rot, a)                 祭司的银号，直的长管，吹口在 (x, y)；S.blast(x, y, now, a, dir) 从号口散开的光点
//   S.harp(x, y, k, now, play)                 瑟，底边中间在 (x, y)
//   S.pavis(x, y, h, metal, rot)               圆盾，metal 1 金 0 铜；S.bigShield(x, y, h, rot) 藤编的长方大盾
//   S.courtyard(now, { y, k, lit, dayK, altar }) 殿前的院子，整幕；殿在正中，石铺地从 y 起；altar 坛的横坐标
//   S.fort(x, y, k, q, now, lit)               一座设防的城，q 盖了几成；墙脚中间在 (x, y)，k=1 宽 150
//   S.mob(P, now, o)                           一群人，点的大小略有不同
//   S.parch(x, y, w, h, rot, done)             摊开的皮卷，只有一头还卷着，没有木轴
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { BRONZE, EARTH, IVORY, JEROBOAM, REHOBOAM, STONE, WOOD } from './1kings-17.js';
import { ELDER, SHEMAIAH, YOUNG, divided } from './1kings-12.js';
import { calfProps } from './exodus-32.js';

export { BRONZE, EARTH, IVORY, JEROBOAM, REHOBOAM, SHEMAIAH, STONE, WOOD };
export const ABIJAH = '206,178,250', ASA = '126,226,236', MAACAH = '236,140,170', BAASHA = '224,122,96', AHIJAH = '234,218,170', PRIEST = '244,244,250', LEVI = '176,214,255', FOE = '226,104,80', ASH = '196,184,170';
export const RND = (() => { const r = seeded(210010); return Array.from({ length: 2400 }, () => r()); })();

export function judah(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = divided(K), calf = calfProps(K), { ashlar, box, day, fade, haze, motes, one, shape, tower } = S;
  const gone = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.3 * a, c); S.out(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.7); };
  const block = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); path([[-11, 0], [-11, -11], [-7, -14], [13, -14], [11, -11], [11, 0]]); g.closePath(); fill('#525c7a'); ink(IVORY, 0.95, 1.1); seg(-11, -11, 11, -11, IVORY, 0.7, 0.9); });
  const beam = (x, y, w, r = 0) => at(x, y, r, () => { shape([[-w / 2, -3.4], [0, -5, w / 2, -3.4], [w / 2, 3], [0, 2, -w / 2, 3]]); g.closePath(); fill('#7a5638'); ink('226,176,120', 1, 1.2); ell(w / 2, 0, 1.8, 3.2); fill('#b98a5a'); });
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (((now * 0.18 + m / n) % 1) + 1) % 1; const z = 1.2 + RND[m + 60] * 1.8; ell(lerp(x0, x1, q) + (RND[m + 20] - 0.5) * 22, lerp(y0, y1, q) - Math.sin(Math.PI * q) * up + (RND[m + 40] - 0.5) * 34, z, z); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  const trumpet = (x, y, k, rot = -0.2, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[0, -1.6], [46, -2.4], [55, -3, 63, -6.4], [63, 6.4], [55, 3, 46, 2.4], [0, 1.6]]); g.closePath(); fill('#8a94b0'); ink('236,242,255', 1, 1.2); ell(63, 0, 1.8, 6.4); fill('#2a3350'); ink('236,242,255', 1, 1.2); for (const e of [6, 30]) seg(e, -2.6, e, 2.6, GOLD, 1, 2); }));
  const blast = (x, y, now, a = 1, dir = -0.3, far = 110) => motes(x, y, 6, far, dir - 0.5, dir + 0.5, now, a, { n: 24, flow: 0.2, k: 1.4 });
  const harp = (x, y, k, now = 0, play = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-17, 0], [-20, -12, -16, -16], [16, -16], [20, -12, 17, 0]]); g.closePath(); fill('#6e4a2c'); ink('236,186,128', 1, 1.3); for (const e of [-1, 1]) for (const [c, w] of [['110,74,44', 5], ['236,186,128', 1.6]]) { shape([[e * 14, -15], [e * 24, -34, e * 16, -58]]); ink(c, 1, w); } box(-22, -61, 44, 5, '#8a5a36', '255,222,160', 1, 1.1); for (let n = -5; n <= 5; n++) { const w = play * Math.sin(now * 30 + n * 2) * 0.9; shape([[n * 2.6, -56], [n * 2.5 + w, -34, n * 2.2, -9]]); ink('255,240,206', 0.85, 0.7); } });
  const pavis = (x, y, h, metal = 1, rot = 0) => at(x, y - h / 2, rot, () => { const r = h / 2, gold = metal > 0.5, q = g.createRadialGradient(-r * 0.3, -r * 0.38, r * 0.08, 0, 0, r * 1.05); q.addColorStop(0, gold ? '#ffe9a6' : '#e2a070'); q.addColorStop(0.35, gold ? '#d8a23c' : '#a4663c'); q.addColorStop(1, gold ? '#8e6018' : '#5c3420'); ell(0, 0, r * 0.88, r); fill(q); ink(gold ? '255,240,190' : '248,196,146', 1, 2); });
  const bigShield = (x, y, h, rot = 0) => at(x, y, rot, () => { const w = h * 0.3; ell(0, -h / 2, w, h / 2); fill('#6e4832'); ink('240,196,140', 1, 2); seg(0, -h * 0.97, 0, -h * 0.03, '240,196,140', 0.9, 2.6); for (const v of [0.2, 0.4, 0.6, 0.8]) { const u = w * Math.sqrt(1 - (2 * v - 1) ** 2) * 0.94; shape([[-u, -h * v], [0, -h * v + 3, u, -h * v]]); ink('240,196,140', 0.5, 1); } });
  const courtyard = (now, { y = 206, k = 1.42, lit = 0.9, dayK = 0.3, altar = null, fire = 1 } = {}) => {
    day(dayK); K.hills(y - 26, L - 200, R + 200, 0.8); for (const [a, b, e] of [[L, 200 - 58 * k, 0], [200 + 58 * k, R, 2]]) { ashlar(a, b, y, 4, 10, e, 2.2); box(a, y - 45, b - a, 5, '#7a5a3a', WOOD, 1, 1.1); }
    for (const e of [-1, 1]) for (const d of [168, 330, 480]) { tower(200 + e * d, y + 1, 26, 62); }
    g.fillStyle = '#242d4c'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, IVORY, 0.7, 1.2); for (let r = 1; r < 6; r++) { const v = y + r * (9 + r * 2); seg(L, v, R, v, IVORY, 0.13, 0.9); for (let n = 0; n < 26; n++) { const x = L + n * 50 + (r % 2) * 25; seg(200 + (x - 200) * (1 + r * 0.05), v, 200 + (x - 200) * (1 + (r + 1) * 0.05), v + 11 + r * 2, IVORY, 0.1, 0.8); } }
    S.solTemple(200, y + 2, k, now, lit); if (altar !== null) S.bigAltar(altar, y + 34, 0.72, now, { fire, smoke: 0.7 * fire }); };
  const fort = (x, y, k, q, now, lit = 0.8) => at(x, y, 0, () => { g.scale(k, k); if (q > 0.6) fade(ramp(q, 0.6, 1), () => S.village(0, -26, 0.44, lit, now, x * 0.01)); ashlar(-75, 75, 0, Math.max(0, Math.ceil(q * 4)), 10, 0, 2); for (const e of [-75, -26, 26, 75]) { const h = (Math.abs(e) > 50 ? 60 : 66) * cl((q - 0.2) / 0.7); if (h > 9) tower(e, 1, 22, h); } if (q > 0.85) { box(-13, -34, 26, 34, '#6a4a2e', WOOD, 1, 1.3); seg(0, -34, 0, 0, WOOD, 0.9, 1.2); seg(-13, -18, 13, -18, '226,176,120', 1, 3); } });
  const mob = (P, now, { r = 5, c = LAMP, a = 1 } = {}) => P.forEach(([x, y], n) => one(x, y, c, r * (0.86 + 0.28 * RND[(n * 3 + 11) % 2000]), a, now));
  const parch = (x, y, w, h, rot = 0, done = 1) => at(x, y, rot, () => { path([[-w / 2, -h / 2 + 1], [-w * 0.2, -h / 2 - 1], [w * 0.2, -h / 2 + 1], [w / 2, -h / 2], [w / 2, h / 2], [w * 0.1, h / 2 + 1.4], [-w * 0.3, h / 2 - 0.6], [-w / 2, h / 2 + 1]]); g.closePath(); fill('#c9b48a'); ink('255,240,204', 1, 1.3); const cols = Math.max(2, Math.round(w / 34)), cw = (w - 22) / cols, rows = Math.floor((h - 9) / 7); for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { if ((c * rows + r) / (cols * rows) > done) continue; let u = 0; while (u < cw - 9) { const d = 2.4 + RND[(c * 97 + r * 31 + (u | 0)) % 2000] * 5; seg(w / 2 - 6 - c * cw - u, -h / 2 + 7 + r * 7, w / 2 - 6 - c * cw - Math.min(cw - 8, u + d), -h / 2 + 7 + r * 7, '82,58,36', 0.95, 1.6); u += d + 2.6; } } g.beginPath(); g.roundRect(-w / 2 - 7, -h / 2 - 2, 13, h + 4, 6); fill('#a88f60'); ink('255,240,204', 1, 1.3); seg(-w / 2 + 2, -h / 2 + 3, -w / 2 + 2, h / 2 - 3, '110,84,50', 0.7, 0.9); });
  /** 双牛的轭：一根横木，两对直木销，销上拖着短绳。横木中间在 (x, y)，k=1 宽 200；load 上面压着几成石头 */
  const yoke = (x, y, k, load = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-76, -40, 40, 76]) { shape([[e, 0], [e + 1, 24, e - 2, 48]]); ink('236,190,130', 1, 7); shape([[e, 0], [e + 1, 24, e - 2, 47]]); ink('106,74,48', 1, 4.6); shape([[e - 2, 40], [e + 5, 50, e + 2, 60]]); ink('214,190,140', 1, 2.2); } for (let n = 0; n < 9; n++) { const a = ramp(load, n * 0.09, n * 0.09 + 0.16); if (a > 0) fade(a, () => at(-60 + (n % 5) * 30 + (n > 4 ? 16 : 0), -10 - (n > 4 ? 20 : 0) - (1 - a) * 40, 0, () => { path([[-17, 2], [-18 + (n % 3) * 2, -12], [-9, -19 - (n % 2) * 4], [6 + (n % 3) * 3, -20], [17, -11 + (n % 2) * 4], [16, 2]]); g.closePath(); fill(n % 2 ? '#565e78' : '#4a5270'); ink(STONE, 1, 1.4); })); } shape([[-104, 3], [-98, -9, -72, -9], [-58, -15, -42, -8], [0, -11, 42, -8], [58, -15, 72, -9], [98, -9, 104, 3], [60, 9, 0, 6], [-60, 9, -104, 3]]); g.closePath(); fill('#7a5638'); ink('236,190,130', 1, 1.8); for (const [a, b] of [[-88, -46], [-24, 10], [34, 82]]) seg(a, -2, b, -1, '236,190,130', 0.45, 1); for (let n = 0; n < 4; n++) seg(-7 + n * 4, -9, -5 + n * 4, 6, '214,190,140', 1, 2.2); });
  /** 山羊毛织的长帐篷：几根木柱撑着，顶是平缓往两边落的，檐角不翘。底边中间在 (x, y)，k=1 宽约 120 */
  const goatTent = (x, y, k, lit = 0.6) => at(x, y, 0, () => { g.scale(k, k); haze(0, -14, 80, 40, 0.6 * lit); path([[-52, 0], [-46, -26], [46, -26], [52, 0]]); g.closePath(); fill('#231c28'); const q = g.createLinearGradient(0, -26, 0, 0); q.addColorStop(0, `rgba(214,150,84,${0.4 * lit})`); q.addColorStop(1, `rgba(255,216,140,${0.95 * lit})`); path([[-30, 0], [-28, -26], [28, -26], [30, 0]]); g.closePath(); fill(q); for (const e of [-30, 0, 30]) seg(e, 0, e, -36, WOOD, 1, 2.2); path([[-64, -10], [-46, -30], [-30, -41], [-14, -35], [0, -43], [15, -35], [31, -41], [47, -30], [65, -10], [47, -21], [0, -25], [-47, -21]]); g.closePath(); fill('#3a2c2e'); ink('206,176,150', 1, 1.5); for (const e of [-40, -20, 10, 26, 42]) seg(e, -32, e * 1.1, -23, '206,176,150', 0.4, 0.9); for (const e of [-1, 1]) seg(e * 64, -11, e * 82, 2, '206,176,150', 0.8, 1); });
  return { ...S, beam, bigShield, blast, block, courtyard, fort, gone, harp, longTent: goatTent, mob, parch, pavis, pyramid: calf.pyramid, trumpet, words, yoke };
}

export const BEATS = [
  { at: '儿子罗波安到示剑去', set: 'arrive', dur: 7.5, p: {} },
  { at: '逃到了埃及', set: 'egypt', dur: 7.5, p: {} },
  { at: '你父亲加重了我们的轭', set: 'labour', dur: 8, p: {} },
  { at: '过三天再来见我', set: 'three', dur: 7.5, p: {} },
  { at: '他们就会永远作你的仆人', set: 'kind', dur: 8, p: {} },
  { at: '我的小指头比我父亲的腰还粗', set: 'boast', dur: 7.5, p: {} },
  { at: '我还要加在你们的轭上', set: 'heavier', dur: 7.5, p: {} },
  { at: '我要用蝎子鞭责打你们', set: 'harsh', dur: 7.5, p: {} },
  { at: '因为这是出于上帝的安排', set: 'turn', dur: 8, p: {} },
  { at: '我们和大卫有什么份', set: 'share', dur: 7.5, p: {} },
  { at: '各回你的帐篷去', set: 'tents', dur: 8, p: {} },
  { at: '只有住在南边犹大各城', set: 'south', dur: 7.5, p: {} },
  { at: '他是管苦工的人', set: 'stoned', dur: 7.5, p: {} },
  { at: '急忙上了战车', set: 'flee', dur: 7, p: {} },
  { at: '北边的以色列背叛了大卫家', set: 'split', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, palm, path, seg, sky } = K;
  const S = judah(K), D = calfProps(K), { above, beam, block, chariot, crown, curve, day, dust, fade, gone, haze, hut, jeru, king, land, mob, one, prints, pts, road, say, shape, shechem, sun, vision, whip, who, words, yoke } = S;
  const reho = (x, y, r, now, a = 1) => king(x, y, r, now, REHOBOAM, a), jero = (x, y, r, now, a = 1) => who(x, y, r, now, JEROBOAM, a);
  const stone = (x, y, r, rot = 0) => at(x, y, rot, () => { path([[-r, r * 0.4], [-r * 0.9, -r * 0.5], [-r * 0.2, -r * 0.9], [r * 0.7, -r * 0.7], [r, r * 0.1], [r * 0.6, r * 0.6]]); g.closePath(); fill('#5b6482'); ink(STONE, 1, 1.2); });
  return {
    arrive({ now, s }) {
      shechem(now, { lit: 0.9 }); road(curve([-160, 262], [40, 262], [150, 256], [204, 206]), 40, 12, 0.7); const P = pts(46, 286, 246, 120, 28, 3), t = ramp(s, 0, 6.4), x = lerp(-90, 96, t); mob(P.map(([a, b], n) => [lerp(a + 150 + RND[n] * 160, a, ramp(s, RND[n + 50] * 2, 4 + RND[n + 50] * 2)), b]), now, { r: 5.2 }); dust(x - 60, 258, 60, now, 0.7 * (1 - ramp(s, 6, 7))); reho(x - 5, 212, 11, now); chariot(x, 256, 0.92, now, { run: t < 1 ? 1 : 0, c: '#3c3a6c', line: REHOBOAM });
    },
    egypt({ now, s }) {
      day(0.6); land(140); S.nile(150, 186, now); D.pyramid(40, 142, 0.7); D.pyramid(92, 142, 0.42); palm(18, 156, 46, 0.9); palm(112, 152, 38, 0.8); g.fillStyle = '#3a3040'; g.fillRect(L, 186, R - L, 400); seg(L, 186, R, 186, EARTH, 0.9, 1.3); S.tufts(186, 14, now, 60, '130,196,150');
      const c = ramp(s, 0, 2) * (1 - ramp(s, 2.6, 3.6)); words(400, 190, 104, 226, LAMP, now, c, 16, 26); const P = curve([100, 232], [180, 262], [270, 224], [366, 206]), t = ramp(s, 2.2, 7); prints(P, t, JEROBOAM, 1.3, 0.05); const [x, y] = P(t); jero(x, y - 8, 11.5, now); // 有人带来消息，他就往回走
    },
    labour({ now, s }) {
      day(0.35); land(150); jeru(322, 176, 0.62, now, { lit: 0.7 }); const t = ramp(s, 0, 7), x = lerp(-10, 92, t), rise = (u) => 256 - Math.max(0, u - 120) * 0.28; path([[L, 270], [120, 270], [330, 206], [360, 206], [R, 206], [R, 700], [L, 700]]); g.closePath(); fill('#1d2746'); path([[L, 270], [120, 270], [330, 206]]); ink(PALE, 0.5, 1.1);
      for (const m of [0, 1, 2]) { ell(x - 22 + m * 26, 266, 6, 6); fill('#7a5638'); ink('236,190,130', 1, 1.3); } beam(x + 6, 257, 96); path([[x - 34, 254], [x - 37, 226], [x - 20, 212], [x + 14, 209], [x + 38, 219], [x + 42, 254]]); g.closePath(); fill('#525c7a'); ink(IVORY, 1, 1.5); for (const [a, b, c, d] of [[-20, 214, -14, 232], [14, 211, 18, 228], [-10, 244, 12, 240]]) seg(x + a, b, x + c, d, IVORY, 0.45, 1); for (const v of [0, 7]) shape([[x + 52, 250 - v], [x + 80, 254 - v, x + 110, 238 - v]]), ink('214,176,130', 1, 2.4); yoke(x + 164, 208, 0.74, 0.55); for (let n = 0; n < 9; n++) one(x + 102 + (n % 5) * 30 + (n > 4 ? 14 : 0), 238 + (n > 4 ? 18 : 0) - Math.abs(Math.sin(now * 2.4 + n)) * 2 * (t < 1 ? 1 : 0), LAMP, 6, 1, now); for (let n = 0; n < 5; n++) one(x - 40 - n * 13, 252 + (n % 2) * 9, LAMP, 5.6, 1, now); for (let n = 0; n < 8; n++) block(330 + (n % 4) * 26, 226 - Math.floor(n / 4) * 12, 0.9);
    },
    three({ now, s }) {
      const q = cl(s / 6.6) * 3, u = q >= 3 ? 0.8 : q % 1; shechem(now, { lit: 0.4, dayK: 0.15 + 0.55 * Math.sin(u * Math.PI) }); sun(lerp(-20, 420, u), 122 - Math.sin(u * Math.PI) * 82, 13, now); reho(326, 222, 12.5, now); for (let n = 0; n < 40; n++) { const x0 = 130 + RND[n] * 150, y0 = 220 + RND[n + 40] * 48, k = ramp(s, RND[n + 80] * 1.6, 3.4 + RND[n + 80] * 2); one(lerp(x0, x0 - 330, k), y0, LAMP, 5.2, 1, now); } for (let n = 0; n < 3; n++) { const k = ramp(q, n + 0.7, n + 0.95); fade(k, () => stone(214 + n * 30, 262 - (n % 2) * 5 - (1 - k) * 14, 10 + n, n * 0.4)); } // 过一天放一块石子，三天三块
    },
    kind({ now, s }) {
      hut(now, 0.65); const t = ramp(s, 0.2, 2); reho(316, 228, 12.5, now); [[58, 226], [96, 246], [130, 222], [166, 248], [22, 250]].forEach(([x, y], n) => { who(x - 40 * (1 - t), y, 9.5, now, ELDER, t); if (n % 2 === 0) seg(x + 13, y + 14, x + 17, y - 26, WOOD, t, 2.4); }); vision(196, 100, 128, 70, ramp(s, 1.6, 3), () => { const k = ramp(s, 3, 6.4); g.fillStyle = `rgba(62,120,96,${0.75 * k})`; g.fillRect(50, 88, 300, 100); S.tufts(92, 60, now, 80); mob(pts(18, 146, 116, 56, 30, 4), now, { r: 5.6 }); yoke(lerp(146, 256, k), lerp(70, 92, k), 0.62, 1 - k); for (let n = 0; n < 5; n++) fade(k, () => stone(214 + n * 19, 146 - (n % 2) * 8, 9, n)); reho(146, 116, 9, now); }); // 石头卸下来，轭搁在一边，大家围着王
    },
    boast({ now, s }) {
      hut(now, 0.28); reho(48, 232, 12.5, now); const t = ramp(s, 0, 1.6); [[338, 218], [360, 246], [386, 222], [330, 262], [418, 246]].forEach(([x, y]) => who(x + 50 * (1 - t), y, 8.6, now, YOUNG, t)); const k = ramp(s, 2.2, 6), w = lerp(4, 40, k); const trunk = (x, y, r, h, c, line) => at(x, y, 0, () => { shape([[-r * 1.5, 4], [-r * 1.02, -4, -r, -h * 0.4], [-r * 0.94, -h * 0.7, -r * 0.98, -h], [r * 0.98, -h], [r * 0.92, -h * 0.6, r, -h * 0.35], [r * 1.04, -4, r * 1.6, 4], [r * 0.5, -2, 0, 5], [-r * 0.5, -2, -r * 1.5, 4]]); g.closePath(); fill(c); ink(line, 1, 1.6); for (let n = 1; n < 6; n++) { const u = lerp(-r, r, n / 6); shape([[u * 1.2, -3], [u * 0.9, -h * 0.5, u, -h + 4]]); ink(line, 0.45, 1); } ell(0, -h, r * 0.98, r * 0.3); fill('#a87c50'); ink(line, 1, 1.4); for (const q of [0.66, 0.36]) { ell(0, -h, r * q, r * 0.3 * q); ink('110,74,46', 0.8, 1); } });
      trunk(112, 240, 24, 62, '#5a4030', WOOD); for (const v of [-34, -28]) { shape([[88, 240 + v], [112, 246 + v, 136, 240 + v]]); ink(GOLD, 1, 3); } trunk(234, 244, lerp(3, 52, k), lerp(46, 108, k), '#6e4c34', YOUNG); fade(1 - k, () => { for (const e of [-1, 1]) for (const v of [0, 13]) { shape([[234, 200 + v], [234 + e * 10, 184 + v, 234 + e * 26, 188 + v], [234 + e * 14, 203 + v, 234, 200 + v]]); g.closePath(); fill('#3f7a5c'); ink(YOUNG, 1, 1); } }); // 一根小苗，说自己长得比系着腰带的老树还粗
    },
    heavier({ now, s }) {
      sky(0.7); land(158); const k = ramp(s, 1, 6), d = 24 * k; mob(pts(30, 200, 250, 118, 20, 8), now, { r: 5.6, a: 1 - 0.35 * k }); yoke(200, 150 + d, 1.5, 0.3 + 0.7 * k); for (let n = 0; n < 5; n++) { const q = ramp(s, 1 + n * 0.8, 2.2 + n * 0.8), x = lerp([360, 372, 40, 388, 24][n], 150 + n * 26, q), y = lerp(226, 106 + d - (n % 2) * 6, q) - Math.sin(q * Math.PI) * 50; if (q > 0.98) continue; stone(x, y, 13, n); } [[352, 214], [380, 232], [36, 218], [16, 238]].forEach(([x, y]) => who(x, y, 8.6, now, YOUNG));
    },
    harsh({ now, s }) {
      shechem(now, { lit: 0.3, dayK: 0.1 }); const k = ramp(s, 1, 2.6), b = ramp(s, 2.6, 5.4); S.ashlar(284, R, 262, 3, 12, 1, 2.2); S.ashlar(270, R, 274, 1, 12, 2, 2.4); reho(336, 210, 14, now); haze(300, 216, 170, 80, 0.6 * k, FOE); say(330, 210, Math.PI * 0.94, now, FOE, k, 110, 20, 0.4); mob(pts(40, 118, 236, 100, 34, 8).map(([x, y], n) => [x - b * (30 + RND[n] * 60), y]), now, { r: 5.4, a: 1 - 0.3 * b }); fade(b, () => whip(190, lerp(196, 262, b), 1.15, 1));
    },
    turn({ now, s }) {
      day(0.2); S.wild(156); above(200, ramp(s, 0, 2.4), now); who(62, 214, 10, now, AHIJAH); jero(336, 226, 12, now); for (let n = 0; n < 12; n++) { const mine = n !== 4 && n !== 9, a = ramp(s, 0.2, 1.6), q = mine ? ramp(s, 2 + n * 0.28, 4 + n * 0.28) : 0, x0 = 116 + (n % 4) * lerp(23, 32, a), y0 = 206 + Math.floor(n / 4) * lerp(18, 25, a), P = curve([x0, y0], [x0 + 40, 120], [250, 130], [270 + (n % 5) * 22, 256 + (n > 5 ? 18 : 0)]), [x, y] = P(q); at(x, y, (RND[n + 40] - 0.5) * 0.5 * a + Math.sin(q * Math.PI) * 0.7, () => { path([[-12, -8], [-4, -10], [3, -7], [13, -10], [11, -2], [14, 6], [5, 9], [-3, 6], [-12, 10], [-10, 2]]); g.closePath(); fill(mine ? '#6a4a34' : '#3f4478'); ink(mine ? JEROBOAM : REHOBOAM, 1, 1.4); for (const v of [-4, 2]) seg(-8, v, 9, v + 1, mine ? JEROBOAM : REHOBOAM, 0.4, 0.8); }); } // 十块飞到耶罗波安脚边，两块留在原处
    },
    share({ now, s }) {
      sky(0.9); land(150); jeru(318, 184, 0.7, now, { lit: 0.9 }); reho(286, 222, 12, now); const k = ramp(s, 2.4, 4), d = ramp(s, 3.6, 7); for (const e of [0, 1]) { const x0 = e ? lerp(196, 244, k) : 84 - 60 * d, x1 = e ? 288 : lerp(196, 146, k), Y = (q) => 246 + 14 * Math.sin(q * 2.6) * (1 - 0.4 * k); for (let n = 0; n < 16; n++) { const q = (n + 0.5) / 16; ell(lerp(x0, x1, q), Y(e ? 1 - q * 0.9 : q), Math.abs(x1 - x0) / 26, 3.4, n % 2 ? 0.7 : 0.5); fill(n % 2 ? '#c9963e' : '#a87830'); ink('255,232,170', 0.95, 0.9); } if (k > 0.05) for (let m = -2; m <= 2; m++) { const X = e ? x0 : x1, V = Y(e ? 1 : 1); shape([[X, V], [X + (e ? -8 : 8), V + m * 2, X + (e ? -15 : 15), V + m * 5]]); ink('255,232,170', k, 1.4); } } mob(pts(40, 70, 236, 84, 34, 6).map(([x, y], n) => [x - d * (30 + RND[n] * 70), y]), now, { r: 5.4 }); say(116, 232, 0, now, LAMP, ramp(s, 0.4, 1.4) * (1 - ramp(s, 3.6, 4.6)), 70, 20, 0.45); // 连着两边的金绳断了
    },
    tents({ now, s }) {
      sky(0.9); land(140); const T = [[60, 176, 0.62], [160, 166, 0.52], [262, 172, 0.58], [356, 182, 0.66], [-40, 188, 0.7], [452, 186, 0.7], [104, 214, 0.86], [306, 216, 0.88]]; T.forEach(([x, y, k], n) => S.longTent(x, y, k, 0.1 + 0.9 * ramp(s, 2.4 + n * 0.5, 3.6 + n * 0.5))); for (let n = 0; n < 48; n++) { const h = T[n % 8], q = ramp(s, RND[n] * 1.4, 3.2 + (n % 8) * 0.5), P = curve([200 + (RND[n + 50] - 0.5) * 60, 282], [200, 250], [(200 + h[0]) / 2, 240], [h[0] + (RND[n + 100] - 0.5) * 60 * h[2], h[1] + 10 + RND[n + 150] * 8]), [x, y] = P(q); one(x, y, LAMP, lerp(5.6, 4, q), 1, now); }
    },
    south({ now, s }) {
      day(0.35); land(128); g.fillStyle = '#2c2c48'; g.fillRect(L, 130, R - L, 400); const C = [[72, 184, 0.3], [330, 178, 0.3], [30, 236, 0.36], [366, 238, 0.36]]; jeru(200, 186, 0.5, now, { lit: 1 }); C.forEach(([x, y, k], n) => { S.village(x, y, k, ramp(s, 0.4 + n * 0.5, 1.8 + n * 0.5), now, n * 0.2); }); reho(200, 224, 13, now); for (let n = 0; n < 36; n++) { const [x, y, k] = C[n % 4], q = ramp(s, 1.4 + RND[n] * 2, 4.4 + RND[n] * 2.4) * 0.72; one(lerp(x + (RND[n + 60] - 0.5) * 60, 200 + (RND[n + 120] - 0.5) * 80, q), lerp(y + 10 + RND[n + 90] * 10, 252 + RND[n + 150] * 18, q), LAMP, 5, 1, now); } haze(200, 230, 130, 50, 0.6 * ramp(s, 4, 6.6), REHOBOAM);
    },
    stoned({ now, s }) {
      day(0.15); S.wild(156); const k = ramp(s, 3, 4.8); mob(pts(16, 50, 226, 56, 40, 3), now, { r: 5.4 }); mob(pts(16, 356, 230, 50, 40, 6), now, { r: 5.4 }); const w = ramp(s, 0, 1); at(244, 196, 0.24, () => yoke(0, 0, 0.46, 0)); if (k < 0.98) who(lerp(120, 176, w), 236, lerp(10.5, 6, k), now, ASH, 1 - k); if (k > 0.5) gone(176, 236, 9, ASH, (k - 0.5) * 2); for (let n = 0; n < 22; n++) { const q = ramp(s, 1 + n * 0.12, 2.3 + n * 0.12), e = n % 2 ? 1 : -1, x = 176 + e * (22 + RND[n + 300] * 58), y = 240 + RND[n + 330] * 28; if (q > 0) stone(lerp(200 + e * 150, x, q), lerp(222, y, q) - Math.sin(q * Math.PI) * 44, 6 + RND[n + 360] * 4, n); } // 哈多兰带来的轭，和落下来的石头
    },
    flee({ now, s }) {
      sky(1); land(152); jeru(322, 172, 0.56, now); road(curve([-120, 272], [100, 276], [150, 214], [312, 178]), 46, 6, 0.7); const P = curve([-120, 270], [100, 274], [150, 216], [300, 180]), t = ramp(s, 0, 6.6) * 0.62, [x, y] = P(t), k = lerp(1.15, 0.72, t / 0.62); dust(x - 56, y, 90, now, 1); reho(x - 6 * k, y - 48 * k, 11 * k, now); chariot(x, y, k, now, { run: s < 7 ? 1.3 : 0.6, c: '#3c3a6c', line: REHOBOAM }); K.moon(80, 58, 0.9); for (let n = 0; n < 12; n++) { const q = ramp(s, n * 0.2, 2 + n * 0.2); if (n % 2) stone(lerp(-80, x - 60 - n * 12, q), y + 10 - Math.sin(q * 3.14) * 40, 4, n); }
    },
    split({ now, s }) {
      sky(0.9); land(104); S.hill(108, 74, 190, 196, '#25443f'); S.hill(300, 78, 200, 196, '#25443f'); S.village(150, 146, 0.4, 1, now, 0.2); jero(214, 168, 10.5, now); crown(214, 155.4, 1.24, ramp(s, 0.4, 2)); mob(pts(14, 268, 172, 34, 10, 5), now, { r: 3.6 }); const k = ramp(s, 1.4, 6), d = 20 * k; path([[L, 206 - d], [40, 198 - d], [130, 208 - d], [230, 198 - d], [330, 210 - d], [R, 202 - d], [R, 204 + d * 0.8], [330, 214 + d * 0.8], [230, 202 + d * 0.8], [130, 214 + d * 0.8], [40, 204 + d * 0.8], [L, 210 + d * 0.8]]); g.closePath(); fill('#070914'); ink(EARTH, 0.9, 1.6); path([[L, 210 + d * 0.8], [40, 204 + d * 0.8], [130, 214 + d * 0.8], [230, 202 + d * 0.8], [330, 214 + d * 0.8], [R, 204 + d * 0.8], [R, 700], [L, 700]]); g.closePath(); fill('#3a3350'); jeru(236, 284, 0.42, now, { lit: 1 }); reho(126, 260, 11, now); mob(pts(8, 326, 266, 26, 9, 4), now, { r: 3.6 }); for (let n = 0; n < 12; n++) { const y = 176 + n * 6.4, a = Math.abs(y - 206) < d + 8 ? 1 - k * 1.4 : 1; if (a > 0.02) { ell(178 + (n % 2) * 7, y, 2.6, 1.7, 0.3); fill(`rgba(206,222,255,${0.9 * a})`); } } // 南北中间裂开，来往的路断了
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
