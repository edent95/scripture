// 《出埃及记》第 22 章故事版的画面：贼、田、火、保管的和借来的，谁欠谁、怎么赔；外来人、寡妇孤儿、穷人的外衣；归给上帝的东西。
// 长老（断案的人）稍大的蓝白加一圈，偷了、欠了的人 红，别人 蓝白，妇人 淡粉，外来的人 青。死了 = 光灭了只剩一圈；死了的牲畜 = 卧着、灰下去。上帝没有样子，只有从上面来的光。不画血。
// 布景从 exodus-20.js（树、碎银子、石像）和 exodus-21.js（外衣、牲畜、火把、绳子、棍子）来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, JETHRO, RED, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { ROSE, caseProps } from './exodus-21.js';

const RND = (() => { const r = seeded(2207); return Array.from({ length: 1200 }, () => r()); })();
const LEAF = '156,190,140', GRAPE = '176,130,206', ASH = '142,138,156';

export const BEATS = [
  { at: '夜里贼正在挖洞', set: 'dig', dur: 7, p: { on: 1 } },
  { at: '如果太阳已经照在他身上', set: 'sunup', dur: 7, p: { on: 1 } },
  { at: '贼一定要赔偿', set: 'double', dur: 7.5, p: { on: 1 } },
  { at: '放牲畜到别人的田里', set: 'graze', dur: 8, p: { on: 1 } },
  { at: '火烧着了荆棘', set: 'fire', dur: 8, p: { on: 1 } },
  { at: '交给邻人保管，却', set: 'keep', dur: 8, p: { on: 1 } },
  { at: '如果找不到贼', set: 'before', dur: 7, p: { on: 1 } },
  { at: '这就是那东西', set: 'claim', dur: 7.5, p: { on: 1 } },
  { at: '替人看管牲畜', set: 'oath', dur: 7, p: { on: 1 } },
  { at: '要是被野兽撕碎了', set: 'torn', dur: 7.5, p: { on: 1 } },
  { at: '向邻人借牲畜', set: 'borrow', dur: 7.5, p: { on: 1 } },
  { at: '他一定要交聘礼', set: 'bride', dur: 7, p: { on: 1 } },
  { at: '行巫术的女人', set: 'magic', dur: 7, p: { on: 1 } },
  { at: '向别的神献祭', set: 'other', dur: 7, p: { on: 1 } },
  { at: '寄居的人，你不可亏待他', set: 'stranger', dur: 7.5, p: { on: 1 } },
  { at: '任何寡妇和孤儿', set: 'widow', dur: 7, p: { on: 1 } },
  { at: '他的怒气就要发作', set: 'wrath', dur: 7.5, p: { on: 1 } },
  { at: '不可向他取利息', set: 'loan', dur: 7.5, p: { on: 1 } },
  { at: '要在日落以前还给他', set: 'pledge', dur: 7.5, p: { on: 1 } },
  { at: '他盖着什么睡觉呢', set: 'cover', dur: 7, p: { on: 1 } },
  { at: '你不可咒骂上帝', set: 'curse', dur: 7, p: { on: 1 } },
  { at: '满仓的出产和榨出的汁', set: 'first', dur: 8, p: { on: 1 } },
  { at: '第八天你要把它给我', set: 'eighth', dur: 8, p: { on: 1 } },
  { at: '要把它扔给狗', set: 'holy', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, seg, sky } = K;
  const S = caseProps(K), { altar, basket, beast, bowl, cloak, day, drying, earth, elder, fade, far, glow, gone, home, land, longTent, one, pay, pot, pour, prints, pylon, quad, rock, rope, shape, silver, stele, stick, stone, straw, sun, tongue, torch } = S;
  /** 一株大麦：秆、弯下来的穗、几根芒 */
  const barley = (x, y, h, now, n = 0, a = 1) => { const w = Math.sin(now * 1.2 + x * 0.05) * 3, tx = x + w + 3, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(STRAW, a, 1.2); if (h < 14) return; for (let m = 0; m < 4; m++) { ell(tx + (m % 2 ? 1.6 : -1.6), ty - m * 2.4, 2, 1.3, 0.8); fill(`rgba(${STRAW},${a})`); seg(tx, ty - m * 2.4, tx + (m % 2 ? 5 : -4), ty - m * 2.4 - 8, STRAW, a * 0.8, 0.7); } };
  const field = (x0, x1, y0, y1, n, f) => { for (let m = 0; m < n; m++) { const v = (m + RND[m]) / n; f(lerp(x0, x1, RND[m + 100]), lerp(y0, y1, v), m); } };
  /** 贴地长的葡萄藤：根在 (x, y) */
  const vine = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[0, 0], [-4, -14, 6, -22], [20, -34, 44, -26]]); ink('110,78,56', 1, 4); shape([[2, -18], [-14, -34, -36, -24]]); ink('110,78,56', 1, 3); for (const [a, b] of [[-34, -26], [-18, -32], [-2, -30], [14, -34], [30, -34], [46, -28]]) { shape([[a, b + 8], [a - 12, b + 6, a - 9, b - 3], [a - 6, b - 12, a, b - 8], [a + 8, b - 13, a + 9, b - 3], [a + 13, b + 6, a, b + 8]]); g.closePath(); fill('#456a4c'); ink(LEAF, 1, 1); } for (const [a, b] of [[-26, -18], [6, -20], [34, -20]]) for (const [u, v] of [[-4, 0], [0, 0], [4, 0], [-2, 4], [2, 4], [0, 8]]) { ell(a + u, b + v, 2.5, 2.5); fill('#6a4488'); ink(GRAPE, 1, 0.8); } });
  /** 墙根挖开一个洞的房子 */
  const breached = (k, lit = 0) => { home(258, 236, 2.3, { lit, stair: 0 }); at(166, 214, 0, () => { g.scale(k, k); shape([[-20, 22], [-22, 0], [-14, -16], [2, -20], [16, -12], [20, 4], [17, 22]]); g.closePath(); fill('#0a0a14'); ink(SAND, 1, 1.5); }); for (let n = 0; n < 12 * k; n++) stone(118 + RND[n] * 44, 238 + RND[n + 20] * 8, 4 + RND[n + 40] * 4, n); };
  /** 狗，头朝右，站着：立耳、卷尾 */
  const dog = (x, y, k, dir, now, n = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '246,220,176', w = Math.sin(now * 7 + n) * 3; for (const u of [-15, -10, 9, 14]) { path([[u, -14], [u + 1, -6], [u, 0]]); ink(E, 1, 3); } shape([[-19, -22], [-30, -28 + w, -26, -38 + w], [-22, -42 + w, -19, -37 + w]]); ink(E, 1, 3); shape([[-20, -22], [-18, -28, -4, -26], [8, -27], [14, -30, 17, -37], [20, -42, 27, -39], [38, -34], [37, -30], [27, -29], [22, -22, 18, -14], [2, -10, -17, -13], [-22, -16, -20, -22]]); g.closePath(); fill('#8a6440'); ink(E, 1, 1.4); for (const u of [18, 23]) { path([[u, -39], [u + 1, -48], [u + 5, -39]]); g.closePath(); fill('#8a6440'); ink(E, 1, 1.2); } ell(28, -35, 1.2, 1.2); fill('#1a1014'); ell(37.5, -32.5, 1.6, 1.4); fill('#1a1014'); });
  /** 一块带骨头的肉 */
  const meat = (x, y, k) => at(x, y, 0.2, () => { g.scale(k, k); seg(8, 0, 24, 4, '244,236,216', 1, 4); for (const v of [1.5, 6.5]) { ell(25, v, 2.6, 2.6); fill('rgb(244,236,216)'); } shape([[-16, 0], [-14, -10, 0, -9], [12, -8, 13, 0], [12, 9, 0, 9], [-14, 10, -16, 0]]); g.closePath(); fill('#8a4a48'); ink('246,190,170', 1, 1.3); seg(-9, -2, 6, -3, '246,190,170', 0.6, 1); seg(-7, 3, 5, 3, '246,190,170', 0.6, 1); });
  const loaf = (x, y, n = 3) => { for (let m = 0; m < n; m++) { ell(x + m * 7, y - (m % 2) * 4, 7.6, 3.4); fill('#c99a5e'); ink('250,218,160', 1, 1); } };
  const flames = (x, y, k, now, a = 1) => { for (let n = 0; n < 5; n++) tongue(x + (n - 2) * 11 * k, y, (34 - Math.abs(n - 2) * 6) * k * a, 11 * k, now * 3 + n * 2, a); };

  return {
    dig({ s, now }) {
      // 夜里，泥砖墙根被挖开一个洞；屋里的人举着火把出来，棍子落下，挖洞的那点红光灭了
      const k = ramp(s, 0, 2), a = ramp(s, 1.8, 3.6), c = ramp(s, 3.8, 5.2); sky(1); moon(60, 40, 1, 0); land(156, '#231f33'); breached(lerp(0.35, 1.05, k), 0.35 * a); one(lerp(lerp(110, 136, k), 92, c) + Math.sin(s * 9) * 3 * (1 - k), 226, RED, 10, 1 - c, now); if (c > 0.3) { gone(92, 226, 10, c); ell(92, 226, 10, 10); ink(RED, 0.7 * c, 1.4); } const x = lerp(258, 196, a); if (a > 0) { one(x, 224, LAMP, 11, 1, now); torch(x + 24, 218, 1.4, now); stick(x - 10, 230, 58, lerp(0.25, -0.85, ramp(s, 3.2, 4)), 5); }
    },
    sunup({ s, now }) {
      // 同一个墙洞，太阳出来了，照得清清楚楚；举起的棍子放了下来，那点红光还亮着
      const k = ramp(s, 0, 4), c = ramp(s, 3, 5.4); sky(0.7 - 0.5 * k); K.dawn(lerp(0.3, 1, k)); sun(74, lerp(166, 70, k), 19, now, 1); far(156, 0.8); earth(158, '#54423e', SAND, 0.7); breached(1.05, 0.5); glow(130, 210, 130, 0.5 * k, GOLD); one(lerp(136, 92, c), 226, RED, 11, 1, now); one(208, 224, LAMP, 11, 1, now); stick(196, 232, 62, lerp(-0.7, -1.62, c), 5); prints((t) => [lerp(140, 100, t), 246], c, RED, 1.2, 0.2);
    },
    double({ s, now }) {
      // 偷了一头牛一只羊，都还活着：赶回来的是两头牛、两只羊。右边另一个什么都没有的，被绳子牵进了主人家
      const f = (n) => ramp(s, 0.2 + n * 0.9, 2.8 + n * 0.9), c = ramp(s, 3.4, 7); day(0.75); land(138); home(352, 186, 1.1, { lit: 0.7, stair: 0 }); one(22, 214, LAMP, 10, 1, now); for (let n = 0; n < 2; n++) { const a = f(n), b = f(n + 1.4), x = lerp(470, 92 + n * 104, a), X = lerp(480, 92 + n * 62, b); beast('ox', x, 200, 0.95, a < 0.98 ? s * 6 : 0, -1, 0); beast('sheep', X, 254, 1.15, b < 0.98 ? s * 6 : 0, -1, 0); } one(lerp(520, 224, f(2.2)), 238, RED, 9.4, 1, now); const px = lerp(300, 348, c); one(px, lerp(236, 184, c), RED, 7.4, 0.75, now); one(px + 26, lerp(226, 176, c), LAMP, 7, 1, now); rope([px + 5, lerp(236, 184, c)], [px + 22, lerp(226, 176, c)], 5, 1);
    },
    graze({ s, now }) {
      // 石头田界左边是他的田，右边是邻人的田；他的羊和牛越过界去吃，右边秃了。他把自己田里最好的禾捆和葡萄送过去
      const w = ramp(s, 0, 2.2), e = ramp(s, 1, 4.6), p = ramp(s, 5, 7.4); day(0.75); land(146, '#4a3a3c'); field(214, R, 170, 252, 230, (x, y, m) => { const hit = x < 420 ? ramp(e * 1.3 - RND[m + 300] * 0.3, 0, 1) : 0; barley(x, y, lerp(34, 6, hit), now, m); }); field(L, 178, 168, 206, 130, (x, y, m) => barley(x, y, 32, now, m)); vine(42, 246, 1.05); vine(124, 252, 1); for (let n = 0; n < 9; n++) { if (n === 4 || n === 5) continue; stone(196 + Math.sin(n) * 3, 172 + n * 10.5, 9, n); } beast('ox', lerp(120, 312, w), 214, 0.95, w < 0.98 ? s * 6 : 0, 1, 0); for (let n = 0; n < 2; n++) S.sheep(lerp(150, 296 + n * 62, w), 236 + n * 14, 1, w < 0.98 ? s * 6 : now, w); one(384, 186, LAMP, 10, 1, now); if (p > 0) { const x = lerp(96, 236, p); one(x - 22, 242, RED, 10, 1, now); straw(x + 4, 262, 1.35); straw(x + 24, 264, 1.25, 1, 0.08); basket(x + 52, 262, 1.4, '#6a4488'); } else one(92, 224, RED, 10, 1, now);
    },
    fire({ s, now }) {
      // 荆棘丛着了火，火往右一路烧过堆好的禾捆和没割的麦子，后面只剩黑的；点火的人抱着禾捆来赔
      const k = ramp(s, 0.2, 5), p = ramp(s, 5.4, 7.6), X = lerp(40, 460, k); sky(0.9); land(148, '#33293a'); glow(X - 30, 190, 230, 0.7 * (1 - p * 0.8)); for (let n = -4; n <= 4; n++) for (let m = 0; m < 3; m++) { path([[38, 236], [38 + n * 8, 218 - m * 9], [38 + n * 13, 208 - m * 14 + Math.abs(n) * 5]]); ink(k > 0.1 ? '70,56,62' : '150,130,96', 1, 1.6); } for (let n = 0; n < 6; n++) { const x = 98 + n * 25; if (X > x + 26) { shape([[x - 13, 232], [x, 220, x + 13, 232]]); g.closePath(); fill('#16121c'); ink(ASH, 0.8, 1); } else straw(x, 234, 1.35); } field(262, R, 176, 250, 190, (x, y, m) => { if (X > x + 14) seg(x, y, x + 2, y - 7, '40,32,40', 1, 1.8); else barley(x, y, 36, now, m); }); if (p < 0.98) for (let n = 0; n < 16; n++) { const x = X - 74 * RND[n] - 4, y = 184 + RND[n + 20] * 62; tongue(x, y, (30 + RND[n + 40] * 34) * (1 - p) * Math.min(1, k * 6 + 0.3), 14, now * 3 + n * 2, 1); } for (let n = 0; n < 22; n++) { const t = (now * 0.1 + n / 22) % 1, r = 6 + t * 17; ell(lerp(30, X, RND[n + 60]) + t * 20, 190 - t * 170, r, r * 0.8); fill(`rgba(150,140,156,${0.24 * Math.sin(Math.PI * t)})`); } one(366, 160, LAMP, 9.4, 1, now); one(lerp(-20, 236, p), 246, RED, 10, 1, now); if (p > 0) for (let n = 0; n < 3; n++) straw(lerp(-20, 236, p) + 24 + n * 20, 262, 1.3, 1, n * 0.05);
    },
    keep({ s, now }) {
      // 他把银子和罐子交到邻人家门口；夜里被人拿走，门口空了；贼被长老带回来，还了两份
      const a = ramp(s, 0, 0.8), t = ramp(s, 0.9, 4), b = ramp(s, 5, 7.2); sky(1); moon(60, 38, 1, 0); land(150, '#26223a'); home(208, 204, 1.5, { lit: lerp(0.8, 0.3, t * (1 - b)), stair: 0 }); one(208, 192, LAMP, 8.4, 1, now); one(lerp(110, 46, ramp(s, 0.6, 1.3)), 222, LAMP, 10, 1, now); if (b <= 0) { const x = lerp(lerp(126, 172, a), 430, t); if (t > 0) { one(x + 26, 232, RED, 11, 1, now); prints((u) => [lerp(172, x, u), 260], t, RED, 1.3, 0.08); } silver(x, 246, 14, 1.3, 20); pot(x - 24, 248, 26); } else { const x = lerp(440, 0, b); one(326 + x * 0.6, 226, RED, 10, 1, now); elder(362 + x * 0.6, 212, 1, 7.4); elder(368 + x * 0.6, 240, 1, 7.4); for (const u of [140, 214]) { silver(u + x, 248, 14, 1.3, 20); pot(u + x - 24, 250, 26); } }
    },
    before({ s, now }) {
      // 门口只剩一张空席子。那家的主人走到从天上照下来的光里站定，另一个人等着看
      const k = ramp(s, 0.4, 4.4), q = ramp(s, 3.6, 6.4); sky(1); land(150, '#26223a'); home(82, 204, 1.4, { lit: 0.35, stair: 0 }); quad([[60, 222], [118, 222], [126, 238], [54, 238]], '#6a5028', STRAW, 1, 1.2); glow(276, 10, 190, 0.8, CORE); for (let n = 0; n < 70; n++) { const t = (now * 0.12 + RND[n]) % 1, u = RND[n + 80] * 2 - 1; ell(276 + u * lerp(20, 62, t), lerp(-10, 236, t), 2, 2); fill(`rgba(${n % 3 ? CORE : GOLD},${Math.sin(Math.PI * t) * (0.45 + 0.55 * q)})`); } glow(276, 232, 92, 0.6 * q, CORE); const x = lerp(100, 276, k); prints((t) => [lerp(110, x - 8, t), 246], k, LAMP, 1.2, 0.07); one(x, 224, LAMP, 11, lerp(0.7, 1, k), now); if (q > 0) { ell(x, 224, 5 * q, 5 * q); fill('rgb(246,196,96)'); } one(372, 226, LAMP, 10, 1, now); elder(352, 200, 1, 7); elder(386, 198, 1, 7);
    },
    claim({ s, now }) {
      // 两个人扯着同一件外衣；光从上面落到右边那人身上，外衣归了他，左边那人还多赔了一件
      const l = ramp(s, 2, 3.4), k = ramp(s, 3.2, 4.8), p = ramp(s, 4.8, 6.8), tug = Math.sin(now * 3.4) * 12 * (1 - ramp(s, 1.8, 2.6)); day(0.6); land(146); glow(320, 20, 190, 0.8 * l, CORE); pour([316, 10], [316, 200], now, CORE, l, 16, 12, 2.6); one(66, 220, l > 0.5 ? RED : LAMP, 12, 1, now); glow(320, 216, 90, 0.5 * l, CORE); one(324, 216, LAMP, 12, 1, now); cloak(lerp(196 + tug, 306, k), lerp(218, 252, k), 1.05, lerp(1, 0, ramp(k, 0.5, 1))); if (p > 0) cloak(lerp(84, 246, p), 254, 1.05, 0); for (let n = 0; n < 3; n++) elder(166 + n * 34, 172 + (n % 2) * 6, 1, 7);
    },
    oath({ s, now }) {
      // 一头牛倒下了，另一串蹄印跑远，没有人看见。看管的人对着天上的光起誓；主人听了，两个人都没有拿出银子
      const k = ramp(s, 0.4, 2.4), q = ramp(s, 2.6, 5.6); sky(0.8); K.dawn(0.3); land(148); beast('ox', 82, 238, 1.2, 0, 1, 0.9); prints((t) => [lerp(140, 420, t), lerp(214, 160, t * t)], k, STRAW, 1.7, 0.03); seg(150, 236, 150, 206, WOOD, 1, 4); rope([150, 212], [170, 234], 5, 1); glow(238, 0, lerp(80, 190, q), 0.9 * Math.max(0.3, q), CORE); pour([238, 208], [238, 10], now, GOLD, ramp(s, 1.4, 2.6), 13, 5, 3); one(238, 222, LAMP, 12, 1, now); glow(238, 220, 74, 0.6 * q, GOLD); const x = lerp(420, 306, k); one(x, 224, LAMP, 11, 1, now);
    },
    torn({ s, now }) {
      // 山上下来的兽爪印；地上散着羊毛和一段折断的杖。看管的人一样样捡起来，放到主人面前的布上作证据
      const k = ramp(s, 0.6, 5.4); sky(0.9); K.dawn(0.2); land(146, '#4a3c46'); for (let n = 0; n < 9; n++) { const x = lerp(20, 128, n / 8) + (n % 2) * 9, y = lerp(160, 226, n / 8), z = 0.7 + n * 0.1; ell(x, y, 5 * z, 3.6 * z); fill('rgba(10,8,16,0.95)'); for (let m = -1; m <= 2; m++) { ell(x + (m - 0.5) * 3.6 * z, y - 5 * z, 1.5 * z, 1.8 * z); fill('rgba(10,8,16,0.95)'); } } quad([[238, 226], [348, 226], [364, 252], [226, 252]], '#4a2f36', STRAW, 1, 1.3); one(372, 214, LAMP, 11, 1, now); const tuft = (x, y, r, n) => { for (let m = 0; m < 4; m++) { ell(x + Math.cos(m * 1.7 + n) * r * 0.55, y + Math.sin(m * 1.7 + n) * r * 0.35, r * 0.62, r * 0.5); fill('#b4c1e0'); ink('240,245,255', 1, 1); } }; let px = 50; [[70, 238, 256, 240, 8], [104, 250, 278, 236, 10], [140, 240, 300, 242, 7], [120, 226, 320, 234, 9], [168, 252, 334, 243, 8]].forEach(([x0, y0, x1, y1, r], n) => { const h = ramp(k * 1.05, n * 0.17, n * 0.17 + 0.3); if (h > 0.02) px = lerp(x0, x1, h); tuft(lerp(x0, x1, h), lerp(y0, y1, h) - Math.sin(Math.PI * h) * 26, r, n); }); const h = ramp(k, 0.7, 1); at(lerp(92, 288, h), lerp(262, 248, h) - Math.sin(Math.PI * h) * 24, 1.45, () => stick(0, 14, 34, 0, 3.4)); one(Math.min(212, px), 212, LAMP, 11, 1, now);
    },
    borrow({ s, now }) {
      // 从邻人那里借来的牛在犁地，倒在垄上；牛主人从远处赶来，借的人把一堆银子交给他
      const w = ramp(s, 0, 2.6), d = ramp(s, 2.6, 3.6), c = ramp(s, 3.4, 5), p = ramp(s, 5, 6.8); day(0.75); land(142, '#4a3a3c'); for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = -300; x <= 560; x += 16) g.lineTo(x, 178 + n * 12 + Math.sin(x * 0.02 + n) * 2); ink('28,20,28', 0.8, 2.4); } const X = lerp(120, 176, w); beast('ox', X, 224, 1.2, w < 0.98 ? s * 6 : 0, 1, d); path([[X - 40, 200], [X - 82, 224], [X - 96, 240]]); ink(WOOD, 1, 3.4); seg(X - 82, 224, X - 100, 202, WOOD, 1, 3); quad([[X - 96, 232], [X - 84, 238], [X - 98, 247]], '#b98650', STRAW, 1, 1); one(lerp(X - 112, 236, p), lerp(200, 236, p), RED, 10, 1, now); home(382, 156, 0.6, { lit: 0.8, stair: 0 }); one(lerp(378, 326, c), lerp(158, 226, c), LAMP, lerp(5, 11, c), 1, now); prints((t) => [lerp(380, 334, t), lerp(166, 236, t)], c, LAMP, 1.1, 0.14); pay([254, 256], [302, 254], p, 20, 1.35, 60);
    },
    bride({ s, now }) {
      // 女儿和父亲在帐篷前；那人背着银子和布来，放在父亲面前。父亲就算不肯，银子还是照数留下
      const k = ramp(s, 0.6, 4.2), p = ramp(s, 4, 5.8); sky(0.6); K.dawn(0.45); land(150); longTent(272, 212, 2, 0.85); one(312, 202, ROSE, 9, 1, now); one(252, 220, LAMP, 11.5, 1, now); const x = lerp(0, 148, k); prints((t) => [lerp(-30, x - 12, t), 248], 1, RED, 1.2, 0.06); one(x, 224, RED, 11, 1, now); silver(lerp(x + 24, 236, p), 256 - Math.sin(Math.PI * p) * 14, 24, 1.35, 90); cloak(lerp(x - 24, 176, p), 254, 0.8, 0); glow(236, 246, 60, 0.4 * p, '206,222,255');
    },
    magic({ s, now }) {
      // 暗处一只冒烟的碗，旁边打了结的绳子和刻了道的小泥块；碗翻了，烟散了，那点光也灭了
      const k = ramp(s, 2.4, 5.4); sky(1); land(152, '#1f1c30'); glow(200, 190, 130, 0.35 * (1 - k), '120,190,150'); for (let n = 0; n < 13; n++) { const t = (now * 0.11 + n / 13) % 1, r = 6 + t * 16; ell(200 + Math.sin(t * 5 + n) * 16 * t, 208 - t * 150, r, r * 0.8); fill(`rgba(116,160,140,${0.34 * Math.sin(Math.PI * t) * (1 - k)})`); } at(200, 222 + k * 12, k * 1.9, () => bowl(0, 0, 0.62, 0)); for (let n = 0; n < 12; n++) { ell(lerp(188 + RND[n] * 24, 216 + RND[n] * 56, k), lerp(221, 250 + RND[n + 20] * 6, k), 3, 1.7, RND[n] * 3); fill(`rgb(${LEAF})`); } g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(82 + n * 3.4, 248 + Math.sin(n * 0.7) * 5); ink('170,60,60', 1, 2.4); for (const n of [3, 8, 13, 18]) { ell(82 + n * 3.4, 248 + Math.sin(n * 0.7) * 5, 3.8, 3.4); fill('#a83c3c'); ink('246,170,160', 1, 0.9); } for (const [x, h] of [[296, 13], [322, 10]]) { shape([[x - 11, 252], [x - 9, 252 - h, x - 5, 252 - h], [x + 7, 252 - h * 0.9], [x + 13, 252 - h * 0.5, x + 11, 252]]); g.closePath(); fill('#7a5644'); ink(SAND, 1, 1.2); for (const q of [-5, 0, 5]) seg(x + q, 252 - h * 0.7, x + q + 2, 250, SAND, 0.7, 1); } one(140, 214, ROSE, 11, 1 - k, now); if (k > 0.3) gone(140, 214, 10, k);
    },
    other({ s, now }) {
      // 左边有人在一块石像前烧东西，那边的火和他的光都灭了；右边的石坛上，火一直往上
      const k = ramp(s, 1.6, 5.4); sky(0.95); land(150, '#26223a'); fade(1 - 0.5 * k, () => stele(80, 226, 46, 92, 0)); rock(128, 240, 40, 18, '#4a4662'); if (k < 0.98) { flames(128, 224, 0.62, now, 1 - k); glow(128, 214, 70, 0.6 * (1 - k)); } else for (let n = 0; n < 5; n++) { ell(116 + n * 6, 223, 3, 1.6); fill(`rgba(${ASH},0.9)`); } one(172, 230, RED, 10, 1 - k, now); if (k > 0.3) gone(172, 230, 9, k); glow(310, 130, 150, 0.6); flames(310, 166, 1.15, now, 1); altar(310, 236, 1.15, 1); glow(310, 10, lerp(70, 180, k), lerp(0.3, 0.9, k), CORE); pour([310, 130], [310, 0], now, CORE, 1, 12, 8, 2.6); one(238, 236, LAMP, 9.4, 1, now); one(382, 236, LAMP, 9.4, 1, now);
    },
    stranger({ s, now }) {
      // 左边淡淡的是埃及的塔门和砖场，他们也在那里作过外来人。右边一个赶驴的外来人走近，帐篷里的人端着水和饼迎出来
      const k = ramp(s, 0.2, 3.6), b = ramp(s, 2.6, 5); sky(0.8); K.dawn(0.3); land(150); fade(0.5, () => { pylon(34, 172, 0.62); drying(-20, 190, 4, 2, 1, 0.8); for (let n = 0; n < 9; n++) one(-26 + n * 15, 208 + (n % 3) * 7, LAMP, 4, 0.8, now); one(112, 196, RED, 6, 0.9, now); }); longTent(226, 208, 1.7, 0.9); const x = lerp(430, 312, k); S.donkey(x + 50, 250, 0.95, k < 0.98 ? s * 6 : 0, 1, -1); one(x, 230, JETHRO, 11, 1, now); prints((t) => [lerp(470, x + 80, t), 258], 1, JETHRO, 1.2, 0.09); const h = lerp(214, 266, b); one(h, lerp(204, 228, b), LAMP, 10, 1, now); glow(288, 230, 80, 0.55 * b, GOLD); if (b > 0.02) { fade(b, () => { bowl(h + 8, 250, 0.4, 0); ell(h + 8, 250, 15, 3.4); fill('#3f78b8'); loaf(h - 34, 254); }); }
    },
    widow({ s, now }) {
      // 破帐篷前一点淡粉和一点小光，一个人逼到跟前，拿走了她们的罐子；她的呼求往上去，上面亮了起来
      const k = ramp(s, 0.4, 2.4), q = ramp(s, 2.4, 5.8); sky(1); land(152, '#26223a'); longTent(176, 214, 1.7, 0.18); for (const [x, y] of [[132, 184], [204, 180], [232, 196]]) quad([[x - 9, y - 4], [x + 6, y - 6], [x + 10, y + 3], [x - 5, y + 6]], '#0c0e1c', SAND, 0.8, 1); glow(166, 0, lerp(40, 220, q), 0.95 * q, CORE); one(166, 226, ROSE, 10.5, lerp(0.7, 1, q), now); one(192, 236, LAMP, 6.4, 0.85, now); const x = lerp(236, 322, k); one(x, 222, RED, 12, 1, now); pot(x - 24, 254, 30); pour([166, 212], [166, 16], now, '170,206,255', ramp(s, 1.2, 2.4), 15, 6, 3.2); pour([174, 20], [180, 210], now + 1, CORE, q, 12, 16, 2.4);
    },
    wrath({ s, now }) {
      // 天上一片红，云里悬着一把刀；三座房子门口的光一个接一个灭了，只剩下妇人和孩子
      const k = ramp(s, 0, 2.6), f = (n) => ramp(s, 2.4 + n * 1.2, 3.8 + n * 1.2); sky(1 - 0.5 * k); glow(200, 0, 420, 0.75 * k, RED); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) S.cloud(200 + e * (70 + n * 120), 34 + n * 6, 86, 30, now, 0.4 * k, 1, 22, n * 60 + (e > 0 ? 120 : 0)); land(150, '#2e2230'); at(200, lerp(20, 92, k), 0, () => { glow(0, 0, 70, 0.7 * k, CORE); at(-78, 0, 0.12, () => { g.scale(1.6, 0.72); shape([[108, 0], [84, -11, 40, -10], [24, -8, 16, -6], [16, 6], [24, 8, 40, 10], [84, 11, 108, 0]]); g.closePath(); fill('#b98650'); ink('255,232,190', 1, 1.8); seg(18, 0, 100, 0, '255,244,220', 0.9, 1.2); shape([[16, -5], [2, -6, -12, -7], [-17, 0, -12, 7], [2, 6, 16, 5]]); g.closePath(); fill('#5a4030'); ink(WOOD, 1, 1.5); }); }); [66, 200, 334].forEach((x, n) => { const q = f(n); home(x, 206, 1.12, { lit: lerp(0.9, 0.12, q), stair: 0 }); one(x - 20, 226, LAMP, 9.4, 1 - q, now); if (q > 0.3) gone(x - 20, 226, 8.4, q); one(x + 8, 230, ROSE, 8.4, 1, now); one(x + 26, 238, LAMP, 5, 0.9, now); });
    },
    loan({ s, now }) {
      // 借出去六块银子，还回来还是六块；多拿来的两块，被推了回去
      const b = ramp(s, 3, 4.6), c = ramp(s, 5, 6.6); day(0.6); land(146); longTent(348, 196, 1.1, 0.3); home(56, 198, 1.15, { lit: 0.9, stair: 0 }); one(76, 226, LAMP, 12, 1, now); one(326, 226, LAMP, 10, lerp(0.6, 1, ramp(s, 0.2, 2)), now); for (const x of [128, 272]) quad([[x - 42, 236], [x + 42, 236], [x + 48, 258], [x - 48, 258]], '#4a2f36', STRAW, 1, 1.2); const lump = (x, y, n, c0 = '236,242,255') => at(x, y, RND[n + 80] * 2.4, () => quad([[-8, -3], [-1.6, -5.4], [7.4, -2.4], [5.6, 4], [-4.8, 3.8]], ['#9aa6c2', '#c2cbe0', '#7f8bab'][n % 3], c0, 1, 1.1)); for (let n = 0; n < 6; n++) { const q = ramp(s, 0.2 + n * 0.12, 1.6 + n * 0.12) * (1 - b); lump(lerp(128, 272, q) + ((n % 3) - 1) * 23, 242 + Math.floor(n / 3) * 9 - Math.sin(Math.PI * q) * 24, n); } for (let n = 0; n < 2; n++) if (b > 0) { const q = b * (1 - c); at(lerp(262, 186, q) + n * 24, 250 - Math.sin(Math.PI * q) * 20, 0, () => { g.scale(1.6, 1.6); lump(0, 0, n + 7, GOLD); }); } if (c > 0) prints((t) => [lerp(182, 238, t), 266], c, GOLD, 1.2, 0.14);
    },
    pledge({ s, now }) {
      // 太阳快要下山；他抱着抵押来的外衣，沿着路一直走到穷人的帐篷，在天黑以前还给他
      const k = ramp(s, 0.2, 6); sky(0.3 + 0.3 * k); K.dawn(1 - 0.25 * k); sun(200, lerp(76, 134, k), 22, now, 1); far(150, 1); earth(152, '#4a383c', SAND, 0.7); home(40, 208, 1.35, { lit: 0.7, stair: 0 }); longTent(342, 212, 1.5, 0.3); quad([[L, 238], [R, 238], [R, 262], [L, 266]], `rgba(${SAND},0.16)`); const x = lerp(74, 284, k); prints((t) => [lerp(70, x - 14, t), 256], k, LAMP, 1.2, 0.05); one(x, 226, LAMP, 11, 1, now); cloak(x + 6, 246, 0.95, 0); one(334, 226, LAMP, 10, lerp(0.6, 1, ramp(s, 5, 6.4)), now); glow(320, 228, 70, 0.5 * ramp(s, 5, 6.6), GOLD);
    },
    cover({ s, now }) {
      // 冷的夜里，一点光躺在地上发抖；外衣盖上来，他不抖了，上面有柔和的光
      const k = ramp(s, 1.4, 4), q = ramp(s, 4, 6.4), j = (1 - k) * 2; sky(1); moon(330, 40, 1, 0); land(156, '#231f33'); longTent(80, 204, 1.2, 0.12); for (let n = 0; n < 14; n++) { const t = (now * 0.2 + RND[n]) % 1, x = -40 + RND[n + 20] * 480 + t * 70, y = 172 + RND[n + 40] * 84; seg(x, y, x + 22, y - 2, PALE, 0.6 * Math.sin(Math.PI * t) * (1 - 0.7 * k), 1.1); } glow(200, 40, 210, 0.6 * q, CORE); quad([[126, 236], [290, 236], [304, 258], [114, 258]], '#5a4426', STRAW, 1, 1.2); if (k > 0.01) at(lerp(300, 208, k), lerp(170, 246, k), 0, () => { g.scale(lerp(0.9, 1.15, k), lerp(0.9, 0.36, k)); cloak(0, 0, 1, 1); }); one(206 + Math.sin(now * 24) * j, 226, LAMP, 11, lerp(0.55, 1, k), now); glow(206, 230, 70, 0.6 * q, GOLD);
    },
    curse({ s, now }) {
      // 有人往上抛出又红又尖的话，对着天上的光和站着的首领；话到半路就碎了，灰落回他自己身上
      const a = ramp(s, 0.2, 1.2), k = ramp(s, 1.6, 5.6); sky(0.9); land(150); glow(200, 0, 180, 0.85, CORE); elder(322, 206, 1, 13); stick(346, 240, 72, 0.03, 4); for (let n = 0; n < 4; n++) one(356 + n * 22, 226 + (n % 2) * 12, LAMP, 6, 1, now); one(92, 222, RED, 12, lerp(1, 0.45, k), now); for (let n = 0; n < 22; n++) { const t = (now * 0.2 + n / 22) % 1, u = Math.min(t, 0.5) * 2, d = Math.max(0, t - 0.5) * 2, up = n % 2, tx = up ? 176 : 238, ty = up ? 78 : 206, x = lerp(100, tx, u) - d * (tx - 100) * 0.48, y = lerp(214, ty, u) - (up ? 0 : Math.sin(u * Math.PI) * 26) + d * d * (252 - ty); at(x, y, up ? -1 : -0.1, () => { path([[-8, 0], [-3, -4], [1, 3], [8, 0]]); ink(t < 0.5 ? RED : ASH, a, 2.4); }); } for (let n = 0; n < 30 * k; n++) { ell(60 + RND[n] * 90, 250 + RND[n + 40] * 9, 3.4, 2); fill(`rgba(${ASH},0.95)`); }
    },
    first({ s, now }) {
      // 左边凿在石头里的榨池流着葡萄汁，旁边禾捆堆满；最先的一筐、一罐送到右边坛前；头生的婴孩留在父母中间，光照下来（坛上不点火，免得看成把孩子烧掉）
      const f = (n) => ramp(s, 0.6 + n * 1.5, 3 + n * 1.5); day(0.6); land(144); for (let n = 0; n < 5; n++) straw(20 + n * 24, 180 + (n % 2) * 4, 1.25); shape([[14, 218], [30, 202, 76, 204], [122, 202, 134, 218], [140, 234, 124, 240], [70, 246, 18, 238], [6, 230, 14, 218]]); g.closePath(); fill('#565070'); ink(PALE, 1, 1.5); ell(74, 218, 48, 10); fill('#5a2f66'); ink(GRAPE, 1, 1.3); for (let n = 0; n < 22; n++) { const t = RND[n] * TAU, q = Math.sqrt(RND[n + 30]) * 0.85; ell(74 + Math.cos(t) * 46 * q, 217 + Math.sin(t) * 8 * q, 3, 2.7); fill('#7c4f9a'); ink(GRAPE, 1, 0.8); } path([[124, 226], [138, 236], [150, 252]]); ink('126,72,150', 1, 5); ell(158, 257, 24, 6.4); fill('#5a2f66'); ink(GRAPE, 1, 1.3); for (let n = 0; n < 2; n++) one(56 + n * 34, 204 + Math.sin(now * 4 + n * 3) * 3, LAMP, 6.4, 1, now); glow(212, 0, 210, 0.9 * f(2), CORE); pour([212, 6], [212, 150], now, CORE, f(2), 12, 20, 2.4); glow(346, 170, 110, 0.7, CORE); altar(346, 232, 1, 1); const x0 = lerp(120, 262, f(0)), x1 = lerp(150, 298, f(1)); basket(x0, lerp(210, 250, f(0)), 1.7, '#c9a04e'); one(x0 - 24, lerp(206, 236, f(0)), LAMP, 7.4, 1, now); pot(x1, lerp(246, 260, f(1)), 32); one(184, 180, LAMP, 9.4, 1, now); one(242, 180, ROSE, 9.4, 1, now); S.babe(212, 182, 0.62, now, GOLD, lerp(0.55, 1, f(2)));
    },
    eighth({ s, now }) {
      // 小牛小羊跟着母亲；太阳过去七回，第八个太阳升起来，小羊小牛走到坛前的光里
      const d = cl(s / 7.4) * 8, go = ramp(d, 7, 7.9), P8 = (n) => [36 + n * 46, 84 - Math.sin(((n + 0.5) / 8) * Math.PI) * 46]; day(0.7); far(140, 0.8); for (let n = 0; n < 8 && n <= d; n++) { const [x, y] = P8(n); if (n < 7) { ell(x, y, 7, 7); fill(`rgba(240,206,130,${0.9 * ramp(d - n, 0, 0.6)})`); ink(GOLD, ramp(d - n, 0, 0.6), 1.2); } else sun(x, y + 6, 14, now, ramp(d - n, 0, 0.6)); } earth(144, '#4a3a3c', SAND, 0.6); glow(344, 150, 120, lerp(0.35, 0.8, go), CORE); flames(346, 178, 0.9, now, 1); altar(346, 230, 0.95, 1); beast('ox', 74, 204, 1.05, 0, 1, 0); S.sheep(60, 252, 1.25, now, 1); const j = Math.abs(Math.sin(now * 3)) * 2 * (1 - go), run = go > 0 && go < 1 ? s * 7 : 0; S.ox(lerp(142 + Math.sin(s) * 6, 258, go), lerp(208, 214, go) - j, 0.5, run); S.sheep(lerp(112 + Math.sin(s * 1.3) * 6, 250, go), 254 - j, 0.7, run, 0); prints((t) => [lerp(130, 240, t), 260], go, GOLD, 1.1, 0.1);
    },
    holy({ s, now }) {
      // 左边一块撕碎的肉扔出去，几条狗跑来；右边的人没有吃，站在光里，一个个变成金色
      const t = ramp(s, 0.2, 1.8), k = ramp(s, 1, 3.4), q = ramp(s, 2.6, 6.6); sky(0.8); K.dawn(0.25); land(148); glow(310, 0, lerp(80, 260, q), 0.9 * q, CORE); for (let n = 0; n < 26; n++) { const x = 238 + RND[n] * 170, y = 186 + RND[n + 40] * 70, h = ramp(q * 1.4 - RND[n + 80] * 0.4, 0, 0.6); one(x, y, h > 0.5 ? '255,226,158' : LAMP, 6, 1, now); } pour([310, 10], [312, 190], now, CORE, q, 18, 40, 2.4); meat(lerp(230, 98, t), lerp(214, 250, t) - Math.sin(Math.PI * t) * 60, 1.25); dog(lerp(-120, 44, k), 258, 1.15, 1, now, 0); dog(lerp(-190, 96, k), 196, 0.8, 1, now, 2); dog(lerp(-60, 168, k), 254, 1.1, k > 0.5 ? -1 : 1, now, 4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
