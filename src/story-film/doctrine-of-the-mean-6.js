// 《中庸》第 6 章的画面：舜爱问人、爱听浅话，替人藏短扬长，抓住两头找出最恰当的，用在百姓身上。
// 舜 = 紫光加小冠（圣王），别人 = 蓝白光，恰当的那一点 = 金。上古的屋是茅草顶、土台，用的是陶器和木头，没有青铜。
// 「最恰当的」用一根两头轻重不同的扁担演：平衡的地方不在正中间，正好是「不是简单地取平均」。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RND, THATCH, WATER, mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '真是有大智慧的人啊', set: 'court', dur: 6.5, p: {} },
  { at: '舜喜欢向人请教', set: 'ask', dur: 8, p: {} },
  { at: '身边人说的浅近的话', set: 'near', dur: 7, p: {} },
  { at: '不好的地方，他不去张扬', set: 'words', dur: 7.5, p: {} },
  { at: '好的地方，他替人宣扬', set: 'words', dur: 7.5, p: { tell: 1 } },
  { at: '两头最极端的说法', set: 'pole', dur: 7, p: {} },
  { at: '从中找出最恰当的', set: 'pole', dur: 7.5, p: { find: 1 } },
  { at: '用在百姓身上', set: 'give', dur: 7.5, p: {} },
  { at: '之所以成为舜的原因', set: 'shun', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { words: { tell: 0 }, pole: { find: 0 } });
const DULL = '120,112,132';
/** 飞来的话：好的金，不好的暗 */
const WORDS = Array.from({ length: 14 }, (_, n) => ({ from: n % 4, good: n % 5 < 3, t: 0.3 + n * 0.24, q: RND[n + 20] }));
const RING = Array.from({ length: 34 }, (_, n) => { const r = n % 3, a = (n / 34) * Math.PI * 2 + r * 0.3; return [200 + Math.cos(a) * (88 + r * 42 + RND[n][0] * 12), 226 + Math.sin(a) * (22 + r * 11 + RND[n][1] * 5), r]; }).sort((a, b) => a[1] - b[1]);

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, ring, seg } = K;
  const { along, basket, bez, dim, glow, hut, king, land, line, mat, millet, one, pot, tree, village } = tools(K);
  /** 茅草顶的敞屋，底下两级土台。底边中点 (x, F) */
  const shed = (x, F, k) => at(x, F, 0, () => { g.scale(k, k); for (const [w, y] of [[92, 0], [78, -9]]) { g.beginPath(); g.rect(-w, y - 9, w * 2, 9); fill('#2c3352'); ink(PALE, 0.8, 1.1); for (let q = -w + 7; q < w; q += 12) seg(q, y - 6, q + 5, y - 3, PALE, 0.25, 0.6); } g.beginPath(); g.rect(-62, -74, 124, 56); fill('#121a33'); for (const q of [-60, -30, 30, 60]) { g.beginPath(); g.rect(q - 2.5, -76, 5, 58); fill('#4a4330'); ink(THATCH, 0.8, 0.9); } path([[-88, -68], [-46, -110], [46, -110], [88, -68]]); g.closePath(); fill('#463d2c'); ink(THATCH, 0.95, 1.3); for (let n = 0; n <= 40; n++) { const q = n / 40; seg(lerp(-45, 45, q), -109, lerp(-86, 86, q), -65 - (n % 3), THATCH, 0.36, 0.6); } seg(-49, -111, 49, -111, THATCH, 1, 3.4); });
  /** 说话的短声弧，朝 dir（1 右，-1 左） */
  const say = (x, y, dir, a, now, c = LAMP) => { for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1), m = dir > 0 ? 0 : Math.PI; g.beginPath(); g.arc(x, y, 9 + t * 20, m - 0.55, m + 0.55); ink(c, a * Math.sin(Math.PI * t), 1.4); } };
  /** 扁担：绕 (px, y) 转，左头重右头轻。返回两头的位置 */
  const beam = (px, y, rot) => { const E = [70, 330].map((x) => [px + (x - px) * Math.cos(rot), y + (x - px) * Math.sin(rot)]); path(E); ink('20,24,40', 1, 9); path(E); ink(THATCH, 1, 6); path(E); ink('110,88,56', 1, 3); E.forEach(([x, Y], n) => { const w = n ? 14 : 21, B = Y + 34 + w * 1.1; for (const e of [-1, 1]) seg(x, Y, x + e * (n ? 13 : 19), Y + 34, GOLD, 0.8, 1); if (n) for (let q = -1; q <= 1; q++) { ell(x + q * 7, Y + 33, 4.6, 4); fill('#5a4a78'); ink(ORA, 0.9, 0.9); } else for (const [sx, sy, r] of [[-10, 0, 9], [9, 0, 10], [0, -9, 10]]) { ell(x + sx, Y + 31 + sy, r, r * 0.8); fill('#33436c'); ink(PALE, 0.95, 1.1); } basket(x, B, w); }); return E; };
  /** 撑扁担的树杈：一根粗木头，顶上分叉 */
  const post = (x, y, F, a) => dim(a, () => { seg(x, F + 6, x - 1, y + 18, '110,88,56', 1, 7); seg(x, F + 6, x - 1, y + 18, THATCH, 0.8, 2); for (const e of [-1, 1]) seg(x - 1, y + 19, x + e * 9, y - 5, '150,122,80', 1, 4.4); });
  return {
    court({ s, now }) {
      const F = 222, k = ramp(s, 0.8, 5); land(F); village(F, now, 180, 0.1 + 0.75 * k); glow(200, F - 46, 60 + 230 * k, 40 + 110 * k, GOLD, 0.5 * k); shed(200, F, 1.12); tree(58, F + 2, 1.05, now); tree(346, F + 2, 0.95, now); mat(200, F - 22, 26); for (let n = 0; n < 3; n++) ring(200, F - 40, 18 + n * 20 * k + Math.sin(now * 1.3 + n), GOLD, k * (0.85 - n * 0.24), 1.3); king(200, F - 38, lerp(4, 9.5, k), now); for (const [x, y] of [[92, 26], [128, 40], [176, 34], [226, 42], [274, 30], [314, 40]]) one(x, F + y, 4.6, 0.2 + 0.7 * k);
    },
    /** 一个一个去请教：种田的、做陶器的、打鱼的 */
    ask({ s, now }) {
      const F = 204, S = [74, 200, 322], A = [ramp(s, 0.2, 1.3), ramp(s, 2.6, 3.8), ramp(s, 5, 6.2)], X = lerp(lerp(lerp(-20, 38, A[0]), 164, A[1]), 292, A[2]); land(F); village(F, now, 215); tree(136, F + 2, 1.1, now);
      for (let n = 0; n < 7; n++) millet(56 + n * 9, F + 4 + (n % 2) * 5, 1.5, now); for (let n = 0; n < 30; n++) millet(-400 + n * 13, F + 6 + (n % 3) * 4, 1.35, now); // 田
      seg(98, F + 24, 104, F - 24, THATCH, 1, 2.6); seg(94, F + 16, 106, F + 18, THATCH, 1, 2); // 木头的翻土工具（耒）
      g.beginPath(); g.moveTo(208, F + 3); g.quadraticCurveTo(210, F - 44, 234, F - 46); g.quadraticCurveTo(258, F - 44, 260, F + 3); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.4); ell(234, F - 3, 10, 13, 0, Math.PI, Math.PI * 2); fill(`rgba(${ORA},0.95)`); glow(234, F - 6, 34, 26, ORA, 0.55); for (const [x, h] of [[184, 22], [200, 17], [172, 15]]) pot(x, F + 34, h); // 烧陶器的窑
      g.beginPath(); g.moveTo(326, F + 14); for (let x = 326; x <= R; x += 10) g.lineTo(x, F + 13 + Math.sin(x * 0.06 + now) * 1.4); g.lineTo(R, 500); g.lineTo(312, 500); g.quadraticCurveTo(332, F + 60, 326, F + 14); g.closePath(); fill(WATER); for (let n = 0; n < 16; n++) { const x = 344 + n * 31 + Math.sin(now + n) * 4; seg(x, F + 24 + (n % 4) * 10, x + 14, F + 24 + (n % 4) * 10, LAMP, 0.6, 1); } seg(340, F + 8, 384, F - 40, THATCH, 1, 2.4); g.beginPath(); g.moveTo(384, F - 40); g.quadraticCurveTo(396, F - 14, 392, F + 12); g.lineTo(356, F + 16); g.quadraticCurveTo(360, F - 6, 384, F - 40); ink(PALE, 0.8, 1); for (let n = 1; n < 6; n++) { seg(384, F - 40, lerp(358, 392, n / 6), F + 15, PALE, 0.45, 0.7); const q = n / 6; seg(lerp(384, 357, q), lerp(F - 40, F + 14, q), lerp(384, 393, q), lerp(F - 40, F + 10, q), PALE, 0.45, 0.7); } // 渔网
      S.forEach((x, n) => { const y = F + 14, t0 = [1.3, 3.8, 6.2][n], back = ramp(s, t0 + 0.7, t0 + 1.4), on = s > t0 - 0.2; one(x, y, 6, 0.3 + 0.7 * back); if (on && s < (n < 2 ? t0 + 1.3 : 99)) say(X + 2, y - 4, 1, 1, now, KING); if (back > 0 && back < 1) { const [a, b] = along(bez(x, y, (x + X) / 2, y - 34, X, y - 6), back); light(a, b, 3, GOLD, 1); } });
      const got = [2, 4.5, 6.9].filter((t) => s > t + 0.6).length; king(X, F + 10, 8, now); for (let n = 0; n < got; n++) light(X - 12 + n * 12, F + 30, 3.8, GOLD, 1);
    },
    /** 灶火旁边，围着的人说的都是平常话，他一句一句捡起来 */
    near({ s, now }) {
      const F = 214, P = [[70, 24], [112, 44], [160, 54], [246, 54], [294, 44], [334, 24]]; land(F, 0.85); village(F, now, 200, 0.7); hut(66, F + 2, 1.35, 0.9); hut(338, F + 2, 1.35, 0.9); tree(136, F + 2, 1.05, now); tree(272, F + 2, 1.05, now);
      glow(200, F + 18, 170, 80, ORA, 0.5 + 0.05 * Math.sin(now * 5)); for (const d of [-1, 1]) seg(200 - d * 17, F + 34, 200 + d * 15, F + 26, THATCH, 1, 4); for (let n = 0; n < 5; n++) { const x = 188 + n * 6, h = 20 + (2 - Math.abs(n - 2)) * 9 + Math.sin(now * 7 + n * 2) * 3; g.beginPath(); g.moveTo(x - 5, F + 28); g.quadraticCurveTo(x - 4, F + 28 - h * 0.6, x + Math.sin(now * 5 + n) * 2, F + 28 - h); g.quadraticCurveTo(x + 5, F + 28 - h * 0.5, x + 5, F + 28); g.closePath(); fill(`rgba(${n % 2 ? '255,214,136' : ORA},0.85)`); } pot(174, F + 30, 20); pot(228, F + 30, 20);
      const KX = 200, KY = F - 22; P.forEach(([x, y], n) => { const d = x < 200 ? 1 : -1, t0 = 0.4 + ((n * 5) % 6) * 0.8, tk = cl((s - t0) / 1.8), Y = F + y; one(x, Y, 5.6, 0.35 + 0.5 * cl(tk * 2)); say(x, Y - 3, d, s > t0 ? 0.9 : 0.15, now + n); if (tk > 0 && tk < 1) { const [a, b] = along(bez(x, Y - 6, (x + KX) / 2, Y - 70, KX, KY), tk); light(a, b, 2.6, GOLD, 1); } if (tk >= 1) { const a = Math.PI + (n + 0.5) * (Math.PI / 6); light(KX + Math.cos(a) * 29, KY + Math.sin(a) * 29, 2.6, GOLD, 1); } }); king(KX, KY, 9, now);
    },
    /** 飞来的话：暗的收进罐里，盖上盖子；亮的留在席上，后来一颗一颗传出去 */
    words({ s, now, B }) {
      const F = 214, T = B.p.tell, t = T ? 99 : s, lid = T ? 1 : ramp(s, 5.6, 6.6), FROM = [[42, F + 26], [66, F + 48], [98, F + 34], [30, F + 6]]; land(F); const out = T ? ramp(s, 1.6, 6.4) : 0; const H = [[-20, 0.9], [66, 1], [336, 1.05], [416, 0.95], [-118, 0.95], [-232, 0.85], [-350, 1], [522, 0.8], [640, 1], [768, 0.85]]; H.forEach(([x, k]) => hut(x, F + 2, k, 0.12 + 0.85 * ramp(out, Math.abs(x - 200) / 700, Math.abs(x - 200) / 700 + 0.3))); for (const x of [120, 284, -66, -176, 466, 580]) tree(x, F + 2, 0.95, now);
      mat(206, F + 34, 46); pot(290, F + 44, 46, 0); FROM.forEach(([x, y], n) => { one(x, y, 5.6, 0.45); if (!T && s < 5) say(x, y - 3, 1, 0.8, now + n * 0.7); });
      let g0 = 0, kept = 0; const n0 = now * 1.5, goods = []; for (const w of WORDS) { const q = cl((t - w.t) / 1.7), [fx, fy] = FROM[w.from], slot = w.good ? [178 + (g0 % 3) * 11 - (g0 > 5 ? 6 : 0), F + 38 - Math.floor(g0 / 3) * 7] : [290, F + 6]; if (w.good) g0++; if (q <= 0) continue; const [a, b] = along(bez(fx, fy - 5, (fx + slot[0]) / 2 + 10, fy - 78 - w.q[0] * 24, ...slot), q); if (w.good) { if (T) goods.push(slot); else light(a, b, 3, GOLD, 1); } else if (q < 1) { ell(a, b, 6.4, 5.2, n0); fill('#5a5068'); ink(DULL, 1, 1.5); } if (!w.good && q >= 1) kept++; }
      // 罐肚子剖开给人看：暗的都收在里面
      ell(290, F + 28, 13, 11); fill('#0b0f1e'); ink(ORA, 0.8, 1); for (let n = 0; n < kept; n++) { ell(282 + (n % 3) * 8 - (n > 2 ? -4 : 0), F + 34 - Math.floor(n / 3) * 8, 4.6, 3.8); fill('#5a5068'); ink('170,160,190', 1, 1.1); }
      if (lid > 0) { const y = lerp(F - 26, F + 0.5, lid); dim(cl(lid * 3), () => { ell(290, y, 14.5, 4); fill('#5a463a'); ink(ORA, 1, 1.3); ell(290, y - 5.5, 3.4, 2.6); fill('#5a463a'); ink(ORA, 1, 1.1); }); }
      goods.forEach(([x, y], n) => { const [hx, hk] = H[n % H.length], q = ramp(s, 0.5 + n * 0.3, 3.4 + n * 0.3), C = bez(x, y, (x + hx) / 2, 60 - (n % 3) * 12, hx, F - 48 * hk, 40), m = mod(now * 9 + n * 5, 18); if (q > 0.01) { path(C.slice(0, Math.max(2, Math.round(q * 40)))); ink(GOLD, 0.5, 1.2); } const [a, b] = along(C, q); light(a, b, 3.4, GOLD, 1); if (q > 0.98) ring(hx, F - 48 * hk, 7 + m, GOLD, 0.8 * (1 - m / 18), 1.2); });
      if (T) for (let n = 0; n < 7; n++) { const q = ramp(s, 3 + n * 0.3, 6 + n * 0.2); one(lerp(n % 2 ? 420 : -20, 122 + n * 25, q), F + 62 + (n % 2) * 8, 4.8, 0.8, q); } king(222, F + 18, 9, now);
    },
    /** 两头都抓住；再一点一点找：扶在正中间会歪，挪到恰当的地方才平 */
    pole({ s, now, B }) {
      const F = 246, T = B.p.find, y = 148, hold = T ? 1 - ramp(s, 0, 0.8) : ramp(s, 1.4, 3), lift = T ? 1 : ramp(s, 2.8, 5.4); land(F); for (const x of [-60, -190, -330, 470, 600, 740]) tree(x, F + 2, 1.1, now); hut(-125, F + 2, 1, 0.7); hut(535, F + 2, 1, 0.7);
      let E, px = 200; const KX = T ? lerp(200, 216, ramp(s, 0, 1)) - 26 * ramp(s, 2.6, 6.2) + 10 : 200; if (T) { px = lerp(200, 157, ramp(s, 2.6, 6.2)); E = beam(px, y, (-0.24 * ramp(s, 0.5, 1.9) * (px - 157)) / 43); } else { post(200, y, F, 1); E = beam(200, y, lerp(-0.24 + Math.sin(now * 2.4) * 0.03, 0, lift)); }
      // 两头的人，各说各的
      for (const e of [0, 1]) for (let n = 0; n < 4; n++) { const x = e ? 300 + n * 24 : 24 + n * 26, Y = F + 14 + (n % 2) * 13; one(x, Y, 5, 0.3); if (!T) say(x, Y - 4, e ? 1 : -1, 0.7 * (1 - lift), now + n * 0.4); }
      if (hold > 0.01) for (const [x, Y] of E) { path(bez(200, 216, lerp(200, x, 0.55), 168, x, Y + 3, 30).slice(0, Math.max(2, Math.round(hold * 31)))); ink(KING, 0.95, 2.4); if (hold > 0.95) { ring(x, Y, 8, KING, 1, 2); light(x, Y, 3, KING, 1); } }
      if (T) { const a = ramp(s, 0.2, 0.9), done = ramp(s, 6, 7); post(px, y, F, 1); glow(px, y + 3, 40 + 90 * done, 34 + 50 * done, GOLD, 0.55); light(px, y + 4, 5 + 2.5 * done, GOLD, a); for (let n = 0; n < 3; n++) ring(px, y + 4, 14 + n * 12, GOLD, done * (0.8 - n * 0.24), 1.3); path(bez(KX, 216, KX - 4, 176, px + 4, y + 6)); ink(KING, 0.9 * a, 2.2); }
      king(KX, 224, 9.5, now);
    },
    /** 用在百姓身上：金光一路传过去，人人的担子都挑平了 */
    give({ s, now }) {
      const F = 208, X = lerp(60, 470, ramp(s, 0.4, 6.4)); land(F); shed(52, F, 0.62); glow(52, F - 20, 90, 60, GOLD, 0.35); for (const [x, k] of [[-60, 1], [-190, 0.9], [-330, 1], [156, 0.95], [252, 1], [344, 0.95], [430, 1], [530, 0.9], [640, 1], [750, 0.9]]) hut(x, F + 2, k, 0.12 + 0.85 * (x < 52 ? 1 : ramp(X, x - 40, x + 20))); for (const x of [-120, -260, 112, 204, 298, 388, 480, 585, 695]) tree(x, F + 2, 0.9, now);
      const f = (x) => F + 26 + Math.sin(x * 0.018) * 5; line(f, 52, X, 0.95); king(52, F - 24, 6.5, now);
      for (let n = 0; n < 9; n++) { const x = 126 + n * 78, y = f(x) + (n % 2 ? 34 : 2), k = ramp(X, x - 34, x + 26), rot = (n % 2 ? 0.42 : -0.42) * (1 - k) + Math.sin(now * 2 + n) * 0.02; at(x, y - 16, rot, () => { seg(-32, 0, 32, 0, THATCH, 1, 3.2); for (const e of [-1, 1]) { for (const d of [-6, 6]) seg(e * 31, 0, e * 31 + d, 14, GOLD, 0.8, 0.9); basket(e * 31, 24, 9); } }); one(x, y, 7, 0.2 + 0.8 * k); light(x, y - 16, 3.6 * k, GOLD, k); }
    },
    /** 这就是舜：坐在众人中间，人人心里那一点金都亮着，他的光也成了金的 */
    shun({ s, now }) {
      const F = 176, k = ramp(s, 1, 6); land(F); village(F, now, 180, 0.5 + 0.4 * k); shed(200, F + 4, 0.92); for (const x of [84, 316]) tree(x, F + 2, 1.05, now); glow(200, 212, 80 + 220 * k, 40 + 70 * k, GOLD, 0.6 * k); mat(200, 226, 30);
      const draw = ([x, y, r], n) => { const t = r * 0.22 + RND[n][2] * 0.2, q = ramp(k, t, t + 0.3); seg(x, y, lerp(x, 200, 0.8 * q), lerp(y, 216, 0.8 * q), GOLD, 0.4 * q, 1); one(x, y, 5, 0.1 + 0.9 * q); };
      RING.filter((o) => o[1] < 222).forEach(draw); ring(200, 214, 22 + Math.sin(now * 1.4), GOLD, k, 1.8); ring(200, 214, 31 + Math.sin(now * 1.4 + 1), GOLD, 0.55 * k, 1.2); king(200, 214, 11, now); light(200, 214, 6 * k, GOLD, k); RING.filter((o) => o[1] >= 222).forEach(draw);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
