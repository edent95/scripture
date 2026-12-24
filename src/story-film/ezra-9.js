// 《以斯拉记》第 9 章故事版的画面：撕裂的外袍、傍晚的坛火、低低伏在殿前的一点光。只照经文转述，不评断。
// 光：以斯拉 = 金；首领 = 橙黄；祭司 = 暖白；众人 = 蓝白；各地的民族 = 淡紫；列王 = 紫红加金额带。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { EZRA, PRIEST, STONE, WARM, WOOD, rnd } from './ezra-1.js';
import { court6 } from './ezra-6.js';

export const PEOPLE = '206,184,240';
export const CHIEF = '244,196,120';
export const BEATS = [
  { at: '首领们来见以斯拉', set: 'report', dur: 7.5, p: {} },
  { at: '他们为自己和儿子娶了', set: 'mixed', dur: 7.5, p: {} },
  { at: '就撕裂了衣服和外袍', set: 'torn', dur: 8, p: {} },
  { at: '因上帝的话而战兢的人', set: 'sit', dur: 8, p: {} },
  { at: '双膝跪下', set: 'kneel', dur: 7.5, p: {} },
  { at: '罪过大到了天上', set: 'high', dur: 8, p: {} },
  { at: '从祖先的日子起', set: 'past', dur: 8, p: {} },
  { at: '一个立足的钉子', set: 'peg', dur: 8, p: {} },
  { at: '给他们一道墙', set: 'wall', dur: 8, p: {} },
  { at: '借先知所吩咐的命令', set: 'word', dur: 7.5, p: {} },
  { at: '难道还要再违背命令', set: 'again', dur: 7.5, p: {} },
  { at: '他最后说', set: 'last', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

export function grief9(K) {
  const { g, at, fill, ink, path } = K, S = court6(K);
  /** 架子上的外袍，从领口往下撕开；t 撕到几成 */
  const torn = (x, y, k, t) => { S.robe(x, y, k, 'white', 1, '176,150,110'); if (t <= 0) return; at(x, y, 0, () => { g.scale(k, k); const Y = [-70, -60, -51, -43, -34, -26, -17, -8], l = [], r = []; Y.forEach((v, n) => { const q = cl(t * 1.25 - n * 0.14), w = q * (9.5 - n * 1.05), j = (n % 2 ? 2.6 : -1.6) * q; l.push([-w + j, v]); r.unshift([w + j * 0.7, v + 2]); }); path([...l, ...r]); g.closePath(); fill('#0d1228'); ink('240,236,226', 1, 1.2); l.forEach(([u, v], n) => { if (n % 2 && t > 0.4) { path([[u, v], [u - 5 * t, v + 5], [u - 1, v + 7]]); ink('240,236,226', 0.9, 0.9); } }); }); };
  return { ...S, torn };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky, dawn } = K;
  const S = grief9(K), { altar, box, crate, curve, fade, folk, grace, haze, house, jeru, kingOf, one, plain, road, ruin, scroll, shape, smoke, temple, torn, yard } = S;
  const spread = (n, x, y, rx, ry, seed = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + seed, r = Math.sqrt((i + 0.5) / n) * (0.9 + 0.16 * Math.sin((a % TAU) * 3 + seed)); return [x + Math.cos(a) * r * rx, y + Math.sin(a) * r * ry]; });
  void crate;
  return {
    report({ now, s }) {
      plain(150, 0.3); yard(now, { x: 270, gy: 194, k: 1.02, ak: 0, lit: 0.7 }); one(160, 240, EZRA, 11); const t = ramp(s, 0.2, 4); for (let n = 0; n < 7; n++) one(lerp(470 + n * 22, 216 + n * 22, t), 240 + (n % 2) * 11, CHIEF, n ? 6 : 7.4); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + n / 12) % 1; ell(lerp(208, 172, q), 238 + (rnd(n) - 0.5) * 16, 1.6, 1.6); fill(`rgba(255,220,160,${ramp(s, 3.6, 5) * Math.sin(Math.PI * q)})`); } haze(160, 240, 60 - 26 * ramp(s, 4, 7), 40, 0.7, WARM);
    },
    mixed({ now, s }) {
      plain(140, 0.25); for (const [x, y] of [[30, 172], [76, 162], [326, 166], [372, 176], [200, 158], [-50, 176], [-110, 168], [450, 172], [510, 180]]) house(x, y, 38, 27, 1); const t = ramp(s, 0.4, 5.6), A = spread(44, 200, 226, 176, 34, 1); A.forEach(([x, y], n) => { const p = n % 2, x0 = p ? 300 + (x - 200) * 0.42 : 100 + (x - 200) * 0.42; one(lerp(x0, x, t), y, p ? PEOPLE : n % 10 === 0 ? CHIEF : LAMP, n % 10 === 0 ? 6 : 4.4); }); void now; // 两边的灯走到一处
    },
    torn({ now, s }) {
      S.room(230); S.lamp(48, 226, 1.3, now, 1); const t = ramp(s, 0.8, 4); torn(258, 224, 1.95, t); haze(258, 150, 110, 100, 0.35); one(110, 222, EZRA, lerp(11, 9, t), lerp(1, 0.7, t)); for (let n = 0; n < 16; n++) { const q = cl(t * 1.6 - rnd(n) * 0.6), x = 100 + rnd(n + 4) * 46, y = lerp(200, 236 + rnd(n + 9) * 16, q); if (q > 0) shape([[x, y], [x + 3, y + 2, x + 7 + rnd(n) * 5, y - 1]]), ink('120,92,70', q, 1.4); }
    },
    sit({ now, s }) {
      const q = cl(s / 7); sky(0.25 + 0.75 * q); dawn(0.75 * (1 - q)); S.sun(lerp(70, 26, q), lerp(60, 156, q), 12, now, 1 - ramp(s, 6, 7.5)); K.hills(150, L - 80, R + 80, 0.8); S.ground(150, '#18213f'); yard(now, { x: 290, gy: 194, k: 0.94, ax: 338, ay: 226, ak: 0.62, fire: ramp(s, 5, 7) }); smoke(338, 184, 110, now, 1.4 * ramp(s, 5.6, 7.5)); one(176, 246, EZRA, 9.4, 0.72); spread(26, 176, 246, 118, 28, 2).forEach(([x, y], n) => { if (Math.hypot(x - 176, (y - 246) * 2.4) < 32) return; const u = ramp(s, 0.3 + rnd(n) * 3, 2 + rnd(n) * 3); if (u > 0) one(lerp(x + (x < 176 ? -150 : 150), x, u) + Math.sin(now * 9 + n) * 0.7, y, LAMP, 4.2, 0.85 * u); }); // 太阳落下去，他一直坐着
    },
    kneel({ now, s }) {
      plain(150, 0.12); const t = ramp(s, 0.6, 4); yard(now, { x: 200, gy: 200, k: 1.2, ax: 74, ay: 240, ak: 0.8, fire: 1 }); smoke(74, 188, 160, now, 1.8); one(200, lerp(228, 262, t), EZRA, 10.5); haze(200, lerp(228, 262, t) + 5, 60, 16, 0.8 * t, WARM); for (let n = 0; n < 26; n++) { const q = (now * 0.24 + rnd(n)) % 1; ell(200 + (rnd(n + 9) - 0.5) * 40, lerp(252, 176, q), 1.7, 2); fill(`rgba(255,226,160,${ramp(s, 3, 5) * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 14; n++) one(n < 7 ? 128 - n * 6 - (n % 2) * 8 : 272 + (n - 7) * 13, 266 + (n % 3) * 5, LAMP, 4, 0.8);
    },
    high({ now, s }) {
      sky(1); S.ground(230, '#141c38'); const t = ramp(s, 0.3, 6.6), N = 96; for (let n = 0; n < N; n++) { const q = n / N, a = cl(t * 1.12 * N / 10 - n / 10), y = 236 - q * 330, w = lerp(230, 70, Math.pow(q, 0.7)), x = 236 + (rnd(n) - 0.5) * w * 1.5, r = 17 + rnd(n + 30) * 15; if (a <= 0) continue; fade(a, () => { const h = 13 + rnd(n + 60) * 9, k = (rnd(n + 70) - 0.5) * 6; path([[x - r * 1.3, y + h / 2], [x - r * 1.16, y - h / 2 + k], [x + r * 1.2, y - h / 2 - k], [x + r * 1.34, y + h / 2]]); g.closePath(); fill(['#1b2036', '#262b46', '#161a2e'][n % 3]); ink('150,140,170', 0.6, 1); }); } one(82, 252, EZRA, 9, 0.9); void now; // 黑石头一层层堆上去，顶进天里
    },
    past({ now, s }) {
      plain(150, 0.05); ruin(96, 190, 0.86, now, { ember: 1, weed: 0 }); for (let n = 0; n < 4; n++) S.flame(56 + n * 28, 188 - (n % 2) * 10, 24, now + n); smoke(80, 160, 140, now, 1.8); smoke(120, 164, 130, now + 4, 1.4); const f = curve([130, 226], [220, 270], [320, 260], [640, 200]); road(f, 22, 14); const u = ramp(s, 0, 7); for (let n = 0; n < 40; n++) { const q = cl(u * 1.15) * (1 - n * 0.02), [x, y] = f(q); one(x + (rnd(n) - 0.5) * lerp(120, 14, cl(u * 3)), y + (rnd(n + 9) - 0.5) * 18, n % 13 === 0 ? PRIEST : LAMP, 3.4, 0.6); } for (let n = 0; n < 4; n++) { const a = ramp(s, 0.6 + n * 1.2, 1.8 + n * 1.2); kingOf(228 + n * 48, 190 - (n % 2) * 16, ['226,120,96', '214,130,190', '150,160,236', '120,206,206'][n], 13, a); }
    },
    peg({ now, s }) {
      const t = ramp(s, 0.4, 2.8), u = ramp(s, 2.6, 5.4); sky(1); dawn(0.35 * u); K.hills(150, L - 80, R + 80, 0.7); S.ground(150, '#1a2342'); temple(210, 160, 0.42, now, { built: 1, lit: 0.4 + 0.6 * u }); const Y = lerp(-26, 0, t); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + 236); g.clip(); at(112, 238 + Y, -0.42, () => { shape([[-6, -40], [0, -44, 7, -39], [5, -8], [1, 20], [-2, 20], [-5, -8, -6, -40]]); g.closePath(); fill('#8a5e38'); ink('250,206,150', 1, 1.6); for (const v of [-22, -10]) seg(-2, v, -1, v + 7, '70,42,24', 0.8, 1); for (const v of [-31, -28, -25]) seg(-7, v + 1, 7, v - 1, '236,214,170', 1, 2); }); g.restore(); for (let n = 0; n < 11; n++) { ell(88 + n * 5.4 + (rnd(n) - 0.5) * 4, 237 + (rnd(n + 4) - 0.3) * 5, 5, 3.2); fill('#46507a'); ink(STONE, 0.7, 0.9); } shape([[100, 212], [160, lerp(236, 200, u), 254, lerp(232, 187, u)]]); ink('236,214,170', 1, 3); at(296, 236, 0, () => { g.scale(1, 0.25 + 0.75 * u); S.tent(0, 0, 2.1, u); }); haze(296, 216, 60, 40, 0.7 * u, WARM); for (let n = 0; n < 9; n++) one(lerp(210, 300 + n * 13, u), 256 + (n % 2) * 8, LAMP, 4.4, 0.4 + 0.6 * u); // 橛子钉牢了，帐棚就撑得起来
    },
    wall({ now, s }) {
      const t = ramp(s, 0.4, 5.6); sky(1 - 0.4 * t); dawn(0.6 * t); K.hills(150, L - 80, R + 80, 0.8); S.ground(150, '#18213f'); haze(200, 120, 220, 120, 0.7 * t, WARM); jeru(200, 226, 1.16, now, { homes: 0.3 + 0.7 * t, wall: t, temple: t < 0.12 ? 0 : t }); folk(28, 20, 380, 250, 278, now, { r: 4, a: 0.5 + 0.5 * t }); one(200, 262, EZRA, 9); grace(200, 150, 0.8 * t, now, 90);
    },
    word({ now, s }) {
      plain(180, 0.25); scroll(200, 88, 270, 118, { t: cl(s / 5.6), rows: 6 }); haze(200, 90, 190, 90, 0.6); const t = ramp(s, 2, 6); for (let r = 0; r < 4; r++) for (let n = 0; n < 40; n++) { const x = -170 + n * 19 + rnd(n + r * 41) * 16, y = 206 + r * 18 + rnd(n * 3 + r) * 10, w = Math.sin(now + n + r) * 1.4, h = (9 + r * 2.4) * t; seg(x, y, x + w, y - h, '206,176,104', 0.85, 1.4); if (t > 0.4) { ell(x + w, y - h - 3, 2.2, 4.6); fill('#dcb45e'); for (const d of [-1, 0, 1]) seg(x + w, y - h - 5, x + w + d * 3.4, y - h - 13, '240,212,140', 0.9, 0.8); if (n % 2) shape([[x, y - h * 0.3], [x + 5, y - h * 0.6, x + 8, y - h * 0.36]]), ink('170,176,100', 0.9, 1.2); } } one(118, 172, '255,226,190', 6.4); one(140, 176, '255,206,176', 6.4); for (let n = 0; n < 7; n++) one(166 + n * 14, 174 + (n % 2) * 6, LAMP, 4); one(60, 176, EZRA, 9); // 命令与应许：吃这地的美物
    },
    again({ now, s }) {
      plain(150, 0); const t = ramp(s, 1, 6.4); g.fillStyle = `rgba(8,6,20,${0.3 * t})`; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 9; n++) haze(-60 + n * 66, 40 + Math.sin(now * 0.4 + n) * 6, 80, 42, 0.5 * t, '120,60,84'); spread(80, 200, 232, 190, 42, 3).forEach(([x, y], n) => { const keep = n === 2 || n === 6 || n === 11, a = keep ? 1 : 1 - ramp(s, 1 + rnd(n) * 4, 2 + rnd(n) * 4); ell(x, y, 3.4, 3.4); ink('130,140,176', 0.42 * (1 - a), 1); if (a > 0.02) one(x, y, LAMP, keep ? 5.4 : 3.8, a * (keep ? 0.7 + 0.3 * Math.sin(now * 3 + n) : 1)); }); // 一盏盏灭下去，几乎一盏不剩
    },
    last({ now, s }) {
      const t = ramp(s, 0.4, 5); plain(150, 0.1); haze(200, 120, 240, 150, 0.5 + 0.4 * t, '255,232,180'); temple(200, 196, 1.36, now, { built: 1, lit: 0.6 + 0.4 * t }); haze(200, 160, 70, 70, t, '255,240,206'); spread(60, 200, 256, 230, 22, 4).forEach(([x, y], n) => one(x, lerp(y - 12, y + 6, ramp(s, 0.6 + rnd(n) * 2, 2.6 + rnd(n) * 2)), n % 7 === 0 ? PRIEST : LAMP, lerp(4.4, 3.2, t), lerp(1, 0.55, t))); one(200, lerp(230, 250, t), EZRA, 10); void path; void at;
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
