// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 5 章故事版的画面：约柜在非利士人的城里。
// 光：非利士人 = 红，五个首领 = 大一点的红，头上一圈羽毛冠带（当时非利士人的头饰）；约柜照第 1 章。上帝不画样子，「他的手」只画成从上面压下来的金色弧线。
// 大衮的庙照非利士人的样子：泥砖墙抹灰、平顶、两根立在石础上的木柱、靠墙一圈矮台；大衮是一尊陶土像，没有五官。毒疮不画，只画病倒的光暗下去。
// 后面几章共用的布景也在这里：philistia(K) 给出泥砖城、抬着的约柜、首领、大衮、庙里。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, shiloh } from './1samuel-1.js';

export const BRICK = '222,158,118', CLAY = '236,170,132', WOOD = '196,150,100', STONE = '222,204,170';
const RND = (() => { const r = seeded(1505); return Array.from({ length: 500 }, () => r()); })();

export function philistia(K) {
  const { g, at, ell, fill, ink, path, ring, seg, sky, jar } = K;
  const S = shiloh(K), { ark, box, fade, haze, one, prints, quad, shape, lamp } = S;
  /** 泥砖的城：土台、城墙、方城楼、一层层平顶屋。城门脚下的中间在 (x, y)，k=1 时宽 380、高约 110 */
  const town = (x, y, k, now, { lit = 0.7, gate = 1, seed = 0, squash = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k * (1 - squash * 0.1)); const lw = Math.max(1, 0.7 / k); haze(0, -60, 210, 90, 0.35 * lit, '255,170,120');
    shape([[-196, 6], [-166, -4, -150, -22], [150, -22], [166, -4, 196, 6]]); g.closePath(); fill('#241d30'); ink(BRICK, 0.6, lw);
    for (let n = 0; n < 24; n++) { const a = RND[n + seed * 7], b = RND[n + 40 + seed * 5], back = n < 12, q = -134 + (n % 12) * 24 + a * 8, h = (back ? 66 : 46) + b * 22 - Math.abs(q) * 0.09, w = 21 + a * 9, on = RND[n + 90 + seed * 3] < lit; box(q - w / 2, -20 - h, w, h, back ? '#33263a' : '#3f2e3e', BRICK, back ? 0.5 : 0.75, lw * 0.8); seg(q - w / 2 - 2, -20 - h, q + w / 2 + 2, -20 - h, BRICK, 1, lw * 1.5); box(q - 3, -13 - h, 6, 8, on ? `rgba(255,206,122,${0.85 + 0.12 * Math.sin(now * 1.4 + a * 20)})` : '#0a1022'); }
    box(-150, -52, 300, 34, '#4a3440', BRICK, 1, lw * 1.2); for (let q = -46, m = 0; q < -20; q += 6.5, m++) { seg(-150, q, 150, q, BRICK, 0.28, 0.6); for (let e = -150 + (m % 2) * 7; e < 150; e += 14) seg(e, q, e, q + 6.5, BRICK, 0.2, 0.5); }
    for (const e of [-150, -84, 84, 150]) { box(e - 13, -64, 26, 46, '#543b44', BRICK, 1, lw * 1.2); for (let q = -58; q < -20; q += 6.5) seg(e - 12, q, e + 12, q, BRICK, 0.28, 0.6); seg(e - 16, -64, e + 16, -64, BRICK, 1, lw * 2); box(e - 2.5, -52, 5, 8, '#0a1022'); }
    for (const e of [-30, 30]) { box(e - 13, -72, 26, 74, '#5a4048', BRICK, 1, lw * 1.3); for (let q = -66; q < 0; q += 6.5) seg(e - 12, q, e + 12, q, BRICK, 0.28, 0.6); seg(e - 16, -72, e + 16, -72, BRICK, 1, lw * 2); }
    box(-17, -38, 34, 40, '#0a1022'); { const q = g.createLinearGradient(0, -38, 0, 2); q.addColorStop(0, `rgba(196,130,76,${gate})`); q.addColorStop(1, `rgba(255,216,150,${gate})`); box(-17, -38, 34, 40, q); } box(-19, -45, 38, 7, '#7a5a34', WOOD, 1, lw * 1.2);
  });
  /** 首领：大一点的红光，头上一圈竖着的羽毛 */
  // 冠带缩小、浮在光的上方：压在光上会像戴头饰的人头
  const lord = (x, y, r0, now, a = 1) => { one(x, y, FOE, r0, a, now); y -= r0 * 1.05; const r = r0 * 0.62; fade(a, () => { for (let n = 0; n < 9; n++) { const u = n / 8 - 0.5; seg(x + u * r * 2.1, y - r * 1.05 + Math.abs(u) * r * 0.5, x + u * r * 2.2, y - r * 2.5 + Math.abs(u) * r * 0.7, '255,196,140', 1, Math.max(1, r * 0.17)); } g.beginPath(); g.moveTo(x - r * 1.12, y - r * 0.7); g.quadraticCurveTo(x, y - r * 1.4, x + r * 1.12, y - r * 0.7); ink(GOLD, 1, Math.max(1.3, r * 0.3)); }); };
  /** 抬着走的约柜：杠压在四个人的肩上。地面在 y */
  const carry = (x, y, k, now, { c = FOE, walk = 1, glow = 1, r = 5.4 } = {}) => { const b = Math.abs(Math.sin(now * 3.4)) * 1.6 * walk; for (const e of [-1, 1]) one(x + e * 70 * k, y - 15 * k - b, c, r * k * 0.95, 0.85, now); ark(x, y - 15 * k - b, k, now, { glow }); for (const e of [-1, 1]) { one(x + e * 80 * k, y - 11 * k - b, c, r * k * 1.15, 1, now); if (walk) for (const d of [-4, 5]) { ell(x + e * 80 * k + d * k, y + 3 + (d > 0 ? Math.sin(now * 3.4) * 1.4 : 0), 2.6 * k, 1.5 * k); fill(`rgba(${c},0.75)`); } } };
  // ── 大衮：一根刻花的陶土柱，不画人样。三样分开画：柱身、柱头（头）、两边的陶钮（手掌） ──
  const head = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-17, 0], [-17, -6], [-29, -24], [29, -24], [17, -6], [17, 0]]); g.closePath(); fill('#8a5644'); ink(CLAY, 1, 1.5); for (let n = -3; n <= 3; n++) seg(n * 4.4, -5, n * 7.4, -23, CLAY, 0.8, 1.2); box(-33, -32, 66, 8, '#a86c4c', '255,214,170', 1, 1.3); });
  const palmOf = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); box(-5, -4, 10, 6, '#7a4c3e', CLAY, 1, 1.2); g.beginPath(); g.roundRect(-7, -17, 14, 13, 4); fill('#9a6048'); ink(CLAY, 1, 1.4); seg(-6, -10.5, 6, -10.5, '255,214,170', 0.9, 1.2); });
  const trunk = () => { shape([[-22, 0], [-17, -72], [17, -72], [22, 0]]); g.closePath(); fill('#7a4c3e'); ink(CLAY, 1, 1.7); for (const [q, w] of [[-8, 21], [-24, 20], [-40, 19]]) { seg(-w, q, w, q, CLAY, 0.8, 1.2); for (let n = -5; n <= 5; n++) seg(n * 3.4, q, n * 3.4, q + 7, CLAY, 0.55, 0.9); } seg(-18, -56, 18, -56, '255,214,170', 1, 2.4); box(-19, -84, 38, 13, '#6e4438', CLAY, 1, 1.5); };
  /** 整尊像，底边中间在 (x, y)；rot 绕着底边倒下去；whole=0 只剩身子 */
  const dagon = (x, y, k, { rot = 0, whole = 1 } = {}) => at(x + Math.sign(rot) * 20 * k, y, rot, () => { g.scale(k, k); g.translate(-Math.sign(rot) * 20, 0); trunk(); if (whole) { head(0, -84, 1); palmOf(-20, -34, 1, -Math.PI / 2); palmOf(20, -34, 1, Math.PI / 2); } else { ell(0, -84, 15, 3); fill('#c08a6c'); for (const e of [-20, 20]) { ell(e, -34, 2, 4.4); fill('#c08a6c'); } } });
  const FY = 206, DX = 338;
  /** 大衮庙里：day 门外天亮多少。像的石座在 (214, 206)，门在右边 DX，门槛是一条长石 */
  const hall = (now, { day = 1, seat = 1 } = {}) => {
    g.fillStyle = '#251d2e'; g.fillRect(L, -400, R - L, 1100); for (let y = -60, m = 0; y < FY; y += 13, m++) { seg(L, y, R, y, BRICK, 0.13, 0.6); for (let x = L + (m % 2) * 15; x < R; x += 30) seg(x, y, x, Math.min(FY, y + 13), BRICK, 0.09, 0.6); }
    box(L, 10, R - L, 12, '#5c4028', WOOD, 1, 1.2); for (let n = -9; n < 18; n++) { ell(n * 46 + 6, 29, 6, 6); fill('#4a3426'); ink(WOOD, 0.95, 1); } seg(L, 36, R, 36, WOOD, 0.6, 1);
    box(L, FY - 26, DX - 36 - L, 13, '#4a3a44', STONE, 0.8, 1); box(L, FY - 13, DX - 36 - L, 13, '#574450', STONE, 0.9, 1); box(DX + 36, FY - 26, R, 13, '#4a3a44', STONE, 0.8, 1); box(DX + 36, FY - 13, R, 13, '#574450', STONE, 0.9, 1); // 靠墙的两级矮台
    for (const [x, h] of [[16, 20], [36, 15], [52, 18], [-40, 18], [-70, 22]]) jar(x, FY - 26, h, 0.8);
    { box(DX - 27, 74, 54, FY - 74, '#070b18'); const q = g.createLinearGradient(0, 74, 0, FY); q.addColorStop(0, `rgba(128,120,150,${day})`); q.addColorStop(1, `rgba(255,206,140,${day})`); box(DX - 27, 74, 54, FY - 74, q); haze(DX, 160, 110, 100, 0.55 * day, '255,206,140'); for (const e of [-1, 1]) box(DX + e * 32 - 5, 68, 10, FY - 68, '#7a5a34', WOOD, 1, 1.3); box(DX - 42, 60, 84, 11, '#7a5a34', WOOD, 1, 1.4); }
    g.fillStyle = '#2e2634'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), STONE, 0.13, 0.7);
    quad([[DX - 38, FY - 2], [DX + 38, FY - 2], [DX + 44, FY + 10], [DX - 44, FY + 10]], '#8c8478', '255,240,206', 1, 1.5);
    for (const x of [140, 288]) { box(x - 7, 22, 14, FY - 26, '#6a4a30', WOOD, 1, 1.4); for (const d of [-3, 1, 4]) seg(x + d, 26, x + d + 1, FY - 8, WOOD, 0.4, 0.8); g.beginPath(); g.ellipse(x, FY - 1, 14, 5, 0, 0, TAU); fill('#6a6470'); ink(STONE, 1, 1.2); } // 两根木柱，立在圆石础上
    if (seat) { box(188, FY - 8, 52, 12, '#6a5a60', STONE, 1, 1.4); }
  };
  /** 庙里的陶香台：圆筒座上开着小窗，顶上一只碗，冒着烟 */
  const censer = (x, y, now, a = 1) => at(x, y, 0, () => { haze(0, -46, 46, 34, 0.7 * a, '255,190,130'); shape([[-12, 0], [-8, -20, -7, -36], [7, -36], [8, -20, 12, 0]]); g.closePath(); fill('#6e4438'); ink(CLAY, 1, 1.3); for (const q of [-12, -26]) box(-2.5, q - 4, 5, 7, '#1c1420', CLAY, 0.8, 0.7); shape([[-14, -44], [-10, -35, 0, -35], [10, -35, 14, -44]]); g.closePath(); fill('#8a5644'); ink(CLAY, 1, 1.3); ell(0, -44, 9, 2.4); fill(`rgba(255,170,90,${a})`); S.smoke(0, -46, 64, now, 0.8 * a, 0.3); });
  const dark = (a) => { if (a <= 0) return; g.fillStyle = `rgba(6,9,22,${0.62 * a})`; g.fillRect(L, -400, R - L, 1100); };
  /** 从上面压下来的重量：一片柔光往下沉，里面一丝丝短光往下落，越低越长、越密 */
  const weigh = (x, y, w, now, a = 1) => { if (a <= 0.01) return; haze(x, y - 60, w * 1.3, 120, 1.1 * a); haze(x, y - 14, w * 1.1, 34, 0.8 * a); for (let n = 0; n < 64; n++) { const t = (((now * 0.14 + RND[n + 300]) % 1) + 1) % 1, u = RND[n + 330] * 2 - 1, q = 1 - (1 - t) * (1 - t); ell(x + u * w, lerp(y - 150, y - 8 * (1 - u * u), q), lerp(0.9, 1.3, q), lerp(1.2, 5.5, q)); fill(`rgba(${n % 3 ? GOLD : '255,240,204'},${a * Math.sin(Math.PI * Math.min(1, t * 1.02))})`); } };
  /** 灭了的光 */
  const out = (x, y, r, a = 1, c = FOE) => { ring(x, y, r, c, 0.85 * a, 1.3); ring(x, y, r * 1.7, c, 0.28 * a, 0.8); };
  const sea = (y0, y1, x1, now) => { g.save(); g.beginPath(); g.moveTo(L, y0); g.lineTo(x1, y0); g.quadraticCurveTo(x1 - 40, (y0 + y1) / 2, x1 - 90, y1); g.lineTo(L, y1); g.closePath(); fill('#1d3660'); g.clip(); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= x1; x += 8) g.lineTo(x, y0 + 4 + n * (3 + n) + Math.sin(x * 0.06 + now + n) * 1.3); ink(LAMP, 0.6 - n * 0.04, 0.9); } g.restore(); };
  return { ...S, carry, censer, dagon, dark, hall, head, lamp, lord, out, palmOf, sea, town, weigh, DX, FY, prints, sky };
}

export const BEATS = [
  { at: '从以便以谢一路带到亚实突', set: 'haul', dur: 7, p: {} },
  { at: '抬进大衮的庙', set: 'temple', dur: 6.5, p: { come: 1 } },
  { at: '放在大衮的旁边', set: 'temple', dur: 5.5, p: { come: 1, z: 1 } },
  { at: '看见大衮脸朝着地', set: 'fell', dur: 7, p: {} },
  { at: '把大衮扶起来', set: 'lift', dur: 6, p: {} },
  { at: '只剩下大衮的身子', set: 'broke', dur: 7.5, p: {} },
  { at: '落在门槛上', set: 'thresh', dur: 6, p: {} },
  { at: '都不踩那道门槛', set: 'step', dur: 7, p: {} },
  { at: '手重重压在亚实突人身上', set: 'heavy', dur: 6.5, p: {} },
  { at: '他用肿毒', set: 'sick', dur: 7, p: {} },
  { at: '不能留在我们这里', set: 'back', dur: 6, p: {} },
  { at: '我们该怎么处置', set: 'lords', dur: 7, p: {} },
  { at: '他们就把约柜转了过去', set: 'togath', dur: 7, p: {} },
  { at: '城里的人大大惊慌', set: 'panic', dur: 6.5, p: {} },
  { at: '从小到大', set: 'small', dur: 6.5, p: {} },
  { at: '以革伦人就喊起来说', set: 'ekron', dur: 6.5, p: {} },
  { at: '让它回到它的地方去', set: 'home', dur: 7, p: {} },
  { at: '死亡的惊慌', set: 'dying', dur: 7, p: {} },
  { at: '全城呼救的声音', set: 'cry', dur: 7, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }])), temple: { come: 0, z: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, palm, path, ring, seg, sky } = K;
  const P = philistia(K), { ark, bowl, box, cam, carry, censer, curve, dagon, dark, day, fade, hall, haze, head, land, lord, mat, olive, one, out, palmOf, prints, quad, road, room, say, sea, shape, stand, tears, tent, town, tufts, weigh, DX, FY } = P;
  const foe = (x, y, r = 5, a = 1, now = 0) => one(x, y, FOE, r, a, now);
  const ROAD = curve([430, 252], [330, 254], [230, 238], [96, 190]);
  /** 庙门的特写：门槛是一整条长石 */
  const doorway = (z) => {
    g.fillStyle = '#251d2e'; g.fillRect(L, -400, R - L, 1100); cam(z, 200, 200, 200, () => { const q = g.createLinearGradient(0, -20, 0, 170); q.addColorStop(0, '#6b6a8a'); q.addColorStop(1, '#eab878'); box(74, -120, 252, 290, q); haze(200, 160, 200, 90, 0.7, '255,226,170'); for (const e of [-1, 1]) { box(200 + e * 146 - 20, -140, 40, 316, '#7a5a34', WOOD, 1, 2); for (const d of [-10, 2, 11]) seg(200 + e * 146 + d, -130, 200 + e * 146 + d, 170, WOOD, 0.4, 1); } for (let y = -10; y < 170; y += 26) for (const [a, b] of [[L - 200, 34], [366, R + 200]]) seg(a, y, b, y, BRICK, 0.3, 1); });
    g.fillStyle = '#2e2634'; g.fillRect(L, 206, R - L, 500); quad([[64, 168], [336, 168], [366, 224], [34, 224]], '#8c8478', '255,240,206', 1, 2.2); quad([[34, 224], [366, 224], [366, 246], [34, 246]], '#5f5a58', '255,240,206', 0.9, 1.6); for (let n = 0; n < 18; n++) seg(60 + RND[n] * 270, 176 + RND[n + 30] * 42, 66 + RND[n] * 270, 179 + RND[n + 30] * 42, '60,54,56', 0.8, 1.2);
  };
  return {
    haul({ now, s }) {
      day(0.45); land(166, 0.6); sea(166, 300, -20, now); town(62, 184, 0.62, now); for (const [x, y, h] of [[-16, 210, 34], [148, 196, 30], [168, 200, 24]]) palm(x, y, h, 0.85); road(ROAD, 34, 16); tufts(200, 70, now, 50);
      const t = lerp(0.08, 0.66, ramp(s, 0, 6.8)), [x, y] = ROAD(t); prints(ROAD, t - 0.12, FOE, 1.1, 0.04); for (let n = 0; n < 6; n++) { const [a, b] = ROAD(Math.max(0, t - 0.27 - n * 0.045)); foe(a, b - 5 + (n % 2) * 7, 4.6, 0.95, now); } for (let n = 0; n < 2; n++) { const [a, b] = ROAD(t + 0.2 + n * 0.07); foe(a, b - 4, 4.4, 1, now); } carry(x, y + 8, 0.66, now);
    },
    temple({ now, p }) {
      cam(lerp(1, 1.3, p.z), lerp(200, 164, p.z), 206, lerp(206, 214, p.z), () => { hall(now); censer(62, FY + 8, now); dagon(214, FY - 8, 1.18); const t = p.come, x = lerp(338, 112, t), y = lerp(FY + 6, FY + 34, Math.sin(Math.PI * t) * 0.9 + t * 0.25); if (t < 0.97) carry(x, y, 0.62, now); else { ark(112, FY + 14, 0.62, now, { glow: 0.8 }); for (const [a, b] of [[158, 236], [176, 244], [244, 240], [266, 234]]) foe(a, b, 5, 1, now); } if (t < 0.97) for (const [a, b] of [[250, 252], [276, 246], [40, 246]]) foe(a, b, 5, 1, now); });
    },
    fell({ now, s }) {
      const f = ramp(s, 0.5, 2) ** 2, d = ramp(s, 2.6, 4.6); hall(now, { day: 0.05 + 0.95 * d }); censer(24, FY + 8, now, 0.4); dark(1 - d * 0.85); ark(74, FY + 20, 0.62, now, { glow: 1.1 }); dagon(lerp(214, 230, f), lerp(FY - 8, FY + 32, f), 1.12, { rot: -Math.PI * 0.5 * f }); if (f > 0.9) for (let n = 0; n < 7; n++) { const t = ramp(s, 1.9, 3.6), a = Math.PI + (n / 6) * Math.PI; ell(160 + Math.cos(a) * 70 * t, 240 + Math.sin(a) * 12 * t, 3.4, 2.4); fill(`rgba(${STONE},${0.7 * (1 - t)})`); }
      const c = ramp(s, 4.2, 6); for (let n = 0; n < 5; n++) foe(lerp(DX + 6, 290 + n * 20, c), lerp(196, 224 + (n % 2) * 14, c), 5.4, c, now);
    },
    lift({ now, s }) {
      hall(now); censer(24, FY + 8, now); ark(74, FY + 20, 0.62, now, { glow: 0.8 }); const u = ramp(s, 0.6, 4.6), r = -Math.PI * 0.5 * (1 - u), bx = lerp(230, 214, u), by = lerp(FY + 32, FY - 8, u); const tx = bx - 20 + Math.sin(r) * 96 + 20 * (1 - u), ty = by - Math.cos(r) * 92; // 绳子从像的肩头拉到右边
      for (let n = 0; n < 3; n++) seg(tx + 18 * u, ty, 306 + n * 19, 226 + n * 7, '240,216,170', 1 - ramp(s, 4.8, 5.8), 1.5); dagon(bx, by, 1.12, { rot: Math.min(-0.0001, r) }); for (let n = 0; n < 3; n++) foe(306 + n * 19 + u * 8, 226 + n * 7, 6, 1, now); for (let n = 0; n < 3; n++) foe(lerp(140 + n * 22, 176 + n * 22, u), lerp(248, 236 + n * 4, u), 6, 1, now);
    },
    broke({ now, s }) {
      const f = ramp(s, 0.5, 1.8) ** 2, d = ramp(s, 3.4, 5.4), q = ramp(s, 1.8, 3.6); hall(now, { day: 0.05 + 0.95 * d }); censer(24, FY + 8, now, 0.4); dark(1 - d * 0.9); ark(74, FY + 20, 0.62, now, { glow: 1.1 }); dagon(lerp(214, 230, f), lerp(FY - 8, FY + 32, f), 1.12, { rot: -Math.PI * 0.5 * f, whole: f < 0.98 ? 1 : 0 });
      if (f >= 0.98) { head(lerp(118, 340, q), lerp(238, FY + 2, q) - Math.sin(Math.PI * q) * 40, 0.95, lerp(-1.57, 4.5, q)); palmOf(lerp(130, 308, q), lerp(216, FY + 6, q) - Math.sin(Math.PI * q) * 30, 0.95, lerp(-1.5, -1.9, q)); palmOf(lerp(130, 372, q), lerp(252, FY + 7, q) - Math.sin(Math.PI * q) * 20, 0.95, lerp(-1.5, 1.8, q)); }
    },
    thresh({ now, s }) {
      doorway(lerp(0.86, 1, ramp(s, 0, 4)));
      const t = ramp(s, 0.2, 2.4); fade(0.5, () => { ell(200, 210, 56, 9); fill('#3a3434'); ell(104, 212, 28, 6); fill('#3a3434'); ell(296, 212, 28, 6); fill('#3a3434'); }); head(lerp(150, 222, t), 200, 1.35, lerp(-2.6, -1.42, t)); palmOf(lerp(84, 92, t), 210, 1.8, -1.2); palmOf(lerp(316, 306, t), 210, 1.8, 1.25);
      for (const [x, y] of [[84, 266], [130, 274], [270, 274], [318, 266]]) foe(lerp(200, x, ramp(s, 1.6, 4)), y, 8, 1, now);
    },
    step({ now, s }) {
      doorway(1); haze(200, 205, 190, 34, 0.7, '255,244,214'); // 门槛空着：脚印只在前面和后面，人都从上面跨过去
      for (let n = 0; n < 4; n++) { const t0 = 0.2 + n * 1.35, t = ramp(s, t0, t0 + 2), x = 118 + n * 55, y = (q) => lerp(268, 150, q) - Math.sin(Math.PI * q) * 34; if (t > 0.03) for (const d of [-7, 7]) { ell(x + d, 264 + (d > 0 ? 6 : 0), 3.4, 5); fill(`rgba(${FOE},0.95)`); } if (t > 0.92) for (const d of [-5, 5]) { ell(x + d, 158 - (d > 0 ? 5 : 0), 2.6, 3.8); fill('rgba(160,60,44,0.95)'); } if (t > 0 && t < 1) { g.beginPath(); for (let q = 0; q <= t; q += 0.04) g.lineTo(x, y(q)); ink(FOE, 0.7, 1.6); } foe(x + 17 * ramp(t, 0.6, 1), y(t) - (t >= 0.99 ? 6 : 0), lerp(10, 7, t), 1, now); }
    },
    heavy({ now, s }) {
      const t = ramp(s, 0.3, 4); day(0.2); land(210); sea(210, 330, -40, now); for (const [x, y, h] of [[2, 236, 36], [392, 232, 34]]) palm(x, y, h, 0.8); town(200, 238, 1, now, { lit: 0.75 - 0.5 * t, squash: t, gate: 1 - 0.5 * t }); weigh(200, 112 + 20 * t, 170, now, t); for (let n = 0; n < 12; n++) foe(66 + n * 25 + RND[n] * 10, lerp(248, 258, t) + (n % 2) * 6, lerp(4.8, 3.8, t), lerp(1, 0.5, t), now);
    },
    sick({ now, s }) {
      room(now, { FY: 158 }); P.lamp(200, 104, now, 1, 1.1); jar(34, 172, 34); jar(366, 172, 34);
      const M = [[84, 198], [200, 198], [316, 198], [66, 248], [200, 248], [334, 248]]; M.forEach(([x, y], n) => { const t = ramp(s, 0.3 + n * 0.7, 1.5 + n * 0.7), w = Math.sin(now * 2.2 + n) * 1.6 * t; mat(x, y + 9, 46); foe(x + lerp(24, -4, t), lerp(y - 34, y - 1, t) + w * 0.4, 9, lerp(1, 0.4, t), now); if (t > 0.5) ring(x - 4, y - 1, 13 + w, FOE, 0.5 * t, 1); fade(t, () => { g.save(); for (const d of [0, 1]) quad([[x + 15, y - 1 - d * 5], [x + 35, y - 1 - d * 5], [x + 36, y + 4 - d * 5], [x + 16, y + 4 - d * 5]], '#4a4a66', LAMP, 0.8, 1); g.restore(); }); });
      for (const [x, y, t0] of [[140, 214, 3], [262, 262, 4]]) { const t = ramp(s, t0, t0 + 1.6); fade(t, () => { foe(x + 4, y - 14, 6.5, 1, now); bowl(x, y + 8, 1, 0); ell(x, y, 13, 3.4); fill('rgba(110,150,210,0.95)'); quad([[x - 20, y - 8], [x - 6, y - 10], [x - 4, y - 2], [x - 18, y]], '#c4cde0', LAMP, 1, 1); }); } // 还站得住的人端着水、拿着布来照顾
    },
    back({ now, s }) {
      hall(now); at(56, FY + 22, 0, () => dagon(0, 0, 0.95, { rot: -0.0001, whole: 0 })); const t = ramp(s, 0.4, 3.4); ark(200, FY + 26, 0.72, now, { glow: 1.2 }); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU + 0.2, q = lerp(1, 1.75, t), x = 200 + Math.cos(a) * 82 * q, y = 232 + Math.sin(a) * 17 * q; if (y < 212) continue; foe(x, y, 6, 1, now); for (let m = 1; m < 4; m++) { ell(200 + Math.cos(a) * 82 * lerp(1, q, m / 4), 238 + Math.sin(a) * 17 * lerp(1, q, m / 4), 2, 1.2); fill(`rgba(${FOE},${0.6 * t})`); } if (n % 3 === 0) say(x, y, a + Math.PI, now, FOE, t, 26, 11, 0.4); }
    },
    lords({ now, s }) {
      day(0.35); land(92); const C = [[-6, 128, 0], [62, 104, 1], [198, 96, 2], [330, 104, 3], [404, 130, 4]], t = ramp(s, 0.4, 5); quad([[118, 262], [148, 190], [252, 190], [282, 262]], '#33263a', BRICK, 0.7, 1.2); C.forEach(([x, y, n]) => { const D = [[150, 220], [164, 200], [200, 192], [236, 200], [250, 220]][n], RR = curve([x, y + 6], [lerp(x, D[0], 0.3), y + 40], [lerp(x, D[0], 0.7), D[1] - 20], D); for (let q = 0; q <= 1; q += 0.04) { const [a, b] = RR(q); ell(a, b, 2.2, 1.3); fill('rgba(170,140,140,0.7)'); } prints(RR, t, FOE, 1, 0.08); });
      C.forEach(([x, y, n]) => town(x, y, 0.3, now, { seed: n })); ark(200, 238, 0.42, now, { glow: 0.7 }); C.forEach(([x, y, n]) => { const D = [[150, 220], [164, 200], [200, 192], [236, 200], [250, 220]][n], RR = curve([x, y + 6], [lerp(x, D[0], 0.3), y + 40], [lerp(x, D[0], 0.7), D[1] - 20], D), [a, b] = RR(t); lord(a, b - 6, lerp(5, 8, t), now); }); for (const x of [140, 170, 230, 260]) foe(x, 256, 5, 1, now); say(200, 256, -Math.PI / 2, now, FOE, ramp(s, 4.8, 5.8), 30, 10, 0.9);
    },
    togath({ now, s }) {
      day(0.4); land(150, 1); const RR = curve([-20, 246], [120, 262], [250, 232], [330, 186]); sea(150, 200, -160, now); town(18, 176, 0.42, now, { lit: 0.25 }); town(330, 184, 0.62, now, { seed: 3 }); road(RR, 30, 16); tufts(206, 60, now, 50); for (const [x, y, k] of [[128, 184, 0.6], [178, 178, 0.5], [236, 188, 0.6]]) olive(x, y, k, now); const t = lerp(0.18, 0.74, ramp(s, 0, 6.8)), [x, y] = RR(t); prints(RR, t - 0.1, FOE, 1.1); carry(x, y + 8, 0.62, now); for (let n = 0; n < 5; n++) { const [a, b] = RR(Math.max(0, t - 0.25 - n * 0.05)); lord(a, b - 4, 5.4, now); }
    },
    panic({ now, s }) {
      sky(0.4); const t = ramp(s, 0.2, 2); g.fillStyle = '#2a2230'; g.fillRect(L, 196, R - L, 500); for (let n = -5; n < 11; n++) { const x = n * 78 + 20, h = 74 + RND[n + 20] * 46; box(x - 36, 196 - h, 72, h, n % 2 ? '#43303c' : '#382838', BRICK, 0.95, 1.3); for (let q = 8; q < h; q += 9) seg(x - 35, 196 - h + q, x + 35, 196 - h + q, BRICK, 0.2, 0.6); seg(x - 40, 196 - h, x + 40, 196 - h, BRICK, 1, 2.6); box(x - 11, 154, 20, 42, 'rgba(255,196,116,0.85)', WOOD, 1, 1.4); box(x + 18, 160 - h * 0.3, 10, 11, '#0a1022', BRICK, 1, 1); } seg(L, 196, R, 196, BRICK, 1, 1.4); weigh(200, 64, 210, now, 0.7 * t); at(118, 246, 1.35 * ramp(s, 1, 1.8), () => jar(0, 0, 32)); at(300, 252, -1.4 * ramp(s, 1.8, 2.6), () => jar(0, 0, 36)); if (s > 2) { ell(272, 254, 24 * ramp(s, 2.2, 3.4), 4); fill('rgba(90,130,190,0.8)'); }
      for (let n = 0; n < 20; n++) { const a = RND[n + 200], b = RND[n + 230], dir = n % 2 ? 1 : -1, span = 480, x = -40 + (((a * span + dir * s * (46 + b * 50)) % span) + span) % span, y = 212 + b * 50 + Math.sin(now * 7 + n) * 2; for (let m = 1; m < 5; m++) { ell(x - dir * m * 8, y + 4, 2.4 - m * 0.3, 1.3); fill(`rgba(${FOE},${0.6 - m * 0.12})`); } foe(x, y, 4 + (n % 3) * 1.3, 1, now); }
    },
    small({ now, s }) {
      sky(0.6); land(96, 0.6); weigh(200, 50, 230, now, ramp(s, 0.2, 1.4)); g.fillStyle = '#2a2230'; g.fillRect(L, 150, R - L, 500); for (let n = -3; n < 6; n++) { const x = n * 134 + 66, h = 66 + RND[n + 60] * 22; box(x - 56, 172 - h, 112, h, n % 2 ? '#43303c' : '#382838', BRICK, 0.95, 1.3); for (let q = 9; q < h; q += 9) seg(x - 55, 172 - h + q, x + 55, 172 - h + q, BRICK, 0.2, 0.6); seg(x - 61, 172 - h, x + 61, 172 - h, BRICK, 1, 2.6); box(x - 13, 128, 26, 44, `rgba(255,196,116,${lerp(0.9, 0.35, ramp(s, 1, 5))})`, WOOD, 1, 1.4); } seg(L, 172, R, 172, BRICK, 1, 1.4);
      [[24, 9.5], [48, 6.5], [66, 3.6], [150, 7.8], [174, 9.8], [196, 4.8], [213, 3.4], [292, 3.8], [314, 9.8], [340, 7], [360, 4.6]].forEach(([x, r], n) => { const t = ramp(s, 1 + n * 0.36, 1.9 + n * 0.36), y = lerp(228 - r, 250 - r * 0.3, t); mat(x, 258, 6 + r * 1.3, t); foe(x, y, r, lerp(1, 0.4, t), now); if (t > 0.5) ring(x, y, r + 4, FOE, 0.55, 1); }); // 三家人，大人小孩一个接一个倒下
    },
    ekron({ now, s }) {
      day(0.35); land(160); town(286, 200, 0.86, now, { seed: 6 }); for (const [x, y, k] of [[24, 192, 0.7], [84, 184, 0.55], [140, 190, 0.6]]) olive(x, y, k, now); const RR = curve([-60, 256], [40, 262], [110, 256], [286, 206]); road(RR, 30, 22); const x = lerp(-10, 96, ramp(s, 0, 3)); prints((q) => [lerp(-60, x - 60, q), 258], 1, FOE, 1, 0.12); carry(x, 260, 0.62, now, { walk: s < 3 ? 1 : 0 }); const t = ramp(s, 2.4, 4); for (let n = 0; n < 13; n++) { const a = lerp(286, 192 + (n % 5) * 34 + RND[n] * 12, t), b = lerp(196, 216 + Math.floor(n / 5) * 17 + RND[n + 9] * 8, t); foe(a, b, 5.4, t, now); if (n % 4 === 0) say(a, b, Math.PI, now, FOE, t, 54, 12, 0.5); }
    },
    home({ now, s }) {
      day(0.5); const t = ramp(s, 0.8, 5.8); land(140, 1.3); town(-14, 178, 0.5, now, { seed: 6, lit: 0.4 }); const RR = curve([150, 246], [240, 250], [270, 190], [352, 150]); road(RR, 26, 7); haze(362, 128, 90, 60, 1.1 * t); P.village(362, 150, 0.32, 0.9, now, 3); for (const [x, y, k] of [[268, 172, 0.42], [400, 190, 0.6], [300, 236, 0.8]]) olive(x, y, k, now); ark(136, 250, 0.72, now, { glow: 1 }); for (let q = 0.14; q < t; q += 0.05) { const [x, y] = RR(q); ell(x, y, lerp(4, 1.8, q), lerp(2.2, 1, q)); fill(`rgba(${GOLD},1)`); } for (let n = 0; n < 5; n++) lord(20 + n * 21, 218 + (n % 2) * 12 - 6, 7, now); say(100, 216, -0.35, now, FOE, 1, 60, 14, 0.4);
    },
    dying({ now, s }) {
      sky(0.35); land(96, 0.5); let id = 0; for (let r = 0; r < 3; r++) { const y = 132 + r * 62; g.fillStyle = ['#241d30', '#281f30', '#2b2231'][r]; g.fillRect(L, y - 8, R - L, 500); seg(L, y - 8, R, y - 8, BRICK, 0.4, 0.9); // 山坡上三层，房子大小、高低、间隔都不一样
        for (let x = L + r * 27, n = 0; x < R; n++) { const a = RND[r * 40 + n], b = RND[r * 40 + n + 150], w = 46 + a * 40, h = 30 + b * 22, up = a > 0.62; const m = x + w * 0.42, seen = m > 10 && m < 390, k = seen ? id++ : -1; if (up) box(x + w * 0.45, y - h - 20, w * 0.5, 20, '#33253a', BRICK, 0.8, 1); box(x, y - h, w, h, n % 2 ? '#43303c' : '#382838', BRICK, 0.95, 1.2); for (let v = 8; v < h; v += 8) seg(x + 1, y - h + v, x + w - 1, y - h + v, BRICK, 0.18, 0.6); seg(x - 3, y - h, x + w + 3, y - h, BRICK, 1, 2.2);
          const d = [2, 9, 5, 12, 0, 7, 14].indexOf(k), t = d >= 0 ? ramp(s, 0.6 + d * 0.65, 1.6 + d * 0.65) : 0; box(m - 9, y - 25, 18, 25, '#0a0f1e', WOOD, 1, 1.1); g.globalAlpha = 1 - 0.94 * t; box(m - 9, y - 25, 18, 25, 'rgba(255,196,116,0.8)'); g.globalAlpha = 1; const px = x + w + 5 + Math.sin(now * 4 + n * 2) * 3 * (1 - t); if (d >= 0) { if (t > 0) out(m, y + 9, 6, t); if (t < 1) foe(m, y + 9, 6, (1 - t) * 0.95, now); } else if (n % 2) foe(px, y + 11, 5.4, 0.9, now); x += w + 7 + RND[r * 40 + n + 90] * 22; } }
      weigh(200, 50, 230, now, 0.75);
    },
    cry({ now, s }) {
      sky(1); land(222); const t = ramp(s, 0.2, 3.4); town(200, 246, 0.78, now, { seed: 6, lit: 0.55 }); for (let n = 0; n < 16; n++) foe(52 + n * 20 + RND[n] * 8, 254 + (n % 3) * 6, 4, 0.55, now); for (let n = 0; n < 17; n++) { const x0 = 70 + n * 16.4, y0 = 196 - RND[n + 5] * 26, h = t * (190 + RND[n + 30] * 70); for (let q = 0; q < 1; q += 0.03) { const X = (v) => lerp(x0, 200 + (x0 - 200) * 0.62, v) + Math.sin(v * 7 - now * 1.4 + n) * (2 + v * 9), a = 0.35 + 0.65 * Math.max(0, Math.sin(q * 11 - now * 2.4 + n * 1.7)); seg(X(q), y0 - q * h, X(q + 0.03), y0 - (q + 0.03) * h, n % 4 ? FOE : '255,190,160', a * (1 - q * 0.45), 2); } } // 每间屋子里一道呼声，抖着往上，在天上聚到一处
      haze(200, -10, 240, 70, 0.8 * ramp(s, 3, 6));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
