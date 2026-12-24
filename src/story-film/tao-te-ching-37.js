// 《道德经》第 37 章的画面：一片没有边的金光落在光秃秃的地上，不动手，草木、河水、人家却都有了；王松开手里的绳子；桑叶上的蚕结成茧，变成蛾；摆在台上的宝物把人心搅乱，一段原木放下来，乱线就落了；大家各自回家；大浪平下来的海和海中间的一块地。没有情节，只画经文说的关系。
// 和第 1 到 36 章同一套说法：道 = 没有边的金光；说话的「我」= 金光点，别人 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、26、36 章）；心被搅动 = 橙色和缠着的乱线（第 3、12 章）；朴 = 没雕过的原木（第 15、19、28 章）；天下 = 海中间的一块地（第 13、29 章）。
// 这一章自己的说法：硬管 = 王手里拉着的橙色绳子。
import { GOLD, L, LAMP, PALE, R, TAU, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, HOT, JADE, LEAF, WARM, daoProps } from './tao-te-ching-36.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '道（万物的根本）永远无为', set: 'land', dur: 7, p: {} },
  { at: '却没有什么做不成', set: 'land', dur: 8, p: { next: 1 } },
  { at: '诸侯和君王如果能守住它', set: 'court', dur: 8, p: {} },
  { at: '万物就会自己生长变化', set: 'silk', dur: 8, p: {} },
  { at: '有欲望冒出来', set: 'want', dur: 7, p: { next: 0 } },
  { at: '我就用没有名字的朴', set: 'want', dur: 7.5, p: { next: 1 } },
  { at: '也就将没有欲望', set: 'want', dur: 7.5, p: { next: 2 } },
  { at: '天下就会自己安定', set: 'isle', dur: 8, p: { storm: 0 } },
];
const START = { land: { next: 0 }, court: {}, silk: {}, want: { next: 0 }, isle: { storm: 0.9 } };

// 光秃秃的地上后来长出来的：[样子, x, y, 大小, 先后]
const GROW = [['tree', 366, 184, 0.46, 1], ['tree', 38, 190, 0.5, 0.9], ['house', 262, 194, 0.56, 2.1], ['house', 150, 200, 0.62, 1.8], ['tree', 322, 212, 0.86, 0.5], ['tree', 82, 222, 1.05, 0.1], ['tree', -70, 220, 1.1, 0.4], ['tree', 470, 216, 1.1, 0.6], ['house', -180, 214, 1, 1.6], ['house', 580, 214, 1, 1.9], ['tree', -290, 212, 0.9, 0.8], ['tree', 700, 214, 1, 0.9]];
const mid = (v) => 200 + Math.sin(v * 6.5) * 22;
const BLADES = (() => { const q = seeded(3701); return Array.from({ length: 280 }, () => { const v = q(); return [L + q() * (R - L), lerp(176, 288, v), lerp(4, 13, v) * (0.7 + q() * 0.6), q()]; }).filter(([x, y]) => Math.abs(x - mid((y - 160) / 140)) > 14 + (y - 160) * 0.24); })();
const FOLK = [[62, 236], [96, 252], [130, 238], [24, 256], [376, 256], [272, 238], [306, 252], [340, 236], [-30, 246], [-100, 240], [-190, 250], [-280, 242], [430, 246], [500, 240], [590, 250], [680, 242]];
const DOORS = [[34, 0.8], [96, 0.62], [306, 0.62], [366, 0.8], [-90, 1], [-230, 1.1], [500, 1], [640, 1.1]];
const DOOR = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7];

const sets = (K) => {
  const { g, at, ell, fill, foam, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const { rammed } = taoFolk(K);
  const { haze, ground, tufts, dashed, man, sage, house, sides, tree, gaze, rope, log, logRim, king, cliff } = daoProps(K);
  const SILK = '250,250,236', VEIN = '120,100,82';
  /** 一团乱线：拖在光点旁边的地上，大圈小圈绕不清，不绕着光点成圈 */
  const tangle = (x, y, r, a, now, o = 0) => { if (a <= 0.02) return; const e = Math.sin(o * 2.4) > 0 ? 1 : -1; for (const [n, w, dy] of [[5, 1.5, 0.62], [3, 1.15, 0.86]]) { g.beginPath(); for (let u = 0; u <= 1.001; u += 0.02) { const t = u * TAU * n, q = 0.24 + 0.16 * Math.sin(u * 9 + o * 1.7 + n); g.lineTo(x + e * (u * w * 1.25 - 0.32) * r + Math.cos(t + o) * r * q, y + dy * r + Math.sin(u * 5 + o) * r * 0.16 + Math.sin(t + o + now * 0.5) * r * q * 0.72); } ink(HOT, a * 0.9, 1); } };
  /** 摆在高台上的宝物：玉璧、金饼、一捆捆丝绸 */
  const wealth = (x, y, dim) => at(x, y, 0, () => {
    haze(0, -26, 74, 0.7 * (1 - dim)); for (const [w, h, b] of [[92, 12, 0], [74, 12, -12]]) { g.beginPath(); g.rect(-w / 2, b - h, w, h); fill('#33305a'); ink(CLAY, 1, 1.3); }
    g.save(); g.globalAlpha *= 1 - 0.55 * dim; for (const [sx, sy, c] of [[-24, -29, '#8e3f5c'], [-24, -39, '#3f6a96'], [-12, -29, '#3f6a96']]) { g.beginPath(); g.roundRect(sx - 10, sy - 5, 20, 10, 4); fill(c); ink(LAMP, 1, 1); ell(sx + 9, sy, 2.4, 4.6); fill('#cdd8f4'); }
    for (const [cx, cy] of [[8, -27], [19, -27], [30, -27], [13, -32], [25, -32], [19, -37]]) { ell(cx, cy, 7, 3.2); fill('#d9ab4c'); ink(WARM, 1, 1); }
    ell(2, -51, 14, 14); fill('#2b7468'); ink(JADE, 1, 1.6); ell(2, -51, 4.6, 4.6); fill('#0e1730'); ink(JADE, 1, 1.2); ring(2, -51, 10, JADE, 0.6, 0.8); g.restore();
  });
  const leaf = (x, y, z, rot, bite = 0) => at(x, y, rot, () => {
    g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(14, -34, 58, -36, 92, 0); g.bezierCurveTo(58, 32, 14, 30, 0, 0); g.closePath(); fill('#24564f'); ink(LEAF, 1, 1.6); seg(0, 0, 88, 0, LEAF, 0.9, 1.3);
    for (let n = 1; n < 6; n++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(n * 14, 0); g.quadraticCurveTo(n * 14 + 8, e * 10, n * 14 + 13, e * (20 - Math.abs(n - 3) * 5)); ink(LEAF, 0.6, 0.9); }
    for (let n = 0; n < Math.round(4 * bite); n++) { ell(24 + n * 13, -27 + Math.abs(n - 1.5), 8, 8); fill('#13203f'); g.beginPath(); g.arc(24 + n * 13, -27 + Math.abs(n - 1.5), 8, 0.1, Math.PI - 0.1); ink(LEAF, 1, 1.4); }
  });
  const moth = (z, w) => {
    g.scale(z, z); for (const e of [-1, 1]) { g.save(); g.scale(e * w, 1); g.beginPath(); g.moveTo(2, -4); g.bezierCurveTo(14, -34, 44, -42, 58, -30); g.bezierCurveTo(56, -12, 34, 2, 4, 4); g.closePath(); fill('#cbbfa2'); ink(WARM, 1, 1.5); g.beginPath(); g.moveTo(3, 2); g.bezierCurveTo(26, 0, 42, 12, 34, 30); g.bezierCurveTo(20, 34, 6, 20, 3, 8); g.closePath(); fill('#a99c84'); ink(WARM, 1, 1.4); for (const [a, b] of [[44, -31], [48, -23], [38, -12]]) seg(6, -4, a, b, VEIN, 0.8, 0.9); g.beginPath(); g.moveTo(2, -14); g.quadraticCurveTo(10, -28, 20, -30); ink(WARM, 1, 1.4); for (let n = 1; n < 5; n++) seg(2 + n * 4, -14 - n * 4, 6 + n * 4, -12 - n * 3, WARM, 0.9, 0.9); g.restore(); }
    ell(0, 4, 6, 17); fill('#e6dcc2'); ink(WARM, 1, 1.4); for (let n = 0; n < 5; n++) seg(-5, n * 4, 5, n * 4, VEIN, 0.7, 0.9);
  };

  return {
    // 一片金光慢慢铺开，地上还什么都没有；next：没有人动手，该有的都长出来了
    land({ s, now, B, half }) {
      const n = B.p.next, a = n ? 99 : s, t = n ? s : 0, H = 160; sky(); hills(H, L, R, 0.8); ground(H, 0.6, '#141f3e');
      const glow = ramp(a, 0.2, 5); haze(200, 176, 120 + 190 * glow, 0.2 + 0.5 * glow, GOLD, 1.5);
      const side = (e) => Array.from({ length: 21 }, (_, m) => [mid(m / 20) + e * (3 + m * 1.35), H + m * 7]), bed = () => { path([...side(-1), ...side(1).reverse()]); g.closePath(); }, f = ramp(t, 0.6, 3.4);
      bed(); fill('#2a2234'); for (let m = 0; m < 26; m++) { const v = ((m * 0.618) % 1), x = mid(v) + (((m * 7) % 11) - 5) * (0.4 + v * 3); ell(x, H + v * 136, 1.5 + v * 3.4, 1 + v * 1.8); ink(CLAY, 0.5, 0.9); } if (f > 0) { g.save(); bed(); g.clip(); g.fillStyle = '#3568a8'; g.fillRect(100, H, 200, 140 * f); for (let m = 0; m < 26; m++) { const v = (m / 26 + now * 0.05) % 1, x = mid(v) - 14 + ((m * 7) % 24); if (v < f) seg(x, H + v * 140, x + 8, H + v * 140, LAMP, 0.75, 1.1); } g.restore(); } for (const e of [-1, 1]) { path(side(e)); ink(f > 0.4 ? LAMP : PALE, 0.8, 1.2); }
      if (n) { for (const [x, y, h, o] of BLADES) { if (Math.abs(x - 200) > half + 10) continue; const k = ramp(t, 0.6 + o * 2.4, 2.6 + o * 3); if (k > 0) for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h * k + Math.sin(now + x) * 0.8, y - h * k * (1.1 - Math.abs(d) * 0.5), LEAF, 0.85, 1.1); } } else for (let m = 0; m < 34; m++) { const x = L + m * 37, y = 184 + ((m * 29) % 90); if (Math.abs(x - 200) > 60) { ell(x, y, 3.4, 1.8); ink(PALE, 0.45, 0.9); } }
      if (n) for (const [kind, x, y, z, o] of GROW) {
        const k = ramp(t, 0.8 + o * 1.6, 3.4 + o * 1.9); if (k < 0.02 || Math.abs(x - 200) > half + 60) continue;
        if (kind === 'tree') { tree(x, y, z * k, now); if (k > 0.95) for (const [dx, dy] of [[-22, -62], [4, -78], [24, -60], [-6, -58], [14, -70]]) light(x + dx * z, y + dy * z, 2.6 * Math.max(0.7, z), GOLD, ramp(t, 5.4, 7)); } else { g.save(); g.globalAlpha = k; house(x, y, z * lerp(0.6, 1, k), ramp(t, 5, 7)); g.restore(); }
      }
    },
    // 王松开拉着人家、树木的绳子，心里亮起金光，周围都直起身来
    court({ s, now, half }) {
      const H = 190, X = 200, Y = 146, go = ramp(s, 2.4, 4.4), free = ramp(s, 3.4, 6.4), pull = 1 - go; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 24, 290, half); sides(H + 14);
      rammed(X, 212, 190, 178, 170); rammed(X, 190, 167, 154, 146);
      for (const [x, e] of [[66, 1], [336, -1]]) at(x, 228, e * (0.4 * pull + 0.02 * Math.sin(now * 5) * pull - Math.sin(free * 9) * 0.06 * (1 - free)), () => tree(0, 0, lerp(0.84, 1.02, free), now));
      house(118, 248, 0.62, 0.2 + 0.8 * free); house(284, 248, 0.62, 0.2 + 0.8 * free);
      for (const [x, y, fx, fy] of [[96, 168, 66, 238], [306, 168, 338, 238], [122, 220, 132, 256], [280, 220, 270, 256]]) if (go < 0.98) rope(lerp(X, lerp(fx, X, 0.3), go), lerp(Y, 226, go), lerp(x, fx, go), lerp(y, fy, go), 14 * go, 1, 1, 2.2); else { const q = []; for (let u = 0; u <= 1.001; u += 0.05) q.push([lerp(fx, X, 0.34 * u), fy + Math.sin(u * 14) * 3.4]); path(q); ink(HOT, 0.75, 2); }
      king(X, Y, 9.5, 1, 1, now); if (go > 0) { haze(X, Y, 64, 0.85 * go); light(X, Y, 4.6, GOLD, go); }
      for (const [x, y] of [[92, 258], [156, 252], [246, 252], [310, 258], [30, 246], [370, 246], [-50, 250], [-140, 244], [450, 250], [540, 246]]) man(x, y - Math.abs(Math.sin(now * 2 + x)) * 3 * free, lerp(4.4, 6.2, free), lerp(0.55, 1, free));
    },
    // 桑叶上的蚕，结成茧，再变成蛾飞出来
    silk({ s, now }) {
      const spin = ramp(s, 2.2, 4), out = ramp(s, 5, 6), fly = ramp(s, 5.8, 7.8); sky(); haze(200, 150, 190, 0.25 + 0.35 * out, GOLD, 1.2);
      const W = [[L, 196], [-200, 186], [-40, 196], [80, 184], [200, 190], [320, 178], [480, 188], [660, 176], [R + 60, 184]], twig = () => { g.beginPath(); g.moveTo(...W[0]); for (let n = 1; n < W.length - 1; n++) g.quadraticCurveTo(...W[n], (W[n][0] + W[n + 1][0]) / 2, (W[n][1] + W[n + 1][1]) / 2); }; twig(); ink('70,56,66', 1, 11); twig(); ink(BARK, 1, 6);
      for (const [x, y, z, r] of [[-310, 190, 1, -0.6], [-180, 190, 0.9, 0.5], [-90, 192, 1, -0.7], [330, 184, 0.8, 0.6], [470, 186, 1, -0.6], [590, 182, 0.9, 0.5], [700, 180, 1, -0.7]]) leaf(x, y, z, r); leaf(20, 190, 1.05, -0.4, ramp(s, 0.2, 2.4)); leaf(40, 194, 0.8, 0.62);
      if (spin < 1) { const x = lerp(74, 176, spin); g.save(); g.globalAlpha = 1 - ramp(spin, 0.6, 1); for (let n = 8; n >= 0; n--) { const b = Math.sin(now * 3 - n * 0.7) * 2, sx = x + 34 - n * 9, sy = lerp(134, 176, spin) - (n < 2 ? 5 : 0) - b + n * 3.4 * (1 - spin); if (n > 0 && n < 8) seg(sx - 2, sy + 6, sx - 2, sy + 12, SILK, 0.9, 1.6); ell(sx, sy, 8.4, 8); fill('#d9dccb'); ink(SILK, 1, 1.3); if (n) { ell(sx, sy + 1, 1.2, 1.2); fill('#7a7466'); } else { ell(sx + 4, sy - 1, 1.3, 1.3); fill('#2a2430'); } } g.restore(); }
      if (spin > 0.4) { const a = ramp(spin, 0.4, 1); g.save(); g.globalAlpha = a; at(192, 166, -0.1, () => { haze(0, 0, 54, 0.5); for (let n = 0; n < 9; n++) seg(-30 + n * 7, 6, -44 + n * 11, 24, SILK, 0.5, 0.8); ell(0, 0, 40 * a, 22 * a); fill('#cfcdb8'); ink(SILK, 1, 1.7); for (let n = 0; n < 11; n++) { g.beginPath(); for (let t = 0; t <= Math.PI; t += 0.3) g.lineTo(-Math.cos(t) * 37 * a, (Math.sin(t * 3 + n) * 1.6 + (n - 5) * 3.4) * Math.sin(t)); ink('150,146,128', 0.55, 0.8); } if (out > 0) { ell(35, -2, 7 * out, 11 * out); fill('#2a2738'); ink(SILK, 1, 1.3); } }); g.restore(); }
      if (out > 0) at(lerp(230, 296, fly), lerp(162, 100, fly), 0.2, () => { haze(0, 0, 70, 0.45 * fly); moth(lerp(0.35, 1.2, fly) * out, 0.76 + 0.24 * Math.cos(now * (fly < 1 ? 11 : 2.4))); });
      if (fly > 0.5) dashed(() => { for (let n = 0; n < 9; n++) ring(108 - n * 9, 134 + n * 3.4 - (n < 2 ? 5 : 0), 8, SILK, 0.6 * ramp(fly, 0.5, 1), 1); }, [2, 3]);
    },
    // 台上的宝物让心都乱了；next 1：金光点放下一段原木，乱线落下来；next 2：大家回家，宝物没人看
    want({ s, now, B, half }) {
      const n = B.p.next, H = 178, X = 200; sky(0.9); hills(H, L, R, 0.8); ground(H); tufts(H + 20, 290, half); for (const [x, z] of DOORS) house(x, H + 14, z, n > 1 ? 0.15 + 0.85 * ramp(s, 2.6, 5) : 0.15);
      const mad = n === 0 ? ramp(s, 1, 3.6) : n === 1 ? 1 - ramp(s, 2.6, 5.6) : 0, put = n === 0 ? 0 : n === 1 ? ramp(s, 0.4, 2.4) : 1, home = n > 1 ? ramp(s, 0.6, 5) : 0, dim = n > 1 ? lerp(0.3, 1, ramp(s, 1, 4)) : 0.3 * put; wealth(X, 186, dim);
      FOLK.forEach(([x, y], m) => { const e = x < X ? 1 : -1, d = DOORS[DOOR[m]], px = lerp(x, d[0] + (m % 2 ? 14 : -8), home) + e * 14 * mad + Math.sin(now * 8 + m * 2) * 2.4 * mad, py = lerp(y, H + 24 + (m % 2) * 5, home); gaze(px, py, Math.atan2(150 - py, X - px), 54, 0.75 * mad, HOT, 0.15); man(px, py, 6.2, 1, mad > 0.45 ? HOT : LAMP); tangle(px, py - 2, 15 * mad + 2, mad, now, m); });
      if (n === 1) { const d = ramp(s, 2.6, 5), f = 1 - ramp(s, 5, 7); for (let m = 0; m < 12; m++) { const x = 26 + m * 32, q = []; if (Math.abs(x - X) < 62) continue; for (let u = 0; u <= 1.001; u += 0.06) q.push([x - 12 + u * 26, 262 + (m % 3) * 4 + Math.sin(u * 12 + m) * 2]); path(q); ink(HOT, 0.8 * d * f, 1.4); } }
      if (put > 0) { const y = lerp(40, 236, ease(put)), hit = n === 1 ? Math.max(0, 1 - Math.abs(s - 2.7) * 2.4) : 0; ell(X, 258, 78, 8); fill(`rgba(4,8,20,${0.55 * put})`); haze(X, y, 110, 0.6 * put, GOLD, 1.3); at(X, y, 0, () => { g.scale(0.58, 0.46); log(); logRim(); ink(GOLD, 0.9, 2.6); }); if (hit > 0) for (const e of [-1, 1]) for (let m = 0; m < 3; m++) seg(X + e * (74 + m * 7), 256 - m * 2, X + e * (84 + m * 12), 250 - m * 7, WARM, hit, 1.6); sage(X, y - 32, 8.5, now); }
    },
    // 海上的大浪平下来，海中间那块地上，家家灯亮着
    isle({ now, p }) {
      const k = 1 - p.storm / 0.9, shake = Math.sin(now * 7) * 1.6 * (1 - k); sky(0.35 + 0.65 * k); moon(330, 44, ramp(k, 0.5, 1)); water(0, 2, p.storm, 168);
      at(200 + shake, 208, shake * 0.004, () => {
        haze(0, -30, 150, 0.45 * k, GOLD, 1.2); for (const [x, h, w] of [[-62, 66, 34], [26, 62, 34], [-20, 92, 42]]) { path([[x - w, 0], [x - w * 0.5, -h * 0.55], [x + 2, -h], [x + w * 0.5, -h * 0.56], [x + w, 0]]); g.closePath(); fill('#2c3e6a'); ink(LAMP, 0.95, 1.4); for (let n = 1; n < 5; n++) seg(x + n * w * 0.12, -h * (1 - n * 0.14), x + n * w * 0.16 - 3, -h * (0.72 - n * 0.14), PALE, 0.4, 0.8); }
        cliff([[-128, 60], [-122, 12], [-96, 0], [-44, -6], [30, -8], [92, -2], [120, 10], [130, 60]], '#22395a'); tree(88, 4, 0.62, now, 1.6 + 9 * (1 - k)); for (const [x, y, z] of [[-86, 14, 0.52], [-46, 20, 0.6], [4, 16, 0.54], [50, 20, 0.6]]) house(x, y, z, 0.1 + 0.9 * k); for (const [x, y] of [[-66, 25], [-20, 27], [27, 25], [76, 25]]) man(x, y, 4.2, 0.4 + 0.6 * k);
      });
      water(5, 9, p.storm, 192); foam(5, p.storm);
      if (k > 0.8) for (let n = 0; n < 7; n++) { const w = (7 + n * 2.4) * (0.6 + 0.4 * Math.sin(now * 1.5 + n * 1.9)); seg(334 - w, 250 + n * 5, 334 + w, 250 + n * 5, GOLD, 0.5 * ramp(k, 0.8, 1), 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
