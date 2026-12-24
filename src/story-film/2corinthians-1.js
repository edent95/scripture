// 《哥林多后书》第 1 章的画面：隔着海写信；得了安慰再去安慰别人；几乎丧命又被救；改了的行程；一切应许都是「是」。
// 谁是哪种光（全书一致，照哥林多前书、腓立比书）：保罗 橙，提摩太 淡绿 TIM，提多 青 TITUS，西拉 淡紫 SILAS；哥林多人与别的众人 蓝白；上帝、基督给的 金光（不画样子）；敌对、纷争 红。
//
// ── kor(K)：这卷书各章共用的零件，后面的章从这里 import ──
//   me 保罗；one 一点光；far 远处散着的人；stream(q, k) 沿 q(t) 流的金水；wallRoom(H) 屋里的泥灰墙；sill(x, y, w, h) 墙上的窗；boat 船；town(H) 两边的瓦顶屋；
//   coin / pile / purse / chest 钱币、一堆钱、钱袋、木箱；slab(x, y, w, h) 刻字的石版；balance 天平；quay 码头；bub 说出去的短弧；block 方石
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve } from './1corinthians-1.js';
import { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TILE, TIM, letterProps, scatter } from './philippians-1.js';

export const TITUS = '112,208,200', SILAS = '188,164,238', ASH = '120,112,132';
export { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TILE, TIM, scatter };
const FOLK = scatter(22, L, R, 238, 264, 53, 30).filter(([x]) => x < -14 || x > 414);

export const kor = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, seg, ship, haze, fade, poly, box, paul, people, flow, tileHouse } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, r = 5.6, c = LAMP, a = 1) => light(x, y, r, c, a);
  const far = (now, a = 0.6) => people(FOLK, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  /** 沿 q(t) 流到 k 的一道水。c 颜色，w 粗细 */
  const stream = (q, k, now, { c = GOLD, w = 5, core = '255,226,158', n = 8, a = 1 } = {}) => { if (k <= 0.01 || a <= 0.01) return; const P = []; for (let m = 0; m <= 24 * k; m++) P.push(q(m / 24)); if (P.length < 2) return; path(P); ink(c, 0.3 * a, w + 6); path(P); ink(core, 0.9 * a, w); flow(q, now, { n, k, sp: 0.6, r: Math.max(1.2, w * 0.28), c: '255,250,230', a: 0.8 * a }); };
  /** 屋里：泥灰墙、木梁、泥地 */
  const wallRoom = (H, { half = 420, tone = '#231e30', warm = 0.4, beam = 14 } = {}) => {
    g.fillStyle = tone; g.fillRect(L, -400, R - L, H + 400); const x0 = Math.max(L, 180 - half), x1 = Math.min(R, 220 + half); g.beginPath(); for (let n = 0; n < 70; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = 40 + ((n * 0.381) % 1) * (H - 50); if (x < x0 || x > x1) continue; g.moveTo(x, y); g.lineTo(x + 9, y + ((n % 3) - 1)); } ink(CLAY, 0.13, 1);
    box(L, beam, R - L, 9, '#4a3428', CLAY, 0.7, 1.1); for (let x = L + 30; x < R; x += 76) box(x, beam - 12, 13, 12, '#4a3428', CLAY, 0.6, 1); g.fillStyle = '#15111f'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.55, 1.2); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, H + n * n * 3.6); g.lineTo(R, H + n * n * 3.6); } ink(CLAY, 0.13, 0.8); haze(200, H * 0.55, 230, 0.35 * warm, '244,176,96');
  };
  /** 墙上的木窗，中心 (x, y)；view 画窗外（已经裁好） */
  const sill = (x, y, w, h, view) => { g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); g.fillStyle = '#0a1226'; g.fillRect(x - w / 2, y - h / 2, w, h); view?.(); g.restore(); box(x - w / 2, y - h / 2, w, h, null, CLAY, 1, 2.6); box(x - w / 2 - 7, y + h / 2, w + 14, 6, '#5a4030', CLAY, 1, 1.2); };
  const boat = (x, y, z, now, sail = 1, flip = 1) => at(x, y + Math.sin(now * 1.1) * 1.5, Math.sin(now * 0.8) * 0.025, () => { g.scale(z * flip, z); ship({ sail }); });
  const town = (H, lit = 0.6) => [[-330, 80, 54], [-228, 84, 62], [-120, 80, 52], [520, 84, 58], [620, 80, 50], [728, 88, 60]].forEach(([x, w, h]) => tileHouse(x, H, w, h, lit));
  const coin = (x, y, r = 7, a = 1) => { ell(x, y, r, r * 0.42); fill(`rgba(150,112,52,${a})`); ink('255,214,130', a, 1.1); ell(x, y - 0.4, r * 0.6, r * 0.22); ink('255,226,158', 0.7 * a, 0.8); };
  /** 一小堆钱，n 枚，底在 (x, y) */
  const pile = (x, y, n, r = 7) => { let w = Math.max(1, Math.ceil(Math.sqrt(n * 1.8))), row = 0, c = 0; for (let k = 0; k < n; k++) { if (c >= w) { c = 0; row++; w = Math.max(1, w - 1); } coin(x + (c - (w - 1) / 2) * r * 1.5 + (row % 2) * 1.5, y - row * r * 0.62, r); c++; } };
  const purse = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-6, -24); g.bezierCurveTo(-24, -14, -20, 0, -9, 0); g.lineTo(9, 0); g.bezierCurveTo(20, 0, 24, -14, 6, -24); g.lineTo(11, -31); g.quadraticCurveTo(0, -27, -11, -31); g.closePath(); fill('#5a3d2c'); ink(CLAY, 1, 1.4); seg(-7, -24, 7, -24, GOLD, 1, 2.2); g.beginPath(); g.moveTo(7, -24); g.quadraticCurveTo(16, -20, 14, -12); ink(GOLD, 1, 1.4); for (const d of [-7, 0, 7]) { g.beginPath(); g.moveTo(d * 0.5, -22); g.quadraticCurveTo(d * 1.7, -12, d * 1.2, -3); ink(CLAY, 0.4, 0.9); } }));
  /** 木箱，底在 (x, y)；open 盖子掀开多少，glow 里面多亮 */
  const chest = (x, y, w, h, { open = 0, glow = 0 } = {}) => { if (glow > 0.01) haze(x, y - h, w * 0.9, 0.8 * glow); const d = w * 0.1, t = y - h, shut = open <= 0.02; if (!shut) { const H = h * 0.55 * open; poly([[x - w / 2, t], [x - w / 2 + d, t - H], [x + w / 2 - d, t - H], [x + w / 2, t]], '#3c2a20', CLAY, 1, 1.4); } else box(x - w / 2 - 2, t - h * 0.22, w + 4, h * 0.22, '#5e4231', CLAY, 1, 1.4); box(x - w / 2, t, w, h, '#4e3628', CLAY, 1, 1.5); for (const q of [0.33, 0.66]) seg(x - w / 2, t + h * q, x + w / 2, t + h * q, CLAY, 0.35, 0.9); const lid = shut ? h * 0.22 : 0; for (const e of [-0.36, 0.36]) box(x + e * w - 3, t - lid, 6, h + lid, '#7a5a34', BRONZE, 0.95, 1); if (shut) box(x - 5, t - 4, 10, 11, '#8a6a3a', GOLD, 1, 1.1); };
  /** 刻着字的石版，底边中点 (x, y)。cut 刻到哪里 */
  const slab = (x, y, w, h, { a = 1, glow = 0, rows = 0, c = LAMP, f = '#33406a', seed = 5, cut = 1 } = {}) => fade(a, () => { if (glow > 0.01) haze(x, y - h / 2, h, 0.7 * glow); poly([[x - w / 2, y], [x - w / 2 + 1, y - h + 4], [x - w / 2 + 5, y - h], [x + w / 2 - 4, y - h + 1], [x + w / 2, y - h + 5], [x + w / 2 - 1, y]], f, c, 1, 1.6); const n = rows || Math.floor((h - 14) / 12); g.beginPath(); carve(g, x, y - h / 2 + 1, w - 16, n, (h - 14) / n, { k: cut, z: Math.min(1.5, (h - 14) / n / 9), m: seed * 3 }); ink(c, 0.85, 1.1); });
  /** 天平：柱脚在 (x, y)，tilt 正 = 右边沉；left / right 画盘里的东西（原点在盘心） */
  const balance = (x, y, w, h, tilt, left, right) => { box(x - 26, y - 7, 52, 7, '#4a3428', BRONZE, 1, 1.4); seg(x, y - 7, x, y - h, BRONZE, 1, 4); const a = tilt * 0.26, dx = Math.cos(a) * w, dy = Math.sin(a) * w; seg(x - dx, y - h - dy, x + dx, y - h + dy, BRONZE, 1, 3.4); ell(x, y - h, 4.6, 4.6); fill('#8a6a3a'); ink(FAIR, 1, 1.2); for (const [e, f] of [[-1, left], [1, right]]) { const px = x + e * dx, py = y - h + e * dy, D = h * 0.5; for (const q of [-1, 1]) seg(px, py, px + q * 32, py + D, BRONZE, 0.9, 1.1); g.beginPath(); g.moveTo(px - 36, py + D); g.quadraticCurveTo(px, py + D + 20, px + 36, py + D); g.closePath(); fill('#5b4334'); ink(BRONZE, 1, 1.6); if (f) at(px, py + D, 0, f); } };
  /** 石砌码头：从 x0 到 x1，面在 y */
  const quay = (x0, x1, y) => { box(x0, y, x1 - x0, 130, '#1c2849', PALE, 0.9, 1.4); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(x0, y + r * 14); g.lineTo(x1, y + r * 14); for (let x = x0 + (r % 2) * 14; x < x1; x += 30) { g.moveTo(x, y + (r - 1) * 14); g.lineTo(x, y + r * 14); } } ink(PALE, 0.25, 0.8); for (const x of [x1 - 14, x1 - 60]) if (x > x0) box(x - 4, y - 12, 8, 12, '#4a3428', CLAY, 0.95, 1.2); };
  /** 说话：从 (x, y) 朝 dir（1 右、-1 左、0 上）散开的几段短弧 */
  const bub = (x, y, dir, now, a = 1, c = LAMP, r = 46) => { if (a <= 0.01) return; const m = dir > 0 ? 0 : dir < 0 ? Math.PI : -Math.PI / 2; for (let n = 0; n < 3; n++) { const t = (now * 0.32 + n / 3) % 1; g.beginPath(); g.arc(x, y, 9 + t * r, m - 0.42, m + 0.42); ink(c, 0.9 * a * (1 - t), 1.5); } };
  /** 一块方石，左上角 (x, y) */
  const block = (x, y, w, h, c = PALE, f = '#2b3a68') => { box(x, y, w, h, f, c, 1, 1.4); seg(x + 4, y + h - 4, x + w * 0.5, y + h - 4, c, 0.4, 0.8); seg(x + w - 4, y + 4, x + w - 4, y + h * 0.5, c, 0.4, 0.8); };
  return { ...K, me, one, far, step, stream, wallRoom, sill, boat, town, coin, pile, purse, chest, slab, balance, quay, bub, block };
};

export const BEATS = [
  { at: '奉上帝的旨意', set: 'desk', dur: 7, p: {} },
  { at: '希腊南部的港口大城', set: 'port', dur: 7, p: {} },
  { at: '白白给的好意', set: 'grace', dur: 6.5, p: {} },
  { at: '一切患难中', set: 'relay', dur: 8, p: {} },
  { at: '我们的安慰也照样', set: 'streams', dur: 7.5, p: {} },
  { at: '怎样分担苦难', set: 'pole', dur: 7.5, p: {} },
  { at: '被压得太重', set: 'beam', dur: 7.5, p: {} },
  { at: '那使死人复活的上帝', set: 'tomb', dur: 7.5, p: {} },
  { at: '将来也要救', set: 'gaps', dur: 8, p: {} },
  { at: '用祈求一同帮助我们', set: 'prayers', dur: 7.5, p: {} },
  { at: '上帝所赐的圣洁和真诚', set: 'openhouse', dur: 7, p: {} },
  { at: '读得到、也明白的', set: 'read', dur: 7.5, p: {} },
  { at: '你们也是我们可夸的', set: 'day', dur: 7, p: {} },
  { at: '经过你们那里到马其顿', set: 'map', dur: 8, p: {} },
  { at: '同时有「是，是」又有「不，不」', set: 'gate', dur: 7, p: { yes: 0 } },
  { at: '在他里面只成了「是」', set: 'gate', dur: 7, p: { yes: 1 } },
  { at: '不论有多少', set: 'lamps', dur: 8, p: {} },
  { at: '又膏了我们', set: 'oil', dur: 7, p: {} },
  { at: '作定金', set: 'seal', dur: 7.5, p: {} },
  { at: '我没有再到哥林多去', set: 'quay', dur: 7, p: {} },
  { at: '凭着信站立的', set: 'raise', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), gate: { yes: 0 } };

const HOMES = [[62, 196, 58, 40], [146, 188, 62, 44], [244, 192, 66, 46], [334, 198, 58, 40], [100, 244, 64, 42], [204, 250, 70, 46], [306, 248, 64, 44]];

const sets = (K0) => {
  const K = kor(K0), { g, at, bale, coin, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, table, rays, papyrus, letter, inkpot, milestone, flow, tileHouse, room, temple, me, one, far, step, stream, wallRoom, sill, boat, town, chest, quay, block } = K;
  return {
    desk({ s, now, half }) {
      const H = 226; wallRoom(H, { half }); sill(64, 92, 62, 58, () => { sky(1); moon(52, 82, 0.9, 0); water(2, 5, 0.03, 104); });
      lamp(322, 128, 0.95, now); box(292, 129, 60, 5, '#5a4030', CLAY, 1, 1.1); papyrus(214, 148, 178, 86, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6) * 0.45, pen: ramp(s, 1, 1.4) }); table(214, 205, 190, 40); inkpot(150, 203, 0.95); letter(268, 198, 36, 0.05);
      me(94, 204, 10, now); one(344, 210, 7, TIM); jar(-46, H + 8, 52, 0.8); jar(454, H + 8, 58, 0.8);
    },
    port({ s, now }) {
      // 哥林多在窄窄的陆地上，两边都是海；一艘船把信带来，灯沿着海岸一片片亮
      sky(1); moon(330, 40, 1, 0); hills(180, L, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, 178, R - L, 60); const k = ramp(s, 1.6, 6); poly([[96, 190], [128, 146], [152, 134], [176, 84], [204, 78], [232, 92], [252, 132], [290, 150], [320, 190]], '#16213f', PALE, 0.7, 1.1); temple(206, 182, 84, 54, 1);
      [[70, 0.5], [116, 0.2], [148, 0], [266, 0.1], [304, 0.3], [350, 0.5]].forEach(([x, d], n) => tileHouse(x, 198 + (n % 2) * 6, 34, 24, ramp(k, d, d + 0.4))); [[-60, 0.6], [-150, 0.7], [-240, 0.8], [440, 0.6], [540, 0.7], [650, 0.8]].forEach(([x, d]) => tileHouse(x, 200, 36, 24, ramp(k, d, d + 0.2)));
      water(2, 7, 0.05, 194); const x = lerp(-70, 116, ramp(s, 0, 5)); boat(x, 246, 0.74, now); [[196, 214], [214, 208], [232, 215], [250, 209]].forEach(([a, b]) => one(a, b, 4.8, LAMP, k));
    },
    grace({ s, now }) {
      sky(0.9); hills(170, L, R, 0.7); ground(172, 0.4); const k = ramp(s, 0.3, 4.6); haze(200, 10, 210, 0.8 * k);
      HOMES.forEach(([x, y, w, h], n) => { const q = ramp(s, 0.8 + n * 0.4, 2.2 + n * 0.4); if (n === 4) haze(200, 210, 210, 0.35 * k); tileHouse(x, y, w, h, q); one(x + w * 0.34, y + 6, 5, LAMP, 0.5 + 0.5 * q); }); [[-70, 216], [-180, 236], [-290, 210], [470, 220], [580, 240], [690, 214]].forEach(([x, y]) => tileHouse(x, y, 62, 42, k));
      for (let n = 0; n < 64; n++) { const t = (now * 0.13 + n * 0.7549) % 1, x = 200 + (((n * 0.5698) % 1) - 0.5) * 420; ell(x + Math.sin(t * 5 + n) * 6, lerp(-20, 232, t), 1.9, 1.9); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }
    },
    relay({ s, now }) {
      // 他的灯先从上面得了火，再拿去一盏一盏点亮别人的
      const H = 224; scene(H, 0.8, 0.6); const a = ramp(s, 0.4, 1.8), X = [150, 224, 298, 366]; stream((t) => [66 + Math.sin(t * 5) * 6, lerp(-60, 172, t)], a, now, { w: 3, a: 1 - ramp(s, 2, 2.8) });
      X.forEach((x, n) => { const q = ramp(s, 3 + n * 1.15, 3.7 + n * 1.15); box(x - 20, 190, 40, 34, '#26335a', PALE, 0.95, 1.3); box(x - 24, 185, 48, 6, '#2d3c6a', PALE, 0.95, 1.1); lamp(x, 185, 0.95, now, q); one(x + 8, 246, 6.4, LAMP, 0.4 + 0.6 * q); if (q > 0.02) haze(x, 232, 50, 0.5 * q); });
      const w = cl((s - 2.2) / 4.6), x = lerp(66, 336, ease(w)); haze(x, 200, 60, 0.6 * a, '244,176,96'); lamp(x + 14, 170 - 6 * Math.sin(w * 20), 0.9, now, a); me(x - 16, 240 - step(now, w > 0 && w < 1), 9, now); far(now);
    },
    streams({ s, now }) {
      const H = 232; scene(H, 0.7, 0.4); const k = ramp(s, 0.4, 5.4), y = lerp(206, 142, k); // 灰沉沉的苦和金色的安慰一起倒进来，一样多
      poly([[84, 128], [100, 218], [300, 218], [316, 128]], '#141a2e', null); g.save(); path([[84, 128], [100, 218], [300, 218], [316, 128]]); g.closePath(); g.clip(); g.fillStyle = 'rgba(112,64,72,0.95)'; g.fillRect(80, y, 120, 100); g.fillStyle = 'rgba(232,184,92,0.95)'; g.fillRect(200, y, 120, 100); for (let n = 0; n < 5; n++) { const P = (x0, x1) => { const q = []; for (let x = x0; x <= x1; x += 6) q.push([x, y + n * 14 + Math.sin(x * 0.09 + now * 1.6 + n) * 2]); return q; }; path(P(80, 200)); ink('224,150,140', 0.7 - n * 0.1, 1.2); path(P(200, 320)); ink('255,240,196', 0.9 - n * 0.12, 1.2); } g.restore();
      haze(258, 150, 110, 0.7 * k); path([[78, 128], [98, 222], [302, 222], [322, 128]]); ink(CLAY, 1, 5); box(150, 222, 100, 10, '#4a3428', CLAY, 1, 1.4);
      stream((t) => [lerp(96, 142, t), lerp(-50, y, t * t)], ramp(s, 0, 1), now, { c: RED, core: '196,112,108', w: 8 }); stream((t) => [lerp(304, 258, t), lerp(-50, y, t * t)], ramp(s, 0, 1), now, { w: 8 });
      me(48, 244, 8, now); one(350, 244, 6); one(372, 238, 5.4); far(now);
    },
    pole({ s, now }) {
      // 一根扁担两头抬，抬着重担上坡；到了坡顶放下，一起吃饼
      sky(0.9); hills(180, L, R, 0.8); const G = (x) => 246 - 60 * ease(cl((x + 40) / 420)), P = []; for (let x = L; x <= R; x += 14) P.push([x, G(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#141e3a'); ink(PALE, 0.85, 1.4); for (let n = 1; n < 5; n++) { path(P.map(([x, y]) => [x, y + n * n * 3.4])); ink(PALE, 0.16, 0.7); }
      const k = ramp(s, 0, 4.8), x = lerp(60, 236, k), d = ramp(s, 5, 6), a = [x - 66, G(x - 66) - 26], b = [x + 66, G(x + 66) - 26], j = step(now, k < 1); milestone(352, G(352), 26);
      fade(1 - d, () => seg(a[0] - 12, a[1] - 14 - j + 2, b[0] + 12, b[1] - 14 - j - 2, CLAY, 1, 4)); const my = (a[1] + b[1]) / 2 - 12 - j; fade(1 - d, () => { seg(x - 10, my - 2, x, my + 14, CLAY, 1, 1.4); seg(x + 8, my - 2, x, my + 14, CLAY, 1, 1.4); }); bale(x, lerp(my + 60, G(x) + 2, d), 66, 46, 1); haze(x, G(x) - 30, 90, 0.6 * d); me(a[0], a[1] + 10 - j, 10, now); one(b[0], b[1] + 10 - j, 9);
      if (d > 0) { loaf(x - 46, G(x - 46) + 14, 1.5 * d); loaf(x + 46, G(x + 46) + 14, 1.5 * d); }
    },
    beam({ s, now }) {
      // 一根木梁架在两块石头上，石块一块块压上来，梁弯了、裂了
      const H = 236, k = cl(s / 6.4); sky(1 - 0.6 * k); hills(H, L, R, 0.4); ground(H); const b = 34 * k * k, Y = (x) => 170 + b * (1 - ((x - 200) / 140) ** 2); block(38, 178, 40, 58); block(322, 178, 40, 58);
      const P = [], Q = []; for (let x = 46; x <= 354; x += 11) { P.push([x, Y(x)]); Q.push([x, Y(x) + 11]); } path([...P, ...Q.reverse()]); g.closePath(); fill('#5a4030'); ink(CLAY, 1, 1.6); path(P.map(([x, y]) => [x, y + 6])); ink(CLAY, 0.4, 0.9);
      const S = [[120, 0], [164, 0], [208, 0], [252, 0], [142, 1], [186, 1], [230, 1], [164, 2], [208, 2]]; S.forEach(([x, r], n) => { const q = ease(cl(k * 10.5 - n)); if (q > 0) at(x + 20, Y(x + 20) - r * 28, ((n % 3) - 1) * 0.02, () => block(-20, -28 - (1 - q) * 80, 41, 28)); });
      const c = ramp(s, 3.6, 6.4); path([[196, Y(196) + 11], [202, Y(200) + 6], [197, Y(200) + 3], [204, Y(200)]]); ink('10,8,14', c, 3); path([[210, Y(210) + 11], [214, Y(212) + 6]]); ink('10,8,14', c, 2.4); for (let n = 0; n < 6; n++) { const t = (now * 0.6 + n / 6) % 1; ell(200 + (n - 3) * 5, Y(200) + 12 + t * 20, 1.2, 1.2); fill(`rgba(${CLAY},${c * (1 - t)})`); }
      me(200, 232, 9 - 3.4 * k, now, 1 - 0.55 * k); one(16, 244, 5.6, LAMP, 0.8); one(388, 244, 5.6, LAMP, 0.8);
    },
    tomb({ s, now }) {
      // 封住的石洞里一盏灭了的灯；石头滚开，光进来，灯又着了
      const H = 228, k = ramp(s, 1.4, 4), q = ramp(s, 3.6, 5.4); sky(1 - 0.3 * k); hills(170, L, R, 0.7); ground(H); poly([[L, H], [L, 150], [-60, 120], [30, 92], [110, 58], [210, 48], [300, 70], [380, 106], [470, 132], [R, 160], [R, H]], '#1a2442', PALE, 0.9, 1.5); g.beginPath(); for (const [x, y, u, v] of [[52, 110, 78, 132], [120, 74, 136, 104], [300, 92, 322, 126], [348, 118, 372, 150], [20, 150, 44, 176], [240, 62, 262, 84]]) { g.moveTo(x, y); g.lineTo(u, v); g.lineTo(u - 6, v + 18); } ink(PALE, 0.35, 1);
      g.beginPath(); g.rect(126, 116, 112, H - 116); fill('#060913'); ink(PALE, 1, 2.2); haze(182, 190, 110, 0.95 * k); box(140, 200, 84, 12, '#33406a', PALE, 0.9, 1.2); lamp(184, 200, 1.15, now, q);
      const x = lerp(182, 306, k); at(x, 172, (x - 182) / 58, () => { ell(0, 0, 58, 58); fill('#2b3759'); ink(LAMP, 1, 2); ell(0, 0, 50, 50); ink(LAMP, 0.3, 1); for (const [a, b, c, d] of [[-30, -18, -8, -30], [10, 20, 34, 12], [-20, 24, -4, 36], [18, -28, 32, -10]]) seg(a, b, c, d, LAMP, 0.5, 1); }); far(now);
    },
    gaps({ s, now }) {
      // 路上三道深沟，每到一道，金色的桥板先铺过去
      sky(1); hills(172, L, R, 0.9); g.fillStyle = '#04060d'; g.fillRect(L, 190, R - L, 300); const H = 190, G = [[84, 128], [190, 238], [300, 348]], k = cl(s / 7.4), X = lerp(20, 262, ease(k)); let a = L; for (const [u, v] of [...G, [R, R]]) { poly([[a, H], [u, H], [u + 5, H + 16], [u + 3, H + 32], [u + 13, H + 52], [u + 11, H + 72], [u + 19, H + 96], [u + 21, 420], [a - 21, 420], [a - 18, H + 90], [a - 9, H + 66], [a - 12, H + 48], [a - 3, H + 30], [a - 6, H + 14]], '#1f2d54', PALE, 0.95, 1.5); for (let n = 1; n < 5; n++) seg(Math.max(a + 6, L), H + n * 20, u - 8, H + n * 20, PALE, 0.16, 0.8); a = v; }
      G.forEach(([u, v], n) => { const q = n < 2 ? ramp(k, 0.02 + n * 0.36, 0.2 + n * 0.36) : ramp(s, 6, 7.6); if (q <= 0) return; haze((u + v) / 2, H, 46, 0.8 * q); const e = lerp(u - 6, v + 6, q); box(u - 6, H - 5, e - u + 6, 6, '#a87c38', '255,226,158', 1, 1.4); for (let x = u; x < e - 4; x += 9) seg(x, H - 5, x, H + 1, FAIR, 0.8, 1); });
      me(X, H - 13 - step(now, k < 1), 9, now); one(X - 22, H - 11 - step(now + 1, k < 1), 6, TIM); milestone(276, H, 24);
    },
    prayers({ s, now }) {
      const H = 226; scene(H, 0.9, 0.7); const up = ramp(s, 0.4, 3), dn = ramp(s, 3, 4.6), th = ramp(s, 5, 7), C = [204, 44]; [[46, 214, 66, 46], [118, 232, 64, 44], [-60, 226, 70, 48], [-150, 234, 66, 44], [470, 226, 70, 48], [570, 232, 70, 46]].forEach(([x, y, w, h]) => tileHouse(x, y, w, h, 0.9));
      [[26, 238], [58, 246], [84, 236], [110, 252], [142, 246], [160, 236]].forEach(([x, y], n) => { one(x, y, 5.8); flow((t) => [lerp(x, C[0], ease(t)), lerp(y - 8, C[1], t) - Math.sin(Math.PI * t) * 14], now, { n: 6, k: up, sp: 0.2, ph: n * 0.17, c: LAMP, r: 1.9, a: 1 - 0.4 * th }); });
      haze(...C, 110, 0.9 * Math.max(up * 0.6, dn)); light(...C, 9, GOLD, up); stream((t) => [lerp(204, 322, t), lerp(50, 226, t * t)], dn, now, { w: 4 }); haze(322, 234, 80, 0.8 * dn); me(322, 236, 10, now); one(350, 244, 6, TIM); if (th > 0) for (const e of [-1, 0, 1]) flow((t) => [322 + e * 16 + Math.sin(t * 6 + e) * 6, lerp(222, 70, t)], now, { n: 5, k: th, sp: 0.18, ph: e * 0.3 + 0.4, c: '255,196,140', r: 2 });
    },
    openhouse({ s, now }) {
      // 门窗一扇扇打开，里外都看得见
      const H = 232; scene(H, 0.9, 0.6); town(H, 0.4); box(66, 92, 268, H - 92, '#1c2849', PALE, 1, 1.8); poly([[59, 94], [73, 77], [327, 77], [341, 94]], TILE, CLAY, 1, 1.6); g.beginPath(); for (let n = 1; n < 18; n++) { g.moveTo(lerp(73, 327, n / 18), 77); g.lineTo(lerp(59, 341, n / 18), 94); } ink(CLAY, 0.45, 0.9);
      const leafs = (x, y, w, h, q) => { haze(x, y + h / 2, w * 1.5, 0.75 * q, '250,196,110'); box(x - w / 2, y, w, h, '#0a1020', CLAY, 1, 1.6); g.fillStyle = `rgba(250,200,120,${0.92 * q})`; g.fillRect(x - w / 2 + 1, y + 1, w - 2, h - 2); for (const e of [-1, 1]) { const W = (w / 2) * lerp(1, 0.55, q), x0 = x + (e * w) / 2, x1 = q < 0.5 ? x0 - e * W * (1 - 2 * q) : x0 + e * W * (2 * q - 1); poly([[x0, y], [x1, y + 4 * q], [x1, y + h - 4 * q], [x0, y + h]], '#5a3d26', CLAY, 1, 1.3); } };
      leafs(112, 128, 40, 42, ramp(s, 0.4, 2)); leafs(288, 128, 40, 42, ramp(s, 1.8, 3.4)); leafs(200, 130, 56, H - 131, ramp(s, 3.2, 5)); fade(ramp(s, 4.4, 5.6), () => { table(200, 204, 40, 24); loaf(200, 202, 1.1); }); me(142, 246, 9, now); one(116, 242, 6, TIM); [[250, 246], [276, 240], [306, 248], [334, 240]].forEach(([x, y]) => one(x, y, 5.8)); far(now);
    },
    read({ s, now }) {
      // 念信的屋子：听的人原本只亮了几个，一行行念下去，都亮了
      const H = 236; scene(H, 0.9, 0.5); town(H, 0.4); room(200, H, 330, 176, { now, hang: false }); lamp(76, 128, 0.8, now); box(56, 129, 40, 5, '#5a4030', CLAY, 1, 1); lamp(330, 128, 0.8, now); box(306, 129, 40, 5, '#5a4030', CLAY, 1, 1); const k = cl(s / 6.6); papyrus(200, 134, 170, 78, { write: lerp(0.34, 1, k) });
      [[66, 206], [96, 222], [124, 200], [152, 218], [182, 204], [214, 220], [244, 202], [274, 220], [304, 204], [334, 220]].forEach(([x, y], n) => { const q = [1, 4, 8].includes(n) ? 1 : ramp(k, 0.1 + ((n * 0.618) % 1) * 0.6, 0.3 + ((n * 0.618) % 1) * 0.6); if (q > 0.02) haze(x, y, 34, 0.55 * q); one(x, y, 6.2, LAMP, 0.35 + 0.65 * q); });
    },
    day({ s, now }) {
      // 天亮了，海两边的人互相望见，光照过去又照回来
      const k = ramp(s, 0.2, 4), sy = lerp(206, 150, k); sky(1 - k * 0.8); dawn(0.85 * k); haze(200, 176, 190, 0.9 * k); light(200, sy, 22, GOLD, k); if (k > 0.5) rays(200, sy, 30, 74, now, (k - 0.5) * 2); water(2, 7, 0.03, 182); for (const e of [-1, 1]) { const x = (u) => 200 + e * u; poly([[x(66), 330], [x(76), 214], [x(104), 198], [x(620), 190], [x(620), 330]], '#1a2646', PALE, 0.9, 1.5); tileHouse(x(172), 200, 44, 32, 0.6); tileHouse(x(270), 200, 60, 42, 0.6); }
      me(108, 214, 9, now); one(84, 220, 6, TIM); one(62, 214, 5.6, SILAS); [[296, 214], [318, 222], [340, 214], [364, 224]].forEach(([x, y]) => one(x, y, 6)); const q = ramp(s, 3.4, 5.6); flow((t) => [lerp(118, 292, t), 206 - Math.sin(Math.PI * t) * 34], now, { n: 8, k: q, sp: 0.2, c: '255,190,130', r: 2.2 }); flow((t) => [lerp(292, 118, t), 212 - Math.sin(Math.PI * t) * 12], now, { n: 8, k: q, sp: 0.2, c: LAMP, r: 2.2 });
    },
    map({ s, now }) {
      // 从上往下看：海与岸。以弗所在右，哥林多在左下，马其顿在上，犹太在右下的远处
      g.fillStyle = '#0b1530'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); for (let n = 0; n < 60; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = -40 + ((n * 0.381) % 1) * 330; g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - 4, x + 10, y); g.quadraticCurveTo(x + 15, y + 4, x + 20, y); } ink(PALE, 0.22, 0.9);
      const land = (P) => { path(P); g.closePath(); fill('#26345c'); ink(CLAY, 0.95, 1.7); }; land([[L, -300], [R, -300], [R, 8], [330, 14], [280, 36], [236, 30], [222, 52], [196, 44], [176, 58], [150, 60], [146, 92], [128, 120], [146, 150], [140, 178], [104, 182], [80, 196], [40, 170], [10, 110], [L, 90]]); land([[88, 192], [128, 190], [152, 206], [140, 226], [146, 250], [122, 240], [104, 256], [84, 234], [66, 214]]); land([[R, 40], [420, 44], [350, 56], [322, 88], [340, 118], [312, 146], [330, 180], [372, 196], [470, 200], [560, 214], [580, 300], [R, 330]]);
      const E = [330, 128], C = [116, 204], M = [186, 36], J = [440, 262], legs = [[E, C, -26], [C, M, 40], [M, C, 62], [C, J, -20]], pos = (i, t) => { const [a, b, h] = legs[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), q = Math.sin(Math.PI * t) * h; return [lerp(a[0], b[0], t) - (dy / l) * q, lerp(a[1], b[1], t) + (dx / l) * q]; };
      const k = cl(s / 7) * 4; for (let i = 0; i < 4; i++) for (let m = 1; m < 22; m++) if (m / 22 <= k - i) { const [x, y] = pos(i, m / 22); ell(x, y, 2, 2); fill(`rgba(${PAUL},0.95)`); } [[E, 0], [C, 1], [M, 2]].forEach(([[x, y], n]) => { const on = k >= n - 0.02 ? 1 : 0.4; haze(x, y, 34, 0.6 * on, n === 1 ? LAMP : '244,176,96'); tileHouse(x - 8, y + 4, 18, 11, on); tileHouse(x + 12, y + 8, 18, 11, on); });
      const i = Math.min(3, Math.floor(k)), [px, py] = pos(i, Math.min(1, k - i)); me(px, py - 4, 6.4, now);
    },
    gate({ s, now, p }) {
      // 一扇门开开关关，拿不定；到了「是」，门大大敞开，再也不关
      const H = 230; scene(H, 0.8, 0.6); town(H, 0.4); const y = ease(p.yes), wob = (e) => 0.3 + 0.3 * e * Math.sin(Math.min(s, 6.2) * 2.1 + 1.2), O = (e) => lerp(wob(e), 1, y), o = O(1); haze(200, 160, lerp(40, 190, y), 0.9 * y);
      box(120, 66, 160, H - 66, '#25325a', PALE, 1, 1.8); for (let r = 0; r < 7; r++) { seg(120, 88 + r * 21, 280, 88 + r * 21, PALE, 0.22, 0.9); for (let m = 0; m < 5; m++) seg(134 + m * 32 + (r % 2) * 14, 67 + r * 21, 134 + m * 32 + (r % 2) * 14, 88 + r * 21, PALE, 0.2, 0.9); } box(112, 58, 176, 9, '#2d3c6a', PALE, 1, 1.4); box(150, 98, 100, H - 98, '#070b18', CLAY, 1, 1.8); g.fillStyle = `rgba(255,220,150,${lerp(0.25 * o, 0.95, y)})`; g.fillRect(151, 99, 98, H - 100);
      for (const e of [-1, 1]) { const o = O(e), x0 = 200 + e * 50, w = 50 * Math.cos(o * 1.9), x1 = x0 - e * w, d = 10 * Math.sin(o * 1.6); poly([[x0, 98], [x1, 98 - d], [x1, H + d], [x0, H]], '#5a3d26', CLAY, 1, 1.6); for (const v of [0.28, 0.72]) seg(x0, lerp(98, H, v), x1, lerp(98 - d, H + d, v), BRONZE, 1, 2.4); }
      me(112, 248, 9, now); if (y > 0.01) { one(86, 244, 6, TIM, y); one(62, 250, 6, SILAS, y); } [[300, 246], [326, 240], [352, 250]].forEach(([x, yy]) => one(x, yy, 6, LAMP, 0.6 + 0.4 * y)); far(now);
    },
    lamps({ s, now }) {
      // 一整面墙的灯，都从中间那一团光得了火；底下的人齐声说：确实如此
      const H = 228; g.fillStyle = '#121b36'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); for (let r = 0; r < 14; r++) { g.moveTo(L, H - r * 22); g.lineTo(R, H - r * 22); for (let x = L + (r % 2) * 26; x < R; x += 52) { g.moveTo(x, H - r * 22); g.lineTo(x, H - r * 22 - 22); } } ink(PALE, 0.13, 1); ground(H); haze(200, 116, 150, 0.8 * ramp(s, 0, 1.6)); light(200, 116, 16, GOLD, ramp(s, 0, 1.4));
      for (let r = 0; r < 4; r++) for (let c = -7; c < 8; c++) { const x = 200 + c * 62 + (r % 2 ? 29 : 0) + Math.sin(c * 5 + r * 3) * 9, y = 52 + r * 46 + Math.sin(c * 3 + r * 7) * 6; if (Math.hypot(x - 200, (y - 118) * 1.1) < 54) continue; const d = Math.hypot(x - 200, y - 116), q = ramp(s, 1.2 + d * 0.012, 2 + d * 0.012); box(x - 21, y + 5, 42, 5, '#4a3428', CLAY, 0.9, 1.1); for (const e of [-13, 13]) seg(x + e, y + 10, x + e * 0.6, y + 16, CLAY, 0.7, 1.1); lamp(x + 2, y + 5, 0.74, now + c, q); if (q > 0 && q < 1) flow((t) => [lerp(200, x - 10, t), lerp(116, y - 6, t)], now, { n: 3, sp: 0.8, r: 1.7 }); }
      const v = ramp(s, 4.6, 6); [[70, 248], [110, 240], [152, 250], [200, 242], [246, 250], [290, 240], [332, 248], [30, 242], [372, 242]].forEach(([x, y], n) => { one(x, y, 6); for (let m = 0; m < 2; m++) { const t = (now * 0.35 + m / 2 + n * 0.07) % 1; g.beginPath(); g.arc(x, y, 9 + t * 18, -2.1, -1.04); ink('255,226,158', 0.9 * v * (1 - t), 1.5); } });
    },
    oil({ s, now }) {
      // 陶瓶斜过来，金色的油倒下来，漫过大石头，每个人脚边都亮
      const H = 236; scene(H, 0.7, 0.5); town(H, 0.4); const k = ramp(s, 0.4, 1.6), f = ramp(s, 1.4, 2.6), p = ramp(s, 2.4, 6); poly([[62, H + 6], [70, 208], [112, 192], [290, 192], [330, 206], [340, H + 6]], '#2b3a68', PALE, 1, 1.7); for (const [a, b, c, d] of [[110, 206, 128, 228], [180, 210, 172, 232], [250, 204, 268, 226]]) seg(a, b, c, d, PALE, 0.35, 1);
      ell(200, 200, 116 * p, 11 * p); fill('rgba(236,186,92,0.85)'); if (p > 0.02) ink('255,236,190', 1, 1.4); for (const [x, d] of [[92, 0.6], [146, 0.4], [262, 0.45], [310, 0.7]]) { const q = ramp(p, d, 1); if (q > 0) stream((t) => [x + Math.sin(t * 4) * 3, lerp(202, 244, t)], q, now, { w: 4, n: 3 }); } haze(200, 200, 170, 0.75 * p);
      at(258, 82, -1.05 * k, () => { g.beginPath(); g.moveTo(-8, -44); g.lineTo(8, -44); g.lineTo(7, -26); g.bezierCurveTo(30, -14, 28, 22, 12, 34); g.lineTo(-12, 34); g.bezierCurveTo(-28, 22, -30, -14, -7, -26); g.closePath(); fill('#6b4a34'); ink(CLAY, 1, 1.8); ell(0, -44, 9, 3); fill('#2a1a14'); ink(CLAY, 1, 1.4); for (const q of [-6, 2, 10]) seg(-22, q, 22, q, CLAY, 0.5, 1); g.beginPath(); g.arc(14, -24, 11, -1.9, 1.3); ink(CLAY, 1, 2.4); });
      stream((t) => [lerp(219, 200, ease(t * 1.6)), lerp(61, 198, t * t)], f, now, { w: 4 }); me(130, 184, 8, now); one(108, 186, 5.6, TIM); [[270, 184], [294, 188], [160, 252], [236, 254], [44, 250], [362, 250]].forEach(([x, y]) => one(x, y, 6)); far(now);
    },
    seal({ s, now, half }) {
      // 封好的罐子盖上印；桌上先数出几枚钱，后面的大箱子透着光
      const H = 226; wallRoom(H, { half }); const d = ramp(s, 0.6, 1.8), u = ramp(s, 2.4, 3.6), c = ramp(s, 1.6, 2.6); K.openJar(112, H, 98, 0, now, 0); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(112 + e * 15, 133); g.bezierCurveTo(112 + e * 42, 130, 112 + e * 42, 156, 112 + e * 25, 163); ink('90,60,40', 1, 6); ink(CLAY, 1, 1.4); } poly([[92, 121], [132, 121], [128, 131], [96, 131]], '#8a5a3c', CLAY, 1, 1.6); ell(112, 121, 20, 4.6); fill('#a06c48'); ink(CLAY, 1, 1.3); if (c > 0) { ell(112, 119.6, 13, 3.6); fill(`rgba(122,48,34,${c})`); ink(GOLD, c, 1.3); ell(112, 119.2, 7, 1.8); ink(GOLD, c, 1); haze(112, 116, 50, 0.7 * c); }
      const y = lerp(lerp(40, 96, d), 56, u), x = lerp(112, 158, u); ring(x, y, 14, GOLD, 1, 4.4); ring(x, y, 14, FAIR, 0.8, 1); ell(x, y + 15, 9, 5); fill('#a87c38'); ink(FAIR, 1, 1.4); // 金的印戒，按下去再拿开
      const o = ramp(s, 5.2, 7); chest(312, H, 96, 62, { glow: 0.35 + 0.65 * o }); haze(312, H - 66, 80, 0.8 * o); table(214, 194, 74, 32); for (let n = 0; n < 5; n++) { const q = ramp(s, 3.4 + n * 0.4, 4.2 + n * 0.4); if (q > 0) coin(lerp(286, 192 + (n % 3) * 15, q), lerp(H - 66, 190 - Math.floor(n / 3) * 5, q) - Math.sin(Math.PI * q) * 40, 7); } one(196, 246, 6.4); one(224, 252, 6); one(170, 252, 6);
      lamp(212, 92, 0.9, now); box(186, 93, 52, 5, '#5a4030', CLAY, 1, 1.1);
    },
    quay({ s, now }) {
      // 船在码头边等着，帆却卷了起来；他没有上船，只望着对岸的灯
      sky(1); moon(60, 34, 1, 0); hills(180, 220, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(230, 178, R - 230, 24); for (const [x, w] of [[270, 24], [298, 26], [328, 24], [356, 26], [440, 28], [540, 30]]) tileHouse(x, 184, w, 16, 0.9); temple(314, 170, 34, 22, 0.8); water(2, 8, 0.05, 186); boat(206, 232, 0.92, now, 1 - ramp(s, 1, 3.6)); quay(L, 112, 218); K.coil(84, 217, 10); jar(30, 218, 26, 0.9); jar(10, 218, 20, 0.9);
      const x = lerp(20, 78, ramp(s, 0, 1.6)) - 20 * ramp(s, 3.4, 5); me(x, 206, 9, now); seg(108, 214, 148, 226, CLAY, 0.9, 1.8); flow((t) => [lerp(x + 10, 300, t), lerp(198, 172, t) - Math.sin(Math.PI * t) * 60], now, { n: 9, k: ramp(s, 4, 6), sp: 0.14, c: '255,196,140', r: 2 });
    },
    raise({ s, now }) {
      // 大家一起拉绳子，把一根大柱子立起来；他也在拉绳子的人中间
      const H = 232, k = ramp(s, 0.4, 5.4), a = lerp(1.32, 0, k); scene(H, 1, 0.7); town(H, 0.6); box(170, H - 10, 76, 14, '#2d3c6a', PALE, 1, 1.4); for (const x of [312, 372]) K.column(x, H, 26, 130, 0.9); haze(208, 130, 130, 0.7 * ramp(s, 5, 6.8)); const top = [208 + Math.sin(a) * 142, H - 10 - Math.cos(a) * 142];
      const W = [[24, 246], [52, 236], [80, 250], [10, 236], [106, 240], [-20, 248]]; W.forEach(([x, y], n) => { if (n < 3) { g.beginPath(); g.moveTo(...top); g.quadraticCurveTo((top[0] + x) / 2, (top[1] + y) / 2 + 12 * k, x + 8, y - 4); ink(CLAY, 0.95, 1.6); } });
      at(208, H - 10, a, () => { poly([[-15, 0], [-13, -140], [13, -140], [15, 0]], '#33467a', LAMP, 1, 1.6); for (const d of [-7, 0, 7]) seg(d, -2, d * 0.9, -138, LAMP, 0.35, 0.8); box(-20, -148, 40, 9, '#33467a', LAMP, 1, 1.4); }); W.forEach(([x, y], n) => (n === 2 ? me(x, y - step(now + n, k < 1), 9, now) : one(x, y - step(now + n, k < 1), 6))); one(268, 248, 6); one(294, 242, 6); far(now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
