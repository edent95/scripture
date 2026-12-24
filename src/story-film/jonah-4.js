// 《约拿书》第 4 章故事版的画面：城东的棚子、蓖麻、虫、东风，和上帝的问话。约拿 = 金光（发怒时带红刺）。
// 约拿坐在城的东边：城在左（西），太阳和东风从右边来。结尾经文没写约拿怎么回答，画面也不替他回答。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';

export const BEATS = [
  { at: '约拿为这件事非常不高兴', set: 'hill', dur: 4, p: { cam: -70, anger: 1, city: 1 } },
  { at: '所以我才赶紧逃往他施', set: 'hill', dur: 5, p: { cam: -30, anger: 0.6, city: 1, think: 1 } },
  { at: '求你取走我的性命吧', set: 'hill', dur: 4, p: { cam: 0, anger: 0.15, dim: 0.6, city: 1 } },
  { at: '你这样发怒，对吗', set: 'hill', dur: 4, p: { cam: 0, anger: 0.3, city: 1 }, voice: 1 },
  { at: '给自己搭了一座棚', set: 'hill', dur: 5.5, p: { cam: 10, hut: 1, city: 0.8 } },
  { at: '要看看城里会怎么样', set: 'hill', dur: 4.5, p: { cam: -20, hut: 1, city: 1 }, watch: 1 },
  { at: '安排了一棵蓖麻', set: 'hill', dur: 6, p: { cam: 20, hut: 1, city: 0.8, plant: 1, day: 0.35 } },
  { at: '约拿为这棵蓖麻，非常高兴', set: 'hill', dur: 4, p: { cam: 30, hut: 1, city: 0.8, plant: 1, day: 0.35, joy: 1 } },
  { at: '安排了一条虫', set: 'hill', dur: 6, p: { cam: 34, hut: 1, city: 0.8, plant: 1, wilt: 1, day: 0.55 }, worm: 1 },
  { at: '一阵闷热的东风', set: 'hill', dur: 4.5, p: { cam: 24, hut: 0.75, city: 0.8, plant: 1, wilt: 1, day: 0.95, sun: 0.6, wind: 1 } },
  { at: '太阳晒在约拿的头上', set: 'hill', dur: 4.5, p: { cam: 24, hut: 0.6, city: 0.8, plant: 1, wilt: 1, day: 1, sun: 1, wind: 0.6, dim: 0.65, near: 1 } },
  { at: '你为这棵蓖麻发怒', set: 'hill', dur: 4, p: { cam: 24, hut: 0.6, city: 0.8, plant: 1, wilt: 1, day: 0.7, sun: 0.7, dim: 0.2 }, voice: 1 },
  { at: '发到死都对', set: 'hill', dur: 4, p: { cam: 24, hut: 0.6, city: 0.8, plant: 1, wilt: 1, day: 0.7, sun: 0.7, anger: 1.15, face: 1 } },
  { at: '一夜之间长出来', set: 'night', dur: 8, p: { on: 1 } },
  { at: '难道不该爱惜吗', set: 'many', dur: 7, p: { on: 1 } },
  { at: '没有写约拿怎么回答', set: 'last', dur: 4, p: { on: 1 } },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = {
  hill: { cam: -90, anger: 0, dim: 0, city: 1, think: 0, hut: 0, plant: 0, wilt: 0, day: 0, sun: 0, wind: 0, joy: 0, near: 0, face: 0 },
  night: { on: 0 }, many: { on: 0 }, last: { on: 0 },
};

const sets = ({ g, at, bale, city, dawn, ell, fill, hills, ink, jar, jonah, light, moon, palm, path, rage, ring, seg, ship, sky, voice }) => {
  /** 蓖麻叶：巴掌一样裂开的大叶子，叶柄在 (0,0)，朝上 */
  function leaf(r, wilt) {
    g.beginPath(); g.moveTo(0, 0);
    for (let n = 0; n <= 8; n++) { const t = -Math.PI * 1.12 + (n / 8) * Math.PI * 1.24, q = r * (0.72 + 0.28 * Math.sin((n / 8) * Math.PI)), a0 = t - 0.17; g.lineTo(Math.cos(a0) * q * 0.55, Math.sin(a0) * q * 0.55 * (1 - wilt * 0.35)); g.quadraticCurveTo(Math.cos(t - 0.1) * q * 0.86, Math.sin(t - 0.1) * q * 0.86, Math.cos(t) * q, Math.sin(t) * q * (1 - wilt * 0.45)); g.quadraticCurveTo(Math.cos(t + 0.1) * q * 0.86, Math.sin(t + 0.1) * q * 0.86, Math.cos(t + 0.17) * q * 0.55, Math.sin(t + 0.17) * q * 0.55 * (1 - wilt * 0.35)); }
    g.closePath(); fill(wilt > 0.5 ? '#2c2720' : '#17342f'); ink(wilt > 0.5 ? '176,140,92' : '142,200,170', 0.95, 1.1);
    for (let n = 0; n <= 8; n++) { const t = -Math.PI * 1.12 + (n / 8) * Math.PI * 1.24, q = r * (0.72 + 0.28 * Math.sin((n / 8) * Math.PI)) * 0.9; seg(0, 0, Math.cos(t) * q, Math.sin(t) * q * (1 - wilt * 0.45), wilt > 0.5 ? '176,140,92' : '142,200,170', 0.5, 0.6); for (const m of [0.45, 0.65]) seg(Math.cos(t) * q * m, Math.sin(t) * q * m, Math.cos(t + 0.09) * q * (m + 0.14), Math.sin(t + 0.09) * q * (m + 0.14), wilt > 0.5 ? '176,140,92' : '142,200,170', 0.35, 0.5); }
  }
  /** 一棵蓖麻，根在 (0,0)，往左弯过来遮住坐着的人。grow 长到哪，wilt 枯到哪 */
  function castor(grow, wilt, now) {
    if (grow <= 0.01) return;
    const h = 118 * grow, sway = Math.sin(now * 0.8) * 2 * (1 - wilt), stem = (k) => [-(k * k) * 34 * grow + sway * k - wilt * k * k * 16, -h * k + wilt * k * k * k * 40];
    const pts = []; for (let k = 0; k <= 1.001; k += 0.05) pts.push(stem(k));
    path(pts); ink(wilt > 0.5 ? '150,120,84' : '120,176,146', 1, 4.2 * Math.sqrt(grow)); path(pts.map(([x, y]) => [x + 1, y])); ink('12,20,34', 0.7, 1);
    for (let n = 1; n < 9; n++) { const [x, y] = stem(n / 9); seg(x - 2.6, y, x + 2.6, y - 1, wilt > 0.5 ? '176,140,92' : '142,200,170', 0.8, 0.8); }
    [[0.34, 1, 15], [0.46, -1, 18], [0.6, 1, 21], [0.72, -1, 25], [0.84, 1, 23], [0.93, -1, 29], [1, 0, 30]].forEach(([k, e, r], n) => { const t = cl(grow * 1.7 - k * 0.8); if (t <= 0.02) return; const [x, y] = stem(k), dx = e * (15 + r * 0.4) * t, dy = -9 * t + wilt * 30; seg(x, y, x + dx, y + dy, wilt > 0.5 ? '176,140,92' : '142,200,170', 0.9, 1.4); at(x + dx, y + dy, e * (0.5 + wilt * 1.35) + Math.sin(now * 0.9 + n) * 0.05 * (1 - wilt), () => leaf(r * t * (1 - wilt * 0.28), wilt)); });
  }
  const ground = (y) => { g.beginPath(); g.moveTo(L - 200, y + 8); g.quadraticCurveTo(60, y + 12, 160, y + 2); g.quadraticCurveTo(250, y - 12, 360, y - 3); g.quadraticCurveTo(520, y + 6, R + 200, y - 4); g.lineTo(R + 200, 700); g.lineTo(L - 200, 700); g.closePath(); fill('#101a35'); ink(PALE, 0.85, 1.2); for (let n = 1; n < 12; n++) { g.beginPath(); g.moveTo(L - 200, y + 8 + n * 7); g.quadraticCurveTo(60, y + 12 + n * 7, 160, y + 2 + n * 7.6); g.quadraticCurveTo(250, y - 12 + n * 8, 360, y - 3 + n * 7.6); g.quadraticCurveTo(520, y + 6 + n * 7, R + 200, y - 4 + n * 7); ink(PALE, 0.17, 0.6); } };
  /** 城里数不清的小光。k 亮到第几分之几 */
  const crowd = (k, now, x0, x1, y0, rows) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 4; x < x1; x += 8.5) { const n = (Math.sin(x * 12.9 + r * 78.2) * 43758.5) % 1, t = cl(k * 1.6 - Math.abs(n)); if (t <= 0) continue; const q = 1 + r * 0.13; ell(x + n * 3, y0 + r * 7.4 + n * 2, q, q); fill(`rgba(${LAMP},${t * (0.6 + 0.35 * Math.sin(now * 1.6 + n * 40))})`); } };

  return {
    hill({ s, now, p, B }) { g.save(); push(g, p.near, 1.5, 272, 122); push(g, p.face, 1.6, 264, 162);
      sky(1 - p.day * 0.85); dawn(p.day); moon(60, 40, cl(1 - p.day * 2.2), 0);
      g.save(); g.translate(-p.cam, 0); hills(196, L - 200, R + 200, 0.8); g.fillStyle = '#121c38'; g.fillRect(L - 200, 195, R - L + 400, 30);
      // 太阳从东边（右）上来
      if (p.sun > 0.01) { const x = 392 - p.sun * 40, y = 196 - p.sun * 146; light(x, y, 17, GOLD, 0.9 * cl(p.sun * 2)); ell(x, y, 19, 19); fill('#f0cf86'); ink(GOLD, 1, 1.3); for (let n = 0; n < 36; n++) { const t = (n / 36) * TAU + now * 0.03, k = n % 2 ? 34 : 46; seg(x + Math.cos(t) * 24, y + Math.sin(t) * 24, x + Math.cos(t) * k, y + Math.sin(t) * k, GOLD, 0.8 * p.sun, 1.1); } if (p.dim > 0.3) for (let n = 0; n < 7; n++) seg(x - 20 - n * 3, y + 14 + n * 4, 262 + n * 5, 176 + n * 2, GOLD, 0.35, 1); }
      at(52, 204, 0, () => { g.globalAlpha = p.city; g.scale(0.92, 0.92); city({ lit: 1 - p.day * 0.6 }); g.globalAlpha = 1; });
      // 想起当初：天边露出一小片海，海平线上那条往他施去的船
      if (p.think > 0.02) { const t = p.think; { g.save(); g.globalAlpha = t; g.beginPath(); g.rect(152, 187, 72, 20); fill('#1d3f74'); seg(152, 187, 224, 187, PALE, 0.8, 1); for (let k = 0; k < 3; k++) { const P = []; for (let x = 154; x <= 222; x += 4) P.push([x, 191 + k * 4.5 + Math.sin(x * 0.16 + now + k) * 1]); path(P); ink(PALE, 0.5, 0.8); } at(192 - ((now * 2) % 16) * 0.4, 190, Math.sin(now) * 0.03, () => { g.scale(0.34, 0.34); ship({ sail: 1 }); }); g.restore(); } }
      ground(204);
      for (let n = 0; n < 34; n++) { const x = -150 + n * 21 + ((n * 37) % 17), y = 226 + ((n * 53) % 40), q = 3 + (n % 3); if (n % 4) for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x + d, y); g.quadraticCurveTo(x + d * 2, y - q, x + d * 4 + Math.sin(now + n) - p.wind * 5, y - q * 2); ink(PALE, 0.42, 0.7); } else { ell(x, y, q * 1.6, q, 0, Math.PI, TAU); fill('#1a2747'); ink(PALE, 0.6, 0.8); } }
      const jx = 258, jy = 190;
      // 蓖麻长在棚子后面，遮到他头上
      at(306, 200, 0, () => castor(p.plant, p.wilt, now));
      if (B.worm) { const t = ramp(s, 0.3, 2), x = 306 + lerp(34, 5, t), y = 199; for (let n = 0; n < 7; n++) { const q = Math.abs(Math.sin(now * 3 - n * 0.8)) * 2.6; ell(x + n * 3.7, y - 2 - q, 2.7, 2.5); fill('#5a4a3a'); ink(GOLD, 0.95, 0.9); } if (t > 0.95) for (let n = 0; n < 5; n++) { const k = (now * 0.9 + n / 5) % 1; ell(303 - k * 11, 197 - Math.sin(k * 3) * 7 + k * 6, 1, 1); fill(`rgba(142,200,170,${1 - k})`); } } // 虫在根上咬
      // 棚：几根枝子搭的架，盖着枝叶，一根一根搭上去
      if (p.hut > 0.01) { const k = (n) => cl(p.hut * 1.5 - n * 0.1); const pole = (x1, y1, x2, y2, n, w = 2) => { const t = k(n); if (t > 0) { seg(x1, y1, lerp(x1, x2, t), lerp(y1, y2, t), GOLD, 0.95, w); } }; pole(228, 202, 232, 154, 0); pole(290, 199, 286, 150, 1); pole(236, 198, 240, 156, 2, 1.3); pole(224, 156, 294, 149, 3); pole(230, 151, 288, 158, 4, 1.4); for (let n = 0; n < 17; n++) { const t = k(4 + n * 0.09); if (t <= 0) continue; const x = 224 + n * 4.3, y = 155 - n * 0.4 + Math.sin(n * 2) * 1.5 - p.wind * Math.abs(Math.sin(now * 5 + n)) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - 7 * t, x - 9 - p.wind * 5, y - 5 * t); ink('160,164,120', 0.9 * t, 1.1); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3, y + 7 * t, x - 2 - p.wind * 5, y + 12 * t); ink('160,164,120', 0.75 * t, 1); } if (p.hut > 0.6 && p.day > 0.05) { path([[230, 160], [288, 156], [282, 202], [222, 204]]); g.closePath(); fill('rgba(6,10,22,0.35)'); } }
      jar(216, 206, 13, 0.7);
      if (B.watch) for (let n = 0; n < 16; n++) { const t = ramp(s, 0.4 + n * 0.12, 1 + n * 0.12); seg(jx - 10 - n * 7.4, jy - 4 - n * 0.8, jx - 13 - n * 7.4, jy - 4 - n * 0.8, GOLD, 0.8 * t, 1.2); } // 看着城的方向
      if (B.voice) voice(jx, jy, 1);
      if (p.joy > 0.02) for (let n = 0; n < 5; n++) ring(jx, jy, 9 + n * 6 + Math.sin(now * 1.6 + n) * 1.5, GOLD, p.joy * (0.75 - n * 0.13), 1.1);
      if (p.anger > 0.02) rage(jx, jy, cl(p.anger) * (1 - p.face));
      // 发到死都对：怒气不只在头顶，整个棚子都映红了，火星往上窜
      if (p.face > 0.02) { for (const [r, a] of [[92, 0.5], [44, 0.6]]) { const q = g.createRadialGradient(jx, jy, 0, jx, jy, r); q.addColorStop(0, `rgba(226,88,64,${a * p.face})`); q.addColorStop(1, 'rgba(226,88,64,0)'); g.fillStyle = q; g.fillRect(jx - r, jy - r, r * 2, r * 2); } for (let n = 0; n < 26; n++) { const t = (now * 0.3 + n * 0.381) % 1, x = jx + Math.sin(n * 2.4) * (6 + t * 34), y = jy - 6 - t * (38 + (n % 5) * 9); ell(x, y, 1.7 - t * 0.7, 1.7 - t * 0.7); fill(`rgba(244,132,92,${p.face * Math.sin(Math.PI * Math.min(1, t + 0.15))})`); } }
      jonah(jx, jy, 1 - p.dim * (0.8 + 0.2 * Math.sin(now * 5)), 4.4 + p.joy);
      // 闷热的东风：从右往左的热浪
      if (p.wind > 0.02) for (let n = 0; n < 22; n++) { const t = (now * 0.42 + n * 0.381) % 1, x = 560 - t * 560, y = 60 + (n * 29) % 150, pts = []; for (let q = 0; q < 70; q += 5) pts.push([x + q, y + Math.sin(q * 0.11 + now * 2 + n) * 4]); path(pts); ink(n % 3 ? '222,170,112' : GOLD, p.wind * 0.7 * Math.sin(Math.PI * t), n % 2 ? 0.8 : 1.4); }
      g.restore(); g.restore();
    },
    night({ s, now }) {
      // 一夜长、一夜枯：月亮走两趟，蓖麻长起来又倒下去
      const grow = ramp(s, 0.6, 3), wilt = ramp(s, 4.4, 6.8), t = cl(s < 4 ? s / 4 : (s - 4) / 4);
      sky(1); hills(208, L, R, 0.7);
      g.beginPath(); g.arc(200, 210, 172, Math.PI * 1.06, Math.PI * 1.94); ink(GOLD, 0.3, 0.8); for (let n = 0; n < 25; n++) { const a = Math.PI * (1.06 + (n / 24) * 0.88); seg(200 + Math.cos(a) * 172, 210 + Math.sin(a) * 172, 200 + Math.cos(a) * (n % 6 ? 176 : 181), 210 + Math.sin(a) * (n % 6 ? 176 : 181), GOLD, 0.5, 0.8); }
      const a = Math.PI * (1.94 - t * 0.88); moon(200 + Math.cos(a) * 172, 210 + Math.sin(a) * 172, Math.sin(Math.PI * cl(t * 0.96 + 0.02)) * 0.7 + 0.3, 0);
      ground(210);
      at(216, 208, 0, () => { g.scale(1.12, 1.12); castor(Math.max(0.02, grow), wilt, now); });
      for (let n = 0; n < 9; n++) { const q = wilt * (1 - ((n * 0.13 + now * 0.05) % 1) * 0.3); if (q > 0.3) { ell(150 + n * 14, 214 + (n % 3) * 5, 4, 1.8, n); ink('176,140,92', q, 0.9); } }
      jonah(112, 202, 0.9);
    },
    many({ s, now }) {
      sky(1); hills(150, L, R, 0.7); moon(330, 34, 1, 0);
      for (const [x, y, k, a] of [[-120, 158, 0.62, 0.6], [520, 158, 0.62, 0.6], [40, 160, 0.78, 0.8], [360, 160, 0.78, 0.8], [200, 164, 1.05, 1]]) at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; city({ lit: 1 }); g.globalAlpha = 1; });
      ground(164);
      // 十二万多人：数不清的小光，一片一片亮起来
      crowd(ramp(s, 0.4, 5.2), now, -260, 660, 174, 13);
      // 许多牲畜：不画牲畜，只画栏和一排排的槽
      for (const x0 of [-60, 330]) { g.globalAlpha = ramp(s, 4.4, 6); g.beginPath(); g.rect(x0, 206, 130, 30); fill('rgba(14,22,44,0.92)'); for (let n = 0; n <= 13; n++) seg(x0 + n * 10, 200, x0 + n * 10, 238, GOLD, 0.85, 1.4); for (const y of [207, 219, 231]) seg(x0 - 3, y, x0 + 133, y, GOLD, 0.8, 1.2); g.globalAlpha = 1; }
      for (let n = 0; n < 5; n++) { const t = ramp(s, 1 + n * 0.5, 4 + n * 0.5); g.beginPath(); g.arc(200, 210, 120 + n * 22, Math.PI, Math.PI + Math.PI * t); ink(GOLD, 0.5 - n * 0.08, 1); } // 一道道弧护在城上
    },
    last({ now }) {
      sky(1); moon(200, 44, 1, 0); hills(200, L, R, 0.8);
      at(92, 206, 0, () => { g.scale(0.95, 0.95); city({ lit: 1 }); });
      ground(206); crowd(1, now, 6, 176, 214, 4);
      at(352, 203, 0, () => castor(0.75, 1, now));
      jonah(292, 194, 1, 4.6);
      for (let n = 0; n < 11; n++) { const q = 0.35 + 0.35 * Math.sin(now * 1.2 - n * 0.5); ell(276 - n * 8, 194, 1.2, 1.2); fill(`rgba(${GOLD},${q})`); } // 问话还停在他和城中间
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
