// 《道德经》第 66 章的画面：从山上流进同一片大水的小溪；切开来看的山谷，水都到了最低的地方；从高台走下来、站在低处说话的王；让大家先过桥、自己最后走的王；压弯的木板和平平的木板；先把沟搭上木板再让大家过；一筐一筐土堆起来的高处；没有人接的拔河绳子。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：圣人 = 金光点，百姓 = 蓝白光点；想做王的人 = 紫光，高台和伞盖（第 17、30 章）；话 = 金色的珠子（第 17 章）；要争的人 = 橙色光点（第 29、43 章）。
// 第 66 到 71 章共用的布景在 props(K)：第 30、42 章的零件合在一起，再加几样。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, RED, WARM, taoProps as war } from './tao-te-ching-30.js';
import { taoProps as field } from './tao-te-ching-42.js';

/** 第 66 到 71 章共用的布景 */
export const props = (K) => {
  const P = { ...field(K), ...war(K) }, { at, ell, fill, g, ink, light, seg, shape, box, haze } = P;
  const WOOD = '#5b4534';
  /** 木板：左上角在 (x, y)，长 w，绕左端转 rot；bend 中间垂多少 */
  const plank = (x, y, w, rot = 0, bend = 0, h = 6) => at(x, y, rot, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w / 2, bend * 2, w, 0); g.lineTo(w, h); g.quadraticCurveTo(w / 2, h + bend * 2, 0, h); g.closePath(); fill(WOOD); ink(CLAY, 1, 1.4); for (const u of [0.35, 0.68]) { g.beginPath(); g.moveTo(4, h * u); g.quadraticCurveTo(w / 2, h * u + bend * 2, w - 4, h * u); ink(CLAY, 0.4, 0.7); } });
  /** 要争的人、自以为是的人 */
  const rival = (x, y, r = 6.5, a = 1) => { haze(x, y, r * 4.2, 0.45 * a, HOT); light(x, y, r, HOT, a); };
  /** 走路的光点一上一下 */
  const step = (now, n = 0, on = 1) => -Math.abs(Math.sin(now * 5 + n * 1.7)) * 2.4 * on;
  /** 木箱，底中在 (x, y) */
  const chest = (x, y, w = 26, h = 16) => { box(x - w / 2, y - h, w, h, '#4a3a4a', CLAY, 1, 1.3); seg(x - w / 2, y - h * 0.66, x + w / 2, y - h * 0.66, CLAY, 0.8, 1); for (const e of [-0.3, 0.3]) seg(x + w * e, y - h, x + w * e, y, GOLD, 0.8, 1.2); };
  /** 剖开的土：y 以下 */
  const earth = (y) => { const q = g.createLinearGradient(0, y, 0, y + 110); q.addColorStop(0, '#2b2734'); q.addColorStop(1, '#151423'); g.fillStyle = q; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, CLAY, 0.9, 1.5); };
  /** 倒了的、没了的光：一圈虚线 */
  const gone = (x, y, r = 7, a = 1, c = HOT) => P.dashed(() => P.ring(x, y, r, c, a, 1.4), [3, 3]);
  /** 井：矮矮的石头井口，两根树杈架一根横木，用绳子吊陶罐打水。up 罐子拉上来多少 */
  const well = (x, y, up) => {
    for (const e of [-1, 1]) { seg(x + e * 44, y - 2, x + e * 40, y - 84, CLAY, 1, 4); seg(x + e * 40, y - 84, x + e * 34, y - 96, CLAY, 1, 3); seg(x + e * 40, y - 84, x + e * 48, y - 95, CLAY, 1, 3); } seg(x - 50, y - 87, x + 50, y - 87, CLAY, 1, 4.4); ell(x, y - 14, 34, 10); fill('#0a1124'); const by = y - 4 - up * 26; seg(x, y - 87, x, by - 26, '222,190,120', 1, 1.8);
    for (let n = 1; n < 7; n++) { const t = Math.PI + Math.PI * (n / 7); ell(x + Math.cos(t) * 38, y - 15 + Math.sin(t) * 11, 7, 4); fill('#2a3560'); ink(LAMP, 0.8, 1); }
    g.save(); g.beginPath(); g.rect(x - 34, -400, 68, 400 + y - 8); g.clip(); P.pot(x, by, 28, 0, CLAY); g.restore(); for (let n = 0; n < 9; n++) { const t = Math.PI * (n / 8), sx = x + Math.cos(t) * 38, sy = y - 12 + Math.sin(t) * 13; shape([[sx - 9, sy + 6], [sx - 8, sy - 4], [sx - 2, sy - 7], [sx + 6, sy - 6], [sx + 9, sy + 1], [sx + 7, sy + 7]], '#33406c', LAMP, 1, 1.2); }
  };
  /** 豆形的小陶灯：矮脚、浅盘、一点小火。底在 (x, y) */
  const lamp = (x, y, z, now, k = 1) => at(x, y, 0, () => { g.scale(z, z); shape([[-9, 0], [9, 0], [3.4, -4], [3, -13], [-3, -13], [-3.4, -4]], '#6b4c3a', CLAY, 1, 1.3); g.beginPath(); g.rect(-14, -19, 28, 6); fill('#7c5a44'); ink(CLAY, 1, 1.4); ell(0, -19, 14, 2.6); fill('#241a18'); ink(CLAY, 1, 1.1); haze(0, -24, 40 * k + 2, 0.75 * k); P.fire(3, -18, 3 + 10 * k, now, 1); });
  return { ...P, well, lamp, plank, rival, step, chest, earth, gone, basket: (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); shape([[-8, -7], [8, -7], [5.5, 0], [-5.5, 0]], '#6a5636', CLAY, 1, 1.1); ell(0, -7, 8, 3.2); fill('#4a3a34'); ink(CLAY, 1, 1); }) };
};

export const BEATS = [
  { at: '江海之所以能成为', set: 'sea', dur: 7, p: {} },
  { at: '善于处在它们下面', set: 'low', dur: 7.5, p: {} },
  { at: '想处在百姓上面', set: 'speak', dur: 7.5, p: {} },
  { at: '想走在百姓前面', set: 'cross', dur: 8, p: {} },
  { at: '百姓不觉得沉重', set: 'board', dur: 7, p: {} },
  { at: '百姓不觉得受害', set: 'ditch', dur: 8, p: {} },
  { at: '乐意推举他', set: 'mound', dur: 8, p: {} },
  { at: '因为他不争', set: 'rope', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

// 小溪：[从山上哪里 x, 到海边哪里 x, 弯的相位, 先后, 宽]
const CREEKS = [[-360, -300, 0, 0.2, 7], [-230, -190, 2, 0.4, 8], [-120, -60, 4, 0.1, 7], [-10, 66, 1, 0.35, 8], [66, 116, 3.4, 0, 6], [134, 160, 5, 0.5, 8], [206, 210, 0.6, 0.15, 10], [268, 252, 2.2, 0.45, 7], [330, 300, 4.4, 0.05, 8], [404, 350, 1.2, 0.3, 7], [520, 470, 3, 0.1, 8], [640, 590, 5.2, 0.4, 7], [760, 710, 2.6, 0.2, 8]];
const creek = ([x0, x1, ph], u) => [lerp(x0, x1, u) + Math.sin(u * 7 + ph) * 13 * (0.35 + 0.65 * u) * Math.sin(Math.PI * Math.min(1, u * 1.15)), lerp(112, 214, u ** 1.15)];
// 切开的山谷：地面的高低
const CUT = [[L, 150], [-300, 120], [-170, 152], [-60, 92], [22, 58], [36, 66], [54, 66], [66, 58], [84, 96], [112, 112], [122, 146], [138, 188], [156, 236], [200, 246], [250, 240], [280, 198], [300, 158], [316, 124], [344, 104], [360, 70], [372, 78], [392, 78], [404, 70], [470, 110], [590, 150], [700, 118], [R, 146]];
const level = (x) => { for (let n = 1; n < CUT.length; n++) if (x <= CUT[n][0]) { const [a, b] = CUT[n - 1], [c, d] = CUT[n]; return lerp(b, d, (x - a) / (c - a)); } return CUT.at(-1)[1]; };
const FOLK = [[276, 196], [300, 208], [324, 194], [348, 206], [296, 188], [366, 194], [332, 212]];
const SOD = (() => { const q = seeded(6607); return Array.from({ length: 46 }, () => [q() * 2 - 1, q()]); })();
const CARRY = (() => { const q = seeded(6611); return Array.from({ length: 18 }, (_, n) => [n % 2 ? 1 : -1, 0.3 + n * 0.34, 236 + q() * 22, 70 + q() * 90]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, seg, sky } = K, P = props(K);
  const { basket, beads, calm, earth, ground, haze, house, king, man, plank, rival, sage, shape, sides, step, stream, terrace, tufts } = P;
  return {
    // 小溪都流进同一片大水
    sea: ({ s, now, half }) => {
      sky(); moon(330, 30, 1); hills(116, L, R, 1); { const q = g.createLinearGradient(0, 112, 0, 214); q.addColorStop(0, '#1c2b4e'); q.addColorStop(1, '#13203e'); g.fillStyle = q; g.fillRect(L, 116, R - L, 400); } tufts(128, 206, half, 0.4);
      for (const [x, y, z] of [[36, 160, 0.5], [92, 146, 0.42], [298, 150, 0.46], [372, 168, 0.56], [-150, 176, 0.7], [560, 172, 0.7]]) house(x, y, z);
      const k = ramp(s, 1.6, 6.4), top = lerp(236, 208, k);
      for (const c of CREEKS) { const u1 = ramp(s, c[3] * 2, 2.4 + c[3] * 2.4), l = [], r = []; if (u1 < 0.02) continue; for (let u = 0; u <= u1 + 0.001; u += 0.04) { const [x, y] = creek(c, u), w = 1 + c[4] * u; l.push([x - w, y]); r.unshift([x + w, y]); } const [ex] = l.at(-1); if (u1 > 0.98) { l.push([ex, 250]); r.unshift([r[0][0], 250]); } path([...l, ...r]); g.closePath(); fill('#3f6fb4'); path(l); ink(LAMP, 0.85, 1); path(r); ink(LAMP, 0.85, 1); for (let n = 0; n < 5; n++) { const u = (now * 0.16 + n / 5) % 1; if (u > u1) continue; const [x, y] = creek(c, u); seg(x - u * 3, y, x + 2 + u * 3, y + 2, '255,255,255', 0.75, 1.2); } }
      calm(top, now, half, 2); haze(200, top + 34, 190, 0.34 * k, GOLD, 1.7);
      for (const c of CREEKS) { const [x] = creek(c, 1), a = ramp(s, 3 + c[3] * 2, 5); for (let n = 0; n < 3; n++) { const e = 10 + n * 11 + ((now * 6) % 11); ell(x, top + 3 + n * 3, e, 3 + n * 2, 0, 0, Math.PI); ink(LAMP, a * 0.6 * (1 - n * 0.28), 1.1); } }
    },
    // 把山切开来看：高处留不住水，低处什么也不做，水都来了
    low: ({ s, now }) => {
      sky(); const k = ramp(s, 1.4, 7), top = lerp(238, 172, k);
      { const pts = []; for (let x = 104; x <= 312; x += 2) if (level(x) > top) pts.push([x, level(x) + 2]); if (pts.length > 2) { path([[pts[0][0], top], [pts.at(-1)[0], top], ...pts.reverse()]); g.closePath(); fill('#3a68ac'); haze(218, top + 26, 74, 0.5 * k, GOLD, 1.3); } }
      path([...CUT, [R, 500], [L, 500]]); g.closePath(); { const q = g.createLinearGradient(0, 60, 0, 280); q.addColorStop(0, '#33365e'); q.addColorStop(1, '#1b1b30'); g.fillStyle = q; g.fill(); } path(CUT); ink(PALE, 1, 1.7);
      g.save(); path([...CUT, [R, 500], [L, 500]]); g.closePath(); g.clip(); for (let n = 0; n < 90; n++) { const x = L + ((n * 137) % (R - L)), y = 74 + ((n * 61) % 210); seg(x, y, x + 9, y + 4, PALE, 0.2, 0.8); } g.restore();
      for (const [a, b] of [[104, 312]]) { const l = []; for (let x = a; x <= b; x += 2) if (level(x) > top) l.push(x); if (l.length) { seg(l[0], top, l.at(-1), top, LAMP, 1, 1.7); for (let n = 0; n < 6; n++) { const x = l[0] + 6 + ((n * 29 + now * 5) % Math.max(8, l.at(-1) - l[0] - 26)), y = top + 7 + (n % 3) * 9; if (level(x) > y + 4 && level(x + 14) > y + 4) seg(x, y, x + 14, y, LAMP, 0.6, 1); } } }
      // 山顶的小水洼：一直往外漏，越来越浅
      const left = 1 - 0.8 * ramp(s, 0.6, 5); for (const [x, y, w] of [[45, 66, 9], [382, 78, 10]]) { path([[x - w - 6 * left, y - 7 * left], [x + w + 6 * left, y - 7 * left], [x + w, y], [x - w, y]]); g.closePath(); fill('#4f86cc'); ink(LAMP, 0.9, 1.1); }
      // 顺着坡往下流的水
      const runs = [[64, 180], [362, 230], [-30, -170], [24, -170], [404, 590]]; runs.forEach(([a, b], r) => { const u1 = ramp(s, 0.3, 2.6), pts = [], N = 60; for (let n = 0; n <= N * u1; n++) { const x = lerp(a, b, n / N), y = level(x) - 2; if (r < 2 && y > top) break; pts.push([x, y]); } if (pts.length < 2) return; path(pts); ink('90,144,212', 1, 5); path(pts); ink(LAMP, 0.7, 1.2); for (let n = 0; n < 7; n++) { const q = pts[Math.floor(((now * 0.24 + n / 7) % 1) * pts.length)]; ell(q[0], q[1] - 1, 3.4, 1.7); fill('rgba(255,255,255,0.95)'); } });
    },
    // 从高台上走下来，站在低处说话
    speak: ({ s, now, half }) => {
      sky(); hills(190, L, R, 0.8); ground(190); tufts(222, 290, half); sides(200); terrace(92, 226, 1, now);
      const u = ramp(s, 0.3, 3.4), v = ramp(u, 0, 0.35), w = ramp(u, 0.35, 1), x = lerp(lerp(92, 134, v), 206, w), y = lerp(lerp(162, 180, v), 254, w);
      path([[232, 232], [252, 212], [390, 206], [460, 212], [490, 232]]); g.closePath(); fill('#24305a'); ink(PALE, 1, 1.4); for (let n = 0; n < 12; n++) seg(252 + n * 19, 214 + (n % 2) * 3, 248 + n * 19, 226, PALE, 0.3, 0.8); // 大家站的土坡
      const on = ramp(s, 3.2, 4.4); FOLK.forEach(([fx, fy], n) => { const c = ramp(s, 3.6 + n * 0.25, 6); man(fx - 14 * c, fy + step(now, n, c * (1 - ramp(s, 5.6, 6))), 5.4, 0.5 + 0.5 * c); });
      king(x, y + step(now, 0, u > 0.02 && u < 0.98 ? 1 : 0), 7.5); if (on > 0) beads(x + 8, y - 6, 288, 200, 22, now, on, 7);
    },
    // 让大家先过桥，自己最后
    cross: ({ s, now, half }) => {
      sky(); moon(66, 34, 1); hills(158, L, R, 0.9); ground(158); tufts(176, 290, half); for (const [x, y, z] of [[318, 182, 0.8], [364, 190, 0.9], [540, 190, 1.1], [-90, 186, 1.1], [680, 190, 1.1]]) house(x, y, z);
      stream((y) => 186 - (y - 158) * 0.24 + Math.sin(y * 0.05) * 6, (y) => 214 + (y - 158) * 0.3 + Math.sin(y * 0.05) * 6, 158, 320, now);
      plank(150, 222, 112, 0, -4, 8); for (const [x, h] of [[158, 28], [184, 34], [228, 34], [254, 28]]) seg(x, 226, x, 226 + h * 0.6, CLAY, 1, 2.6);
      const at0 = (x) => (x > 150 && x < 262 ? 216 - 5 * Math.sin((Math.PI * (x - 150)) / 112) : lerp(216, 232, cl(Math.min(Math.abs(x - 150), Math.abs(x - 262)) / 40)));
      const wait = [[122, 246], [104, 232], [86, 252], [66, 238], [46, 252], [28, 236], [10, 250]];
      wait.forEach(([wx, wy], n) => { const t = ramp(s, 0.1 + n * 0.62, 2.7 + n * 0.62), e = 372 - n * 15, x = lerp(wx, e, t), k = cl(Math.min((x - wx) / 24, (e - x) / 60)); man(x, lerp(t < 0.5 ? wy : 236 + (n % 3) * 9, at0(x), k) + step(now, n, t > 0.01 && t < 0.99 ? 1 : 0), 5.4); });
      const t = ramp(s, 5.6, 7.8), x = lerp(136, 268, t); king(x, t > 0 ? lerp(204, at0(x), cl(t * 5)) : 204, 7.5);
    },
    // 肩膀上的两块木板
    board: ({ s, now, half }) => {
      sky(); hills(222, L, R, 0.8); ground(222); tufts(246, 290, half); sides(230); const k = ramp(s, 0.8, 5), up = ramp(s, 1, 3.6);
      const G = 238, row = (x0, n, y) => { for (let m = 0; m < n; m++) { const q = Math.abs(m - (n - 1) / 2) / ((n - 1) / 2); man(x0 + m * 32, y(q), 5.8); } };
      ell(106, 250, 74, 7); fill('rgba(4,8,20,0.5)'); ell(296, 250, 74, 7); fill('rgba(4,8,20,0.5)');
      const sag = 17 * k + 0.8 * Math.sin(now * 8) * k, yl = 204 + 7 * k; row(42, 5, (q) => yl + 14 + (1 - q * q) * sag); plank(34, yl, 144, 0, sag, 7);
      const load = [[-17, 0], [15, 0], [-1, 0], [-9, 1], [9, 1], [0, 2]]; load.forEach(([dx, f], n) => { const t = ramp(s, 0.5 + n * 0.62, 1.2 + n * 0.62), y = yl + sag * 0.94 - f * 16; if (t > 0) P.fade(t, () => P.sack(106 + dx * 1.7, lerp(y - 40, y, t), 1.05)); }); king(106, yl + sag - 24 - 34 * ramp(s, 1.6, 4), 7.5);
      row(232, 5, () => G - 20 + 0.6 * Math.sin(now * 2)); plank(224, 204, 144, 0, 0, 7);
      sage(lerp(382, 296, up), lerp(236, 194, up) - Math.sin(Math.PI * up) * 24, 7.5, now);
    },
    // 走在前面的人先看见深沟，把木板搭好
    ditch: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.9); for (const [x, y, z] of [[352, 210, 0.8], [394, 212, 0.9], [540, 212, 1.2], [-240, 212, 1.2]]) house(x, y, z);
      earth(210); path([[186, 209], [196, 262], [190, 420], [264, 420], [256, 258], [266, 209]]); g.closePath(); fill('#070b18'); path([[186, 210], [196, 262], [190, 420]]); ink(CLAY, 1, 1.6); path([[266, 210], [256, 258], [264, 420]]); ink(CLAY, 1, 1.6);
      for (let n = 0; n < 60; n++) { const x = L + ((n * 83) % (R - L)), y = 222 + ((n * 37) % 66); if (x < 176 || x > 272) { ell(x, y, 4, 2.2); ink(CLAY, 0.3, 0.8); } }
      const lay = ramp(s, 1.4, 3.4), go = ramp(s, 3.4, 5), sx = lerp(lerp(96, 172, ramp(s, 0.1, 1.3)), 312, go), lift = lerp(-1.25, 0, lay);
      if (s < 1.4) { const x = lerp(70, 172, ramp(s, 0.1, 1.3)); at(x, 202, -1.25, () => plank(0, 0, 108, 0, 0, 7)); } else plank(172, 203, 108, lift, 0, 7);
      const y = 200 + (go > 0 && go < 1 ? -6 : 0) + step(now, 0, go < 1 ? 1 : 0); haze(sx, y, 58, 0.45); sage(sx, y - 4, 7.5, now);
      for (let n = 0; n < 7; n++) { const t = ramp(s, 3.9 + n * 0.34, 6 + n * 0.34), x0 = 78 - n * 23, x = lerp(x0, 292 - n * 22 + (n > 3 ? -8 : 0), t); man(lerp(x0 - 60 * (1 - ramp(s, 0, 1.6)), x, t > 0 ? 1 : 0), 203 - (x > 170 && x < 284 ? 6 : 0) + step(now, n, t > 0 && t < 1 ? 1 : 0), 5.4); }
    },
    // 一筐一筐土，把他送到高处
    mound: ({ s, now, half }) => {
      sky(); moon(66, 36, 1); hills(218, L, R, 0.8); ground(218); tufts(262, 294, half); sides(226); const k = ramp(s, 1.1, 7.2), h = 8 + 80 * k, w = 40 + 66 * k;
      ell(200, 252, w + 22, 9); fill('rgba(4,8,20,0.5)'); haze(200, 246 - h, 100, 0.3 * k);
      const X = (u) => w * Math.sqrt(1 - u * 0.94), edge = (e) => Array.from({ length: 21 }, (_, n) => { const u = Math.sin((n / 20) * Math.PI / 2); return [200 + e * X(u), 252 - h * u + (n && n < 20 ? Math.sin(n * 2.3 + e) * 1.1 : 0)]; }); path([...edge(-1), ...edge(1).reverse()]); g.closePath(); { const q = g.createLinearGradient(0, 252 - h, 0, 252); q.addColorStop(0, '#6a5244'); q.addColorStop(1, '#3b2f38'); g.fillStyle = q; g.fill(); } ink(CLAY, 1, 1.6);
      for (const [a, v] of SOD) { const u = v * 0.88, x = 200 + a * (X(u) - 9); ell(x, 250 - h * u, 3.4, 1.8); ink(CLAY, 0.55, 0.8); }
      for (const [e, d, y, far] of CARRY) { const t = ramp(s, d, d + 1.5), b = ramp(s, d + 1.7, d + 3.4), hx = 200 + e * (w + 10), x = b > 0 ? lerp(hx, 200 + e * (118 + far * 0.45), b) : lerp(200 + e * (190 + far), hx, t), mov = (t > 0 && t < 1) || (b > 0 && b < 1) ? 1 : 0, yy = lerp(238, y, b > 0 ? b : 1 - t); man(x, yy + step(now, d, mov), 5.4); if (b <= 0) basket(x - e * 12, yy + 5, 1.5); }
      sage(200, 252 - h - 9, 8, now);
    },
    // 没有人接的拔河绳子
    rope: ({ s, now, half }) => {
      sky(); calm(150, now, half); { path([[L, 190], [60, 186], [200, 192], [330, 186], [R, 190], [R, 500], [L, 500]]); g.closePath(); fill('#1a2546'); ink(PALE, 0.9, 1.4); } tufts(204, 294, half);
      const k = ramp(s, 0.5, 2.2), tug = ramp(s, 3, 3.9), fall = ramp(s, 3.6, 4.5), x0 = 116 - 26 * tug - 18 * fall, y0 = 226 + 10 * fall - Math.sin(Math.PI * fall) * 14, ex = lerp(lerp(130, 284, k), 214, ramp(s, 3.2, 4.6)), ey = lerp(226, 242, ramp(k, 0.75, 1)) - Math.sin(Math.PI * k) * 52;
      const slack = lerp(15 * k, 2, tug) * (1 - fall) + 2, pts = []; for (let u = 0; u <= 1.001; u += 0.04) pts.push([lerp(x0 + 5, ex, u), Math.min(246, lerp(y0, ey, u) + slack * 4 * u * (1 - u) + fall * (Math.sin(u * 15) * 5 + 14 * Math.sin(Math.PI * u)))]); path(pts); ink('60,40,34', 1, 6); path(pts); ink('222,190,120', 1, 3.6); for (let n = 1; n < pts.length; n++) seg(pts[n][0] - 1.6, pts[n][1] - 1.8, pts[n][0] + 1.4, pts[n][1] + 1.8, '92,66,42', 0.95, 1);
      seg(208, 212, 196, 276, WARM, 0.75, 2); { const u = 0.5, m = pts[Math.round(u * (pts.length - 1))]; shape([[m[0] - 3, m[1]], [m[0] + 3, m[1]], [m[0] + 7, m[1] + 15], [m[0] - 1, m[1] + 13]], '#a8453f', RED, 1, 1.1); }
      for (const [x, y] of [[62, 208], [92, 204], [128, 206], [250, 206], [286, 200], [330, 204], [356, 212]]) man(x, y, 4.6, 0.8);
      ell(ex, Math.min(246, ey), 3.6, 3); fill('rgb(222,190,120)');
      for (let n = 0; n < 6; n++) { const a = ramp(s, 4.2, 4.6) * (1 - ramp(s, 5, 6.6)); haze(x0 - 14 + n * 7, y0 + 7 - (n % 2) * 4, 12, 0.5 * a, CLAY); }
      if (tug > 0.1 && fall < 0.5) for (const d of [-5, 0, 5]) seg(x0 - 13, y0 + d, x0 - 24, y0 + d, HOT, 0.8, 1.5);
      rival(x0, y0, 7); sage(306, 228, 8.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
