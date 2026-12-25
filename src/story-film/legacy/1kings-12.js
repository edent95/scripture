// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《列王纪上》第 12 章故事版的画面：百姓求王减轻重轭，王不听，国分成南北两半；北边的王铸了两只金牛犊。
// 光：罗波安 = 蓝紫加窄金额带，耶罗波安 = 橙（立为王以后加额带），以色列人 = 蓝白，老年人 = 大一点的暖白，少年人 = 青绿，示玛雅 = 淡绿。
//
// ── 南北两国的共用件：divided(K)，第 13–16、20、22 章也用 ──
//   S.solTemple(x, y, k, now, lit)      所罗门的殿，正面：高门廊、两根铜柱、两边矮厢房。底边中间在 (x, y)，k=1 宽 120、高 104
//   S.jeru(x, y, k, now, { lit })       耶路撒冷：山脊上的城，最高处是殿。山脚中间在 (x, y)，k=1 宽 420、高约 150
//   S.yoke(x, y, k, load)               一副双牛的轭，横梁中间在 (x, y)，k=1 宽 200；load 压在上面的石头 0–1
//   S.whip(x, y, k, barbs)              平放在地上的鞭子，barbs 1 = 带倒刺
//   S.bigAltar(x, y, k, now, { fire, smoke, crack })   有台阶、四角翘起的大坛，坛脚中间在 (x, y)，k=1 宽 150、高 78；crack 裂开几成
//   S.hermon(x, y, k)                  黑门山，最北边的雪山
//   S.lion(x, y, k, t)                  狮子，头朝左；S.shechem(now, { lit }) 示剑：两座山中间的城，整幕
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { BRONZE, EARTH, IVORY, JEROBOAM, REHOBOAM, STONE, WOOD, prophets } from './1kings-17.js';
import { calfProps } from './exodus-32.js';

export const ELDER = '250,232,204', YOUNG = '110,214,200', SHEMAIAH = '190,236,196';
const RND = (() => { const r = seeded(12012); return Array.from({ length: 1400 }, () => r()); })();

export function divided(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = prophets(K), { ashlar, box, fade, haze, shape } = S;
  const solTemple = (x, y, k, now, lit = 0.8) => at(x, y, 0, () => { g.scale(k, k); haze(0, -54, 110, 80, 0.6 * lit); for (const e of [-1, 1]) { ashlar(e < 0 ? -58 : 26, e < 0 ? -26 : 58, 0, 6, 8.4, e + 1); seg(e * 60, -51, e * 24, -51, IVORY, 1, 2); for (const v of [-20, -40]) box(e * 42 - 3, v, 6, 8, `rgba(255,206,122,${0.7 * lit})`); } ashlar(-28, 28, 0, 12, 8.4, 3); box(-31, -106, 62, 6, '#7a5a3a', WOOD, 1, 1.2); box(-13, -56, 26, 56, '#8a6428', GOLD, 1, 1.6); box(-9, -52, 18, 52, `rgba(255,222,150,${0.35 + 0.6 * lit})`); seg(0, -52, 0, 0, '120,84,34', 0.9, 1.2);
    for (const e of [-1, 1]) { box(e * 21 - 3.6, -50, 7.2, 50, '#8a5a34', BRONZE, 1, 1.2); shape([[e * 21 - 5, -50], [e * 21 - 8, -58, e * 21 - 5, -62], [e * 21 + 5, -62], [e * 21 + 8, -58, e * 21 + 5, -50]]); g.closePath(); fill('#a06a3a'); ink(BRONZE, 1, 1.2); } for (let n = 0; n < 3; n++) box(-34 - n * 4, n * 3, 68 + n * 8, 3, '#525a78', IVORY, 0.7, 0.8); });
  const jeru = (x, y, k, now, { lit = 0.8 } = {}) => { S.zion(x, y, k, now, { lit, gate: lit }); solTemple(x + 30 * k, y - 92 * k, 0.62 * k, now, lit); };
  const yoke = (x, y, k, load = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-58, 58]) { shape([[e - 20, 0], [e - 22, 44, e, 50], [e + 22, 44, e + 20, 0]]); ink(WOOD, 1, 7); shape([[e - 20, 0], [e - 22, 44, e, 50], [e + 22, 44, e + 20, 0]]); ink('106,74,48', 1, 4.4); } for (let n = 0; n < 9; n++) { const a = ramp(load, n * 0.09, n * 0.09 + 0.16); if (a > 0) fade(a, () => at(-60 + (n % 5) * 30 + (n > 4 ? 16 : 0), -10 - (n > 4 ? 20 : 0) - (1 - a) * 40, 0, () => { path([[-17, 2], [-18 + (n % 3) * 2, -12], [-9, -19 - (n % 2) * 4], [6 + (n % 3) * 3, -20], [17, -11 + (n % 2) * 4], [16, 2]]); g.closePath(); fill(n % 2 ? '#565e78' : '#4a5270'); ink(STONE, 1, 1.4); })); } shape([[-100, 4], [-98, -10, -74, -9], [-58, -16, -42, -8], [0, -12, 42, -8], [58, -16, 74, -9], [98, -10, 100, 4], [60, 10, 0, 6], [-60, 10, -100, 4]]); g.closePath(); fill('#7a5638'); ink('236,190,130', 1, 1.8); for (const [a, b] of [[-84, -40], [-24, 20], [34, 82]]) seg(a, -2, b, -1, '236,190,130', 0.45, 1); shape([[-6, 4], [0, 16, 6, 4]]); ink('214,190,140', 1, 3); });
  const whip = (x, y, k, barbs = 0) => at(x, y, -0.06, () => { g.scale(k, k); for (const [a, b, c] of [[-26, -8, -16], [2, 6, 0], [26, 18, 16]]) { const Q = () => shape([[-34, 0], [-6, a, 20, b], [44, c + 8, 76, c]]); Q(); ink('60,40,32', 1, 5); Q(); ink(barbs > 0.5 ? '206,130,96' : '214,176,130', 1, 3); if (barbs > 0.02) for (let n = 0; n < 6; n++) { const t = 0.25 + n * 0.14, u = 1 - t, X = t < 0.5 ? lerp(-34, 20, t * 2) : lerp(20, 76, t * 2 - 1), Y = t < 0.5 ? 2 * t * (1 - t) * 2 * a * 0.5 + b * t * t * 2 : lerp(b, c, t * 2 - 1) + 3 * Math.sin((t * 2 - 1) * Math.PI); const e = n % 2 ? 1 : -1; shape([[X - 2, Y], [X + 1, Y + e * 5, X + 5, Y + e * 9 * barbs], [X + 4, Y + e * 3, X + 3, Y]]); g.closePath(); fill(`rgba(236,226,206,${barbs * u + barbs * t})`); } } seg(-84, 6, -34, 0, WOOD, 1, 8); seg(-84, 6, -34, 0, '106,74,48', 1, 5); for (let n = 0; n < 6; n++) seg(-46 + n * 2.4, -4, -45 + n * 2.4, 5, '214,176,130', 0.9, 1); });
  const bigAltar = (x, y, k, now, { fire = 1, smoke = 0.6, crack = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); for (let n = 0; n < 5; n++) box(62 - n * 0, -(n + 1) * 11, 62 - n * 12, 11, '#4a5270', STONE, 0.9, 1); if (smoke > 0.01) S.smoke(-2, -92, 120, now, smoke, 1.2);
    for (const e of [-1, 1]) at(e * crack * 10, 0, e * crack * 0.09, () => { g.save(); path(e < 0 ? [[-90, 6], [-90, -130], [4, -130], [-4, -66], [6, -46], [-5, -24], [3, 6]] : [[90, 6], [90, -130], [4, -130], [-4, -66], [6, -46], [-5, -24], [3, 6]]); g.closePath(); g.clip(); ashlar(-60, 60, 0, 5, 13, 1, 1.9); box(-66, -76, 132, 12, '#5b6482', IVORY, 1, 1.2); for (const d of [-1, 1]) { shape([[d * 66, -76], [d * 68, -88, d * 62, -96], [d * 56, -88, d * 48, -76]]); g.closePath(); fill('#5b6482'); ink(IVORY, 1, 1.2); } g.restore(); });
    if (crack > 0.02) { path([[-8 * crack + 4, -76], [-5, -66], [6, -46], [-5, -24], [3, 0]]); ink('4,6,14', 1, 3 + 12 * crack); }
    for (let n = -3; n <= 3; n++) seg(n * 11 - 12, -78 - (n & 1) * 4, n * 11 + 12, -80, WOOD, 1, 4); if (fire > 0.02) S.fire(0, -80, 1.5, now, fire);
  });
  const lion = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[34, 0], [27, 1], [-14, 2.8], [-22, 3.6]]) { const w = Math.sin(t + ph) * 8; path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink(BRONZE, 1, 5.4); path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink('92,58,36', 1, 3); } g.beginPath(); g.moveTo(42, -36); g.bezierCurveTo(58, -40, 60, -56, 70, -56 + Math.sin(t * 0.6) * 3); ink(BRONZE, 1, 2); ell(72, -57 + Math.sin(t * 0.6) * 3, 4.6, 3, -0.5); fill('#7a4a28'); ink(BRONZE, 1, 1);
    g.beginPath(); g.moveTo(42, -40); g.bezierCurveTo(48, -30, 42, -20, 32, -19); g.bezierCurveTo(14, -15, -4, -15, -22, -18); g.lineTo(-26, -42); g.bezierCurveTo(-4, -48, 20, -44, 42, -40); g.closePath(); fill('#6a4228'); ink(BRONZE, 1, 1.6); for (let n = 0; n < 9; n++) seg(-8 + n * 5.4, -22, -4 + n * 5.4, -30, BRONZE, 0.45, 0.8);
    const M = []; for (let n = 0; n <= 26; n++) { const a = (n / 26) * TAU, r = (n % 2 ? 20 : 26) + Math.sin(n * 5) * 1.5; M.push([-31 + Math.cos(a) * r * 0.95, -40 + Math.sin(a) * r]); } path(M); g.closePath(); fill('#4e2f22'); ink(BRONZE, 1, 1.5); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU; g.beginPath(); g.moveTo(-31 + Math.cos(a) * 11, -40 + Math.sin(a) * 11); g.quadraticCurveTo(-31 + Math.cos(a + 0.25) * 17, -40 + Math.sin(a + 0.25) * 17, -31 + Math.cos(a) * 21, -40 + Math.sin(a) * 22); ink(BRONZE, 0.6, 0.9); }
    g.beginPath(); g.moveTo(-22, -50); g.bezierCurveTo(-34, -56, -46, -50, -50, -42); g.lineTo(-59, -39); g.quadraticCurveTo(-62, -35, -57, -33); g.lineTo(-45, -31); g.lineTo(-56, -26); g.quadraticCurveTo(-48, -21, -38, -23); g.bezierCurveTo(-26, -26, -20, -38, -22, -50); g.closePath(); fill('#7d5030'); ink(BRONZE, 1, 1.5); ell(-26, -53, 4.4, 4.4); fill('#6a4228'); ink(BRONZE, 1, 1.2); ell(-59.4, -37, 2.2, 1.6); fill('rgba(30,18,14,1)'); });
  const shechem = (now, { lit = 0.7, dayK = 0.4 } = {}) => { S.day(dayK); S.land(168); S.hill(20, 92, 210, 196, '#263456'); S.hill(392, 84, 200, 196, '#223050'); S.village(204, 190, 0.86, lit, now, 0.2); g.fillStyle = '#172241'; g.fillRect(L, 190, R - L, 400); seg(L, 190, R, 190, PALE, 0.6, 1.1); };
  /** 黑门山：北边最远的一道雪山，几个高低不齐的山头。山脚中间在 (x, y)，k=1 宽 420、高 74 */
  const hermon = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); const P = [[-210, 4], [-160, -18], [-128, -34], [-96, -30], [-58, -58], [-34, -50], [0, -72], [26, -60], [52, -64], [92, -38], [124, -44], [160, -20], [210, 4]]; path(P); g.closePath(); fill('#2b3a62'); path(P); ink(PALE, 0.8, 1.2); for (const Q of [[[-58, -58], [-34, -50], [0, -72], [26, -60], [52, -64], [70, -52], [56, -50], [44, -40], [30, -50], [14, -38], [0, -52], [-16, -36], [-30, -42], [-46, -34], [-72, -47]], [[124, -44], [138, -34], [126, -30], [114, -34], [108, -41]], [[-128, -34], [-112, -32], [-122, -24], [-142, -27]]]) { path(Q); g.closePath(); fill('#dfe6f6'); } for (const [a, b, c, d] of [[-90, -28, -104, 0], [-30, -34, -44, 2], [18, -34, 26, 2], [70, -34, 82, 2], [120, -24, 128, 2]]) seg(a, b, c, d, PALE, 0.25, 0.9); });
  return { ...S, bigAltar, hermon, jeru, lion, shechem, solTemple, whip, yoke };
}
export const BEATS = [
  { at: '全以色列的人都来到这里', set: 'gather', dur: 7, p: {} },
  { at: '他叫耶罗波安', set: 'egypt', dur: 7, p: {} },
  { at: '把我们的轭弄得很重', set: 'yoked', dur: 7.5, p: {} },
  { at: '三天以后再来见他', set: 'three', dur: 7.5, p: {} },
  { at: '用好话对他们说', set: 'old', dur: 7.5, p: {} },
  { at: '我还要把你们的轭加重', set: 'young', dur: 7.5, p: {} },
  { at: '我要用蝎子鞭责打你们', set: 'scorpions', dur: 7.5, p: {} },
  { at: '他把一件新外衣撕成十二块', set: 'cloak', dur: 8, p: {} },
  { at: '回你的帐篷去吧', set: 'tents', dur: 7.5, p: {} },
  { at: '派管劳役的亚多兰去', set: 'stoned', dur: 7, p: {} },
  { at: '急忙上了战车', set: 'flee', dur: 7, p: {} },
  { at: '请来耶罗波安，立他作王', set: 'crowned', dur: 7, p: {} },
  { at: '从此国分成了两半', set: 'split', dur: 8, p: {} },
  { at: '召集了十八万能打仗的人', set: 'army', dur: 7, p: {} },
  { at: '各人回自己家去', set: 'home', dur: 7.5, p: {} },
  { at: '修建了示剑，住在那里', set: 'build', dur: 7.5, p: {} },
  { at: '他们的心就会转回他们的主人', set: 'fear', dur: 8, p: {} },
  { at: '王就铸了两只金牛犊', set: 'calves', dur: 7.5, p: {} },
  { at: '一只放在最北边的但', set: 'far', dur: 8, p: {} },
  { at: '他又在高处建了殿', set: 'shrines', dur: 7.5, p: {} },
  { at: '他走上伯特利的坛', set: 'feast', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, seg, sky } = K;
  const S = divided(K), C = calfProps(K), { bigAltar, calf, chariot, crown, curve, day, dust, fade, folks, haze, hut, jeru, king, land, one, out, plinth, prints, pts, say, shape, shechem, spear, sun, tufts, vision, whip, who, yoke } = S;
  const reho = (x, y, r, now, a = 1) => king(x, y, r, now, REHOBOAM, a), jero = (x, y, r, now, a = 1) => who(x, y, r, now, JEROBOAM, a), jking = (x, y, r, now, a = 1) => king(x, y, r, now, JEROBOAM, a);
  const from = (P, Q, t, now, o) => folks(P.map(([x, y], n) => [lerp(x, Q[n][0], t), lerp(y, Q[n][1], t)]), now, o);
  return {
    gather({ now, s }) {
      shechem(now, { lit: 0.8 }); const t = ramp(s, 0, 5), Q = pts(44, 200, 250, 150, 30, 2), P = Q.map(([x, y], n) => [n % 2 ? x - 330 : x + 330, y + 12]); from(P, Q.map(([x, y]) => [Math.abs(x - 200) < 26 && y < 252 ? x + (x < 200 ? -26 : 26) : x, y]), t, now, { r: 5.4 }); reho(200, lerp(196, 226, ramp(s, 2, 5.4)), 12, now);
    },
    egypt({ now, s }) {
      day(0.7); S.wild(150); C.pyramid(28, 152, 0.8); C.pyramid(82, 152, 0.5); S.palm(120, 164, 50, 0.9); S.palm(4, 176, 60, 0.9); const P = curve([40, 200], [120, 262], [200, 196], [292, 232]), t = ramp(s, 0.4, 6); prints(P, t, JEROBOAM, 1.3, 0.05); const [x, y] = P(t); jero(x, y - 9, 11, now); folks(pts(16, 366, 232, 42, 30, 5), now, { r: 5.4 });
    },
    yoked({ now, s }) {
      shechem(now, { lit: 0.35 }); const d = Math.sin(cl(s / 4) * Math.PI / 2) * 14; folks(pts(26, 160, 244, 112, 26, 8), now, { r: 5.6, a: 0.95 }); yoke(160, 176 + d, 1.35, 1); jero(284, 238, 10.5, now); reho(346, 216, 12, now); say(290, 234, -0.35, now, JEROBOAM, ramp(s, 2.6, 4), 40, 14, 0.5);
    },
    three({ now, s }) {
      const q = cl(s / 6.6) * 3, u = q >= 3 ? 0.86 : q % 1; shechem(now, { lit: 0.6, dayK: 0.2 + 0.5 * Math.sin(u * Math.PI) }); sun(lerp(-20, 420, u), 128 - Math.sin(u * Math.PI) * 84, 13, now); reho(330, 222, 12, now); const Q = pts(34, 150, 246, 110, 26, 8); folks(Q.map(([x, y], n) => [x - ramp(s, RND[n] * 2, 4 + RND[n] * 2.4) * 330, y]), now, { r: 5.4 }); jero(lerp(262, -80, ramp(s, 0.6, 4.4)), 240, 10.5, now); // 太阳走过三趟
    },
    old({ now, s }) {
      hut(now, 0.6); const t = ramp(s, 0.2, 2); reho(290, 226, 12, now); [[70, 218], [104, 238], [138, 214], [168, 240], [46, 246]].forEach(([x, y]) => who(x - 40 * (1 - t), y, 9.5, now, ELDER, t)); vision(206, 118, 84, 52, ramp(s, 1.6, 3.4), () => { const k = ramp(s, 3, 6); folks(pts(18, 206, 146, 60, 15, 4), now, { r: 4 }); yoke(206, lerp(120, 88, k), 0.5, 0); haze(206, 140, 80, 40, k); reho(206, 138, 6.5, now); });
    },
    young({ now, s }) {
      hut(now, 0.3); reho(108, 226, 12, now); const t = ramp(s, 0, 2); [[236, 220], [268, 240], [298, 216], [330, 238], [356, 218], [286, 254]].forEach(([x, y]) => who(x + 60 * (1 - t), y, 8.6, now, YOUNG, t)); vision(196, 116, 92, 60, ramp(s, 1.2, 2.8), () => { const k = ramp(s, 2.8, 6.4); folks(pts(18, 196, lerp(150, 158, k), 66, 11, 4), now, { r: 4, a: 1 - 0.5 * k }); yoke(196, lerp(108, 126, k), 0.72, k); });
    },
    scorpions({ now, s }) {
      shechem(now, { lit: 0.3, dayK: 0.15 }); const k = ramp(s, 2.6, 5.4), b = pts(34, 94, 238, 86, 32, 8); whip(222, 224, lerp(0.8, 0.62, k), 0); fade(k, () => { haze(236, 262, 120, 50, 0.7, '226,104,80'); whip(232, 256, 1.1, 1); }); folks(b.map(([x, y], n) => [x - k * (24 + RND[n] * 50), y]), now, { r: 5.4, a: 1 - 0.25 * k }); reho(350, 214, 13, now); say(350, 218, Math.PI * 0.86, now, REHOBOAM, 1, 56, 18, 0.42);
    },
    cloak({ now, s }) {
      day(0.35); S.wild(150); tufts(170, 90, now, 40); jero(64, 226, 11.5, now); who(200, 164, 9.5, now, '230,214,170'); for (let n = 0; n < 12; n++) { const c = n % 6, r = Math.floor(n / 6), mine = n !== 5 && n !== 11, a = ramp(s, 0.2, 1.8), k = mine ? ramp(s, 2.4 + n * 0.22, 4 + n * 0.22) : 0, x0 = 200 + (c - 2.5) * lerp(25, 36, a), y0 = 216 + r * lerp(19, 34, a), x = lerp(x0, 92 + (n % 5) * 27, k), y = lerp(y0, 256 + (n > 5 ? 22 : 0) - (n % 5) * 3, k); at(x, y, (RND[n + 40] - 0.5) * 0.4 * a, () => { path([[-12, -9], [-4, -11], [3, -8], [13, -11], [11, -2], [14, 6], [5, 10], [-3, 7], [-12, 11], [-10, 2]]); g.closePath(); fill(mine ? '#6a4a34' : '#3f4478'); ink(mine ? JEROBOAM : REHOBOAM, 1, 1.4); for (const v of [-4, 2]) seg(-8, v, 9, v + 1, mine ? JEROBOAM : REHOBOAM, 0.4, 0.8); }); } // 十块归了耶罗波安
    },
    tents({ now, s }) {
      day(0.4); land(150); for (const [x, y, k] of [[30, 186, 1.5], [104, 174, 1.2], [166, 188, 1.4], [-50, 196, 1.6], [84, 206, 1.7]]) C.longTent(x, y, k * 0.62, 0.4 + 0.5 * ramp(s, 3, 7)); reho(336, 214, 12.5, now); for (let n = 0; n < 46; n++) { const P = curve([310 - RND[n] * 90, 230 + RND[n + 50] * 46], [220, 270], [150, 230], [-20 + RND[n + 100] * 210, 216 + RND[n + 150] * 34]), [x, y] = P(ramp(s, RND[n + 200] * 2, 4.6 + RND[n + 200] * 2)); one(x, y, LAMP, lerp(5.6, 4, cl(s / 6)), 1, now); }
    },
    stoned({ now, s }) {
      day(0.2); S.wild(156); const k = ramp(s, 2.4, 4.2), A = '196,184,170'; folks(pts(14, 60, 232, 56, 34, 3), now, { r: 5.4 }); folks(pts(12, 350, 236, 44, 32, 6), now, { r: 5.4 }); for (let n = 0; n < 22; n++) { const q = ramp(s, 0.8 + n * 0.12, 2 + n * 0.12), e = n % 2 ? 1 : -1, x = 200 + (RND[n + 300] - 0.5) * 120, y = 236 + RND[n + 330] * 30; if (Math.abs(x - 200) < 18 && y < 250) continue; at(lerp(200 + e * 170, x, q), lerp(222, y, q) - Math.sin(q * Math.PI) * 46, 0, () => { const r = 6 + RND[n + 360] * 5; shape([[-r, 3], [-r, -r * 0.8, 0, -r], [r * 1.1, -r * 0.7, r, 3]]); g.closePath(); fill('#565e78'); ink(STONE, q > 0 ? 1 : 0.6, 1.2); }); } if (k < 0.98) who(200, 226, lerp(10, 6, k), now, A, 1 - k); if (k > 0.5) { out(200, 226, 9, A, (k - 0.5) * 2); }
    },
    flee({ now, s }) {
      day(0.3); land(156); jeru(318, 178, 0.62, now); S.road(curve([-80, 262], [60, 262], [180, 236], [310, 182]), 44, 6, 0.6); const t = ramp(s, 0, 6.8), x = lerp(-120, 176, t), y = lerp(262, 246, t), k = lerp(1.15, 0.9, t); dust(x - 50, y, 60, now, 0.9); reho(x - 6 * k, y - 48 * k, 9.5 * k, now); chariot(x, y, k, now, { run: 1 });
    },
    crowned({ now, s }) {
      shechem(now, { lit: 1 }); const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.8, 5.4); folks(pts(50, 200, 246, 170, 36, 8).filter(([x, y]) => Math.hypot((x - 200) / 40, (y - 228) / 22) > 1), now, { r: 5.4 }); jero(lerp(60, 200, t), 226, 13.5, now); haze(200, 220, 110, 70, k, JEROBOAM); crown(lerp(60, 200, t), lerp(110, 209.8, k), 13.5 / 8.5, ramp(s, 2, 3));
    },
    split({ now, s }) {
      day(0.3); land(96, 0.6); const k = ramp(s, 1.2, 5.4), d = 20 * k; g.fillStyle = '#2c4a48'; g.fillRect(L, 98, R - L, 300); const E = []; for (let x = L; x <= R; x += 16) E.push([x, 196 + Math.sin(x * 0.03) * 9 + (RND[(x + 500) % 900 | 0] - 0.5) * 12]); path([...E.map(([x, y]) => [x, y - d]), ...E.slice().reverse().map(([x, y]) => [x, y + d + 2])]); g.closePath(); fill('#080a16'); g.fillStyle = '#4a3f4c'; path(E.map(([x, y]) => [x, y + d])); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fill(); path(E.map(([x, y]) => [x, y - d])); ink('170,214,190', 1, 2); path(E.map(([x, y]) => [x, y + d])); ink(EARTH, 1, 2);
      for (let n = 0; n < 10; n++) { const x = -20 + (n % 5) * 104 + (n > 4 ? 46 : 0), y = 122 + (n > 4 ? 28 : 0) - d * 0.6; S.village(x, y, 0.2, 1, now, n * 0.1); folks(pts(5, x, y + 9, 16, 4, n), now, { r: 2.6 }); } jking(206, 150 - d * 0.5, 10.5, now); jeru(214, 284, 0.42, now); reho(106, 262, 10.5, now); folks(pts(7, 316, 270, 26, 9, 4), now, { r: 3.6 }); // 北边十个支派，南边只剩犹大
    },
    army({ now, s }) {
      day(0.35); land(150); jeru(318, 190, 0.7, now); const t = ramp(s, 0, 6.4); for (let c = 0; c < 6; c++) for (let n = 0; n < 15; n++) { const q = cl(t * 1.5 - c * 0.1), x = lerp(320, 30 + c * 44, q) + (n % 5) * 7.6, y = lerp(200, 226, q) + Math.floor(n / 5) * 13 * lerp(0.4, 1, q) + (c % 2) * 10; one(x, y, LAMP, 4.6, q > 0 ? 1 : 0, now); if (n % 5 === 2 && q > 0) spear(x + 4, y, 30, 1); } reho(lerp(318, 334, t), lerp(210, 236, t), 12, now);
    },
    home({ now, s }) {
      day(0.35 + 0.2 * ramp(s, 4, 7)); land(150); const H = [[40, 196, 0.62], [112, 184, 0.5], [300, 184, 0.52], [366, 200, 0.62], [470, 194, 0.6], [-60, 196, 0.6]], k = ramp(s, 2.2, 3); H.forEach(([x, y, z]) => S.house(x, y, z, now, { lit: 0.25 + 0.75 * ramp(s, 4, 6.6) })); who(66, 238, 11, now, SHEMAIAH); say(66, 238, 0, now, SHEMAIAH, 1 - ramp(s, 3, 4.4), 60, 16, 0.42); for (let n = 0; n < 44; n++) { const x0 = 170 + (n % 9) * 18, y0 = 222 + Math.floor(n / 9) * 13, h = H[n % 6], q = ramp(s, 2.2 + RND[n] * 1.6, 5 + RND[n] * 2); one(lerp(x0, h[0] + (RND[n + 60] - 0.5) * 46, q), lerp(y0, h[1] + 8 + RND[n + 120] * 12, q), LAMP, 4.6, 1, now); if (k < 1 && n % 5 === 0) spear(x0 + 4, y0, 30, 1 - k); } fade(k, () => { for (let n = 0; n < 7; n++) at(212 + n * 13, 262 + (n % 3) * 4, 1.45 + (n % 3) * 0.08, () => spear(0, 24, 48, 1)); }); reho(330, 246, 11.5, now); // 矛放在地上，各人回家
    },
    build({ now, s }) {
      day(0.45); land(160); S.hill(24, 96, 170, 192, '#263456'); S.hill(240, 92, 150, 192, '#223050'); S.village(132, 184, 0.6, 0.8, now, 0.2); S.jordan(262, 162, now, 46); const a = ramp(s, 0.4, 4), b = ramp(s, 3, 7); S.ashlar(48, 214, 214, Math.ceil(a * 5), 8.6); if (a > 0.9) for (const e of [54, 131, 208]) S.tower(e, 215, 22, 56); S.village(374, 204, 0.36, 0.8 * b, now, 0.5); S.ashlar(332, 420, 216, Math.ceil(b * 4), 7.4, 2); jking(132, 246, 12, now); for (let n = 0; n < 12; n++) { one(lerp(60, 200, RND[n]) + 4 * Math.sin(now + n), 236 + (n % 3) * 14, LAMP, 4.6, 0.9, now); }
    },
    fear({ now, s }) {
      sky(1); land(150); jeru(300, 176, 0.74, now, { lit: 1 }); const P = curve([90, 262], [220, 290], [210, 210], [308, 190]); S.road(P, 34, 8, 0.6); const t = ramp(s, 0.6, 7); for (let n = 0; n < 30; n++) { const q = cl(t * 1.06 - n * 0.03), [x, y] = P(q), w = lerp(26, 6, q); if (q <= 0) continue; one(x + (RND[n] - 0.5) * w, y + (RND[n + 40] - 0.5) * w * 0.5, q > 0.62 ? REHOBOAM : LAMP, lerp(5.4, 3.4, q), 1, now); } reho(300, 78, 9, now, 0.9 * ramp(s, 4, 6.4)); jking(56, 232, 12.5, now, 1 - 0.4 * t); // 他怕的事：人心一个个转回南边的王
    },
    calves({ now, s }) {
      sky(0.9); land(160); const h = 1 - ramp(s, 0.6, 3.4); for (const [x, d] of [[118, 1], [286, -1]]) { haze(x, 176, 90, 60, 0.9); plinth(x, 206, 1); calf(x, 200, 0.98, { dir: d, heat: h, now }); if (h > 0.05) fade(h, () => S.fire(x - 44, 214, 0.9, now)); } folks(pts(40, 202, 262, 210, 18, 6), now, { r: 5.2 }); jking(202, 218, 11.5, now); say(202, 226, Math.PI / 2, now, JEROBOAM, ramp(s, 3.6, 5), 26, 14, 0.7);
    },
    far({ now, s }) {
      day(0.3); land(94); S.hermon(290, 98, 0.8); g.fillStyle = '#263f42'; g.fillRect(L, 96, R - L, 400); tufts(110, 170, now, 130); const P = curve([120, 262], [330, 236], [140, 170], [272, 118]); S.road(P, 34, 4, 0.7); plinth(76, 250, 1.15); haze(76, 210, 100, 70, 0.9); calf(76, 243, 1.12, { now }); haze(284, 104, 40, 26, 0.9 * ramp(s, 0.4, 2)); plinth(290, 116, 0.34); calf(290, 114, 0.36, { dir: -1 }); for (let n = 0; n < 28; n++) { const q = cl(ramp(s, 0.4, 7.4) * 1.04 - n * 0.034), [x, y] = P(q), w = lerp(22, 4, q); one(x + (RND[n] - 0.5) * w, y + (RND[n + 40] - 0.5) * w * 0.5, LAMP, lerp(5.2, 2.4, q), 1, now); } // 近处伯特利一只，远处但一只，百姓一路走过去
    },
    shrines({ now, s }) {
      day(0.35); land(168); [[64, 118, 104, 0], [208, 96, 120, 1.2], [350, 122, 104, 2.4]].forEach(([x, top, w, d], n) => { S.hill(x, top, w, 226, ['#263456', '#2a3a60', '#223050'][n]); fade(ramp(s, d, d + 1.8), () => { S.house(x - 8, top + 2, 0.46, now, { lit: 0.9 }); S.stoneAltar(x + 26, top + 2, 0.3, now, { fire: 1, smoke: 0.6 }); }); }); const D = ['244,190,150', '176,226,176', '250,208,216', '150,206,244', '226,214,130']; for (let n = 0; n < 5; n++) { const x = [64, 208, 350, 208, 64][n], y = [118, 96, 122, 96, 118][n], q = ramp(s, 3 + n * 0.4, 5.6 + n * 0.4); one(lerp(120 + n * 40, x + (n > 2 ? -30 : -40), q), lerp(256, y - 4, q), D[n], lerp(6, 4.6, q), 1, now); } folks(pts(26, 200, 266, 190, 14, 3), now, { r: 5 }); jking(30, 240, 11.5, now);
    },
    feast({ now, s }) {
      sky(1); land(166); moon(72, 64, 1); plinth(70, 224, 0.9); haze(70, 190, 80, 60, 0.8); calf(70, 218, 0.86, { now }); bigAltar(230, 240, 1.15, now, { fire: 0.7, smoke: 0.4 + 0.6 * ramp(s, 4, 6.6) }); const k = ramp(s, 0.6, 5), x = lerp(384, 304, k), y = lerp(236, 164, k); jking(x, y, 11.5, now); folks(pts(34, 150, 268, 190, 12, 9), now, { r: 5 });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
