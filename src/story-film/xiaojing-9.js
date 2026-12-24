// 《孝经》第 9 章的画面：曾子问有没有比孝更大的，孔子举周公祭天为例；爱和敬从小就有，圣人顺着它教；不爱自己的父母是颠倒；君子的一举一动让百姓照着学。
// 孔子 = 金；曾子、百姓 = 蓝白；圣人（古代的明君）、天子 = 紫，年幼的成王 = 小的紫光；周公、诸侯 = 青；君子 = 嫩绿；外人、客人 = 蓝；父母 = 橙，去世的 = 一圈橙光。天只画从上面照下来的光，不画样子。颠倒、败坏 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED } from './xiaojing-kit.js';
import { GREEN, JADE, LORD, MIN, RND, SHI, SIDE, WATER, WOOD, WOODLINE, tools } from './xiaojing-8.js';

export const BEATS = [
  { at: '没有比孝更大的了吗', set: 'ask', dur: 7, p: {} },
  { at: '天地所生的万物里', set: 'beings', dur: 7.5, p: {} },
  { at: '人的行为里，没有比孝更大的', set: 'acts', dur: 8, p: {} },
  { at: '没有比尊敬父亲更大的', set: 'father', dur: 7, p: {} },
  { at: '让父亲和天一同受祭更大', set: 'match', dur: 8, p: {} },
  { at: '做到这件事的，就是周公', set: 'duke', dur: 7, p: {} },
  { at: '后稷和天一同受祭', set: 'suburb', dur: 8, p: {} },
  { at: '在明堂祭祀的时候', set: 'bright', dur: 8, p: {} },
  { at: '都按各自的职分前来帮忙祭祀', set: 'come', dur: 8, p: {} },
  { at: '还有什么比孝更大的呢', set: 'ask', dur: 7, p: { ans: 1 } },
  { at: '绕着父母膝头玩的年纪', set: 'knee', dur: 8, p: {} },
  { at: '一天比一天懂得尊敬他们', set: 'grow', dur: 8, p: {} },
  { at: '圣人就顺着这份尊敬', set: 'both', dur: 8, p: {} },
  { at: '不用板起面孔就能成功', set: 'easy', dur: 8, p: {} },
  { at: '正是根本', set: 'root', dur: 8, p: {} },
  { at: '是天生的', set: 'born', dur: 7, p: {} },
  { at: '君主和臣下那样的道义', set: 'born', dur: 7, p: { rule: 1 } },
  { at: '一代代接续下去', set: 'line', dur: 8, p: {} },
  { at: '恩情没有比这更重的', set: 'weigh', dur: 7.5, p: {} },
  { at: '这叫违背道德', set: 'wrong', dur: 7.5, p: {} },
  { at: '这叫违背礼法', set: 'seat', dur: 7.5, p: {} },
  { at: '百姓就没有可以效法的了', set: 'lost', dur: 8, p: {} },
  { at: '君子也看不起', set: 'tower', dur: 8, p: {} },
  { at: '他说话先想想', set: 'speak', dur: 8, p: {} },
  { at: '做事先想想', set: 'choose', dur: 8, p: {} },
  { at: '他的一进一退都合分寸', set: 'pace', dur: 8, p: {} },
  { at: '拿他当榜样', set: 'copy', dur: 8, p: {} },
  { at: '他的仪态举止没有差错', set: 'fault', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.ask = { ans: 0 }; START.born = { rule: 0 };

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, path, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, dim, bez, part, tree, hut, hall, mat, rect, poly, plain, land, who, elders, flow, care, dome, low, gone, roof, lamp, room, dais, table, bowl, ding, tablet, sheaf, grain, millet, loom, cart, steps, slips, cloth } = T;
  const king = (x, y, r, now, gold = 0.8) => who(x, y, r, now, { c: KING, gold });
  const good = (x, y, r, now, gold = 0.9, a = 1) => who(x, y, r, now, { c: MIN, gold, a });
  const dash = (on) => g.setLineDash?.(on);
  /** 天上照下来的光：一道宽宽的光，不画来源 */
  const above = (x, y, a, w = 40) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -80, 0, y); q.addColorStop(0, `rgba(${GOLD},${0.5 * a})`); q.addColorStop(1, `rgba(${GOLD},${0.1 * a})`); path([[x - w * 0.6, -400], [x + w * 0.6, -400], [x + w, y], [x - w, y]]); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 烟：从 (x, y) 一直升到 y1 */
  const smoke = (x, y, y1, a, now) => { for (let n = -1; n <= 1; n++) { const P = []; for (let q = 0; q <= 22; q++) { const t = q / 22; P.push([x + n * 5 + Math.sin(t * 7 - now * 1.2 + n) * (2 + t * 9), lerp(y, y1, t)]); } path(P); ink(LAMP, 0.5 * a, 1.4); } };
  const fire = (x, y, k, now) => { for (const e of [-1, 1]) seg(x - 13 * k * e, y, x + 13 * k * e, y - 6 * k, WOODLINE, 1, 3.4 * k); glow(x, y - 12 * k, 50 * k, 44 * k, ORA, 0.6); for (const [q, h] of [[-8, 15], [-3, 24], [4, 28], [9, 14]]) { const H = (h + Math.sin(now * 8 + q) * 3) * k, X = x + q * k; g.beginPath(); g.moveTo(X - 5 * k, y - 3 * k); g.quadraticCurveTo(X - 4 * k, y - H * 0.6, X + k, y - H); g.quadraticCurveTo(X + 5 * k, y - H * 0.5, X + 5 * k, y - 3 * k); fill(`rgba(${q % 2 ? '255,214,136' : ORA},0.92)`); } };
  const cut = (x, y, r = 7) => { if (r > 0.5) for (const e of [-1, 1]) seg(x - r * e, y - r, x + r * e, y + r, RED, 1, 2.4); };
  const flower = (x, y, k) => { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(x + Math.cos(t) * 3 * k, y + Math.sin(t) * 3 * k, 2 * k, 2 * k); fill('rgba(244,178,200,0.95)'); } };

  return {
    ask({ s, now, B }) {
      const F = 214, ans = B.p.ans ? ramp(s, 0.4, 4) : 0, k = B.p.ans ? 1 : ramp(s, 1, 4.6), Y = 44; land(F - 14, SIDE, now); room(now, { F, w: 108, h: 80, win: false, warm: 0.3 }); mat(146, F + 16, 20); mat(254, F + 16, 20); who(146, F + 2, 8, now, { gold: 0.5 }); light(254, F + 1, 10, GOLD, 1);
      // 屋顶上面：圣人的种种好品德，一样一点光，最大的那一点是孝。曾子问，有没有比它还大的？（虚线的大圈是空的）孔子回答：没有
      for (const [x, r] of [[56, 4], [92, 6], [128, 4.6], [272, 5.4], [308, 4], [344, 6], [-40, 5], [-96, 4], [440, 5], [500, 4]]) light(x, Y + Math.sin(x) * 14, r, GOLD, 0.35 + 0.35 * k);
      glow(200, Y, 80 + 90 * ans, 60 + 50 * ans, GOLD, 0.4 * k + 0.4 * ans); light(200, Y, 15, GOLD, (0.4 + 0.6 * k) * (1 - ans)); dash([4, 6]); ring(200, Y, 34, LAMP, k * (1 - ans), 1.6); dash([]);
      if (ans > 0.02) { for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.06; seg(200 + Math.cos(t) * 34, Y + Math.sin(t) * 34, 200 + Math.cos(t) * (34 + 16 * ans), Y + Math.sin(t) * (34 + 16 * ans), GOLD, 0.9 * ans, 1.6); } ring(200, Y, 34, GOLD, ans, 2); care(182, Y + 8, 210, Y + 2, ans, now, 13, 3); elders(211, Y + 4, 5.6, ans); light(181, Y + 9, 4.6, LAMP, ans); }
    },

    beings({ s, now }) {
      const F = 186, k = ramp(s, 0.2, 2.6), me = ramp(s, 2.6, 5.6); sky(1); hills(F - 14, L, R, 1); ground(F);
      // 天底下、地上面：树、谷子、花、水、马，各长各的；中间的人最亮
      for (const [x, z] of [[40, 1.9], [82, 1.4], ...SIDE]) tree(x, F + 4, z * k, now); millet([290, 304, 318, 334, 350, 366, 382, 480, 496, 512, -74, -90, -106].map((x, n) => [x, F + 6, 0.9 + RND[n] * 0.2]), now, { h: 46 * k, c: GREEN, ear: k });
      path([[L, 230], [120, 226], [150, 238], [120, 252], [L, 256]]); g.closePath(); fill('#1f4068'); ink(WATER, 0.8, 1.2); for (let n = 0; n < 12; n++) seg(L + 40 + n * 44, 238 + (n % 3) * 5, L + 62 + n * 44, 238 + (n % 3) * 5, WATER, 0.7, 1); horse(318, 246, 0.85, 0.6 + Math.sin(now * 0.8) * 0.06, k); for (let x = 390; x < R; x += 44) flower(x, 240 + RND[x % 90] * 10, k); for (const x of [150, 252]) flower(x, 212, k);
      glow(200, 206, 140 * me, 100 * me, GOLD, 0.6 * me); for (let n = 0; n < 3; n++) ring(200, 206, (24 + n * 13) * me, GOLD, me * (0.9 - n * 0.26), 1.6); who(200, 206, lerp(6, 11, me), now, { gold: me });
    },

    acts({ s, now }) {
      const k = ramp(s, 0.2, 2), big = ramp(s, 2.6, 6); land(174, [], now);
      // 人做的事很多：种地、织布、读书、赶车，各有各的亮；中间照顾父母这件事，光最大
      const small = (x, y, f) => { glow(x, y - 8, 34, 26, GOLD, 0.35 * k); f(); who(x, y, 4.8, now, { a: 0.75 }); };
      for (const dx of [0, 400, -400]) { small(38 + dx, 196, () => millet([[54, 1], [66, 0.9], [78, 1]].map(([x, z]) => [x + dx, 200, z]), now, { h: 30, c: GREEN })); small(368 + dx, 196, () => loom(334 + dx, 200, 0.62)); small(46 + dx, 246, () => slips(82 + dx, 226, 5, 7, 24)); small(312 + dx, 246, () => cart(348 + dx, 252, 0.8, now, 1, 0.3)); }
      glow(200, 206, 170 * big, 100 * big, GOLD, 0.65 * big); for (let n = 0; n < 3; n++) { ell(200, 208, (62 + n * 14) * big, (42 + n * 10) * big); ink(GOLD, big * (0.9 - n * 0.25), 1.5); } mat(222, 220, 26); elders(222, 206, 9); bowl(198, 222, 6.5, now, 1); care(172, 208, 222, 204, big, now, 28, 4, 1, 1.7); who(170, 208, 8.6, now, { gold: big });
    },

    father({ s, now }) {
      const F = 210, k = ramp(s, 1.2, 5), y = lerp(F + 6, F + 20, ramp(s, 0.2, 1.8)); land(F - 12, SIDE, now); room(now, { F, w: 130, h: 118, win: false, warm: 0.4 }); lamp(94, F, now, 1); lamp(306, F, now, 1);
      // 父亲坐在高处，孩子在下面，低下来，把敬意送上去
      dais(200, F - 48, 30, 3, 16); mat(200, F - 52, 22); glow(200, F - 68, 110, 70, GOLD, 0.5 * k); light(200, F - 67, 12.5, ORA, 1); dome(200, F - 68, k, 24, 1, 3); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) flow(bez(200 + e * 8, y - 6, 200 + e * (90 + n * 18), F - 14, 200 + e * 16, F - 66, 24), k, now, 0.9 - n * 0.3, 1.5); who(200, y, 8, now, { gold: k }); low(200, F + 33, k, 24);
    },

    match({ s, now }) {
      const F = 214, a = ramp(s, 0.4, 2.6), up = ramp(s, 2.4, 6.2), y = lerp(132, 60, up); sky(1); above(150, 150, a, 44); hills(F - 16, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 左边是天的光，从上面照到祭台；右边是父亲。父亲那圈光升上去，升到和天的光一样高
      dais(200, 176, 104, 3, 13); table(150, 176, 56, 22, GOLD); table(250, 176, 56, 22, GOLD); for (const x of [138, 162]) bowl(x, 154, 6, now, a); for (const x of [230, 270]) bowl(x, 154, 6, now, up); glow(150, 60, 70, 60, GOLD, 0.7 * a); light(150, 60, 15, GOLD, a);
      tablet(250, 154, 7.5, 1); gone(250, y, 15, 0.5 + 0.5 * up, now); for (let q = 126; q > y + 24; q -= 7) { ell(250, q, 1.7, 1.7); fill(`rgba(${ORA},0.9)`); } dash([4, 5]); seg(172, 60, 226, 60, GOLD, 0.8 * up, 1.4); dash([]); who(200, 236, 8, now, { gold: a }); mat(200, 249, 18); care(200, 232, 250, 160, up, now, 4, 1, 0.8);
    },

    duke({ s, now }) {
      const F = 200, k = ramp(s, 1, 4); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); room(now, { F, h: 134, win: false, warm: 0.2 });
      // 宝座上是年幼的侄子，小小一点紫光；周公在他旁边，替他办事，几个大臣来听
      glow(200, F - 60, 90, 50, KING, 0.4); dais(200, F - 44, 34, 3, 15); mat(200, F - 48, 24); who(200, F - 58, 4.8, now, { c: KING, gold: 0.4 }); glow(278, F - 8, 100 * k + 20, 60, LORD, 0.5); who(278, F - 8, 11, now, { c: LORD, gold: k }); table(278, F + 38, 98, 18); slips(278, F - 4 + 10, 9, 8, 13 + 1, k); care(272, F - 16, 202, F - 62, k, now, 18, 2);
      for (const [x, y] of [[56, 222], [98, 236], [142, 222]]) { flow(bez(250, F, 200, 196, x + 8, y - 6, 20), k, now, 0.7, 1.2); mat(x, y + 11, 15); who(x, y, 5.4, now, { c: MIN, a: 0.8, gold: 0.5 * k }); }
    },

    suburb({ s, now }) {
      const F = 218, up = ramp(s, 0.6, 3.6), j = ramp(s, 3, 6.4), y = lerp(120, 48, j); sky(1); above(168, 150, 0.4 + 0.6 * j, 40); hills(F - 30, L, R, 1); plain(F - 30);
      // 郊外空地上的土台，烧起柴火，烟一直升到天上；后稷是教人种谷子的始祖，他的木牌旁边是谷子
      for (let x = L + 10; x < R; x += 17) if (Math.abs(x - 200) > 132) millet([[x, 236 + RND[(x + 420) % 300 | 0] * 8, 1]], now, { h: 32, c: GREEN }); dais(200, 178, 70, 4, 12, 17); fire(168, 178, 0.95, now); smoke(168, 146, lerp(140, -60, up), 0.9, now);
      table(238, 178, 56, 18, GOLD); tablet(238, 160, 8, 1); for (const e of [-1, 1]) sheaf(238 + e * 21, 160, 0.75); gone(238, y, 13, 0.4 + 0.6 * j, now); for (let q = 126; q > y + 20; q -= 7) { ell(238, q, 1.6, 1.6); fill(`rgba(${ORA},0.9)`); } glow(168, 48, 60, 50, GOLD, 0.7 * j); light(168, 48, 13, GOLD, j); who(200, 240, 8, now, { c: LORD, gold: 0.9 }); mat(200, 253, 18);
    },

    bright({ s, now }) {
      const F = 214, k = ramp(s, 0.2, 2.4), j = ramp(s, 2.4, 6), D = F - 24; sky(1); hills(F - 12, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 明堂：天子行大礼的殿堂，两层屋顶。里面两张祭桌并排，一张照着天上的光，一张是文王的牌位
      dais(200, D, 128, 2, 12, 12); rect(82, 104, 236, D - 104, '#121a34', PALE, 0.5, 0.9); glow(200, 150, 130, 50, GOLD, 0.25 + 0.4 * j); for (const x of [82, 200, 318]) rect(x - 3.5, 104, 7, D - 104, WOOD, WOODLINE, 0.95, 1); roof(200, 104, 156, 30); rect(138, 56, 124, 18, '#1a2544', PALE, 0.8, 1); roof(200, 56, 88, 26);
      for (const x of [142, 258]) table(x, D, 74, 22, GOLD); for (const x of [120, 164]) ding(x, D - 22, 6); glow(142, D - 50, 44, 36, GOLD, j); light(142, D - 48, 11, GOLD, j); tablet(258, D - 22, 8, 0.3 + 0.7 * j); gone(258, D - 64, 9, 0.2 + 0.8 * j, now); for (const x of [234, 282]) bowl(x, D - 22, 6, now, j);
      mat(200, 253, 18); who(200, 240, 8.4, now, { c: LORD, gold: k }); for (const e of [-1, 1]) lamp(200 + e * 166, F + 14, now, 1, 40);
    },

    come({ s, now }) {
      const F = 150, go = cl(s / 6.6); sky(1); hills(F - 10, L, R, 1); plain(F - 10); dais(200, F - 18, 40, 3, 11, 12); fire(200, F - 18, 0.7, now); smoke(200, F - 40, -60, 0.8, now); gone(232, 60, 10, 0.9, now); light(168, 60, 10, GOLD, 0.9); poly([[190, 165], [210, 165], [262, 290], [138, 290]], '#26325a', PALE, 0.5, 1);
      // 诸侯从四方来，各带自己分内的东西：谷子、丝绸、玉璧、陶器、粮食
      for (const [y, z, d] of [[196, 0.92, 0], [238, 1.1, 14]]) for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const x = 200 + e * (lerp(150, 52, go) + d + n * 74 * z), kind = (n + (e > 0 ? 2 : 0) + (y > 200 ? 1 : 0)) % 5, X = x + e * 24 * z, Y = y + 9 * z; who(x, y, 5.8 * z, now, { c: LORD, gold: 0.4 + 0.6 * go }); if (kind === 0) sheaf(X, Y, 0.9 * z); if (kind === 1) cloth(X, Y, 20 * z); if (kind === 2) ring(X, Y - 10 * z, 7 * z, JADE, 1, 4 * z); if (kind === 3) jar(X, Y, 25 * z, 0.95); if (kind === 4) grain(X, Y, 0.62 * z); }
    },

    knee({ s, now }) {
      const F = 206, k = cl(s / 6.4), t = now * 0.9; land(F - 14, SIDE, now); room(now, { F, w: 118, h: 100, win: false, warm: 0.5, top: WOODLINE }); mat(200, F + 14, 62); glow(200, F - 6, 110, 60, ORA, 0.5);
      // 父母坐着，小小的孩子绕着他们膝头转，一圈一圈，都是亲爱
      const spot = (u) => [200 + Math.cos(u) * 52, F + 4 + Math.sin(u) * 15], [x, y] = spot(t), kid = () => { who(x, y, 6.2, now); };
      const trail = (front) => { for (let n = 1; n < 60 * k + 8; n++) { const u = t - n * 0.1, [a, b] = spot(u); if ((Math.sin(u) > 0) === front) { const r = 2.1 - n * 0.02; ell(a, b, r, r); fill(`rgba(${GOLD},${0.95 - n * 0.012})`); } } };
      trail(false); if (Math.sin(t) <= 0) kid(); elders(200, F - 4, 12, 1, 3); trail(true); if (Math.sin(t) > 0) kid(); for (const e of [-1, 1]) flow(bez(x, y - 6, (x + 200) / 2, F - 46, 200 + e * 17, F - 14, 20), k, now, 0.85, 1.3);
    },

    grow({ s, now }) {
      const F = 202, go = cl(s / 6.8), u = Math.PI * (1.12 + 0.76 * go); land(F - 14, SIDE, now);
      // 三段日子：孩子一回比一回大，端来的一回比一回多，敬意一回比一回高
      g.beginPath(); g.arc(200, 224, 180, Math.PI * 1.08, Math.PI * 1.92); ink(GOLD, 0.4, 1); T.sun(200 + Math.cos(u) * 180, 224 + Math.sin(u) * 180, 9, now);
      [[66, 3.8, 1], [200, 5.8, 2], [334, 8.2, 3]].forEach(([X, r, n], m) => { const q = ramp(s, 0.2 + m * 2, 2.2 + m * 2), Y = F - 6 - m * 7; dim(0.35 + 0.65 * q, () => { g.save(); g.beginPath(); g.rect(X - 65, 0, 130, 400); g.clip(); room(now, { X, F, w: 50, h: 76, warm: 0.25 + 0.3 * q, win: false, top: WOODLINE }); g.restore(); dais(X + 14, Y, 24, 1, 6 + m * 7, 5); mat(X + 14, Y - 4, 17); elders(X + 14, Y - 16, 7.4); glow(X + 14, Y - 14, 44, 16, GOLD, 0.95 * q); for (let i = 0; i < n; i++) bowl(X - 2 + i * 14, F + 20, 5, now, 1); who(X - 32, F + 10, r, now, { gold: 0.3 + 0.23 * n }); }); });
    },

    both({ s, now }) {
      const F = 192, a = ramp(s, 0.4, 2.6), b = ramp(s, 2.4, 5.6); land(F - 14, SIDE, now); room(now, { X: 200, F, w: 66, h: 76, warm: 0.5, win: false, top: WOODLINE }); mat(200, F - 2, 26); elders(200, F - 16, 8.4); light(162, F, 4.6, LAMP, 1); light(238, F, 4.6, LAMP, 1); glow(200, F - 14, 58, 19, GOLD, 0.95 * a); care(238, F, 208, F - 14, a, now, 16, 2);
      // 一家人里本来就有的敬和爱；圣人顺着它，左边教人敬，右边教人爱
      glow(200, 232, 60, 34, KING, 0.4); mat(200, 247, 20); king(200, 232, 9, now, 0.9);
      for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const X = 200 + e * (82 + n * 82), Y = 226 + (n % 2) * 14, q = ramp(b * 1.5 - n * 0.1, 0, 0.7); flow(bez(200 + e * 14, 226, 200 + e * 50, 196, X - e * 18, Y - 14, 22), n < 2 ? q : 0, now, 0.8, 1.3); who(X - 15, Y + 3, 5, now, { gold: q }); elders(X + 14, Y, 5, 0.5 + 0.5 * q); if (e < 0) { glow(X + 14, Y, 40, 14, GOLD, 0.95 * q); low(X - 15, Y + 13, q, 11); } else care(X - 15, Y + 1, X + 14, Y - 2, q, now, 16, 3, 1, 1.4); }
    },

    easy({ s, now }) {
      const F = 172, off = ramp(s, 0.8, 3.2), on = ramp(s, 2.6, 6.4); sky(1); hills(F - 6, L, R, 1); ground(F); for (let n = 0; n < 15; n++) { const x = L + 40 + n * 84; if (Math.abs(x - 200) > 120) hut(x, F + 4, 1, 0.3 + 0.7 * on); } hall(200, F + 4, 0.95); glow(200, F - 26, 60, 34, KING, 0.4); king(200, F - 26, 7, now, 0.9);
      // 门前架子上的红棍子，一根根放倒、收起来不用；人们自己就互相敬爱
      for (const e of [-1, 1]) { const X = 200 + e * 58; for (let n = 0; n < 5; n++) { const t = ramp(off * 1.6 - n * 0.14, 0, 0.8); at(X - e * (14 - n * 7), F + 30 + t * (n * 3 - 6), t * 1.52 * e, () => seg(0, 0, 0, -38, t > 0.6 ? PALE : RED, lerp(0.95, 0.5, t), 3)); } seg(X - 22, F + 8, X + 22, F + 8, WOODLINE, 0.9 * (1 - off), 2.4); }
      for (let n = 0; n < 14; n++) { const X = L + 34 + n * 92, Y = 230 + (n % 2) * 14, q = ramp(on * 1.4 - RND[n] * 0.4, 0, 1), d = lerp(32, 17, q); for (const e of [-1, 1]) who(X + e * d, Y, 5.4, now, { a: 0.6 + 0.4 * q, gold: q }); care(X - d, Y, X + d, Y, q, now, 18, 2); }
    },

    root({ s, now }) {
      const F = 178, X = 200, k = ramp(s, 0.4, 3), up = ramp(s, 2.6, 6.4); sky(1); hills(F, L, R, 1); g.fillStyle = '#2c2434'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, WOODLINE, 0.95, 1.8); for (let n = 0; n < 170; n++) { ell(L + RND[n] * (R - L), F + 10 + RND[n + 200] * 104, 1.4 + RND[n + 400] * 2, 1.1 + RND[n + 400]); ink(WOODLINE, 0.3, 0.8); }
      for (const [x, z] of SIDE) tree(x, F + 2, z, now);
      // 一棵大树，根扎在「孩子爱父母」这里；光从根上来，枝叶才茂盛
      for (const [e, w, y] of [[-1, 92, 30], [-1, 60, 58], [-1, 26, 74], [1, 26, 74], [1, 60, 58], [1, 92, 30]]) { const P = bez(X, F, X + e * w * 0.3, F + y * 0.4, X + e * w, F + y, 20); path(P); ink(WOODLINE, 0.8, 4); path(part(P, k)); ink(GOLD, 0.95, 1.8); if (k > 0.9) for (let m = 0; m < 2; m++) light(...P[Math.floor((1 - ((now * 0.25 + m * 0.5 + w * 0.01) % 1)) * 20)], 1.7, GOLD, 0.95); }
      glow(X, F + 44, 90, 46, GOLD, 0.6 * k); elders(X + 16, F + 44, 8.4); care(X - 26, F + 46, X + 14, F + 42, k, now, 14, 3); who(X - 27, F + 46, 6.6, now, { gold: k });
      poly([[X - 11, F + 2], [X - 6, 96], [X + 6, 96], [X + 11, F + 2]], WOOD, WOODLINE, 1, 1.5); for (let n = -1; n <= 1; n++) flow([...Array(13)].map((_, m) => [X + n * 3, F - m * 6]), cl(up * 3), now, 0.9, 1.4); for (const [e, x, y] of [[-1, 46, 92], [1, 48, 88], [-1, 26, 66], [1, 26, 62]]) { path(bez(X, 124, X + e * x * 0.3, y + 16, X + e * x, y, 12)); ink(WOODLINE, 1, 4); }
      for (const [x, y, r] of [[-60, 88, 26], [60, 84, 27], [-32, 56, 29], [34, 52, 29], [0, 32, 27], [0, 74, 26]]) { const q = r * lerp(0.62, 1, up), sw = Math.sin(now * 0.8 + x) * 1.2; ell(X + x + sw, y, q, q * 0.9); fill('#1b3548'); ink(up > 0.5 ? '176,222,170' : '110,150,150', 1, 1.4); } for (let n = 0; n < 16; n++) { const t = n * 2.4, r = 12 + n * 4.6; light(X + Math.cos(t) * r, 62 + Math.sin(t) * r * 0.62, 2.6, GOLD, ramp(up * 1.6 - n * 0.05, 0.3, 0.8)); }
    },

    born({ s, now, p, B }) {
      const F = 208, X = 200, r = p.rule, k = B.p.rule ? 1 : ramp(s, 1.2, 4), d = B.p.rule ? ramp(s, 2.2, 5.6) : 0, Y = lerp(F - 8, F - 40, r); land(F - 14, SIDE, now);
      // 夜里一间屋，父亲身边多了一点小小的光；线是从父亲自己身上长出来的。后来屋子变成宫殿的样子：父亲像君主坐在高处，孩子像臣下在下面
      dim(1 - r, () => room(now, { X, F, w: 104, h: 96, win: false, warm: 0.45, top: WOODLINE })); dim(r, () => { room(now, { X, F, w: 128, h: 122, win: false, warm: 0.3 }); for (const e of [-1, 1]) { rect(X + e * 78 - 3, F - 122, 6, 122, '#2a3960', PALE, 0.8, 1); lamp(X + e * 104, F, now, 1, 40); } }); if (r > 0.05) dais(X, Y + 14, 32, 2, 13 * r, 12);
      mat(X, Y + 12, 26); glow(X, Y, 90, 60, ORA, 0.5); light(X, Y, 11.5, ORA, 1); const x = lerp(X + 48, X, r), y = lerp(F + 8, F + 24, r), P = bez(X + 6, Y + 3, (X + x) / 2 + lerp(12, 74, r), lerp(F - 26, F - 14, r), x, y, 26); path(part(P, k)); ink(ORA, 0.95, 2.2); if (k > 0.9) light(...P[Math.floor(((now * 0.4) % 1) * 26)], 2.2, ORA, 1); glow(x, y, 40, 30, GOLD, 0.6 * k); who(x, y, lerp(5, 7, r) * (0.4 + 0.6 * k), now, { gold: 0.5 + 0.5 * d }); dome(X, Y - 1, d, 21, 1, 3); if (d > 0.02) low(x, y + 13, d, 20);
    },

    line({ s, now }) {
      const k = cl(s / 7); land(206, [], now); for (const [x, z] of [[20, 1], [96, 1.1], [-60, 1.1], [-150, 1], [-240, 1.1], [-330, 1], [470, 1], [560, 1.1], [650, 1], [740, 1.1]]) hut(x, 222, z, 0.7);
      // 一代接一代：最上面是去世的祖先，一代生下一代，线一直没有断
      const G = [[-160, -6], [-90, 14], [-20, 36], [44, 62], [108, 92], [176, 128], [246, 164], [318, 202], [390, 236], [470, 250], [550, 252]]; glow(200, 140, 260, 90, GOLD, 0.25 * k); G.forEach(([x, y], m) => { const q = ramp(k * 9 - m + 1.5, 0, 1); if (m) { const [a, b] = G[m - 1]; flow(bez(a + 12, b + 2, (a + x) / 2 + 12, (b + y) / 2 - 22, x - 12, y - 4, 24), q, now, 1, 2.2, ORA); } if (q > 0.02) { if (m < 5) { gone(x - 7, y, 7, q, now); gone(x + 10, y + 1, 7, q, now); } else if (m < 7) { elders(x + 2, y, 9, q, 2.7); ring(x + 2, y, 30, GOLD, 0.7 * q, 1.2); } else who(x, y, m === 7 ? 8.4 : 5.6, now, { a: q, gold: 1 }); } });
    },

    weigh({ s, now }) {
      const F = 222, tip = ramp(s, 1.8, 4.8), a = lerp(0.13, -0.16, tip) + Math.sin(now * 1.3) * 0.006, Y0 = 56, dx = 104 * Math.cos(a), dy = 104 * Math.sin(a), A = [200 - dx, Y0 - dy], Z = [200 + dx, Y0 + dy]; land(F - 24, SIDE, now); glow(200, 130, 180, 110, GOLD, 0.2);
      // 一架天平：右边堆着玉、布和粮食，左边是父亲对孩子的恩情；左边更重
      seg(200, F + 4, 200, Y0 - 8, WOODLINE, 1, 5); rect(168, F + 2, 64, 8, WOOD, WOODLINE, 0.95, 1.2); seg(...A, ...Z, WOODLINE, 1, 5); ell(200, Y0, 5, 5); fill(`rgba(${GOLD},1)`);
      const pan = ([x, y], f) => { const Y = y + 100; for (const e of [-1, 1]) seg(x, y, x + e * 42, Y, PALE, 0.8, 1); f(x, Y); g.beginPath(); g.moveTo(x - 46, Y); g.quadraticCurveTo(x, Y + 20, x + 46, Y); g.closePath(); fill('#54603c'); ink(GOLD, 1, 1.5); };
      pan(A, (x, Y) => { glow(x, Y - 16, 80, 60, GOLD, 0.6 * tip + 0.2); care(x - 12, Y - 16, x + 18, Y - 9, 1, now, 12, 2); light(x - 12, Y - 13, 11.5, ORA, 1); light(x + 18, Y - 8, 5, LAMP, 1); }); pan(Z, (x, Y) => { cloth(x - 21, Y, 26); cloth(x - 20, Y - 13, 22); grain(x + 22, Y, 0.66); jar(x + 1, Y, 24, 1); ring(x - 19, Y - 34, 7, JADE, 1, 4); });
    },

    wrong({ s, now }) {
      const F = 204, go = ramp(s, 0.4, 2.8), k = ramp(s, 2.6, 5), x = lerp(120, 236, go); land(F - 14, SIDE, now); for (const X of [-110, 510]) hut(X, F, 1.1, 0.5);
      // 他从自己家门口走开，父母坐在暗下来的屋里；他把一道道的爱都送给了别人
      room(now, { X: 74, F, w: 58, h: 74, win: false, warm: 0.2 * (1 - k), top: WOODLINE }); mat(66, F + 6, 24, PALE); elders(66, F - 7, 8.4, lerp(0.9, 0.32, k)); steps(100, x - 18, F + 28, 0.9, RED); dash([4, 6]); path(bez(x - 14, F + 6, 150, F - 34, 88, F - 14)); ink(PALE, 0.6 * k, 1.4); dash([]); cut(154, F - 13, 6 * k);
      [[300, 180], [340, 206], [300, 236], [370, 236], [420, 200], [450, 240]].forEach(([X, Y], n) => { const q = ramp(k * 1.4 - n * 0.07, 0, 0.9); flow(bez(x, F + 14, (x + X) / 2, Math.min(F, Y) - 24, X - 6, Y - 4), q, now, 0.9, 1.5); who(X, Y, 6, now, { c: SHI, gold: q }); }); who(x, F + 16, 8.4, now, { gold: 0.3 }); ring(x, F + 16, 23, RED, k, 1.8);
    },

    seat({ s, now }) {
      const F = 208, k = ramp(s, 1.2, 4.6), x = lerp(140, 222, ramp(s, 0, 2)); land(F - 14, SIDE, now); room(now, { F, h: 134, win: false, warm: 0.22 });
      // 高座上坐着外人，他对着外人行礼；自己的父母被晾在角落的地上
      dais(286, F - 40, 34, 3, 14, 11); mat(286, F - 44, 22); lamp(352, F + 14, now, 1, 30); who(286, F - 58, 8.6, now, { c: SHI, gold: 0.2 }); dome(286, F - 59, k, 20, 1, 3); flow(bez(x, F + 6, 236, F - 60, 268, F - 60), k, now, 0.9, 1.5); who(x, F + 12, 8, now, { gold: 0.2 }); low(x, F + 27, k, 22); ring(x, F + 12, 22, RED, k, 1.8);
      glow(66, F + 8, 60, 34, '4,8,20', 0.8 * k); elders(66, F + 10, 8, lerp(0.8, 0.34, k), 2.7); dash([3, 5]); g.beginPath(); g.arc(66, F + 9, 26, Math.PI * 1.05, Math.PI * 1.95); ink(PALE, 0.7 * k, 1.3); dash([]); cut(66, F - 28, 6 * k);
    },

    lost({ s, now }) {
      const F = 166, go = ramp(s, 0.4, 3.4), k = ramp(s, 3, 6.4), x = lerp(116, 300, go); sky(0.9); hills(F - 6, L, R, 1); ground(F); for (const [X, z] of [[20, 1.2], ...SIDE]) tree(X, F + 4, z, now); hut(74, F + 6, 1.5, 0.4); elders(80, F + 20, 7, 0.5);
      // 上面的人背着父母走，脚印是红的；下面的百姓没有样子可看，脚印往各个方向乱走
      steps(104, x - 16, F + 24, 1, RED); glow(x, F + 16, 60, 40, RED, 0.35); who(x, F + 16, 9, now, { c: KING }); ring(x, F + 16, 24, RED, 0.95, 1.8);
      for (let n = 0; n < 20; n++) { const X0 = L + 34 + n * 62, Y0 = 228 + (n % 2) * 16, t = RND[n + 30] * TAU, d = k * 27, X = X0 + Math.cos(t) * d, Y = Y0 + Math.sin(t) * d * 0.42; for (let q = 0; q < d - 8; q += 6) { ell(X0 + Math.cos(t) * q, Y0 + 7 + Math.sin(t) * q * 0.42, 2, 1.3); fill(`rgba(${PALE},0.8)`); } who(X, Y, 5.4, now, { a: lerp(0.95, 0.5, k) }); }
    },

    tower({ s, now }) {
      const F = 214, up = ramp(s, 0.2, 2.8), k = ramp(s, 2.8, 6.6), N = 7, H = 16, Y = F - up * N * H; sky(0.9); hills(F - 14, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 坏了品德的人坐到高高的台上，台子发着红光；下面的君子转过身，一个个走开
      for (let n = 0; n < N; n++) { const q = cl(up * N - n), w = 74 - n * 6; if (q > 0.02) rect(200 - w, F - (n + q) * H, w * 2, H * q, n % 2 ? '#2b2440' : '#231e38', RED, 0.6, 1.1); } glow(200, Y - 16, 90, 60, RED, 0.5); mat(200, Y - 3, 22, RED); who(200, Y - 16, 9, now, { c: KING }); ring(200, Y - 16, 23, RED, 1, 2); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(200 + Math.cos(t) * 28, Y - 16 + Math.sin(t) * 28, 200 + Math.cos(t) * 36, Y - 16 + Math.sin(t) * 36, RED, 0.8 * up, 1.4); }
      for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const a = 30 + n * 46, x = 200 + e * (a + k * 74), y = 232 + (n % 2) * 14; if (k > 0.05) steps(200 + e * a, x - e * 14, y + 8, 0.8, GOLD); good(x, y, 6.8, now); }
    },

    speak({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 2.4), go = ramp(s, 3.2, 6.4), X = 116, Y = 206; land(F - 22, SIDE, now);
      // 话还没说出口，先在心里过一遍：不好的（红的竹简）留下，好的（金的竹简）才说出去，听的人都高兴
      glow(X, 104, 90, 60, GOLD, 0.3 * k); ell(X, 100, 82, 44); fill('rgba(12,18,40,0.9)'); ink(PALE, 0.9 * k, 1.4); for (const [x, y, r] of [[X - 4, 156, 6], [X - 1, 171, 4], [X, 182, 2.6]]) { ell(x, y, r, r); ink(PALE, 0.9 * k, 1.2); }
      const slip = (x, y, c, a) => dim(a, () => { rect(x - 6, y - 20, 12, 40, c === RED ? '#4a2530' : '#8a744e', c, 1, 1.4); for (let q = -14; q < 14; q += 7) seg(x - 1, y + q, x + 1, y + q + 3, c === RED ? RED : '255,240,200', 0.95, 2); });
      for (const d of [-54, -31, -8]) { slip(X + d, 100, RED, k * lerp(1, 0.6, go)); if (go > 0.4) seg(X + d - 9, 86, X + d + 9, 114, RED, go, 2); } [[22, 0], [46, 1]].forEach(([d, n]) => { const q = ramp(go * 1.5 - n * 0.35, 0, 1), P = bez(X + d, 100, 236, 60 + n * 20, 284 + n * 44, 146, 24); slip(...P[Math.round(q * 24)], GOLD, q > 0.02 ? 1 : k); });
      mat(X, Y + 15, 22); good(X, Y, 9, now); [[262, 206], [304, 222], [348, 206], [286, 246], [334, 248], [400, 226], [450, 210]].forEach(([x, y], n) => { const q = ramp(go * 1.6 - 0.8, 0, 0.7); who(x, y + Math.sin(now * 3 + n) * 1.6 * q, 5.8, now, { a: 0.6 + 0.4 * q, gold: q }); if (q > 0.02) ring(x, y, 17, GOLD, 0.8 * q, 1.2); });
    },

    choose({ s, now }) {
      const F = 156, look = ramp(s, 0.4, 2.8), go = ramp(s, 3.2, 6.8), S = [200, 246], P = [bez(...S, 110, 224, 60, 176), bez(...S, 200, 210, 200, 182), bez(...S, 290, 224, 340, 176)]; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now);
      // 迈步以前先看清楚三条路：两条通到扎人的荆棘，一条走过去能让人高兴；他走这一条
      for (const X of [60, 200]) for (let n = 0; n < 6; n++) { const x0 = X - 34 + n * 9, w = 24 + RND[n] * 10, B2 = bez(x0, 178, x0 + w / 2, 128 + RND[n + 9] * 24, x0 + w, 178, 12); path(B2); ink('206,140,110', 0.9, 1.6); for (let q = 1; q < 12; q += 2) seg(...B2[q], B2[q][0] + (q % 4 === 1 ? 4 : -4), B2[q][1] - 4, '206,140,110', 0.9, 1.2); }
      P.forEach((A, n) => { for (let q = 1; q < 24; q += 2) { ell(...A[q], 1.9, 1.4); fill(`rgba(${n === 2 ? GOLD : PALE},${look * (n === 2 ? 0.95 : 0.6 - 0.25 * go)})`); } }); hut(330, 160, 1, go); hut(386, 162, 0.9, go); glow(346, 180, 90, 46, GOLD, 0.6 * go); const q = ramp(s, 5, 7); for (const [x, y, o] of [[312, 184, 0], [372, 190, 1], [394, 178, 0], [352, 208, 0]]) { const Y = y - Math.abs(Math.sin(now * 3 + x)) * 4 * q; if (o) elders(x, Y, 5.6, 0.5 + 0.5 * q); else who(x, Y, 5.6, now, { a: 0.6 + 0.4 * q, gold: q }); ring(x, Y, 15, GOLD, 0.8 * q, 1.2); }
      const i = Math.round(go * 16); for (let m = 1; m < i; m += 2) { ell(P[2][m][0] - 3, P[2][m][1] + 3, 2.6, 1.6); fill(`rgba(${GOLD},1)`); } good(P[2][i][0], P[2][i][1] - 4, 9, now);
    },

    pace({ s, now }) {
      const F = 172, row = (t) => lerp(F + 10, 262, t), Q = [0.08, 0.27, 0.46, 0.65, 0.84]; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); hall(200, F + 4, 1.3); poly([[130, F + 4], [270, F + 4], [330, 272], [70, 272]], '#1d2a50', PALE, 0.8, 1.2); for (const t of Q) { const y = row(t) + 10, w = lerp(70, 130, (y - F - 4) / (268 - F)); seg(200 - w, y, 200 + w, y, GOLD, 0.6, 1.2); }
      // 堂前的地上一格一格。他往前走，一步一格；退回来，也一步一格，分毫不差
      const u = cl((s - 0.3) / 6.8), fw = cl(u * 2), bk = cl(u * 2 - 1), i = Math.min(4, Math.floor(fw * 5)), j = Math.min(4, Math.floor(bk * 5)), inn = bk <= 0, t = inn ? Q[4 - i] : Q[j], X = inn ? 172 : 228; const foot = (x, v, c) => { for (const e of [-5, 5]) { ell(x + e, row(v) + 3, 4.4, 2.3); fill(`rgba(${c},0.95)`); } }; for (let n = 0; n <= i; n++) foot(172, Q[4 - n], GOLD); if (!inn) for (let n = 0; n <= j; n++) foot(228, Q[n], LAMP); glow(X, row(t) - 8, 50, 34, GOLD, 0.6); good(X, row(t) - 8, 8.4, now);
      for (const e of [-1, 1]) for (let n = 0; n < 7; n++) who(200 + e * (152 + n * 40), 214 + (n % 2) * 26, 5.6, now, { a: 0.5 + 0.5 * u, gold: u });
    },

    copy({ s, now }) {
      const F = 158, a = ramp(s, 0.4, 2.6), b = ramp(s, 2.6, 6.4); land(F, SIDE, now); dais(200, 176, 58, 2, 12); glow(200, 150, 150, 70, GOLD, 0.6 * a); elders(228, 156, 10.5); glow(228, 158, 76, 25, GOLD, 0.95 * a); care(166, 158, 224, 152, a, now, 26, 3, 1, 1.7); good(164, 158, 12, now);
      // 台上，他好好敬爱父母；台下，家家学他的样子，做的一模一样
      for (const [y, z, o] of [[222, 0.72, 0], [252, 0.86, 52]]) for (let x = L + 8 + o; x < R; x += 104) { const q = ramp(b * 1.5 - Math.abs(x - 200) * 0.0011, 0, 0.6); glow(x, y, 44 * z, 28, GOLD, 0.5 * q); elders(x + 15 * z, y - 1, 5.4 * z, 0.5 + 0.5 * q); glow(x + 15 * z, y, 40 * z, 14 * z, GOLD, 0.95 * q); care(x - 17 * z, y, x + 15 * z, y - 2, q, now, 13 * z, 2, 1, 1.1); who(x - 17 * z, y, 6 * z, now, { a: 0.5 + 0.5 * q, gold: q }); }
    },

    fault({ s, now }) {
      const k = cl(s / 7), x = lerp(-10, 300, k); land(150, [], now); K.moon(330, 40, 1); for (const [X, z] of [[46, 1.3], [92, 1], ...SIDE]) tree(X, 160, z, now);
      // 一条长长的路，他一步一步走过来，脚印整整齐齐，没有一步踩歪
      poly([[L, 190], [R, 190], [R, 238], [L, 238]], '#26325a', PALE, 0.7, 1.2); glow(x - 90, 214, 180, 26, GOLD, 0.4); for (let q = L + 6, n = 0; q < x - 18; q += 18, n++) { const y = 214 + (n % 2 ? 6 : -6); ell(q, y, 5.6, 2.8); fill(`rgba(${GOLD},0.95)`); ell(q - 6.6, y, 2.6, 2.2); fill(`rgba(${GOLD},0.95)`); } glow(x, 210, 80, 60, GOLD, 0.6); good(x, 210, 11, now); ring(x, 210, 29, GOLD, ramp(s, 5, 7), 1.8);
      for (let n = 0; n < 19; n++) for (const [Y, r] of [[176, 5], [252, 5.8]]) { const X = L + 30 + n * 66 + (Y > 200 ? 30 : 0), q = cl((x + 30 - X) / 60); who(X, Y, r, now, { a: 0.5 + 0.5 * q, gold: q }); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
