// 《以斯帖记》第 3 章故事版的画面：哈曼高升，末底改不下拜；掷签定日子，王摘下戒指，信送往各省。
// 光照第 1 章：末底改 = 青绿，哈曼 = 暗红，王 = 紫加直筒冠，犹大人 = 蓝白，臣仆与送信的人 = 橙，首领与书记 = 淡紫蓝，别的人 = 沙白。
// 以后几章共用的在 decree(K)：十二个月的签板 calendar、全国散居的犹大人 PEOPLE、银锭、哈曼高起来的座位。
import { GOLD, L, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, FOLK, HAMAN, JEW, LORD, MORD, RED, RND, susa } from './esther-1.js';

/** 全国的住处：[x, y, 是不是犹大人, 大小] */
export const PEOPLE = Array.from({ length: 130 }, (_, n) => { const y = 130 + RND[n * 3 + 1] * 152; return [lerp(-140, 540, (n * 0.618034) % 1), y, n % 4 === 0, (0.7 + ((y - 130) / 152) * 0.6) * (0.85 + RND[n * 3 + 2] * 0.4)]; });

export function decree(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K;
  const S = susa(K), { box, fade, haze } = S;
  /** 十二个月的板：一横排是一个月，三十个小坑；mark [月, 日] 那一格亮成 c。中心 (x, y) */
  const calendar = (x, y, k, { upto = 0, mark = null, c = HAMAN, now = 0, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.roundRect(-112, -58, 224, 116, 4); fill('#8a6040'); ink('250,214,160', 1, 1.6); for (let m = 0; m < 12; m++) { const v = -49.5 + m * 9; if (m) seg(-108, v - 4.5, 108, v - 4.5, '60,36,24', 0.6, 0.7); for (let n = 0; n <= m; n++) seg(-107 + n * 1.5, v - 2.6, -107 + n * 1.5, v + 2.6, '60,36,24', 0.95, 0.8); for (let d = 0; d < 30; d++) { const on = m * 30 + d < upto, j = RND[(m * 30 + d) % 900] - 0.5, w = RND[(m * 31 + d + 400) % 900] - 0.5; ell(-85 + d * 6.5 + j * 1.6, v + w * 1.8, 2, 2.3, j); fill(on ? '#e2bd84' : '#3a2418'); if (on) { ell(-85.5 + d * 6.5 + j * 1.6, v - 0.5 + w * 1.8, 0.8, 0.8); fill('#fff0cc'); } } } if (mark) { const [m, d] = mark, u = -85 + (d - 1) * 6.5, v = -49.5 + (m - 1) * 9, q = 4.4 + Math.sin(now * 3) * 0.5; haze(u, v, 20, 20, 1.8, c); ell(u, v, q, q); fill(`rgb(${c})`); ink('255,236,214', 1, 1.2); } }));
  /** 签：刻了记号的小方泥块 */
  const lot = (x, y, k, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); path([[-9, -6], [-3, -11], [11, -9], [11, 5], [5, 10], [-9, 8]]); g.closePath(); fill('#c08a5c'); ink('255,226,180', 1, 1.2); path([[-9, -6], [5, -4], [5, 10]]); ink('255,226,180', 1, 1); seg(5, -4, 11, -9, '255,226,180', 1, 1); for (const [u, v] of [[-5, -1], [0, 1], [-4, 4]]) S.wedge(u, v, 0, '80,44,28', 1, 0.8); }));
  /** 一锭银子 */
  const ingot = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); path([[-11, 0], [-8, -7], [8, -7], [11, 0]]); g.closePath(); fill('#8f9cc0'); ink('244,248,255', 1, 1); seg(-7, -5, 7, -5, '255,255,255', 0.7, 0.8); });
  /** 哈曼的座位：低一点的椅子，没有冠 */
  const chair = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); box(-14, -46, 28, 30, '#5a2028', GOLD, 1, 1.4); box(-17, -50, 34, 5, '#a87c34', '255,226,158', 1, 1); box(-18, -18, 36, 6, '#7c2f3a', GOLD, 1, 1.1); for (const e of [-14, 14]) for (let n = 0; n < 3; n++) { ell(e, -3 - n * 4, 3.6 - (n % 2), 2.3); fill('#a87c34'); ink('255,226,158', 1, 0.7); } });
  /** 全国散居的人：每家一点光；shade 有红影压过来几成；c 圈的颜色 */
  const land = (now, { shade = 0, lit = 1, only = 0, c = HAMAN } = {}) => { for (const [n, [x, y, j, k]] of PEOPLE.entries()) { if (n % 5 === 1) S.house(x, y + 6 * k, 16 * k, 12 * k, 0.6, '#28325c'); if (j) { haze(x + 12 * k, y, 22 * k, 18 * k, 0.6 * lit, JEW); S.one(x + 12 * k, y, JEW, 4.2 * k, lit); const q = cl(shade * 1.6 - Math.abs(x - 200) / 420); if (shade > 0 && q > 0) ring(x + 12 * k, y, 9 * k, c, q, 1.6); } else S.one(x + 12 * k, y, '176,140,100', 3 * k, only ? lerp(0.9, 0.5, only) : 0.8); } };
  /** 一片暗红的影子 */
  const gloom = (x, y, rx, ry, a) => { haze(x, y, rx, ry, 1.5 * a, '14,4,10'); haze(x, y, rx, ry, 1.1 * a, '190,34,44'); };
  return { ...S, calendar, chair, gloom, ingot, land, lot };
}

export const BEATS = [
  { at: '把他的座位安在所有首领之上', set: 'raise', dur: 7, p: {} },
  { at: '都向哈曼屈膝下拜', set: 'bow', dur: 7, p: { pass: 1 } },
  { at: '末底改却不屈膝', set: 'bow', dur: 6.5, p: { pass: 1, look: 1 } },
  { at: '那些臣仆天天问末底改', set: 'ask', dur: 7.5, p: {} },
  { at: '因为他说过自己是犹大人', set: 'tell', dur: 7, p: {} },
  { at: '就满心是怒气', set: 'fury', dur: 7, p: {} },
  { at: '只对末底改一个人下手太小了', set: 'all', dur: 8, p: {} },
  { at: '掷到十二月', set: 'pur', dur: 9, p: {} },
  { at: '有一族人，散居在', set: 'scattered', dur: 7.5, p: {} },
  { at: '一万他连得银子', set: 'silver', dur: 7.5, p: {} },
  { at: '从自己手上摘下戒指', set: 'ring', dur: 7, p: {} },
  { at: '那一族人也交给你', set: 'given', dur: 7, p: {} },
  { at: '王的书记被召来', set: 'scribes', dur: 7.5, p: {} },
  { at: '并用王的戒指盖了印', set: 'seal', dur: 7, p: {} },
  { at: '要在一天之内', set: 'oneday', dur: 8, p: {} },
  { at: '这信的抄本要在每一省颁布', set: 'posted', dur: 7, p: {} },
  { at: '送信的人奉王的命令急忙出去了', set: 'riders', dur: 7, p: {} },
  { at: '王和哈曼坐下来喝酒', set: 'drink', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.bow = { pass: 0, look: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const S = decree(K), { box, calendar, chair, couch, courier, crowd, cup, dust, gate, gloom, hall, haman, haze, house, ingot, king, land, lot, mord, night, one, scroll, seatY, shape, signet, steps, table, throne, town, wave } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  return {
    raise({ now, s }) {
      hall({ cols: COLS }); throne(110, 214, 1); king(110, seatY(214), 10); wave(120, seatY(214), 0, now, AHAS, 1, 4, 100, 0.35); const t = ramp(s, 0.8, 5), h = 72 * t, x = 268; for (const u of [196, 340, 184, 356]) { const y = u < 190 || u > 350 ? 250 : 214; box(u - 12, y, 24, 5, '#36406e', GOLD, 1, 1); for (const e of [-8, 8]) seg(u + e, y + 5, u + e, y + 16, '255,226,158', 1, 2); one(u, y - 10, LORD, 7); } for (let n = 0; n < 6; n++) { const a = cl(t * 6 - n); if (a > 0) box(x - 40 + n * 4, 222 - (n + a) * 12, 80 - n * 8, 12 * a, n % 2 ? '#3a2434' : '#4a2c3c', GOLD, 1, 1.2); } chair(x, 222 - h, 1); haze(x, 176 - h, 60, 54, 0.6 + 0.6 * t, HAMAN); haman(x, 186 - h, 9.5); // 别人的座位都在下面，他的一层层垫高
    },
    bow({ now, s, p, B }) {
      night(180, 0.35); town(182, L, 60, 0.9, 0.5, 44); town(182, 340, R, 0.9, 0.5, 81); gate(200, 210, 1.1); const hx = lerp(-40, 200, p.pass); for (let n = 0; n < 24; n++) { const e = n < 12 ? 0 : 1, x = -40 + (n % 12) * 42 + e * 18, y = e ? 262 : 234, d = B.p.look ? 1 : ramp(hx, x * 0.4 - 30, x * 0.4 + 40); if (Math.abs(x - 296) < 26) continue; one(x, y + d * 11, AIDE, lerp(6.6, 4.8, d), lerp(1, 0.8, d)); if (d > 0.4) { shape([[x - 7, y + 17], [x, y + 21, x + 7, y + 17]]); ink(AIDE, 0.8 * d, 1.4); } } haze(hx, 208, 70, 54, 1, HAMAN); haman(hx, 206, 12);
      const k = p.look; haze(296, 236, 66, 74, 0.5 + 0.8 * k, MORD); mord(296, lerp(240, 226, k), lerp(8, 13, k)); if (B.p.look) { wave(212, 206, 0.22, now, HAMAN, k, 3, 62, 0.4); } // 一排排都低下去，只有他那一点光直直立着
    },
    ask({ now, s }) {
      const u = (s / 7.5) * 3, m = u % 1; night(170, 0.12 + 0.5 * Math.abs(Math.sin(u * Math.PI))); const day = s < 7.4 && Math.floor(u) !== 1, x = lerp(30, 370, m), y = 76 - Math.sin(m * Math.PI) * 54; if (day) { haze(x, y, 50, 50, 0.9); ell(x, y, 10, 10); fill('#ffe29e'); } else moon(s < 7.4 ? x : 90, s < 7.4 ? y : 44, 1); g.fillStyle = '#2a3158'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, GOLD, 0.8, 1.2); gate(330, 206, 0.86); box(160, 236, 80, 18, '#4b578a', GOLD, 1, 1.2); seg(160, 241, 240, 241, GOLD, 0.6, 0.8); haze(200, 222, 60, 50, 1, MORD); mord(200, 222, 12.5); for (let n = 0; n < 7; n++) { const e = n < 4 ? -1 : 1, q = n < 4 ? n : n - 4, t = ramp(s, 0.2 + n * 0.15, 2.4 + n * 0.2), X = 200 + e * lerp(230, 62 + q * 25, t), Y = 218 + (q % 2) * 26, a = 0.5 + 0.5 * Math.sin(now * 1.6 + n * 1.3); one(X, Y, AIDE, 7); wave(X, Y, Math.atan2(222 - Y, 200 - X), now + n * 0.3, AIDE, a * t, 3, 40, 0.42); }
    },
    tell({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.4, 6); chair(308, 222, 1.25); haze(308, 176, 60, 54, 0.9, HAMAN); haman(308, 178, 11); [0, 1, 2].forEach((n) => { const x = lerp(20, 218 + n * 20, t), y = 216 + n * 17; one(x, y, AIDE, 7); wave(x, y, Math.atan2(178 - y, 308 - x), now + n * 0.3, AIDE, t, 3, 70, 0.32); }); // 他们说的那个人：青绿的光里，露出犹大人的蓝白
      g.save(); g.beginPath(); g.rect(36, 38, 148, 142); g.clip(); night(136, 0.3); gate(110, 148, 0.66); g.fillStyle = '#1c2650'; g.fillRect(36, 148, 148, 40); box(84, 164, 52, 12, '#4b578a', GOLD, 1, 1); haze(110, 146, 60, 50, 1.1, MORD); mord(110, 146, 15); one(110, 146, JEW, 8 * k + 0.1, k); if (k > 0) ring(110, 146, 15, MORD, k, 2); g.restore(); g.beginPath(); g.rect(36, 38, 148, 142); ink(GOLD, 1, 1.6); for (const [x, y, r] of [[196, 186, 4], [206, 196, 3], [214, 204, 2.2]]) { ell(x, y, r, r); fill(`rgba(${GOLD},0.8)`); }
    },
    fury({ now, s }) {
      night(196, 0.1); gate(330, 206, 0.8); g.fillStyle = '#1c2650'; g.fillRect(L, 206, R - L, 400); const t = ramp(s, 0.4, 4.4), x = 142, y = 150; haze(330, 224, 40, 40, 1, MORD); mord(330, 222, 9); gloom(x, y, lerp(70, 190, t), lerp(60, 150, t), t); for (let n = 0; n < 11; n++) { const p = [], r0 = lerp(36, 52 + n * 6, t); for (let m = 0; m <= 26; m++) { const q = now * (0.8 + (n % 3) * 0.3) * (n % 2 ? 1 : -1) + n * 2 + m * 0.11, r = r0 * (1 + 0.1 * Math.sin(m * 0.7 + n + now * 3)); p.push([x + Math.cos(q) * r, y + Math.sin(q) * r * 0.86]); } path(p); ink(n % 3 ? '214,50,54' : '70,10,20', 0.85 * t, n % 2 ? 2 : 4); } const r = lerp(16, 34, t), G = g.createRadialGradient(x, y, 2, x, y, r); G.addColorStop(0, 'rgb(255,150,120)'); G.addColorStop(1, 'rgb(176,28,40)'); ell(x, y, r, r); fill(G); ink('255,140,120', 1, 2); wave(x + 30, y + 10, 0.36, now, HAMAN, t, 5, 130, 0.24); // 一团黑红的旋风，冲着那一点不低头的光
    },
    all({ now, s }) {
      night(116, 0.1); const t = ramp(s, 1.4, 7); land(now, { shade: t }); haze(200, 150, 50, 30, 1, MORD); mord(200, 152, 8); ring(200, 152, 15, HAMAN, 1, 2); gloom(200, 90, lerp(60, 300, t), lerp(40, 120, t), 0.7); for (let n = 0; n < 6; n++) { const u = t * (1.15 - n * 0.16); if (u > 0) { ell(200, 60 + 110 * u, 300 * u, 120 * u); ink(HAMAN, 0.55 * (1 - n * 0.12), 1.8); } } haman(200, 60, 12); // 先只圈着他一个，再圈到全国每一点蓝白的光
    },
    pur({ now, s }) {
      hall({ FY: 200, cols: COLS }); const t = ramp(s, 0.6, 7.6), N = Math.floor(t * 342); haze(200, 110, 170, 100, 0.8); calendar(200, 108, 1.3, { upto: N, mark: s > 7.5 ? [12, 13] : [Math.min(12, 1 + Math.floor(N / 30)), 1 + (N % 30)], now }); table(200, 250, 170, 34); haman(58, 226, 11); haze(58, 226, 44, 38, 0.9, HAMAN); one(342, 224, AIDE, 8); const c = (s * 0.9) % 1, end = s > 7.6; [-1, 0, 1].forEach((e) => { const h = end ? 0 : Math.abs(Math.sin((c + e * 0.12) * Math.PI)) * 40; lot(200 + e * 34, 206 - h, 1.05, end ? e * 0.2 : s * 5 + e * 2); });
    },
    scattered({ now, s }) {
      night(112, 0.1); const k = ramp(s, 1.4, 5); land(now, { only: k, lit: 0.6 + 0.4 * k }); box(104, 20, 192, 84, '#232d56', GOLD, 1, 1.5); S.crenels(105, 296, 20, GOLD, 13); throne(160, 104, 0.62); king(160, seatY(104, 0.62), 8); haman(244, 82, 9); haze(244, 82, 40, 34, 0.9, HAMAN); wave(236, 80, Math.PI, now, HAMAN, 1, 4, 64, 0.4); let m = 0; for (const [x, y, j, z] of [...PEOPLE].filter((q) => q[2] && q[0] > 20 && q[0] < 380)) { const a = ramp(s, 1 + m * 0.28, 1.8 + m * 0.28); m++; if (a <= 0) continue; g.setLineDash([3, 5]); seg(244, 98, lerp(244, x + 12 * z, a), lerp(98, y, a), HAMAN, 0.6, 1.2); g.setLineDash([]); }
    },
    silver({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.4, 5.6); seg(200, 226, 200, 70, '255,226,158', 1, 4); box(176, 224, 48, 6, '#a87c34', '255,226,158', 1, 1.1); const r = lerp(0.14, -0.1, t); at(200, 74, r, () => { seg(-92, 0, 92, 0, '255,226,158', 1, 4); ell(0, 0, 5, 5); fill('#a87c34'); ink('255,226,158', 1, 1.2); }); const X = Math.cos(r) * 92, Y = Math.sin(r) * 92; for (const e of [-1, 1]) { const x = 200 + e * X, y = 74 + e * Y; for (const q of [-28, 0, 28]) seg(x, y, x + q, y + 78, GOLD, 0.9, 1); shape([[x - 34, y + 78], [x, y + 98, x + 34, y + 78]]); g.closePath(); fill('#a87c34'); ink('255,226,158', 1, 1.3); if (e < 0) for (let n = 0; n < 12 * t; n++) { const w = n < 5 ? n : n < 9 ? n - 5 : n - 9, row = n < 5 ? 0 : n < 9 ? 1 : 2; ingot(x + (w - (4 - row) / 2) * 12, y + 78 - row * 7, 0.56); } else { shape([[x - 20, y + 77], [x - 25, y + 64, x - 14, y + 62], [x - 4, y + 54, x + 10, y + 57], [x + 24, y + 62, x + 24, y + 70], [x + 20, y + 78, x + 8, y + 79]]); g.closePath(); fill('#4b578a'); ink(PALE, 1, 1.4); shape([[x + 20, y + 62], [x + 22, y + 48, x + 11, y + 48], [x + 4, y + 49, x - 8, y + 56]]); ink(PALE, 1, 5); shape([[x + 20, y + 62], [x + 22, y + 48, x + 11, y + 48], [x + 4, y + 49, x - 8, y + 56]]); ink('75,87,138', 1, 2.4); } } // 左盘的银子一锭锭加上去，压过石头的砝码（趴着的水鸟，两河一带的样子）
      for (let n = 0; n < 40 * t; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, row = m < 8 ? 0 : m < 14 ? 1 : 2, w = row === 0 ? m : row === 1 ? m - 7.5 : m - 13; ingot(200 + e * (52 + w * 21), 276 - row * 12, 0.95); } haze(56, 206, 40, 36, 0.8, HAMAN); haman(56, 206, 10); king(344, 208, 9.5);
    },
    ring({ now, s }) {
      hall({ cols: [-360, -250, -140, -30, 430, 540, 650, 760] }); throne(94, 224, 1.1); king(94, seatY(224, 1.1), 11); haze(320, 170, 80, 74, 1, HAMAN); haman(320, 172, 13); const f = (q) => [lerp(130, 268, q), 158 - Math.sin(q * Math.PI) * 46], t = ramp(s, 1, 4.6); for (let q = 0.03; q < t; q += 0.07) { ell(...f(q), 2, 2); fill(`rgba(${GOLD},0.8)`); } signet(f(t)[0], f(t)[1] + 6, 1.35, 0); S.rings(320, 172, ramp(s, 4.6, 6), now, HAMAN, 3, 22); crowd(14, -60, 460, 256, 282, LORD, 0.8, 4, 70, now);
    },
    given({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.6, 5); king(84, 118, 11); wave(94, 120, 0.2, now, AHAS, 1, 4, 100, 0.4); gloom(300, 160, 130, 110, 0.75 * t); haman(306, 118, 13); signet(346, 112, 0.7, 0); for (let n = 0; n < 16; n++) ingot(262 + (n % 8) * 22 - 40, 278 - Math.floor(n / 8) * 13, 0.95); // 一整群蓝白的光，从王这边移到哈曼的影子底下
      for (let n = 0; n < 26; n++) { const u = ramp(t, RND[n] * 0.3, 0.6 + RND[n] * 0.4), r = Math.sqrt((n + 0.5) / 26) * 54; one(lerp(110, 296, u) + Math.cos(n * 2.4) * r * 1.2, 206 + Math.sin(n * 2.4) * r * 0.52,  JEW, 2.8 + RND[n + 120] * 3.2); } g.setLineDash([6, 5]); ell(lerp(110, 296, t), 206, 76, 36); ink(HAMAN, 0.95 * t, 2); g.setLineDash([]);
    },
    scribes({ now, s }) {
      hall({ FY: 186, cols: COLS }); haze(200, 74, 60, 50, 1, HAMAN); haman(200, 74, 12); for (let n = 0; n < 6; n++) { const X = 122 + (n % 3) * 134, Y = n < 3 ? 176 : 242; for (let m = 0; m < 15; m++) { const q = (now * 0.06 + m / 15) % 1, u = lerp(200, X, q ** 0.8), v = lerp(88, Y - 9, q); ell(u, v, 1.7, 1.7); fill(`rgba(${HAMAN},${0.95 * Math.min(1, q * 8) * ramp(s, 0.2, 1.6)})`); } } const t = ramp(s, 0.6, 7); for (let n = 0; n < 6; n++) { const x = 66 + (n % 3) * 134, y = n < 3 ? 170 : 236; box(x - 46, y + 20, 92, 6, '#6a4a2e', GOLD, 1, 1.1); if (n % 3 === 1) S.tablet(x, y - 2, 0.62, { frac: t, rows: 5, seed: n }); else scroll(x, y, 72, 36, { t, rows: 3, kind: n % 3 === 0 ? 0 : 2 }); one(x + 56, y + 6, LORD, 6.4); S.reed(x + lerp(24, -14, (t * 3) % 1), y - 4 + Math.floor(t * 2.99) * 8, 0.36); }
    },
    seal({ now, s }) {
      hall({ FY: 210, cols: COLS }); const t = ramp(s, 1.4, 2.4) - ramp(s, 3.2, 4.8), done = s > 2.3; haze(200, 170, 180, 100, 0.8); at(200, 192, 0, () => { box(-120, -26, 240, 52, '#c9ac7c', '255,236,196', 1, 1.8); for (const e of [-120, 120]) { ell(e, 0, 13, 27); fill('#a0804e'); ink('255,236,196', 1, 1.6); ell(e, 0, 7, 15); ink('110,78,44', 0.8, 1.1); } for (const e of [-3, 3]) seg(e, -26, e, 26, RED, 1, 3); }); shape([[170, 184], [178, 162, 204, 165], [234, 166, 231, 194], [230, 220, 202, 219], [166, 222, 170, 184]]); g.closePath(); fill('#8a7356'); ink('255,206,150', 1, 2); if (done) { ell(200, 192, 21, 18); fill('#5e4c38'); ink('255,226,158', 1, 1.6); S.star8(200, 192, 13); } signet(200, lerp(76, 146, t), 1.7, Math.PI); haze(286, lerp(64, 118, t), 50, 44, 0.9, HAMAN); haman(286, lerp(64, 118, t), 12); king(92, 76, 9); // 印是王的，按印的是哈曼
    },
    oneday({ now, s }) {
      night(150, 0.05); const t = ramp(s, 0.6, 3.6), k = ramp(s, 3.4, 7); g.fillStyle = '#1c2650'; g.fillRect(L, 206, R - L, 400); for (const [x, w, h] of [[52, 62, 46], [200, 70, 50], [344, 62, 46], [-70, 62, 44], [470, 62, 48]]) house(x, 208, w, h, 1 - 0.6 * k, '#33406e'); calendar(200, 72, 1.12, { upto: 342 * t, mark: t > 0.98 ? [12, 13] : null, now }); // 板上那一天红了；底下是老的、少的、小的，还有他们的家当
      [[40, 6.6], [62, 5.2], [76, 3], [180, 7], [204, 6], [222, 3.4], [234, 2.4], [326, 6.4], [350, 5.6], [368, 3], [-70, 6], [-50, 3], [470, 6], [490, 3]].forEach(([x, r], n) => one(x, 232 + (n % 3) * 4, JEW, r * 1.15)); for (const [x, h] of [[104, 26], [276, 30], [398, 24]]) K.jar(x, 256, h, 1); box(120, 240, 30, 16, '#6a4a2e', GOLD, 1, 1.1); box(290, 242, 28, 14, '#6a4a2e', GOLD, 1, 1.1); if (k > 0) { const q = g.createLinearGradient(0, 130, 0, 290); q.addColorStop(0, `rgba(190,30,44,${0.6 * k})`); q.addColorStop(1, `rgba(120,14,30,${0.2 * k})`); g.fillStyle = q; g.fillRect(L, 142, R - L, 158 * k); [[40, 232, 11], [62, 236, 9], [76, 240, 7], [180, 232, 11], [204, 236, 10], [222, 240, 7], [234, 232, 6], [326, 236, 11], [350, 240, 10], [368, 232, 7]].forEach(([x, y, r]) => ring(x, y, r, HAMAN, 0.95 * k, 1.6)); }
    },
    posted({ now, s }) {
      night(176, 0.4); town(178, L, 40, 0.9, 0.6, 24); town(178, 366, R, 0.9, 0.6, 62); box(50, 86, 300, 124, '#584448', '236,206,166', 1, 1.4); S.crenels(51, 350, 86, GOLD, 14); for (let v = 98; v < 210; v += 9) seg(50, v, 350, v, '236,206,166', 0.2, 0.6); box(286, 140, 44, 70, '#0a0f20', GOLD, 1, 1.5); const t = ramp(s, 0.4, 3); haze(164, 146, 110, 70, 0.7 * t); at(0, lerp(-60, 0, t), 0, () => { scroll(164, 146, 160, 82, { rows: 6 }); S.bulla(164, 192, 1.1); }); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, u = ramp(s, 1 + RND[n] * 1.5, 3.6 + RND[n] * 2), x = 170 + (RND[n + 30] - 0.5) * 250; one(lerp(x + e * 240, x, u), 226 + RND[n + 60] * 52, n % 6 === 2 ? JEW : FOLK, 4.6); }
    },
    riders({ now, s }) {
      night(150, 0.5); gate(200, 176, 0.86); g.fillStyle = '#3a3a58'; g.fillRect(L, 176, R - L, 400); for (const e of [-1, 0, 1]) { shape([[200, 176], [200 + e * 60, 214, 200 + e * 330, e ? 262 : 330]]); ink('206,180,140', 0.35, 22); } const t = ramp(s, 0, 6.6); [[-1, 226, 0.85, 0], [1, 244, 1, 0.1], [-1, 276, 1.1, 0.26], [1, 290, 1.2, 0.4]].forEach(([d, y, k, o]) => { const u = cl(t * 1.3 - o), x = 200 + d * lerp(0, 118, u); if (u <= 0) return; dust(x, y, k, now, d); courier(x, y, k * lerp(0.6, 1, u), now, d); });
    },
    drink({ now, s }) {
      sky(0.6); dawn(0.15); const t = ramp(s, 0.6, 3); box(56, -20, 288, 142, '#1c2750', GOLD, 1, 1.6); box(48, -30, 304, 11, '#6a4a2e', GOLD, 1, 1.2); for (const x of [68, 332]) S.column(x, -18, 122, 0.8); couch(126, 118, 0.84, 'gold', 'purple'); couch(274, 118, 0.84, 'gold', 'red', -1); king(130, 80, 8.5); haze(270, 80, 44, 40, 0.8, HAMAN); haman(270, 80, 9.5); table(200, 118, 50, 26); cup(4, 200, 92, 0.8); cup(1, 156, 74 + Math.sin(now * 1.3) * 3, 0.6); cup(1, 244, 74 + Math.sin(now * 1.3 + 1) * 3, 0.6); g.fillStyle = '#232d56'; g.fillRect(L, 122, R - L, 14); seg(L, 122, R, 122, GOLD, 1, 1.4); // 楼上两个人对坐喝酒；底下的城，光点四处乱撞
      g.fillStyle = '#141b38'; g.fillRect(L, 136, R - L, 400); town(196, L, R, 0.95, 0.9, 130); for (let n = 0; n < 60; n++) { const a = RND[n] * TAU, w = 1.2 + RND[n + 9] * 1.8, r = 10 + 24 * RND[n + 70] * t, x = lerp(-120, 520, (n * 0.618) % 1) + Math.cos(now * w * (n % 2 ? 1 : -1) + a) * r, y = 240 + (RND[n + 130] - 0.5) * 62 + Math.sin(now * w * 1.3 + a) * r * 0.4, c = n % 4 ? FOLK : JEW; one(x, y, c, 4.2); if (n % 5 === 0) { const q = (now * 0.7 + n) % 1; ring(x, y, 7 + q * 15, c, 0.7 * (1 - q) * t, 1.2); } }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
