// 《中庸》第 14 章的画面：站在哪里就做哪里的事；不压人、不求人；等待与冒险；射箭没中，回头看自己。没有情节，只画经文说的。
// 君子 = 金光，别人 = 蓝白光，边远的异族 = 青光，在上位的 = 紫光，小人 = 红光。器物只用先秦有的：耒、鼎、豆、毡帐、竹木弓、布做的箭靶（侯）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, ORA, RED, RND, THATCH, WATER, mod, tools } from './zhongyong-2.js';

export const BEATS = [
  { at: '按自己眼下所处的位置', set: 'field', dur: 7, p: {} },
  { at: '不去羡慕本分以外的', set: 'field', dur: 7.5, p: { far: 1 } },
  { at: '处在富贵中', set: 'rich', dur: 7, p: {} },
  { at: '处在贫贱中', set: 'poor', dur: 7, p: {} },
  { at: '身在边远的异族中间', set: 'away', dur: 7, p: {} },
  { at: '身处忧患危难', set: 'flood', dur: 7, p: {} },
  { at: '都能安然自得', set: 'calm', dur: 8, p: {} },
  { at: '不欺压下面的人', set: 'high', dur: 7, p: {} },
  { at: '不巴结上面的人', set: 'low', dur: 7, p: {} },
  { at: '只管端正自己', set: 'plumb', dur: 7, p: {} },
  { at: '上不埋怨天', set: 'plumb', dur: 7.5, p: { blame: 1 } },
  { at: '所以君子安守平常', set: 'wait', dur: 8, p: {} },
  { at: '小人却去冒险', set: 'risk', dur: 7, p: {} },
  { at: '有相像的地方', set: 'bow', dur: 6, p: {} },
  { at: '没射中靶心', set: 'bow', dur: 8, p: { back: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { field: { far: 0 }, plumb: { blame: 0 }, bow: { back: 0 } });
const TEAL = '112,214,206', WOOD = '#4a3a28';

const sets = (K) => {
  const { at, bale, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { along, basket, bez, bowl, desk, dim, ding, dou, glow, ground, home, hut, king, land, line, mat, millet, one, petty, pot, sage, slips, stone, tree, tuft, village } = tools(K);
  /** 木头的翻土工具（耒），尖头在 (x, y) */
  const lei = (x, y, rot) => at(x, y, rot, () => { path([[0, 0], [2, -16], [14, -52]]); ink(THATCH, 1, 2.8); seg(-5, -15, 8, -17, THATCH, 1, 2.4); seg(-2.6, 2, 0, -8, PALE, 0.95, 2.6); });
  /** 毡帐：几根木杆撑着整张的兽皮，皮子一块块缝起来，绳子拉到地上的木橛。底边中点 (x, y) */
  const tent = (x, y, k, lit = 0.7) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 20, -24, e * 48, 1, THATCH, 0.8, 0.9); seg(e * 48, -4, e * 49, 3, THATCH, 1, 2); } path([[-42, 0], [-36, -14], [-22, -29], [-8, -33], [8, -32], [23, -28], [37, -13], [42, 0]]); g.closePath(); fill('#5e4838'); ink(THATCH, 1, 1.4); for (const P of [[[-26, 0], [-18, -16], [-10, -32]], [[26, 0], [17, -15], [9, -31]], [[-36, -13], [-27, -11], [-18, -16]], [[36, -12], [27, -9], [17, -15]]]) { path(P); ink('180,146,104', 0.6, 0.9); } path([[-9, 0], [-4, -20], [5, -20], [10, 0]]); g.closePath(); fill(`rgba(255,196,120,${0.15 + 0.7 * lit})`); ink(GOLD, 0.9, 1); });
  /** 贵人的堂：夯土台、木柱、平直的厚草顶（先秦的屋檐不翘） */
  const manor = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { for (const [w, q] of [[88, 0], [76, -10]]) { path([[-w, q - 10], [w, q - 10], [w + 3, q], [-w - 3, q]]); g.closePath(); fill('#26304e'); ink(PALE, 0.85, 1.1); for (const d of [3.4, 6.8]) seg(-w, q - d, w, q - d, PALE, 0.22, 0.6); } g.beginPath(); g.rect(-62, -62, 124, 42); fill('#0f1730'); glow(0, -38, 60, 34, ORA, 0.5); for (const q of [-60, -30, 0, 30, 60]) { g.beginPath(); g.rect(q - 3, -62, 6, 42); fill('#5a4030'); ink(THATCH, 0.9, 1); } path([[-86, -58], [-48, -98], [48, -98], [86, -58]]); g.closePath(); fill('#463d2c'); ink(THATCH, 1, 1.4); for (let n = 0; n <= 34; n++) { const q = n / 34; seg(lerp(-47, 47, q), -97, lerp(-84, 84, q), -56 - (n % 3), THATCH, 0.38, 0.7); } seg(-52, -99, 52, -99, THATCH, 1, 4); }); });
  const fire = (x, y, k, now) => { glow(x, y - 8 * k, 110 * k, 70 * k, ORA, 0.45); for (const d of [-1, 1]) seg(x - d * 14 * k, y + 3, x + d * 12 * k, y - 3, THATCH, 1, 3.4 * k); for (let n = 0; n < 5; n++) { const X = x + (n - 2) * 5 * k, h = (15 + (2 - Math.abs(n - 2)) * 8 + Math.sin(now * 7 + n * 2) * 3) * k; g.beginPath(); g.moveTo(X - 4 * k, y); g.quadraticCurveTo(X - 3 * k, y - h * 0.6, X + Math.sin(now * 5 + n) * 2, y - h); g.quadraticCurveTo(X + 4 * k, y - h * 0.5, X + 4 * k, y); g.closePath(); fill(`rgba(${n % 2 ? '255,214,136' : ORA},0.85)`); } };
  /** 夯土高台：半宽 w，台面在 y，脚在 F */
  const tower = (x, y, F, w) => { path([[x - w, y], [x + w, y], [x + w + 26, F], [x - w - 26, F]]); g.closePath(); fill('#24304f'); ink(PALE, 0.9, 1.3); for (let q = y + 9, m = 0; q < F; q += 9, m++) { const e = (26 * (q - y)) / (F - y); seg(x - w - e, q, x + w + e, q, PALE, 0.24, 0.7); for (let n = 0; n < 5; n++) { const u = x + (RND[m * 5 + n][0] - 0.5) * 1.6 * w; seg(u, q - 4, u + 9, q - 4.6, PALE, 0.16, 0.7); } } g.beginPath(); g.rect(x - w - 5, y - 5, w * 2 + 10, 6); fill('#33436c'); ink(PALE, 0.95, 1.1); };
  /** 射箭的靶（侯）：两根木柱中间绷一块方布，中心一小块皮（鹄） */
  const HOU = [330, 150];
  const target = (F) => { const [x, y] = HOU; for (const e of [-1, 1]) { path([[x + e * 40, F + 6], [x + e * 40, y - 52]]); ink(THATCH, 1, 4); for (const q of [-40, 40]) seg(x + e * 34, y + q * 0.9, x + e * 40, y + q * 1.05, THATCH, 0.9, 1.1); } g.beginPath(); g.rect(x - 34, y - 37, 68, 74); fill('#4a4458'); ink('236,226,200', 0.95, 1.4); g.beginPath(); g.rect(x - 24, y - 27, 48, 54); ink('236,226,200', 0.5, 1); g.beginPath(); g.rect(x - 10, y - 11, 20, 22); fill('#8a5a3a'); ink(GOLD, 1, 1.5); for (let n = -3; n <= 3; n++) seg(x + n * 9, y - 36, x + n * 9, y + 36, PALE, 0.1, 0.6); };
  const arrow = (x, y, rot, len = 46) => at(x, y, rot, () => { seg(-len, 0, 0, 0, THATCH, 1, 1.9); path([[6, 0], [-3, -3], [-3, 3]]); g.closePath(); fill('#6fa39c'); ink(GOLD, 0.9, 0.7); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(-len + 2 + n * 4, 0, -len - 3 + n * 4, e * 4.4, LAMP, 0.95, 1.1); });
  return {
    /** 他就在自己这块地上，一行一行翻；第二刻远处的宫室亮得耀眼，好多人赶过去，他接着翻下一行 */
    field({ s, now, p, B }) {
      const F = 178, T = B.p.far, d0 = T ? 1 : ramp(s, 0.3, 6.6), d1 = T ? ramp(s, 1, 7.2) : 0; sky(1); hills(F, L, R, 1); ground(F);
      // 远处的宫室
      glow(322, F - 40, 170 * p.far, 110 * p.far, ORA, 0.75 * p.far); manor(322, F + 2, 0.72, 0.6 + 0.4 * p.far); if (p.far > 0.02) for (let n = 0; n < 3; n++) { const t = mod(now * 0.16 + n / 3, 1); g.beginPath(); g.arc(322, F - 38, 58 + t * 60, Math.PI * 1.08, Math.PI * 1.92); ink(GOLD, 0.65 * (1 - t) * p.far, 1.2); }
      for (const [x, k] of [[-60, 1], [-200, 0.95], [-330, 1], [90, 0.7], [500, 1], [640, 0.95], [770, 1]]) hut(x, F + 2, k, 0.4); for (const [x, k] of [[24, 0.85], [160, 0.7], [-130, 1], [-270, 0.9], [430, 0.9], [570, 1], [705, 0.9]]) tree(x, F + 2, k, now);
      if (T) for (let n = 0; n < 11; n++) { const q = ramp(s, 0.3 + n * 0.3, 4 + n * 0.32), x0 = n % 3 ? -30 - n * 14 : 480 + n * 9; one(lerp(x0, 322 + (n % 3 ? -1 : 1) * (18 + (n % 5) * 13), q), F + 13 + (n % 3) * 4, 3.6, 0.15); }
      // 他的地：两行
      for (const [y, d, k] of [[222, d0, 1.12], [262, d1, 1.4]]) { const X = lerp(40, 330, d); g.fillStyle = 'rgba(92,70,48,0.55)'; g.fillRect(L, y - 3, R - L, 17 * k); for (let n = 0; n < 9; n++) seg(L, y + n * 1.9 * k, R, y + n * 1.9 * k, THATCH, 0.13, 0.6); for (let x = -412; x < R; x += 17 * k) { const done = x < 30 ? 1 : x > 340 ? 0 : ramp(X, x - 3, x + 26); if (done > 0.02) millet(x, y + 7, k * (0.5 + 0.5 * done), now, 0, done); if (done < 1) { tuft(x, y + 8, 0.95 * k, now, 0.7 * (1 - done), PALE); if (Math.round(x) % 3 === 0) stone(x + 7, y + 9, 2.6); } } }
      const on = d1 > 0.001, X = on ? lerp(40, 330, d1) : lerp(40, 330, d0), Y = on ? 262 : 222, k = on ? 1.35 : 1.1, busy = s < B.dur - 0.3 ? 1 : 0; at(X + 6, Y + 8, 0, () => { g.scale(k * 0.9, k * 0.9); lei(0, 0, 0.12 + 0.2 * Math.sin(now * 3.2) * busy); }); sage(X - 10, Y - 11, on ? 8 : 7, now);
    },
    /** 富贵：堂上有鼎有豆，他请客人入席，一样一样分给他们 */
    rich({ s, now }) {
      const F = 218; land(F); village(F, now, 210, 0.6); home(200, F, 146, 118); glow(200, F - 50, 170, 90, GOLD, 0.4); for (const x of [30, 372]) tree(x, F + 2, 1, now);
      ding(94, F - 2, 48); ding(306, F - 2, 48); for (const x of [132, 268]) { ring(x, F - 74, 8, LEAF, 0.95, 4); seg(x, F - 104, x, F - 82, GOLD, 0.8, 1); }
      const G = [[84, 262], [138, 270], [262, 270], [316, 262]]; mat(200, F - 8, 30); desk(200, F - 2, 44, 12); sage(200, F - 26, 8.5, now);
      G.forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.3, 2 + n * 0.3), q = ramp(s, 2.2 + n * 0.9, 3.6 + n * 0.9), X = lerp(x < 200 ? x - 130 : x + 130, x, t), side = x < 200 ? 24 : -24; mat(x, y + 4, 20); one(X, y - 9, 6, 0.25 + 0.7 * q); const [a, b] = along(bez(200 + (n - 1.5) * 20, F - 2, (x + 200) / 2, F - 34, x + side, y + 6), q); dou(a, b, 21, 0.9); });
    },
    /** 贫贱：小屋的草顶破了，他自己一捆一捆补上，屋里只有一只碗 */
    poor({ s, now }) {
      const F = 226, X = 200, k = 2.5, N = 5, done = cl((s - 0.4) / 5.6) * N; land(F, 0.85); for (const x of [-110, -300, 520, 700]) hut(x, F + 2, 0.9, 0.3); for (const x of [52, -40, -210, 366, 450, 610]) tree(x, F + 2, 0.95, now);
      hut(X, F, k, 0.2 + 0.7 * ramp(s, 5, 6.6));
      // 破洞：一格一格补好
      const hole = (n) => 172 + n * 15; for (let n = 0; n < N; n++) { const x = hole(n), t = cl(done - n), top = F - 100 + Math.abs(n - 2) * 2; if (t < 1) { path([[x - 8, top], [x + 8, top + 3], [x + 7, top + 25], [x - 1, top + 20], [x - 9, top + 27]]); g.closePath(); fill('#0a1022'); ink(THATCH, 0.7, 1); } if (t > 0) { const [a, b] = along(bez(86, F + 8, 96, 70, x, top + 12), t); at(a, b, (1 - t) * 1.2, () => { path([[-7, -14], [7, -14], [9, 14], [-9, 14]]); g.closePath(); fill('#5a4a30'); ink(THATCH, 1, 1.2); for (let q = -6; q <= 6; q += 3) seg(q * 0.8, -13, q * 1.2, 13, THATCH, 0.6, 0.7); }); } }
      seg(258, F + 4, 246, F - 88, THATCH, 1, 2.6); seg(272, F + 4, 260, F - 88, THATCH, 1, 2.6); for (let n = 0; n < 7; n++) seg(257 - n * 1.6, F - 6 - n * 12.6, 271 - n * 1.6, F - 6 - n * 12.6, THATCH, 1, 2); // 梯子
      for (let n = 0; n < 5 - Math.floor(done); n++) at(72 + (n % 3) * 17, F + 12 - Math.floor(n / 3) * 9, Math.PI / 2, () => { path([[-5, -14], [5, -14], [6, 14], [-6, 14]]); g.closePath(); fill('#5a4a30'); ink(THATCH, 1, 1.1); }); bowl(316, F + 26, 12, 0.5, 1, now); pot(340, F + 27, 24);
      const i = Math.min(N - 1, Math.floor(done)), back = ramp(s, 6, 6.9), x = lerp(hole(i) + 6, 290, back), y = lerp(F - 116, F + 14, back); sage(x, y, 8.5, now);
    },
    /** 身在异乡：毡帐、羊、一圈人围着火。他走进来，坐进圈里，同吃一锅 */
    away({ s, now }) {
      const F = 196, t = ramp(s, 0.2, 3.2), P = Array.from({ length: 9 }, (_, n) => { const a = Math.PI * (0.5 + (2 * (n + 1)) / 10); return [200 + Math.cos(a) * 82, 238 + Math.sin(a) * 26]; }); sky(1); hills(F, L, R, 1); ground(F);
      for (const [x, k] of [[88, 1.25], [312, 1.25], [200, 1], [-40, 1.1], [-160, 1.3], [-300, 1], [446, 1.1], [570, 1.3], [710, 1.1]]) tent(x, F + 2, k); for (let n = 0; n < 46; n++) tuft(L + n * 27 + RND[n][0] * 12, F + 10 + RND[n][1] * 80, 0.6, now, 0.5);
      for (const [x, y] of [[36, 222], [18, 236], [372, 224], [-90, 230], [490, 232], [620, 226], [-240, 236]]) { ell(x, y - 8, 9, 6); fill('#cfd6ea'); ink(LAMP, 1, 1); ell(x + 9, y - 11, 3.2, 2.6); fill('#3a4468'); ink(LAMP, 0.9, 0.9); for (const q of [-5, 0, 5]) seg(x + q, y - 3, x + q, y + 2, LAMP, 0.9, 1.3); } // 羊
      P.filter(([, y]) => y < 238).forEach(([x, y]) => light(x, y, 5.4, TEAL, 0.95)); fire(200, 242, 1, now); pot(200, 226, 22); for (const e of [-1, 1]) seg(200 + e * 20, 246, 200, 196, THATCH, 1, 2); P.filter(([, y]) => y >= 238).forEach(([x, y]) => light(x, y, 5.4, TEAL, 0.95));
      const path0 = bez(-10, 262, 110, 286, 200, 268), [x, y] = along(path0, t); path0.forEach(([a, b], n) => { if (n % 2 === 0 && n / 30 < t - 0.06) { ell(a, b + 8 + (n % 4 ? 2 : -2), 2.4, 1.4); fill(`rgba(${GOLD},0.7)`); } }); sage(x, y, 8, now);
      const pass = cl((s - 3.4) / 3.2) * P.length; for (let n = 0; n <= P.length; n++) { const [a, b] = n ? P[n - 1] : [200, 266]; if (pass > n - 0.5 && s > 3.3) bowl(a + (n ? 0 : 20), b + 13, 6.5, 0.8); }
    },
    /** 危难：大水涨上来，他一筐一筐挑土，把堤加高，挡住了身后的村子 */
    flood({ s, now }) {
      const F = 214, up = ramp(s, 0, 5.2), w = lerp(228, 166, up), dike = lerp(216, 150, ramp(s, 0.6, 6)); sky(0.75); hills(188, L, R, 0.7);
      // 水在右边，堤在中间，村子在左边
      g.beginPath(); g.moveTo(230, 700); for (let x = 230; x <= R; x += 8) g.lineTo(x, w + Math.sin(x * 0.05 + now * 1.6) * 3.4); g.lineTo(R, 700); g.closePath(); fill(WATER); for (let k = 0; k < 9; k++) { const pts = []; for (let x = 236; x <= R; x += 8) pts.push([x, w + k * k * 1.7 + k * 3 + Math.sin(x * 0.05 + now * 1.6 + k * 0.7) * (3.4 + k * 0.3)]); path(pts); ink(LAMP, k ? 0.42 - k * 0.035 : 0.95, k ? 0.8 : 1.5); } for (const [x, q] of [[330, 0.2], [420, 0.5], [560, 0.1], [700, 0.7]]) at(x + Math.sin(now * 0.5 + q * 9) * 8, w + 3, Math.sin(now + q * 9) * 0.1, () => { seg(-18, 0, 18, 0, THATCH, 1, 3.4); seg(6, 0, 14, -7, THATCH, 0.9, 1.8); });
      g.fillStyle = '#111a33'; g.fillRect(L, F, 230 - L, 500); seg(L, F, 190, F, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, F + n * n * 2.6, 200, F + n * n * 2.6, PALE, 0.16, 0.6);
      path([[176, F + 90], [176, F], [216, dike], [252, dike], [300, 320], [176, 320]]); g.closePath(); fill('#4a3b2e'); ink(THATCH, 1, 1.6); g.save(); g.clip(); for (let q = 320, m = 0; q > dike; q -= 9, m++) { seg(150, q, 310, q, THATCH, 0.3, 0.8); for (let n = 0; n < 9; n++) { const u = 180 + RND[m * 9 + n][0] * 110; seg(u, q - 4, u + 7, q - 4.6, THATCH, 0.22, 0.8); } } g.restore();
      for (const [x, k] of [[40, 1.1], [116, 1], [-50, 1], [-160, 1.1], [-280, 1], [-380, 1.05]]) hut(x, F + 2, k, 0.7); tree(78, F + 2, 0.9, now); tree(-105, F + 2, 1, now);
      for (const [x, y] of [[30, 240], [62, 252], [98, 244], [18, 262]]) one(x, y, 5, 0.3 + 0.5 * ramp(s, 4, 6.6));
      const trip = s < 6.2 ? mod(s / 1.55, 1) : 0.5, go = trip < 0.5 ? trip * 2 : 2 - trip * 2, P = [[118, F + 16], [170, F - 8], [214, dike - 14]], [x, y] = along(P, go); if (trip <= 0.5 && s < 6.2) { basket(x + 14, y + 6, 8); ell(x + 14, y - 4, 7, 4, 0, Math.PI, TAU); fill('#6b523a'); } pot(128, F + 40, 0.1); basket(112, F + 40, 12); basket(140, F + 44, 12); sage(s < 6.2 ? x : 234, s < 6.2 ? y : dike - 13, 8.5, now);
    },
    /** 四种境地排在一起，他从头走到尾，光一点没变 */
    calm({ s, now }) {
      const F = 196, X = lerp(16, 358, ramp(s, 0.3, 7.2)), f = (x) => F + 38 + Math.sin(x * 0.016) * 3; sky(1); hills(F, L, R, 0.7); ground(F);
      for (const m of [-1, 0, 1]) { const o = m * 400, on = (x) => (m ? 0.5 : ramp(X, x - 60, x - 10)); manor(50 + o, F + 2, 0.52, 1); glow(50 + o, F - 24, 60, 50, GOLD, 0.35 * on(50)); hut(150 + o, F + 2, 0.85, 0.2 + 0.6 * on(150)); path([[138 + o, F - 34], [150 + o, F - 31], [147 + o, F - 21], [139 + o, F - 23]]); g.closePath(); fill('#0a1022'); tent(248 + o, F + 2, 0.95, 0.2 + 0.7 * on(248)); fire(282 + o, F + 6, 0.4, now); hut(338 + o, F + 1, 0.95, 0.4); { const pts = []; for (let x = 300; x <= 398; x += 3) pts.push([x + o, F - 12 + Math.sin(x * 0.17 + now * 2) * 1.8]); path(pts); g.lineTo(398 + o, F + 14); g.lineTo(300 + o, F + 14); g.closePath(); fill(WATER); path(pts); ink(LAMP, 0.95, 1.4); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 6])); ink(LAMP, 0.4 - n * 0.07, 0.8); } } at(378 + o, F - 13 + Math.sin(now * 2) * 1.5, 0.1, () => { seg(-15, 0, 13, 0, THATCH, 1, 3.4); seg(4, 0, 11, -8, THATCH, 1, 1.8); }); for (const x of [102, 200]) seg(x + o, F - 70, x + o, F, PALE, 0.12, 0.8); }
      line(f, L, X, 0.95); line(f, X, R, 0.3, 1.5); for (let n = 0; n < 8; n++) { const x = X - 26 - n * 40; if (x > 0) { ring(x, f(x) - 13, 13, GOLD, 0.34 - n * 0.03, 1); ell(x, f(x) - 13, 3, 3); fill(`rgba(${GOLD},${0.55 - n * 0.05})`); } } sage(X, f(X) - 13, 8.5, now);
    },
    /** 在上位：他从高台上一级一级走下来，光平平地落在每个人身上，没有一个被压暗 */
    high({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 5), S = [[182, 176, 32], [150, 118, 32]]; land(F); village(F, now, 230, 0.6); for (const [y, w, h] of S) { path([[200 - w, y], [200 + w, y], [200 + w + 8, y + h], [200 - w - 8, y + h]]); g.closePath(); fill('#24304f'); ink(PALE, 0.9, 1.3); for (let q = y + 7; q < y + h; q += 7) seg(200 - w - 3, q, 200 + w + 3, q, PALE, 0.2, 0.6); } home(200, 150, 58, 44); for (let n = 0; n < 9; n++) seg(178 - n * 1.4, 154 + n * 7.5, 222 + n * 1.4, 154 + n * 7.5, GOLD, 0.8, 1.3);
      mat(200, 144, 22); const y = lerp(132, 230, k); glow(200, y + 8, 80 + 180 * k, 50 + 50 * k, GOLD, 0.6); for (let n = 0; n < 5; n++) if (k > n / 5 + 0.1) { ell(200 + (n % 2 ? 5 : -5), 154 + n * 15, 2.6, 1.6); fill(`rgba(${GOLD},0.8)`); }
      const P = [[60, 236], [92, 258], [128, 240], [152, 264], [246, 264], [274, 240], [310, 258], [342, 236], [20, 256], [380, 256]]; P.forEach(([x, Y], n) => { const q = ramp(k, 0.35 + RND[n][0] * 0.2, 0.75 + RND[n][0] * 0.2); one(x, Y + 9 * (1 - q), 5.6, 0.05 + 0.9 * q); }); sage(200, y, 9, now);
    },
    /** 在下位：别人捧着礼物往高台上攀，他留在自己的席上做自己的事 */
    low({ s, now }) {
      const F = 222, X = 296, T = 128; land(F); village(F, now, 230, 0.6); tree(28, F + 2, 1, now); tower(X, T, F, 52); mat(X, T - 10, 26); king(X, T - 24, 9.5, now);
      const C = [[196, F + 14], [226, F - 4], [238, 184], [246, 146], [262, T - 6]]; for (let n = 0; n < 6; n++) { const q = cl(ramp(s, 0.2 + n * 0.5, 4 + n * 0.55) * (0.98 - n * 0.17)), e = n % 2 ? 1 : 0, [a, b] = along(C, q), x = e ? 2 * X - a : a; if (!n || n === 1) { path((e ? C.map(([u, v]) => [2 * X - u, v]) : C).map(([u, v]) => [u, v + 7])); ink(THATCH, 0.8, 1.6); } one(x, b, 5.2, 0.08); bale(x + (e ? -9 : 9), b - 1, 11, 9, 1); } // 攀着绳子往上送礼
      const W = ramp(s, 0.6, 6.4); glow(104, F + 10, 90, 60, GOLD, 0.45); mat(104, F + 24, 32); desk(132, F + 20, 36, 11); slips(104, F + 20, 52, 38, W); sage(82, F + 8, 9, now); for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); if (s < 6.6) { ell(lerp(86, 106 + 44 * W, t), F + 2 - Math.sin(Math.PI * t) * 12, 1.5, 1.5); fill(`rgba(${GOLD},${Math.sin(Math.PI * t)})`); } }
    },
    /** 端正自己：一排木桩都歪着，他拿垂线比着，只扶正自己这一根。第二刻：怨气冒出来，指天、指人，都收回来化成金光 */
    plumb({ s, now, p, B }) {
      const F = 228, T = B.p.blame, k = T ? 1 : ramp(s, 1.2, 5.4), H = 112; land(F); for (const x of [-60, -330, 470, 740]) tree(x, F + 2, 1, now); hut(-200, F + 2, 1, 0.6); hut(610, F + 2, 1, 0.6);
      const post = (x, rot, c, lit) => at(x, F + 8, rot, () => { g.beginPath(); g.rect(-6, -H, 12, H); fill(lit > 0.5 ? '#6a5530' : WOOD); ink(c, 0.95, 1.3); for (const q of [-3, 1, 4]) seg(q, -H + 6, q, -8, c, 0.3, 0.7); });
      [[52, 0.22], [118, -0.19], [288, 0.17], [352, -0.24], [-20, 0.12], [420, 0.2], [530, -0.16], [-120, -0.2], [-260, 0.2], [670, 0.16]].forEach(([x, r], n) => { post(x, r, PALE, 0); one(x + (r > 0 ? -20 : 20), F + 22 + (n % 2) * 8, 5, 0.15); });
      glow(200, F - 50, 90, 110, GOLD, 0.5 * k); post(200, 0.24 * (1 - k), GOLD, k);
      const sw = T ? 0 : Math.sin(now * 2.6) * 0.09 * (1 - ramp(s, 0.4, 4.6)); for (const e of [-1, 1]) seg(200 + e * 2, 96, 238, 96, THATCH, 1, 3); at(232, 97, sw, () => { seg(0, 0, 0, 118, LAMP, 0.95, 1.1); path([[-5, 118], [5, 118], [0, 132]]); g.closePath(); fill('#6b7694'); ink(LAMP, 1, 1.2); }); seg(238, 96, 238, F + 8, THATCH, 0.9, 2.6); // 垂线和石坠
      const Y = F + 16, X = 174; if (T) { const out = ramp(s, 0.2, 2), turn = ramp(s, 2.6, 5.2), len = out * (1 - turn); for (let n = 0; n < 7; n++) { const a = [-Math.PI / 2 - 0.22, -Math.PI / 2, -Math.PI / 2 + 0.22, Math.PI + 0.12, Math.PI - 0.08, 0.06, -0.12][n], far = n < 3 ? 160 : 118, pts = []; for (let q = 12; q <= 12 + far * len; q += 5) { const w = Math.sin(q * 0.11 - now * 3 + n) * 4; pts.push([X + Math.cos(a) * q - Math.sin(a) * w, Y + Math.sin(a) * q * (n < 3 ? 1 : 0.8) + Math.cos(a) * w]); } if (pts.length > 1) { path(pts); ink(RED, 0.95, 2.2); const [u, v] = pts.at(-1); light(u, v, 2.6, RED, 1); } } for (let n = 0; n < 3; n++) ring(X, Y, 16 + n * 13 * turn + Math.sin(now * 1.4 + n), GOLD, turn * (0.9 - n * 0.26), 1.3); glow(X, Y, 130 * turn, 90 * turn, GOLD, 0.6 * turn); } sage(X, Y, 9, now);
    },
    /** 平地上一间小屋，他坐在门前，星星转过去，月亮走过去，不着急 */
    wait({ s, now }) {
      const F = 222, t = ramp(s, 0, 7.6), C = [200, 96]; sky(0.55); for (let n = 0; n < 34; n++) { const r = 24 + n * 13, a0 = RND[n][0] * TAU + t * 0.9, len = 0.12 + 0.75 * t; g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + F - 24); g.clip(); g.beginPath(); g.arc(C[0], C[1], r, a0 - len, a0); ink(LAMP, 0.34, 0.8); ell(C[0] + Math.cos(a0) * r, C[1] + Math.sin(a0) * r, 1.4, 1.4); fill(`rgba(${LAMP},0.95)`); g.restore(); }
      moon(lerp(60, 344, t), 92 - Math.sin(Math.PI * t) * 46, 1); hills(F, L, R, 1); ground(F); hut(140, F + 2, 1.7, 0.85); tree(64, F + 2, 1.2, now); for (const [x, k] of [[-60, 1], [-250, 1], [470, 1], [650, 1]]) hut(x, F + 2, k, 0.4); for (const x of [-150, -340, 380, 560, 750]) tree(x, F + 2, 1, now); for (let n = 0; n < 12; n++) millet(262 + n * 12, F + 5 + (n % 3) * 3, 0.9, now);
      line(() => F + 32, L, R, 0.95); mat(210, F + 22, 24); glow(210, F + 10, 100, 56, GOLD, 0.5); bowl(246, F + 26, 7, 0.6, 1, now); sage(210, F + 7, 9, now);
    },
    /** 冒险：红光顺着悬崖外的枯枝往前爬，去够枝头那块玉；枝子已经裂了 */
    risk({ s, now }) {
      const k = ramp(s, 0.4, 5.6), sag = k * 0.2 + Math.sin(now * 5) * 0.012 * k; sky(0.9); hills(196, L, R, 0.7);
      const face = [[150, 130], [158, 152], [144, 178], [156, 206], [138, 238], [150, 272], [134, 320]]; path([[L, 128], ...face, [130, 700], [L, 700]]); g.closePath(); fill('#1a2442'); ink(PALE, 0.95, 1.5); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n], x = 140 - a * a * 520, y = 142 + b * 150; path([[x, y], [x - 8 - c * 10, y + 10], [x - 4, y + 24]]); ink(PALE, 0.28, 0.9); } tree(40, 130, 1.1, now); hut(-40, 130, 1, 0.5); for (const x of [-120, -220, -330]) tree(x, 130, 1, now);
      const far = [[330, 330], [344, 270], [334, 232], [352, 208], [R, 214]]; path([[330, 700], ...far, [R, 700]]); g.closePath(); fill('#141d38'); ink(PALE, 0.6, 1.1); { const q = g.createLinearGradient(0, 210, 0, 300); q.addColorStop(0, 'rgba(8,12,26,0)'); q.addColorStop(1, 'rgba(4,7,16,0.95)'); g.fillStyle = q; g.fillRect(138, 200, 200, 300); }
      at(138, 134, sag, () => { path([[-30, 6], [10, 0], [70, -10], [120, -12], [172, -24]]); ink('110,88,56', 1, 7); path([[-30, 6], [10, 0], [70, -10], [120, -12], [172, -24]]); ink(THATCH, 0.7, 1.6); for (const [x, y, a, b] of [[60, -8, 78, -34], [104, -12, 122, -36], [134, -15, 150, 4]]) seg(x, y, a, b, '140,112,72', 1, 2.4); seg(172, -24, 172, -8, GOLD, 0.8, 1); glow(172, 2, 50, 50, LEAF, 0.7); ring(172, 2, 9, LEAF, 1, 4.4); ring(172, 2, 11.4, LAMP, 0.7, 0.8); // 玉璧
        if (k > 0.45) { const c = ramp(k, 0.45, 1); path([[16, -4], [20, 1], [16, 5], [21, 9]]); ink(RED, c, 2); path([[27, -5], [24, 0], [29, 4]]); ink('10,14,28', c, 2.4); for (let n = 0; n < 3; n++) { ell(18 + n * 5, 14 + mod(now * 30 + n * 19, 60), 1.6, 1.6); fill(`rgba(${THATCH},${c * 0.8})`); } }
        const x = lerp(-18, 142, k); petty(x, -9 - x * 0.09 - 6, 8.5, now); });
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.45 + n / 6, 1); if (k > 0.2) { path([[152 + n * 3, 150 + t * 170], [158 + n * 3, 148 + t * 170], [157 + n * 3, 155 + t * 170]]); g.closePath(); fill('#4a5880'); ink(PALE, 0.9 * (1 - t), 0.9); } }
    },
    /** 射箭：没中靶心。第二刻不去怪靶子，光从靶子回到自己身上，把歪了的弓端平 */
    bow({ s, now, B }) {
      const F = 222, T = B.p.back, X = 84, Y = 170, HIT = [HOU[0] + 24, HOU[1] - 28], draw = T ? 0 : ramp(s, 0.2, 1.7), shot = T ? 1 : cl((s - 2) / 0.7), fix = T ? ramp(s, 3.6, 6) : 0, tilt = -0.2 * (1 - fix); land(F); for (const x of [-70, -200, -340, 470, 600, 740]) tree(x, F + 2, 1, now); hut(-135, F + 2, 0.95, 0.6); hut(535, F + 2, 0.95, 0.6); target(F);
      const pull = T ? 20 * ramp(s, 6, 7.4) : 20 * draw * (shot > 0 ? 0 : 1); at(X, Y, tilt, () => { g.beginPath(); g.moveTo(8, -56); g.quadraticCurveTo(38, -34, 26, 0); g.quadraticCurveTo(38, 34, 8, 56); ink('20,24,40', 1, 7); ink(THATCH, 1, 4); path([[2, -60], [8, -56]]); ink(THATCH, 1, 3); path([[2, 60], [8, 56]]); ink(THATCH, 1, 3); path([[8, -56], [8 - pull, 0], [8, 56]]); ink(LAMP, 0.95, 1.1); if (!T && shot <= 0) arrow(40 - pull, 0, 0); if (T && s > 5.8) dim(ramp(s, 5.8, 6.4), () => arrow(44 - pull, 0, 0)); });
      if (shot > 0) { const t = shot, x = lerp(X + 40, HIT[0], t), y = lerp(Y - 8, HIT[1], t) - Math.sin(Math.PI * t) * 12; if (t < 1) seg(x - 76, y + 6, x - 50, y + 4, LAMP, 0.5, 1); arrow(x + 2, y, lerp(-0.2, -0.06, t), 40); if (t >= 1) for (let n = 0; n < 5; n++) { const a = n * 1.25; seg(HIT[0] + Math.cos(a) * 7, HIT[1] + Math.sin(a) * 7, HIT[0] + Math.cos(a) * 11, HIT[1] + Math.sin(a) * 11, RED, 0.9, 1.2); } }
      if (T) { const go = ramp(s, 0.4, 3.2), C = bez(HIT[0] - 6, HIT[1] + 4, 210, 40, X, Y, 40), n = Math.max(2, Math.round(go * 40)); path(C.slice(0, n)); ink(GOLD, 0.5, 5); path(C.slice(0, n)); ink(GOLD, 1, 1.8); const [a, b] = along(C, go); light(a, b, 4, GOLD, 1); const q = ramp(s, 3, 4.6); for (let m = 0; m < 3; m++) ring(X, Y, 18 + m * 13, GOLD, q * (0.95 - m * 0.28), 1.4); if (fix > 0.5) for (let x = X + 52; x < HOU[0] - 12; x += 13) { const v = lerp(Y, HOU[1], (x - X) / (HOU[0] - X)); ell(x, v, 1.6, 1.6); fill(`rgba(${GOLD},${(fix - 0.5) * 2})`); } } sage(X, Y, 9, now); ell(X, F + 6, 24, 5); ink(GOLD, 0.8, 1.2);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
