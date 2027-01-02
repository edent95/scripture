// 《中庸》第 33 章的画面，全书的收尾：八句诗一句一刻，从外面的衣服一层一层往里走，最后没有声音、没有气味，回到上天。
// 君子 = 金光；别人 = 蓝白光，心里一小点金；小人 = 红光；文王、诸侯 = 紫光加小冠；上天没有样子，只有光。
// 最后一刻和第 1 章第一刻是同一片天地：那时一人一点金从天上落下来，这时从每个人心里升回去。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LEAF, ORA, PINK, RED, RIPE, RND, THATCH, WATER, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';
import { rites } from './doctrine-of-the-mean-16.js';
import { lords } from './doctrine-of-the-mean-18.js';

export const BEATS = [
  { at: '外面再罩一件单层的麻布罩衫', set: 'robe', dur: 8, p: {} },
  { at: '表面暗淡', set: 'dim', dur: 8.5, p: {} },
  { at: '表面鲜亮', set: 'flare', dur: 8.5, p: {} },
  { at: '简朴却有文采', set: 'plain', dur: 8.5, p: {} },
  { at: '知道远处的事从近处开始', set: 'far', dur: 8, p: {} },
  { at: '受的影响是从哪里来的', set: 'wind', dur: 7.5, p: {} },
  { at: '细微的东西会显露出来', set: 'tiny', dur: 8, p: {} },
  { at: '就可以进入德行了', set: 'gate', dur: 7.5, p: {} },
  { at: '虽然潜伏在水底', set: 'fish', dur: 8, p: {} },
  { at: '没有什么内疚的', set: 'basin', dur: 7.5, p: {} },
  { at: '别人看不见的地方吧', set: 'fog', dur: 8.5, p: {} },
  { at: '也要对得起屋漏', set: 'corner', dur: 8, p: {} },
  { at: '不用行动', set: 'still', dur: 8, p: {} },
  { at: '不用说话', set: 'trust', dur: 8.5, p: {} },
  { at: '默默无言', set: 'offer', dur: 8, p: {} },
  { at: '不用奖赏', set: 'plow', dur: 8.5, p: {} },
  { at: '不用发怒', set: 'axes', dur: 8.5, p: {} },
  { at: '深藏不露的德行', set: 'hidden', dur: 8.5, p: {} },
  { at: '天下就太平了', set: 'peace', dur: 8.5, p: {} },
  { at: '我看重你光明的德行', set: 'wen', dur: 8, p: {} },
  { at: '是最末等的办法', set: 'loud', dur: 8, p: {} },
  { at: '轻得像一根毛', set: 'down', dur: 8, p: {} },
  { at: '还能拿来比', set: 'weigh', dur: 7.5, p: {} },
  { at: '没有声音，没有气味', set: 'silent', dur: 9, p: {} },
  { at: '这才是到了极点', set: 'heaven', dur: 10, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const WOOD = '214,178,130', HEMP = '#8f8568', EARTH = '#33334c';
/** 和第 1 章同一群人（同一颗种子） */
const FOLK = (() => { const r = seeded(29), out = []; for (let t = 0; t < 6000 && out.length < 62; t++) { const y = 206 + r() * 56, x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.3) > 31)) out.push([x, y, lerp(4, 5.4, (y - 206) / 56)]); } return out.sort((a, b) => a[1] - b[1]); })();
const FLOWERS = (() => { const r = seeded(83), out = []; for (let t = 0; t < 5000 && out.length < 130; t++) { const y = 196 + r() * 88, x = L + r() * (R - L); if (out.every((o) => Math.hypot(o.x - x, (o.y - y) * 1.6) > 24)) out.push({ x, y, t: r(), c: r() }); } return out.sort((a, b) => a.y - b.y); })();

const sets = (K) => {
  const { at, dawn, ell, fill, g, hills, horse, ink, light, moon, path, ring, seg, sky } = K;
  const { basket, bez, cart, dim, ding, ge, glow, ground, hut, land, line, mat, millet, one, part, petty, pot, sage, tree, tuft, village } = more(K);
  const { altar, dressed, fane, flame, gui, hu, jue, steam } = rites(K), { royal } = lords(K);
  const say = (x, y, dir, now, a, c, far = 34) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = mod(now * 0.35 + n / 4, 1); g.beginPath(); g.arc(x, y, 14 + t * far, dir - 0.45, dir + 0.45); ink(c, a * 0.95 * (1 - t), 1.6); } };
  /** 一件长衣摊开在横杆上：交领右衽（从正面看，衣襟从右上往左下压）、宽袖。f 在衣服的轮廓里面画花纹 */
  const gown = (x, y, k, base, edge, f) => at(x, y, 0, () => { g.scale(k, k); const body = () => { g.beginPath(); g.moveTo(-7, 0); g.lineTo(-46, 2); g.lineTo(-48, 32); g.lineTo(-29, 33); g.lineTo(-19, 17); g.lineTo(-16, 42); g.lineTo(-29, 95); g.lineTo(29, 95); g.lineTo(16, 42); g.lineTo(19, 17); g.lineTo(29, 33); g.lineTo(48, 32); g.lineTo(46, 2); g.lineTo(7, 0); g.lineTo(0, 8); g.closePath(); }; body(); fill(base); if (f) { g.save(); body(); g.clip(); f(); g.restore(); } body(); ink(edge, 0.95, 1.3); path([[-7, 0], [1.6, 13]]); ink(edge, 0.95, 2.2); path([[7, 0], [-8, 25], [-9, 42]]); ink(edge, 0.95, 2.6); seg(-16, 38, 16, 38, edge, 0.95, 3); });
  /** 火苗，底在 (x, y)，高 h */
  const blaze = (x, y, w, h, now, a = 1) => { if (h < 1) return; for (let n = 0; n < 9; n++) { const q = (n - 4) / 4, H = h * (1 - 0.62 * Math.abs(q)) * (0.85 + 0.17 * Math.sin(now * 7 + n * 2)), X = x + q * w * 0.72, W = w * 0.26; g.beginPath(); g.moveTo(X - W, y); g.quadraticCurveTo(X - W, y - H * 0.55, X + Math.sin(now * 5 + n) * w * 0.08, y - H); g.quadraticCurveTo(X + W, y - H * 0.5, X + W, y); g.closePath(); fill(`rgba(${['236,110,64', '244,164,96', '255,214,130'][n % 3]},${0.8 * a})`); } };
  /** 日子一天天过：月亮升起落下。u 是第几天（小数） */
  const days = (u, F) => { const t = u % 1; if (t > 0) moon(lerp(-20, 420, t), F - 60 - Math.sin(Math.PI * t) * 100, Math.sin(Math.PI * t) ** 0.4); };
  /** 鲤鱼，头朝右。lit 看得多清楚 */
  const carp = (x, y, k, r, t, lit) => at(x, y, r, () => { g.scale(k, k); const w = Math.sin(t) * 4; g.beginPath(); g.moveTo(30, 0); g.quadraticCurveTo(14, -15, -12, -7); g.quadraticCurveTo(-20, -3, -25, w * 0.4); g.lineTo(-41, -11 + w); g.lineTo(-36, w); g.lineTo(-41, 11 + w); g.lineTo(-25, w * 0.4 + 1); g.quadraticCurveTo(-16, 8, -4, 10); g.quadraticCurveTo(16, 11, 30, 0); g.closePath(); fill(lit > 0.5 ? '#3a6694' : '#1a2f52'); ink(LAMP, 0.3 + 0.7 * lit, 1.3); path([[6, -11], [-3, -19], [-10, -8]]); ink(LAMP, 0.25 + 0.7 * lit, 1.1); path([[7, 9], [1, 17], [-4, 9]]); ink(LAMP, 0.25 + 0.7 * lit, 1.1); g.beginPath(); g.arc(14, 0, 8.5, 2.1, 4.2); ink(LAMP, 0.85 * lit, 1); for (let n = 0; n < 5; n++) for (const e of [-1, 0, 1]) { g.beginPath(); g.arc(4 - n * 5.6, e * 4.2, 3, 2, 4.3); ink(LAMP, 0.75 * lit, 0.8); } ell(20, -2.8, 1.3, 1.3); fill('#0b1226'); });
  /** 夯土的墙：一层一层的土 */
  const wall = (x, y, w, h) => { g.beginPath(); g.rect(x, y - h, w, h); fill(EARTH); ink(PALE, 0.9, 1.3); for (let q = 8; q < h; q += 8) seg(x + 1, y - q, x + w - 1, y - q, PALE, 0.2, 0.7); };
  /** 大钺：宽刃的青铜斧，柄脚在原点，柄朝上长 h */
  const yue = (h) => { path([[-3, 0], [-2.4, -h], [2.4, -h], [3, 0]]); g.closePath(); fill('#54402c'); ink(WOOD, 0.95, 1.2); const y = -h + 8; g.beginPath(); g.moveTo(-8, y); g.lineTo(10, y); g.quadraticCurveTo(22, y - 2, 27, y - 10); g.quadraticCurveTo(35, y + 11, 27, y + 32); g.quadraticCurveTo(22, y + 24, 10, y + 22); g.lineTo(-8, y + 22); g.closePath(); fill('#6e6a38'); ink('226,214,150', 1, 1.4); for (const [a, b] of [[12, 6], [12, 16], [19, 11]]) { ell(a, y + b, 1.6, 1.6); fill('#1a1a20'); } };
  /** 一根绒毛：羽轴在中间，两边细细的绒 */
  const plume = (x, y, r, k, now, a = 1) => at(x, y, r, () => dim(a, () => { g.scale(k, k); g.beginPath(); g.moveTo(-34, 3); g.quadraticCurveTo(0, -5, 36, 1); ink('255,250,236', 1, 1.5); for (let n = 0; n < 27; n++) { const t = n / 26, X = lerp(-20, 35, t), Y = -1.2 + 2 * (t - 0.5) ** 2, len = 14 * Math.sin(Math.PI * (0.12 + 0.8 * t)) + (n % 3); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 5, Y + e * len * 0.6, X + 11 + Math.sin(now * 1.6 + n) * 0.8, Y + e * len); ink('240,236,224', 0.85, 0.9); } } }));
  /** 收割前的田里一垄土 */
  const ridge = (x0, x1, y, k) => { const x = lerp(x0, x1, k); if (k > 0.01) { seg(x0, y, x, y, '196,150,110', 0.95, 4); seg(x0, y + 4, x, y + 4, '70,50,36', 0.95, 3); } return x; };
  /** 木耒：弯柄、两个齿的翻土工具，手握的一头在原点 */
  const lei = () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, 8, 13, 24); ink(WOOD, 1, 2.8); seg(7, 21, 19, 24, WOOD, 1, 2.2); for (const q of [9, 17]) seg(q, 22, q + 2, 34, WOOD, 1, 2.2); };

  return {
    /** 织锦的长衣，彩色的花纹；一件素的麻布罩衫移过来，把它罩住，只在领口和下摆露一点 */
    robe({ s, now }) {
      const F = 246, X = 200, k = 1.55, cover = ramp(s, 1.8, 6.4), x = lerp(430, X, cover); land(F); village(F, now, 235, 0.4); glow(X, 150, 150, 110, GOLD, 0.5 * (1 - 0.7 * cover));
      for (const e of [-1, 1]) { seg(X + e * 92, F + 4, X + e * 92, 82, WOOD, 1, 4); seg(X + e * 92 - 13, F + 4, X + e * 92 + 13, F + 4, WOOD, 1, 4); }
      gown(X, 88, k, '#5a2438', GOLD, () => { for (let r = 0; r < 9; r++) for (let n = -4; n <= 4; n++) { const a = n * 12 + (r % 2) * 6, b = 6 + r * 11.5, c = [GOLD, '112,214,206', PINK][(n + r + 12) % 3]; path([[a, b - 5.4], [a + 5.4, b], [a, b + 5.4], [a - 5.4, b]]); g.closePath(); ink(c, 0.95, 1.1); path([[a, b - 2.2], [a + 2.2, b], [a, b + 2.2], [a - 2.2, b]]); g.closePath(); fill(`rgba(${c},${0.75 + 0.2 * Math.sin(now * 2 + n + r)})`); } });
      seg(X - 104, 86, 452, 86, WOOD, 1, 4); seg(436, F + 4, 436, 82, WOOD, 1, 4); if (cover > 0.01) at(0, 87, 0, () => { g.scale(1, 0.93); gown(x, 0, k * 0.97, HEMP, '206,196,164', () => { for (let q = -48; q < 50; q += 3) seg(q, 0, q, 95, '120,110,84', 0.5, 0.5); for (let q = 2; q < 95; q += 3) seg(-48, q, 48, q, '120,110,84', 0.5, 0.5); }); });
      sage(48, F - 9, 9, now);
    },
    /** 山坡上一点很暗的光。月亮升落一回，它就亮一点；几天过去，照亮了山谷 */
    dim({ s, now }) {
      const F = 196, u = cl(s / 7.6) * 3.5, d = ramp(s, 0.3, 7.6), X = 200, Y = F + 26; sky(1); days(u, F); hills(F, L, R, 1); ground(F); glow(X, Y, 26 + 330 * d, 20 + 150 * d, GOLD, 0.12 + 0.6 * d);
      for (const [x, q, t] of [[132, 0.9, 0.3], [272, 0.95, 0.35], [72, 1, 0.5], [336, 1, 0.55], [8, 0.9, 0.7], [396, 0.95, 0.72], [-90, 1, 0.8], [-210, 0.9, 0.86], [-330, 1, 0.9], [490, 1, 0.8], [600, 0.9, 0.86], [720, 1, 0.9]]) { hut(x, F + 2, q, ramp(d, t, t + 0.15)); one(x + 26, F + 34, 4.8, 0.05 + 0.9 * ramp(d, t, t + 0.15)); } for (const x of [102, 304, 40, -40, 440]) tree(x, F + 2, 0.95, now);
      ell(X, Y + 13, 30, 6); fill('#1d2848'); ink(PALE, 0.7, 1); light(X, Y, lerp(3.4, 12, d), GOLD, 0.35 + 0.65 * d); ring(X, Y, lerp(7, 21, d), GOLD, 0.8 * d, 1.2);
    },
    /** 同一个地方，一堆干草轰地烧得老高，月亮升落几回，火越来越小，只剩一堆灰 */
    flare({ s, now }) {
      const F = 196, u = cl(s / 7.6) * 3.5, d = ramp(s, 0.8, 7.4), X = 200, Y = F + 38, h = lerp(118, 0, d); sky(1); days(u, F); hills(F, L, R, 1); ground(F); glow(X, Y - 30, 230 * (1 - d) + 10, 170 * (1 - d) + 8, RED, 0.75 * (1 - d));
      for (const [x, q] of [[132, 0.9], [272, 0.95], [72, 1], [336, 1], [8, 0.9], [396, 0.95], [-90, 1], [-210, 0.9], [-330, 1], [490, 1], [600, 0.9], [720, 1]]) hut(x, F + 2, q, 0.45 * (1 - d)); for (const x of [102, 304, 40, -40, 440]) tree(x, F + 2, 0.95, now);
      const w = lerp(46, 34, d), H = lerp(34, 9, d); g.beginPath(); g.moveTo(X - w, Y + 4); g.quadraticCurveTo(X - w * 0.5, Y - H, X, Y - H); g.quadraticCurveTo(X + w * 0.5, Y - H, X + w, Y + 4); g.closePath(); fill(d > 0.6 ? '#34343f' : '#5a4a2c'); ink(d > 0.6 ? '150,152,168' : RIPE, 0.9, 1.2); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 60], x = X + (a - 0.5) * w * 1.5, y = Y + 1 - b * H * 0.6; seg(x, y, x + (b - 0.5) * 16, y - 7 * (1 - d) - 1, d > 0.6 ? '110,112,130' : RIPE, 0.8, 1); }
      blaze(X, Y - 4, 38, h, now); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 90], t = mod(now * (0.3 + a * 0.2) + c, 1); ell(X + (b - 0.5) * 90 + Math.sin(now * 2 + n) * 6, Y - 40 - t * 150, 1.7, 1.7); fill(`rgba(255,180,110,${(1 - t) * (1 - d * 1.25)})`); }
      if (d > 0.5) for (let n = 0; n < 3; n++) { const P = []; for (let q = 0; q < 52; q += 4) P.push([X - 12 + n * 12 + Math.sin(q * 0.09 + now + n) * (2 + q * 0.09), Y - H - q]); path(P); ink('150,156,180', 0.55 * ramp(d, 0.5, 0.9), 1.4); } petty(lerp(118, 112, d), Y, lerp(9, 5.4, d), now, lerp(1, 0.4, d));
    },
    /** 一碗清水、一只素陶罐、一块不起眼的石头：他走过去，水里有月光，罐上有花纹，石头里是有纹理的玉 */
    plain({ s, now }) {
      const F = 224, T = 176, k = ramp(s, 0.3, 7), X = lerp(24, 376, k); land(F); village(F, now, 235, 0.5); path([[36, T], [364, T], [384, T + 24], [16, T + 24]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.9, 1.3); for (let n = 1; n < 3; n++) seg(36 - n * 6, T + n * 8, 364 + n * 6, T + n * 8, GOLD, 0.25, 0.8); for (const x of [40, 360]) { g.beginPath(); g.rect(x - 5, T + 24, 10, F - T - 6); fill('#3a3524'); ink(GOLD, 0.9, 1.2); }
      const on = [90, 200, 310].map((x) => ramp(X, x - 40, x + 18)); on.forEach((o, n) => glow([90, 200, 310][n], T - 24, 64, 56, GOLD, 0.45 * o));
      // 一碗清水，照得见月亮
      g.beginPath(); g.moveTo(52, T - 32); g.quadraticCurveTo(58, T + 8, 78, T + 10); g.lineTo(102, T + 10); g.quadraticCurveTo(122, T + 8, 128, T - 32); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.4); ell(90, T - 32, 38, 10); fill(WATER); ink(ORA, 0.95, 1.4); for (let n = 0; n < 3; n++) { ell(90, T - 32, 10 + n * 9 + Math.sin(now + n), 2.6 + n * 2.2); ink(LAMP, 0.3 + 0.4 * on[0], 0.9); } ell(90, T - 32, 9, 2.9); fill(`rgba(255,232,170,${on[0]})`);
      // 陶罐：绳纹和回折的线
      const jar = () => { g.beginPath(); g.moveTo(184, T - 62); g.lineTo(186, T - 52); g.bezierCurveTo(152, T - 42, 158, T, 182, T + 10); g.lineTo(218, T + 10); g.bezierCurveTo(242, T, 248, T - 42, 214, T - 52); g.lineTo(216, T - 62); g.closePath(); }; jar(); fill('#4a3a30'); g.save(); jar(); g.clip(); for (const [y, h] of [[-38, 8], [-10, 8]]) { const P = []; for (let x = 156; x <= 156 + 90 * on[1]; x += 9) P.push([x, T + y + (((x - 156) / 9) % 2 ? h : 0)]); if (P.length > 1) { path(P); ink(GOLD, 0.95, 1.8); } } for (const y of [-44, -24, -16, 4]) seg(154, T + y, 154 + 92 * on[1], T + y, GOLD, 0.8 * on[1], 1.1); g.restore(); jar(); ink(ORA, 0.95, 1.5);
      // 石头剖开的一面：青绿的玉，一层一层的纹理
      const rock = (q) => { g.beginPath(); g.moveTo(310 - 40 * q, T + 9 - 9 * (1 - q)); g.bezierCurveTo(310 - 46 * q, T - 30 * q, 310 - 24 * q, T - 46 * q, 310 + 2 * q, T - 44 * q); g.bezierCurveTo(310 + 34 * q, T - 42 * q, 310 + 46 * q, T - 16 * q, 310 + 38 * q, T + 9 - 9 * (1 - q)); g.closePath(); }; rock(1); fill('#4d5166'); ink('186,190,208', 0.95, 1.5); dim(on[2], () => { rock(0.8); fill('#4f8f78'); ink('200,244,220', 0.95, 1.2); g.save(); rock(0.8); g.clip(); for (let n = 0; n < 7; n++) { path(bez(268, T - 2 - n * 7, 306, T - 18 - n * 7, 352, T + 2 - n * 7, 18)); ink('214,250,230', 0.75, 1.2); } g.restore(); });
      sage(X, F + 30, 9.5, now);
    },
    /** 从自己家门口开始，一步一步，走到最远的那座山 */
    far({ s, now }) {
      const H = 128, k = ramp(s, 0.4, 7.4), P = (t) => [lerp(94, 318, t ** 0.72) + Math.sin(t * 8) * 30 * (1 - t), lerp(258, H + 1, t ** 0.62)], [x, y] = P(k), z = lerp(1, 0.2, k ** 0.7); sky(1); hills(H, L, R, 0.8); const M = [[226, H], [262, 92], [280, 100], [318, 48], [350, 94], [366, 86], [410, H]]; path(M); g.closePath(); fill('#1a2747'); path(M); ink(PALE, 0.9, 1.4); path(M); ink(GOLD, 0.95 * ramp(k, 0.8, 1), 2); for (const [a, b, c, d] of [[318, 50, 308, 100], [350, 96, 344, 122], [262, 94, 268, 122]]) for (let n = 0; n < 4; n++) seg(lerp(a, c, n / 4), lerp(b, d, n / 4), lerp(a, c, n / 4) + 9, lerp(b, d, n / 4) + 12, PALE, 0.3, 0.8); ground(H); glow(318, 84, 90, 60, GOLD, 0.5 * ramp(k, 0.75, 1));
      const W = Array.from({ length: 41 }, (_, n) => { const t = n / 40, [a, b] = P(t); return [a, b, lerp(17, 1.4, t ** 0.62)]; }), body = (Q, c, e) => { path([...Q.map(([a, b, w]) => [a - w, b]), ...[...Q].reverse().map(([a, b, w]) => [a + w, b])]); g.closePath(); fill(c); if (e) ink(GOLD, e, 1); }; body(W, 'rgba(120,130,168,0.28)', 0.3); const Q = W.filter((_, n) => n / 40 <= k); if (Q.length > 1) body(Q, `rgba(${GOLD},0.3)`, 0.9);
      for (let n = 0; n < 30; n++) { const t = n / 30; if (t > k - 0.02) break; const [a, b] = P(t), q = lerp(1, 0.16, t ** 0.62); ell(a + (n % 2 ? 5 : -5) * q, b, 3.6 * q, 2 * q); fill(`rgba(${GOLD},0.95)`); }
      for (const [a, b, q] of [[168, 24, 0.55], [214, 14, 0.4], [340, 26, 0.6], [386, 60, 0.95], [-70, 40, 1], [-190, 24, 0.9], [-320, 50, 1.2], [480, 40, 1], [610, 24, 0.8], [740, 50, 1.2]]) tree(a, H + b, q, now); hut(70, 246, 2, 1); sage(x, y - 9 * z, 10 * z, now);
    },
    /** 他坐在谷田当中，风从他那里吹出去，一圈一圈，谷子跟着弯，远处的人心里也亮了 */
    wind({ s, now }) {
      const F = 178, X = 200, Y = 232, reach = 700 * ramp(s, 0.4, 7.4); land(F); village(F, now, 0, 0.6);
      for (let n = 0; n < 9; n++) { const t = mod(now * 0.16 + n / 9, 1), e = n % 2 ? 1 : -1, d0 = 20 + t * 420; if (d0 > reach) continue; const P = []; for (let q = 0; q <= 14; q++) P.push([X + e * (d0 + q * 6), 104 + (n % 5) * 15 + Math.sin(q * 0.45 + n) * 5]); path(P); ink(LAMP, 0.8 * Math.sin(Math.PI * t), 1.4); const [a, b] = P.at(-1); g.beginPath(); for (let q = 0; q < 4.4; q += 0.3) g.lineTo(a + e * Math.sin(q) * (7 - q), b - 6 + Math.cos(q) * (7 - q)); ink(LAMP, 0.7 * Math.sin(Math.PI * t), 1.2); }
      for (let r = 0; r < 5; r++) for (let n = 0; n < 46; n++) { const x = L + n * 27 + (r % 2) * 13 + RND[n + r * 30][0] * 7, y = 198 + r * 21, d = Math.hypot(x - X, (y - Y) * 2); if (d < 34) continue; const w = d < reach ? 0.6 + 0.24 * Math.sin(d * 0.045 - now * 3.2) : 0; millet(x, y, 0.95 + r * 0.08, now, Math.sign(x - X) * w); }
      for (const [x, y] of [[96, 204], [306, 206], [38, 236], [362, 238], [-60, 210], [-200, 230], [-340, 214], [470, 212], [600, 234], [740, 214]]) one(x, y, 6.4, 0.06 + 0.94 * cl((reach - Math.abs(x - X)) / 50)); glow(X, Y, 90, 60, GOLD, 0.5); sage(X, Y - 6, 11, now);
    },
    /** 石头底下一粒小小的种子，谁也没看见；它顶开石缝，长出来，开了花 */
    tiny({ s, now }) {
      const F = 176, X = 200, k = ramp(s, 0.6, 3.6), up = ramp(s, 3.2, 6.4), fl = ramp(s, 5.8, 7.8); sky(1); hills(F, L, R, 0.8); { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#33293a'); q.addColorStop(1, '#15101c'); g.fillStyle = q; g.fillRect(L, F, R - L, 600); } seg(L, F, R, F, PALE, 0.9, 1.3); for (let n = 0; n < 100; n++) { const [a, b, c] = RND[n + 40]; ell(L + a * (R - L), F + 24 + b * 100, 1.5 + c * 3.4, 1 + c * 2); ink('190,160,140', 0.3, 0.8); } village(F, now, 190, 0.6);
      for (const e of [-1, 1]) at(X + e * (2 + 9 * k), F + 6, e * 0.16 * k, () => { path([[0, 8], [0, -14], [e * 22, -21], [e * 58, -17], [e * 82, -4], [e * 86, 8]]); g.closePath(); fill('#3a4568'); ink(PALE, 0.95, 1.5); seg(e * 24, -16, e * 34, 2, PALE, 0.35, 0.9); seg(e * 58, -12, e * 64, 2, PALE, 0.3, 0.9); });
      const S = 252, top = lerp(S, F - 74, Math.max(k * 0.42, up)); glow(X, S, 44, 34, GOLD, 0.7); for (const e of [-1, -0.4, 0.4, 1]) { path(part(bez(X, S + 4, X + e * 14, S + 16, X + e * 34, S + 28, 14), k)); ink('240,226,190', 0.9 * k, 1.2); } if (k > 0.02) { const P = []; for (let y = S; y > top; y -= 4) P.push([X + Math.sin(y * 0.05) * 3, y]); P.push([X + Math.sin(top * 0.05) * 3, top]); path(P); ink(LEAF, 1, 3); }
      const tx = X + Math.sin(top * 0.05) * 3; for (const [q, e] of [[0.4, 1], [0.56, -1], [0.74, 1]]) { const y = lerp(F, top, q), z = ramp(up, q * 0.8, q * 0.8 + 0.3); if (z > 0.01) at(X + Math.sin(y * 0.05) * 3, y, e > 0 ? -0.5 : Math.PI + 0.5, () => { g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, -10, 28, 0); g.quadraticCurveTo(12, 8, 0, 0); g.closePath(); fill('#1f5a4c'); ink(LEAF, 1, 1.2); }); }
      if (fl > 0.01) { glow(tx, top - 4, 70 * fl, 60 * fl, GOLD, 0.6); for (let n = 0; n < 5; n++) at(tx, top - 4, (n / 5) * TAU - 0.3, () => { ell(0, -9 * fl, 5.6 * fl, 9 * fl); fill('#b8607e'); ink(PINK, 1, 1.2); }); ell(tx, top - 4, 4 * fl, 4 * fl); fill('#ffe29e'); } ell(X, S, 5.4, 4); fill('#8a6428'); ink(RIPE, 1, 1.4); sage(72, F - 11, 9, now); one(326, F - 9, 7, 0.1 + 0.85 * fl);
    },
    /** 夯土墙上的木门开了，他抬脚走进去，里面是亮的 */
    gate({ s, now }) {
      const F = 218, open = ramp(s, 0.5, 3), go = ramp(s, 1, 6.6), X = 200; land(F); glow(X, F - 40, 200 * open, 130 * open, GOLD, 0.3); wall(L, F, 146 - L, 66); wall(254, F, R - 254, 66); for (const [a, b] of [[L, 150], [250, R]]) { g.beginPath(); g.rect(a, F - 74, b - a, 9); fill('#463d2c'); ink(THATCH, 0.95, 1.2); for (let x = a + 4; x < b; x += 7) seg(x, F - 73, x - 2, F - 64, THATCH, 0.4, 0.7); }
      g.beginPath(); g.rect(152, F - 100, 96, 100); fill('#0c1226'); if (open > 0) { g.save(); g.beginPath(); g.rect(152, F - 100, 96, 100); g.clip(); glow(X, F - 30, 110, 110, GOLD, 0.95 * open); hut(X, F - 26, 0.8, open); tree(170, F - 24, 0.8, now); tree(232, F - 24, 0.7, now); path([[190, F - 26], [210, F - 26], [232, F], [168, F]]); g.closePath(); fill(`rgba(${GOLD},${0.6 * open})`); g.restore(); }
      for (const e of [-1, 1]) { const w = lerp(47, 13, open), h = 9 * open, x0 = X + e * 48, x1 = x0 - e * w; path([[x0, F - 100], [x1, F - 100 - h], [x1, F + h * 1.6], [x0, F]]); g.closePath(); fill('#5a4030'); ink(WOOD, 0.95, 1.4); for (const q of [0.22, 0.52, 0.82]) seg(x0, F - 100 + 100 * q, x1, lerp(F - 100 - h, F + h * 1.6, q), WOOD, 0.7, 1.2); }
      for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 53 - 6, F - 112, 12, 112); fill('#54402c'); ink(WOOD, 0.95, 1.4); } g.beginPath(); g.rect(X - 72, F - 118, 144, 12); fill('#54402c'); ink(WOOD, 0.95, 1.4);
      const pts = bez(20, F + 56, 190, F + 66, 200, F - 12, 30), i = Math.min(29, Math.floor(go * 30)), t = go * 30 - i, x = lerp(pts[i][0], pts[i + 1][0], t), y = lerp(pts[i][1], pts[i + 1][1], t); path(pts); ink(GOLD, 0.25, 9); path(pts.slice(0, i + 1).concat([[x, y]])); ink(GOLD, 0.95, 2.4); sage(x, y - 9, lerp(11, 7.5, go), now);
    },
    /** 鱼往水底躲进水草后面，可是水清、月亮亮，一片一片鳞都看得见 */
    fish({ s, now }) {
      const W = 92, k = ramp(s, 0.2, 3.6), c = ramp(s, 2.8, 7); sky(1); moon(312, 40, 1); hills(W, L, R, 0.9); { const q = g.createLinearGradient(0, W, 0, 300); q.addColorStop(0, c > 0 ? '#2d5f9a' : '#1b3a66'); q.addColorStop(1, `rgb(${Math.round(lerp(9, 27, c))},${Math.round(lerp(16, 62, c))},${Math.round(lerp(34, 104, c))})`); g.fillStyle = q; g.fillRect(L, W, R - L, 600); } seg(L, W, R, W, LAMP, 0.95, 1.5);
      for (let n = 0; n < 36; n++) { const [a, b, d] = RND[n + 20], y = W + 5 + b * 34, x = L + mod(a * 1240 + now * 7, R - L); seg(x, y, x + 10 + d * 14, y, LAMP, 0.45 - b * 0.25, 0.9); } for (let n = 0; n < 5; n++) { const w = 26 - n * 3 + Math.sin(now * 1.6 + n) * 4; seg(312 - w, W + 5 + n * 7, 312 + w, W + 5 + n * 7, GOLD, 0.8 - n * 0.13, 1.2); }
      const B = 262; path([[L, 400], [L, B], ...Array.from({ length: 63 }, (_, n) => [L + n * 20, B + Math.sin(n * 0.9) * 4]), [R, 400]]); g.closePath(); fill('#26304a'); ink(PALE, 0.4 + 0.5 * c, 1.2); for (let n = 0; n < 60; n++) { const [a, b, d] = RND[n + 200]; ell(L + a * (R - L), B + 7 + b * 24, 3 + d * 6, 2 + d * 3.4); fill('#3a4668'); ink(PALE, 0.3 + 0.6 * c, 0.9); }
      const fx = lerp(96, 214, k), fy = lerp(136, 228, k), hold = Math.sin(now * 0.8) * 2 * k; glow(fx, fy, 110, 60, GOLD, 0.4 * c); carp(fx + hold, fy, 1.75, lerp(0.75, 0.06, k), now * (k < 1 ? 9 : 3), c); for (const [x, y, z] of [[70, 244, 0.8], [344, 238, 0.8], [-120, 230, 0.9], [-290, 246, 0.8], [520, 236, 0.9], [690, 244, 0.8]]) carp(x + Math.sin(now * 0.3 + x) * 8, y, z, 0, now * 4 + x, c);
      for (const [x, h] of [[150, 58], [168, 76], [186, 50], [246, 66], [266, 80], [284, 52], [24, 50], [380, 60], [-70, 60], [-200, 70], [-340, 56], [450, 64], [590, 72], [760, 60]]) { g.beginPath(); g.moveTo(x, B + 2); g.bezierCurveTo(x + 9 + Math.sin(now + x) * 4, B - h * 0.4, x - 9 + Math.sin(now * 1.1 + x) * 5, B - h * 0.7, x + 3 + Math.sin(now * 0.9 + x) * 7, B - h); ink(LEAF, 0.55 + 0.35 * c, 2); }
    },
    /** 他低头看一盆水：起先水面晃，影子是碎的；水静下来，影子和他一样金，底下没有一点脏东西 */
    basin({ s, now }) {
      const F = 222, k = ramp(s, 1.4, 5.6), y = 96, W = 172, w = (1 - k) * 1; land(F); village(F, now, 215, 0.5); tree(40, F + 2, 1.2, now); tree(364, F + 2, 1.1, now);
      for (const e of [-1, 1]) { path([[200 + e * 103, W + 15], [200 + e * 117, W + 12], [200 + e * 117, W + 32], [200 + e * 99, W + 31]]); ink(GOLD, 0.95, 3); } g.beginPath(); g.moveTo(92, W); g.bezierCurveTo(96, W + 52, 132, W + 72, 160, W + 74); g.lineTo(240, W + 74); g.bezierCurveTo(268, W + 72, 304, W + 52, 308, W); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.95, 1.6); g.save(); g.clip(); for (const q of [34, 52]) { g.beginPath(); g.moveTo(80, W + q - 10); g.quadraticCurveTo(200, W + q + 26, 320, W + q - 10); ink(GOLD, 0.6, 1.1); } g.restore();
      ell(200, W, 109, 34); fill('#36595a'); ink(GOLD, 1, 1.7); ell(200, W + 1, 99, 28); fill(WATER); ink(LAMP, 0.8, 1); g.save(); ell(200, W + 1, 99, 28); g.clip(); glow(200, W + 2, 100, 32, GOLD, 0.75 * k);
      for (let n = 0; n < 9; n++) { const a = (n - 4) * 11 * w, b = Math.sin(now * 5 + n * 1.3) * 7 * w; ell(200 + a + b, W + 2 + (n - 4) * 2.7, 14 * Math.sqrt(1 - ((n - 4) / 5) ** 2) + 3 * w, 1.7); fill(`rgba(255,226,158,${lerp(0.75, 1, k)})`); } if (k > 0.6) { ell(200, W + 2, 14, 11.5); fill(`rgba(255,226,158,${ramp(k, 0.6, 1)})`); } for (let n = 0; n < 5; n++) { ell(200, W + 1, 22 + n * 18 + Math.sin(now * 3 + n) * 5 * w, 6 + n * 5.4); ink(LAMP, 0.12 + 0.6 * w, 1.1); } g.restore();
      sage(200, y + Math.sin(now) * 0.6, 14, now); for (let n = 0; n < 4; n++) { const q = 118 + n * 9; seg(200, q, 200, q + 4, GOLD, 0.8 * k, 1.3); }
    },
    /** 大家一起走在路上，雾来了，谁也看不见谁。别人坐下歇着，他照样走；雾散开，他已经在山顶 */
    fog({ s, now }) {
      const F = 226, f = (x) => F + 18 - 118 * cl((x - 170) / 176) ** 1.25, m = ramp(s, 1.2, 2.6) * (1 - ramp(s, 5.6, 7.2)), X = s < 2 ? lerp(84, 146, s / 2) : lerp(146, 344, ramp(s, 2, 6.4)); land(F); village(F, now, 470, 0.6); const M = []; for (let x = 130; x <= R; x += 8) M.push([x, x < 372 ? f(x) : Math.min(F + 18, 126 + (x - 372) * 0.42 + Math.sin(x * 0.05) * 5)]); path([...M, [R, 500], [130, 500]]); g.closePath(); fill('#111a33'); path(M.slice(4)); ink(PALE, 0.85, 1.4); for (let n = 1; n < 7; n++) { path(M.filter(([x]) => x > 200 + n * 12).map(([x, y]) => [x, y + n * 13])); ink(PALE, 0.18, 0.8); } for (const [x, q] of [[28, 1.1], [-96, 1], [-220, 1.1], [-350, 1]]) hut(x, F + 2, q, 0.8); for (const x of [-34, -160, -290]) tree(x, F + 2, 1.1, now); line(f, L, 352, 0.9);
      [[34, 0], [62, 0.1], [112, 0.2], [138, 0.05]].forEach(([x, d], n) => { const q = lerp(x - 40, x, ramp(s, 0, 2)), sit = ramp(s, 2.2, 3); one(q, f(q) - 10 + 3 * sit, 7, 0.35 * (1 - 0.5 * sit) + d); });
      for (let q = 150; q < X - 14; q += 13) { ell(q, f(q) + 6, 2.4, 1.4); fill(`rgba(${GOLD},0.9)`); } glow(X, f(X) - 13, 90, 70, GOLD, 0.5 * ramp(s, 5.8, 7.6)); sage(X, f(X) - 13, 9.5, now);
      if (m > 0.01) { g.fillStyle = `rgba(96,112,152,${0.78 * m})`; g.fillRect(L, 84, R - L, 400); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 10], x = L + mod(a * 1240 + now * (8 + c * 10), R - L), y = 92 + b * 176; glow(x, y, 110 + c * 60, 24 + c * 14, '168,182,216', 0.6 * m); const P = []; for (let q = -50; q <= 50; q += 10) P.push([x + q, y + Math.sin(q * 0.06 + n) * 4]); path(P); ink('214,224,248', 0.35 * m, 1.1); } }
    },
    /** 夜里一个人在屋里。西北角最暗，他走过去，对着那个角端端正正坐下，那里也亮了 */
    corner({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 4), lit = ramp(s, 3, 7), X = lerp(262, 144, k), Y = lerp(F + 34, F + 16, k); land(F); village(F, now, 260, 0.1);
      // 屋里：北墙、西墙、东墙和地
      path([[92, 78], [308, 78], [308, F], [92, F]]); g.closePath(); fill('#1c2138'); ink(PALE, 0.8, 1.2); path([[92, 78], [30, 60], [30, 262], [92, F]]); g.closePath(); fill('#151a30'); ink(PALE, 0.8, 1.2); path([[308, 78], [370, 60], [370, 262], [308, F]]); g.closePath(); fill('#20263f'); ink(PALE, 0.8, 1.2); path([[92, F], [308, F], [370, 262], [30, 262]]); g.closePath(); fill('#29243a'); ink(PALE, 0.8, 1.2);
      for (let n = 1; n < 9; n++) { const q = n / 9; seg(92, lerp(78, F, q), 308, lerp(78, F, q), PALE, 0.12, 0.7); seg(92, lerp(78, F, q), 30, lerp(60, 262, q), PALE, 0.12, 0.7); seg(308, lerp(78, F, q), 370, lerp(60, 262, q), PALE, 0.12, 0.7); }
      glow(96, F - 46, 90, 120, '2,4,12', 0.98 * (1 - lit)); glow(96, F - 30, 100, 120, GOLD, 0.7 * lit); seg(92, 80, 92, F, GOLD, 0.2 + 0.75 * lit, 1.6); path([[30, 262], [92, F], [200, F]]); ink(GOLD, 0.7 * lit, 1.4);
      path([[8, 64], [70, 22], [330, 22], [392, 64]]); g.closePath(); fill('#3d3629'); ink(THATCH, 0.95, 1.4); for (let n = 0; n <= 52; n++) seg(lerp(71, 329, n / 52), 23, lerp(10, 390, n / 52), 66 - (n % 3) * 2, THATCH, 0.34, 0.7); seg(66, 21, 334, 21, THATCH, 1, 3.4); for (const x of [30, 370]) { g.beginPath(); g.rect(x - 5, 64, 10, 200); fill('#4a4330'); ink(THATCH, 0.9, 1.1); }
      flame(326, F + 40, 34, now); mat(144, F + 30, 30); mat(262, F + 46, 28); pot(284, F + 6, 26); for (let n = 1; n < 6; n++) if (k > n / 6) { ell(lerp(262, 144, n / 6), lerp(F + 46, F + 30, n / 6), 2, 1.2); fill(`rgba(${GOLD},0.7)`); } sage(X, Y, 11, now);
    },
    /** 他坐在树下一动不动；路过的人一个一个停下来，围过来，低下身子 */
    still({ s, now }) {
      const F = 172, X = 200, Y = 186; land(F); village(F, now, 215, 0.6); tree(200, F + 6, 2.7, now); glow(X, Y, 130, 70, GOLD, 0.3 + 0.25 * ramp(s, 2, 7)); mat(X, Y + 16, 34); sage(X, Y, 12, now);
      for (let n = 0; n < 13; n++) { const e = n % 2 ? 1 : -1, a = Math.PI * (0.06 + (n / 12) * 0.88), tx = X - Math.cos(a) * (118 + (n % 3) * 20), ty = Y + 28 + Math.sin(a) * (34 + (n % 3) * 9), t0 = 0.2 + (n * 0.31), k = ramp(s, t0, t0 + 3), bow = ramp(s, t0 + 2.8, t0 + 3.6), x = lerp(X + e * (330 + n * 16), tx, k), y = lerp(264, ty, k); ell(x, y + 10, 10, 2.6); fill('rgba(8,12,26,0.6)'); one(x, y + 5 * bow, 7, 0.15 + 0.75 * bow); if (bow > 0) { g.beginPath(); g.moveTo(x - 11, y + 15); g.lineTo(x + 11, y + 15); ink(GOLD, 0.8 * bow, 1.6); } }
    },
    /** 出远门的人，把自己的粮食、罐子、布包放在他门口，什么也没问，就放心走了 */
    trust({ s, now }) {
      const F = 206, G = F + 46; land(F); village(F, now, 215, 0.5); hut(92, F + 6, 2.1, 1); tree(168, F + 4, 1.5, now); tree(352, F + 2, 1.2, now); sage(74, F + 28, 11, now); line(() => G + 14, 120, R, 0.6, 1.8); glow(118, F + 26, 100, 40, GOLD, 0.35);
      [[118, 0], [150, 2], [184, 4]].forEach(([dx, t0], n) => { const come = ramp(s, t0, t0 + 1.7), away = ramp(s, t0 + 2, t0 + 4.4), x = lerp(lerp(420, dx + 18, come), 300 + n * 42, away), put = come >= 1, gx = put ? dx : x - 17, gy = put ? F + 36 : G - 2; if (n === 0) { basket(gx, gy, 13); for (let q = -3; q <= 3; q++) { ell(gx + q * 3.4, gy - 15 - (3 - Math.abs(q)) * 1.2, 3.2, 3); fill(`rgb(${RIPE})`); } } if (n === 1) pot(gx, gy, 27, 1); if (n === 2) { path([[gx - 11, gy - 14], [gx + 15, gy - 18], [gx + 15, gy - 4], [gx - 11, gy]]); g.closePath(); fill('#5a4a78'); ink('206,186,240', 0.95, 1.2); seg(gx + 3, gy - 16, gx + 3, gy - 2, GOLD, 0.8, 1.6); ell(gx - 11, gy - 7, 6, 7); fill('#5a4a78'); ink('206,186,240', 0.95, 1.2); ell(gx - 11, gy - 7, 3, 3.6); ink('206,186,240', 0.7, 0.9); }
        one(x, G - 4, 8, 0.25 + 0.65 * ramp(s, t0 + 1.4, t0 + 2.2)); seg(x + 11, G - 14, x + 13, G + 10, WOOD, 1, 1.8); });
    },
    /** 庙里：两边本来在争，主祭的人捧着酒，一声不响走到案前，争吵一处一处停下，只有热气往上升 */
    offer({ s, now }) {
      const F = 218, go = ramp(s, 0.4, 4.6), hush = (n) => 1 - ramp(s, 1.6 + n * 0.7, 2.4 + n * 0.7); land(F); village(F, now, 260, 0.3); fane(200, F, 168, 134); glow(200, F - 40, 140, 80, ORA, 0.3 + 0.3 * go); altar(200, F - 34, 74, 34); ding(200, F - 34, 38); gui(156, F - 34, 25, 1); gui(244, F - 34, 25, 1); hu(128, F, 44); hu(272, F, 44); steam(200, F - 74, 46, now); steam(156, F - 62, 30, now, 0, 0.5); steam(244, F - 62, 30, now, 0, 0.5);
      [[60, 14], [92, 24], [308, 24], [340, 14]].forEach(([x, y], n) => { const a = hush(n % 2 ? 1 + n : n), e = n % 2 ? -1 : 1; glow(x, F + y, 40, 40, RED, 0.5 * a); dressed(x, F + y, 8); say(x, F + y, e > 0 ? 0 : Math.PI, now + n * 0.3, a, RED, 18); ell(x, F + y + 13, 13, 3.4); ink(GOLD, 0.9 * (1 - a), 1.3); });
      const x = 200, y = lerp(F + 62, F + 20, go); for (let q = F + 70; q > y + 18; q -= 8) { ell(200, q, 2.2, 1.3); fill(`rgba(${GOLD},0.8)`); } glow(x, y, 60, 60, GOLD, 0.5); dressed(x, y, 10.5, GOLD); jue(x + 24, y + 8, 22); 
    },
    /** 他自己先下田翻土；赏人用的丝帛还好好堆在树下，没有动，大家却都跟着下田了 */
    plow({ s, now }) {
      const F = 176, k = ramp(s, 0.2, 7); land(F); sky(1); { const q = g.createLinearGradient(0, -60, 0, F); q.addColorStop(0, 'rgba(60,60,110,0)'); q.addColorStop(1, 'rgba(206,140,96,0.45)'); g.fillStyle = q; g.fillRect(L, -300, R - L, F + 300); } hills(F, L, R, 0.9); ground(F); village(F, now, 215, 0.4); tree(38, F + 2, 1.5, now);
      // 几卷丝帛，搁在木架上，落了叶子
      path([[12, F + 26], [72, F + 26], [98, F + 20]]); ink(WOOD, 1, 3); for (const x of [18, 66]) seg(x, F + 26, x, F + 36, WOOD, 1, 2.4); for (const [x, y, c] of [[24, 17, '#7a3a50'], [43, 17, '#3a6a78'], [62, 17, '#7a6a30'], [33, 4, '#5a4a78'], [53, 4, '#7a3a50']]) { path([[x, F + y - 7.4], [x + 26, F + y - 12], [x + 26, F + y + 2.6], [x, F + y + 7.4]]); g.closePath(); fill(c); ink(GOLD, 0.8, 1.1); seg(x + 13, F + y - 9.6, x + 13, F + y + 5, GOLD, 0.6, 1.4); ell(x, F + y, 7, 7.4); fill(c); ink(GOLD, 0.95, 1.2); g.beginPath(); for (let q = 0; q < 11; q += 0.5) g.lineTo(x + Math.cos(q) * (6.6 - q * 0.55), F + y + Math.sin(q) * (5.4 - q * 0.45)); ink(GOLD, 0.7, 0.9); }
      path([[100, F + 12], [396, F + 12], [430, F + 100], [70, F + 100]]); g.closePath(); fill('#33291f'); ink('196,150,110', 0.7, 1.1);
      [[104, 40, 0], [94, 60, 2], [84, 80, 3.2], [112, 22, 4.2]].forEach(([x0, y, t0], n) => { const q = n ? ramp(s, t0 + 1, 8.3) * (0.92 - n * 0.1) : k, come = n ? ramp(s, t0, t0 + 1) : 1; const x = ridge(x0, 372, F + y, q); for (let m = 0; m < 14; m++) { const a = x0 + 8 + m * 19; if (a < x - 26) tuft(a, F + y - 1, 0.55, now, 0.95); } const X = lerp(n % 2 ? -30 : 440, x, come), Y = F + y - 12 + Math.sin(now * 3 + n) * (s < 8.3 ? 1.5 : 0); at(X + 4, Y - 6, 0, () => { g.scale(0.62, 0.62); lei(); }); if (n) one(X - 3, Y, 7.4, 0.2 + 0.7 * come); else sage(X - 3, Y, 9.5, now); });
    },
    /** 刑具靠在一边，藤都爬上去了。有人摸黑来偷粮，看见他安安静静坐在那里，把筐放回去了 */
    axes({ s, now }) {
      const F = 200, G = F + 44, come = ramp(s, 0.2, 2.4), away = ramp(s, 2.6, 3.6), back = ramp(s, 4, 5.4), calm = ramp(s, 5.4, 7.8), X = lerp(lerp(lerp(lerp(440, 300, come), 344, away), 300, back), 192, calm); land(F); village(F, now, 215, 0.35); tree(360, F + 2, 1.3, now);
      for (const [x, r, h] of [[42, 0.08, 104]]) { at(x, F + 14, r, () => yue(h)); const P = []; for (let q = 0; q < h * 0.5; q += 3) P.push([x + Math.sin(r) * q + Math.sin(q * 0.2) * 5, F + 14 - q]); path(P); ink(LEAF, 0.95, 1.6); P.forEach(([a, b], n) => { if (n % 3 === 0) { ell(a + (n % 2 ? 5 : -5), b, 4, 2.6, n % 2 ? -0.5 : 0.5); fill('#1f5a4c'); ink(LEAF, 0.9, 0.8); } }); }
      // 圆的谷仓：矮土台、土墙、尖草顶
      g.beginPath(); g.rect(178, F + 6, 88, 6); fill('#26304e'); ink(PALE, 0.85, 1.1); path([[186, F + 8], [190, F - 42], [254, F - 42], [258, F + 8]]); g.closePath(); fill('#4a4030'); ink(THATCH, 0.95, 1.4); for (let q = -34; q < 8; q += 7) seg(188, F + q, 256, F + q, THATCH, 0.35, 0.8); g.beginPath(); g.rect(210, F - 30, 24, 24); fill('#141220'); ink(THATCH, 0.95, 1.2); path([[174, F - 38], [222, F - 84], [270, F - 38]]); g.closePath(); fill('#463d2c'); ink(THATCH, 1, 1.4); for (let n = 1; n < 18; n++) seg(222, F - 83, lerp(176, 268, n / 18), F - 39, THATCH, 0.4, 0.7);
      mat(134, G + 6, 30); glow(134, G - 10, 90 + 60 * calm, 50 + 20 * calm, GOLD, 0.45); sage(134, G - 11, 11.5, now);
      const held = s > 2.4 && s < 5.4, bx = held ? X - 22 : 278, by = G + (held ? 2 : -14); basket(bx, by, 13); for (let q = -3; q <= 3; q++) { ell(bx + q * 3.4, by - 15 - (3 - Math.abs(q)) * 1.2, 3.2, 3); fill(`rgb(${RIPE})`); } if (held) seg(X - 9, G - 8, bx + 8, by - 13, RED, 0.7, 1.4);
      const y = G - 6 + 5 * calm; glow(X, y, 50, 50, RED, 0.5 * (1 - calm)); light(X, y, 8.5, RED, 1 - calm); one(X, y, 8.5, 0.9 * calm, calm); if (calm > 0) { seg(X - 13, y + 13, X + 13, y + 13, GOLD, 0.8 * calm, 1.6); }
    },
    /** 他在屋里不出来，只从门缝里透出一点光；四方的国君坐着车来，心里也点起一样的光 */
    hidden({ s, now }) {
      const F = 150, k = ramp(s, 0.3, 5), on = ramp(s, 4, 7.6), roll = lerp(0, 9, k), t = k < 1 ? s * 7 : 0.6; sky(1); hills(F, L, R, 1); ground(F); village(F, now, 250, 0.3); for (const x of [112, 288]) tree(x, F + 2, 1.3, now);
      for (const e of [-1, 1]) for (const y of [218, 268]) { path(bez(200 + e * 8, F + 8, 200 + e * 40, y, 200 + e * 420, y, 24)); ink('110,120,160', 0.5, y > 240 ? 11 : 7); path(bez(200 + e * 8, F + 8, 200 + e * 40, y, 200 + e * 420, y, 24)); ink(GOLD, 0.9 * on, 1.8); }
      glow(200, F - 6, 70 + 80 * on, 50 + 40 * on, GOLD, 0.45); hut(200, F + 6, 1.7, 0.1); g.beginPath(); g.rect(189, F - 28, 18, 28); fill('#33291f'); ink(WOOD, 0.95, 1.2); for (const x of [189.6, 198, 206.4]) seg(x, F - 27, x, F - 1, GOLD, 1, 1.8); for (let n = 0; n < 5; n++) seg(196 + n * 0.8 - 14 - n * 2, F + 3 + n * 2.6, 200 + 14 + n * 2, F + 3 + n * 2.6, GOLD, 0.7 - n * 0.12, 1.1);
      [[-1, 218, 0.58, 96], [1, 218, 0.58, 304], [-1, 268, 0.72, 84], [1, 268, 0.72, 316]].forEach(([e, y, z, tx], n) => { const x = lerp(200 + e * (236 + n * 14), tx, k); g.save(); g.translate(x, 0); g.scale(-e, 1); cart(-26 * z, y + 2, z, t + n, roll); g.restore(); const X = x + e * 26 * z, Y = y - 32 * z - 3; royal(X, Y, 6.6, KING, now); light(X, Y, 4.4 * on, GOLD, on); });
    },
    /** 四边的火熄了，长戈放倒捆起来，城门打开，马放到草坡上吃草；他只是恭恭敬敬坐在中间 */
    peace({ s, now }) {
      const F = 190, k = ramp(s, 0.4, 7), calm = ramp(s, 0.4, 3.4), lay = ramp(s, 2, 5), open = ramp(s, 3.6, 7); land(F); for (const x of [92, 330, -60, -220, -360, 470, 620, 760]) { glow(x, F - 16, 70, 60, RED, 0.7 * (1 - calm)); blaze(x, F - 8, 13, 34 * (1 - calm), now); } hut(298, F - 34, 0.95, open); wall(252, F + 2, 92, 58); wall(-160, F + 2, 90, 50); wall(520, F + 2, 100, 54);
      g.beginPath(); g.rect(278, F - 40, 40, 42); fill('#0c1226'); if (open > 0) { glow(298, F - 16, 42 * open, 42 * open, ORA, 0.95); glow(298, F + 14, 70 * open, 24 * open, ORA, 0.5); } for (const e of [-1, 1]) { const w = lerp(20, 5, open); g.beginPath(); g.rect(e < 0 ? 278 : 318 - w, F - 40, w, 42); fill('#5a4030'); ink(WOOD, 0.95, 1.2); } g.beginPath(); g.rect(272, F - 47, 52, 8); fill('#54402c'); ink(WOOD, 0.95, 1.2);
      for (const [x, q] of [[20, 0.9], [66, 0.8], [-20, 0.9], [396, 0.9], [440, 0.8], [690, 0.9]]) hut(x, F + 2, q, 0.05 + 0.9 * calm); tree(140, F + 2, 1.2, now); tree(218, F + 2, 1, now);
      // 长戈：一排立着，放倒，捆成一捆
      for (let n = 0; n < 8; n++) at(lerp(30 + n * 15, 58, lay), lerp(F + 58, F + 66 - n * 2.4, lay), lerp(0, 1.5 + (n % 3) * 0.02, lay * lay), () => ge(78)); if (lay > 0.9) for (const x of [82, 104]) { seg(x, F + 44, x + 1, F + 70, ORA, ramp(lay, 0.9, 1), 4); }
      const gz = ramp(s, 3, 6.6); dim(gz, () => { horse(lerp(410, 326, gz), F + 66, 0.62, gz < 1 ? s * 5 : 0.5 + Math.sin(now * 0.5) * 0.1, 1); horse(lerp(470, 382, gz), F + 50, 0.5, gz < 1 ? s * 5 + 1 : 0.8, 1); for (const x of [270, 296, 318, 344, 368, 392]) tuft(x, F + 72, 0.8, now); });
      glow(208, F + 42, 60 + 260 * k, 40 + 70 * k, GOLD, 0.5); mat(208, F + 60, 28); sage(208, F + 43, 11, now);
    },
    /** 文王不出声，从人群前面慢慢走过；天上柔和的光落下来，他走过的地方，人心里都亮了 */
    wen({ s, now }) {
      const F = 200, X = lerp(24, 250, ramp(s, 0.4, 6.8)), k = ramp(s, 0.6, 6); sky(1); { const q = g.createLinearGradient(0, -100, 0, 190); q.addColorStop(0, `rgba(${GOLD},${0.42 * k})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(L, -400, R - L, 600); } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 70], t = mod(now * (0.05 + b * 0.03) + c, 1); light(L + a * (R - L), -30 + t * 220, 1.1, GOLD, 0.8 * k * Math.sin(Math.PI * t)); } hills(F, L, R, 0.9); ground(F); village(F, now, 0, 0.5); tree(130, F + 2, 1.1, now); tree(262, F + 2, 1.1, now); line(() => F + 26, L, X, 0.95);
      for (let r = 0; r < 2; r++) for (let n = -11; n < 17; n++) { const x = 26 + n * 29 + r * 13, on = x < 14 || x > 420 ? k * 0.8 : ramp(X, x - 14, x + 24); one(x + (RND[n + r * 40 + 20][1] - 0.5) * 17, F + 48 + r * 20 + RND[n + r * 40 + 20][0] * 13, 5.4 + 1.6 * RND[n + r * 40 + 20][2], 0.06 + 0.94 * on); } glow(X, F + 6, 80, 60, GOLD, 0.45 * k); royal(X, F + 10, 10.5, KING, now); light(X, F + 10, 6, GOLD, 0.5 + 0.5 * k);
    },
    /** 有人站在高台上对着大家大吼，人群缩成一团；吼得累了，大家四散走开，心里一点也没亮 */
    loud({ s, now }) {
      const F = 200, yell = 1 - 0.75 * ramp(s, 4.4, 5.4), press = ramp(s, 0.4, 1.8) * (1 - ramp(s, 4.4, 5.4)), away = ramp(s, 4.6, 7.8); land(F); village(F, now, 215, 0.35); wall(34, F + 30, 76, 46); for (let n = 0; n < 4; n++) seg(110, F + 30 - n * 11, 116 + (3 - n) * 6, F + 30 - n * 11, PALE, 0.8, 1.3); const X = 74, Y = F - 30 + Math.sin(now * 9) * 1.2 * yell; petty(X, Y, 11, now); for (let n = 0; n < 6; n++) { const t = mod(now * 0.5 + n / 6, 1); for (const a of [-0.2, 0.16, 0.52]) { g.beginPath(); g.arc(X, Y, 20 + t * 220, a - 0.13, a + 0.13); ink(RED, 0.95 * (1 - t) * yell, 3 - t * 1.4); } }
      for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 50], x0 = 168 + (n % 6) * 34 + a * 10, y0 = F + 34 + Math.floor(n / 6) * 20 + b * 5, px = lerp(x0, 268 + (x0 - 250) * 0.46 + (b - 0.5) * 12, press), py = lerp(y0, F + 66 + (y0 - F - 54) * 0.55 + (a - 0.5) * 9, press), e = n % 3 ? 1 : -1; const x = lerp(px, px + e * (90 + a * 170), away), y = lerp(py, y0 + (b - 0.4) * 18, away); one(x + Math.sin(now * 14 + n) * 0.9 * press, y, 6.4, 0.06); if (away > 0.05) for (let q = 1; q < 4; q++) { ell(x - e * q * 9, y + 8, 1.6, 1); fill(`rgba(${LAMP},${0.6 * away - q * 0.12})`); } }
    },
    /** 一根绒毛从天上飘下来，左一下右一下，落到他面前，轻得没有一点动静 */
    down({ s, now }) {
      const F = 232, k = cl(s / 7.4), X = 200 + Math.sin(k * 9.4) * 86 * (1 - k), Y = lerp(22, 158, k ** 0.9) + Math.sin(now * 1.3) * 1.6, r = -0.28 + Math.cos(k * 9.4) * 0.5 * (1 - k); land(F); village(F, now, 215, 0.45); tree(36, F + 2, 1.3, now); tree(368, F + 2, 1.2, now); const P = []; for (let q = 0; q <= k; q += 0.012) P.push([200 + Math.sin(q * 9.4) * 86 * (1 - q), lerp(22, 158, q ** 0.9) + 8]); if (P.length > 1) { path(P); ink(LAMP, 0.35, 1.2); } glow(X, Y, 96, 70, LAMP, 0.35); plume(X, Y, r, 1.7, now); mat(200, F + 18, 36); glow(200, F, 100, 50, GOLD, 0.4); sage(200, F, 12, now);
    },
    /** 绒毛和柳絮从同一根枝上一起往下落：绒毛先到了席上，柳絮还在半空，飞尘还在最上面。可见毛还有轻重 */
    weigh({ s, now }) {
      const F = 236, k = cl(s / 6), T = 66; land(F); village(F, now, 215, 0.45); { const P = bez(440, 60, 300, 20, 60, 46, 30); path(P); ink('84,64,44', 1, 9); path(P); ink(WOOD, 0.7, 1.4); for (let n = 0; n < 11; n++) { const x = 40 + n * 33, y = 45 - 13 * Math.sin(((x - 60) / 380) * Math.PI) + 3, h = 34 + RND[n][0] * 24, w = Math.sin(now * 0.8 + n) * 4; if ([90, 200, 310].some((q) => Math.abs(q - x) < 15)) continue; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.3, y + h * 0.6, x + w, y + h); ink(LEAF, 0.85, 1.1); for (let m = 1; m < 6; m++) for (const e of [-1, 1]) { const q = m / 6; seg(x + w * q * q, y + h * q, x + w * q * q + e * 5, y + h * q + 7, LEAF, 0.85, 1.5); } } }
      mat(100, F + 6, 52); mat(200, F + 6, 30); mat(300, F + 6, 30); const y1 = lerp(T, F - 6, k), y2 = lerp(T, 168, k), y3 = lerp(T, 100, k), sway = (a, b) => Math.sin(k * a + b) * 12 * (1 - k);
      for (const [x, y, a, b] of [[100, y1, 9, 0], [200, y2, 7, 1], [300, y3, 6, 2]]) for (let q = 0; q < 1; q += 0.07) { const Y = lerp(T, y - 10, q); if (y - T > 16) { ell(x + Math.sin(k * q * a + b) * 12 * (1 - q * k), Y, 1, 1); fill(`rgba(${LAMP},${0.25 + 0.45 * q})`); } }
      glow(100 + sway(9, 0), y1, 80, 40, LAMP, 0.35); plume(100 + sway(9, 0), y1, -0.1 * (1 - k), 1.35, now);
      { const x = 200 + sway(7, 1), y = y2 + Math.sin(now * 1.1) * 2.4; glow(x, y, 46, 40, LAMP, 0.4); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 9], t = a * TAU, d = 9 + b * 20; path([[x, y], [x + Math.cos(t + 0.3) * d * 0.6, y + Math.sin(t + 0.3) * d * 0.5], [x + Math.cos(t) * d, y + Math.sin(t) * d * 0.8]]); ink('244,244,250', 0.85, 1.1); } ell(x, y, 2.2, 1.6); fill('#8a7a50'); }
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 40], t = now * (0.3 + c * 0.3) + n; ell(300 + (a - 0.5) * 46 + Math.sin(t) * 4, y3 + (b - 0.5) * 34 + Math.cos(t * 0.8) * 3, 0.9 + c * 0.8, 0.9 + c * 0.8); fill(`rgba(${GOLD},${0.6 + 0.4 * Math.sin(t)})`); } sage(200, F + 32, 9, now);
    },
    /** 夜里没有一点声响。星星慢慢转，天慢慢亮，满坡的花一朵一朵自己开了 */
    silent({ s, now }) {
      const F = 184, k = ramp(s, 0.4, 8.4); sky(1 - 0.5 * k); for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 60], r = 30 + n * 5.4, t = b * TAU + s * 0.05, x = 200 + Math.cos(t) * r, y = 30 + Math.sin(t) * r; if (y < F - 14) { ell(x, y, 0.7 + d, 0.7 + d); fill(`rgba(${LAMP},${(0.4 + 0.5 * c) * (1 - k)})`); } } dawn(0.62 * k); glow(200, F, 420, 120, '255,206,140', 0.55 * k); hills(F, L, R, 1); ground(F);
      for (const [x, q] of [[52, 1.9], [344, 2.1], [-90, 1.8], [-250, 2.1], [500, 1.9], [680, 2.1]]) { at(x, F + 6, 0, () => { g.scale(q, q); seg(0, 0, 0, -26, PALE, 0.95, 2.6); for (const [a, b] of [[-14, -36], [13, -38], [0, -50], [-8, -44], [8, -46]]) { seg(0, -18, a, b, PALE, 0.9, 1.4); for (let m = 0; m < 5; m++) { const z = ramp(k, 0.1 + m * 0.1 + Math.abs(x - 200) / 2400, 0.4 + m * 0.1 + Math.abs(x - 200) / 2400), t = m * 1.9 + a; if (z > 0.02) { ell(a + Math.cos(t) * 6, b + Math.sin(t) * 5, 3.4 * z, 3 * z); fill('#8a4460'); ink(PINK, 0.95, 0.8); } } } }); }
      for (const o of FLOWERS) { const z = 0.6 + (o.y - 196) / 120, t0 = 0.08 + Math.abs(o.x - 200) / 1500 + o.t * 0.3, op = ramp(k, t0, t0 + 0.26), y = o.y - 12 * z, w = Math.sin(now * 0.9 + o.x) * 1; tuft(o.x, o.y, 0.5 * z, now, 0.6); seg(o.x, o.y, o.x + w, y, LEAF, 0.95, 1.2); const c = o.c < 0.4 ? GOLD : o.c < 0.7 ? PINK : LAMP; if (op < 0.1) { ell(o.x + w, y, 1.7 * z, 2.8 * z); fill('#1f5a4c'); ink(LEAF, 0.9, 0.8); } else { for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + o.t * 6; ell(o.x + w + Math.cos(t) * 3.4 * z * op, y + Math.sin(t) * 2.8 * z * op, 2.6 * z * op, 2.2 * z * op); fill(`rgba(${c},0.95)`); } ell(o.x + w, y, 1.4 * z, 1.4 * z); fill('#6a4a20'); } }
    },
    /** 第 1 章第一刻的那片天地：那时一人一点金从天上落下；现在从每个人心里升上去，满天都是。人心里的那一点还在 */
    heaven({ s, now }) {
      const G = 196, all = ramp(s, 2, 9); sky(1.1); glow(200, -70, 700, lerp(120, 330, all), GOLD, (0.3 + 0.3 * all) * (0.95 + 0.05 * Math.sin(now))); hills(G, L, R, 0.9); ground(G);
      for (const [x, k] of [[44, 0.95], [156, 0.8], [262, 0.9], [362, 0.75], [-70, 0.9], [-190, 1], [-320, 0.8], [470, 0.95], [590, 0.8], [720, 1]]) hut(x, G + 2, k, 0.9); for (const [x, k] of [[100, 0.9], [212, 0.7], [312, 0.9], [-8, 1], [-130, 0.8], [-250, 1.1], [410, 0.8], [530, 1.1], [650, 0.9], [780, 0.9]]) tree(x, G + 2, k, now); glow(200, G + 44, 620, 60, GOLD, 0.32 * all); line((x) => G + 40 + Math.sin(x * 0.014) * 9, L, R, 0.35 + 0.5 * all, 2);
      // 一人两三点，从心里慢慢升到天上，成了星
      FOLK.forEach(([x, y, r], n) => { one(x, y, r, 0.95); for (let m = 0; m < 3; m++) { const [a, b, c] = RND[n * 3 + m], t0 = 0.3 + a * 2.6 + m * 1.1, k = ramp(s, t0, t0 + 4.2), X = x + (b - 0.5) * 120, Y = -78 + c * 232; if (k <= 0) continue; const px = lerp(x, X, k) + Math.sin(k * 5 + n) * 7 * (1 - k), py = lerp(y, Y, k), z = 1 + a * 1.7; if (k < 1) seg(px, py, px, py + 30 * (1 - k) + 4, GOLD, 0.55 * (1 - k), 1); light(px, py, z, GOLD, 0.75 + 0.25 * Math.sin(now * 1.4 + n + m)); if (k >= 1 && a > 0.72) { const q = 6 + 2 * Math.sin(now + n); seg(px - q, py, px + q, py, GOLD, 0.7, 0.7); seg(px, py - q, px, py + q, GOLD, 0.7, 0.7); } } });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
