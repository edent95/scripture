// 《以斯拉记》第 7 章故事版的画面：巴比伦灯下抄写律法的文士，拿着王的诏书和一卷律法动身。
// 光：以斯拉 = 金；祭司、利未人 = 暖白；众人 = 蓝白；亚达薛西 = 紫红加金额带；波斯官 = 橙褐。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ARTAX, EZRA, OFF, PRIEST, STONE, WARM, WOOD, rnd } from './ezra-1.js';
import { court6 } from './ezra-6.js';

export const BEATS = [
  { at: '数到大祭司亚伦', set: 'line', dur: 8, p: {} },
  { at: '是个精通摩西律法书的文士', set: 'scribe', dur: 7.5, p: {} },
  { at: '五月初一到了耶路撒冷', set: 'journey', dur: 8, p: {} },
  { at: '定下了心', set: 'heart', dur: 8, p: {} },
  { at: '凡是甘心愿意', set: 'free', dur: 7.5, p: {} },
  { at: '王和七个谋士献的金银', set: 'gifts', dur: 8, p: {} },
  { at: '要拿去买公牛', set: 'buy', dur: 7.5, p: {} },
  { at: '盐不限量', set: 'store', dur: 8, p: {} },
  { at: '不可向他们征收', set: 'toll', dur: 7.5, p: {} },
  { at: '要立官长和审判官', set: 'judge', dur: 8, p: {} },
  { at: '要照判决办', set: 'sentence', dur: 8, p: {} },
  { at: '要使耶路撒冷的殿荣美', set: 'praise', dur: 7.5, p: {} },
  { at: '招聚了首领', set: 'gather', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = court6(K), { altar, babylon, box, bowl, camel, caravan, crate, curve, deed, fade, folk, grace, grain, haze, house, jeru, kingOf, one, ox, pen, plain, quad, road, room, route, scroll, shape, sheep, smoke, spray, steps, throne, way, yard } = S;
  /** 银条一堆 */
  const bars = (x, y, n, gold = 0) => { for (let m = 0; m < n; m++) { const r = m < 4 ? 0 : m < 7 ? 1 : m < 9 ? 2 : 3, i = m - [0, 4, 7, 9][r], u = x + (i - (3 - r) / 2) * 16 + (rnd(m + 3) - 0.5) * 4, v = y - r * 7, w = 8 + rnd(m + 8) * 2.4; shape([[u - w, v - 1], [u - w * 0.9, v - 7 - rnd(m) * 2, u - 1, v - 8], [u + w * 0.8, v - 8 + rnd(m + 5) * 2, u + w, v - 2], [u + w * 0.6, v + 1, u - w, v - 1]]); g.closePath(); fill(gold ? '#d8a748' : '#a9b5d6'); ink(gold ? '255,246,214' : '240,246,255', 1, 1); seg(u - 4, v - 5, u + 2, v - 6, '255,255,255', 0.6, 1); } };
  return {
    line({ now, s }) {
      plain(120, 0.25); const f = curve([300, 134], [30, 160], [420, 210], [150, 262]); road(f, 5, 30); altar(318, 126, 0.42, now, { fire: 1 }); smoke(318, 100, 70, now, 1); const N = 17, t = cl(s / 6.6); for (let n = 0; n < N; n++) { const q = Math.pow(n / (N - 1), 1.25), [x, y] = f(q), a = cl(t * N * 1.1 - n); one(x, y, n === N - 1 ? EZRA : PRIEST, n === N - 1 ? 10 : lerp(2.6, 6.6, q), 0.14 + 0.86 * a); } // 从亚伦的坛那头，一代一代的灯接到以斯拉
    },
    scribe({ now, s }) {
      room(228); { box(276, 32, 104, 9, '#7a5638', WOOD, 1, 1.2); box(276, 104, 104, 6, '#46507a', STONE, 1, 1); box(288, 41, 80, 63, '#111a34', STONE, 0.9, 1.2); g.save(); g.beginPath(); g.rect(290, 42, 76, 62); g.clip(); g.fillStyle = '#111a34'; g.fillRect(290, 42, 76, 62); babylon(330, 102, 0.3, now, { open: 0, lit: 1 }); g.restore(); } haze(170, 140, 210, 110, 0.6); scroll(156, 128, 214, 128, { t: 0, rows: 5 }); const n = 5, per = 11, t = cl((s - 0.2) / 6.6), i = Math.floor(Math.min(n - 0.001, t * n)), q = t * n - i; for (let r = 0; r < n; r++) for (let m = 0; m < per; m++) if (r * per + m < t * n * per && rnd(r * 23 + m + 2) > 0.14) S.glyph(246 - m * 17, 82 + r * 23, 0.84, Math.floor(rnd(r * 13 + m + 4) * 7)); pen(lerp(256, 64, cl(q)), 90 + i * 23, 1.15); S.lamp(300, 224, 1.5, now, 1); one(200, 246, EZRA, 10);
    },
    journey({ now, s }) {
      const t = cl(s / 7); route(now, { t, c: EZRA, lit: 1 }); const [x, y] = way(t); haze(x, y, 30, 24, 0.9); one(x, y - 3, EZRA, 7); for (let n = 1; n < 8; n++) { const [u, v] = way(Math.max(0, t - n * 0.022)); one(u, v - 2, LAMP, 2.8); } { const m = Math.min(3.5, t * 3.5), ph = 1 - Math.abs(((m % 1) - 0.5) * 2), X = lerp(326, 214, t), Y = lerp(60, 26, Math.sin(Math.PI * t)); g.save(); g.beginPath(); g.arc(X, Y, 14, 0, TAU); g.clip(); ell(X, Y, 14, 14); fill('#f1e2b8'); ell(X + ((m % 1) < 0.5 ? -1 : 1) * 29 * ph, Y, 14.6, 14.6); fill('#13203f'); g.restore(); haze(X, Y, 34, 30, 0.6 * ph, '240,226,184'); } // 四个月：月亮圆了四回
    },
    heart({ now, s }) {
      plain(196, 0.2); const t = ramp(s, 0.2, 2.6), u = ramp(s, 3, 6.6); scroll(200, 92, 230, 96, { t: 1, rows: 5 }); haze(200, 100, 180, 90, 0.7); for (let n = 0; n < 40; n++) { const q = (now * 0.3 + rnd(n)) % 1, x0 = 100 + rnd(n + 50) * 200; ell(lerp(x0, 200, q), lerp(132, 212, q * q), 1.8, 1.8); fill(`rgba(255,226,160,${t * Math.sin(Math.PI * q)})`); } one(200, 218, EZRA, 8 + 4 * t); haze(200, 218, 60, 40, t, WARM); // 字先进到自己心里，再传给别人
      for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, d = 40 + rnd(n) * 150, a = cl(u * 1.7 - d / 260); one(200 + e * d, 240 + rnd(n + 30) * 36, a > 0.5 ? '255,232,186' : LAMP, 3.4 + a * 1.4, 0.3 + 0.7 * a); }
    },
    free({ now, s }) {
      plain(130, 0.3); babylon(70, 140, 0.62, now, { open: 1, lit: 1 }); deed(312, 68, 130, 74, { t: 1, rows: 4, seals: 1 }); const f = curve([92, 150], [130, 210], [240, 220], [480, 262]); road(f, 12, 30); [[30, 220], [84, 244], [150, 262], [-40, 236], [230, 178], [292, 184]].forEach(([x, y], n) => { house(x, y, 40, 28, 1); for (let m = 0; m < 3; m++) { const q = ramp(s, 0.5 + n * 0.4 + m * 0.4, 3.6 + n * 0.4 + m * 0.4), [u, v] = f(0.52 + m * 0.07 + n * 0.02); if (q > 0) one(lerp(x, u, q), lerp(y - 6, v, q), LAMP, 4.4); } }); one(...f(0.86), EZRA, 9);
    },
    gifts({ now, s }) {
      S.hall({ cols: [-360, -250, -140, -30, 20, 380, 430, 540, 650, 760] }); throne(84, 214, 1); kingOf(84, S.seatY(214, 1), ARTAX, 10); for (let n = 0; n < 7; n++) one(146 + n * 25, 194 - (n % 2) * 8, OFF, 6.4); const t = cl((s - 0.4) / 5.6) * 8; S.table(214, 270, 170, 26); bars(170, 243, Math.min(10, t * 1.3)); bars(250, 243, Math.min(10, Math.max(0, t * 1.5 - 2)), 1); for (let n = 0; n < 7; n++) { const q = cl(t - n), x0 = 146 + n * 25; if (q > 0 && q < 1) { quad([[-7, 0], [-5, -6], [5, -6], [7, 0]].map(([u, v]) => [lerp(x0, n % 2 ? 250 : 170, q) + u, lerp(196, 232, q) - Math.sin(Math.PI * q) * 34 + v]), n % 2 ? '#d8a748' : '#a9b5d6', '255,250,230', 1, 1); } } one(344, 244, EZRA, 10); scroll(344, 206, 40, 30, { t: 1, rows: 2 });
    },
    buy({ now, s }) {
      plain(140, 0.4); yard(now, { x: 300, gy: 176, k: 0.86, ax: 268, ay: 214, ak: 0.6, fire: ramp(s, 3, 5) }); const t = cl(s / 6); for (let n = 0; n < 3; n++) ox(lerp(-150, 60, t) + n * 58, 244, 0.86, t < 1 ? now * 4 + n : 0); for (let n = 0; n < 7; n++) sheep(lerp(-260, 30, t) + n * 27, 272 - (n % 2) * 5, 0.7, t < 1 ? now * 4 + n : 0, 0); one(lerp(20, 246, t), 238, EZRA, 9); for (let n = 0; n < 5; n++) one(300 + n * 18, 226 + (n % 2) * 6, PRIEST, 4.6);
    },
    store({ now, s }) {
      room(214); const a = (n) => ramp(s, 0.2 + n * 0.9, 1.4 + n * 0.9); fade(a(0), () => bars(58, 226, 10)); fade(a(1), () => { for (let n = 0; n < 5; n++) grain(112 + (n % 3) * 26 + (n > 2 ? 13 : 0), 226 - (n > 2 ? 20 : 0), 0.86); }); fade(a(2), () => { for (let n = 0; n < 3; n++) K.jar(196 + n * 20, 227, 34, 1); }); fade(a(3), () => { for (let n = 0; n < 3; n++) K.jar(258 + n * 17, 227, 25, 1); }); const u = ramp(s, 3.4, 7); { const h = 22 + u * 78, w = 26 + u * 44; shape([[346 - w, 228], [346 - w * 0.7, 228 - h * 0.34, 346 - w * 0.42, 228 - h * 0.72], [346 - w * 0.2, 228 - h, 346, 228 - h], [346 + w * 0.26, 228 - h * 0.98, 346 + w * 0.46, 228 - h * 0.66], [346 + w * 0.76, 228 - h * 0.28, 346 + w, 228]]); } g.closePath(); fill('#dfe5f4'); ink('255,255,255', 1, 1.2); for (let n = 0; n < 26; n++) { const v = rnd(n) * u; ell(346 + (rnd(n + 9) - 0.5) * 70 * (1 - v), 224 - v * 74, 1, 1); fill('#8e9ac0'); } for (let n = 0; n < 12; n++) { const q = (now * 0.7 + n / 12) % 1; if (u < 0.98) { ell(346 + (rnd(n) - 0.5) * 12, lerp(60, 200 - u * 90, q), 1.5, 2); fill('rgba(240,246,255,0.9)'); } } box(L, 228, R - L, 7, '#6a4a34', WOOD, 1, 1.2); one(60, 256, OFF, 8); one(110, 260, OFF, 6); one(210, 256, EZRA, 10); deed(200, 72, 120, 62, { t: 1, rows: 4, seals: 1 }); haze(200, 200, 230, 80, 0.4); // 样样有限，只有盐一直倒
    },
    toll({ now, s }) {
      plain(170, 0.3); road((q) => [lerp(L - 20, R + 20, q), 262], 34, 34); for (const [x, w] of [[L, 200 - L], [300, R - 300]]) { box(x, 150, w, 84, '#2c3557', STONE, 1, 1.3); for (let v = 162; v < 232; v += 12) seg(x, v, x + w, v, STONE, 0.22, 0.8); for (let u = 0; u < w - 12; u += 22) box((x < 200 ? 186 : 302) + (x < 200 ? -u : u), 141, 13, 10, '#2c3557', STONE, 1, 1); } for (const x of [190, 288]) box(x, 116, 26, 122, '#46507a', STONE, 1, 1.4); box(184, 104, 136, 16, '#7a5638', WOOD, 1, 1.4); box(216, 120, 72, 118, '#0f1530', STONE, 0.8, 1); g.save(); g.beginPath(); g.rect(216, 120, 72, 118); g.clip(); jeru(250, 226, 0.36, now, { homes: 1, wall: 0, temple: 1 }); g.restore();
      S.table(104, 244, 84, 24); bowl(118, 220, 30, 'gold'); one(150, 206, OFF, 8); for (let n = 0; n < 9; n++) { const q = (now * 0.075 + n / 9) % 1, u = cl(q * 1.5), v = cl((q - 0.667) * 3); one(lerp(-60, 250, u), lerp(264 + (n % 2) * 8, 206, v), PRIEST, lerp(5.6, 2.4, v), q > 0.96 ? (1 - q) * 25 : 1); } const u = ramp(s, 0.4, 2.6); for (let n = 0; n < 4; n++) one(lerp(-60, 76 - n * 26, u), 244 + (n % 2) * 4, LAMP, 5); for (let n = 0; n < 7; n++) { const q = ramp(s, 2.6 + n * 0.45, 3.5 + n * 0.45); if (q > 0) { ell(lerp(78, 110 + (n % 4) * 5, q), lerp(238, 206 - Math.floor(n / 4) * 3, q) - Math.sin(Math.PI * q) * 16, 4.4, 2.8); fill('#c3cde6'); ink('255,255,255', 1, 0.7); } } // 别人在关口放下银子；殿里做事的人直接过去
    },
    judge({ now, s }) {
      plain(140, 0.35); const P = [[74, 214], [200, 196], [326, 214], [130, 262], [270, 262]]; P.forEach(([x, y], n) => { const a = ramp(s, 0.3 + n * 0.5, 1.4 + n * 0.5); box(x - 17, y - 8, 34, 8, '#59648a', STONE, 1, 1.1); haze(x, y - 6, 56, 36, 0.8 * a, WARM); one(x, y - 14, '255,224,150', 7.4, a); for (let m = 0; m < 9; m++) { const q = m * 2.39996 + n, r = 12 + Math.sqrt(m) * 10; one(x + Math.cos(q) * r * 1.3, y + 11 + Math.abs(Math.sin(q)) * r * 0.4, LAMP, 3.6, 0.35 + 0.65 * ramp(s, 1.6 + n * 0.5 + m * 0.14, 2.6 + n * 0.5 + m * 0.14)); } }); scroll(200, 84, 132, 66, { t: 1, rows: 4 }); one(200, 138, EZRA, 10); P.forEach(([x, y], n) => { for (let m = 0; m < 9; m++) { const q = (now * 0.22 + m / 9) % 1; ell(lerp(200, x, q) + (rnd(m + n * 9) - 0.5) * 70 * Math.sin(Math.PI * q), lerp(142, y - 18, q) + (rnd(m + n * 9 + 60) - 0.5) * 34 * Math.sin(Math.PI * q), 1.6, 1.6); fill(`rgba(255,226,160,${ramp(s, 0.2 + n * 0.5, 1 + n * 0.5) * Math.sin(Math.PI * q)})`); } });
    },
    sentence({ now, s }) {
      plain(166); deed(136, 62, 118, 62, { t: 1, rows: 4, seals: 1 }); scroll(268, 62, 118, 62, { t: 1, rows: 4 }); const a = (n) => ramp(s, 0.6 + n * 1.3, 1.8 + n * 1.3); { const q = a(0); one(56, 214, LAMP, 8, 1 - q); ell(56, 214, 8, 8); ink('150,160,190', q, 1.4); } // 熄灭；赶出去；家产搬空；关起来
      { const q = a(1); road(curve([112, 236], [140, 210], [160, 190], [196, 168]), 18, 3); one(lerp(116, 182, q), lerp(230, 176, q), LAMP, lerp(6, 2.6, q)); } { const q = a(2); box(214, 184, 62, 46, '#364060', STONE, 1, 1.3); box(236, 200, 20, 30, '#0c0f22', '236,206,166', 1, 1); one(222, 246, LAMP, 5.6); K.jar(lerp(246, 266, q), lerp(228, 262, q), 20, 1); S.bale(lerp(246, 288, q), lerp(228, 264, q), 20, 14); bowl(lerp(246, 306, q), lerp(228, 262, q), 16, 'gold'); } { const q = a(3); box(320, 172, 64, 62, '#2c3557', STONE, 1, 1.4); for (let n = 0; n < 4; n++) seg(320, 186 + n * 12, 384, 186 + n * 12, STONE, 0.3, 0.8); box(336, 190, 32, 44, '#0c0f22', '236,206,166', 1, 1); one(352, 218, LAMP, 5.4, 1 - 0.4 * q); g.save(); g.beginPath(); g.rect(336, 190, 32, 44 * q); g.clip(); for (let n = 0; n < 4; n++) box(336 + n * 8, 190, 8, 44, '#7a5638', WOOD, 1, 1); box(332, 206, 40, 6, '#5a3c26', WOOD, 1, 1); g.restore(); }
    },
    praise({ now, s }) {
      const t = ramp(s, 0.4, 5.4); plain(150, 0.2 + 0.5 * t); yard(now, { gy: 206, k: 1.3, ak: 0, lit: 0.2 + 0.8 * t }); haze(200, 120, 220, 140, 0.8 * t, WARM); grace(200, 190, t, now, 110); one(200, 246, EZRA, 11); for (let n = 0; n < 24; n++) { const q = (now * 0.2 + rnd(n)) % 1; ell(200 + (rnd(n + 9) - 0.5) * 60 * (1 + q), lerp(238, 120, q), 1.8, 1.8); fill(`rgba(255,230,170,${t * Math.sin(Math.PI * q)})`); }
    },
    gather({ now, s }) {
      plain(130, 0.35); babylon(200, 142, 0.7, now, { open: 1, lit: 1 }); const t = ramp(s, 0.3, 6); one(200, 232, EZRA, 11); haze(200, 236, 110, 50, 0.4 + 0.6 * t, WARM); for (let n = 0; n < 30; n++) { const a = n * 2.39996, r = 24 + Math.sqrt(n) * 15, q = cl(t * 1.7 - rnd(n) * 0.7), far = 250 + rnd(n + 5) * 160; one(200 + Math.cos(a) * lerp(far, r * 1.5, q), 240 + Math.sin(a) * lerp(40, r * 0.42, q), n < 10 ? '255,228,176' : LAMP, n < 10 ? 6 : 4.2); } void spray; void steps; void caravan; void crate; void camel; void folk; void jeru; void path; void at; void GOLD;
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
