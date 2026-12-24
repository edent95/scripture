// 《道德经》第 40 章的画面：流进海里又变成云、变成雨回到山上的水；落下去、从地底下绕回来的太阳；顶开石头的嫩芽；托起重船的水；从一颗种子里长出来的大树和许多东西；最后一样样收回去，种子也收回去，只剩没有边的金光，再从里面冒出一颗种子。没有情节，只画经文说的关系。
// 和第 1 到 39 章同一套说法：看得见的东西（有）= 蓝白线，看不见的（无、道）= 没有边的金光（第 1、2、11 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；虚线 = 已经走过的、已经没有的（第 14、15 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, LEAF, SOIL, WARM, daoProps } from './tao-te-ching-36.js';

export const BEATS = [
  { at: '往回走，', set: 'water', dur: 8, p: {} },
  { at: '的运动方式', set: 'sun', dur: 8, p: {} },
  { at: '柔弱，', set: 'shoot', dur: 8, p: {} },
  { at: '是道发挥作用的方式', set: 'boat', dur: 8, p: {} },
  { at: '天下万物从「有」生出来', set: 'seed', dur: 8, p: { next: 0 } },
  { at: '「有」从「无」生出来', set: 'seed', dur: 8, p: { next: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const CLODS = (() => { const q = seeded(4001); return Array.from({ length: 200 }, () => [L + q() * (R - L), q(), 1.4 + q() * 2.4]); })();
const HILL = [[L, 70], [-300, 40], [-180, 66], [-70, 36], [10, 52], [66, 44], [104, 74], [140, 112], [176, 148], [212, 176], [236, 190]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, bird, fish, ox, calm, cliff, stream } = daoProps(K);
  const cloud = (x, y, z, a) => at(x, y, 0, () => { if (a <= 0.01) return; g.save(); g.globalAlpha *= a; g.scale(z, z); g.beginPath(); g.moveTo(-46, 12); g.bezierCurveTo(-66, 10, -62, -14, -40, -12); g.bezierCurveTo(-36, -34, -8, -36, 0, -20); g.bezierCurveTo(12, -34, 40, -26, 36, -8); g.bezierCurveTo(60, -8, 60, 12, 42, 12); g.closePath(); fill('#5b6f9e'); ink(LAMP, 1, 1.6); for (const [cx, cy, r] of [[-26, -2, 11], [2, -6, 13], [28, 2, 9]]) { g.beginPath(); g.arc(cx, cy, r, 3.4, 5.8); ink(LAMP, 0.55, 1); } g.restore(); });
  const clods = (H, half) => { for (const [x, v, r] of CLODS) if (Math.abs(x - 200) < half + 10) { ell(x, H + 10 + v * 124, r * 1.3, r * 0.8); ink(CLAY, 0.4, 0.9); } };

  return {
    // 山上的水流进海里，变成云飘回山上，又落成雨
    water({ s, now, half }) {
      const Y = 196; sky(); hills(Y - 6, L, R, 0.6); calm(Y, now, half); const flow = ramp(s, 0.2, 2.6), rise = ramp(s, 2.4, 4), back = ramp(s, 3.8, 6.2), rain = ramp(s, 6, 7);
      path([...HILL, [262, 214], [240, 236], [200, 300], [200, 700], [L, 700]]); g.closePath(); fill('#1f2d56'); path([...HILL, [262, 214], [240, 236], [200, 300]]); ink(LAMP, 0.95, 1.6); for (let n = 0; n < 36; n++) { const x = L + n * 17; seg(x, 84 + (n % 4) * 16 + Math.max(0, x - 80) * 0.9, x - 8, 112 + (n % 4) * 16 + Math.max(0, x - 80) * 0.9, PALE, 0.22, 0.8); }
      for (const [x, y, z] of [[20, 66, 0.6], [92, 92, 0.56], [-60, 56, 0.8], [-190, 84, 0.9]]) bush(x, y, z); house(150, 150, 0.55);
      const run = [[62, 52], [70, 78], [92, 100], [104, 128], [132, 156], [160, 180], [196, 194], [238, 204], [270, 212]], pts = []; for (let n = 0; n < run.length - 1; n++) for (let u = 0; u < 1; u += 0.25) pts.push([lerp(run[n][0], run[n + 1][0], u) + Math.sin((n + u) * 2.2) * 3, lerp(run[n][1], run[n + 1][1], u)]); stream(pts, 8, now, flow); haze(62, 60, 40, 0.6 * (0.4 + 0.6 * rain));
      // 水气从海面上升
      for (let n = 0; n < 9; n++) { const x = 276 + n * 12, k = rise * (1 - 0.45 * rain), q = []; for (let u = 0; u <= 1; u += 0.1) q.push([x + Math.sin(u * 6 + now * 1.5 + n) * 5, 200 - u * 104 * rise]); path(q); ink(LAMP, 0.6 * k, 1.5); }
      const cx = lerp(326, 62, back); cloud(cx, lerp(74, 8, back) + 20, 1.15, ramp(s, 2.8, 4.4)); cloud(cx + 58, lerp(66, 16, back) + 14, 0.72, ramp(s, 3.2, 4.6) * 0.9); if (back > 0.05) dashed(() => { g.beginPath(); for (let u = 0; u <= back + 0.001; u += 0.04) g.lineTo(lerp(326, 62, u), lerp(94, 28, u) - Math.sin(u * Math.PI) * 14); ink(GOLD, 0.75, 1.8); }, [4, 7]);
      if (rain > 0) for (let n = 0; n < 22; n++) { const t = (now * 1.1 + n * 0.37) % 1, x = 18 + ((n * 37) % 96), y = 42 + t * 40; seg(x, y, x - 3, y + 10, LAMP, 0.95 * rain * Math.sin(Math.PI * t), 1.5); }
    },
    // 太阳从东边升起，西边落下，从地底下绕回东边
    sun({ s, now, half }) {
      const H = 158, u = ease(cl((s - 0.2) / 7.2)), t = Math.PI - u * TAU, X = 200 + Math.cos(t) * 142, Y = H - Math.sin(t) * (Math.sin(t) > 0 ? 112 : 88), day = cl(Math.sin(t) * 1.6 + 0.25); sky(1 - 0.8 * day); if (day > 0) { const q = g.createLinearGradient(0, -100, 0, H); q.addColorStop(0, `rgba(58,92,150,${0.7 * day})`); q.addColorStop(1, `rgba(190,150,110,${0.62 * day})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + H); }
      hills(H, L, R, 0.8); g.fillStyle = SOIL; g.fillRect(L, H, R - L, 500); clods(H, half); dashed(() => { ell(200, H, 142, 112, 0, Math.PI, TAU); ink(GOLD, 0.4, 1.2); ell(200, H, 142, 88, 0, 0, Math.PI); ink(GOLD, 0.4, 1.2); }, [3, 7]); g.beginPath(); for (let v = 0; v <= u + 0.001; v += 0.01) { const a = Math.PI - v * TAU; g.lineTo(200 + Math.cos(a) * 142, H - Math.sin(a) * (Math.sin(a) > 0 ? 112 : 88)); } ink(GOLD, lerp(0.95, 0.5, ramp(s, 6, 7.6)), lerp(2.2, 1.3, ramp(s, 6, 7.6)));
      haze(X, Y, 64, 0.95, '250,176,92'); ell(X, Y, 15, 15); fill('#ffd98a'); ink(WARM, 1, 1.6); const line = () => seg(L, H, R, H, LAMP, 1, 1.7); line();
      for (const [x, z] of [[150, 0.72], [250, 0.72], [-60, 1], [-250, 1], [480, 1], [660, 1]]) house(x, H, z, 1 - day); for (const [x, z] of [[116, 0.7], [286, 0.7], [-150, 1.1], [390, 1], [570, 1.1]]) bush(x, H, z); for (const [a, b] of [[186, 163], [204, 176], [220, 268], [174, 134]]) man(lerp(b, a, day), H - 7, 4.8);
    },
    // 嫩芽软软的，慢慢顶开了压在上面的石头
    shoot({ s, now, half }) {
      const H = 176, k = ramp(s, 0.4, 5.6), out = ramp(s, 5, 7.4), X = 200; sky(); hills(H, L, R, 0.8); g.fillStyle = SOIL; g.fillRect(L, H, R - L, 500); clods(H, half); seg(L, H, R, H, CLAY, 1, 1.8); for (const [x, n] of [[-300, 0], [-160, 1], [-60, 0], [470, 1], [600, 0], [740, 1]]) (n ? house : bush)(x, H, 1.1); for (let n = 0; n < 40; n++) { const x = L + n * 31; if (Math.abs(x - 200) > 96) for (const d of [-0.5, 0, 0.5]) seg(x, H, x + d * 12, H - 11, LEAF, 0.6, 1.1); }
      haze(X, 232, 70, 0.75); const top = lerp(222, 164, k) - 58 * out; for (const [e, dx, dy] of [[-1, 34, 40], [1, 36, 38], [-1, 12, 50], [1, 14, 52]]) { g.beginPath(); g.moveTo(X, 238); g.quadraticCurveTo(X + e * dx * 0.6, 246, X + e * dx * lerp(0.4, 1, k), 238 + dy * lerp(0.4, 1, k)); ink(LEAF, 0.9, 1.8); }
      // 石头被慢慢抬歪，裂成两半，往两边倒
      const lift = k * 10, part = out; for (const e of [-1, 1]) at(X + e * (24 * part + 0.5), H - lift * (1 - part), e * 0.34 * part + (Math.sin(now * 9) * 0.006) * k * (1 - part), () => { const q = e < 0 ? [[0, 0], [-74, 0], [-84, -20], [-66, -48], [-26, -60], [0, -56], [7, -34], [-4, -16]] : [[0, 0], [78, 0], [86, -24], [62, -50], [22, -60], [0, -56], [7, -34], [-4, -16]]; path(q); g.closePath(); fill('#4d5675'); ink('206,214,236', 1, 1.8); for (const [a, b, c, d] of [[-60, -14, -44, -34], [-40, -10, -30, -22], [36, -14, 48, -36], [54, -10, 66, -22]]) if (a * e > 0) seg(a, b, c, d, '206,214,236', 0.45, 1); }); if (k > 0.3 && part < 0.05) { path([[X - 4, H - lift - 16], [X + 7, H - lift - 34], [X, H - lift - 56]].slice(0, k > 0.8 ? 3 : 2)); ink('8,12,24', 1, 3); }
      const sway = Math.sin(now * 1.4) * 3 * out, stem = () => { g.beginPath(); g.moveTo(X, 236); g.quadraticCurveTo(X + 5, (236 + top) / 2, X + sway, top); }; stem(); ink('66,110,86', 1, 7); stem(); ink('178,226,150', 1, 4); ell(X, 238, 8, 6); fill('#8a6b3c'); ink(WARM, 1, 1.4); const l = lerp(5, 27, out); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X + sway, top + 2); g.quadraticCurveTo(X + sway + e * l * 0.6, top - l * 0.8, X + sway + e * l * 1.3, top - l * 0.3); g.quadraticCurveTo(X + sway + e * l * 0.7, top + l * 0.3, X + sway, top + 2); fill('#3f7f62'); ink('178,226,150', 1, 1.5); } haze(X, top, 40, 0.5 * out);
    },
    // 一船大石头，搁在干地上谁也推不动；水涨上来，轻轻就把它托起来了
    boat({ s, now, half }) {
      const B = 236, up = ramp(s, 2, 5.4), go = ramp(s, 5.2, 7.8), W = lerp(262, 199, up), push = 1 - ramp(s, 1.6, 2.4); sky(); hills(166, L, R, 0.9); g.fillStyle = '#111a33'; g.fillRect(L, 166, R - L, 400); path([[L, 182], [-60, 184], [10, 196], [48, 226], [84, B + 4], [320, B + 4], [358, 224], [400, 194], [480, 184], [R, 182], [R, 700], [L, 700]]); g.closePath(); fill(SOIL); ink(CLAY, 1, 1.7); for (const [x, z] of [[-60, 1], [-210, 1.1], [500, 1], [660, 1.1]]) house(x, 186, z);
      const bx = lerp(190, 214, go), by = Math.min(B - 1, W + 15) + (up > 0.3 ? Math.sin(now * 1.5) * 1.6 : 0), tilt = up < 0.25 ? 0.045 * (1 - up * 4) : Math.sin(now * 1.1) * 0.012; at(bx, by, tilt, () => { for (const [x, y, r] of [[-46, -26, 17], [-14, -28, 19], [20, -27, 18], [50, -26, 15], [-30, -48, 16], [3, -52, 18], [34, -47, 15]]) { const q = [[-1, 0.42], [-0.86, -0.3], [-0.4, -0.76], [0.28, -0.8], [0.84, -0.34], [1, 0.4], [0.5, 0.7], [-0.55, 0.7]].map(([u, v]) => [x + u * r, y + v * r]); shape(q, '#4d5675', '206,214,236', 1, 1.5); path([q[2], [x, y - 2], q[4]]); ink('206,214,236', 0.45, 0.9); } g.beginPath(); g.moveTo(-100, -34); g.quadraticCurveTo(-78, 0, -48, 1); g.lineTo(54, 1); g.quadraticCurveTo(84, -2, 104, -34); g.quadraticCurveTo(0, -12, -100, -34); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 2); for (const d of [0, 7]) { g.beginPath(); g.moveTo(-86 + d * 2, -20 + d); g.quadraticCurveTo(0, -5 + d, 90 - d * 2, -20 + d); ink(CLAY, 0.5, 1); } });
      if (W < B + 3) { const edge = (P) => { const [a, b] = W > 226 ? [P[0], P[1]] : [P[1], P[2]]; return lerp(a[0], b[0], cl((a[1] - W) / (a[1] - b[1]))); }, x0 = edge([[84, 240], [48, 226], [10, 196]]), x1 = edge([[320, 240], [358, 224], [400, 194]]); g.save(); path([[x0, W], [x1, W], ...(W < 225 ? [[358, 224]] : []), [320, B + 4], [84, B + 4], ...(W < 225 ? [[48, 226]] : [])]); g.closePath(); const q = g.createLinearGradient(0, W, 0, B); q.addColorStop(0, 'rgba(96,150,220,0.62)'); q.addColorStop(1, 'rgba(40,84,150,0.72)'); g.fillStyle = q; g.fill(); g.clip(); for (let n = 0; n < 8; n++) { const y = W + 5 + n * 8, x = 30 + ((n * 83 + now * 14) % 330); seg(x, y, x + 24, y, LAMP, 0.6, 1); } haze(200, B, 120, 0.4 * up, GOLD, 1.3); g.restore(); path([[x0, W], [x1, W]]); ink('240,247,255', 1, 1.8); }
      for (let n = 0; n < 4; n++) { const a = lerp(0, 1, ramp(s, 1.8, 3)), h = Math.sin(now * 13 + n) * 2 * push; const jump = Math.sin(a * Math.PI) * 26; man(lerp(72 - n * 11 + h, bx + [-86, -73, 78, 91][n], a), lerp(218 - n * 9, by - [38, 34, 34, 38][n], a) - jump, 6); }
    },
    // 一颗种子长成树，树上有果子、有鸟窝，树下有人家；next：一样样收回去，种子也收回去，只剩金光，再冒出一颗种子
    seed({ s, now, B, half }) {
      const n = B.p.next, X = 200, H = 188, back = (a, b) => (n ? 1 - ramp(s, a, b) : 1), grow = (n ? 1 : ramp(s, 0.6, 4)) * back(1, 3), rest = (n ? 1 : ramp(s, 3.6, 6.2)) * back(0.1, 1.6), land = back(2.8, 4.2), gone = n ? ramp(s, 2.6, 4.6) : 0, born = n ? ramp(s, 6, 7.6) : 0; sky(1 - 0.92 * gone);
      if (gone > 0) { g.fillStyle = `rgba(7,11,26,${0.75 * gone})`; g.fillRect(L, -400, R - L, 1100); }
      if (land > 0.01) { g.save(); g.globalAlpha = land; hills(H, L, R, 0.8); g.fillStyle = SOIL; g.fillRect(L, H, R - L, 500); clods(H, half); seg(L, H, R, H, CLAY, 1, 1.8); g.restore(); }
      if (gone > 0) { haze(X, 150, 330, 0.85 * gone, GOLD, 1.7); haze(X, 150, 150 + 12 * Math.sin(now), 0.4 * gone, GOLD, 1.3); }
      if (rest > 0.01) { g.save(); g.globalAlpha = rest; const z = lerp(0.5, 1, rest); house(56, H, 0.74 * z); house(330, H, 0.8 * z); house(-90, H, 1); house(-250, H, 1.1); house(500, H, 1); house(660, H, 1.1); for (const x of [98, 292, 372, 20, -40, -170, 430, 580]) for (const d of [-0.6, -0.2, 0.2, 0.6]) seg(x, H, x + d * 14, H - 17 * z, LEAF, 0.9, 1.5); ox(284, H, 0.5 * z, 0); bird(120, 52, 0.6 * z, now * 5, -1); bird(300, 40, 0.68 * z, now * 5 + 2, 1); for (const x of [86, 112, 238, 366]) man(x, H - 6, 4.4); g.restore(); }
      if (grow > 0.01) { for (const [e, dx, dy] of [[-1, 60, 34], [1, 64, 32], [-1, 28, 58], [1, 26, 62]]) { g.beginPath(); g.moveTo(X, H); g.quadraticCurveTo(X + e * dx * 0.4, H + 8, X + e * dx * grow, H + 4 + dy * grow); ink(BARK, 0.95, 3.4 * grow + 0.4); } tree(X, H + 2, 1.72 * grow, now); if (rest > 0.2) for (const [x, y] of [[-46, -96], [-18, -122], [16, -108], [44, -118], [58, -92], [-64, -112], [0, -86]]) light(X + x, H + y, 4, GOLD, rest); }
      const seed = (y, a, z = 1) => at(X, y, 0, () => { if (a <= 0.01) return; g.save(); g.globalAlpha *= a; haze(0, 0, 46 * z, 0.9); g.scale(z, z); g.beginPath(); g.moveTo(0, -13); g.bezierCurveTo(12, -8, 13, 8, 0, 13); g.bezierCurveTo(-13, 8, -12, -8, 0, -13); g.closePath(); fill('#a87a3c'); ink(WARM, 1, 1.8); g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(-5, 0, 0, 10); ink('110,74,38', 0.9, 1.1); g.restore(); });
      seed(218, n ? 1 - ramp(s, 3.6, 5) : 1 - 0.3 * grow, n ? lerp(1.2, 0.3, ramp(s, 3.4, 5)) : 1.2); if (n) seed(150, born, lerp(0.3, 1.5, born));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
