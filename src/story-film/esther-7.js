// 《以斯帖记》第 7 章故事版的画面：第二次筵席，以斯帖说出她的本族和仇人，王的怒气，那根空的木头。
// 光照第 1 章：以斯帖 = 金加王后的小冠，王 = 紫加直筒冠，哈曼 = 暗红，末底改 = 青绿，犹大人 = 蓝白，太监 = 橙。
// 哈曼被挂只画一根空的高木头，和底下灭掉的光；不画绳索，不画身体。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, ESTHER, FOLK, HAMAN, JEW, MORD, RND } from './esther-1.js';
import { hamanHouse } from './esther-5.js';

export const BEATS = [
  { at: '一起喝酒', set: 'arrive', dur: 7, p: {} },
  { at: '王第三次问她', set: 'ask', dur: 7, p: {} },
  { at: '把她的性命赐给她', set: 'life', dur: 8, p: {} },
  { at: '被卖了，要被毁灭', set: 'sold', dur: 8, p: {} },
  { at: '若只是被卖作奴隶和婢女', set: 'slaves', dur: 7.5, p: {} },
  { at: '那是谁？他在哪里', set: 'who', dur: 7, p: {} },
  { at: '就是这个恶人哈曼', set: 'named', dur: 7.5, p: {} },
  { at: '到王宫的花园去了', set: 'garden', dur: 8, p: {} },
  { at: '哈曼留下来，向王后以斯帖求命', set: 'plead', dur: 7.5, p: {} },
  { at: '王从花园回到喝酒的屋里', set: 'return', dur: 8, p: {} },
  { at: '蒙住了哈曼的脸', set: 'cover', dur: 7, p: {} },
  { at: '就立在哈曼家里，高五十肘', set: 'harbona', dur: 8, p: {} },
  { at: '挂在他为末底改所预备的那根木头上', set: 'post', dur: 9, p: {} },
  { at: '王的怒气才消了', set: 'calm', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, ring, seg } = K;
  const S = hamanHouse(K), { box, cloth, couch, crowd, crown, cup, cypress, dish, esther, fade, flame, gloom, hall, haman, haze, ingot, king, lampstand, land, mord, night, one, post, rings, seatY, shape, steps, stones, table, throne, town, wave, yard } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 第二次筵席的屋子：帐幔换成蓝和白，三张榻，矮桌 */
  const room = (now, { wine = 1, e = [78, 190, 10], k = [200, 166, 11], h = [322, 190, 10], tb = 1 } = {}) => { hall({ cols: COLS }); cloth(44, 86, 30, 92, 'white', now); cloth(92, 118, 30, 92, 'blue', now); cloth(282, 308, 30, 92, 'blue', now); cloth(314, 356, 30, 92, 'white', now); couch(80, 230, 0.92, 'gold', 'blue'); couch(320, 230, 0.92, 'gold', 'red', -1); couch(200, 210, 1, 'gold', 'purple'); if (tb) { table(200, 276, 190, 26); cup(0, 130, 250, 0.8, 'gold', wine); dish(166, 246, 0.9, 1); cup(4, 206, 250, 0.95, 'gold', wine); dish(246, 246, 0.9, 2); cup(2, 278, 250, 0.8, 'gold', wine); } if (k) king(...k); if (e) esther(...e); if (h) haman(...h); };
  /** 蒙上的布 */
  const veil = (x, y, k, a) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-44, -26], [0, -18, 44, -26], [40, 0, 43, 24], [30, 30, 20, 24], [8, 30, -2, 25], [-14, 30, -24, 24], [-34, 30, -43, 24], [-40, 0, -44, -26]]); g.closePath(); fill('rgba(70,56,70,0.93)'); ink('206,180,176', 1, 1.2); for (const u of [-32, -19, -6, 7, 20, 32]) { shape([[u, -23], [u + 3, 0, u, 23]]); ink('206,180,176', 0.45, 0.9); shape([[u + 3, -22], [u + 7, 0, u + 4, 22]]); ink('24,18,28', 0.6, 1.5); } }));
  /** 王的怒气：火从光的周围烧起来 */
  const wrath = (x, y, r, a, now) => { if (a <= 0.02) return; haze(x, y, r * 7, r * 5, a, '240,110,60'); for (let n = 0; n < 7; n++) flame(x - r * 1.5 + n * r * 0.5, y - r * 0.1 + Math.abs(n - 3) * r * 0.16, (r * 1.9 + r * 0.9 * Math.sin(n * 1.9 + 1) ** 2) * a, now + n); };
  return {
    arrive({ now, s }) {
      const t = ramp(s, 0.4, 4); room(now, { wine: ramp(s, 3.6, 5.6), k: null, h: null }); wave(98, 184, 0, now, ESTHER, 1 - ramp(s, 2, 3.4), 3, 60, 0.4); steps((q) => [lerp(440, 214, q), 266 - 40 * q], t, AHAS, 1, 0.07); king(lerp(430, 200, t), lerp(232, 166, t), 11); const u = ramp(s, 1.4, 5); steps((q) => [lerp(470, 330, q), 282 - 34 * q], u, HAMAN, 1, 0.09); haman(lerp(470, 322, u), lerp(260, 190, u), 10);
    },
    ask({ now, s }) {
      const t = ramp(s, 0.6, 5.4); room(now, {}); wave(180, 164, Math.PI - 0.25, now, AHAS, 1, 4, 80, 0.4); // 问到第三次：她光里的那句话越来越亮
      haze(78, 190, 50 + 50 * t, 40 + 40 * t, 1.1); for (let n = 0; n < 16; n++) { const q = (now * 0.22 + RND[n]) % 1, a = RND[n + 40] * 6.28, d = 16 + q * 34; ell(78 + Math.cos(a) * d, 190 + Math.sin(a) * d * 0.8, 1.9 * (1 - q) + 0.5, 1.9 * (1 - q) + 0.5); fill(`rgba(255,240,200,${0.95 * t * Math.sin(Math.PI * q)})`); }
    },
    life({ now, s }) {
      hall({ FY: 176, cols: COLS }); const t = ramp(s, 1.2, 5.6); throne(312, 198, 0.86); king(312, seatY(198, 0.86), 9); haze(130, 206, 90, 70, 1); esther(130, 204, 13); wave(150, 196, -0.35, now, GOLD, 1, 4, 120, 0.35); for (let n = 0; n < 40; n++) { const a = n * 2.4, r = 26 + Math.sqrt(n / 40) * 78, q = cl(t * 1.5 - n / 80); one(130 + Math.cos(a) * r * 1.4 + 10, 244 + Math.sin(a) * r * 0.3, JEW, lerp(2, 5, q), q); } // 一个人的性命，和她身后的一整族
    },
    sold({ now, s }) {
      hall({ FY: 206, cols: COLS }); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 6.4); for (let r = 0; r < 4; r++) for (let n = 0; n < 6 - r; n++) if (t * 18 > r * 5 + n) ingot(282 + r * 9 + n * 18, 236 - r * 12, 0.86); haman(330, 164, 11); haze(330, 200, 80, 60, 0.8, HAMAN); haze(118, 216, 100, 60, 0.9, JEW); esther(118, 206, 12, 1 - 0.25 * k); for (let n = 0; n < 24; n++) { const a = n * 2.4, r = 46 + Math.sqrt(n / 24) * 38; one(118 + Math.cos(a) * r * 1.2, 224 + Math.sin(a) * r * 0.5, JEW, 4.8, 1 - 0.35 * k); } haze(118, 222, 150, 90, 1.1 * k, HAMAN); for (let n = 0; n < 24; n++) { const a = n * 2.4, r = 46 + Math.sqrt(n / 24) * 38; ring(118 + Math.cos(a) * r * 1.2, 224 + Math.sin(a) * r * 0.5, 8, HAMAN, cl(k * 2 - n / 24), 1.6); } ring(118, 206, 17, HAMAN, ramp(s, 5, 6.6), 2.6); // 一个个被红圈套住，最后也套到她
    },
    slaves({ now, s }) {
      hall({ FY: 206, cols: COLS }); throne(200, 200, 0.74); king(200, seatY(200, 0.74), 8.6); const t = ramp(s, 1, 3.6), k = ramp(s, 3.6, 6.4); // 左：作奴仆，搬砖顶水，光还亮着；右：光一个个灭了，王的库也缺了一块
      seg(200, 214, 200, 300, GOLD, 0.7, 1.2); for (let n = 0; n < 6; n++) { const u = ((now * 0.08 + n / 6) % 1), x = lerp(-10, 176, u), y = 262 + (n % 2) * 14; fade(Math.min(1, Math.min(u, 1 - u) * 8), () => { one(x, y, JEW, 6, 0.9); if (n % 2) box(x + 8, y - 6, 16, 9, '#8a6040', '250,214,160', 1, 1); else at(x + 15, y + 5, 0, () => { K.jar(0, 2, 26, 1); }); }); } for (let n = 0; n < 12; n++) { const x = 226 + (n % 6) * 26, y = 246 + Math.floor(n / 6) * 24, a = cl(k * 13 - n); one(x, y, JEW, 6, 1 - a); ring(x, y, 6, PALE, 0.75 * a, 1.2); } esther(78, 226, 9); shape([[60, 236], [78, 242, 96, 236]]); ink(GOLD, t, 1.4);
    },
    who({ now, s }) {
      const t = ramp(s, 0.4, 4); room(now, { k: null, tb: 1 }); const x = 200, y = lerp(166, 118, t); wrath(x, y, 13, 0.75 * ramp(s, 2, 5.6), now); king(x, y, lerp(11, 15, t)); for (let n = 0; n < 5; n++) { const d = Math.PI * (0.1 + n * 0.2); wave(x, y, d, now, AHAS, t, 3, 110, 0.24); } const u = ramp(s, 2.4, 5.6); haman(322, 190, 10, 1 - 0.3 * u);
    },
    named({ now, s }) {
      const t = ramp(s, 0.6, 2.8), k = ramp(s, 2.6, 5), j = k * Math.sin(now * 23) * 2.6; room(now, { k: [200, 160, 13], h: null, e: null }); haze(78, 186, 70, 56, 1.1); esther(78, 186, 13); g.save(); const X = lerp(98, 294, t); seg(98, 186, X, 188, GOLD, 0.95, 3); path([[X - 9, 181], [X + 3, 188], [X - 9, 195]]); ink(GOLD, t, 3); g.restore(); for (let n = 0; n < 10; n++) { const a = (n / 10) * Math.PI * 2, r = 20 + 9 * k + Math.sin(now * 9 + n) * 3; seg(322 + Math.cos(a) * r, 190 + Math.sin(a) * r, 322 + Math.cos(a) * (r + 9 * k), 190 + Math.sin(a) * (r + 9 * k), '255,170,150', k, 1.6); } haze(322, 190, 50, 40, 1 - 0.6 * k, HAMAN); haman(322 + j, 190, lerp(12, 8, k)); wrath(200, 160, 13, 0.55 * k, now); king(200, 160, 13);
    },
    garden({ now, s }) {
      yard(now, { gy: 170, day: 0.25, trees: [-300, -200, -60, 20, 84, 148, 212, 580, 680, 590] }); const t = ramp(s, 0.4, 4.4); box(254, 84, 300, 126, '#3a2a40', GOLD, 1, 1.8); box(246, 72, 320, 13, '#6a4a2e', GOLD, 1, 1.2); cloth(260, 284, 90, 88, 'white', now); couch(330, 210, 0.8, 'gold', 'blue'); esther(312, 176, 8.6); haman(366, 200, 8.6); for (const [x, y] of [[40, 210], [120, 262], [230, 268], [20, 276]]) for (let n = 0; n < 5; n++) { ell(x + Math.cos(n * 1.26) * 6, y + Math.sin(n * 1.26) * 3, 3.4, 2.4); fill(['#d86a8a', '#e8b0c8', '#9fb0e8'][(x + n) % 3]); } const pace = s > 4.4 ? Math.sin((s - 4.4) * 1.6) * 26 : 0, x = lerp(256, 124, t) + pace, y = lerp(210, 232, t); steps((q) => [lerp(256, 124, q), lerp(226, 250, q)], t, AHAS, 1.1, 0.08); wrath(x, y, 14, 1, now); king(x, y, 14);
    },
    plead({ now, s }) {
      room(now, { k: null, h: null, e: [78, 188, 11] }); const t = ramp(s, 0.6, 4.4), x = lerp(322, 84, t), y = lerp(190, 252, Math.min(1, t * 1.4)); g.save(); g.beginPath(); g.rect(142, 60, 116, 146); g.clip(); night(150, 0.25); cypress(166, 206, 76, now); cypress(240, 206, 76, now); g.fillStyle = '#28305a'; g.fillRect(140, 150, 120, 60); const kx = 202 + Math.sin(now * 1.6) * 14; wrath(kx, 144, 9, 1, now); king(kx, 144, 9); g.restore(); box(142, 60, 116, 146, 'rgba(0,0,0,0)', GOLD, 1, 2); box(132, 48, 136, 13, '#6a4a2e', GOLD, 1, 1.3); couch(200, 210, 1, 'gold', 'purple'); steps((q) => [lerp(322, 90, q), 268], t, HAMAN, 1, 0.08); haze(x, y, 44, 36, 0.8, HAMAN); haman(x, y + Math.abs(Math.sin(now * 3)) * -3, 9.6); shape([[x - 11, y + 13], [x, y + 17, x + 11, y + 13]]); ink(HAMAN, t, 1.4); wave(x - 8, y - 6, Math.PI + 0.7, now, HAMAN, ramp(s, 3, 4.4), 3, 46, 0.5);
    },
    return({ now, s }) {
      hall({ cols: COLS }); cloth(44, 92, 30, 92, 'white', now); const a = ramp(s, 0.2, 2.4); couch(116, 240, 1.24, 'gold', 'blue'); const lx = lerp(200, 146, a), ly = lerp(236, 190, a); esther(92, 188, 11.5); haze(lx, ly, 46, 38, 0.9, HAMAN); haman(lx, ly, 11); box(290, 58, 90, 148, '#101936', GOLD, 1, 2); box(280, 46, 110, 13, '#6a4a2e', GOLD, 1, 1.3); g.save(); g.beginPath(); g.rect(291, 59, 88, 146); g.clip(); cypress(312, 208, 84, now); cypress(362, 208, 84, now); g.restore(); const t = ramp(s, 1.6, 4.4), x = lerp(336, 280, t), y = lerp(188, 226, t); wrath(x, y, lerp(8, 14, t), t, now); king(x, y, lerp(8, 14, t), t); wave(x - 14, y - 4, Math.PI + 0.1, now, AHAS, ramp(s, 4.2, 5.4), 4, 100, 0.4);
    },
    cover({ now, s }) {
      hall({ cols: COLS }); couch(76, 226, 0.9, 'gold', 'blue'); esther(64, 188, 9.6); wrath(330, 180, 11, 0.8, now); king(330, 180, 12); const t = ramp(s, 0.4, 3.4); haze(200, 226, 66, 54, 1 - 0.8 * t, HAMAN); haman(200, 226, 15, 1 - 0.7 * t); veil(200, lerp(120, 224, t), 1.5, Math.min(1, t * 3 + 0.05)); for (const e of [-1, 1]) { one(200 + e * 72, lerp(120, 188, t), AIDE, 7.4); one(200 + e * 58, 258, AIDE, 7); }
    },
    harbona({ now, s }) {
      night(210, 0.2); town(212, L, 30, 0.86, 0.6, 40); town(212, 330, R, 0.86, 0.6, 90); g.fillStyle = '#1c2650'; g.fillRect(L, 212, R - L, 400); box(196, 154, 130, 60, '#4a3444', '236,190,130', 1, 1.5); box(188, 146, 146, 9, '#6a4a2e', GOLD, 1, 1.1); box(290, 180, 20, 34, '#120f20', GOLD, 1, 1.2); const t = ramp(s, 0.4, 4); fade(lerp(0.12, 1, t), () => { post(152, 224, 214, 1, 1.15); stones(152, 226, 1.3); }); one(66, 254, AIDE, 10); wave(80, 246, -0.6, now, AIDE, 1, 4, 90, 0.4); king(246, 254, 11); wave(262, 250, -2.2, now, AHAS, ramp(s, 4.6, 6), 4, 120, 0.4); veil(338, 254, 0.8, 1); haze(338, 254, 30, 26, 0.5, HAMAN); mord(24, 268, 7); // 说到末底改，他的光在一边
    },
    post({ now, s }) {
      night(216, 0.25); town(218, L, 90, 0.86, 0.5, 40); town(218, 310, R, 0.86, 0.5, 90); g.fillStyle = '#1c2650'; g.fillRect(L, 218, R - L, 400); post(200, 236, 226, 1, 1.35); stones(200, 238, 1.5); const t = ramp(s, 1, 6), y = 266; haze(200, y, 80, 50, 1 - t, HAMAN); haman(200, y, lerp(14, 9, t), 1 - t); ring(200, y, 11, PALE, 0.8 * ramp(s, 4, 6.4), 1.4); for (let n = 0; n < 7; n++) { const q = (now * 0.13 + n / 7) % 1; ell(200 + Math.sin(q * 5 + n) * 9, y - 6 - q * 80, 2 + q * 5, 1.6 + q * 4); fill(`rgba(170,180,214,${0.42 * t * (1 - q)})`); } for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1; one(200 + e * lerp(40 + (n >> 1) * 22, 70 + (n >> 1) * 26, t), 272 + (n >> 1) * 3, AIDE, 5.6); }
    },
    calm({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.8, 6); throne(200, 214, 1.16); const y = seatY(214, 1.16); wrath(200, y, 14, 1 - t, now); haze(200, y, 90, 70, 0.4 + 0.7 * t, AHAS); king(200, y, 13); for (let n = 0; n < 6; n++) { const q = (now * 0.12 + n / 6) % 1; ell(200 + Math.sin(q * 5 + n * 2) * 16, y - 24 - q * 60, 2 + q * 5, 1.6 + q * 4); fill(`rgba(170,180,214,${0.35 * ramp(s, 3, 5) * (1 - q)})`); } for (let n = 0; n < 9; n++) { const q = cl(1 - t); ell(200 + Math.cos(n * 0.7) * (60 + 40 * q), 250 + Math.sin(n * 0.7) * 10, 0.1, 0.1); } esther(74, 228, 11); haze(74, 228, 60, 50, 0.8 * t); couch(330, 232, 0.8, 'gold', 'red', -1); // 哈曼的榻空着
      for (const [x, k] of [[128, 1], [272, 1]]) lampstand(x, 214, 80, now, 0.4 + 0.6 * t);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
