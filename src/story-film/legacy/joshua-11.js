// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 11 章故事版的画面：夏琐王约齐北方各王，在米伦水边安营；约书亚突然攻到，烧了战车，烧了夏琐；地上不再有战争。
// 光照 joshua-1.js。亚衲族人（身材高大）= 大得多的暗红。割断马蹄筋不画：马卸了套站在远处，车着火。
// 方向：北边的画面朝北看（黑门山在正中远处，大海在左，东边在右）；'length' 那一刻朝东看，从南（右）走到北（左）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, GIBEON, MUD, STONE, TRIBE, WOOD } from './joshua-1.js';
import { tenProps } from './joshua-10.js';

const RND = (() => { const r = seeded(1111); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '夏琐是北方最大的一座城', set: 'hazor', dur: 7.5, p: {} },
  { at: '信一路送出去', set: 'word', dur: 8, p: {} },
  { at: '人多得像海边的沙子', set: 'sand', dur: 8, p: {} },
  { at: '来到米伦水边', set: 'merom', dur: 7.5, p: {} },
  { at: '不要因为他们害怕', set: 'fear', dur: 8, p: {} },
  { at: '冲进他们中间', set: 'fall', dur: 7, p: {} },
  { at: '以色列人一路追赶', set: 'chase', dur: 7.5, p: {} },
  { at: '用火烧了他们的战车', set: 'burn', dur: 8, p: {} },
  { at: '约书亚回头夺取了夏琐', set: 'hazorfire', dur: 7.5, p: {} },
  { at: '他夺了下来，却没有烧', set: 'mounds', dur: 7.5, p: {} },
  { at: '城里的财物和牲畜', set: 'spoil', dur: 7.5, p: {} },
  { at: '耶和华吩咐摩西，摩西吩咐约书亚', set: 'pass', dur: 7.5, p: {} },
  { at: '从南边的哈拉山', set: 'length', dur: 9, p: {} },
  { at: '这不是几天的事', set: 'long', dur: 8, p: {} },
  { at: '除了基遍，没有一座城', set: 'gates', dur: 7.5, p: {} },
  { at: '把亚衲族人', set: 'anak', dur: 7.5, p: {} },
  { at: '地上也不再有战争了', set: 'rest', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 北方的布景：黑门山、海、湖、一群马和战车。第 12、13 章也用 */
export function northProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const J = tenProps(K), { haze, shape } = J;
  /** 雪顶的高山：山脚中间在 (x, y)，半宽 w、高 h */
  const snow = (x, y, w, h) => { const Z = [[-1.25, 0], [-1.02, -0.2], [-0.9, -0.24], [-0.74, -0.44], [-0.62, -0.46], [-0.5, -0.66], [-0.4, -0.68], [-0.27, -0.93], [-0.18, -1], [-0.06, -0.86], [0.04, -0.83], [0.15, -0.9], [0.24, -0.84], [0.36, -0.62], [0.48, -0.64], [0.6, -0.5], [0.74, -0.46], [0.9, -0.26], [1.06, -0.2], [1.3, 0]], C = Z.map(([a, b]) => [x + a * w, y + b * h]); path(C); g.closePath(); fill('#34445c'); path(C); ink(PALE, 0.95, 1.3); const low = []; for (let n = 14; n >= 5; n--) low.push([x + (Z[n][0] + 0.02) * w, y + (Z[n][1] + (n % 2 ? 0.1 : 0.27)) * h]); path([...C.slice(5, 15), ...low]); g.closePath(); fill('#cfdaf0'); ink('255,255,255', 0.8, 0.9); for (let n = 6; n < 14; n += 2) seg(C[n][0], C[n][1] + 1, C[n][0] + (n - 9) * 1.2, C[n][1] + h * 0.12, '110,132,176', 0.8, 0.9); for (let n = 1; n < 18; n++) { const a = C[n]; seg(lerp(a[0], x, -0.02), a[1] + h * 0.3 * (n > 4 && n < 15 ? 1 : 0.1), lerp(a[0], x, -0.16), Math.min(y - 2, a[1] + h * (0.42 + RND[n + 700] * 0.2)), PALE, 0.32, 0.9); } }; // 黑门山是一长道有好几个峰的山脊，不画成单独一座圆锥
  /** 左边的海：E(y) 是岸在 y 处的 x */
  const coast = (now, E, y0, c = '#1c3f70') => { const P = []; for (let y = y0; y <= 340; y += 6) P.push([E(y), y]); path([[L, y0], ...P, [L, 340]]); g.closePath(); fill(c); path(P); ink('255,236,200', 0.95, 1.9); seg(L, y0, E(y0), y0, LAMP, 0.7, 1); for (let n = 0; n < 46; n++) { const y = y0 + 6 + RND[n] * (290 - y0), x = E(y) - 12 - RND[n + 60] ** 1.4 * 380, w = 6 + RND[n + 120] * 8; shape([[x - w, y], [x, y - 3 + Math.sin(now + n), x + w, y]]); ink(LAMP, 0.45, 1); } };
  /** 一片湖 */
  const lake = (x, y, rx, ry, now, c = '#2a5c9c') => { ell(x, y, rx, ry); fill(c); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 9; n++) { const v = -0.7 + n * 0.175, w = Math.sqrt(1 - v * v) * rx * (0.3 + RND[n + 200] * 0.5), X = x + (RND[n + 220] - 0.5) * rx * 0.5, Y = y + v * ry; shape([[X - w, Y], [X, Y - 2 + Math.sin(now * 1.2 + n), X + w, Y]]); ink('196,222,255', 0.6, 0.9); } };
  const COATS = [['#4a3a44', '236,214,206', '150,108,100'], ['#3a3346', '216,196,196', '134,96,92'], ['#5a4640', '240,216,196', '160,116,96']];
  /** 一匹站着（或跑着）的马 */
  const mare = (x, y, k, t = 1.2, n = 0, a = 1) => J.horse(x, y, k, t, a, COATS[n % 3]);
  return { ...J, coast, lake, mare, snow, haze };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, seg, sky } = K;
  const J = northProps(K), { T, RED, above, boulder, camp, chariot, chief, coast, curve, day, days, datePalm, elder, fade, falls, fire, foe, folk, gibeon, goatTent, haze, host, house, joshua, knoll, lake, land, mare, olive, one, out, prints, ridge, sack, shape, sheep, shield, slope, smoke, snow, spear, sun, tell, tufts } = J;
  const giant = (x, y, r, a = 1, now = 0) => { one(x, y, FOE, r, a, now); };
  return {
    hazor({ s, now }) {
      // 高高的土丘上一座大城，比近处的房子大得多；三个送信的红光出了城门，朝三个方向去
      const t = ramp(s, 1.6, 6.8); sky(0.9); moon(64, 24, 1, 0); land(150, 0.6); snow(330, 154, 120, 66); knoll(196, 142, 300, 226, { terr: 0, c: '#2c2f44', line: MUD }); J.ground(224, '#26323a'); tell(196, 212, 1.5, now, { lit: 1, open: ramp(s, 0.4, 1.6), ...RED }); haze(196, 140, 210, 90, 0.7, FOE); chief(196, 226, 11, now); [[-60, 262], [150, 300], [450, 250]].forEach(([x, y], n) => { const P = curve([200, 232], [lerp(200, x, 0.3), 250], [lerp(200, x, 0.6), y], [x, y]), q = ramp(t, n * 0.14, 0.72 + n * 0.14) * (n === 1 ? 0.62 : 0.78); prints(P, q, FOE, 1.3, 0.05); foe(...P(q), 5.4); });
    },
    word({ s, now }) {
      // 一整片北方：左边大海和岸边的高冈，中间的湖，远处雪顶的黑门山；消息跑到哪里，哪里的灯就红起来
      day(0.22); land(136, 0.7); snow(290, 142, 150, 92); knoll(120, 104, 120, 176, { terr: 4 }); J.ground(174, '#27383a'); coast(now, (y) => 52 + Math.sin(y * 0.06) * 8 - (y - 140) * 0.24, 146); knoll(78, 188, 52, 226, { terr: 2, c: '#2c4448' }); lake(268, 210, 34, 15, now); { const P = curve([262, 224], [250, 250], [274, 262], [256, 320]), A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(P(q)); path(A); ink('60,110,176', 1, 7); path(A); ink(LAMP, 0.7, 1.1); }
      [[180, 200, 0.42, 0], [126, 128, 0.32, 1.2], [80, 196, 0.32, 2.2], [160, 262, 0.42, 3], [306, 262, 0.42, 3.8], [330, 164, 0.34, 4.8]].forEach(([x, y, k, t0], n) => { const on = n ? ramp(s, t0 + 0.8, t0 + 1.6) : 1, P = curve([180, 206], [180 + (x - 180) * 0.3, 232], [180 + (x - 180) * 0.7, y + 26], [x, y + 10]), q = ramp(s, t0 - 0.6, t0 + 1.1); if (n) prints(P, q, '255,190,160', 0.9, 0.06); tell(x, y, k, now, { lit: on > 0.1 ? 1 : 0, ...RED }); haze(x, y - 34 * k, 100 * k, 54 * k, on, FOE); chief(x, y + 11, n ? 5.4 : 7, now, on); });
    },
    sand({ s, now }) {
      // 海边的沙滩：密密麻麻的红光漫过来，和沙粒混在一起，数不清；一辆辆战车跑过去
      const t = ramp(s, 0.2, 5.6); day(0.34); J.far(140, 0.5); J.ground(150, '#4a4048', 0.4); coast(now, (y) => 86 + Math.sin(y * 0.05) * 14 - (y - 146) * 0.5, 146); for (let n = 0; n < 420; n++) { const y = 156 + RND[n] * 132, x = 96 - (y - 146) * 0.5 + RND[n + 420] * (R - 130); ell(x, y, 1.1, 0.8); fill('rgba(236,206,150,0.75)'); } for (let n = 0; n < 230; n++) { const v = RND[n + 40], y = 158 + v ** 0.8 * 124, x = lerp(480, 100 - (y - 146) * 0.5, t) + RND[n + 300] * 620; ell(x, y, 1.6 + v * 1.3, 1.6 + v * 1.3); fill('rgba(236,92,78,0.95)'); if (n % 9 === 0) { haze(x, y, 26, 18, 0.9, FOE); } } [[0, 196, 0.6, 0], [-14, 232, 0.86, 0.5], [130, 262, 1.02, 1]].forEach(([dx, y, k, d]) => { const x = 430 - ramp(s, d, 5.6 + d) * 210 + dx; at(x, y, 0, () => { g.scale(-1, 1); chariot(0, 0, k, now + d, { run: s < 5.6 + d ? 1 : 0 }); }); foe(x + 20 * k, y - 44 * k, 4.6 * k); });
    },
    merom({ s, now }) {
      // 山谷里一汪水，各王的帐棚一圈圈搭起来，灯火映在水里；马拴在水边
      sky(0.95); moon(330, 18, 1, 0); land(140, 0.6); snow(210, 144, 130, 76); knoll(-30, 96, 190, 196, { terr: 4 }); knoll(430, 100, 190, 196, { terr: 4 }); J.ground(192, '#24323a'); lake(200, 222, 84, 13, now); [[62, 204, 0.44], [120, 194, 0.4], [184, 190, 0.38], [250, 192, 0.4], [318, 200, 0.44], [36, 246, 0.6], [364, 244, 0.6], [-60, 220, 0.5], [460, 220, 0.5]].forEach(([x, y, k], n) => { const v = ramp(s, 0.2 + n * 0.5, 1 + n * 0.5); fade(v, () => goatTent(x, y, k, now, { lit: 1 })); chief(x + 10, y + 9, 5, now, v); for (let m = 0; m < 5; m++) foe(x - 26 + m * 12, y + 8 + (m % 2) * 5, 3.2, v); if (n > 0 && n < 5) for (let m = 0; m < 4; m++) { ell(x * 0.7 + 60 + Math.sin(now * 1.4 + m) * 2, 216 + m * 4, 5 - m, 1); fill(`rgba(255,180,120,${0.75 * v})`); } }); mare(98, 280, 0.84, 1.2, 0, ramp(s, 3.4, 4.4)); mare(196, 284, 0.88, 0.8, 1, ramp(s, 3.8, 4.8)); at(300, 282, 0, () => { g.scale(-1, 1); mare(0, 0, 0.86, 1.2, 2, ramp(s, 4.2, 5.2)); });
    },
    fear({ s, now }) {
      // 山这边是以色列人小小的营地，山那边火光一片；金光落下来，天上的光从傍晚走到第二天
      const t = ramp(s, 0.2, 2.4), q = ramp(s, 2.4, 7.4); day(0.3 * (1 - ramp(q, 0, 0.3)) + 0.45 * ramp(q, 0.7, 1)); if (q > 0.1 && q < 0.8) moon(lerp(380, 60, ramp(q, 0.1, 0.8)), 40, Math.sin(Math.PI * ramp(q, 0.1, 0.8)), 0); land(150, 0.6); haze(330, 150, 200, 80, 1.1 * (1 - ramp(q, 0.7, 1) * 0.6), FOE); knoll(300, 118, 200, 210, { terr: 5 }); for (let n = 0; n < 16; n++) { const x = 236 + n * 9; spear(x, 126 + Math.abs(n - 7) ** 1.6 * 0.6, 17, 0.9, (n % 3 - 1) * 0.1, '214,130,100'); } J.ground(206, '#26333a'); above(120, t, now); haze(112, 226, 130, 60, 1.1 * t); camp(now, [[20, 212, 0.66], [178, 214, 0.68], [-70, 218, 0.7]], { lit: 0.7 }); for (let n = 0; n < 26; n++) { const x = 20 + RND[n] * 200; folk(x, 244 + RND[n + 40] * 34, 4); if (n % 4 === 0) spear(x + 6, 252 + RND[n + 40] * 34, 27, 1, 0, PALE); } const j = (1 - t) * Math.sin(now * 23) * 1.6; joshua(112 + j, 226, lerp(7, 10, t), now);
    },
    fall({ s, now }) {
      // 清晨水边还有雾；蓝白的光从右边山坡上一下子涌进营里，红光往左散开
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 2.8, 6.2); day(0.42); land(142, 0.6); const H = slope(170, 222, 420, 118, '#263a40'); lake(70, 246, 100, 20, now); for (const [x, y, q] of [[42, 214, 0.44], [112, 208, 0.42], [176, 220, 0.46]]) goatTent(x, y, q, now, { lit: 1 - k }); for (let n = 0; n < 9; n++) haze(-20 + n * 40 + Math.sin(now * 0.4 + n) * 6, 224 + (n % 2) * 16, 60, 12, 0.7 * (1 - k * 0.7), '200,214,236'); for (let n = 0; n < 40; n++) { const a = RND[n + 90] * TAU, x = 90 + (RND[n] - 0.5) * 210 + Math.cos(a) * 14 * t - k * (60 + RND[n + 50] * 90), y = 228 + (RND[n + 130] - 0.5) * 60 + Math.sin(a) * 20 * k, d = ramp(k, RND[n + 170] * 0.8, RND[n + 170] * 0.8 + 0.2) * (n % 2); foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d); } for (let n = 0; n < 54; n++) { const q = cl(t * 1.35 - RND[n + 220] * 0.35), x = lerp(400 + RND[n + 280] * 120, 118 + RND[n + 280] * 170, q), y = Math.max(q > 0.7 ? 206 : 0, H(x) + 6) + RND[n + 340] * 46 * (0.4 + q * 0.6); if (n % 4 === 0) spear(x + 4, y + 8, 27, 1, -0.5 * t, PALE); folk(x, y, 4); } const x = lerp(388, 132, t); joshua(x, Math.max(H(x), 200) + 18, 9.4, now); mare(-26 - k * 70, 268, 0.7, now * 9 * (k > 0.02 && k < 0.98 ? 1 : 0) + 1, 0);
    },
    chase({ s, now }) {
      // 从中间的水边分两路：一路往左追到海边的大城，一路往右追进山谷
      const t = ramp(s, 0.2, 5.8); day(0.5); land(132, 0.6); snow(224, 136, 120, 62); knoll(390, 80, 120, 214, { terr: 0, c: '#3a3344', line: MUD }); knoll(270, 116, 100, 200, { terr: 4 }); J.ground(196, '#2a3a3c'); coast(now, (y) => 66 + Math.sin(y * 0.06) * 8 - (y - 146) * 0.3, 146); tell(76, 190, 0.56, now, { lit: 1, open: 0, ...RED }); lake(216, 214, 46, 9, now); const P = curve([200, 226], [170, 268], [120, 256], [86, 214]), Q = curve([232, 226], [270, 270], [320, 262], [336, 206]); for (const [F, e] of [[P, 0], [Q, 1]]) { prints(F, t, LAMP, 1, 0.05); for (let n = 0; n < 14; n++) { const q = cl(t * 1.1 + 0.02 - n * 0.018, 0.001, 1), [x, y] = F(q), d = ramp(s, 2.6 + n * 0.24, 3 + n * 0.24); { const v = lerp(q, RND[n + 90 + e * 20], d), [a, b] = F(cl(v, 0.1, 1)), X = lerp(x, a, d) + (RND[n + e * 20] - 0.5) * 34, Y = lerp(y, b, d) + (RND[n + 50] - 0.5) * 34; foe(X, Y, 3.8, 1 - d); out(X, Y, 3.8, FOE, d * 0.8); } } for (let n = 0; n < 24; n++) { const q = t * 1.1 - 0.24 - n * 0.018; if (q < 0) continue; const [x, y] = F(cl(q)), X = x + (RND[n + 80 + e * 30] - 0.5) * 26, Y = y + (RND[n + 140] - 0.5) * 20; if (n % 4 === 0) spear(X + 4, Y + 7, 24, 1, e ? 0.14 : -0.14, PALE); folk(X, Y, 3.8); } }
    },
    burn({ s, now }) {
      // 一排战车着了火，轮子歪了；卸了套的马站在远处，缰绳丢在地上
      const t = ramp(s, 0.8, 4.4); sky(0.8); haze(200, 200, 280, 120, 1.1 * t, '255,140,70'); land(146, 0.5); lake(330, 172, 90, 9, now); J.ground(184, '#2b3036'); for (const [x, y, k, n] of [[60, 194, 0.56, 0], [130, 190, 0.54, 1], [214, 194, 0.56, 2], [290, 200, 0.6, 1], [-30, 196, 0.56, 2]]) mare(x, y, k, 1.2 + Math.sin(now * 0.6 + n) * 0.05, n); [[70, 252, 1.2, -0.12, 0], [196, 262, 1.36, 0.16, 1.2], [322, 254, 1.24, -0.2, 2.2]].forEach(([x, y, k, r, t0], n) => { const f = ramp(s, 0.6 + t0, 2.4 + t0); chariot(x, y, k, 0, { horses: 0, tilt: r * f }); if (f > 0.01) { fire(x - 4, y - 34 * k, 1.5 * f, now + n, f); fire(x + 22 * k, y - 12, 0.8 * f, now + n + 3, f); smoke(x, y - 62 * k, 130, now + n, 0.8 * f); } }); shape([[132, 226], [150, 216, 168, 230], [186, 240, 204, 224]]); ink('206,160,110', 1, 2); shape([[238, 224], [256, 236, 274, 224]]); ink('206,160,110', 1, 2); for (const x of [-14, 392]) for (let n = 0; n < 4; n++) folk(x + (n % 2) * 13, 232 + n * 12, 4.6);
    },
    hazorfire({ s, now }) {
      // 高土丘上的大城烧起来，灯灭了；大王的光灭成一圈
      const t = ramp(s, 1.4, 5), d = ramp(s, 0.6, 2); sky(0.8 - 0.4 * t); haze(196, 120, 330, 170, 0.9 * t, '226,110,60'); land(150, 0.6); snow(330, 154, 120, 66); knoll(196, 142, 300, 226, { terr: 0, c: '#2c2f44', line: MUD }); J.ground(224, '#26323a'); tell(196, 212, 1.5, now, { lit: 1 - d, open: 1, burn: t, ...RED }); chief(196, 232, 11, now, 1 - d); out(196, 232, 11, FOE, d); host(200, 262, 190, 16, 52, 60); joshua(284, 246, 9.4, now);
    },
    mounds({ s, now }) {
      // 三座土丘上的城，灯灭了、门开着，却一点火也没有；只有远处夏琐还在冒烟
      day(0.36); land(142, 0.6); snow(300, 146, 110, 50); knoll(130, 134, 60, 158, { terr: 0, c: '#322f44', line: MUD }); tell(130, 148, 0.34, now, { lit: 0, burn: 0.8, ruin: 0.5 }); J.ground(170, '#29363a'); [[70, 196, 0.72, 0], [212, 214, 0.86, 1.6], [352, 236, 0.76, 3.2]].forEach(([x, y, k, t0]) => { knoll(x, y - 26 * k, 150 * k, y + 22 * k, { terr: 0, c: '#322f44', line: MUD }); falls(x, y, k, now, ramp(s, t0 + 0.2, t0 + 1.8), 7); for (let m = 0; m < 9; m++) folk(x - 44 * k + m * 11 * k, y + 28 * k + (m % 2) * 5, 3.6, ramp(s, t0, t0 + 0.8)); });
    },
    spoil({ s, now }) {
      // 羊、牛、罐子和口袋从开着的城门里出来；城里的灯一盏一盏全灭了
      const t = ramp(s, 0.2, 6.8); day(0.36); land(146, 0.6); J.ground(176, '#2a353a'); falls(86, 212, 1.06, now, ramp(s, 0.2, 5), 12); const X = (n) => lerp(110, 420 - n * 44, cl(t * 1.6 - n * 0.09)); [0, 2, 3, 5, 6].forEach((n) => { const q = cl(t * 1.6 - n * 0.09); if (q > 0.04) sheep(X(n), 232 + (n % 3) * 15, 0.86, q < 1 ? now * 5 + n : n, 0); }); [1, 4].forEach((n) => { const q = cl(t * 1.6 - n * 0.09); if (q > 0.04) J.ox(X(n), 262, 0.8, q < 1 ? now * 4 : 0); }); J.quad([[188, 206], [198, 190], [330, 190], [342, 206]], '#4a4050', STONE, 0.9, 1.1); [[210, 0], [232, 1], [254, 0], [278, 2], [302, 1], [322, 0]].forEach(([x, c], n) => { const v = ramp(s, 1 + n * 0.8, 1.8 + n * 0.8); fade(v, () => { if (c) sack(x, 202 - (1 - v) * 8, 0.8); else jar(x, 202 - (1 - v) * 8, 28); }); }); for (const [x, y] of [[176, 244], [230, 278], [350, 218], [372, 240]]) folk(x, y, 5);
    },
    pass({ s, now }) {
      // 金光落到左边的摩西，摩西的光传到中间的约书亚，约书亚一路走过去，身后的地全亮了
      const a = ramp(s, 0.2, 1.8), b = ramp(s, 1.6, 3.4), c = ramp(s, 3.2, 7); sky(0.7); K.dawn(0.2 + 0.2 * c); above(70, a, now); T.far(150, 0.7); J.ground(156, '#24313a', 0.5); haze(70, 210, 70, 60, 1.1 * a); T.staff(92, 214, 1.5); one(70, 214, GOLD, 9, 0.35 + 0.65 * a, now); const mv = (x0, x1, y, on) => { for (let n = 0; n < 9; n++) { const u = (now * 0.3 + n / 9) % 1; ell(lerp(x0, x1, u), y - Math.sin(Math.PI * u) * 22, 2, 2); fill(`rgba(255,232,170,${on * Math.sin(Math.PI * u)})`); } }; mv(82, 168, 210, b * (1 - c * 0.6)); const x = lerp(180, 356, c); [[214, 250, 0], [252, 206, 1], [286, 258, 2], [318, 214, 0], [352, 258, 1], [390, 210, 2]].forEach(([hx, hy, w]) => { const v = ramp(x, hx - 24, hx + 14); haze(hx, hy, 60, 30, v, '150,206,150'); fade(0.15 + 0.85 * v, () => (w ? olive(hx, hy, 0.86, now) : house(hx, hy, 0.62, now, { lit: v, stair: 1 }))); }); prints((q) => [lerp(180, x, q), 240], c, GOLD, 1.3, 0.05); joshua(x, 232, lerp(6, 10, b), now);
    },
    length({ s, now }) {
      // 沿着整块地走一遍：右边（南）光秃的旱地，经过山地、低地和约旦河谷，走到左边（北）雪顶的黑门山
      const t = ramp(s, 0.2, 8.4), X = lerp(-560, 0, t); sky(0.7); K.dawn(0.34); T.far(146, 0.6); g.save(); g.translate(X, 0); const W = [-700, 1500]; g.fillStyle = '#2a3a3c'; g.fillRect(W[0], 160, 2200, 400); { const q = g.createLinearGradient(520, 0, 760, 0); q.addColorStop(0, 'rgba(122,86,60,0)'); q.addColorStop(1, 'rgba(122,86,60,0.95)'); g.fillStyle = q; g.fillRect(520, 160, 900, 400); } seg(W[0], 160, W[1], 160, PALE, 0.7, 1.1); snow(120, 176, 190, 124); snow(-130, 176, 160, 92); for (const [x, top, w] of [[330, 96, 130], [470, 112, 120], [600, 104, 130]]) knoll(x, top, w, 190, { terr: 5 }); { const C = [[700, 196], [722, 170], [742, 166], [760, 122], [786, 112], [806, 92], [846, 96], [872, 120], [900, 128], [916, 166], [946, 176], [964, 196]]; path(C); g.closePath(); fill('#4a3a40'); path(C); ink(MUD, 1, 1.4); for (let n = 0; n < 8; n++) seg(744 + n * 24, 178 - (n % 3) * 14, 736 + n * 26, 194, MUD, 0.5, 1); } for (let n = 0; n < 26; n++) { const x = 640 + RND[n] * 420, y = 210 + RND[n + 40] * 70; path([[x, y], [x + 9, y + 5], [x + 17, y + 1], [x + 28, y + 7]]); ink('240,190,140', 0.7, 1.2); } for (let n = 0; n < 9; n++) olive(230 + n * 46 + RND[n + 70] * 20, 206 + (n % 3) * 12, 0.62 + (n % 3) * 0.1, now); { const A = []; for (let q = 0; q <= 1.001; q += 0.03) A.push([lerp(90, 640, q), 270 + Math.sin(q * 22) * 5]); path(A); ink('52,104,170', 1, 9); path(A); ink(LAMP, 0.7, 1.1); } for (const [x, y, k] of [[380, 232, 0.4], [540, 226, 0.42], [200, 226, 0.42]]) tell(x, y, k, now, { lit: 0.7, windows: ['206,226,255'] }); g.restore(); const lx = 200; prints((q) => [lerp(R, lx + 10, q), 252], 1, GOLD, 1.2, 0.018); joshua(lx, 244, 9.4, now); for (let n = 0; n < 16; n++) folk(lx + 26 + n * 9, 244 + (n % 3) * 6, 3.8);
    },
    long({ s, now }) {
      // 日头和月亮来来去去，队伍一直在路上；帐棚搭了又拆
      const q = 6.8 * ramp(s, 0, 7.6), d = q % 1; days(q, now, 40); land(152, 0.7); knoll(320, 118, 170, 196, { terr: 4 }); knoll(20, 128, 160, 196, { terr: 4, c: '#273c50' }); J.ground(194, '#29363a'); const night = d > 0.5 ? Math.sin(Math.PI * (d - 0.5) * 2) : 0, x = 340 - q * 36; olive(292, 226, lerp(0.12, 1.5, ramp(s, 0, 7.4)), now); olive(60, 236, lerp(0.1, 1.2, ramp(s, 1.4, 7.6)), now); camp(now, [[x + 10, 214, 0.6], [x + 70, 220, 0.62], [x - 44, 222, 0.6]].map(([a, b, c]) => [a, b, c * Math.max(0.001, ease(night * 1.6))]), { lit: 1 }); prints((u) => [lerp(400, x, u), 262 + Math.sin(u * 14) * 5], 1, LAMP, 1.3, 0.03); for (let n = 0; n < 26; n++) { const X = x + RND[n] * 90, Y = 238 + RND[n + 40] * 32; if (n % 4 === 0) spear(X + 5, Y + 8, 27, 1, -0.1, PALE); folk(X, Y, 3.9); } joshua(x - 14, 252, 9, now);
    },
    gates({ s, now }) {
      // 一座座城，门一扇扇关上，窗里通红；只有基遍开着门，橄榄绿的光和蓝白的光站在一起
      day(0.24); land(132, 0.6); J.ground(148, '#28343a'); const C = [[58, 172, 0.46], [340, 170, 0.44], [150, 160, 0.38], [258, 158, 0.36], [36, 258, 0.6], [362, 256, 0.6], [-80, 214, 0.6], [480, 214, 0.6]]; C.forEach(([x, y, k], n) => { const c = ramp(s, 0.4 + n * 0.4, 1.4 + n * 0.4); tell(x, y, k, now, { lit: 1, open: 1 - c, ...RED }); haze(x, y - 34 * k, 110 * k, 60 * k, c, FOE); for (let m = 0; m < 5; m++) spear(x + (m - 2) * 26 * k, y - 70 * k, 13, c, 0, '214,130,100'); }); const k = ramp(s, 3.4, 6); gibeon(200, 236, 0.76, now, { lit: 1, open: 0.2 + 0.8 * k }); haze(200, 226, 110, 70, k, GIBEON); for (let n = 0; n < 12; n++) n % 2 ? J.gib(134 + n * 12, 256 + (n % 3) * 6, 4.4, k) : folk(134 + n * 12, 256 + (n % 3) * 6, 4.2, k);
    },
    anak({ s, now }) {
      // 几点大得多的红光从山上退下来，在山坡上灭了；剩下三点退到海边的三座城里
      const t = ramp(s, 0.4, 6); day(0.4); land(140, 0.6); knoll(330, 50, 220, 222, { terr: 7 }); J.ground(218, '#29363a'); coast(now, (y) => 34 + Math.sin(y * 0.06) * 7 - (y - 146) * 0.2, 146); tell(330, 80, 0.46, now, { lit: 1, open: 1, windows: ['206,226,255'] }); [[76, 176, 0.34], [104, 218, 0.4], [70, 260, 0.44]].forEach(([x, y, k]) => tell(x, y, k, now, { lit: 1, ...RED })); [[80, 188], [110, 232], [76, 276], [230, 172], [262, 204], [200, 214]].forEach(([x, y], n) => { const q = cl(t * 1.3 - n * 0.05), X = lerp(310 + (n % 3) * 26, x, q), Y = lerp(108 + Math.floor(n / 3) * 18, y, q), d = n > 2 ? ramp(s, 3 + (n - 3) * 0.7, 4 + (n - 3) * 0.7) : 0; giant(X, Y, n > 2 ? 12 : lerp(12, 7, ramp(q, 0.8, 1)), 1 - d, now); out(X, Y, 12, FOE, d); }); for (let n = 0; n < 26; n++) { const x = lerp(400, 270, t) + RND[n] * 90, h = 222 - 86 * (1 + Math.cos(Math.PI * cl((x - 330) / 220, -1, 1))); folk(x, h + 14 + RND[n + 40] * 26, 3.9); if (n % 4 === 0) spear(x + 4, h + 22 + RND[n + 40] * 26, 24, 1, -0.15, PALE); } joshua(lerp(350, 262, t), 150 + 40 * t, 8.6, now);
    },
    rest({ s, now }) {
      // 傍晚的山地：一块块田各亮起一个支派的颜色，房子点了灯，矛和盾放倒在地上，羊在吃草
      day(0.34); land(136, 0.7); knoll(80, 92, 200, 190, { terr: 0, c: '#28443e' }); knoll(330, 80, 210, 190, { terr: 0, c: '#2c4a42' }); J.ground(188, '#2a4038'); const C = [TRIBE.judah, TRIBE.ephraim, TRIBE.manasseh, TRIBE.benjamin, TRIBE.simeon, TRIBE.zebulun, TRIBE.issachar, TRIBE.asher, TRIBE.naphtali, TRIBE.dan]; { let c = 0; for (const [cx, top, w] of [[80, 92, 200], [330, 80, 210]]) for (let row = 0; row < 3; row++) { const hh = 190 - top, y0 = top + 22 + row * 25, y1 = y0 + 22, half = (y) => (Math.acos(cl(1 - (2 * (y - top)) / hh, -1, 1)) / Math.PI) * w * 0.8, N = 2 + row; for (let n = 0; n < N; n++) { const u0 = -1 + (2 * n) / N, u1 = -1 + (2 * (n + 1)) / N, b = (u) => (1 - u * u) * 5, k = c++, v = ramp(s, 0.3 + (k % 9) * 0.45, 1.3 + (k % 9) * 0.45), col = C[(k * 3) % 10], P = [[cx + u0 * half(y0), y0 + b(u0)], [cx + u1 * half(y0) - 2, y0 + b(u1)], [cx + u1 * half(y1) - 2, y1 + b(u1)], [cx + u0 * half(y1), y1 + b(u0)]]; J.quad(P, `rgba(${col},${0.08 + 0.34 * v})`); for (let m = 1; m < 9; m++) { const a = lerp(P[0][0], P[1][0], m / 9), d = lerp(P[3][0], P[2][0], m / 9), ya = lerp(P[0][1], P[1][1], m / 9); for (let e = 0; e < 3; e++) { const X = lerp(a, d, 0.25 + e * 0.27), Y = ya + 6 + e * 7; seg(X, Y, X - 1.5, Y - 4 * v, col, 0.95 * v, 1.1); seg(X, Y, X + 1.5, Y - 4 * v, col, 0.95 * v, 1.1); } } for (let m = 0; m < 7; m++) { const q = m / 7; ell(lerp(P[3][0], P[2][0], q) + 4, lerp(P[3][1], P[2][1], q), 3.4, 1.9); fill('#4a5170'); ink(STONE, 0.7, 0.7); } } } } // 梯田：一格一个支派的颜色，石头垒边
      [[60, 214, 0.74], [196, 206, 0.66], [338, 216, 0.78], [-70, 214, 0.74], [470, 214, 0.74]].forEach(([x, y, k], n) => { const v = ramp(s, 2.4 + n * 0.8, 3.6 + n * 0.8); house(x, y, k, now, { lit: v, stair: n % 2 ? 1 : -1 }); for (let m = 0; m < 4; m++) folk(x - 18 + m * 12, y + 10 + (m % 2) * 4, 3.6, v); }); const f = ramp(s, 1.4, 4.4); for (let n = 0; n < 6; n++) spear(132 + n * 9, 276 - n * 3, 58, 1, lerp(0.05, 1.42 + (n % 3) * 0.08, ramp(f, n * 0.1, n * 0.1 + 0.5)), PALE); shield(92, 262, 0.8, 0.4); shield(232, 258, 0.8, -0.3); for (const [x, y, k] of [[270, 262, 0.9], [318, 274, 0.95], [40, 268, 0.9]]) sheep(x, y, k, x, 0.5 + 0.5 * Math.sin(now * 0.5 + x)); joshua(388, 252, 9, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
