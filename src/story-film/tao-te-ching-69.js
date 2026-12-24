// 《道德经》第 69 章的画面：等人家冲到跟前才拿起长矛的一边；不抢一寸、倒退一尺的尺；散进高草里、只剩虚线的方阵；没人敲、停着一只鸟的大鼓；往两边一让，让敌人冲了个空；用布包起来的矛尖；山头三个、山背后一大片的敌人；滚到悬崖边上的三块玉；点着灯站在一起的人和又喊又跳的人。没有情节，只画经文说的关系。
// 和第 1 到 29、66 到 68 章同一套说法：照着道做事的人 = 金光点，自己这边的人 = 蓝白光点；敌人 = 红光点；看轻别人的人 = 橙色光点；三样宝贝 = 木箱里的三块玉（第 67 章）；死了的 = 一圈虚线；虚线 = 已经没有的（第 14、15 章）。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-66.js';
import { treasures } from './tao-te-ching-67.js';

export const BEATS = [
  { at: '我不敢做主动进攻的一方', set: 'wait', dur: 7.5, p: {} },
  { at: '不敢前进一寸', set: 'ruler', dur: 7.5, p: {} },
  { at: '摆阵却像没有阵可摆', set: 'array', dur: 7.5, p: {} },
  { at: '挥臂却像没有手臂可举', set: 'drum', dur: 7.5, p: {} },
  { at: '迎敌却像没有敌人可打', set: 'miss', dur: 7, p: {} },
  { at: '拿兵器却像没有兵器可拿', set: 'cloth', dur: 7, p: {} },
  { at: '没有比轻视敌人更大的灾祸了', set: 'hill', dur: 8, p: {} },
  { at: '几乎会丢掉我的宝贝', set: 'spill', dur: 7.5, p: {} },
  { at: '心怀悲痛的一方会胜利', set: 'grief', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const GRASS = (() => { const q = seeded(6907), out = []; for (let x = L; x < R; x += 7) out.push([x + q() * 6, 218 + q() * 56, 26 + q() * 26, q() * 6.28]); return out.sort((a, b) => a[1] - b[1]); })();
const RUN = (() => { const q = seeded(6911); return Array.from({ length: 14 }, () => [q() * 60 - 30, q() * 34 - 17, q()]); })();
// 山背后翻过来的敌人：[到哪里 x, 先后]
const HORDE = (() => { const q = seeded(6917); return Array.from({ length: 34 }, (_, n) => [n < 22 ? 226 + q() * 170 : 400 + q() * 380, q(), q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, moon, path, rage, ring, seg, sky, spokes } = K, P = props(K), { jade, casket } = treasures(P);
  const { banner, box, dashed, fade, gone, ground, haze, house, lamp, man, rival, sage, shade, shape, sides, soldier, spear, step, stream, terrace, tufts } = P;
  /** 大鼓，立在木架上，底中在 (x, y) */
  const drum = (x, y, z, c = '#7c3a40') => at(x, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) seg(e * 28, 0, e * 22, -52, CLAY, 1, 3); seg(-34, 0, 34, 0, CLAY, 1, 3); shape([[-24, -74], [24, -74], [31, -50], [24, -26], [-24, -26], [-31, -50]], c, CLAY, 1, 1.7); for (const e of [-1, 1]) { ell(e * 25, -50, 7, 25); fill('#c9b08a'); ink(WARM, 1, 1.5); } for (let n = 0; n < 6; n++) for (const e of [-19, 19]) { ell(e, -70 + n * 8, 1.2, 1.2); fill(`rgb(${GOLD})`); } });
  const mallet = (x, y, rot, a = 1) => at(x, y, rot, () => fade(a, () => { seg(0, 0, 0, 30, CLAY, 1, 2.8); ell(0, 34, 6, 6); fill('#8a4a44'); ink(WARM, 1, 1.3); }));
  const cup = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shape([[-6, -8], [6, -8], [4, 0], [-4, 0]], '#8a5a3c', WARM, 1, 1.2); });
  return {
    // 人家冲到跟前，才从架子上拿起长矛
    wait: ({ s, now, half }) => {
      sky(); hills(200, L, R, 0.8); ground(200); tufts(216, 294, half); for (const [x, y, z] of [[30, 214, 1], [82, 210, 0.85], [-80, 214, 1.2], [-220, 214, 1.2]]) house(x, y, z); const come = ramp(s, 0.2, 4.8), take = ramp(s, 4.8, 6.2);
      for (const y of [226, 244]) seg(28, y, 72, y, CLAY, 1, 2.4); for (const x of [28, 72]) seg(x, 218, x, 262, CLAY, 1, 2.8);
      const M = [[104, 230], [120, 248], [92, 256], [138, 266], [78, 238]]; M.forEach(([x, y], n) => { const X = x + 74 * take, sx = lerp(32 + n * 9, X + 7, take); spear(sx, lerp(262, y + 9, take), 44, lerp(0, 0.2, take), n % 2); man(X, y, 5.8); }); sage(lerp(128, 214, take), 222, 8, now);
      for (let n = 0; n < 12; n++) { const r = (n / 4) | 0, x = lerp(430, 272, come) + r * 30 + (n % 2) * 8; soldier(x, 216 + (n % 4) * 16 + step(now, n, come < 1 ? 1 : 0), RED, { h: 40, rot: -0.4 }); if (come > 0 && come < 1) seg(x + 10, 216 + (n % 4) * 16, x + 20, 216 + (n % 4) * 16, RED, 0.6, 1.2); }
    },
    // 一寸也不往前，倒退一尺
    ruler: ({ s, now, half }) => {
      sky(); hills(190, L, R, 0.8); ground(190); tufts(206, 236, half, 0.25); const back = ramp(s, 2.4, 6), x0 = 98, x1 = 258, inch = 16, adv = ramp(s, 0.2, 6);
      // 斜放在地上的一把木尺：十格一样的颜色，一头钻了孔、穿着绳子
      at(178, 264, -0.1, () => { box(-92, -6, 186, 12, '#6d5638', STRAW, 1, 1.4); for (let n = 0; n <= 10; n++) seg(-80 + n * inch, -6, -80 + n * inch, n % 5 ? 0 : 6, STRAW, 0.95, 1.3); ell(87, 0, 2, 2); fill('#0e1730'); ink(STRAW, 0.9, 1); g.beginPath(); g.moveTo(88, 0); g.bezierCurveTo(100, -8, 112, 2, 104, 8); g.bezierCurveTo(98, 12, 94, 6, 88, 1); ink(RED, 0.9, 1.3); });
      const X = x1 - (x1 - x0) * back; if (back > 0.03) { dashed(() => { ring(x1, 218, 8, GOLD, 0.9, 1.4); seg(x1 - 10, 218, X + 13, 218, GOLD, 0.7, 1.3); }, [3, 3]); for (let n = 0; n < 9; n++) { const fx = x1 - 14 - n * 16; if (fx > X + 8) P.foot(fx, 236 + (n % 2 ? 3 : -3), 0.72, 0, 0.9); } }
      for (const [dx, dy] of [[-34, -6], [-58, 8], [-82, -4], [-106, 6]]) man(X + dx, 214 + dy + step(now, dx, back > 0 && back < 1 ? 1 : 0), 5.6); sage(X, 218 + step(now, 0, back > 0 && back < 1 ? 1 : 0), 8, now);
      for (let n = 0; n < 9; n++) soldier(lerp(352, 312, adv) + (n % 3) * 26 + ((n / 3) | 0) * 6, 206 + ((n / 3) | 0) * 15 + step(now, n, adv < 1 ? 1 : 0), RED, { h: 40, rot: -0.35 });
    },
    // 方阵散进高草里
    array: ({ s, now, half }) => {
      sky(); moon(330, 36, 1); hills(196, L, R, 0.9); ground(196); const k = (n) => ramp(s, 1.6 + (n % 5) * 0.4, 4.6 + (n % 5) * 0.4), grow = ramp(s, 0, 0.1); dashed(() => { g.beginPath(); g.rect(122, 194, 156, 74); ink(LAMP, 0.9 * ramp(s, 1.8, 3), 1.7); }, [6, 5]);
      const row = (y0, y1) => { for (const [x, y, h, t] of GRASS) { if (y < y0 || y >= y1 || Math.abs(x - 200) > half + 12 || (x > 116 && x < 284)) continue; const w = Math.sin(now * 1.1 + t) * 3; for (const d of [-0.32, 0, 0.3]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 6, y - h * 0.6, x + d * h + w, y - h * (1 - Math.abs(d) * 0.4)); ink(LEAF, 0.75 * grow, 1.3); } } };
      const T = [[-1, 34], [1, 40], [-1, 74], [1, 80], [-1, 104], [1, 112]]; row(0, 232); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const n = r * 6 + c, u = k(n * 7 + 3), [e, d] = T[(n * 5 + r) % 6], x = lerp(138 + c * 25, e < 0 ? 104 - d * 0.8 : 296 + d * 0.8, u), y = lerp(206 + r * 17, 224 + ((n * 13) % 40), u); soldier(x, y + step(now, n, u > 0 && u < 1 ? 1 : 0), LAMP, { h: 32, rot: 0.03, a: 1 - 0.68 * u, arm: 1 - 0.8 * u, r: 5 }); } row(232, 400);
    },
    // 对岸的鼓在敲，这边的鼓槌挂着，鸟停了上来
    drum: ({ s, now, half }) => {
      sky(); hills(186, L, R, 0.8); ground(186); tufts(204, 294, half); stream((y) => 226 - (y - 186) * 0.2, (y) => 252 + (y - 186) * 0.15, 186, 330, now); shade(118, 254, 66, 7); drum(118, 254, 1.45);
      for (const y of [150]) { seg(188, 254, 188, y, CLAY, 1, 3); seg(170, y, 200, y, CLAY, 1, 3); } mallet(180, 152, Math.sin(now * 1.3) * 0.07); sage(46, 240, 8, now); for (const [x, y] of [[24, 256], [66, 262], [-40, 248], [-90, 254]]) man(x, y, 5.4);
      drum(324, 220, 0.72, '#8e3f4c'); const hit = Math.abs(Math.sin(now * 5)); at(290, 190, 0, () => mallet(0, 0, lerp(-2.3, -1.1, hit))); haze(290, 192, 24, 0.6, RED); K.light(288, 192, 5.6, RED, 1); for (let n = 0; n < 6; n++) man(306 + n * 19, 236 + (n % 2) * 14 - hit * 3, 5, 1, RED); for (let n = 0; n < 4; n++) { const u = (now * 0.8 + n / 4) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(324, 184, 30 + u * 42, e - 0.5, e + 0.5); ink(RED, 0.85 * (1 - u), 1.8); } }
      const f = ramp(s, 2.2, 5.2), bx = lerp(330, 112, f), by = lerp(30, 138, f) - Math.sin(Math.PI * f) * 26; if (f < 1) P.bird(bx, by, 0.62, now * 13, -1); else at(114, 147, 0, () => { for (const d of [-3, 2]) seg(d, -7, d, 0, STRAW, 1, 1.4); g.beginPath(); g.moveTo(24, -4); g.lineTo(10, -14); g.quadraticCurveTo(-2, -24, -12, -22); g.quadraticCurveTo(-20, -22, -19, -14); g.quadraticCurveTo(-14, -4, 2, -5); g.quadraticCurveTo(12, -6, 24, -4); g.closePath(); fill('#46568a'); ink(LAMP, 1, 1.5); shape([[-19, -18], [-26, -16], [-19, -14]], '#e8c46c', WARM, 1, 0.8); ell(-15, -18, 1.2, 1.2); fill('#0b1020'); g.beginPath(); g.moveTo(-6, -17); g.quadraticCurveTo(6, -14, 14, -8); ink(LAMP, 0.7, 1.1); });
    },
    // 往两边一让，敌人冲了个空
    miss: ({ s, now, half }) => {
      sky(); moon(66, 34, 1); hills(176, L, R, 0.9); ground(176); tufts(190, 294, half); const part = ramp(s, 0.8, 2.6), go = ramp(s, 0.4, 5.6), X = lerp(372, 66, go); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = 136 + (n >> 1) * 32, y = 232 + e * lerp(5 + (n % 3) * 4, 41, part) + (e > 0 ? 4 : 0); if (n === 5) sage(x, y, 8, now); else soldier(x, y, LAMP, { h: 30, rot: 0.1, r: 5.6 }); }
      for (const e of [-1, 1]) dashed(() => { g.beginPath(); g.moveTo(112, 232 + e * 26); g.lineTo(326, 232 + e * 26); ink(PALE, 0.55 * part, 1.2); }, [5, 6]);
      RUN.forEach(([dx, dy, o], n) => { const x = X + dx * 0.9 + n * 5 - 30, y = 232 + dy * 0.8; spear(x + 8, y + 3, 34, -1.45, n % 2); man(x, y + step(now, n, go < 1 ? 1 : 0), 5.4, 1, RED); if (go > 0 && go < 1) seg(x + 14, y, x + 26, y, RED, 0.6, 1.3); });
    },
    // 矛尖用布包起来，朝着地
    cloth: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.8); ground(206); tufts(236, 296, half); sides(214); shade(200, 262, 150, 8); haze(200, 220, 150, 0.25);
      for (let n = 0; n < 5; n++) { const x = 64 + n * 68, w = ramp(s, 0.6 + n * 0.3, 1.8 + n * 0.3), t = ramp(s, 2.4 + n * 0.3, 4.6 + n * 0.3), px = x + 14, py = 196; at(px, py, lerp(0.05, Math.PI + 0.06, t), () => { g.scale(1.5, 1.5); spear(0, 34, 58, 0, 0, 1); if (w > 0.02) { g.save(); g.globalAlpha = w; path([[-3, -16], [-5.4, -27], [-1.6, -40], [1.6, -40], [5.4, -27], [3, -16]]); g.closePath(); fill('#a89c7c'); ink('246,236,206', 1, 1.1); for (let m = 0; m < 5; m++) seg(-4.4 + (m > 2 ? (m - 2) * 1.2 : 0), -20 - m * 4, 4.4 - (m > 2 ? (m - 2) * 1.2 : 0), -23 - m * 4, '96,84,60', 1, 1); for (const y of [-18, -30]) seg(-5, y, 5, y, RED, 1, 1.8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, -18); g.quadraticCurveTo(e * 6, -16, e * 7 + Math.sin(now * 2 + n) * 1.5, -9); ink(RED, 1, 1.6); } g.restore(); } }); if (n === 2) sage(x - 4, 208, 9, now); else man(x - 4, 212, 6.6); }
    },
    // 山头只有三个，山背后全是
    hill: ({ s, now, half }) => {
      sky(); moon(300, 30, 1); hills(204, L, R, 0.7); ground(212); tufts(236, 294, half); const H = (x) => 212 - 92 * Math.exp(-(((x - 318) / 74) ** 2)) - (x > 390 ? 46 * cl((x - 390) / 120) : 0), pour = (d) => ramp(s, 2.8 + d * 2.4, 5.6 + d * 2.4);
      HORDE.forEach(([x, d, o], n) => { const t = pour(d); if (t > 0 && t < 0.45) { const y = H(x) + 14 - 34 * t; soldier(x, y, RED, { h: 34, rot: -0.12, kind: n % 2 }); } }); { const pts = []; for (let x = 150; x <= R; x += 6) pts.push([x, H(x)]); path([...pts, [R, 214], [150, 214]]); g.closePath(); fill('#24305a'); path(pts); ink(LAMP, 1, 1.7); for (let n = 0; n < 22; n++) { const x = 236 + n * 26, y = H(x) + 16 + (n % 3) * 14; if (y < 200) seg(x, y, x - 8, y + 16, PALE, 0.28, 0.9); } }
      haze(330, 130, 130, 0.35 * ramp(s, 3, 6), RED); HORDE.forEach(([x, d, o], n) => { const t = pour(d); if (t < 0.45) return; const X = x - 46 * (t - 0.45), y = H(X) - 6 + 66 * (t - 0.45) * o; soldier(X, y + step(now, n, t < 1 ? 1 : 0), RED, { h: 34, rot: -0.3, kind: n % 2, r: 5 }); }); for (const x of [298, 320, 342]) soldier(x, H(x) - 6, RED, { h: 34, rot: 0.03 });
      terrace(92, 244, 1.05, now); rival(92, 176, 7.5); const sip = Math.max(0, Math.sin(now * 1.6)); cup(108, 184 - 7 * sip, 1.1); P.pot(66, 188, 16, 0, CLAY); P.gaze(92, 176, -0.25, 170, 0.5 * (1 - ramp(s, 2.4, 3.4)), HOT, 0.12);
    },
    // 车跑得太急，三块玉滚到悬崖边
    spill: ({ s, now, half }) => {
      sky(); hills(196, L, 290, 0.8); const E = [[L, 208], [286, 208], [296, 216], [286, 244], [294, 270], [282, 320]]; path([...E, [282, 500], [L, 500]]); g.closePath(); fill('#1a2546'); path(E); ink(PALE, 1, 1.7); for (let n = 0; n < 34; n++) { const x = 274 - ((n * 67) % 690), y = 222 + ((n * 31) % 62); seg(x, y, x - 7, y + 14, PALE, 0.25, 0.9); } for (let n = 0; n < 6; n++) seg(306 + n * 30, 276 + (n % 3) * 6, 330 + n * 30, 276 + (n % 3) * 6, PALE, 0.3, 1);
      const run = ramp(s, 0, 2.6), hit = ramp(s, 2.4, 3.2), X = lerp(-40, 96, run) + 4 * hit, z = 1.05, wob = run < 1 ? Math.sin(now * 14) * 0.02 : 0; shape([[104, 208], [110, 198], [122, 196], [130, 208]], '#4a5684', LAMP, 1, 1.4); // 路上的石头
      horse(X + 66 * z, 203, z * 0.72, run < 1 ? now * 9 + 1.1 : 1.1, 1, ['#1c2947', PALE, '226,104,80']); horse(X + 58 * z, 208, z * 0.74, run < 1 ? now * 9 : 0.4);
      at(X, 208 - 10 * hit, wob + 0.3 * hit, () => { g.scale(z, z); seg(8, -20, 62, -27, GOLD, 1, 2); path([[-27, -20], [19, -20], [21, -30], [-25, -30]]); g.closePath(); fill('#4a3f58'); ink(GOLD, 1, 1.5); at(-2, -30, 0.55 * hit, () => casket(0, 0, 0.4, [1, 1, 1].map((v) => v * (hit > 0.3 ? 0 : 1)))); ell(0, -14, 14, 14); fill('rgba(17,24,48,0.6)'); spokes(0, -14, 14, run < 1 ? now * 8 : 0.3, GOLD, 1); }); rival(X - 30, 168 - 8 * hit, 7);
      if (hit > 0.3) [[232, 0], [258, 1], [289, 2]].forEach(([tx, n]) => { const u = ramp(s, 2.7 + n * 0.12, 5 + n * 0.6), x = lerp(X + 14, tx, u), y = 196 - Math.sin(Math.PI * cl(u * 2)) * 44 * (u < 0.5 ? 1 : 0) - Math.sin(Math.PI * cl(u * 2 - 1)) * 10 - (n === 2 ? 1 : 0); at(x + (n === 2 && u >= 1 ? Math.sin(now * 2.2) * 1.8 : 0), lerp(160, y, cl(u * 3)), 0, () => jade(0, 0, 12, n)); });
      if (s > 5) for (let n = 0; n < 4; n++) { const u = (now * 0.7 + n / 4) % 1; ell(292 + n * 3, 220 + u * u * 70, 2, 1.6); fill(`rgba(${PALE},${1 - u})`); }
    },
    // 难过的一边紧紧站在一起，吵闹的一边一碰就散
    grief: ({ s, now, half }) => {
      sky(); hills(192, L, R, 0.8); ground(192); tufts(210, 294, half); const go = ramp(s, 2.6, 5.2), break1 = ramp(s, 4.8, 8), loud = 1 - break1;
      for (const [x, y] of [[24, 218], [48, 232], [22, 248], [-60, 230], [-100, 246]]) { haze(x, y, 20, 0.25, LAMP); gone(x, y, 7, 0.95, LAMP); }
      const X = lerp(84, 170, go); haze(X + 10, 238, 90, 0.35 * ramp(s, 0.4, 2.2), WARM); for (let n = 0; n < 10; n++) { const x = X + (n % 3) * 19 - (((n / 3) | 0) % 2) * 8, y = 210 + ((n / 3) | 0) * 15; if (n === 7) sage(x, y, 8, now); else soldier(x, y, LAMP, { h: 36, rot: 0.12, r: 5.4 }); } for (const [dx, y] of [[-22, 222], [-22, 262], [56, 264]]) lamp(X + dx, y + 8, 0.62, now, ramp(s, 0.3, 1.8));
      for (let n = 0; n < 12; n++) { const r = (n / 4) | 0, hop = Math.abs(Math.sin(now * 6 + n * 1.3)) * 8 * loud, sx = [70, 124, 96, 150][n % 4] + r * 24, x = lerp(276, 250, go) + r * 26 + (n % 2) * 9 + sx * break1, y = 212 + (n % 4) * 16 + ((n * 7) % 5 - 2) * 9 * break1; soldier(x, y - hop, RED, { h: 38, rot: lerp(-0.2, 0.9, break1), kind: n % 2, a: 1 - 0.4 * break1 }); if (n % 4 === 1) rage(x, y - hop, 0.8 * loud); }
      at(302 + 20 * break1, 262, 1.45 * break1, () => banner(0, 0, 74, now)); for (const [x, y, r] of [[262, 236, 1.4], [284, 252, 1.7]]) spear(x, y, 36, r, 0, ramp(break1, 0.3, 0.7)); for (let n = 0; n < 4; n++) { const u = (now * 0.6 + n / 4) % 1; g.beginPath(); g.arc(290, 232, 24 + u * 70, Math.PI * 0.88, Math.PI * 1.12); ink(RED, 0.8 * loud * Math.sin(Math.PI * u), 1.8); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
