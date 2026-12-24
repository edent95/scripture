// 《以斯帖记》第 10 章故事版的画面：陆地和海岛的税，年代记，末底改作王的副手，为本族求好处、说平安的话。
// 光照第 1 章：王 = 紫加直筒冠，末底改 = 青绿，犹大人 = 蓝白，运税的 = 米白；末尾重见第 2 章他坐过的王门和石座。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, FOLK, JEW, LORD, MORD, RND } from './esther-1.js';
import { royalHorse } from './esther-6.js';

export const BEATS = [
  { at: '亚哈随鲁王向陆地征收了税', set: 'landtax', dur: 7, p: {} },
  { at: '向海岛也征收了税', set: 'seatax', dur: 8, p: {} },
  { at: '他凭权力和大能所做的一切事', set: 'annals', dur: 7.5, p: { mor: 0 } },
  { at: '王抬举末底改、使他高升的详细情形', set: 'annals', dur: 7.5, p: { mor: 1 } },
  { at: '作了亚哈随鲁王的副手', set: 'second', dur: 7.5, p: {} },
  { at: '被他许多族人喜爱', set: 'loved', dur: 8, p: {} },
  { at: '他为自己的民族求好处', set: 'good', dur: 9, p: {} },
  { at: '他对他所有的后代说平安的话', set: 'peace', dur: 12, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.annals = { mor: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, horse, ink, jar, moon, palm, path, ring, seg, sky } = K;
  const S = royalHorse(K), { box, crowd, cup, cypress, dish, fade, flame, gate, hall, haze, house, ingot, king, lampstand, letter, mord, night, one, palaceFar, post, rings, robe, scroll, seatY, shape, steps, stones, table, throne, town, wave } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 一袋粮、一坛油、一摞银 */
  const load = (n, x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); if (n % 3 === 0) { shape([[-10, 0], [-13, -14, -5, -20], [0, -24, 5, -20], [13, -14, 10, 0]]); g.closePath(); fill('#8a6a4a'); ink('250,214,160', 1, 1.1); seg(-5, -19, 5, -19, '250,214,160', 1, 1.6); } else if (n % 3 === 1) jar(0, 0, 26, 1); else { ingot(-8, 0, 0.8); ingot(10, 0, 0.8); ingot(1, -7, 0.8); } });
  /** 古代的货船：弯船身，一根桅，一张方帆，船尾一把长桨 */
  const boat = (x, y, k, now) => at(x, y + Math.sin(now * 1.5 + x * 0.05) * 1.6, Math.sin(now * 1.2 + x) * 0.03, () => { g.scale(k, k); seg(0, -4, 0, -52, '214,170,110', 1, 2.6); shape([[-20, -48], [0, -52, 20, -48], [26, -30, 19, -14], [0, -10, -19, -14], [-26, -30, -20, -48]]); g.closePath(); fill('#c3cbe6'); ink('246,248,255', 1, 1.2); for (const u of [-10, 0, 10]) seg(u, -49, u * 1.1, -12, '90,104,160', 0.6, 0.8); for (const e of [-10, 12]) load(e > 0 ? 0 : 1, e, -3, 0.62); shape([[-38, -12], [-30, 8, 0, 9], [30, 8, 40, -14], [36, -4, 26, -2], [0, 0, -26, -2], [-34, -4, -38, -12]]); g.closePath(); fill('#7a5434'); ink('250,214,160', 1, 1.3); seg(-32, -4, -46, 12, '214,170,110', 1, 1.8); });
  return {
    landtax({ now, s }) {
      sky(1); dawn(0.5); hills(128, L, R, 0.8); g.fillStyle = '#28305a'; g.fillRect(L, 128, R - L, 500); palaceFar(200, 142, 0.92, now, 1); king(200, 112, 9); shape([[-420, 306], [-40, 240, 178, 150], [222, 150], [440, 240, 820, 306]]); g.closePath(); fill('rgba(190,160,120,0.3)'); const t = ramp(s, 0, 6.6); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, q = cl(t * 0.6 + 0.5 - (n >> 1) * 0.12); if (q <= 0) continue; const k = lerp(1.6, 0.7, q), x = 200 + e * lerp(290, 24, q ** 0.8), y = lerp(284, 160, q); one(x - e * -15 * k, y - 8 * k, FOLK, 6 * k); load(n >> 1, x, y, k); } const u = ramp(s, 1.4, 6.6); for (let n = 0; n < 24; n++) if (u * 25 > n) ingot(158 + (n % 6) * 17, 184 - Math.floor(n / 6) * 6.6 + 14, 0.78); // 从各处来的，在宫门前堆起来
    },
    seatax({ now, s }) {
      sky(1); dawn(0.5); hills(104, L, 40, 0.7); g.fillStyle = '#1d4a7c'; g.fillRect(L, 104, R - L, 600); seg(L, 104, R, 104, PALE, 0.7, 1); for (let r = 0; r < 12; r++) { const y = 112 + r * 16; for (let c = 0; c < 26; c++) { const x = L + c * 50 + (r % 2) * 25 + Math.sin(now * 0.7 + r) * 6; shape([[x, y], [x + 8, y - 3, x + 16, y]]); ink(PALE, 0.32, 0.9); } } for (const [x, y, k] of [[316, 132, 0.9], [84, 126, 0.7], [560, 150, 1.1], [-120, 140, 0.9], [230, 118, 0.5]]) { shape([[x - 44 * k, y], [x - 20 * k, y - 22 * k, x + 4 * k, y - 18 * k], [x + 30 * k, y - 16 * k, x + 44 * k, y]]); g.closePath(); fill('#5a4c46'); ink('236,206,166', 1, 1.1); house(x - 6 * k, y - 11 * k, 16 * k, 13 * k, 1); house(x + 14 * k, y - 8 * k, 14 * k, 11 * k, 1); palm(x - 24 * k, y - 8 * k, 24 * k, 0.9); } const t = ramp(s, 0, 7.4); shape([[-420, 300], [60, 250, 130, 262], [200, 272, 260, 330], [-420, 340]]); g.closePath(); fill('#4a4458'); ink('236,206,166', 0.9, 1.3); for (let n = 0; n < 8; n++) if (t * 9 > n + 1) load(n, 24 + n * 20, 276 - (n % 2) * 6, 0.9); [[316, 150, 208, 230, 1.35, 0], [84, 142, 96, 214, 1.05, 0.08], [240, 130, 306, 238, 1.2, 0.18]].forEach(([a, b, c, d, k, o]) => { const q = cl(t * 1.2 - o); boat(lerp(a, c, q), lerp(b, d, q), lerp(0.45, k, q), now); }); // 海岛的船一只只靠岸
    },
    annals({ now, s, p, B }) {
      hall({ FY: 224, cols: COLS }); haze(200, 118, 220, 110, 0.9); const m = p.mor, t = B.p.mor ? 1 : ramp(s, 0.4, 5.8); scroll(200, 118, 288, 128, { t: B.p.mor ? lerp(0.56, 1, ramp(s, 0.6, 5.2)) : t * 0.56, rows: 9 }); king(76, 256, 12); wave(92, 248, -0.6, now, AHAS, 1 - m, 4, 90, 0.4); const w = B.p.mor ? lerp(5, 9, ramp(s, 0.6, 5.2)) : t * 5, r = Math.min(8, Math.floor(w)); if ((B.p.mor ? s < 5.2 : s < 5.8)) S.reed(326 - (w - r) * 244, 66 + r * 11.4, 0.66); if (B.p.mor) { const k = ramp(s, 1.4, 5.6); g.fillStyle = `rgba(20,130,100,${0.3 * k})`; g.fillRect(78, 122, 246 * k, 45); haze(200, 256, 90 * k, 60 * k, 1.1, MORD); mord(lerp(300, 200, k), lerp(272, 250, k), lerp(7, 14, k)); } one(326, 256, LORD, 8);
    },
    second({ now, s }) {
      hall({ cols: COLS }); throne(200, 200, 1.14); const ky = seatY(200, 1.14); king(200, ky, 12); const t = ramp(s, 0.4, 5), x = lerp(320, 292, ramp(s, 3.4, 5)); box(262, 188, 64, 18, '#36406e', GOLD, 1, 1.2); S.chair(294, 190, 1.02); const q = cl(t * 1.1), X = lerp(60, 294, q), Y = q < 0.8 ? 250 : lerp(250, 158, (q - 0.8) / 0.2); steps((v) => [lerp(40, 280, v), 264], Math.min(1, q * 1.2), MORD, 1, 0.07); haze(X, Y, 60, 50, 1, MORD); mord(X, Y, 12); for (let n = 0; n < 14; n++) one(30 + n * 26, 280 + (n % 2) * 8, LORD, 5); rings(294, 158, ramp(s, 5.4, 7), now, GOLD, 2, 18);
    },
    loved({ now, s }) {
      night(150, 0.7); gate(200, 176, 0.9); town(152, L, 110, 0.9, 1, 24); town(152, 290, R, 0.9, 1, 62); g.fillStyle = '#28305a'; g.fillRect(L, 176, R - L, 500); const t = ramp(s, 0.4, 5.6); box(168, 236, 64, 17, '#4b578a', GOLD, 1, 1.2); haze(200, 222, 90 * t + 30, 70 * t + 20, 1.1, MORD); mord(200, 220, 14); for (let n = 0; n < 56; n++) { const a = n * 2.4, r = lerp(2.6, 1, cl(t * 1.3 - RND[n] * 0.3)), d = 46 + Math.sqrt(n / 56) * 118, x = 200 + Math.cos(a) * d * 1.25 * r, y = 236 + Math.sin(a) * d * 0.4 * r; if (y < 182 || (Math.abs(x - 200) < 48 && y < 262)) continue; one(x, y - Math.abs(Math.sin(now * 2.4 + n)) * 3 * t, JEW, 5, 0.45 + 0.55 * t); } // 他还是坐在王门口的那块石头上，族人围过来
    },
    good({ now, s }) {
      night(130, 0.75); g.fillStyle = '#28305a'; g.fillRect(L, 130, R - L, 500); const H = [[56, 176, 0], [200, 164, 1], [330, 176, 2], [56, 262, 3], [330, 262, 4], [-70, 200, 1], [480, 200, 3], [-160, 262, 2], [570, 262, 0]], t = ramp(s, -1.2, 7.4); mord(200, 236, 14); haze(200, 236, 90, 70, 1.1, MORD); H.forEach(([x, y, c], n) => { const a = cl(t * 1.5 - n * 0.09); house(x, y, 56, 42, 0.12 + 0.88 * a); haze(x, y - 10, 60 * a, 44 * a, 0.9, '255,226,160'); if (c === 0 || c === 3) load(0, x + 40, y + 2, 0.9 * a + 0.01); else if (c === 1) load(1, x + 42, y + 4, 1.1 * a + 0.01); else { at(x + 44, y + 4, 0, () => { g.scale(a + 0.01, a + 0.01); seg(0, 0, 0, -26, '150,110,70', 1, 2.6); for (let m = 0; m < 6; m++) { ell(Math.cos(m * 1.05) * 9, -28 + Math.sin(m * 1.05) * 7, 7, 6); fill('#3f7a5c'); } for (let m = 0; m < 5; m++) { ell(-8 + m * 4, -26 - (m % 2) * 7, 1.8, 1.8); fill('#e07a6a'); } }); } for (let m = 0; m < 3; m++) one(x - 20 + m * 13 + (n % 2) * 6, y + 12 + ((m + n) % 2) * 7, JEW, 5.6 - m * 0.8, 0.4 + 0.6 * a); if (n < 5) { const q = (now * 0.2 + n * 0.21) % 1; one(lerp(200, x, q), lerp(236, y + 14, q), MORD, 3.4, 0.9 * Math.sin(Math.PI * q)); } }); // 粮、油、果树，一家家添起来
    },
    peace({ now, s }) {
      sky(1); dawn(0.18); const t = ramp(s, 0.6, 10); g.fillStyle = '#1a2448'; g.fillRect(L, 116, R - L, 600); hills(116, L, R, 0.8); moon(322, 42, 0.95); mord(200, 268, 14); haze(200, 268, 90, 60, 1.1, MORD); for (let r = 0; r < 6; r++) { const q = r / 5, y = lerp(234, 126, q ** 0.8), k = lerp(1.1, 0.42, q), a = ramp(s, 1 + r * 1.35, 2.6 + r * 1.35), n = Math.ceil(9 / k); for (let c = -n; c <= n; c++) { const x = 200 + (c + (r % 2) * 0.5) * 54 * k; if (x < L || x > R) continue; const m = (r * 7 + c + 90) % 4; fade(0.2 + 0.8 * a, () => { if (m === 0) house(x, y, 26 * k, 20 * k, a); haze(x, y, 26 * k, 20 * k, 0.8 * a, '200,240,226'); one(x + (m === 0 ? 20 * k : 0), y - 2 * k, JEW, 5 * k); if (m !== 0) one(x + 13 * k, y + 2 * k, JEW, 3.4 * k); }); } } for (let n = 0; n < 46; n++) { const q = (now * 0.1 + RND[n + 300]) % 1, d = Math.PI * (0.1 + 0.8 * RND[n + 400]), w = lerp(24, 330, q); ell(200 + Math.cos(d) * w, 262 - Math.sin(d) * w * 0.42, 2.2 - q, 2.2 - q); fill(`rgba(${MORD},${0.9 * Math.sin(Math.PI * q) * ramp(s, 0.4, 2)})`); } // 平安的话往后传，一代代的光从近处亮到天边
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
