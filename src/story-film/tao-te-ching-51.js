// 《道德经》第 51 章的画面：地底下的金光里出来一粒种子，发芽、长出身子、晒太阳淋雨长成大树；草、树、鸟、人都朝着那片光；空着的高台；自己流的水、自己升的月亮；拔节的竹子，从花到果的树，树底下淋不着雨的一窝；飞出窝的小鸟，下完雨就走的云，顺着竿子自己爬的瓠子藤；最后看见大地底下越深越暗的地方，托着上面的一切。没有情节，只画经文说的关系。
// 和第 1 到 29、48 到 50 章同一套说法：道 = 没有边的金光；德 = 东西里面亮起来的金光（第 21 章）；看得见的东西 = 蓝白线；王 = 高台（第 17、48 章）；命令 = 竹片（第 48 章）；玄 = 越往里越暗的紫圈（第 1、6 章）；虚线 = 还没有的（第 14、25 章）。
// 这一章自己的说法：前四刻是同一粒种子。布景的零件在第 48 章的 props(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, LEAF, STRAW, TREE, WARM, props } from './tao-te-ching-48.js';

export const BEATS = [
  { at: '道（万物的根本）生出（万物）', set: 'seed', dur: 7.5, p: { n: 0 } },
  { at: '德（道在万物身上的体现）养育它们', set: 'seed', dur: 7, p: { n: 1 } },
  { at: '物质让它们成形', set: 'seed', dur: 7, p: { n: 2 } },
  { at: '环境让它们长成', set: 'seed', dur: 8, p: { n: 3 } },
  { at: '所以万物没有不尊崇道', set: 'turn', dur: 7.5, p: {} },
  { at: '并没有谁命令', set: 'empty', dur: 7, p: {} },
  { at: '一向自然如此', set: 'self', dur: 8, p: {} },
  { at: '让它们生长、发育', set: 'bamboo', dur: 7.5, p: {} },
  { at: '让它们成熟、结果', set: 'fruit', dur: 8, p: {} },
  { at: '遮护它们、庇护它们', set: 'cover', dur: 7.5, p: {} },
  { at: '生养了却不占有', set: 'nest', dur: 7.5, p: {} },
  { at: '做了却不倚仗', set: 'cloud', dur: 8, p: {} },
  { at: '却不主宰', set: 'vine', dur: 8, p: {} },
  { at: '这叫作玄德', set: 'deep', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { n: 0 }]));

const PURPLE = '150,132,216', PINK = '236,190,214', FRUIT = '#e08a4a';
const SEEDS = (() => { const q = seeded(5101); return Array.from({ length: 34 }, (_, n) => [n < 16 ? 30 + q() * 340 : L + q() * (R - L), 224 + q() * 48, q(), q() * 3]); })();
const DROPS = (() => { const q = seeded(5111); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 0.8 + q() * 0.4]); })();
const CLUMP = (() => { const q = seeded(5121); return Array.from({ length: 34 }, (_, n) => [n < 13 ? 40 + n * 27 + q() * 10 : L + q() * (R - L), 206 + q() * 40, 150 + q() * 60, q() * 2.6, q() * TAU]).filter(([x], n) => n < 13 || x < 20 || x > 390).sort((a, b) => a[1] - b[1]); })();
const THINGS = [['tree', 60, 0.8], ['house', 112, 0.8], ['tree', 164, 0.62], ['man', 200, 1], ['house', 244, 0.7], ['tree', 296, 0.86], ['house', 348, 0.8], ['tree', -30, 0.9], ['house', -120, 1], ['tree', -210, 0.8], ['tree', -320, 1], ['tree', 430, 0.8], ['house', 510, 1], ['tree', 600, 0.9], ['house', 700, 0.9]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, seg, sky, ring } = K;
  const { bird, daylight, dashed, gaze, ground, haze, hen, house, man, millet, mound, order, sage, shadow, shape, sides, soil, sun, tree, tufts } = props(K);
  /** 剖开的土里的那粒种子，长 22 */
  const pip = (x, y, z, glow, open = 0) => { haze(x, y, 40 * z, glow); at(x, y, lerp(-1.1, -1.6, open), () => { g.scale(z, z); for (const e of [-1, 1]) at(-9 * open, e * open * 2, e * open * 0.42, () => { g.beginPath(); g.moveTo(-11 + 9 * open, 0); g.quadraticCurveTo(-3 + 9 * open, e * 9.5, 11 + 9 * open, 0); g.closePath(); fill('#7a5a3c'); ink(CLAY, 1, 1.4); }); if (open < 1) { ell(-3.6, 1.2, 4.6, 1.9 + glow * 0.6, 0.2); fill(`rgba(${WARM},${(0.35 + 0.65 * glow) * (1 - open)})`); } }); };
  /** 根：从 (x, y) 往下长，k 长了多少，z 多大 */
  const root = (x, y, k, z = 1) => { if (k <= 0.01) return; const wide = lerp(0.62, 1, ramp(k, 0.6, 0.85)), deep = lerp(1.25, 0.72, ramp(k, 0.6, 0.85)); for (const [a, l] of [[-1.1, 40], [-0.62, 58], [-0.2, 66], [0.24, 60], [0.66, 54], [1.12, 38]]) { const m = l * k * z, b = a * wide, bend = (1 - wide) * Math.sin(l) * 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(b) * m * 0.7 + bend, y + m * lerp(0.6, 0.3, wide), x + Math.sin(b) * m, y + Math.cos(b) * m * deep); ink(BARK, 1, lerp(0.4, 1.6, wide) + 2 * z * k); } };
  const dryRain = (now, a, y1, half, skip = () => false, y0 = -40) => { for (const [x, t, v] of DROPS) { if (Math.abs(x - 200) > half + 10) continue; const u = (t + now * 0.9 * v) % 1, y = lerp(y0, y1, u); if (!skip(x - u * 10, y)) seg(x - u * 10, y, x - u * 10 - 2.4, y + 12, LAMP, 0.6 * a, 1.2); } };
  const cloud = (x, y, z, a = 1) => { g.save(); g.globalAlpha = a; for (const [dx, dy, r] of [[-44, 6, 24], [44, 7, 23], [-18, -5, 30], [20, -4, 29], [0, 9, 30]]) { ell(x + dx * z, y + dy * z, r * z, r * 0.62 * z); fill('#3c5080'); for (let n = 0; n < 3; n++) { ell(x + dx * z, y + dy * z + n * 2, r * z * (1 - n * 0.2), r * 0.62 * z * (1 - n * 0.2), 0, Math.PI, TAU); ink(LAMP, 0.75 - n * 0.22, 1.2); } } g.restore(); };

  return {
    // 0：地底下的金光里出来许多种子，一粒停在中间；1：种子里的那点光亮起来，它扎根、冒芽；2：先有虚线的样子，水和土一点点把它填实；3：晒太阳、淋雨、过冬，长成大树
    seed({ s, now, B, half }) {
      const n = B.p.n, H = 200, sy = 226; sky(); const cyc = n === 3 ? cl(s / 7) : 0; if (n === 3) daylight(0.42 * (0.4 + 0.6 * Math.sin(cyc * Math.PI * 3) ** 2)); hills(H, L, R, 0.9); if (n === 3) { const a = Math.PI * (1 - ((cyc * 2) % 1)); sun(200 + Math.cos(a) * 190, 196 - Math.sin(a) * 160, 11, Math.sin(a)); }
      soil(H, half); haze(200, 304, 190, n ? 0.55 : lerp(0.3, 1, ramp(s, 0, 2)), GOLD, 1.7);
      if (n === 0) for (const [x, y, d, t] of SEEDS) { const k = ramp(s, d * 2.2, 2.4 + d * 3); if (k > 0) at(lerp(200, x, k), lerp(306, y, k), t, () => { ell(0, 0, 4.6 * k, 2.8 * k); fill('#8a6a48'); ink(WARM, k, 1); seg(-2.6 * k, 0.9 * k, 0.6 * k, 1.3 * k, WARM, k, 1); }); }
      else for (const [x, y, , t] of SEEDS) if (Math.abs(x - 200) > 70) at(x, y, t, () => { ell(0, 0, 4.6, 2.8); fill('#8a6a48'); ink(CLAY, 0.7, 1); });
      const inK = n === 0 ? ramp(s, 0.2, 4) : 1, rootK = n === 0 ? 0 : n === 1 ? ramp(s, 2, 6.4) * 0.6 : n === 2 ? lerp(0.6, 0.85, ramp(s, 1, 6)) : lerp(0.85, 1.25, cyc), up = n === 1 ? ramp(s, 3.4, 6.6) : n > 1 ? 1 : 0;
      root(200, n < 2 ? sy : n === 2 ? lerp(sy, H + 2, ramp(s, 2, 5)) : H + 2, rootK, n === 3 ? lerp(1, 1.3, cyc) : 1);
      if (n < 3 && inK > 0) { if (n < 2 || s < 5) pip(lerp(200, 200, inK), lerp(300, sy, inK), lerp(0.6, 1.5, inK), n === 0 ? 0.35 : n === 1 ? lerp(0.35, 1, ramp(s, 0.2, 2)) : 1, n === 0 ? 0 : n === 1 ? ramp(s, 2, 4) : 1); }
      const sprout = (k) => { if (k <= 0) return; g.beginPath(); g.moveTo(200, sy - 4); g.quadraticCurveTo(196, H, 200, sy - 4 - 58 * k); ink(LEAF, 1, 3); if (k > 0.5) for (const e of [-1, 1]) { const m = (k - 0.5) * 2; g.beginPath(); g.moveTo(200, sy - 4 - 58 * k); g.quadraticCurveTo(200 + e * 9 * m, sy - 20 - 58 * k, 200 + e * 21 * m, sy - 12 - 58 * k); g.quadraticCurveTo(200 + e * 10 * m, sy - 2 - 58 * k, 200, sy - 4 - 58 * k); fill('#3f7f6e'); ink(LEAF, 1, 1.4); } };
      if (n < 2) sprout(up); if (n === 2) { const k = ramp(s, 1.4, 6.4); g.globalAlpha = 1 - ramp(k, 0, 0.4); sprout(1); g.globalAlpha = 1; dashed(() => at(200, H, 0, () => { g.scale(1.02, 1.02); for (const [x0, y0, x1, y1, w] of TREE.limbs) if (w > 4) for (const e of [-0.5, 0.5]) seg(x0 + e * w, y0, x1 + e * w, y1, LAMP, 0.9 * (1 - k), 1.5); g.beginPath(); for (let t = 0; t <= TAU + 0.01; t += 0.09) { const r = 1 + 0.13 * Math.abs(Math.sin(t * 3.5)); g.lineTo(Math.cos(t) * 46 * r, -82 + Math.sin(t) * 27 * r); } ink(LAMP, 0.95 * (1 - k), 1.8); }), [5, 4]); g.save(); g.beginPath(); g.rect(100, H - 130 * k, 200, 130 * k + 2); g.clip(); tree(200, H + 1, 1.02, now, 0.4); g.restore(); for (let m = 0; m < 22; m++) { const u = (now * 0.4 + m * 0.137) % 1, e = m % 2 ? 1 : -1, x = 200 + e * (1 - u) * (24 + (m % 5) * 13), y = lerp(sy + 40 - (m % 4) * 5, H - 40, u * u); ell(x, y, 2.3, 2.3); fill(m % 3 ? `rgba(120,176,240,${0.95 * (1 - k * 0.7)})` : `rgba(${CLAY},${0.9 * (1 - k * 0.7)})`); } }
      if (n === 3) { const wet = Math.max(0, Math.sin(cyc * Math.PI * 3 + 0.6)) * (1 - ramp(s, 6, 7.4)); dryRain(now, wet * 0.9, H, half); shadow(200, H + 3, 40 + 20 * cyc, 4); tree(200, H + 1, lerp(1.02, 1.86, ramp(s, 0.4, 7)), now, 1 + wet); }
    },
    // 中间一片金光升起来：草、树、鸟、屋里的人，全都转向它
    turn({ s, now, half }) {
      const H = 186, k = ramp(s, 0.8, 5); sky(); hills(H, L, R, 0.95); haze(200, H - 8, lerp(60, 230, k), lerp(0.5, 1, k), GOLD, 1.2); ground(H, 0.8, '#14223c'); haze(200, H + 26, 170 * k, 0.55 * k, GOLD, 1.6);
      for (let n = 0; n < 5; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(300 - n * 18, 60 + n * 26, k); bird(x, 60 + (n % 3) * 20 + Math.sin(now + n) * 3, 0.55, now * 5 + n, -e); }
      for (const [x, y, z] of [[70, 206, 0.9], [336, 208, 0.95], [-60, 206, 1.1], [470, 206, 1.1], [-230, 210, 1.2], [640, 210, 1.2]]) at(x, y, (x < 200 ? 1 : -1) * 0.2 * k, () => tree(0, 0, z, now, 0.8)); for (const [x, y, z] of [[128, 202, 0.62], [278, 202, 0.62], [-150, 206, 0.9], [560, 206, 0.9]]) house(x, y, z, 1);
      for (let n = 0; n < 130; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = 212 + ((n * 0.755) % 1) * 74, e = x < 200 ? 1 : -1, h = 13 + (n % 4) * 3; if (Math.abs(x - 200) > half + 10) continue; for (const d of [-0.3, 0, 0.3]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * h, y - h * 0.7, x + (d + e * k * 0.8) * h, y - h * (1 - 0.18 * k)); ink(LEAF, 0.65, 1.1); } }
      for (let n = 0; n < 9; n++) { const x = 44 + n * 39, y = 246 + Math.abs(n - 4) * -5 + 12, a = Math.atan2(H - y, 200 - x || 0.01); gaze(x, y, a, 56, 0.75 * k, LAMP, 0.16); man(x, y, 5.4); }
    },
    // 高台上没有人，写命令的竹片散在地上；台子四周的草照样长，花照样开，水照样流
    empty({ s, now, half }) {
      const H = 178, k = ramp(s, 0.6, 6.2); sky(); hills(H, L, R, 0.9); ground(H); sides(188, 1.1); shadow(200, 226, 128, 8); mound(200, 224, 0.86); const seat = 224 - 72 * 0.86 - 12; g.beginPath(); g.rect(182, seat + 6, 36, 5); fill('#8a7347'); ink(STRAW, 1, 1.2); for (const [x, y, r] of [[92, 240, 0.4], [112, 248, -0.3], [300, 242, 0.2], [284, 250, -0.5]]) order(x, y, r);
      g.save(); g.beginPath(); g.moveTo(L, 262); for (let x = L; x <= R; x += 20) g.lineTo(x, 264 + Math.sin(x * 0.018) * 5); g.lineTo(R, 330); g.lineTo(L, 330); g.closePath(); fill('#244f8a'); g.restore(); path(Array.from({ length: 63 }, (_, n) => [L + n * 20, 264 + Math.sin((L + n * 20) * 0.018) * 5])); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 44; n++) { const x = L + ((n * 57 + now * 26) % (R - L)); seg(x, 272 + (n % 3) * 7, x + 20, 272 + (n % 3) * 7, LAMP, 0.45, 1.1); }
      for (let n = 0; n < 34; n++) { const x = L + ((n * 97 + 11) % (R - L)), y = 236 + ((n * 31) % 24), o = ramp(k, (n % 7) * 0.08, 0.45 + (n % 7) * 0.08); if (o <= 0 || Math.abs(x - 200) > half + 10) continue; const h = 24 * o, w = Math.sin(now + n) * 1.5; seg(x, y, x + w, y - h, LEAF, 1, 1.5); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 5, y - h * 0.5, x + e * 9, y - h * 0.55); ink(LEAF, 0.9, 1.2); } if (n % 2) { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(x + w + Math.cos(t) * 3.6 * o, y - h + Math.sin(t) * 3.2 * o, 2.6 * o, 2.2 * o); fill(`rgba(${PINK},0.95)`); } ell(x + w, y - h, 1.8 * o, 1.8 * o); fill(`rgb(${GOLD})`); } }
      for (let n = 0; n < 5; n++) bird(lerp(-60, 330, k) - Math.abs(n - 2) * 24, 34 + n * 13, 0.42, now * 5 + n, 1);
    },
    // 水自己往低处流，月亮自己升上来，雁自己排成队往南飞
    self({ s, now, half }) {
      const k = ramp(s, 0.3, 7), HILL = (x) => (x < 60 ? 104 : x > 300 ? 236 : 104 + 132 * (1 - Math.cos(((x - 60) / 240) * Math.PI)) / 2); sky(); moon(lerp(318, 292, k), lerp(200, 52, k), 1); hills(212, L, R, 0.8); const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, HILL(x) + Math.sin(x * 0.05) * 2]); path([...pts, [R, 400], [L, 400]]); g.closePath(); fill('#172240'); path(pts); ink(PALE, 0.95, 1.5); for (let n = 0; n < 34; n++) { const x = L + n * 26, y = HILL(x); if (x < 290) seg(x, y + 12, x - 8, y + 44 + (n % 3) * 10, PALE, 0.2, 0.9); }
      for (const [x, z] of [[24, 0.9], [-70, 1.1], [-190, 1], [-320, 1.1]]) tree(x, HILL(x) + 2, z, now); g.fillStyle = '#244f8a'; g.fillRect(292, 232, 600, 200); seg(292, 232, R, 232, LAMP, 1, 1.5); for (let n = 0; n < 20; n++) { const x = 306 + ((n * 43 + now * 12) % 500); seg(x, 242 + (n % 4) * 10, x + 18, 242 + (n % 4) * 10, LAMP, 0.45, 1); }
      const flow = Array.from({ length: 40 }, (_, n) => { const x = 58 + (n / 39) * 242 * Math.min(1, 0.25 + k * 1.6); return [x, HILL(x) + 1]; }); path(flow); ink('70,120,186', 1, 10); path(flow); ink('130,180,240', 0.9, 5); dashed(() => { path(flow); ink('240,247,255', 1, 2.2); }, [12, 11], 0); for (let n = 0; n < 9; n++) { const u = (now * 0.24 + n / 9) % 1, x = 58 + u * 242; if (u < 0.25 + k * 1.6) { ell(x, HILL(x) - 1, 3, 1.8); fill(`rgba(${LAMP},0.95)`); } } ell(60, 104, 12, 5); fill('#3f78bd'); ink(LAMP, 1, 1.4);
      const X = lerp(-40, 214, k); for (let n = 0; n < 7; n++) { const m = Math.abs(n - 3); bird(X - m * 23, 46 + (n - 3) * 11, 0.44, now * 5 + n, 1); }
    },
    // 竹笋一根根冒出来，拔节，长成竹林
    bamboo({ s, now, half }) {
      const H = 196; sky(); daylight(0.18); hills(H, L, R, 0.9); ground(H, 0.8, '#13283a'); haze(200, 300, 220, 0.4, GOLD, 1.6); tufts(H + 12, 288, half, 0.35);
      for (const [x, y, h, d, ph] of CLUMP) { if (Math.abs(x - 200) > half + 30) continue; const k = ramp(s, 0.1 + d, 4 + d * 1.2), H1 = h * (0.12 + 0.88 * k), sw = Math.sin(now * 0.8 + ph) * 5 * k, X = (u) => x + sw * u * u; ell(x, y, 11, 3); fill('rgba(4,8,20,0.5)');
        if (k < 0.12) { shape([[x - 7, y], [x, y - 26], [x + 7, y]], '#6a5a3c', STRAW, 1, 1.3); for (const e of [-3, 1]) seg(x + e, y - 2, x + e * 0.2, y - 18, STRAW, 0.8, 1); continue; }
        const N = 7, w = 3.4 + (y - 206) * 0.05; for (let n = 0; n < N; n++) { const u0 = n / N, u1 = (n + 1) / N; seg(X(u0), y - H1 * u0, X(u1), y - H1 * u1, LEAF, 1, w * 2 * (1 - u0 * 0.45)); seg(X(u0), y - H1 * u0 - 1, X(u1), y - H1 * u1 + 1, '46,102,88', 1, w * 2 * (1 - u0 * 0.45) - 2.4); } for (let n = 1; n < N; n++) { const u = n / N, r = w * (1 - u * 0.45) + 1.3; seg(X(u) - r, y - H1 * u, X(u) + r, y - H1 * u, '206,240,220', 1, 1.7); }
        const lf = ramp(k, 0.45, 1); if (lf > 0) for (let n = 3; n < 8; n++) { const u = Math.min(1, n / N), e = n % 2 ? 1 : -1; for (const a of [0.15, 0.6, 1.05]) at(X(u), y - H1 * u, e > 0 ? a : Math.PI - a, () => { g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(13 * lf, -4, 26 * lf, 0); g.quadraticCurveTo(13 * lf, 4, 3, 0); fill('#4f9a84'); ink(LEAF, 1, 0.8); }); } }
    },
    // 一棵树从开花，到结青果，到果子熟透，枝子都压弯了
    fruit({ s, now, half }) {
      const H = 222, k = cl(s / 7.2), z = 2.02; sky(); daylight(0.3 * Math.sin(k * Math.PI)); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 288, half, 0.35); sides(228, 1.1); haze(200, 120, 170, 0.18 + 0.4 * ramp(k, 0.6, 1)); shadow(200, 246, 80, 8); tree(200, 244, z, now, 0.7);
      const bl = 1 - ramp(k, 0.22, 0.45), size = ramp(k, 0.3, 0.75), ripe = ramp(k, 0.6, 0.95); TREE.leaves.forEach(([lx, ly, , o], n) => { if (n % 3) return; const w = (Math.sin(now * 0.9 + 200) * 0.7 * -ly) / 90, x = 200 + (lx + w) * z, y = 244 + ly * z; if (bl > 0.01) { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + n; ell(x + Math.cos(t) * 5 * bl, y + Math.sin(t) * 5 * bl, 3.8 * bl, 3.2 * bl); fill(`rgba(${PINK},0.98)`); } ell(x, y, 2.4 * bl, 2.4 * bl); fill(`rgb(${GOLD})`); } if (size > 0.01) { const r = (6.5 + o * 2) * size, yy = y + 9 * size; seg(x, y, x, yy - r, BARK, 1, 1.3); if (ripe > 0) haze(x, yy, r * 2.2, 0.35 * ripe); ell(x, yy, r, r); fill('#7fae6a'); g.globalAlpha = ripe; ell(x, yy, r, r); fill(FRUIT); g.globalAlpha = 1; ink(WARM, 1, 1.2); } });
      for (let n = 0; n < 4; n++) { const f = ramp(s, 6 + n * 0.3, 6.7 + n * 0.3); if (f > 0) { const x = 142 + n * 40; ell(x, lerp(160, 256 + (n % 2) * 9, f * f), 8, 8); fill(FRUIT); ink(WARM, 1, 1.2); } }
      for (let n = 0; n < 20; n++) { const u = (now * 0.16 + n * 0.05) % 1, a = ramp(k, 0.18, 0.28) * (1 - ramp(k, 0.42, 0.52)); if (a > 0.01) { ell(110 + ((n * 47) % 180) + Math.sin(u * 9 + n) * 9, 120 + u * 134, 3, 2, u * 6); fill(`rgba(${PINK},${a})`); } }
    },
    // 大雨落下来，大树底下的母鸡和一窝蛋、两边的小苗，都淋不着
    cover({ s, now, half }) {
      const H = 214, k = ramp(s, 0.4, 2.4), z = lerp(1.6, 2.35, ramp(s, 0, 4)); sky(1 - 0.6 * k); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 288, half, 0.35); sides(222, 1.1); haze(200, 214, 130, 0.5 * ramp(s, 2, 6), GOLD, 1.2); const wide = 58 * z; dryRain(now, k, 280, half, (x, y) => y > 244 - 92 * z && Math.abs(x - 200) < wide && y > 244 - 92 * z + ((x - 200) / wide) ** 2 * 60);
      shadow(200, 252, 96, 9); tree(190, 244, z, now, 1.2); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, u = (now * 0.8 + n * 0.17) % 1, x = 200 + e * (wide - 2 + (n % 3) * 4); ell(x, lerp(120, 250, u * u), 1.8, 3.2); fill(`rgba(${LAMP},${0.9 * k * (1 - u * 0.5)})`); } for (const x of [118, 136, 276, 294]) millet(x, 256, 27, 0, now); hen(226, 260, 0.86, now, 0.4 + 0.5 * ramp(s, 2, 5));
    },
    // 枝上的窝：小鸟长大了，一只一只飞出去，树没有留它们
    nest({ s, now, half }) {
      const H = 256; sky(); daylight(0.3 * ramp(s, 0.5, 4)); hills(H, L, R, 0.9); ground(H); for (const [x, y, z] of [[-150, 262, 1.6], [560, 262, 1.6], [-330, 262, 1.4], [720, 262, 1.4]]) if (Math.abs(x - 200) < half + 90) tree(x, y, z, now);
      const limb = (pts, w) => { path(pts); ink(BARK, 1, w); path(pts); ink('92,72,76', 1, Math.max(1, w - 3)); }; limb([[18, 300], [30, 190], [22, 90], [36, -80]], 34); limb([[28, 214], [90, 196], [160, 190], [240, 176], [330, 182]], 11); limb([[178, 189], [226, 160], [262, 132]], 6); const leaf = (x, y, r) => { at(x, y, r + Math.sin(now * 1.2 + x) * 0.08, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(13, -9, 28, 0); g.quadraticCurveTo(13, 9, 0, 0); fill('#3f7f6e'); ink(LEAF, 1, 1.2); seg(3, 0, 24, 0, LEAF, 0.7, 0.8); }); }; for (const c of [[96, 194, -0.9], [118, 193, 0.8], [252, 176, 0.9], [286, 179, -0.8], [310, 181, 0.7], [330, 182, -0.2], [262, 132, -1.2], [262, 132, -0.3], [240, 149, 0.4], [226, 160, -1.7], [60, 204, -1.1]]) leaf(...c);
      haze(176, 168, 60, 0.55); const out = [2, 3.2, 4.4], bowl = () => { g.beginPath(); g.moveTo(130, 160); g.quadraticCurveTo(134, 196, 176, 196); g.quadraticCurveTo(218, 196, 222, 160); g.quadraticCurveTo(176, 174, 130, 160); g.closePath(); };
      ell(176, 160, 46, 9); fill('#2a2024'); ink(STRAW, 0.9, 1.4); [[150, 0], [176, 1], [202, 2]].forEach(([x, n]) => { const f = ramp(s, out[n], out[n] + 3); if (f <= 0) { const up = Math.abs(Math.sin(now * 2.4 + n * 1.3)) * 3; ell(x, 158 - up, 12, 13); fill('#8a6a44'); ink(WARM, 1, 1.5); ell(x + 2, 143 - up, 9, 8.5); fill('#b08a58'); ink(WARM, 1, 1.5); shape([[x + 10, 146 - up], [x + 20, 141 - up], [x + 10, 140 - up]], '#e8c46c', WARM, 1, 1); ell(x + 5, 141 - up, 1.7, 1.7); fill('#10131f'); } else bird(lerp(x, [214, 300, 366][n], f), lerp(153, [48, 74, 118][n], f) - Math.sin(Math.PI * f) * 18, lerp(0.52, 0.86, ramp(f, 0, 0.5)), now * 8 + n, 1); });
      bowl(); fill('#5b482f'); ink(STRAW, 1, 1.6); for (let n = 0; n < 17; n++) { const x = 136 + n * 5, y = 164 + 7 * Math.sin((n / 16) * Math.PI); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 10, x + (n % 2 ? 15 : 3), y + 20 * Math.sin(((n + 1) / 18) * Math.PI) + 3); ink(STRAW, 0.8, 1.1); }
    },
    // 干裂的田，云来了，下透了一场雨；田绿了，云走了，没有留下记号
    cloud({ s, now, half }) {
      const H = 196, wet = ramp(s, 2.2, 5), go = ramp(s, 5, 7.8), cx = lerp(lerp(-150, 200, ramp(s, 0, 2)), 470, go); sky(); daylight(0.34); hills(H, L, R, 0.9); g.fillStyle = '#4a3a38'; g.fillRect(L, H, R - L, 400); g.globalAlpha = wet; g.fillStyle = '#17383f'; g.fillRect(L, H, R - L, 400); g.globalAlpha = 1; seg(L, H, R, H, CLAY, 0.9, 1.4);
      for (let n = 0; n < 46; n++) { const x = L + ((n * 83) % (R - L)), y = 206 + ((n * 37) % 80); path([[x, y], [x + 14, y + 5], [x + 22, y - 2], [x + 38, y + 4]]); ink('20,14,22', 1 - wet, 2); seg(x + 14, y + 5, x + 10, y + 15, '20,14,22', 1 - wet, 1.6); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 40; n++) { const x = L + n * 31 + r * 11, y = 216 + r * 28; if (Math.abs(x - 200) > half + 10) continue; const k = ramp(s, 2.8 + ((n * 7) % 5) * 0.25, 6.4 + ((n * 7) % 5) * 0.2); millet(x, y, 11 + (30 + r * 8) * k, 0, now, (1 - k) * 5); }
      const rain = ramp(s, 1.8, 2.6) * (1 - ramp(s, 5, 6)); if (rain > 0.02) for (const [x, t, v] of DROPS) { const px = cx + ((x - 200) / 620) * 150, u = (t + now * 0.9 * v) % 1; seg(px, 78 + u * 160, px - 2, 90 + u * 160, LAMP, 0.75 * rain, 1.4); } cloud(cx, 60, 1.35);
    },
    // 他立了一根竿子就退开；瓠子藤顺着竿往上爬，到了顶上，想往哪边长就往哪边长
    vine({ s, now, half }) {
      const H = 232, k = cl((s - 0.9) / 6.4); sky(); hills(H, L, R, 0.9); soil(H, half); sides(236, 1.1); const drop = ramp(s, 0, 0.8); seg(196, H + 14 - (1 - drop) * 20, 196, 104 - (1 - drop) * 20, CLAY, 1, 5); seg(120, 104 - (1 - drop) * 20, 296, 104 - (1 - drop) * 20, CLAY, 1, 4.4); seg(286, H + 10 - (1 - drop) * 20, 286, 104 - (1 - drop) * 20, CLAY, 1, 4); seg(130, H + 10 - (1 - drop) * 20, 130, 104 - (1 - drop) * 20, CLAY, 1, 4);
      const main = (u) => (u < 0.5 ? [196 + Math.sin(u * 34) * 8, H - (H - 104) * u * 2] : [196 + (u - 0.5) * 2 * 128, 100 - Math.sin((u - 0.5) * 9) * 20 + ((u - 0.5) * 2) ** 3 * 30]), left = (u) => [196 - u * 118, 102 - Math.sin(u * 4) * 16 + u ** 3 * 46], draw = (f, q) => { const pts = []; for (let u = 0; u <= q; u += 0.02) pts.push(f(u)); if (pts.length > 1) { path(pts); ink(LEAF, 1, 3.4); path(pts); ink('46,102,88', 1, 1.4); } }; const q1 = cl(k * 1.15), q2 = cl((k - 0.44) * 1.9); draw(main, q1); draw(left, q2);
      const lf = (f, q, N) => { for (let n = 1; n < N; n++) { const u = n / N, o = ramp(q, u, u + 0.09); if (o <= 0) continue; const [x, y] = f(u), e = n % 2 ? 1 : -1; at(x, y, (e > 0 ? -0.4 : Math.PI + 0.4) + Math.sin(now + n) * 0.07, () => { g.scale(o, o); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(4, -15, 20, -13, 25, 0); g.bezierCurveTo(20, 13, 4, 15, 0, 0); fill('#3f7f6e'); ink(LEAF, 1, 1.2); for (const t of [-6, 0, 6]) seg(3, 0, 19, t, LEAF, 0.6, 0.8); }); } }; lf(main, q1, 13); lf(left, q2, 7);
      [[main, 0.62, q1], [main, 0.82, q1], [left, 0.4, q2], [left, 0.78, q2]].forEach(([f, u, q], n) => { const o = ramp(q, u + 0.05, u + 0.22); if (o <= 0) return; const [x, y] = f(u); at(x, y, Math.sin(now * 0.9 + n) * 0.06, () => { g.scale(o, o); seg(0, 0, 0, 12, LEAF, 1, 1.8); g.beginPath(); g.moveTo(-3, 10); g.bezierCurveTo(-6, 24, -17, 32, -15, 45); g.bezierCurveTo(-13, 58, 13, 58, 15, 45); g.bezierCurveTo(17, 32, 6, 24, 3, 10); g.closePath(); fill('#a8b878'); ink(WARM, 1, 1.5); }); });
      sage(lerp(214, 356, ramp(s, 0.8, 3.4)), lerp(170, 220, ramp(s, 0.8, 3.4)), 9, now);
    },
    // 往下看：地面上的树、屋子、人，底下是越深越暗的地方，最深处的金光托着每一样
    deep({ s, now, half }) {
      const H = lerp(196, 104, ramp(s, 0.4, 4)); sky(); hills(H, L, R, 0.8); g.fillStyle = '#17142c'; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, CLAY, 0.95, 1.6); const C = [200, H + 114], op = ramp(s, 1.6, 5); g.save(); g.beginPath(); g.rect(L, H + 1, R - L, 600); g.clip(); for (let n = 0; n < 8; n++) { const y0 = H + 2 + n * 23, top = (x) => y0 + (n ? Math.sin(x * 0.013 + n * 1.7) * 5 + Math.sin(x * 0.031 + n) * 2.5 : 0); g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, top(x)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fillStyle = `rgba(${Math.round(lerp(58, 5, n / 7))},${Math.round(lerp(48, 6, n / 7))},${Math.round(lerp(104, 18, n / 7))},${op})`; g.fill(); if (n) { g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, top(x)); ink(PURPLE, op * lerp(0.5, 0.14, n / 7), 1.1); } } g.restore();
      const glow = ramp(s, 3, 6); haze(...C, 60 + 6 * Math.sin(now * 1.4), 0.95 * glow); ell(...C, 6 * glow, 6 * glow); fill(`rgba(${WARM},${glow})`);
      THINGS.forEach(([kind, x, z], n) => { const k = ramp(s, 3.8 + (n % 7) * 0.24, 6.2 + (n % 7) * 0.24); if (k > 0 && Math.abs(x - 200) < half + 40) { const pts = []; for (let u = 0; u <= k; u += 0.05) pts.push([lerp(C[0], x, u ** 1.5), lerp(C[1], H + 2, u)]); pts.push([lerp(C[0], x, k ** 1.5), lerp(C[1], H + 1, k)]); path(pts); ink(GOLD, 0.75, 1.3); haze(x, H - 14, 26, 0.6 * ramp(k, 0.8, 1)); } if (kind === 'tree') tree(x, H + 1, z * 0.86, now); else if (kind === 'house') house(x, H, z, 0.9); else man(x, H - 7, 5.6); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
