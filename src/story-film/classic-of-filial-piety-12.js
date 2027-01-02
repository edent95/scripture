// 《孝经》第 12 章的画面：教人相爱靠孝，教人和顺靠敬兄长，改风气靠音乐，安定国家靠礼；礼就是敬，敬一个人，千万人高兴。没有情节，只画经文说的事。
// 在上位的人 = 紫；别国的君主 = 青，臣子 = 嫩绿；百姓、弟弟、儿女 = 蓝白；哥哥 = 蓝；父母 = 橙。爱 = 弯过去的金线，敬 = 把对方罩住的金弧；争吵 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED } from './classic-of-filial-piety-kit.js';
import { JADE, LORD, MIN, RIPE, RND, SHI, SIDE, WATER, WOOD, WOODLINE, spread, tools } from './classic-of-filial-piety-8.js';

export const BEATS = [
  { at: '没有比提倡孝更好的', set: 'love', dur: 8, p: {} },
  { at: '没有比提倡敬重兄长更好的', set: 'bridge', dur: 8, p: {} },
  { at: '没有比音乐更好的', set: 'music', dur: 8, p: {} },
  { at: '没有比礼更好的', set: 'rite', dur: 8, p: {} },
  { at: '说到底就是一个', set: 'heart', dur: 8, p: {} },
  { at: '敬重别人的父亲', set: 'father', dur: 7.5, p: {} },
  { at: '敬重别人的哥哥', set: 'brother', dur: 7.5, p: {} },
  { at: '敬重别人的君主', set: 'ruler', dur: 7.5, p: {} },
  { at: '千千万万的人都高兴', set: 'many', dur: 8, p: {} },
  { at: '所敬重的人少', set: 'count', dur: 8, p: {} },
  { at: '最要紧的道理', set: 'road', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const CROWD = spread(1213, 330, 100, 262, 19, (x, y) => Math.hypot((x - 200) * 0.7, (y - 176) * 1.3) < 38);
const FAR = spread(1227, 260, 162, 262, 19, (x) => x < 142);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, dim, bez, tree, hut, hall, mat, rect, poly, plain, land, who, elders, flow, care, dome, low, lamp, room, dais, bowl, ding, sheaf, millet, town, steps, cloth } = T;
  const king = (x, y, r, now, gold = 0.9) => who(x, y, r, now, { c: KING, gold });
  /** 高兴：一跳一跳，往外散开的圈 */
  const glad = (x, y, r, now, q, c = LAMP) => { const Y = y - Math.abs(Math.sin(now * 3 + x * 0.1)) * r * 0.9 * q; for (let n = 0; n < 2; n++) { const t = (now * 0.45 + n / 2 + x * 0.013) % 1; ring(x, Y, r * (2.4 + t * 1.6), GOLD, 0.85 * q * (1 - t), 1.3); } who(x, Y, r, now, { c, a: 0.6 + 0.4 * q, gold: q }); };

  return {
    love({ s, now }) {
      const F = 204, k = ramp(s, 0.2, 2.6); land(F - 14, SIDE.slice(0, 0), now);
      // 中间一家，孩子爱自己的父母；后来他端一碗饭送到隔壁，隔壁再送到隔壁，家家都亮起来
      const X = [200, 328, 72, 456, -56, 584, -184, 712, -312], gap = (n) => (n === 0 ? 1 : ramp(s, 1.6 + Math.ceil(n / 2) * 1, 3.6 + Math.ceil(n / 2) * 1)); X.forEach((x, n) => { const q = n ? gap(n) : k, w = n ? 44 : 54, h = n ? 60 : 76; g.save(); g.beginPath(); g.rect(x - 64, 0, 128, 400); g.clip(); room(now, { X: x, F, w, h, win: false, warm: 0.15 + 0.4 * q, top: WOODLINE }); g.restore(); mat(x + 16, F + 6, 17); elders(x + 16, F - 6, n ? 6 : 7.4, 0.5 + 0.5 * q); care(x - 26, F + 6, x + 16, F - 8, q, now, 16, 3, 1, 1.4); who(x - 28, F + 6, n ? 5.6 : 7, now, { a: 0.5 + 0.5 * q, gold: q }); });
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const x0 = 200 + e * (n * 128 + 16), x1 = 200 + e * (n * 128 + 112), q = ramp(s, 1.8 + n, 3.4 + n), P = bez(x0, F + 34, (x0 + x1) / 2, F + 58, x1, F + 34, 20); flow(P, q, now, 0.95, 1.7); if (q > 0.02) bowl(P[Math.round(q * 20)][0], P[Math.round(q * 20)][1] + 5, 6.5, now, 1); }
    },

    bridge({ s, now }) {
      const F = 176, go = ramp(s, 1, 5); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); tree(40, F + 4, 1.3, now);
      // 小河上一座窄窄的木桥，一次只过得了一个人。弟弟停在桥头，请哥哥先过；后面的人也学着让年长的先走
      poly([[158, F], [246, F], [272, 290], [128, 290]], '#1f4068', WATER, 0.8, 1.2); for (let n = 0; n < 12; n++) { const t = (n / 12 + now * 0.06) % 1, y = lerp(F + 6, 286, t), x = 200 + (RND[n] - 0.5) * 66; seg(x - 9, y, x + 9, y, WATER, 0.75, 1.1); } poly([[132, 218], [270, 218], [270, 226], [132, 226]], WOOD, WOODLINE, 1, 1.5); for (let x = 140; x < 268; x += 9) seg(x, 218, x, 226, WOODLINE, 0.6, 1); for (const x of [150, 252]) seg(x, 226, x, 246, WOODLINE, 0.9, 3);
      const x = lerp(108, 310, go); if (go > 0.05) steps(116, x - 14, 215, 0.8, GOLD); glow(x, 205, 50, 34, SHI, 0.45); who(x, 204, 9.6, now, { c: SHI, gold: 0.6 }); dome(x, 203, ramp(s, 0.2, 1.8), 21); who(84, 214, 6.8, now, { gold: 0.9 }); low(84, 227, ramp(s, 0.2, 1.8), 17); flow(bez(88, 206, (x + 90) / 2, 160, x - 6, 194), ramp(s, 0.8, 2.4), now, 0.85, 1.4);
      for (const [a, b, r, c] of [[44, 232, 8.8, SHI], [16, 240, 5.8, LAMP], [-26, 230, 8.8, SHI], [-56, 240, 5.8, LAMP], [-104, 230, 8.8, SHI], [-136, 240, 5.8, LAMP]]) { const q = ramp(s, 3, 6); who(a, b, r, now, { c, gold: q }); if (r > 8) dome(a, b, q, 19); } for (const [a, r, c] of [[362, 6, LAMP], [430, 8.6, SHI], [462, 5.8, LAMP], [530, 8.6, SHI], [562, 5.8, LAMP]]) who(a, 226, r, now, { c, gold: 0.7 });
    },

    music({ s, now }) {
      const F = 178, k = ramp(s, 2.4, 6), hit = ramp(s, 0.2, 1.4); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 一架石磬、一面大鼓。乐声一圈圈传出去，原来吵吵闹闹、发红的人，慢慢都静下来，跟着一个拍子
      for (let n = 0; n < 6; n++) { const t = (now * 0.16 + n / 6) % 1; ell(200, 130, 50 + t * 340, 26 + t * 150); ink(GOLD, 0.65 * (1 - t) * hit * Math.min(1, t * 5), 1.4); } glow(200, 116, 150, 70, GOLD, 0.45 * hit);
      for (const x of [66, 246]) { seg(x, 74, x, F + 2, WOODLINE, 1, 4); seg(x - 11, F + 3, x + 11, F + 3, WOODLINE, 1, 4); } rect(56, 72, 200, 7, WOOD, WOODLINE, 1, 1.2); for (let n = 0; n < 5; n++) { const x = 86 + n * 35, z = 0.98 - n * 0.07; at(x, 79, Math.sin(now * 2.2 + n) * 0.05 * hit, () => { seg(0, 0, 0, 14, PALE, 0.9, 1.2); g.scale(z, z); path([[0, 9], [-15, 26], [-10, 35], [0, 22], [11, 39], [18, 32], [3, 10]]); g.closePath(); fill('#3f6156'); ink(JADE, 1, 1.4); }); }
      seg(312, F, 312, 84, WOODLINE, 1, 4); for (const e of [-1, 1]) seg(312, F - 14, 312 + e * 22, F + 3, WOODLINE, 1, 3.4); const b = 1 + 0.05 * Math.max(0, Math.sin(now * 2.4)) * hit; ell(312, 116, 37 * b, 31 * b); fill('#6d3a34'); ink(WOODLINE, 1, 1.6); ell(312, 116, 27 * b, 22 * b); fill('#c9a673'); ink(GOLD, 1, 1.4); ell(312, 116, 6, 5); fill('#6d3a34');
      for (let m = 0; m < 2; m++) for (let n = 0; n < 26; n++) { const x0 = L + 20 + n * 48 + m * 24, y0 = 214 + m * 30, q = ramp(k * 1.5 - Math.abs(x0 - 200) * 0.001, 0, 0.7), w = 1 - q, x = x0 + (RND[n + m * 30] - 0.5) * 34 * w + Math.sin(now * 9 + n * 2) * 2 * w, y = y0 + (RND[n + 60 + m * 30] - 0.5) * 20 * w + Math.sin(now * 2) * 3 * q; if (w > 0.05) for (let u = 0; u < 7; u++) { const t = (u / 7) * TAU + now; seg(x + Math.cos(t) * 13, y + Math.sin(t) * 13, x + Math.cos(t) * 18, y + Math.sin(t) * 18, RED, w, 1.3); } who(x, y, 5.6, now, { a: 0.6 + 0.4 * q, gold: q }); }
    },

    rite({ s, now }) {
      const F = 156, k = ramp(s, 0.6, 5); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); hall(200, F + 4, 1.15); glow(200, F - 32, 80, 44, KING, 0.5); king(200, F - 32, 9, now); ring(200, F - 32, 24, GOLD, ramp(s, 4, 7), 1.7); poly([[170, F + 6], [230, F + 6], [262, 280], [138, 280]], '#26325a', GOLD, 0.6, 1.2);
      // 堂前，主人和客人两两相对，各站各的席子，一起低下来行礼、互赠礼物；堂上的君主安安稳稳
      for (let n = 0; n < 3; n++) { const y = 186 + n * 31, d = lerp(120, 72 + n * 13, k), q = ramp(s, 1 + n * 0.9, 3.4 + n * 0.9); for (const e of [-1, 1]) { const x = 200 + e * d; ell(x, y + 10, 21, 5); fill('#2a3350'); ink(GOLD, 0.6, 1); who(x, y - 2, 6.4, now, { c: e < 0 ? SHI : LAMP, gold: q }); low(x, y + 10, q, 21); } for (const e of [-1, 1]) flow(bez(200 + e * (d - 8), y - 8, 200, y - 22 - e * 4, 200 - e * (d - 8), y - 8, 20), q, now, 0.85, 1.3); if (q > 0.1) { if (n === 0) ring(200, y, 7, JADE, q, 4); if (n === 1) cloth(200, y + 8, 22); if (n === 2) bowl(200, y + 8, 8, now, q); } }
      for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * (158 + n * 44), y = 200 + (n % 2) * 36; who(x, y, 5.6, now, { a: 0.6 + 0.4 * k, gold: k }); ell(x, y + 11, 13, 3.4); ink(GOLD, 0.7 * k, 1.1); }
    },

    heart({ s, now }) {
      const F = 214, a = ramp(s, 0.2, 2.4), k = ramp(s, 2.4, 6); land(F - 24, SIDE, now); glow(200, 180, 150, 100, GOLD, 0.6 * k);
      // 行礼用的东西一样一样摆着：玉、丝、鼎、灯、酒器。光从每一样里抽出来，汇到中间：一个人把另一个人放在心上，恭恭敬敬
      const P = [[32, 176], [68, 176], [104, 176], [296, 176], [332, 176], [368, 176]]; for (const x of [68, 332]) T.table(x, 208, 112, 28); P.forEach(([x, y], n) => { dim(a * lerp(1, 0.8, k), () => { glow(x, y - 6, 34, 28, GOLD, 0.4); if (n === 0) ring(x, y - 8, 11, JADE, 1, 6); if (n === 1) cloth(x, y + 4, 28); if (n === 2) ding(x, y + 4, 12); if (n === 3) lamp(x, y + 3, now, 1, 26); if (n === 4) jar(x, y + 4, 30, 1); if (n === 5) { poly([[x - 7, y + 4], [x - 7, y - 20], [x, y - 30], [x + 7, y - 20], [x + 7, y + 4]], '#4d7a68', JADE, 1, 1.5); } }); flow(bez(x, y + 2, (x + 200) / 2, 118, 200 + (x - 200) * 0.3, 176, 22), k, now, 0.55, 1.1); });
      mat(232, 218, 24); mat(166, 226, 20); who(232, 202, 10, now, { c: SHI, gold: 0.5 }); dome(232, 202, k, 24, 1, 4); who(166, 213, 9, now, { gold: k }); low(166, 228, k, 23); care(168, 208, 228, 198, k, now, 14, 1);
    },

    father({ s, now }) {
      const F = 206, k = ramp(s, 1.4, 3.4), q = ramp(s, 3, 6), x = lerp(20, 116, ramp(s, 0, 2)); land(F - 14, SIDE, now); room(now, { X: 220, F, w: 112, h: 100, win: false, warm: 0.45, top: WOODLINE }); lamp(316, F, now, 1, 34);
      // 他走进别人家里，敬重这家的老父亲；父亲身边的几个孩子都高兴得跳起来
      dais(202, F - 18, 30, 1, 18); mat(202, F - 22, 22); light(202, F - 36, 11.5, ORA, 1); dome(202, F - 36, k, 25, 1, 3); flow(bez(x + 4, F, 140, F - 60, 182, F - 40), k, now, 0.95, 1.7); flow(bez(x + 4, F + 4, 146, F - 40, 184, F - 32), k, now, 0.7, 1.3); king(x, F + 10, 9, now); low(x, F + 26, k, 23); steps(-10, x - 18, F + 28, 0.8, KING, 0.6); for (const [X, Y, r] of [[246, F + 8, 6.6], [280, F + 20, 5.6], [214, F + 24, 5], [304, F + 2, 5]]) { flow(bez(208, F - 34, (X + 208) / 2, F - 40, X, Y - 10, 18), q, now, 0.7, 1.2); glad(X, Y, r, now, q); }
    },

    brother({ s, now }) {
      const F = 168, k = ramp(s, 1.4, 3.4), q = ramp(s, 3, 6), x = lerp(16, 116, ramp(s, 0, 2)); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [X, z] of SIDE) tree(X, F + 4, z, now); const A = [], B = []; for (let X = L; X < R; X += 16) { A.push([X + RND[(X + 420) % 300] * 6, F + 14, 0.95]); B.push([X + RND[(X + 440) % 300] * 6, 266, 1]); } millet(A, now, { h: 34, c: RIPE });
      // 田埂上，兄弟几个正在收谷子；他停下来敬重走在前面的哥哥，后面的弟弟们都高兴
      poly([[L, 200], [R, 200], [R, 242], [L, 242]], '#26325a', PALE, 0.5, 1); sheaf(222, 219, 1); glow(196, 216, 50, 34, SHI, 0.45); who(196, 215, 10.4, now, { c: SHI, gold: 0.5 }); dome(196, 214, k, 24, 1, 3); flow(bez(x + 4, 210, 150, 172, 184, 202), k, now, 0.95, 1.7); king(x, 218, 9, now); low(x, 234, k, 23); steps(-20, x - 18, 236, 0.8, KING, 0.6); [[262, 221, 6.8], [306, 222, 6], [348, 224, 5.2]].forEach(([X, Y, r]) => { sheaf(X + 16, Y + 6, 0.75); flow(bez(200, 206, (X + 200) / 2, 176, X, Y - 12, 18), q, now, 0.7, 1.2); glad(X, Y, r, now, q); }); millet(B, now, { h: 20, c: RIPE });
    },

    ruler({ s, now }) {
      const F = 196, k = ramp(s, 1.4, 3.4), q = ramp(s, 3, 6), x = lerp(-10, 92, ramp(s, 0, 2)); sky(1); hills(F - 10, L, R, 1); ground(F); for (const [X, z] of SIDE) tree(X, F + 4, z, now); T.cart(x - 48, F + 38, 0.8, now, 1, s < 2 ? 1 : 0); town(440, F + 2, 0.7, 0.8);
      // 他来到别的国家，敬重这一国的君主；台下一排臣子都高兴
      hall(244, F + 4, 1.35); glow(244, F - 40, 80, 46, LORD, 0.5); who(244, F - 40, 9.4, now, { c: LORD, gold: 0.5 }); dome(244, F - 41, k, 23, 1, 3); flow(bez(x + 4, F + 14, 130, F - 60, 226, F - 46), k, now, 0.95, 1.7); king(x, F + 22, 9, now); low(x, F + 38, k, 23); for (let n = 0; n < 5; n++) { const X = 156 + n * 46, Y = F + 32 + (n % 2) * 14; flow(bez(244, F - 28, (X + 244) / 2, F - 6, X, Y - 12, 18), q, now, 0.6, 1.2); glad(X, Y, 6.2, now, q, MIN); }
    },

    many({ s, now }) {
      const H = 84, a = ramp(s, 0.4, 2), w = 30 + 620 * cl((s - 1.8) / 4.8) ** 1.3; sky(1); hills(H, L, R, 1); plain(H);
      // 他只敬重了中间一位；高兴从那里一圈一圈传出去，传遍满地的人
      glow(200, 176, 60 + 160 * a, 50 + 70 * a, GOLD, 0.6 * a); g.save(); g.beginPath(); g.rect(L, H, R - L, 400); g.clip(); for (let n = 0; n < 5; n++) { const r = w - n * 46; if (r > 30 && s > 1.8) { ell(200, 176, r, r * 0.5); ink(GOLD, 0.7 - n * 0.12, 1.6); } } g.restore(); CROWD.forEach(([x, y, z], n) => { const d = Math.hypot(x - 200, (y - 176) * 2), q = ramp(w - d, 0, 50), Y = y - Math.abs(Math.sin(now * 3 + n)) * 4 * q; light(x, Y, 3.7 * z, q > 0.5 ? GOLD : LAMP, 0.42 + 0.58 * q); if (q > 0.5) ring(x, Y, 7.4 * z, GOLD, 0.65, 0.9); });
      mat(214, 186, 17); light(214, 173, 8, ORA, 1); dome(214, 172, a, 17); king(178, 178, 7.4, now); low(178, 190, a, 18); care(180, 174, 210, 170, a, now, 16, 2);
    },

    count({ s, now }) {
      const F = 150, a = ramp(s, 0.2, 1.8), k = cl((s - 1.8) / 4.8); land(F, SIDE.filter(([x]) => x < 0), now);
      // 左边台上只有三个人，受他敬重：一位父亲、一位哥哥、一位君主；右边满地都是高兴的人，数也数不清
      dais(62, 196, 54, 2, 12, 9); glow(62, 176, 90, 60, GOLD, 0.5 * a); [[26, 182, ORA], [62, 170, SHI], [98, 182, LORD]].forEach(([x, y, c]) => { light(x, y, 9, c, 1); dome(x, y, a, 17); }); king(62, 240, 8, now); low(62, 253, a, 20); for (let n = 0; n < 3; n++) flow(bez(62, 230, 62, 214, 26 + n * 36, 196 - (n === 1 ? 10 : 0), 14), a, now, 0.8, 1.2);
      for (const y of [166, 192, 220]) flow(bez(112, 180, 170, 140, 226, y, 22), ramp(s, 1.6, 3.2), now, 0.8, 1.5); FAR.forEach(([x, y, z], n) => { const q = cl(k * 1.5 - (x - 140) * 0.0011 - RND[n] * 0.25) * 1, u = cl(q * 5), Y = y - Math.abs(Math.sin(now * 3 + n)) * 5 * u; if (u > 0.4) ring(x, Y, 9.5 * z, GOLD, 0.8 * u, 1.1); light(x, Y, 4.4 * z, u > 0.5 ? GOLD : LAMP, 0.35 + 0.65 * u); });
    },

    road({ s, now }) {
      const H = 92, k = ramp(s, 0.2, 3), q = ramp(s, 2.4, 6.4); sky(1); hills(H, L, R, 1); plain(H); glow(200, H, 200, 60, GOLD, 0.6 * q);
      // 一条又宽又直的大路，发着金光；四面的小路都接到这条路上，路边的城一座座亮起来
      const w = (y) => lerp(5, 62, (y - H) / (290 - H)); for (const [y, z, d] of [[126, 0.36, 90], [164, 0.5, 118], [214, 0.66, 140]]) for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const x = 200 + e * (d + m * (150 + z * 60)); if (m) { path(bez(200 + e * (d + (m - 1) * (150 + z * 60) + 60 * z), y + 5, x - e * 60, y + 10, x - e * 40 * z, y + 4)); ink('70,86,140', 1, 7 * z); } const P = bez(x, y + 4, 200 + e * (w(y + 14) + d * 0.35), y + 6, 200 + e * w(y + 16), y + 18, 20); if (!m) { path(P); ink('70,86,140', 1, 9 * z); flow(P, q, now, 0.95, 1.6); } town(x, y, z, 0.15 + 0.85 * q); }
      poly([[195, H], [205, H], [262, 290], [138, 290]], '#6a5428', GOLD, 1, 1.8); path([[196, H], [204, H], [lerp(204, 254, k), 290], [lerp(196, 146, k), 290]]); g.closePath(); fill(`rgba(255,214,130,${0.35 * k})`); for (let n = 0; n < 12; n++) { const t = ((n / 12 + 1 - (now * 0.05) % 1) % 1) ** 1.6, y = lerp(H + 4, 286, t); who(200 + (n % 2 ? 1 : -1) * w(y) * 0.42, y, lerp(1.6, 7.6, t), now, { gold: 1 }); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
