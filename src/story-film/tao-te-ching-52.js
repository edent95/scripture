// 《道德经》第 52 章的画面：顺着河往上走，找到山里的泉眼；泉水分到每一样东西里；下面起了风雨，他守在泉边；关上门窗的屋子，灯稳稳亮着；门窗全开的屋子，灯分出去追东西，越追越暗；堤上一个小洞；压弯了又弹起来的竹子和断了枝的树；照出去、又收回来的光；睡前盖好的火；一天又一天，还是那眼泉。没有情节，只画经文说的关系。
// 和第 1 到 29、48 到 51 章同一套说法：道 = 没有边的金光；母亲 = 一层层的金圈，不画身体（第 6、20、25 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；心被搅动 = 橙色（第 3 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；灭了的 = 只剩一圈。
// 这一章自己的说法：起源 = 河的泉眼；人的身子 = 一间屋子，耳目口鼻 = 门和窗。布景的零件在第 48 章的 props(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, GREY, HOT, JADE, LEAF, RED, STRAW, WARM, props } from './tao-te-ching-48.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '天下有个开端', set: 'spring', dur: 8, p: { n: 0 } },
  { at: '就能凭它认识孩子', set: 'spring', dur: 8, p: { n: 1 } },
  { at: '又回头守住母亲', set: 'spring', dur: 8, p: { n: 2 } },
  { at: '堵住孔窍', set: 'home', dur: 7.5, p: { n: 0 } },
  { at: '打开孔窍', set: 'home', dur: 8, p: { n: 1 } },
  { at: '能看见细微的', set: 'dyke', dur: 8, p: {} },
  { at: '能守住柔弱的', set: 'snow', dur: 8, p: {} },
  { at: '再回到（向内的）明', set: 'beam', dur: 8.5, p: {} },
  { at: '不给自己留下灾祸', set: 'ember', dur: 7.5, p: {} },
  { at: '这叫作承袭恒常', set: 'spring', dur: 9, p: { n: 3 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { n: 0 }]));

const FLAKES = (() => { const q = seeded(5201); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 1 + q() * 1.4, q() * TAU]); })();
const RAIN = (() => { const q = seeded(5211); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 0.8 + q() * 0.4]); })();
// 泉水一路往下：主河，再分成三条
const S0 = [200, 86];
const stem = (u) => [200 + Math.sin(u * 6.6) * 34 * u, lerp(S0[1], 186, u)], END = stem(1);
const ARMS = [(u) => [lerp(END[0], 4, u) + Math.sin(u * 5) * 10, lerp(END[1], 340, u ** 1.25)], (u) => [lerp(END[0], 206, u) + Math.sin(u * 5) * 12, lerp(END[1], 340, u)], (u) => [lerp(END[0], 396, u) + Math.sin(u * 5) * 10, lerp(END[1], 340, u ** 1.25)]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { thatch } = taoFolk(K);
  const { dashed, daylight, ding, flame, gaze, ground, haze, house, lamp, man, millet, pot, sage, shadow, shape, sides, soil, steam, sun, tree, tufts } = props(K);
  const line = (f, a, b, n = 40) => Array.from({ length: n + 1 }, (_, m) => f(lerp(a, b, m / n)));
  /** 一条河：越往下越宽 */
  const river = (f, w0, w1, c = '#2f62a4') => { const p = line(f, 0, 1), a = [], b = []; p.forEach(([x, y], n) => { const [x1, y1] = p[Math.min(n + 1, 40)], [x2, y2] = p[Math.max(0, n - 1)], d = Math.hypot(x1 - x2, y1 - y2) || 1, w = lerp(w0, w1, n / 40), nx = -(y1 - y2) / d, ny = (x1 - x2) / d; a.push([x + nx * w, y + ny * w * 0.7]); b.unshift([x - nx * w, y - ny * w * 0.7]); }); path([...a, ...b]); g.closePath(); fill(c); path(a); ink(LAMP, 0.9, 1.3); path(b); ink(LAMP, 0.9, 1.3); };
  /** 水纹：错开着往下漂的小弯线，不排成一条 */
  const flow = (f, now, n, sp = 0.18, w0 = 3, w1 = 12) => { for (let m = 0; m < n * 2; m++) { const u = (now * sp + m * 0.618) % 1, [x, y] = f(u), w = lerp(w0, w1, u), d = [-0.45, 0.4, 0, -0.1, 0.55][m % 5] * w, l = 2.4 + w * 0.42; g.beginPath(); g.moveTo(x + d - l, y); g.quadraticCurveTo(x + d - l / 2, y - 2.4, x + d, y); g.quadraticCurveTo(x + d + l / 2, y + 2.4, x + d + l, y); ink(LAMP, 0.8 * Math.sin(Math.PI * Math.min(1, u * 1.2 + 0.08)), 1.2); } };
  const jade = (x, y, r) => { ell(x, y, r, r); fill('#24504e'); ink(JADE, 1, 1.6); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; ell(x + Math.cos(t) * r * 0.66, y + Math.sin(t) * r * 0.66, 1.1, 1.1); fill(`rgb(${JADE})`); } ell(x, y, r * 0.34, r * 0.34); fill('#111a33'); ink(JADE, 1, 1.2); };
  const bell = (x, y, z, now) => at(x, y, Math.sin(now * 4) * 0.1, () => { g.scale(z, z); g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(15, 34); g.quadraticCurveTo(0, 26, -15, 34); g.closePath(); fill('#3d6a5e'); ink(JADE, 1, 1.6); for (const h of [8, 16]) for (const d of [-5, 0, 5]) { ell(d * (1 + h * 0.02), h, 1.5, 1.5); fill(`rgb(${JADE})`); } seg(0, 0, 0, -8, JADE, 1, 2.4); });

  return {
    // 0：他从下面的大河一路往上走，走到泉眼；1：泉水往下流，流到哪里，哪里的东西就亮起来；2：下面起了风雨，河水浑了，他回到泉边坐着；3：太阳月亮一趟一趟过去，来打水的人一个接一个，泉还是那眼泉
    spring({ s, now, B, half }) {
      const n = B.p.n, storm = n === 2 ? ramp(s, 1, 4) : 0, sp = n === 3 ? cl(s / 8.4) * 3 : 0, day = n === 3 ? cl(Math.sin((sp % 1) * TAU) * 1.4) : 0; sky(1 - 0.6 * storm); if (n === 3) { daylight(0.45 * day); const u = (sp % 1) * 2, dayt = u < 1, a = Math.PI * (1 - (u % 1)), x = 200 + Math.cos(a) * 185, y = 168 - Math.sin(a) * 136; if (sp < 3) { if (dayt) sun(x, y, 11); else moon(x, y, 1); } else moon(330, 44, 1); }
      // 山坡
      const ridge = []; for (let x = L; x <= R; x += 10) ridge.push([x, 156 - 104 * Math.exp(-(((x - 200) / 120) ** 2)) - 20 * Math.sin(x * 0.016) * cl(Math.abs(x - 200) / 200)]); path([...ridge, [R, 500], [L, 500]]); g.closePath(); { const q = g.createLinearGradient(0, 50, 0, 290); q.addColorStop(0, '#263358'); q.addColorStop(1, '#13253a'); g.fillStyle = q; g.fill(); } path(ridge); ink(PALE, 0.95, 1.5); for (let m = 0; m < 26; m++) { const x = 70 + m * 10.6, y = 158 - 104 * Math.exp(-(((x - 200) / 120) ** 2)); if (Math.abs(x - 200) > 24) seg(x, y + 8, x + (x < 200 ? -8 : 8), y + 34 + (m % 3) * 6, PALE, 0.25, 0.9); } tufts(200, 290, half, 0.35);
      const seen = (d) => (n === 0 ? 0.25 : n === 1 ? lerp(0.25, 1, ramp(s, 3 + d, 4.6 + d)) : 1), mud = storm > 0.5 ? '#6a5a4c' : '#2f62a4';
      ARMS.forEach((f) => river(f, 5, 17, mud)); river(stem, 4, 9); flow(stem, now, 5, 0.18, 2, 7); ARMS.forEach((f) => flow(f, now, 7 + Math.round(5 * storm), 0.16 + 0.12 * storm, 4, 15));
      // 三条河边的东西
      const G = seen(0.6), Hs = seen(0), Tr = seen(1.2); for (const [x, y, z] of [[318, 214, 0.74], [352, 226, 0.84], [482, 220, 1.1], [600, 226, 1.2], [736, 222, 1.1]]) { house(x, y, z, Hs); if (Hs > 0.3) haze(x, y - 10, 36 * z, 0.5 * Hs); } for (const [x, y, z] of [[46, 222, 0.92], [94, 214, 0.72], [-70, 224, 1.2], [-200, 226, 1.3], [-330, 222, 1.2]]) { haze(x, y - 46 * z, 46 * z, 0.5 * Tr * (n > 0 ? 1 : 0)); g.globalAlpha = 0.5 + 0.5 * Tr; tree(x, y, z, now, 1 + 5 * storm); g.globalAlpha = 1; } for (let m = 0; m < 12; m++) { const x = 244 + (m % 4) * 14 + Math.floor(m / 4) * 6, y = 246 + Math.floor(m / 4) * 18; millet(x, y, 14 + 12 * G, n > 0 ? 0.9 * G : 0, now, 6 * storm); } for (let m = 0; m < 3; m++) { const u = 0.45 + m * 0.2, [x, y] = ARMS[1](u); at(x + Math.sin(now + m) * 4, y, 1.2 + Math.sin(now * 2 + m) * 0.2, () => { g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(0, -5, 8, 0); g.lineTo(13, -4); g.lineTo(13, 4); g.lineTo(8, 0); g.quadraticCurveTo(0, 5, -9, 0); fill(`rgba(${G > 0.5 ? WARM : PALE},${0.4 + 0.6 * G})`); }); }
      if (n === 1) [stem, ...ARMS].forEach((f, m) => { for (let q = 0; q < 5; q++) { const u = m ? ramp(s, 2 + q * 0.25, 5 + q * 0.25) : ramp(s, 0.3 + q * 0.25, 2.2 + q * 0.25); if (u > 0 && u < 1) { const [x, y] = f(u); light(x, y, 3, GOLD, 1); } } });
      // 泉眼：一层层的金圈
      const glow = n === 0 ? ramp(s, 3.6, 6.4) : 1; haze(...S0, 74 + 5 * Math.sin(now * 1.3), 0.2 + 0.8 * glow); for (let m = 0; m < 4; m++) { const u = (now * 0.16 + m / 4) % 1; ell(S0[0], S0[1], 6 + u * 26, 2.6 + u * 11); ink(GOLD, (0.3 + 0.7 * glow) * (1 - u), 1.8); } ell(S0[0], S0[1] + 1, 17, 7); fill('#d9b768'); ink(WARM, 1, 1.5); for (const p of [[[168, 92], [164, 78], [174, 68], [186, 74], [184, 88]], [[180, 78], [182, 62], [196, 56], [206, 64], [204, 77]], [[202, 77], [208, 62], [222, 64], [226, 76], [216, 84]], [[218, 90], [220, 76], [232, 74], [238, 86], [230, 95]]]) { shape(p, '#39456c', LAMP, 0.95, 1.3); seg(p[1][0] + 4, p[1][1] + 5, p[0][0] + 6, p[0][1] - 4, LAMP, 0.4, 0.9); }
      if (storm > 0.02) { g.globalAlpha = storm; for (const [cx, cy, z] of [[34, 96, 1], [116, 124, 0.7], [300, 122, 0.74], [376, 98, 1], [-110, 84, 1.3], [-270, 96, 1.3], [520, 86, 1.3], [690, 96, 1.3]]) for (const [dx, dy, q] of [[-34, 6, 22], [34, 7, 21], [0, -3, 30]]) { ell(cx + dx * z, cy + dy * z, q * z, q * 0.56 * z); fill('#29365c'); for (let m = 0; m < 3; m++) { ell(cx + dx * z, cy + dy * z + m * 2, q * z * (1 - m * 0.2), q * 0.56 * z * (1 - m * 0.2), 0, Math.PI, TAU); ink(LAMP, 0.6 - m * 0.18, 1.1); } } g.globalAlpha = 1; for (const [x, t, v] of RAIN) { if (Math.abs(x - 200) > half + 10) continue; const u = (t + now * 1.1 * v) % 1, y = lerp(126, 296, u), px = x + u * 26; if (Math.abs(px - 200) < 46 && y < 180) continue; seg(px, y, px + 4, y + 14, LAMP, 0.85 * storm, 1.6); } for (let m = 0; m < 7; m++) { const x = L + ((m * 187 + now * 60) % (R - L)), y = 186 + m * 14; path(Array.from({ length: 14 }, (_, q) => [x + q * 8, y + Math.sin(q * 0.5) * 4])); ink(LAMP, 0.5 * storm, 1.4); } }
      // 走在河边的他
      const side = (u) => { const [x, y] = u > 0.5 ? stem((1 - u) * 2) : ARMS[1](1 - u * 2); return [x + lerp(24, 14, u), y]; }; if (n === 0) { const k = cl((s - 0.2) / 5.6), [x, y] = side(k); gaze(x, y, -1.5, 40, 0.5 * (1 - glow), GOLD); sage(k >= 1 ? 246 : x, k >= 1 ? 80 : y, 8, now); }
      if (n === 1) sage(246, 80, 8, now); if (n === 2) { const k = ramp(s, 0.2, 3.4), [x, y] = side(lerp(0.3, 1, k)); sage(lerp(x, 246, ramp(k, 0.9, 1)), lerp(y, 80, ramp(k, 0.9, 1)), 8, now); }
      if (n === 3) for (let m = 0; m < 5; m++) { const k = cl((s - m * 1.35) / 4.4), up = cl(k * 2), dn = cl(k * 2 - 1); if (k <= 0 || dn >= 1) continue; const [x, y] = side(dn > 0 ? 1 - dn : up), e = dn > 0 ? 6 : 0; light(x + e, y, 5.6, dn > 0 ? GOLD : LAMP, 1); if (dn > 0) pot(x + e + 9, y + 5, 0.36); } if (n === 3) sage(154, 84, 7.5, now);
    },
    // 剖开看的屋子。0：外面又响又亮，门窗一扇扇关上，屋里的灯稳了、亮了；1：门窗全开着，灯分成一点一点跑出去追东西，屋里只剩一圈
    home({ s, now, B, half }) {
      const n = B.p.n, H = 240, X0 = 118, X1 = 282, Y0 = 122; sky(); hills(196, L, R, 0.9); ground(196); tufts(250, 290, half, 0.35); sides(204, 1.1);
      const shut = [0, 1, 2, 3].map((m) => (n === 0 ? ramp(s, 1 + m * 0.95, 1.9 + m * 0.95) : 1 - ramp(s, 0.2 + m * 0.2, 0.9 + m * 0.2))), calm = n === 0 ? ramp(s, 1.6, 6) : 1 - ramp(s, 1, 7), open = (m) => 1 - shut[m];
      // 外面的东西：响着的钟、香的肉、亮的玉、热闹的灯
      const OUT = [[42, 88], [44, 214], [356, 90], [356, 212]]; for (const x of [16, 68]) seg(x, 138, x, 64, CLAY, 1, 3.4); seg(10, 64, 74, 64, CLAY, 1, 4); seg(10, 138, 74, 138, CLAY, 1, 3.4); bell(42, 76, 1, now); for (let m = 0; m < 3; m++) { const u = (now * 0.5 + m / 3) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(42, 92, 18 + u * 26, e - 0.5, e + 0.5); ink(HOT, 0.9 * (1 - u), 1.6); } } shadow(44, 236, 34, 5); ding(44, 236, 0.82); steam(44, 188, 30, now, 0.7); for (const x of [328, 384]) seg(x, 138, x, 58, CLAY, 1, 3.4); seg(322, 58, 390, 58, CLAY, 1, 4); seg(322, 138, 390, 138, CLAY, 1, 3.4); seg(356, 58, 356, 88, RED, 1, 1.6); jade(356, 96, 21); haze(356, 92, 46, 0.5, JADE); shadow(356, 238, 22, 4); seg(356, 238, 356, 222, CLAY, 1, 4); lamp(356, 212, 1.4, now, 1);
      shadow(200, 246, 104, 8); g.beginPath(); g.rect(X0, Y0, X1 - X0, H - Y0); fill('#3a2f33'); for (let y = Y0 + 12; y < H; y += 11) seg(X0 + 5, y, X1 - 5, y + 0.8, CLAY, 0.18, 0.8); haze(200, 196, 130, 0.12 + 0.75 * calm); thatch(92, 308, 132, 268, Y0 + 2, 74);
      // 墙：左右各两个口
      const GAP = [[X0, 138, 168], [X0, 194, 236], [X1, 138, 168], [X1, 194, 236]]; for (const x of [X0, X1]) for (const [a, b] of [[Y0, 138], [168, 194], [236, H]]) { g.beginPath(); g.rect(x - 5, a, 10, b - a); fill('#4b3831'); ink(CLAY, 1, 1.4); } g.beginPath(); g.rect(X0 - 8, H - 3, X1 - X0 + 16, 7); fill('#4b3831'); ink(CLAY, 0.9, 1.2);
      GAP.forEach(([x, a, b], m) => { const e = x < 200 ? -1 : 1, o = open(m), [ox, oy] = OUT[m], y = (a + b) / 2; if (o > 0.02 && n === 0) for (let q = 0; q < 5; q++) { const u = (now * 0.5 + q / 5) % 1, px = lerp(ox - e * 26, 200 + e * 26, u), py = lerp(oy, lerp(y, 196, 0.4), u); seg(px, py, px - e * 13, py + (196 - oy) * 0.06, HOT, 0.95 * o * Math.sin(Math.PI * u), 2.2); } const k = shut[m]; at(x, a, 0, () => { const w = lerp(26, 0, k); shape([[0, 0], [e * w, -5 * (1 - k)], [e * w, b - a + 5 * (1 - k)], [0, b - a]], '#75594a', CLAY, 1, 1.5); if (k > 0.9) { g.beginPath(); g.rect(-5, 0, 10, b - a); fill('#75594a'); ink(WARM, 1, 1.5); } }); });
      if (n === 0) { const j = (1 - calm) * 3; haze(200, 196, 60 * calm + 10, 0.8 * calm); light(200 + Math.sin(now * 9) * j, 196 + Math.cos(now * 7) * j, lerp(6, 11, calm), GOLD, 1); } else { const left = 1 - ramp(s, 1, 6.4); if (left > 0.02) light(200 + Math.sin(now * 9) * 3, 196 + Math.cos(now * 7) * 3, 11 * left + 1, GOLD, left); if (left < 0.5) ring(200, 196, 10, PALE, 1 - left * 2, 1.8);
        for (let q = 0; q < 16; q++) { const m = q % 4, t = s - 1 - q * 0.32; if (t <= 0) continue; const [x, a, b] = GAP[m], [ox, oy] = OUT[m], e = x < 200 ? -1 : 1, k = cl(t / 1.6), y = (a + b) / 2, spin = now * (2.6 + (q % 3) * 0.5) + q, px = k < 0.5 ? lerp(200, x, k * 2) : lerp(x, ox + Math.cos(spin) * 28, k * 2 - 1), py = k < 0.5 ? lerp(196, y, k * 2) : lerp(y, oy + Math.sin(spin) * 24, k * 2 - 1); light(px, py, 2.8, HOT, lerp(1, 0.55, ramp(s, 5, 8))); } }
    },
    // 大堤上一个小洞，只渗出几滴水；别人走过去没看见，他看见了，用土堵上
    dyke({ s, now, half }) {
      const H = 240, plug = ramp(s, 5, 6.4); sky(); hills(150, 200, R, 0.8); ground(H); for (const [x, z] of [[372, 0.86], [470, 1.1], [590, 1.2], [720, 1.1]]) house(x, H + 6, z, 1); tufts(H + 10, 290, half, 0.35);
      g.fillStyle = '#244f8a'; g.fillRect(L, 108, 200 - L, 300); seg(L, 108, 176, 108, LAMP, 1, 1.8); for (let n = 0; n < 40; n++) { const x = L + ((n * 71 + now * 9) % 575), y = 122 + (n % 8) * 18; if (x < 100 + (y - 108) * -0.35 + 40) seg(x, y, x + 22, y, LAMP, 0.32, 1.1); }
      shape([[92, 400], [92, 256], [168, 92], [206, 92], [312, H], [330, 400]], '#4a3b3a', CLAY, 1, 1.8); for (let n = 0; n < 38; n++) { const y = 104 + ((n * 47) % 150), l = 172 - (y - 92) * 0.44, r = 204 + (y - 92) * 0.68; ell(lerp(l, r, ((n * 0.618) % 1) * 0.86 + 0.07), y, 5, 2.6); ink(CLAY, 0.32, 0.9); } for (let n = 0; n < 9; n++) seg(172 + n * 4, 92, 170 + n * 4.4, 85, LEAF, 0.9, 1.2);
      // 小洞：从水里一直通到堤外
      const hole = [[132, 180], [160, 188], [196, 184], [232, 196], [268, 192]], tip = [276, 192]; path([...hole, tip]); ink('8,12,26', 1, 7); path([...hole, tip]); ink('110,170,240', 1 - plug * 0.9, 3.4); if (plug > 0) { ell(tip[0] - 4, 191, 9 * plug, 8 * plug); fill('#75594a'); ink(WARM, plug, 1.5); }
      for (let n = 0; n < 4; n++) { const u = (now * 0.5 + n / 4) % 1; ell(278 + u * 28, 194 + u * u * 46, 2.2, 3); fill(`rgba(150,200,250,${(1 - plug) * (1 - u * 0.4)})`); } ell(318, H + 5, 22, 3.6); fill(`rgba(90,150,220,${0.85 * (1 - plug * 0.7)})`);
      for (let n = 0; n < 3; n++) { const x = lerp(420 + n * 40, -40 + n * 40, cl((s - 0.1) / 4.6)); const top = x < 168 ? 9e9 : x < 206 ? 86 : 92 + (x - 206) * 1.4; if (x > 170) man(x, Math.min(H + 8, top - 6), 5.6, x > 176 ? 1 : 0); }
      const k = ramp(s, 1.4, 3.6), x = lerp(410, 334, k), y = lerp(236, 214, k); gaze(x, y, Math.atan2(192 - y, 276 - x), 74, ramp(s, 2.8, 4), GOLD, 0.3); if (plug < 1) { const c = ramp(s, 4.2, 5.4); haze(276, 192, 30, 0.7 * ramp(s, 3, 4)); if (c > 0) { ell(lerp(x - 6, 284, c), lerp(y + 6, 192, c), 6, 5); fill('#75594a'); ink(WARM, 1, 1.3); } } sage(lerp(x, 304, ramp(s, 4.2, 5.4)), lerp(y, 196, ramp(s, 4.2, 5.4)), 8.5, now);
    },
    // 雪越积越厚：硬枝子断了，竹子弯下去，雪滑掉，又直起来
    snow({ s, now, half }) {
      const H = 224, heavy = ramp(s, 0.2, 3.6), slide = ramp(s, 4.6, 5.4), snap = ramp(s, 3.2, 4), bend = heavy * (1 - ramp(s, 4.8, 6.6)) + Math.sin(Math.max(0, s - 6) * 5) * 0.06 * ramp(s, 6, 6.2) * (1 - ramp(s, 7, 8)); sky(0.6); hills(H - 14, L, R, 1); g.fillStyle = '#5a6c96'; g.fillRect(L, H - 6, R - L, 400); seg(L, H - 6, R, H - 6, LAMP, 1, 1.8); for (let n = 0; n < 44; n++) seg(L + n * 29, 236 + (n * 13) % 46, L + n * 29 + 17, 235 + (n * 13) % 46, LAMP, 0.35, 1);
      // 左：硬邦邦的老树
      const limb = (p, w) => { path(p); ink(BARK, 1, w); path(p); ink('92,72,76', 1, Math.max(1, w - 3)); }, pile = (p, a) => { if (a <= 0.02) return; path(p.map(([x, y]) => [x, y - 3 - 2.4 * a])); ink('236,243,255', 1, 7 * a); }; const T = [[100, H + 4], [104, 160], [98, 104], [106, 66]], A = [[102, 142], [70, 120], [34, 112]], B = [[100, 116], [128, 98], [148, 74]], C = [[104, 156], [142, 138], [184, 134]]; limb(T, 13); for (const p of [A, B]) { limb(p, 7); pile(p, heavy); } for (const p of [[[70, 120], [58, 98]], [[128, 98], [130, 74]], [[106, 66], [92, 46]], [[106, 66], [120, 44]]]) { limb(p, 4); pile(p, heavy * 0.6); }
      at(lerp(104, 138, snap), lerp(156, H + 12, snap * snap), lerp(0, 0.42, snap), () => { const p = C.map(([x, y]) => [x - 104, y - 156]); limb(p, 8); pile(p, heavy * (1 - snap * 0.6)); limb([[38, -18], [58, -40]], 4); }); if (snap > 0) shape([[106, 150], [113, 149], [110, 153], [114, 157], [106, 161]], '#e8c9a0', WARM, 1, 1.2);
      // 右：几根竹子
      for (let m = 0; m < 5; m++) { const x = 250 + m * 24, h = 168 - (m % 2) * 18, th = bend * (1.75 + m * 0.05), p = [[x, H + 6 + (m % 2) * 6]]; let px = x, py = p[0][1]; for (let q = 1; q <= 14; q++) { const a = th * (q / 14) ** 1.6; px += (Math.sin(a) * h) / 14; py -= (Math.cos(a) * h) / 14; p.push([px, py]); } for (let q = 1; q < p.length; q++) { const w = 7.6 * (1 - q * 0.045); seg(...p[q - 1], ...p[q], LEAF, 1, w); seg(...p[q - 1], ...p[q], '46,102,88', 1, w - 2.6); } for (let q = 2; q < 14; q += 2) ring(...p[q], 3.2, '206,240,220', 0.9, 1.3); for (let q = 7; q <= 14; q++) { const e = q % 2 ? 1 : -1, a = th * (q / 14) ** 1.6 - Math.PI / 2; for (const d of [0.5, 1]) at(...p[q], a + e * d + Math.PI * 0, () => { g.beginPath(); g.moveTo(2, 0); g.quadraticCurveTo(12, -4, 25, 0); g.quadraticCurveTo(12, 4, 2, 0); fill('#4f9a84'); ink(LEAF, 1, 0.8); }); } const load = heavy * (1 - slide); if (load > 0.02) { path(p.slice(6).map(([a, b]) => [a, b - 5])); ink('236,243,255', 1, 9 * load); } if (slide > 0) for (let q = 0; q < 3; q++) { const [a, b] = p[13]; const f = ramp(s, 4.6 + q * 0.1, 5.6 + q * 0.1); ell(lerp(x + 60, x + 30 + q * 15, f), lerp(170, H + 16 + (m % 3) * 6, f * f), 9, 5); fill('#ecf3ff'); void a; void b; } }
      for (const [x, t, r, ph] of FLAKES) { if (Math.abs(x - 200) > half + 10) continue; const u = (t + now * 0.09) % 1; ell(x + Math.sin(now + ph) * 7, lerp(-30, 290, u), r, r); fill('rgba(236,243,255,0.9)'); } sage(214, 244, 8, now);
    },
    // 他把光照出去，照到山路上迷路的人，领他走到家；然后把光收回来，照着自己心里
    beam({ s, now, half }) {
      const H = 206, out = ramp(s, 0.6, 2.2) * (1 - ramp(s, 5.4, 7)), back = ramp(s, 5.8, 7.8); sky(0.7); hills(H - 30, L, R, 1); ground(H); tufts(H + 14, 290, half, 0.35); shadow(84, 236, 62, 7); house(84, 234, 1.7, 0.4 + 0.6 * back);
      for (const [x, y, z] of [[272, 214, 1.2], [324, 206, 1.05], [386, 216, 1.3], [470, 212, 1.4], [580, 216, 1.3], [700, 214, 1.4], [-60, 214, 1.3], [-190, 216, 1.4], [-330, 214, 1.4]]) { g.globalAlpha = 0.55; tree(x, y, z, now); g.globalAlpha = 1; }
      const sx = 148, sy = 222; gaze(sx, sy, -0.02, 250, out * 1.4, GOLD, 0.2); const k = ramp(s, 2.2, 5.4), x = lerp(356, 122, k), y = lerp(236, 240, k) - Math.abs(Math.sin(k * 26)) * 2; if (k < 0.02) { path(Array.from({ length: 34 }, (_, n) => [356 + Math.cos(n * 0.5) * (4 + n * 0.9), 240 + Math.sin(n * 0.5) * (2 + n * 0.32)])); ink(GREY, 0.8 * (1 - ramp(s, 1.6, 2.2)), 1.4); } man(x, y, 6.6, 1 - 0.55 * ramp(k, 0.96, 1) * back);
      for (let n = 0; n < 16; n++) { const u = ramp(s, 5.4 + n * 0.07, 6.9 + n * 0.07); if (u > 0 && u < 1) light(lerp(sx + 60 + n * 11, sx, u), lerp(sy + ((n % 5) - 2) * 9, sy, u), 2.2, GOLD, 1); } haze(sx, sy, 30 + 44 * back, 0.4 + 0.55 * back); for (let n = 0; n < 3; n++) ring(sx, sy, 15 + n * 8, GOLD, back * (0.95 - n * 0.24), 1.7); sage(sx, sy, lerp(8, 10.5, back), now);
    },
    // 睡前看一看火塘：一粒火星蹦到干草边上，他盖灭了，再用灰把火盖好
    ember({ s, now, half }) {
      const H = 236, put = ramp(s, 3, 4), bank = ramp(s, 4.8, 6.6), jump = ramp(s, 0.6, 1.5); sky(); moon(336, 40, 1); hills(196, L, R, 0.9); ground(196); tufts(250, 290, half, 0.3); sides(204, 1.1); shadow(200, H + 8, 170, 8);
      // 屋檐和柱子
      for (const x of [34, 366]) { g.beginPath(); g.rect(x - 5, 96, 10, H - 92); fill('#4b3831'); ink(CLAY, 1, 1.5); } thatch(0, 400, 44, 356, 98, 50); g.beginPath(); g.rect(22, H + 2, 356, 7); fill('#2a3760'); ink(PALE, 0.9, 1.3);
      flame(120, H - 6, 62 * (1 - bank) + 1.2, 42 * (1 - bank * 0.5), now, 1 - bank); shape([[72, H + 2], [80, H - 18], [92, H - 8], [148, H - 8], [160, H - 18], [168, H + 2]], '#39456c', LAMP, 1, 1.5); if (bank > 0) { g.beginPath(); g.moveTo(84, H - 9); g.quadraticCurveTo(120, H - 9 - 40 * bank, 156, H - 9); g.closePath(); fill('#7d7f92'); ink(LAMP, bank, 1.3); for (let n = 0; n < 5; n++) { ell(100 + n * 10, H - 13 - (n % 2) * 6, 1.8, 1.4); fill(`rgba(${HOT},${bank * 0.8})`); } }
      for (let n = 0; n < 60; n++) { const u = (n * 0.618) % 1, v = n / 60, w = 52 * (1 - v * 0.7); const x = 312 + (u - 0.5) * 2 * w, y = H - v * 62; seg(x - 12, y + 3, x + 12, y - 3 + (n % 5) - 2, STRAW, 0.95, 1.7); }
      const ex = lerp(132, 252, jump), ey = lerp(H - 40, H - 3, jump) - Math.sin(Math.PI * jump) * 62; if (put < 1) { haze(ex, ey, 26, 0.9 * (1 - put), HOT); ell(ex, ey, 4, 3.4); fill(`rgba(255,150,80,${1 - put})`); if (jump >= 1) for (let n = 0; n < 3; n++) { path(Array.from({ length: 9 }, (_, m) => [ex - 4 + n * 4 + Math.sin(m * 0.8 + now * 2 + n) * 2.4, ey - 5 - m * 5])); ink(GREY, 0.8 * (1 - put) * ramp(s, 1.4, 2.4), 1.4); } } else { ell(252, H - 1, 10, 3); fill('#7d7f92'); }
      const go = ramp(s, 1.6, 2.8), b = ramp(s, 4, 5); sage(lerp(lerp(196, 250, go), 134, b), lerp(lerp(196, 214 + 6 * put * (1 - b), go), 186, b), 8.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
