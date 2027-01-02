// 《孝经》第 13 章的画面：教人行孝不用一家一家去讲，自己先做到，天下的父亲、哥哥、君主就都受到尊敬；这样的人像百姓的父母。没有情节，只画经文说的事。
// 君子（这里是在上位的人）= 嫩绿；天下的父亲 = 橙，哥哥 = 蓝，君主 = 紫，臣子 = 青；百姓、做儿女的、弟弟 = 蓝白。爱 = 弯过去的金线，敬 = 把对方罩住的金弧。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA } from './classic-of-filial-piety-kit.js';
import { LORD, MIN, RND, SHI, SIDE, WOODLINE, spread, tools } from './classic-of-filial-piety-8.js';

export const BEATS = [
  { at: '并不是一家一家上门去', set: 'doors', dur: 8, p: {} },
  { at: '自己先做到，别人自然', set: 'self', dur: 8, p: {} },
  { at: '天下做父亲的都受到尊敬', set: 'fathers', dur: 8, p: {} },
  { at: '天下做哥哥的都受到尊敬', set: 'brothers', dur: 8, p: {} },
  { at: '天下做君主的都受到尊敬', set: 'rulers', dur: 8, p: {} },
  { at: '是百姓的父母', set: 'parent', dur: 8, p: {} },
  { at: '如果不是有最高的德行', set: 'peak', dur: 8, p: {} },
  { at: '谁能这样顺应民心', set: 'river', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const FOLK = spread(1319, 150, 128, 260, 30, (x, y) => Math.abs(y - (196 + 20 * Math.sin(x * 0.012))) < 24);

const sets = (K) => {
  const { g, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, bez, tree, hut, hall, mat, plain, land, who, elders, flow, care, dome, low, room, dais, table, bowl, sheaf, steps, cloth } = T;
  const good = (x, y, r, now, gold = 0.9, a = 1) => who(x, y, r, now, { c: MIN, gold, a });

  return {
    doors({ s, now }) {
      const H = 104, go = cl((s - 0.3) / 7) * 4; sky(1); hills(H, L, R, 1); plain(H); moon(lerp(60, 330, cl(s / 7.4)), 40, 1);
      // 他挨家挨户去敲门、当面讲：走到这家，这家亮一下，刚走开就又暗了；一夜走不了几家，后面还有数不清的人家
      const P = [[56, 150], [120, 212], [186, 142], [256, 214], [326, 148]]; for (let x = L + 12, n = 0; x < R; x += 74, n++) for (const [y, z] of [[116, 0.4], [174, 0.62], [250, 0.8]]) { const X = x + (y === 174 ? 36 : 0) + RND[n + y] * 12; if (P.every(([a, b]) => Math.hypot(a - X, (b - y) * 1.3) > 52)) hut(X, y, z, 0.06); }
      const i = Math.min(3, Math.floor(go)), t = ease(cl((go - i) * 1.4)), at0 = (n) => [P[n][0] - 30, P[n][1] + 14]; for (let n = 0; n <= i; n++) { const [a, b] = at0(n), [c, d] = at0(n + 1), m = n < i ? 1 : t; for (let q = 0.06, u = 0; q < m; q += 0.09, u++) { ell(lerp(a, c, q) + (u % 2 ? 2.4 : -2.4), lerp(b, d, q) + 6, 2.6, 1.6); fill(`rgba(${PALE},0.75)`); } } P.forEach(([x, y], n) => { const q = n < go + 0.3 ? cl(1.2 - Math.abs(go - n) * 1.1) : 0; glow(x, y - 10, 60, 40, GOLD, 0.7 * q); hut(x, y + 4, 0.95, 0.06 + 0.94 * q); }); const [a, b] = at0(i), [c, d] = at0(i + 1); good(lerp(a, c, t), lerp(b, d, t), 7.6, now, 0.6, 0.9);
    },

    self({ s, now }) {
      const F = 196, a = ramp(s, 0.2, 2.4), b = ramp(s, 2.2, 6.6); land(F - 30, [], now);
      // 他不出门，就在自己家里好好敬爱父母；门开着，人人看得见，远近的人家一户一户自己亮起来，也这样做
      for (const [y, z, gap, o] of [[178, 0.62, 66, 0], [252, 0.86, 84, 30]]) for (let x = L + o; x < R; x += gap) { const d = Math.abs(x - 200), q = ramp(b * 1.5 - d * 0.0011, 0.05, 0.6); if (d < (y < 200 ? 118 : 0)) continue; if (y < 200) hut(x, y, z, q); glow(x, y - 4, 50, 28, GOLD, 0.45 * q); const Y = y < 200 ? y + 11 : y - 2; elders(x + 13 * z, Y, 5.6 * z, 0.4 + 0.6 * q); care(x - 15 * z, Y, x + 12 * z, Y - 1, q, now, 14 * z, 2, 1, 1.1); who(x - 16 * z, Y, 5.6 * z, now, { a: 0.5 + 0.5 * q, gold: q }); }
      room(now, { F: F - 4, w: 88, h: 108, win: false, warm: 0.5 }); glow(200, F - 26, 130, 70, GOLD, 0.6 * a); dais(224, F - 20, 36, 1, 16); mat(224, F - 24, 28); elders(224, F - 37, 9.6, 1, 2.9); glow(224, F - 34, 74, 24, GOLD, 0.95 * a); care(150, F - 2, 220, F - 40, a, now, 24, 3, 1, 1.8); low(150, F + 14, a, 22); good(150, F, 10, now);
    },

    fathers({ s, now }) {
      land(124, [], now);
      // 家家户户，做父亲的都坐在上座，儿女在面前行礼
      for (const [y, h, gap, o, z] of [[168, 40, 100, 0, 0.8], [246, 56, 124, 38, 1]]) for (let n = -7; n <= 7; n++) { const x = 200 + n * gap + (o ? gap / 2 : 0); if (x < L || x > R) continue; const q = ramp(s, 0.3 + Math.abs(x - 200) * 0.011 + (o ? 0.8 : 0), 2.2 + Math.abs(x - 200) * 0.011 + (o ? 0.8 : 0)), w = 42 * z; g.save(); g.beginPath(); g.rect(x - gap / 2, y - 100, gap, 118); g.clip(); room(now, { X: x, F: y, w, h, win: false, warm: 0.12 + 0.45 * q, top: WOODLINE }); g.restore(); dais(x + 12 * z, y - 10 * z, 17 * z, 1, 10 * z); light(x + 12 * z, y - 19 * z, 7.2 * z, ORA, 0.45 + 0.55 * q); dome(x + 12 * z, y - 19 * z, q, 14 * z); who(x - 24 * z, y + 1, 5.2 * z, now, { a: 0.5 + 0.5 * q, gold: q }); low(x - 24 * z, y + 10 * z, q, 12 * z); }
    },

    brothers({ s, now }) {
      const H = 118; land(H, SIDE.map(([x, z]) => [x, z * 0.8]), now); for (const [x, z] of [[40, 0.9], [360, 1]]) tree(x, H + 6, z, now);
      // 路上、田边、饭桌前，做弟弟的都让哥哥走在前面、先吃、先坐
      const pair = (x, y, z, q, kind) => { if (kind === 0) { steps(x - 40 * z, x + 20 * z, y + 13 * z, 0.75 * z, GOLD, 0.7 * q); who(x + 24 * z, y, 8.4 * z, now, { c: SHI, a: 0.5 + 0.5 * q, gold: 0.4 }); dome(x + 24 * z, y, q, 18 * z); who(x - 20 * z, y + 3 * z, 5.8 * z, now, { a: 0.5 + 0.5 * q, gold: q }); flow(bez(x - 18 * z, y - 4, x, y - 26 * z, x + 18 * z, y - 7 * z, 18), q, now, 0.85, 1.2); }
        if (kind === 1) { table(x, y + 16 * z, 40 * z, 9 * z); bowl(lerp(x - 8 * z, x + 10 * z, q), y + 7 * z, 5.6 * z, now, 1); who(x + 32 * z, y, 8.4 * z, now, { c: SHI, a: 0.5 + 0.5 * q, gold: 0.4 }); dome(x + 32 * z, y, q, 18 * z); who(x - 30 * z, y + 3 * z, 5.8 * z, now, { a: 0.5 + 0.5 * q, gold: q }); flow(bez(x - 26 * z, y - 4, x, y - 28 * z, x + 26 * z, y - 7 * z, 18), q, now, 0.85, 1.2); }
        if (kind === 2) { mat(x + 24 * z, y + 11 * z, 18 * z); who(x + 24 * z, y, 8.4 * z, now, { c: SHI, a: 0.5 + 0.5 * q, gold: 0.4 }); dome(x + 24 * z, y, q, 18 * z); sheaf(x - 38 * z, y + 13 * z, 0.9 * z); who(x - 18 * z, y + 3 * z, 5.8 * z, now, { a: 0.5 + 0.5 * q, gold: q }); low(x - 18 * z, y + 13 * z, q, 13 * z); flow(bez(x - 16 * z, y - 4, x, y - 26 * z, x + 18 * z, y - 7 * z, 18), q, now, 0.85, 1.2); } };
      for (const [y, z, gap, o, m] of [[166, 1, 172, 0, 0], [230, 1.25, 206, 103, 1]]) for (let n = -5; n <= 5; n++) { const x = 200 + n * gap + o; if (x > L && x < R) pair(x, y, z, ramp(s, 0.3 + m * 1.2 + Math.abs(n) * 0.5, 2.2 + m * 1.2 + Math.abs(n) * 0.5), (n + m + 15) % 3); }
    },

    rulers({ s, now }) {
      const H = 92; land(H, [], now);
      // 一国又一国，堂上坐着君主，臣子在台下排成一排行礼
      [[200, 222, 0.98], [62, 146, 0.58], [338, 146, 0.58], [200, 128, 0.42], [-20, 226, 0.82], [420, 226, 0.82], [-110, 150, 0.6], [510, 150, 0.6], [-200, 226, 0.82], [600, 226, 0.82], [-290, 150, 0.6], [690, 150, 0.6], [-380, 226, 0.8], [780, 226, 0.8]].sort((a, b) => a[1] - b[1]).forEach(([x, y, z]) => { const d = Math.abs(x - 200), q = ramp(s, 0.4 + d * 0.012 + (y < 200 ? 0.8 : 0), 2.4 + d * 0.012 + (y < 200 ? 0.8 : 0)), Y = y - 30 * z; hall(x, y, z); glow(x, Y, 60 * z, 40 * z, KING, 0.3 + 0.4 * q); dome(x, Y - 1, q, 18 * z); who(x, Y, 7.6 * z, now, { c: KING, a: 0.5 + 0.5 * q, gold: 0.7 * q }); for (let n = -2; n <= 2; n++) { const X = x + n * 28 * z, v = y + 17 * z; if (n && Math.abs(n) < 2) flow(bez(X, v - 7 * z, (X + x) / 2 + n * 12 * z, y - 12 * z, x + n * 6 * z, Y + 4, 16), q, now, 0.7, 1.1); who(X, v, 5.4 * z, now, { c: LORD, a: 0.5 + 0.5 * q, gold: q }); ell(X, v + 11 * z, 11 * z, 2.8 * z); ink(GOLD, 0.85 * q, 1.2); } });
    },

    parent({ s, now }) {
      const F = 200, k = ramp(s, 0.4, 3), q = ramp(s, 2, 6); land(F - 22, SIDE, now); for (const x of [-100, 500, 40, 360]) hut(x, F - 14, 0.9, 0.7);
      // 他和和气气坐在百姓中间，像一家的父母：给这个端饭，给那个添衣；大大小小的人都围到他膝前
      glow(200, F, 220 * k + 20, 120, GOLD, 0.6 * k); for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(200, F + 28, 152 + n * 16, 112 + n * 14, 0, Math.PI, Math.PI * 2); ink(n ? GOLD : ORA, q * (0.8 - n * 0.35), 1.8); } mat(200, F + 14, 34);
      const P = [[132, F + 8, 6], [268, F + 8, 6], [156, F + 34, 5.2], [244, F + 34, 5.2], [200, F + 46, 4.6], [96, F + 28, 6.4], [304, F + 28, 6.4], [66, F + 6, 5.6], [334, F + 6, 5.6]]; P.forEach(([x, y, r], n) => { const u = ramp(q * 1.6 - n * 0.07, 0, 0.8), X = lerp(200 + (x - 200) * 1.7, x, u); flow(bez(200, F - 10, (200 + X) / 2, F - 36 - Math.abs(x - 200) * 0.2, X, y - 8, 20), u, now, 0.85, 1.4); who(X, y, r, now, { a: 0.55 + 0.45 * u, gold: u }); if (u > 0.4 && n < 7) { const e = x < 200 ? -1 : 1, O = X + e * 17; if (n % 3 === 0) bowl(O, y + 8, 6.4, now, 1); if (n % 3 === 1) cloth(O, y + 9, 16); if (n % 3 === 2 && n !== 4) jar(O, y + 9, 17, 1); } }); for (const e of [-1, 1]) for (let n = 0; n < 6; n++) who(200 + e * (190 + n * 46 - 20 * q), F + 24 + (n % 2) * 18, 5.4, now, { a: 0.7, gold: 0.7 * q });
      light(200, F, 13, MIN, 1); light(200, F, 6, GOLD, k); who(200, F, 11, now, { c: MIN, gold: 1 }); ring(200, F, 31, ORA, k, 2.4); ring(200, F, 37, ORA, 0.6 * k, 1.2);
    },

    peak({ s, now }) {
      const k = ramp(s, 0.2, 5), F = 238; sky(1); ground(F);
      // 群山高高低低，每座山顶一点光，都是好品德；最高的那座山顶上，是孩子敬爱父母的光
      const peak = (x, h, w, c, hi) => { path([[x - w, F], [x - w * 0.56, F - h * 0.42], [x - w * 0.34, F - h * 0.55], [x - w * 0.1, F - h * 0.94], [x, F - h], [x + w * 0.13, F - h * 0.9], [x + w * 0.36, F - h * 0.52], [x + w * 0.62, F - h * 0.36], [x + w, F]]); g.closePath(); fill(c); ink(hi ? GOLD : PALE, hi ? 0.9 : 0.6, hi ? 1.6 : 1.1); for (let n = 1; n < 8; n++) { const t = n / 8; seg(x + w * 0.05 * n * 0.6, F - h * (1 - t * 0.9), x + w * (0.12 + t * 0.62), F - h * (0.92 - t * 0.92) * (1 - t * 0.35), PALE, 0.2, 0.7); } }; for (const [x, h, w] of [[-330, 96, 90], [-210, 70, 84], [-100, 112, 96], [500, 104, 96], [610, 74, 86], [730, 110, 92], [14, 84, 78], [388, 92, 80]]) { peak(x, h * (0.7 + 0.3 * k), w, '#172344', 0); light(x, F - h * (0.7 + 0.3 * k) - 8, 4.4, GOLD, 0.6); }
      const h = lerp(90, 176, k), Y = F - h - 14; glow(204, Y, 150 * k + 20, 100 * k + 20, GOLD, 0.7 * k); peak(200, h, 128, '#1f2d55', 1); for (const [x, q, w] of [[112, 66, 62], [292, 74, 64]]) { peak(x, q, w, '#1a274b', 0); light(x, F - q - 8, 4.4, GOLD, 0.6); } care(186, Y + 2, 212, Y, k, now, 12, 3); elders(213, Y + 1, 6.6); who(184, Y + 3, 5.6, now, { gold: k }); for (let n = 0; n < 14; n++) { const t = Math.PI * (1 + (n + 0.5) / 14); seg(200 + Math.cos(t) * 38, Y + 4 + Math.sin(t) * 32, 200 + Math.cos(t) * (38 + 18 * k), Y + 4 + Math.sin(t) * (32 + 18 * k), GOLD, 0.85 * k, 1.5); }
      for (let n = 0; n < 26; n++) light(L + 20 + n * 48, 254 + (n % 2) * 8, 3.6, LAMP, 0.5 + 0.5 * k);
    },

    river({ s, now }) {
      const H = 104, k = ramp(s, 0.2, 5.6), Y = (x) => 196 + 20 * Math.sin(x * 0.012); land(H, SIDE.map(([x, z]) => [x, z * 0.7]), now);
      // 他顺着民心走在前面，满地的人自己汇过来，像水顺着河道流，汇成一条看不到头的光河
      const band = (w, c, a) => { const P = []; for (let x = L; x <= R; x += 12) P.push([x, Y(x) - w]); for (let x = R; x >= L; x -= 12) P.push([x, Y(x) + w]); path(P); g.closePath(); g.fillStyle = `rgba(${c},${a})`; g.fill(); }; band(26, '38,50,90', 1); band(20, GOLD, 0.16 + 0.22 * k); for (const w of [-26, 26]) { const P = []; for (let x = L; x <= R; x += 12) P.push([x, Y(x) + w]); path(P); ink(GOLD, 0.4 + 0.5 * k, 1.5); }
      for (let m = 0; m < 3; m++) for (let n = 0; n < 42; n++) { const x = L + ((n * 29.6 + m * 11 + RND[n + m * 50] * 26 + now * (16 + m * 3)) % (R - L)); if (n / 42 < 0.25 + k && Math.abs(x - 268) > 24) light(x, Y(x) + (m - 1) * 13 + (RND[n + m * 50 + 200] - 0.5) * 8, 3.4, n % 3 ? GOLD : LAMP, 0.95); }
      for (const [x, y, z] of FOLK) { const t = ramp(k * 1.5 - RND[Math.floor(x + 420) % 800] * 0.5, 0, 1), up = y < Y(x) ? -1 : 1, X = x + 26 * t, v = lerp(y, Y(x) + up * 34, 0.55 * t); if (t > 0.05) for (let q = 1; q < 4; q++) { ell(X - q * 7 * t, v - (v - y) * 0.2 * q + 5 * z, 1.7, 1.1); fill(`rgba(${GOLD},${0.7 * t})`); } who(X, v, 4.9 * z, now, { a: 0.55 + 0.45 * t, gold: t }); }
      const x = 268; glow(x, Y(x), 90, 60, GOLD, 0.6 * k); good(x, Y(x), 11, now); ring(x, Y(x), 30, GOLD, ramp(s, 5, 7), 2);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
