// 《薄伽梵歌》第 11 章故事版的画面：宇宙形相。黑天给阿周那一双天眼，他看见千日同升、两军冲进火里，最后一切收回成熟悉的样子。
// 那个形相只画光、火、漩涡和经文自己的比喻，不画脸、嘴、牙、手臂。前半是青白与金（惊奇），后半是红火（害怕），「我是时间」忽然安静，最后回到车上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { KING, KRISHNA, RED, RND, SANJAYA, SILVER, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '黑天对阿周那讲了很久', set: 'car', dur: 5.5, p: { tell: 1 } },
  { at: '他还有一个请求', set: 'car', dur: 5.5, p: { tell: 0, ask: 1 } },
  { at: '成百上千，种类繁多', set: 'many', dur: 6, p: { on: 1 } },
  { at: '我给你一双天眼', set: 'eyes', dur: 6, p: { on: 1 } },
  { at: '讲故事的是全胜', set: 'hall', dur: 5.5, p: { on: 1 } },
  { at: '那形相有无数张嘴和眼睛', set: 'adorn', dur: 6, p: { on: 1 } },
  { at: '一千个太阳同时升起', set: 'suns', dur: 7.5, p: { on: 1 } },
  { at: '却全聚在一处', set: 'one', dur: 6.5, p: { on: 1 } },
  { at: '梵天坐在莲花座上', set: 'lotus', dur: 5.5, p: { on: 1 } },
  { at: '也看不到你的起点', set: 'endless', dur: 6, p: { on: 1 } },
  { at: '日月是他的眼睛', set: 'fills', dur: 6, p: { on: 1 } },
  { at: '成群的天神正走进那光里', set: 'enter', dur: 6, p: { on: 1 } },
  { at: '那形相高触天空', set: 'terror', dur: 6, p: { on: 1 } },
  { at: '阿周那看见两军都在往里冲', set: 'rush', dur: 7, p: { on: 1 } },
  { at: '无数条河的急流', set: 'rivers', dur: 7, p: { on: 1 } },
  { at: '就像飞蛾', set: 'moths', dur: 6, p: { on: 1 } },
  { at: '形相如此可怖的你究竟是谁', set: 'who', dur: 6, p: { on: 1 } },
  { at: '我是时间', set: 'time', dur: 8, p: { on: 1 } },
  { at: '即使没有你', set: 'time', dur: 6, p: { on: 1, gone: 1 } },
  { at: '你只要做个工具就好', set: 'tool', dur: 6, p: { on: 1 } },
  { at: '向你的四面八方致敬', set: 'homage', dur: 6, p: { on: 1 } },
  { at: '他想起从前', set: 'friends', dur: 6, p: { on: 1 } },
  { at: '就像父亲包容儿子', set: 'bear', dur: 6, p: { on: 1 } },
  { at: '他想再看见从前的那个样子', set: 'old', dur: 5.5, p: { on: 1 } },
  { at: '你不要害怕，也不要慌乱', set: 'shrink', dur: 6.5, p: { on: 1 } },
  { at: '重新变回温和的身形', set: 'car', dur: 6, p: { calm: 1 } },
  { at: '只有靠专一的虔爱', set: 'paths', dur: 6.5, p: { on: 1 } },
  { at: '对一切众生都没有敌意', set: 'home', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.car = { tell: 0, ask: 0, calm: 0 }; START.time = { on: 0, gone: 0 };

const FIRE = '240,130,62', EMBER = '206,70,48', HOT = '255,214,140', ANG = Math.PI * (3 - Math.sqrt(5));
// 一千个太阳：从地平线上一点往外散开，越外越大
const SUNS = (() => { const r = seeded(311), q = seeded(90211), v = seeded(5507); return Array.from({ length: 1000 }, (_, n) => { const a = Math.PI * (1.01 + r() * 0.98), d = 16 + (q() ** 0.72) * 600; return [Math.cos(a) * d, Math.sin(a) * d * 0.62, 0.9 + (d / 600) * 7.4 * (0.5 + v() * 0.7), v()]; }).sort((a, b) => a[2] - b[2]); })();

const sets = (K) => {
  const { g, at, city, dawn, ell, fill, horse, ink, light, moon, palm, path, ring, seg, ship, sky } = K;
  const G = gita(K), { cockpit, hills, ground, arjuna, krishna, dots, gandiva, arrow } = G;

  /** 一大片光，中间最亮 */
  const glow = (x, y, r, c, a) => { if (a <= 0.01 || r <= 1) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.45, `rgba(${c},${cl(a) * 0.42})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 贴着地平线烧的一排火 */
  const blaze = (y, h, now, a = 1, mid = 0) => { for (let m = 0; m < 2; m++) for (let n = 0; n < 110; n++) { const i = (n * 2 + m * 171) % 400, x = L + (n + RND[i] + m * 0.5) * 11.4, l = h * (0.25 + RND[i + 50]) * (m ? 0.55 : 1) * (1 - mid * Math.min(1, Math.abs(x - 200) / 620)) * (0.8 + 0.2 * Math.sin(now * 3 + n * 1.7)), w = l * 0.22 + Math.sin(now * 2 + n) * 3; g.beginPath(); g.moveTo(x - 7, y); g.bezierCurveTo(x - 8, y - l * 0.45, x + w * 0.2 - 3, y - l * 0.6, x + w, y - l); g.bezierCurveTo(x + w * 0.7 + 2, y - l * 0.5, x + 9, y - l * 0.35, x + 7, y); fill(`rgba(${m ? FIRE : EMBER},${(m ? 0.6 : 0.5) * a})`); ink(m ? HOT : FIRE, 0.5 * a, 0.7); } };
  const wash = (c, a) => { if (a <= 0.005) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(L - 300, -500, R - L + 600, 1300); };
  /** 一圈火舌：绕着 (x, y)、从半径 r 往外烧，长 h */
  const flames = (x, y, r, h, n, now, a = 1, c = FIRE) => {
    if (a <= 0.01) return; const P = (q, d) => [x + Math.cos(q) * d, y + Math.sin(q) * d];
    for (let m = 0; m < 3; m++) for (let k = 0; k < n; k++) { // 三层：外层长而暗，里层短而亮；火苗都顺着一个方向甩、往上偏
      const id = (k * 3 + m * 61) % 400, t = ((k + m / 3) / n) * TAU + (RND[id] - 0.5) * 0.3, w = (TAU / n) * (0.75 - m * 0.16), up = 1 + 0.45 * Math.max(0, -Math.sin(t)), l = h * [1.25, 0.8, 0.42][m] * (0.25 + RND[id + 40] * 0.95) * up * (0.8 + 0.2 * Math.sin(now * (2.4 + RND[id + 9]) + k * 2.3)), sw = (0.34 + 0.1 * Math.sin(now * 2 + k)) * (l / (r + l)) * 1.5;
      g.beginPath(); g.moveTo(...P(t - w, r)); g.bezierCurveTo(...P(t - w * 0.9, r + l * 0.45), ...P(t + sw * 0.35 - w * 0.5, r + l * 0.62), ...P(t + sw, r + l)); g.bezierCurveTo(...P(t + sw * 0.62 + w * 0.1, r + l * 0.6), ...P(t + w * 1.1, r + l * 0.42), ...P(t + w, r)); fill(`rgba(${[EMBER, c, HOT][m]},${[0.42, 0.5, 0.6][m] * a})`); if (m) ink([c, c, HOT][m], 0.55 * a, 0.7);
    }
  };
  /** 火口：暗的中心，往里转的光 */
  const maw = (x, y, r, now, a = 1, sq = 1, h = 0.5) => { if (r < 2) return; at(x, y, 0, () => { g.scale(1, sq); g.globalAlpha = a; glow(0, 0, r * 3.1, FIRE, 0.75); flames(0, 0, r * 0.97, r * h, 34, now); ell(0, 0, r, r); const q0 = g.createRadialGradient(0, 0, 0, 0, 0, r); q0.addColorStop(0, '#030106'); q0.addColorStop(0.5, '#0d0409'); q0.addColorStop(0.78, '#561c14'); q0.addColorStop(0.94, '#d8692c'); q0.addColorStop(1, '#ffd68c'); fill(q0); for (let n = 0; n < 34; n++) { const t0 = RND[n] * TAU + now * (0.5 + RND[n + 30] * 0.5), d0 = r * (0.62 + RND[n + 60] * 0.36), len = 0.7 + RND[n + 90] * 1.1; g.beginPath(); for (let q = 0; q <= 14; q++) { const u = q / 14, d = d0 * (1 - u * 0.4); g.lineTo(Math.cos(t0 + u * len) * d, Math.sin(t0 + u * len) * d); } ink(n % 3 ? FIRE : HOT, 0.35 + 0.5 * RND[n + 7], 0.7 + RND[n + 3] * 1.3); } // 被吸进去的光，越往里越暗
    g.globalAlpha = 1; }); };
  const disc = (x, y, r, rot, c = GOLD, a = 1) => at(x, y, rot, () => { ell(0, 0, r, r); fill(`rgba(40,58,98,${a})`); ink(c, a, 1.4); ring(0, 0, r * 0.36, c, a, 1); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; path([[Math.cos(t) * r, Math.sin(t) * r], [Math.cos(t + 0.18) * r * 1.26, Math.sin(t + 0.18) * r * 1.26], [Math.cos(t + 0.4) * r, Math.sin(t + 0.4) * r]]); ink(c, a, 1); seg(Math.cos(t) * r * 0.36, Math.sin(t) * r * 0.36, Math.cos(t) * r, Math.sin(t) * r, c, a * 0.55, 0.7); } });
  const mace = (x, y, k, rot, a = 1) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.rect(-34, -2.4, 46, 4.8); fill(`rgba(90,60,40,${a})`); ink(GOLD, a, 1.2); for (let n = 0; n < 5; n++) seg(-30 + n * 8, -2.4, -27 + n * 8, 2.4, GOLD, a * 0.8, 0.8); ell(-36, 0, 4, 4); fill(`rgba(138,90,42,${a})`); ink(GOLD, a, 1); ell(23, 0, 14, 12); fill(`rgba(138,90,42,${a})`); ink(GOLD, a, 1.5); for (const u of [15, 23, 31]) { ell(u, 0, 2.5, Math.sqrt(1 - ((u - 23) / 14) ** 2) * 12); ink(GOLD, a * 0.8, 0.9); } path([[36, -3], [44, 0], [36, 3]]); ink(GOLD, a, 1.3); });
  const spear = (x, y, k, rot, a = 1) => at(x, y, rot, () => { g.scale(k, k); seg(-36, 0, 22, 0, GOLD, a, 1.8); path([[22, -5], [40, 0], [22, 5], [26, 0]]); g.closePath(); fill(`rgba(200,212,242,${a})`); ink(GOLD, a, 1); for (const u of [16, 19]) seg(u, -3, u, 3, RED, a, 1.4); });
  const sword = (x, y, k, rot, a = 1) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-14, -3); g.quadraticCurveTo(12, -8, 34, 2); g.quadraticCurveTo(12, 5, -14, 3); g.closePath(); fill(`rgba(170,186,222,${a})`); ink(SILVER, a, 1); seg(-15, -7, -15, 7, GOLD, a, 2); seg(-15, 0, -26, 0, GOLD, a, 3); });
  const crown = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-20, 10); g.lineTo(-24, -8); g.lineTo(-13, 0); g.quadraticCurveTo(-10, -18, 0, -34); g.quadraticCurveTo(10, -18, 13, 0); g.lineTo(24, -8); g.lineTo(20, 10); g.closePath(); fill(`rgba(106,74,30,${a})`); ink(GOLD, a, 1.7); seg(-20, 5, 20, 5, GOLD, a, 1.1); for (const u of [-13, 0, 13]) { ell(u, 0.5, 2.2, 2.8); fill(`rgba(${u ? KRISHNA : RED},${a})`); ink(GOLD, a, 0.8); } ell(0, -36, 3, 3); fill(`rgba(${GOLD},${a})`); ell(0, -14, 3, 5); ink(GOLD, a * 0.8, 0.9); });
  /** 灭了的光只剩一圈 */
  const husk = (x, y, r, c, a) => ring(x, y, r + 0.6, c, a * 0.75, 0.9);
  const sun = (x, y, r, a = 1) => { glow(x, y, r * 4, GOLD, 0.7 * a); ell(x, y, r, r); fill(`rgba(255,232,170,${a})`); ink(GOLD, a, 1.2); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(x + Math.cos(t) * r * 1.25, y + Math.sin(t) * r * 1.25, x + Math.cos(t) * r * (n % 2 ? 1.5 : 1.8), y + Math.sin(t) * r * (n % 2 ? 1.5 : 1.8), GOLD, a * 0.9, 1); } };
  /** 车板上的弓：到第 18 章才重新拿起来 */
  const bowDown = () => { gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); };
  const pillars = () => { g.fillStyle = '#0b1024'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (const x of [-150, -50, 50, 350, 450, 550]) { g.beginPath(); g.rect(x - 11, -140, 22, 350); fill('#1a2342'); ink(PALE, 0.75, 1.1); for (let n = -7; n <= 7; n += 3.5) seg(x + n, -130, x + n, 200, PALE, 0.24, 0.6); path([[x - 11, 46], [x - 24, 26], [x + 24, 26], [x + 11, 46]]); g.closePath(); fill('#243056'); ink(GOLD, 0.8, 1.1); g.beginPath(); g.rect(x - 17, 200, 34, 10); fill('#243056'); ink(GOLD, 0.8, 1); } ground(208, '#131b36'); };

  return {
    car({ s, now, p }) {
      sky(0.5); dawn(0.3 + 0.3 * p.calm); const z = 1 + 0.26 * p.ask; g.save(); g.translate(214, 200); g.scale(z, z); g.translate(-214, -200 + 8 * p.ask);
      hills(120, L, R, 0.8); ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65 + 0.25 * p.calm); cockpit(); bowDown();
      // 讲过的话：众生一个个亮起来，又一个个灭掉
      if (p.tell > 0.02) for (let n = 0; n < 15; n++) { const u = (now * 0.09 + n / 15) % 1, x = lerp(272, 156, u) + Math.sin(n * 2.1) * 14, y = 172 - Math.sin(u * Math.PI) * (72 + (n % 4) * 20), a = Math.sin(u * Math.PI) * p.tell; light(x, y, 3.6, [LAMP, HOT, SANJAYA, SILVER][n % 4], a); if (u > 0.62) ring(x, y, 4 + (u - 0.62) * 24, PALE, 0.7 * (1 - u) * 2 * p.tell, 0.8); }
      if (p.ask > 0.02) { for (let n = 0; n < 8; n++) { g.beginPath(); g.arc(276, 178, 22 + n * 15 + Math.sin(now * 1.1 + n) * 2, 0, TAU); g.setLineDash?.([3, 6]); ink(KRISHNA, p.ask * (0.62 - n * 0.065), 1); g.setLineDash?.([]); } dots(160, 206, 254, 183, ramp(s, 0.6, 3), GOLD, 14); }
      const up = Math.max(p.ask, p.calm); arjuna(150, lerp(224, 204, up), 0.95, 8.5); krishna(276, 178, 1, 9); if (p.calm > 0.02) { for (let n = 0; n < 4; n++) ring(276, 178, 22 + n * 11 + Math.sin(now * 1.2 + n) * 1.5, KRISHNA, p.calm * (0.6 - n * 0.13), 1.1); for (let n = 0; n < 3; n++) ring(150, 204, 15 + n * 8, GOLD, p.calm * (0.5 - n * 0.14), 1); dots(260, 182, 166, 200, ramp(s, 1.2, 3.4), KRISHNA, 16); }
      g.restore();
    },
    many({ s, now, half }) {
      sky(0.9); const t = ramp(s, 0.4, 4); glow(200, 130, 190, KRISHNA, 0.5 * t);
      const col = [KRISHNA, GOLD, SANJAYA, '226,150,190', HOT, SILVER, KING, '240,150,96'];
      for (let n = 0; n < 330; n++) { const a = n * ANG + RND[n % 500] * 0.5, d = (20 + Math.sqrt(n) * 18.5) * t, x = 200 + Math.cos(a) * d * 1.15, y = 130 + Math.sin(a) * d * 0.86; if (Math.abs(x - 200) > half + 20 || y > 300) continue; const k = (2.6 + d * 0.036) * (0.7 + RND[(n + 200) % 500] * 0.6), c = col[n % 8], al = cl(t * 2.4 - RND[(n + 100) % 500] * 0.8);
        at(x, y, a + now * 0.3 * (n % 2 ? 1 : -1), () => { const m = (n * 7) % 6; if (m === 0) { ring(0, 0, k, c, al, 1.2); ring(0, 0, k * 0.5, c, al, 0.9); } else if (m === 5) { for (let q = 0; q < 5; q++) { ell(Math.cos(q * 1.257) * k * 0.62, Math.sin(q * 1.257) * k * 0.62, k * 0.55, k * 0.3, q * 1.257); fill(`rgba(${c},${al * 0.4})`); ink(c, al, 0.9); } } else { g.beginPath(); const v = m + 2; for (let q = 0; q < v * (m === 3 ? 2 : 1); q++) { const u = (q / (v * (m === 3 ? 2 : 1))) * TAU, e = m === 3 && q % 2 ? k * 0.45 : k; g.lineTo(Math.cos(u) * e, Math.sin(u) * e); } g.closePath(); fill(`rgba(${c},${al * 0.32})`); ink(c, al, 1.1); } }); }
      krishna(200, 130, 1, 10); ring(200, 130, 22 + Math.sin(now) * 2, SILVER, 0.7, 1);
    },
    eyes({ s, now, half }) {
      const ax = 108, ay = 200, bx = 236, by = 142; // 肉眼看到的：普通的夜、一点光
      sky(0.35); hills(196, L, R, 0.6); ground(206, '#151a2e'); krishna(bx, by, 0.85, 6);
      const t = ramp(s, 1.6, 4.6), r = t * (214 + Math.max(0, half - 200) * 0.75); if (r > 2) { g.save(); g.beginPath(); g.arc(ax, ay, r, 0, TAU); g.clip(); // 天眼看到的：同一个地方，全是光
        g.fillStyle = '#16305e'; g.fillRect(-420, -400, 1240, 900); glow(bx, by, 260, KRISHNA, 0.95); glow(bx, by, 120, SILVER, 0.75); for (let n = 0; n < 64; n++) { const a = (n / 64) * TAU + now * 0.03; seg(bx + Math.cos(a) * 26, by + Math.sin(a) * 26, bx + Math.cos(a) * (70 + (n % 4) * 60), by + Math.sin(a) * (70 + (n % 4) * 60), n % 3 ? SILVER : GOLD, 0.6, n % 2 ? 0.8 : 1.4); } for (let n = 0; n < 7; n++) ring(bx, by, 22 + n * 24 + ((now * 8) % 24), n % 2 ? GOLD : SILVER, 0.7 - n * 0.09, 1.3);
        for (let n = 0; n < 60; n++) light(ax - 200 + RND[n] * 420, ay - 210 + RND[n + 60] * 300, 1 + RND[n + 120] * 2.2, [GOLD, SILVER, SANJAYA][n % 3], 0.85); light(bx, by, 15, SILVER, 1); hills(196, L, R, 0.8); g.fillStyle = '#24508c'; g.fillRect(-420, 206, 1240, 200); glow(bx, 206, 190, SILVER, 0.55); for (let n = 0; n < 9; n++) seg(-420, 206 + n * (4 + n), 820, 206 + n * (4 + n), SILVER, 0.6 - n * 0.05, 1); g.restore(); ring(ax, ay, r, SILVER, 0.95, 1.8); ring(ax, ay, r + 5, KRISHNA, 0.6, 1); }
      const u = ramp(s, 0.3, 1.8); for (let n = 0; n < 14; n++) { const q = ((n / 14) + now * 0.2) % 1; light(lerp(bx, ax, q), lerp(by, ay, q) - Math.sin(q * Math.PI) * 20, 1.9, KRISHNA, u * Math.sin(q * Math.PI)); } arjuna(ax, ay, 1, 8); ring(ax, ay, 15, KRISHNA, u, 1.5); ring(ax, ay, 19, SILVER, u * 0.7, 1);
    },
    hall({ s, now, p }) {
      pillars(); const t = ramp(s, 0.6, 3.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(52 + n * 8, 200 - n * 8, 104 - n * 16, 8); fill('#22304f'); ink(GOLD, 0.9, 1); } g.beginPath(); g.moveTo(78, 184); g.lineTo(78, 104); g.quadraticCurveTo(104, 72, 130, 104); g.lineTo(130, 184); g.closePath(); fill('#2a2244'); ink(GOLD, 1, 1.6); g.beginPath(); g.moveTo(84, 180); g.lineTo(84, 108); g.quadraticCurveTo(104, 82, 124, 108); g.lineTo(124, 180); ink(GOLD, 0.5, 0.8); light(104, 152, 7.4, KING, 0.55); ring(104, 152, 14, KING, 0.4, 0.9); ring(104, 152, 20, KING, 0.22, 0.9);
      const x = 222, y = 196; path([[x + 3, y - 7], [176, 116], [372, 116]]); g.closePath(); g.globalAlpha = 0.16 * t; fill(`rgb(${SANJAYA})`); g.globalAlpha = 1; const cx = 276, cy = 78; glow(cx, cy, 190, HOT, 0.42 * t); // 他看见的光照进了大厅
      g.save(); ell(cx, cy, 100 * t + 0.1, 62 * t + 0.1); g.clip(); g.fillStyle = '#1c3a6c'; g.fillRect(100, -20, 360, 200); glow(cx, cy - 6, 110, SILVER, 1); for (let n = 0; n < 54; n++) { const a = (n / 54) * TAU + now * 0.04; seg(cx + Math.cos(a) * 17, cy - 6 + Math.sin(a) * 17, cx + Math.cos(a) * (n % 2 ? 130 : 62), cy - 6 + Math.sin(a) * (n % 2 ? 130 : 62), n % 3 ? GOLD : SILVER, 0.85, 1); } light(cx, cy - 6, 12, SILVER, 1); for (let n = 0; n < 4; n++) ring(cx, cy - 6, 20 + n * 15 + ((now * 5) % 15), KRISHNA, 0.9 - n * 0.2, 1.4); g.fillStyle = '#231f2e'; g.fillRect(100, 122, 360, 60); arjuna(cx, 119, 1, 3.6); g.restore(); ell(cx, cy, 100 * t, 62 * t); ink(SANJAYA, t, 1.8); ell(cx, cy, 106 * t, 67 * t); ink(SANJAYA, 0.45 * t, 0.9);
      light(x, y, 5.6, SANJAYA, 1); for (let n = 0; n < 3; n++) ring(x, y, 11 + n * 6, SANJAYA, 0.6 - n * 0.16, 1); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(lerp(x - 10, 122, q), lerp(y - 4, 158, q) - Math.sin(q * Math.PI) * 10, 2, 2); fill(`rgba(${SANJAYA},${Math.sin(q * Math.PI)})`); }
    },
    adorn({ s, now, half }) {
      sky(0.8); const t = ramp(s, 0.2, 3.8), X = 200, Y = 128; glow(X, Y, 300, KRISHNA, 0.55); glow(X, Y, 130, SILVER, 0.6);
      for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU + RND[n] * 0.1; seg(X + Math.cos(a) * 30, Y + Math.sin(a) * 30, X + Math.cos(a) * (90 + RND[n + 9] * 500) * t, Y + Math.sin(a) * (90 + RND[n + 9] * 500) * t, n % 3 ? PALE : GOLD, 0.3, 0.8); }
      // 花环：三条从光里绕出来的花带
      for (let k = 0; k < 3; k++) for (let n = 0; n < 46; n++) { const u = n / 46, a = k * 2.094 + u * 4.4 + now * 0.05, d = 34 + u * 330 * t, x = X + Math.cos(a) * d * 1.12, y = Y + Math.sin(a) * d * 0.8 + Math.sin(n * 1.3) * 3, al = cl(t * 3 - u * 2); if (al < 0.02 || Math.abs(x - X) > half + 12) continue; const c = ['240,170,96', '236,150,176', SILVER][(n + k) % 3], z = 2.2 + u * 5; for (let m = 0; m < 5; m++) { ell(x + Math.cos(m * 1.257 + n) * z * 0.72, y + Math.sin(m * 1.257 + n) * z * 0.72, z * 0.52, z * 0.4, m * 1.257 + n); fill(`rgba(${c},${0.75 * al})`); } ell(x, y, z * 0.32, z * 0.32); fill(`rgba(${GOLD},${al})`); }
      // 举着的兵器，朝着每一个方向
      for (let n = 0; n < 60; n++) { const a = n * ANG + 0.5, d = (58 + Math.sqrt(n) * 37) * (0.5 + 0.5 * t), x = X + Math.cos(a) * d * 1.1, y = Y + Math.sin(a) * d * 0.78, al = cl(t * 3.4 - n * 0.04), k = 0.42 + d * 0.0021; if (al < 0.02 || Math.abs(x - X) > half + 40) continue; [() => disc(x, y, 14 * k, now * 0.6 + n, GOLD, al), () => mace(x, y, k * 0.85, a, al), () => spear(x, y, k, a, al), () => sword(x, y, k, a, al)][n % 4](); }
      light(X, Y, 15, SILVER, 1); ring(X, Y, 24, KRISHNA, 1, 1.8); ring(X, Y, 29 + Math.sin(now * 1.3) * 1.5, GOLD, 0.8, 1);
    },
    suns({ s, now, half }) {
      sky(1 - 0.8 * ramp(s, 0.8, 4)); const t = ramp(s, 0.5, 6.4), V = 214; dawn(0.75 * t); wash('196,112,52', 0.3 * t); glow(200, V, 460, HOT, 0.95 * t); glow(200, V, 170, '255,250,226', 0.95 * t);
      const spots = SUNS.map(([dx, dy, r, q]) => { const k = cl(t * 1.25 - q * 0.2); return [200 + dx * lerp(0.75, 1, k), V + 12 + dy * k * 1.04 - 12 * k, r * (0.4 + 0.6 * k), k, q]; }).filter(([x, y, r]) => Math.abs(x - 200) < half + 12 && y < V + 9);
      // 一千个，一个不少：小的一笔画完，大的带光晕与光芒
      g.save(); g.beginPath(); g.rect(L - 300, -500, R - L + 600, V + 500); g.clip(); for (const [x, y, r, k, q] of spots) if (r > 3.4 && q < 0.4) light(x, y, r, GOLD, 0.8 * k); g.beginPath(); for (const [x, y, r] of spots) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } fill('rgba(255,240,196,0.97)'); g.strokeStyle = 'rgba(214,140,54,0.85)'; g.lineWidth = 0.7; g.stroke();
      g.beginPath(); for (const [x, y, r, , q] of spots) if (r > 3) for (let n = 0; n < 10; n++) { const a = n * 0.628 + q * 9 + now * 0.12, e = r * (n % 2 ? 1.55 : 1.9); g.moveTo(x + Math.cos(a) * r * 1.22, y + Math.sin(a) * r * 1.22); g.lineTo(x + Math.cos(a) * e, y + Math.sin(a) * e); } ink('255,232,170', 0.9, 0.9); g.restore();
      g.fillStyle = '#2a1f2a'; g.fillRect(L - 300, V, R - L + 600, 400); const q = g.createLinearGradient(0, V, 0, V + 60); q.addColorStop(0, `rgba(255,206,120,${0.85 * t})`); q.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = q; g.fillRect(L - 300, V, R - L + 600, 60); seg(L, V, R, V, HOT, 1, 1.6); for (let n = -16; n <= 16; n++) seg(200 + n * 13, V, 200 + n * 62, 300, HOT, 0.4 * t, 0.9); path([[196, 238], [204, 238], [218, 300], [182, 300]]); fill(`rgba(30,18,26,${0.7 * t})`); arjuna(200, 234, 1, 6); ring(200, 234, 11, '120,60,40', 0.8 * t, 1.3);
    },
    one({ s, now, half }) {
      sky(0.7); const t = ramp(s, 0.5, 4.6), X = 200, Y = 118, O = 112; glow(X, Y, 270, KRISHNA, 0.6); ell(X, Y, O, O); fill('rgba(18,38,78,0.75)');
      const bit = (tx, ty, ox, oy, k, f, d = 0) => { const u = cl(t * 1.5 - d * 0.5), e = u * u * (3 - 2 * u); at(lerp(ox, tx, e), lerp(oy, ty, e), 0, () => { g.scale(k, k); f(); }); };
      // 整个宇宙：原来四处散着，现在都进到一个圈里
      g.save(); ell(X, Y, O - 1, O - 1); g.clip(); g.globalAlpha = t; hills(136, 60, 340, 0.95); path([[60, 164], [340, 164], [340, 260], [60, 260]]); fill('#122a50'); for (let n = 0; n < 10; n++) { g.beginPath(); for (let x = 70; x <= 330; x += 8) g.lineTo(x, 166 + n * 6 + Math.sin(x * 0.08 + now + n * 1.7) * 2); ink(LAMP, 0.6 - n * 0.045, 0.9); } for (let n = 0; n < 60; n++) { ell(96 + RND[n] * 208, 14 + RND[n + 70] * 84, 0.6 + RND[n + 140], 0.6 + RND[n + 140]); fill(`rgba(${SILVER},0.9)`); } g.globalAlpha = 1; g.restore();
      bit(148, 56, 20, -20, 0.8, () => sun(0, 0, 12), 0.1); bit(254, 56, 390, -10, 0.85, () => moon(0, 0, 1), 0.3); bit(192, 160, -60, 120, 0.62, () => city({ lit: 1 }), 0.5); bit(122, 160, -20, 230, 1.1, () => { palm(0, 0, 34); palm(12, 2, 26); }, 0.7); bit(270, 163, 440, 190, 0.66, () => horse(0, 0, 1, 1.2, 1, ['#aab8dc', SILVER, '240,190,96']), 0.4); bit(200, 206, 330, 300, 0.62, () => ship({ sail: 1 }), 0.8);
      for (let n = 0; n < 30; n++) { const u = cl(t * 1.5 - RND[n] * 0.5), a = n * ANG, x0 = 200 + Math.cos(a) * (190 + RND[n + 50] * 330), y0 = 118 + Math.sin(a) * (150 + RND[n + 9] * 90), d = 88 + RND[n + 150] * 18, x = lerp(x0, X + Math.cos(a * 2) * d, u), y = lerp(y0, Y + Math.sin(a * 2) * d, u); if (Math.abs(x - 200) < half + 9) light(x, y, 1.7, [GOLD, LAMP, SANJAYA, RED][n % 4], 0.9); }
      ring(X, Y, O, KRISHNA, 1, 2.2); ring(X, Y, O + 6, SILVER, 0.55, 1); for (let n = 0; n < 44; n++) { const a = (n / 44) * TAU + now * 0.03; seg(X + Math.cos(a) * (O + 10), Y + Math.sin(a) * (O + 10), X + Math.cos(a) * (O + (n % 2 ? 17 : 24)), Y + Math.sin(a) * (O + (n % 2 ? 17 : 24)), n % 2 ? KRISHNA : GOLD, 0.75, 1.1); }
      const h = ramp(s, 3.6, 5.6), ax = 58, ay = lerp(214, 230, h); for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU; seg(ax + Math.cos(a) * 10, ay + Math.sin(a) * 10, ax + Math.cos(a) * 15, ay + Math.sin(a) * 15, GOLD, h, 1); } arjuna(ax, ay, 1, 6); // 他低下头，汗毛直竖
    },
    lotus({ s, now, half }) {
      sky(0.7); const t = ramp(s, 0.2, 3), X = 200, Y = 176; glow(X, 120, 260, KRISHNA, 0.55); for (let n = 0; n < 8; n++) ring(X, 122, 96 + n * 34, KRISHNA, 0.55 - n * 0.055, 1.2);
      // 仙人：一排排坐成弧
      for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const a = Math.PI * (1.03 + ((n + 0.5) / 26) * 0.94), d = 112 + r * 27, x = X + Math.cos(a) * d * (1.2 + r * 0.16), y = 172 + Math.sin(a) * d * 0.95; if (Math.abs(x - X) < half + 9) light(x + RND[n + r * 30] * 5, y + RND[n + r * 30 + 7] * 6, 2.3 + RND[n] * 0.8, [SILVER, LAMP, GOLD][(n + r) % 3], cl(t * 2.4 - r * 0.4 - RND[n + r * 9] * 0.5)); }
      // 莲花
      const petal = (a, l, w, c) => at(X, Y, a, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w, -l * 0.35, -w * 0.8, -l * 0.8, 0, -l); g.bezierCurveTo(w * 0.8, -l * 0.8, w, -l * 0.35, 0, 0); fill(c); ink('244,190,206', 1, 1.2); for (const e of [-0.45, 0, 0.45]) { g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(e * w * 1.1, -l * 0.5, e * w * 0.35, -l * 0.86); ink('244,190,206', 0.4, 0.7); } }); const o = 0.25 + 0.75 * t;
      for (const e of [-3, 3, -2, 2, -1, 1]) petal(e * 0.44 * o, 62 - Math.abs(e) * 3, 15, '#6a3a5c'); for (const e of [-2.5, 2.5, -1.5, 1.5, -0.5, 0.5]) petal(e * 0.42 * o, 47, 13, '#83486a'); ell(X, Y - 26, 21, 8); fill('#8a6a2a'); ink(GOLD, 1, 1.4); for (let n = 0; n < 7; n++) { ell(X - 14 + n * 4.7, Y - 26 + (n % 2) * 2.4, 1.3, 1); fill(`rgba(${HOT},1)`); } glow(X, Y - 46, 70, HOT, 0.8 * t); light(X, Y - 46, 9, HOT, 1); ring(X, Y - 46, 16, GOLD, 0.8, 1.1);
      g.beginPath(); g.moveTo(X, Y); g.bezierCurveTo(X - 14, Y + 28, X + 16, Y + 44, X, Y + 120); ink('142,200,170', 0.9, 3.2);
      // 神圣的蛇
      for (const e of [-1, 1]) { const pts = []; for (let n = 0; n <= 60; n++) { const u = n / 60; pts.push([X + e * (58 + u * 94), 236 - u * 86 + Math.sin(u * 11 + now * 1.1) * 14 * (1.1 - u * 0.5)]); } const m = pts.slice(0, Math.max(2, Math.round(61 * t))); path(m); ink('60,120,108', 1, 7); path(m); ink(SANJAYA, 0.95, 1); for (let n = 2; n < m.length - 1; n += 2) { const [x, y] = m[n]; seg(x - 1.6, y - 3, x + 1.6, y + 3, SANJAYA, 0.8, 0.9); } const [hx, hy] = m.at(-1); ell(hx + e * 3, hy - 3, 7, 5.4, -e * 0.5); fill('#3c786c'); ink(SANJAYA, 1, 1.2); }
    },
    endless({ s, now }) {
      sky(0.35); const X = 200, Y = 116, z = 1.34, f = (now * 0.42) % 1, t = ramp(s, 0, 1.6); glow(X, Y, 330, KRISHNA, 0.55); // 一圈套一圈，往里往外都没有头
      for (let n = -1; n < 24; n++) { const r = 2.2 * z ** (n + f), k = Math.round(now * 0.42 - f) - n, a = cl((n + f + 1) / 4) * t; if (r > 800) continue; const c = [KRISHNA, GOLD, SILVER, SANJAYA][((k % 4) + 4) % 4]; ell(X, Y, r * 1.12, r * 0.86); ink(c, 0.85 * a, 0.7 + r * 0.007); ell(X, Y, r * 1.18, r * 0.9); ink(c, 0.3 * a, 0.6); for (let m = 0; m < 9; m++) { const q = (m / 9) * TAU + k * 0.7 + now * 0.05; if (r > 9 && r < 420) light(X + Math.cos(q) * r * 1.12, Y + Math.sin(q) * r * 0.86, 0.5 + r * 0.016, c, 0.9 * a); } }
      for (let n = 0; n < 36; n++) { const a = (n / 36) * TAU; seg(X + Math.cos(a) * 22, Y + Math.sin(a) * 17, X + Math.cos(a) * 700, Y + Math.sin(a) * 540, n % 2 ? PALE : GOLD, 0.2, 0.8); } light(X, Y, 3.4, SILVER, 1); glow(X, Y, 40, SILVER, 0.8);
      const ax = lerp(120, 156, ramp(s, 0.5, 5)), ay = lerp(232, 196, ramp(s, 0.5, 5)); dots(76, 262, ax - 6, ay + 5, t, GOLD, -6); arjuna(ax, ay, 1, 6);
    },
    fills({ s, now }) {
      sky(0.7); const t = ramp(s, 0.6, 4.6), j = Math.sin(now * 17) * 1.3 * t; hills(214 + j, L, R, 1); ground(222 + j * 0.6); const w = lerp(20, 760, t * t);
      { const q = g.createLinearGradient(200 - w, 0, 200 + w, 0), a = 0.62; q.addColorStop(0, `rgba(${FIRE},0)`); q.addColorStop(0.3, `rgba(${FIRE},${a * 0.55})`); q.addColorStop(0.5, `rgba(${HOT},${a * 1.2})`); q.addColorStop(0.7, `rgba(${FIRE},${a * 0.55})`); q.addColorStop(1, `rgba(${FIRE},0)`); g.fillStyle = q; g.fillRect(200 - w, -400, w * 2, 622); }
      for (let n = 0; n < 66; n++) { const u = (n - 32.5) * 19, e = cl((w - Math.abs(u) * 1.5) / 60); if (e <= 0) continue; const x = 200 + u; g.beginPath(); for (let y = 218; y >= -120; y -= 12) g.lineTo(x + Math.sin(y * 0.045 + now * 2.2 + n * 1.9) * (4 + (218 - y) * 0.02), y); ink(n % 3 ? HOT : GOLD, 0.5 * e, n % 2 ? 0.8 : 1.6); } glow(200, 108, 150, '255,248,226', 0.95 * t); light(200, 108, 13 + 3 * t, SILVER, 1); for (let n = 0; n < 4; n++) ring(200, 108, 26 + n * 14 + Math.sin(now * 2 + n) * 2, n % 2 ? GOLD : KRISHNA, 0.9 - n * 0.18, 1.4);
      sun(78, 70 + j, 15); moon(322, 70 - j, 1); arjuna(200 + j, 238, 1, 5.6);
    },
    enter({ s, now, half }) {
      sky(0.55); hills(212, L, R, 0.6); ground(220, '#1c1a2c'); const t = ramp(s, 0.2, 2.4), X = 200, Y = 104; glow(X, Y, 270, FIRE, 0.5 * t); glow(X, Y, 130, SILVER, 0.8); for (let n = 0; n < 5; n++) ring(X, Y, 34 + n * 13 + Math.sin(now * 1.5 + n) * 2, n % 2 ? HOT : KRISHNA, 0.75 - n * 0.12, 1.3); light(X, Y, 20, SILVER, 1);
      for (let k = 0; k < 7; k++) for (let n = 0; n < 22; n++) { const u0 = (n / 22 + now * 0.05 + k * 0.13 + RND[n + k * 22 + 100] * 0.08) % 1, u = u0 * lerp(0.3, 1, ramp(s, 0.4, 5)), a = k * 0.898 + 0.4 + u * 1.5 + (RND[n + k * 22 + 200] - 0.5) * 0.62 * (1 - u * 0.6), d = lerp(310, 26, u), x = X + Math.cos(a) * d * 1.2 + RND[n + k * 22] * 9, y = Y + Math.sin(a) * d * 0.66 + RND[n + k * 22 + 30] * 9; if (y < 214 && Math.abs(x - X) < half + 8) { const q = Math.atan2((y - Y) / 0.66, (x - X) / 1.2) - 0.22, l = d + 15; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(X + Math.cos(q + 0.1) * (d + 8) * 1.2, Y + Math.sin(q + 0.1) * (d + 8) * 0.66, X + Math.cos(q) * l * 1.2, Y + Math.sin(q) * l * 0.66); ink(HOT, 0.6 * t * cl((1 - u) * 5), 1.2); light(x, y, 1.7 + RND[n + k * 22 + 60] * 1.8, [SILVER, LAMP, HOT][(n + k) % 3], t * cl((1 - u) * 5)); } }
      // 站在边上、惊愕地望着的
      for (let n = 0; n < 44; n++) { const x = L + (n + RND[n] * 0.7) * 28.5, y = 226 + RND[n + 50] * 16; if (Math.abs(x - X) > half + 20) continue; const c = [SANJAYA, SILVER, '226,150,190', HOT][n % 4]; light(x, y, 3, c, 0.95); if (n % 3 === 0) for (let m = 0; m < 3; m++) { const q = (now * 0.3 + m / 3 + RND[n]) % 1; g.beginPath(); g.arc(x, y - 4, 6 + q * 34, Math.PI * 1.25, Math.PI * 1.75); ink(c, 0.6 * (1 - q) * t, 1); } }
    },
    terror({ s, now }) {
      sky(0.25); const t = ramp(s, 0, 3.6), j = Math.sin(now * 21) * 2 * t, h = Math.cos(now * 17) * 1.5 * t; wash('90,16,20', 0.5 * t); g.save(); g.translate(j, h); hills(214, L, R, 0.7); ground(222, '#241420'); blaze(216, 26, now, t); maw(200, 92, lerp(20, 82, t), now, 1, 0.94, 0.62); g.restore();
      // 辨不清方向：四方的刻度绕着他乱转
      const x = 200 + Math.sin(now * 25) * 2.4, y = 228; for (let k = 0; k < 2; k++) at(x, y, (k ? -1 : 1) * now * 1.1, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(0, 0, 15 + k * 7, n * 1.571, n * 1.571 + 0.9); ink(GOLD, 0.85 - k * 0.3, 1.3); } }); arjuna(x, y, 1, 6.4);
    },
    rush({ s, now, half }) {
      sky(0.25); const t = ramp(s, 0, 1.6), X = 200, Y = 92, O = 54; wash('86,18,20', 0.42); hills(150, L, R, 0.6); ground(158, '#251722'); maw(X, Y, O, now, 1, 0.9);
      for (let n = 0; n < 9; n++) { const w = 26 + n * 26; g.beginPath(); g.moveTo(X - 24 - n * 3, Y + O * 0.72); g.quadraticCurveTo(X - w * 0.9, 180, X - w * 2.1, 300); g.moveTo(X + 24 + n * 3, Y + O * 0.72); g.quadraticCurveTo(X + w * 0.9, 180, X + w * 2.1, 300); ink(FIRE, 0.22, 0.9); }
      // 两边的人，沿着弯路往火口里去；进去的只剩一圈
      const N = 190; for (let n = 0; n < N; n++) { const e = n % 2 ? 1 : -1, q = RND[n], u = ((n / N + now * 0.055 + RND[n + 200] * 0.02) % 1) * lerp(0.12, 1, ramp(s, 0.6, 5.4)), y0 = 172 + q * 104, x0 = X + e * (150 + RND[n + 90] * 460), m = 1 - (1 - u) ** 1.15, bx = X + e * (64 + q * 70), by = 214 - q * 24, ex = X + e * RND[n + 150] * 30, ey = Y + 16 * RND[n + 60], x = (1 - m) ** 2 * x0 + 2 * m * (1 - m) * bx + m * m * ex, y = (1 - m) ** 2 * y0 + 2 * m * (1 - m) * by + m * m * ey; if (Math.abs(x - X) > half + 10) continue; const c = e > 0 ? RED : LAMP, k = 3.5 - 2 * m, d = Math.hypot(x - X, (y - Y) / 0.9), burn = cl((d - O + 6) / 22), a = t * cl((1 - u) * 9); light(x, y, k, c, a * burn); if (burn < 1) husk(x, y, k, HOT, a * (1 - burn)); seg(x, y, x + (x0 - x) * 0.07, y + (y0 - y) * 0.07, c, 0.45 * a * burn, 1); if (n % 13 === 0 && m < 0.55) G.flag(x, y, 22 * (1 - m * 0.6), c, now + n, 0, 0.9 - m * 0.5); }
      arjuna(200, 236, 1, 6.4); ring(200, 236, 12, GOLD, 0.6, 1); ring(200, 236, 18, GOLD, 0.3, 1);
    },
    rivers({ s, now, half }) {
      sky(0.3); wash('80,20,22', 0.35); const V = 96, t = ramp(s, 0, 3); glow(200, V - 6, 330, FIRE, 0.75); g.fillStyle = '#191624'; g.fillRect(L - 300, V + 18, R - L + 600, 500);
      // 烧着的海
      for (let k = 0; k < 4; k++) { const y = V + 2 + k * 6; path([[L, y + 40], ...Array.from({ length: 104 }, (_, n) => [L + n * 12, y + Math.sin(n * 0.7 + now * 1.6 + k * 2) * 2.2]), [R, y + 40]]); fill(['#7a2a1e', '#93361f', '#a8451f', '#5a2220'][k]); ink(HOT, 0.85 - k * 0.12, 1.1); } blaze(V + 7, 58, now, 1, 0.5); g.fillStyle = '#191624'; g.fillRect(L - 300, V + 27, R - L + 600, 500); seg(L, V + 27, R, V + 27, HOT, 0.8, 1.2);
      // 许多条河，弯弯曲曲都往那里去
      for (let r = 0; r < 11; r++) { const e = r - 5, mx = 200 + e * 25 + (r % 2) * 6, P = (u) => { const v = u * u; return [mx + e * 78 * v + Math.sin(u * 7 + r * 1.9) * 26 * u, V + 27 + v * 190]; }; if (Math.abs(P(0.1)[0] - 200) > half + 40) continue; const lft = [], rgt = [], tip = (u) => (t > 0.995 ? 1 : cl((u - 1 + t) * 5) ** 0.5); for (let n = 0; n <= 34; n++) { const u = lerp(1 - t, 1, n / 34), [x, y] = P(u), w = (1.6 + u * u * 15) * tip(u); lft.push([x - w, y]); rgt.push([x + w, y]); } path([...lft, ...rgt.reverse()]); g.closePath(); fill('#1f4072'); ink(LAMP, 0.85, 1.1); for (const o of [-0.45, 0, 0.45]) { g.beginPath(); for (let n = 0; n <= 34; n++) { const u = lerp(1 - t, 1, n / 34), [x, y] = P(u), w = (1.6 + u * u * 15) * o * tip(u); g.lineTo(x + w + Math.sin(n + now * 4) * u, y); } ink(LAMP, 0.3, 0.7); } for (let n = 0; n < 11; n++) { const u = 1 - ((n / 11 + now * 0.075 + RND[r * 11 + n] * 0.05) % 1); if (u < 1 - t) continue; const [x, y] = P(u); light(x + (RND[r * 9 + n] - 0.5) * u * u * 20, y, 1.3 + u * 2.1, (n + r) % 2 ? RED : LAMP, cl(u * 9)); } }
    },
    moths({ s, now, half }) {
      sky(0.4); hills(216, L, R, 0.5); ground(224, '#1f1822'); const X = 200, Y = 222, t = ramp(s, 0, 1.6); glow(X, 158, 220, FIRE, 0.85); for (let n = 0; n < 5; n++) at(X, Y + 5, (n - 2) * 0.32, () => { g.beginPath(); g.roundRect(-52, -5, 104, 10, 4); fill('#4a2c22'); ink(GOLD, 0.9, 1.1); ell(e52(n), 0, 3, 4.6); ink(HOT, 0.8, 0.8); });
      for (const [k, w, h, c, a] of [[0, 54, 150, EMBER, 0.75], [1, 40, 118, FIRE, 0.85], [2, 24, 80, HOT, 0.95]]) for (let n = 0; n < 7 - k; n++) { const o = (n - (6 - k) / 2) / 3.2, x = X + o * w, l = h * (1 - Math.abs(o) * 0.55) * (0.86 + 0.14 * Math.sin(now * 3.4 + n * 1.9 + k)), sw = Math.sin(now * 2.2 + n + k) * 9; g.beginPath(); g.moveTo(x - w * 0.34, Y); g.bezierCurveTo(x - w * 0.5, Y - l * 0.4, x + sw * 0.3 - 4, Y - l * 0.6, x + sw, Y - l); g.bezierCurveTo(x + sw * 0.5 + 8, Y - l * 0.55, x + w * 0.5, Y - l * 0.35, x + w * 0.34, Y); fill(`rgba(${c},${a * 0.55})`); ink(k ? HOT : FIRE, 0.7, 1); }
      const moth = (x, y, k, rot, a) => at(x, y, rot, () => { g.scale(k, k); const w = 0.45 + 0.55 * Math.abs(Math.sin(now * 13 + x)); for (const e of [-1, 1]) { g.save(); g.scale(1, e * w); g.beginPath(); g.moveTo(3, 0); g.bezierCurveTo(6, 8, -2, 15, -8, 13); g.bezierCurveTo(-9, 8, -5, 3, -2, 0); g.closePath(); fill(`rgba(206,194,176,${a})`); ink(SILVER, a, 1); ell(-2, 8, 1.8, 1.8); ink('120,84,60', a, 1); g.restore(); } ell(0, 0, 6, 1.9); fill(`rgba(120,92,72,${a})`); ink(HOT, a, 0.8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(6, 0); g.quadraticCurveTo(9, e * 1, 12, e * 4); ink(SILVER, a, 0.7); } });
      for (let n = 0; n < 46; n++) { const u = (RND[n] + now * 0.085) % 1, a0 = Math.PI * (0.98 + RND[n + 60] * 1.04), a = a0 + u * 0.9 * (n % 2 ? 1 : -1) * (1 - u), d = lerp(330, 16, u ** 0.85), x = X + Math.cos(a) * d, y = 164 + Math.sin(a) * d * 0.72, al = cl(u * 8) * cl((d - 24) / 26) * t; if (y > 216 || Math.abs(x - X) > half + 20) continue; if (al > 0.02) moth(x, y, 0.75 + RND[n + 99] * 0.5, Math.atan2(164 - y, X - x), al); if (d < 56) for (let m = 0; m < 5; m++) seg(x, y, x + Math.cos(m * 1.3 + n) * 8 * (1 - d / 60), y - 3 - m * 2, HOT, 0.95 * t, 1.2); } // 碰到火，只剩火星
      for (let n = 0; n < 26; n++) { const q = (now * 0.22 + RND[n + 7]) % 1; ell(X + Math.sin(n * 3 + q * 5) * (24 + q * 40), Y - 60 - q * 210, 1.3, 1.3); fill(`rgba(${HOT},${1 - q})`); }
    },
    who({ s, now, half }) {
      sky(0.2); const t = ramp(s, 0, 2.6); wash('96,20,20', 0.5); maw(292, 96, 112, now, 1, 1, 0.42); // 只看得见它的一部分
      const globe = (x, y, r, c, a) => { ell(x, y, r, r); fill(`rgba(26,46,88,${a})`); ink(c, a, 1.2); for (let n = 1; n < 3; n++) { ell(x, y, r, (r * n) / 3); ink(c, a * 0.55, 0.7); ell(x, y, (r * n) / 3, r); ink(c, a * 0.55, 0.7); } };
      for (let n = 0; n < 22; n++) { const u = (RND[n + 5] + now * 0.05) % 1, a = RND[n + 44] * TAU + u * 2.6, d = lerp(360, 30, u ** 0.9), x = 292 + Math.cos(a) * d, y = 96 + Math.sin(a) * d * 0.9, al = cl(u * 7) * cl((d - 60) / 50); if (al > 0.02 && y < 262 && Math.hypot(x - 92, y - 206) > 34) { globe(x, y, (4 + RND[n] * 8) * lerp(1, 0.55, u), [LAMP, SANJAYA, GOLD][n % 3], al); } }
      g.fillStyle = 'rgba(28,16,24,0.96)'; g.beginPath(); g.moveTo(L - 300, 230); g.quadraticCurveTo(60, 212, 178, 226); g.quadraticCurveTo(300, 244, R + 300, 236); g.lineTo(R + 300, 700); g.lineTo(L - 300, 700); fill('#1f121b'); ink(FIRE, 0.8, 1.3); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(92, 206, 14 + q * 112, -0.95, 0.1); ink(GOLD, 0.95 * (1 - q) * t, 1.5); } arjuna(92, 206, 1, 7.5); ring(92, 206, 13, GOLD, 0.6, 1);
    },
    time({ s, now, p, B }) {
      sky(0.5); g.save(); const z = 1 + 0.95 * p.gone; g.translate(200, 219); g.scale(z, z); g.translate(-200, -219 + 14 * p.gone); const T = now * 0.16 + p.on * 3.4, X = 200, Y = 118; // 忽然安静：天在转，日月在走
      for (let n = 0; n < 46; n++) { const r = 14 + n * 9.5, a = RND[n] * TAU + T * 0.5, w = lerp(0.04, 0.75 + RND[n + 60] * 0.7, p.on); g.beginPath(); g.arc(X, Y, r, a, a + w); ink([SILVER, PALE, LAMP, GOLD][n % 4], 0.62, 0.9); ell(X + Math.cos(a + w) * r, Y + Math.sin(a + w) * r, 1.3, 1.3); fill(`rgba(${SILVER},0.95)`); } light(X, Y, 5, KRISHNA, 1); ring(X, Y, 11, KRISHNA, 0.9, 1.2); glow(X, Y, 90, KRISHNA, 0.5);
      g.save(); g.beginPath(); g.rect(L - 300, -500, R - L + 600, 688); g.clip(); ring(X, Y, 88, GOLD, 0.4, 1); for (let n = 0; n < 60; n++) { const a = (n / 60) * TAU; seg(X + Math.cos(a) * 88, Y + Math.sin(a) * 88, X + Math.cos(a) * (n % 5 ? 92 : 97), Y + Math.sin(a) * (n % 5 ? 92 : 97), GOLD, 0.55, 0.9); } const a = -2.3 + T * 0.4 * 0 + Math.sin(now * 0.1) * 0.06 + p.on * 1.45; sun(X + Math.cos(a) * 88, Y + Math.sin(a) * 88, 11); at(X - Math.cos(a) * 88, Y - Math.sin(a) * 88, 0, () => { g.scale(0.7, 0.7); moon(0, 0, 1); }); g.restore();
      ground(188, '#171829'); const go = B.p.gone ? 1 : 0; for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) for (const e of [-1, 1]) { const i = r * 34 + n + (e > 0 ? 140 : 0), x = 200 + e * (24 + n * (15 + r * 2) + r * 5 + RND[i] * 6), y = 199 + r * 13 + RND[i + 180] * 5, q = RND[(r * 34 + n * 3 + (e > 0 ? 170 : 0)) % 500], k = cl((e > 0 ? 0.42 * p.on + 1.2 * p.gone : 0.42 * p.on + 0.2 * p.gone) * 1.5 - q) * 4, out = cl(k); const c = e > 0 ? RED : LAMP; light(x, y, 2.5 + r * 0.25, c, 1 - out); if (out > 0.02) husk(x, y, 2.5 + r * 0.25, c, out); } // 一个接一个灭，只剩一圈
      const f = 1 - 0.94 * p.gone; arjuna(200, 224, f, 6); if (go) { g.beginPath(); g.arc(200, 224, 8, 0, TAU); g.setLineDash?.([2.5, 3.5]); ink(GOLD, p.gone, 1.2); g.setLineDash?.([]); } g.restore();
    },
    tool({ s, now }) {
      sky(0.55); dawn(0.3); hills(158, L, R, 0.8); ground(168, '#231f2e'); const t = ramp(s, 0.2, 2.2), k = ramp(s, 1.8, 4), ay = lerp(222, 170, t); for (let r = 0; r < 5; r++) for (let n = 0; n < 30; n++) { const x = 244 + n * 19 + r * 7 + RND[n + r * 30] * 5, y = 180 + r * 14 + RND[n + r * 30 + 9] * 4; husk(x, y, 3 + r * 0.3, RED, 0.95); if ((n + r * 3) % 7 === 2) at(x, y, 1.1 + RND[n] * 0.5, () => G.flag(0, 0, 24, '120,70,72', 0, 0, 0.8)); } // 对面的光早已灭了
      const bx = 74, by = 128; glow(bx, by, 120, KRISHNA, 0.6); for (let n = 0; n < 5; n++) ring(bx, by, 18 + n * 11 + Math.sin(now * 1.2 + n) * 1.5, KRISHNA, 0.75 - n * 0.13, 1.3); krishna(bx, by, 1, 11); // 光从他那里来，只是经过阿周那
      for (let n = -5; n <= 5; n++) { const y1 = 216 + n * 6; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(112, 146 + n * 2, 150, ay); g.quadraticCurveTo(lerp(150, 190, k), ay + n * 2 * k, lerp(150, 238 + 30 * Math.abs(n % 3), k), lerp(ay, y1, k)); ink(KRISHNA, 0.55 * t, 1.1); } for (let n = 0; n < 12; n++) { const q = (n / 12 + now * 0.12) % 1; if (q < 0.5) light(lerp(bx, 150, q * 2), lerp(by, ay, q * 2) + Math.sin(q * TAU) * 4, 2, KRISHNA, t); else light(lerp(150, 252, q * 2 - 1), lerp(ay, 212 + (n % 5 - 2) * 9, q * 2 - 1), 2, KRISHNA, k * (2 - q * 2)); } arjuna(150, ay, 1, 9); ring(150, ay, 15, KRISHNA, k, 1.4); at(140, 236, 0, () => gandiva(0, 0, 0.6, Math.PI / 2, 0, { arrow: 0 })); 
    },
    homage({ s, now }) {
      sky(0.7); const t = ramp(s, 0.2, 2.6), X = 200, Y = 128, j = Math.sin(now * 22) * 1.5 * (1 - 0.6 * ramp(s, 2, 5)); glow(X, Y, 330, KRISHNA, 0.5); for (let n = 0; n < 10; n++) { const q = (now * 0.09 + n / 10) % 1; ring(X, Y, 16 + q * 330, n % 2 ? GOLD : KRISHNA, 0.85 * (1 - q) * t, 1.4); } for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; for (let m = 0; m < 3; m++) { const q = (now * 0.12 + m / 3) % 1, d = 26 + q * 80; at(X + Math.cos(a) * d, Y + Math.sin(a) * d, a, () => { path([[-4, -3], [1, 0], [-4, 3]]); ink(GOLD, Math.sin(q * Math.PI) * 0.8 * t, 1.1); }); } } // 朝每一个方向拜
      moon(X, 14, t); // 上：月亮
      for (let n = 0; n < 7; n++) { const y = 74 + n * 14, ex = 58 + (n % 3) * 17, r = 13 - (n % 3) * 2.4, w = Math.sin(now * 1.5 + n) * 4; g.beginPath(); g.moveTo(-420, y + w); g.bezierCurveTo(-120, y - 12 - w, ex - 90, y + 12 + w, ex, y); if (n % 2 === 0) for (let q = 0; q <= 30; q++) { const u = q / 30, a = Math.PI / 2 - u * 5.4, d = r * (1 - u * 0.62); g.lineTo(ex + Math.cos(a) * d, y - r + Math.sin(a) * d); } ink(n % 2 ? PALE : SILVER, (n % 2 ? 0.55 : 0.95) * t, n % 2 ? 0.9 : 1.6); } // 左：风
      at(338, 158, 0, () => { glow(0, -30, 70, FIRE, 0.7 * t); for (let n = 0; n < 6; n++) { const x = (n - 2.5) * 9, l = (62 - Math.abs(n - 2.5) * 14) * (0.85 + 0.15 * Math.sin(now * 3 + n * 2)); g.beginPath(); g.moveTo(x - 8, 0); g.quadraticCurveTo(x - 9, -l * 0.55, x + Math.sin(now * 2 + n) * 5, -l); g.quadraticCurveTo(x + 10, -l * 0.45, x + 8, 0); fill(`rgba(${n % 2 ? FIRE : HOT},${0.5 * t})`); ink(HOT, 0.85 * t, 1); } seg(-26, 1, 26, 1, GOLD, t, 2); path([[-26, 1], [-17, 15], [17, 15], [26, 1]]); g.closePath(); fill('#4a2c38'); ink(GOLD, t, 1.4); }); // 右：火
      for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = L; x <= R; x += 8) g.lineTo(x, 216 + k * 9 + Math.sin(x * 0.045 + now * 1.2 + k * 1.4) * 4); if (!k) { g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill(`rgba(18,42,82,${0.9 * t})`); } ink(LAMP, (0.8 - k * 0.1) * t, 1); } // 下：水
      arjuna(X + j, Y, 1, 9);
    },
    friends({ s, now }) {
      g.fillStyle = '#1b1a30'; g.fillRect(L - 300, -400, R - L + 600, 1100); const t = ramp(s, 1.6, 4.6); // 从前的一个傍晚
      const wall = g.createLinearGradient(0, -40, 0, 206); wall.addColorStop(0, '#241d34'); wall.addColorStop(1, '#4a3140'); g.fillStyle = wall; g.fillRect(L - 300, -400, R - L + 600, 606); for (let y = -60, m = 0; y < 204; y += 15, m++) for (let x = L + (m % 2) * 17; x < R; x += 34) seg(x, y, x + 28, y, '196,150,130', 0.16, 0.8);
      // 他身后那一大圈，当时没看见
      for (let n = 0; n < 12; n++) ring(262, 166, 40 + n * 22 + Math.sin(now + n) * 2, n % 3 ? KRISHNA : SILVER, t * (0.72 - n * 0.045), 1.4); glow(262, 166, 210, KRISHNA, 0.4 * t);
      for (const x of [-160, 40, 360, 560]) { g.beginPath(); g.rect(x - 8, -200, 16, 406); fill('#5a3a34'); ink(GOLD, 0.9, 1.3); for (let n = 0; n < 9; n++) seg(x - 8, -20 + n * 24, x + 8, -26 + n * 24, GOLD, 0.4, 0.8); } g.beginPath(); g.rect(L - 300, 204, R - L + 600, 400); fill('#33232e'); for (let n = 0; n < 7; n++) seg(L, 206 + n * n * 3, R, 206 + n * n * 3, GOLD, n ? 0.25 : 0.9, n ? 0.7 : 1.4);
      seg(200, -200, 200, 34, GOLD, 0.9, 1); g.beginPath(); g.moveTo(184, 40); g.quadraticCurveTo(200, 58, 216, 40); g.closePath(); fill('#8a5a2a'); ink(GOLD, 1, 1.4); glow(200, 32, 90, HOT, 0.7); g.beginPath(); g.moveTo(195, 39); g.quadraticCurveTo(195, 28, 200 + Math.sin(now * 3) * 1.4, 18); g.quadraticCurveTo(206, 28, 205, 39); fill('rgba(255,214,140,0.95)');
      path([[84, 212], [316, 212], [346, 246], [54, 246]]); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.5); path([[94, 216], [306, 216], [328, 241], [72, 241]]); g.closePath(); ink(GOLD, 0.6, 0.9); for (let n = 0; n < 15; n++) { ell(96 + n * 15, 243.5, 1.4, 1); fill(`rgba(${GOLD},0.9)`); }
      for (const x of [150, 250]) { ell(x, 227, 27, 8); fill('#7a5a2c'); ink(GOLD, 1, 1.4); ell(x, 226, 20, 5.4); fill('#3a2a28'); for (let n = 0; n < 6; n++) { ell(x - 10 + (n % 3) * 9 + (n > 2 ? 4 : 0), 224 - Math.floor(n / 3) * 5, 5.4, 4.4); fill('#ece6d6'); ink(GOLD, 0.8, 0.8); } } K.jar(200, 236, 34, 1);
      const b = Math.abs(Math.sin(now * 2.2)) * 5; for (let n = 0; n < 3; n++) { const q = (now * 0.45 + n / 3) % 1; g.beginPath(); g.arc(138, 172 - b, 13 + q * 74, -0.6, 0.5); ink(GOLD, 0.95 * (1 - q), 1.7); } arjuna(138, 172 - b, 1, 9); krishna(262, 166 - Math.abs(Math.sin(now * 1.9 + 1)) * 3, 1, 9);
    },
    bear({ s, now }) {
      sky(0.8); hills(222, L, R, 0.5); ground(230); const C = ['240,184,150', '222,170,190', '196,186,226'];
      const pair = (x, y, a, b, gap, c, t) => { const wob = Math.sin(now * 1.4 + x) * 1.2; light(x - gap, y + wob * 0.4, a, c, t); light(x + gap, y + (a - b) * 1.3 + wob, b, HOT, t); g.beginPath(); g.arc(x - gap * 0.1, y + 1, gap + a + 13, lerp(Math.PI, 0.1, t), Math.PI + 0.1 + 1.0 * t); ink(c, 0.95 * t, 1.8); g.beginPath(); g.arc(x - gap * 0.1, y + 1, gap + a + 19, lerp(Math.PI, 0.3, t), Math.PI + 0.9 * t); ink(c, 0.45 * t, 1); };
      pair(76, 70, 10, 5, 15, C[0], ramp(s, 0.1, 1.5)); pair(200, 58, 8, 8, 14, C[1], ramp(s, 0.9, 2.3)); pair(324, 70, 8, 8, 9.5, C[2], ramp(s, 1.7, 3.1)); // 父子、朋友、爱人
      const t = ramp(s, 2.8, 4.8), x = 200, y = 176; for (const u of [76, 200, 324]) dots(u, u === 200 ? 102 : 112, lerp(u, x, 0.72), 138, t, GOLD, 0); glow(x, y - 6, 130, KRISHNA, 0.6); krishna(x - 26, y - 12, 1, 14); arjuna(x + 24, y + 16, 1, 6.5); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x - 2, y - 2, 50 + n * 8, lerp(Math.PI * 0.95, -0.35 + n * 0.09, t), Math.PI * 1.3 - n * 0.09); ink(n % 2 ? SILVER : KRISHNA, 0.95 - n * 0.2, 2 - n * 0.3); }
    },
    old({ s, now }) {
      sky(0.35); const t = ramp(s, 1, 4), X = 200, Y = 118; wash('86,18,20', 0.42 * (1 - 0.55 * t)); g.globalAlpha = 1 - 0.62 * t; flames(X, Y, 128, 74, 34, now, 1); ring(X, Y, 128, HOT, 1, 1.8); g.globalAlpha = 1; glow(X, Y, 190, FIRE, 0.5 * (1 - 0.5 * t)); ell(X, Y, 126, 126); fill(`rgba(14,20,44,${0.35 + 0.6 * t})`); // 火还围着，中间是他想看见的样子
      glow(X, Y, 100, KRISHNA, 0.65 * t); krishna(X, Y + 8, 0.3 + 0.7 * t, 12); ring(X, Y + 8, 26, KRISHNA, 0.6 * t, 1); crown(X, Y - 42, 1.15, t); mace(X - 66, Y + 12, 1.05, -Math.PI / 2 - 0.12, t); disc(X + 66, Y + 4, 20, now * 0.7, GOLD, t);
      hills(236, L, R, 0.4); ground(240, '#201622'); const j = Math.sin(now * 20) * 1.4; arjuna(X + j, 232, 1, 6.4); dots(X, 222, X, Y + 42, ramp(s, 0.4, 2.4), GOLD, 0);
    },
    shrink({ s, now }) {
      const t = ramp(s, 0.5, 5), X = 200, Y = 134, r = lerp(150, 11, t); sky(0.35 + 0.6 * t); wash('96,20,20', 0.5 * (1 - t)); hills(214, L, R, 0.4 + 0.5 * t); ground(222, t > 0.6 ? '#1a2038' : '#1e1a2c'); // 满天的火收成一点光
      for (let n = 0; n < 40; n++) { const u = (now * 0.12 * (1 - t) + n / 40) % 1, a = n * ANG + t * 2.4, d = lerp(430, r, cl(u * 0.5 + t * 0.62)); g.beginPath(); for (let q = 0; q <= 10; q++) { const v = q / 10, e = lerp(d, r, v * 0.55), w = a + v * 0.9; g.lineTo(X + Math.cos(w) * e, Y + Math.sin(w) * e * 0.85); } ink(n % 3 ? FIRE : HOT, 0.75 * (1 - t), 1.2); } if (t < 0.97) { g.globalAlpha = 1 - t * t; flames(X, Y, r * 0.98, r * 0.5, 28, now); ell(X, Y, r, r); fill('#1a0c18'); ring(X, Y, r, HOT, 1, 2); g.globalAlpha = 1; }
      glow(X, Y, lerp(160, 95, t), KRISHNA, 0.25 + 0.45 * t); for (let n = 0; n < 5; n++) ring(X, Y, lerp(150, 22 + n * 13, t) + Math.sin(now * 1.1 + n) * 1.4, n % 2 ? SILVER : KRISHNA, t * (0.75 - n * 0.13), 1.2); krishna(X, Y, 0.25 + 0.75 * t, 10.5); for (let n = 0; n < 26; n++) { const a = RND[n] * TAU, d = 60 + RND[n + 40] * 230; ell(X + Math.cos(a) * d, Y - 10 + Math.sin(a) * d * 0.55 + ((now * 5 + n * 9) % 30), 1.2, 1.2); fill(`rgba(${HOT},${0.55 * t})`); } arjuna(X + Math.sin(now * 20) * 1.6 * (1 - t), 232, 1, 6.6); ring(X, 232, 13, GOLD, 0.7 * t, 1);
    },
    paths({ s, now }) {
      sky(0.9); hills(212, L, R, 0.7); ground(220); const X = 200, Y = 40; glow(X, Y, 130, KRISHNA, 0.7); for (let n = 0; n < 5; n++) ring(X, Y, 22 + n * 12 + Math.sin(now + n) * 1.4, KRISHNA, 0.7 - n * 0.12, 1.2); krishna(X, Y, 1, 12);
      const it = [52, 122, 278, 348], base = 216; at(it[0], base, 0, () => { for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(-25 + n, -7 - n * 5, 50, 4.4); fill('#8a6a3a'); ink(GOLD, 1, 1); for (let q = 0; q < 9; q++) seg(-20 + n + q * 4.6, -4.8 - n * 5, -18 + n + q * 4.6, -4.8 - n * 5, '60,40,30', 1, 0.9); } seg(-8, -30, -8, 0, RED, 1, 1.5); seg(12, -30, 12, 0, RED, 1, 1.5); }); // 贝叶经
      at(it[1], base, 0, () => { for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(-24 + n * 5, -8 - n * 8, 48 - n * 10, 8); fill('#6a3a30'); ink(GOLD, 1, 1.1); for (let q = 1; q < 5; q++) seg(-24 + n * 5 + q * 8, -8 - n * 8, -24 + n * 5 + q * 8, -n * 8, GOLD, 0.45, 0.7); } glow(0, -38, 44, FIRE, 0.8); for (let n = 0; n < 4; n++) { const x = (n - 1.5) * 7, l = 24 + 7 * Math.sin(now * 3 + n * 2); g.beginPath(); g.moveTo(x - 5, -24); g.quadraticCurveTo(x - 5, -24 - l * 0.6, x + 1, -24 - l); g.quadraticCurveTo(x + 7, -24 - l * 0.4, x + 5, -24); fill(`rgba(${n % 2 ? FIRE : HOT},0.7)`); ink(HOT, 1, 0.9); } }); // 祭坛
      at(it[2], base, 0, () => { g.beginPath(); g.moveTo(-27, -20); g.quadraticCurveTo(-20, 0, 0, 0); g.quadraticCurveTo(20, 0, 27, -20); g.closePath(); fill('#7a4a2c'); ink(GOLD, 1, 1.5); for (let n = 0; n < 12; n++) { ell(-18 + (n % 6) * 7.2 + (n > 5 ? 3.4 : 0), -22 - Math.floor(n / 6) * 6, 4.6, 3.6); fill('#d8b45e'); ink('120,84,40', 0.9, 0.8); } for (let n = 0; n < 4; n++) ring(0, -10, 2 + n * 0.1, GOLD, 0.8, 0.8); }); // 布施
      at(it[3], base, 0, () => { ell(0, -3, 27, 7); fill('#2e3a58'); ink(PALE, 1, 1.4); ell(0, -6, 20, 4); ink(GOLD, 0.8, 0.9); for (let n = 0; n < 5; n++) seg(-14 + n * 7, -8.6, -12 + n * 7, -3.6, GOLD, 0.6, 0.7); for (const e of [-1, 1]) { glow(e * 31, -14, 24, FIRE, 0.7); g.beginPath(); g.moveTo(e * 31 - 5, -2); g.quadraticCurveTo(e * 31 - 5, -14, e * 31 + Math.sin(now * 4 + e) * 2, -24); g.quadraticCurveTo(e * 31 + 6, -12, e * 31 + 5, -2); fill('rgba(240,130,62,0.75)'); ink(HOT, 1, 0.9); } }); // 苦行：两堆火中间的空座
      it.forEach((x, n) => { const t = ramp(s, 0.2 + n * 0.3, 2.2 + n * 0.3), e = x < 200 ? 1 : -1; for (let q = 0; q <= 20 * t; q++) { const u = q / 20, px = x + e * (Math.abs(x - 200) * 0.36) * u, py = base - 52 - Math.sin(u * Math.PI * 0.72) * 78; ell(px, py, 1.4, 1.4); fill(`rgba(${PALE},${0.95 - u * 0.75})`); } }); // 都升起来，又落下去
      const t = ramp(s, 2.6, 5), y = lerp(214, 74, t); seg(X, 214, X, y, GOLD, 0.95, 2.2); seg(X - 3, 214, X - 3, y + 8, HOT, 0.4, 0.8); seg(X + 3, 214, X + 3, y + 8, HOT, 0.4, 0.8); arjuna(X, y, 1, 7.6); ring(X, y, 13, GOLD, 0.6, 1);
    },
    home({ s, now, half }) {
      sky(0.6); dawn(0.7); const X = 200, Y = 84, t = ramp(s, 0.6, 4.6), w = ramp(s, 0.2, 3.4); hills(150, L, R, 0.9); ground(160, '#2a2433'); glow(X, Y, 200, KRISHNA, 0.7); for (let n = 0; n < 6; n++) ring(X, Y, 34 + n * 14 + Math.sin(now * 1.1 + n) * 1.5, n % 2 ? SILVER : KRISHNA, 0.8 - n * 0.11, 1.4);
      for (const e of [-1, 1]) for (let r = 0; r < 5; r++) for (let n = 0; n < 24; n++) { const i = r * 24 + n + (e > 0 ? 150 : 0), x = X + e * (30 + r * 7 + n * (16 + r * 2.6) + RND[i] * 8), y = 173 + r * 15 + RND[i + 160] * 7; if (Math.abs(x - X) > half + 8) break; const c = e < 0 ? LAMP : RED, d = cl(w * 2.2 - Math.abs(x - X) / 210); light(x, y, 2.3 + r * 0.3, c, 0.9); if (d > 0.02) { light(x, y, 1.5 + r * 0.2, GOLD, d * 0.75); ring(x, y, 6.4 + r * 0.5, GOLD, d, 1.2);  } } // 两边的每一个，都不再是敌人
      seg(X, 226, X, 128, GOLD, 0.5, 1.2); krishna(X, Y, 1, 17); const y = lerp(226, Y + 28, t); arjuna(X, y, 1, 7.4); ring(X, y, 13, GOLD, 0.7, 1.1);
    },
  };
};
const e52 = (n) => (n % 2 ? 50 : -50);

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
