// 《入菩萨行论》第 6 品（忍耐）的画面。没有情节，是他一条条反驳自己「该发火」的借口，几乎每一条颂都自带一个东西，照着画：
// 心里的刺、敌人的口粮、蚊子和风雨、胆汁、变出来的大象、荆棘、烟和天空、棍子、刀剑长成的树、百年的梦、佛塔、着火的房子、秤、
// 渔夫的钩、沙屋、关上的门、地里冒出来的宝罐、一起结的果、两块田、国王的差役。
// 光的说法和前五品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，众生 = 蓝白，嗔恨等烦恼 = 没有手脚的圆红团，狱卒 = 带尖刺的红光，
// 伤害他的人 = 淡紫，亲近的人 = 橙，佛菩萨 = 高处没有样子的白光，他的心 = 金线的圆，做过的恶事 = 带刺的小红团，身体 = 一堆东西。
// props 是第 5 品以来常用的小件，第 7 品也从这里拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '几千劫', set: 'burn', dur: 7.5, p: {} },
  { at: '像一根刺', set: 'dart', dur: 7, p: {} },
  { at: '怕他、躲他', set: 'master', dur: 7.5, p: {} },
  { at: '就壮起来', set: 'feed', dur: 7, p: {} },
  { at: '断掉这个敌人的口粮', set: 'feed', dur: 7, p: { cut: 1 } },
  { at: '还有办法补救', set: 'mend', dur: 7.5, p: {} },
  { at: '牛虻蚊子叮咬', set: 'endure', dur: 7, p: {} },
  { at: '冷、热、雨、风', set: 'endure', dur: 7, p: { w: 1 } },
  { at: '用胸膛迎着打击', set: 'hero', dur: 7.5, p: {} },
  { at: '胆汁失调了', set: 'bile', dur: 7.5, p: {} },
  { at: '变出来的幻象', set: 'phantom', dur: 7.5, p: {} },
  { at: '这样那样的条件推着', set: 'chain', dur: 7.5, p: {} },
  { at: '让荆棘弄伤自己', set: 'thorns', dur: 7.5, p: {} },
  { at: '呛人的烟', set: 'smoke', dur: 7.5, p: {} },
  { at: '使棍子的人', set: 'stick', dur: 7.5, p: {} },
  { at: '叶子全是刀剑', set: 'swords', dur: 7.5, p: {} },
  { at: '许多罪就消了', set: 'swap', dur: 7.5, p: {} },
  { at: '心没有形体', set: 'words', dur: 7, p: {} },
  { at: '在梦里享了一百年的福', set: 'dream', dur: 8, p: {} },
  { at: '有人毁坏佛像', set: 'stupa', dur: 7.5, p: {} },
  { at: '一座房子着了火', set: 'house', dur: 7.5, p: {} },
  { at: '马上把那样东西丢开', set: 'cling', dur: 7, p: {} },
  { at: '就能免掉地狱', set: 'scale', dur: 7, p: {} },
  { at: '功德出众', set: 'praise', dur: 7, p: {} },
  { at: '替你养活了', set: 'support', dur: 7.5, p: {} },
  { at: '可怕鱼钩', set: 'hook', dur: 8, p: {} },
  { at: '沙屋塌了', set: 'sand', dur: 7.5, p: {} },
  { at: '解开这捆绑', set: 'cords', dur: 7, p: {} },
  { at: '一扇关上的门', set: 'door', dur: 7, p: {} },
  { at: '自己在家里冒出来的宝藏', set: 'treasure', dur: 7.5, p: {} },
  { at: '忍耐的果实', set: 'fruit', dur: 7.5, p: {} },
  { at: '众生是一块田', set: 'fields', dur: 7.5, p: {} },
  { at: '众生快乐，佛们就欢喜', set: 'glad', dur: 7.5, p: {} },
  { at: '全身上下都着了火', set: 'afire', dur: 7, p: {} },
  { at: '踩在我头上', set: 'servant', dur: 7, p: {} },
  { at: '众生模样的', set: 'servant', dur: 7, p: { see: 1 } },
  { at: '国王手下的一个差役', set: 'king', dur: 7, p: {} },
  { at: '都是他的靠山', set: 'king', dur: 7, p: { weak: 1 } },
  { at: '转轮王', set: 'wheel', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { feed: { cut: 0 }, endure: { w: 0 }, servant: { see: 0 }, king: { weak: 0 } });

const RND = (() => { const r = seeded(271); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(733), out = []; for (let t = 0; t < 9000 && out.length < 100; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 32)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
const DARK = '27,38,70', BILE = '196,206,96';

/** 这本书后几品常用的小件：他、烦恼、狱卒、心、矛、大象、一堆身体、木头、村边 */
export function props(K) {
  const { g, at, ell, fill, ink, palm, path, ring, seg } = K;
  const T = tools(K), { glow, pt, mote, curve, hut } = T;
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  /** 寂天：一点小金光，脚下一小片地 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 烦恼：一团没有手脚的红（和第 4 品一样） */
  const blob = (x, y, r, a = 1) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.3, r * 2.3, RED, 0.4 * a); ell(x, y, r, r * 0.86); fill(`rgba(58,18,26,${cl(a)})`); ink(RED, 0.95 * a, 1.2); g.beginPath(); g.ellipse(x, y, r * 0.55, r * 0.45, 0, Math.PI * 1.1, Math.PI * 1.8); ink(RED, 0.55 * a, 0.7); };
  /** 狱卒、罗刹：不画样子，一团带尖刺的红光 */
  const fiend = (x, y, r, a, now, n) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.6, r * 2.6, RED, 0.5 * a); const pts = []; for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.5 + n, q = m % 2 ? r * 0.62 : r * (1.15 + 0.14 * Math.sin(now * 4 + m + n)); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q]); } path(pts); g.closePath(); fill(`rgba(46,12,18,${cl(a)})`); ink(RED, a, 1.1); mote(x, y, r * 0.3, RED, a); };
  /** 他的心：一个金线的圆 */
  const orb = (X, Y, r, now, a = 1) => { if (a <= 0.01 || r <= 0.5) return; glow(X, Y, r * 1.5, r * 1.5, GOLD, 0.18 * a); ell(X, Y, r, r); fill(`rgba(11,17,36,${cl(a)})`); ink(GOLD, 0.9 * a, 1.4); ring(X, Y, r - 3, GOLD, 0.35 * a, 0.7); const n = Math.max(10, Math.round(r * 0.8)); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 2.5), Y + Math.sin(t) * (r + 2.5), X + Math.cos(t) * (r + 6), Y + Math.sin(t) * (r + 6), GOLD, 0.4 * a, 0.8); } };
  /** 矛：从 (x, y) 朝 t 方向伸出去 len */
  const spear = (x, y, t, len, c, a = 1) => { if (a <= 0.01) return; const ex = x + Math.cos(t) * len, ey = y + Math.sin(t) * len; seg(x, y, ex, ey, c, 0.9 * a, 1.1); path([[ex + Math.cos(t) * 5, ey + Math.sin(t) * 5], [ex + Math.cos(t + 2.4) * 3, ey + Math.sin(t + 2.4) * 3], [ex + Math.cos(t - 2.4) * 3, ey + Math.sin(t - 2.4) * 3]]); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 粗的一笔，带描边（腿、鼻子、脖子） */
  const thick = (pts, c, w, a = 0.95) => { path(pts); ink(c, a, w + 2.2); path(pts); ink(DARK, 1, w); };
  /** 心这头大象：头朝右，脚在 y=0。mad 发狂（鼻子扬起、腿乱蹬），t 腿的摆动 */
  const elephant = (x, y, k, { c = GOLD, mad = 0, t = 0, flip = 1, a = 1 } = {}) => { if (a <= 0.01) return; at(x, y, 0, () => {
    g.scale(k * flip, k); g.globalAlpha = cl(a);
    const leg = (lx, ph) => { const w = Math.sin(t + ph) * mad, fx = lx + w * 9, fy = -Math.max(0, Math.cos(t + ph)) * 6 * mad; thick([[lx, -26], [lx + w * 3, -12], [fx, fy]], c, 7.5); seg(fx - 3.5, fy, fx + 3.5, fy, c, 0.9, 1.2); };
    leg(-15, 0.6); leg(21, 3.7);
    path(curve(-29, -44, -38, -38, -35 - 4 * mad, -22 + 6 * mad * Math.sin(t), 8)); ink(c, 0.9, 1.4);
    ell(0, -38, 31, 19); fill(`rgb(${DARK})`); ink(c, 0.95, 1.4);
    for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(-16 + n * 9, -38, 4, 15, 0, -0.9, 0.9); ink(c, 0.22, 0.6); }
    leg(-22, 2.2); leg(14, 5.3);
    { const P = curve(42, -46, lerp(52, 66, mad), lerp(-28, -50, mad), lerp(45, 58, mad), lerp(-9, -78, mad), 12); thick(P, c, 5.4); const [ex, ey] = P.at(-1); path(curve(ex, ey, ex + 5, ey + lerp(1, -3, mad), ex + 6, ey - 4, 4)); ink(c, 0.9, 1.2); }
    ell(31, -48, 14, 15); fill(`rgb(${DARK})`); ink(c, 0.95, 1.4);
    path(curve(38, -39, 46, -33, 53, -38 - 3 * mad, 8)); ink(WHITE, 1, 2);
    ell(22, -48, 9 + 3 * mad, 13, -0.15); fill('#243257'); ink(c, 0.95, 1.2); g.beginPath(); g.ellipse(22, -48, 5 + 2 * mad, 8, -0.15, 1.2, 4.6); ink(c, 0.35, 0.6);
    ell(36, -52, 1.2, 1.2); fill(`rgba(${c},1)`);
  }); };
  /** 一截木头：立着，底边中点在 (x, y) */
  const stump = (x, y, w, h) => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#3b3014'); ink(GOLD, 0.9, 1.2); for (let m = 0; m < 4; m++) { const lx = x - w / 2 + (w * (m + 0.7)) / 4.4; path([[lx, y - h + 7], [lx + (m % 2 ? 1.5 : -1.5), y - h * 0.5], [lx, y - 3]]); ink(GOLD, 0.3, 0.6); } g.beginPath(); g.ellipse(x, y, w / 2, w * 0.17, 0, 0, Math.PI); fill('#3b3014'); ink(GOLD, 0.9, 1.2); ell(x, y - h, w / 2, w * 0.17); fill('#4a3c1a'); ink(GOLD, 0.95, 1.1); ell(x, y - h, w * 0.3, w * 0.1); ink(GOLD, 0.5, 0.6); ell(x, y - h, w * 0.12, w * 0.04); ink(GOLD, 0.5, 0.6); };
  /** 身体：一堆东西。底边中点在原点 */
  const heapPath = () => { g.beginPath(); g.moveTo(-28, 0); g.bezierCurveTo(-30, -9, -24, -17, -12, -19); g.bezierCurveTo(-4, -25, 10, -24, 16, -17); g.bezierCurveTo(26, -14, 30, -7, 28, 0); g.closePath(); };
  const heap = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); heapPath(); fill('#1c2748'); ink(PALE, 0.9 * a, 1.1); for (const [x0, y0, x1, y1] of [[-20, -3, -14, -16], [18, -2, 20, -13]]) { path(curve(x0, y0, (x0 + x1) / 2 - 3, (y0 + y1) / 2, x1, y1, 6)); ink(PALE, 0.35 * a, 0.6); } for (const [x0, y0, x1, y1] of [[-17, -6, -2, -15], [2, -19, 15, -8], [-6, -4, 14, -3], [-22, -14, -34, -24], [20, -12, 33, -21]]) { seg(x0, y0, x1, y1, FOOD, 0.9 * a, 2); for (const [ex, ey] of [[x0, y0], [x1, y1]]) for (const o of [-1.3, 1.3]) { ell(ex + o * (y1 - y0) / 14, ey - o * (x1 - x0) / 14, 1.5, 1.5); fill(`rgba(${FOOD},${0.9 * a})`); } } });
  /** 这一品常见的村边：远处的草屋和椰枣树，宽屏两边不空 */
  const village = (gy, now) => { hut(-190, gy + 2, 0.72, ORA, now); palm(-108, gy + 1, 36); palm(-330, gy + 1, 32); hut(602, gy + 2, 0.72, ORA, now + 1); palm(518, gy + 1, 36); palm(726, gy + 1, 34); };
  /** 高脚的矮床，左上角 (x, y)，宽 w */
  const cot = (x, y, w, gy) => { seg(x, y, x + w, y, PALE, 0.95, 1.8); seg(x, y + 3, x + w, y + 3, PALE, 0.5, 0.7); for (const e of [x + 4, x + w - 4]) seg(e, y, e, gy, PALE, 0.95, 1.6); ell(x + 13, y - 4, 10, 3.4); fill('#22345c'); ink(PALE, 0.8, 0.8); };
  /** 一根棍子，从手里 (x, y) 朝 t 方向伸出去 */
  const club = (x, y, t, len, c = GOLD, a = 1) => { if (a <= 0.01) return; at(x, y, t, () => { path([[-4, -1.8], [len, -4], [len + 3, 0], [len, 4], [-4, 1.8]]); g.closePath(); fill('#4a3c1a'); ink(c, 0.95 * a, 1.2); for (let m = 1; m < 5; m++) seg((len * m) / 5, -1.6, (len * m) / 5 + 3, 1.6, c, 0.35 * a, 0.6); }); };
  return { ...T, dash, me, blob, fiend, orb, spear, thick, elephant, stump, heap, village, cot, club };
}

const sets = (K) => {
  const { g, at, bale, clouds, dawn, ell, fill, hills, ink, jar, moon, palm, path, rage, ring, sea, seg, sky, spokes, water } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, book, stupa, knot, bloom, dash, me, blob, fiend, orb, spear, elephant, stump, heap, village, cot, club } = props(K);
  const base = (gy, a = 1, h = 0.45) => { sky(a); hills(gy - 2, L, R, h); ground(gy); };
  const cut = (x0, y0, x1, y1, f) => { g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); f(); g.restore(); };
  return {
    // 0：几千劫里一盏一盏点起来的供灯，堆成高高的灯山。一点红（一次嗔恨）落在尖上，火一层层往下烧，灯全灭了，只剩焦黑的空碗
    burn({ s, now }) {
      const gy = 244, X = 200, N = 7, up = ramp(s, 0.2, 2.6), drop = ramp(s, 2.7, 3.5), eat = ramp(s, 3.4, 6.6);
      base(gy, 1 - 0.2 * eat);
      const pile = (cx, n, k) => { for (let r = 0; r < n; r++) { const w = n - r, y = gy - r * 22 * k, lit = ramp(up * 1.3 - r * 0.13, 0, 0.3), dead = ramp(eat * 1.35 - (n - 1 - r) * 0.15, 0, 0.3); if (lit <= 0.01) continue;
        g.beginPath(); g.rect(cx - w * 14 * k - 4, y - 3, w * 28 * k + 8, 3); fill(WALL); ink(PALE, 0.75 * lit, 0.8);
        for (let m = 0; m < w; m++) { const x = cx + (m - (w - 1) / 2) * 28 * k, live = lit * (1 - dead); bowl(x, y - 10 * k, 1.35 * k, 0); ell(x, y - 10 * k, 8 * k, 1.8 * k); fill(live > 0.5 ? 'rgba(231,191,106,0.6)' : '#0a0d18'); flame(x, y - 11 * k, 2.6 * k, 10 * k * live, GOLD, live, now, m + r * 3); glow(x, y - 14 * k, 13 * k, 13 * k, GOLD, 0.5 * live);
          const hot = Math.sin(Math.PI * dead); flame(x, y - 6 * k, 7 * k, 22 * k * hot, RED, hot, now, m); if (dead > 0.6) { const t = mod(now * 0.2 + RND[m + r * 9][0], 1); path([[x, y - 14 * k - t * 26], [x + 3 * Math.sin(now + m), y - 20 * k - t * 26], [x - 1, y - 27 * k - t * 26]]); ink(PALE, 0.4 * (1 - t) * dead, 0.8); if ((m + r) % 2) mote(x + 3, y - 5, 1.6, RED, 0.6 + 0.3 * Math.sin(now * 3 + m)); } } } };
      for (const e of [-1, 1]) { pile(X + e * 270, 5, 0.8); pile(X + e * 480, 4, 0.8); }
      pile(X, N, 1);
      { const y = lerp(-30, gy - N * 22 - 10, drop); blob(X, y, 7 + 5 * eat, ramp(s, 2.5, 2.8)); rage(X, y, ramp(s, 2.6, 3)); if (drop < 1 && drop > 0) seg(X, y - 12, X, y - 44, RED, 0.5, 1); }
    },
    // 1：夜里他躺在床上睡不着。他的心（床上方的金圆）里扎着一根带羽毛的刺，一圈圈红从那里渗出来，心一直在抖
    dart({ s, now }) {
      const gy = 246, inn = ramp(s, 0.4, 1.5), pain = ramp(s, 1.4, 3), sh = Math.sin(now * 11) * 2 * pain, X = 200 + sh, Y = 136, hot = 0.75 + 0.25 * Math.sin(now * 3);
      base(gy, 0.9); moon(66, 62, 0.95); village(gy, now);
      cot(118, gy - 24, 164, gy); path(curve(144, gy - 26, 200, gy - 44 - 3 * Math.sin(now * 2.6), 276, gy - 26, 16)); g.closePath(); fill('#22345c'); ink(PALE, 0.9, 1.1); for (let m = 0; m < 5; m++) seg(166 + m * 22, gy - 33, 160 + m * 22, gy - 27, PALE, 0.3, 0.6);
      pt(134 + Math.sin(now * 1.3) * 3, gy - 33, 4.4, GOLD, 1, now); dash([2, 4], () => path(curve(136, gy - 42, 140, 190, X - 14, Y + 40, 12))); ink(GOLD, 0.6, 0.9);
      orb(X, Y, 38, now); glow(X, Y, 44, 44, RED, 0.5 * pain * hot); for (let m = 0; m < 4; m++) ring(X + 4, Y, 6 + mod(now * 9 + m * 9, 36), RED, 0.7 * pain * (1 - mod(now * 9 + m * 9, 36) / 36), 1.1);
      at(lerp(330, X + 4, inn), lerp(48, Y, inn), 0, () => { path([[0, 0], [15, -5], [10, -14]]); g.closePath(); fill(`rgba(${RED},1)`); seg(10, -9, 78, -56, RED, 1, 2.6); for (let m = 0; m < 5; m++) { const x = 52 + m * 6, y = -38 - m * 4.2; seg(x, y, x + 13, y - 1, RED, 0.95, 1.2); seg(x, y, x + 3, y - 13, RED, 0.95, 1.2); } });
      for (const [a, l] of [[2.4, 24], [3.3, 28], [1.3, 25], [4.2, 22]]) { const x = X + 4, y = Y; path([[x, y], [x + Math.cos(a) * l * 0.5 + 3, y + Math.sin(a) * l * 0.5], [x + Math.cos(a) * l, y + Math.sin(a) * l]].slice(0, pain > 0.5 ? 3 : 2)); ink(RED, 0.8 * pain, 1.1); }
    },
    // 2：坐在高座上的主人气得通红。他面前摆满了送人的饭碗和宝石，没有人来拿；靠他过活的人转过矛来指着他，朋友（橙）越退越远
    master({ s, now }) {
      const X = 200, gy = 186, hot = ramp(s, 0.5, 2), aim = ramp(s, 1.6, 3.4), far = ramp(s, 2, 5.6);
      base(gy, 0.9);
      for (const [w, y] of [[96, 0], [74, -12], [52, -24]]) { g.beginPath(); g.rect(X - w / 2, gy + 14 + y - 12, w, 12); fill(WALL); ink(GOLD, 0.8, 1.1); }
      seg(X, gy - 24, X, 92, GOLD, 0.9, 1.8); g.beginPath(); g.moveTo(X - 46, 106); g.quadraticCurveTo(X, 66, X + 46, 106); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.3); for (let m = -3; m <= 3; m++) { seg(X, 87, X + m * 13, 106, GOLD, 0.4, 0.7); mote(X + m * 13, 110, 1.6, GOLD, 0.9); }
      glow(X, gy - 38, 60 * hot, 60 * hot, RED, 0.6 * hot); rage(X, gy - 38, hot); at(X, gy - 38, 0, () => { g.scale(2, 2); rage(0, 0, 0.8 * hot); }); pt(X, gy - 38, 7, RED, 1, now);
      for (let m = 0; m < 7; m++) { const x = X + (m - 3) * 24; if (m % 3 === 1) jewel(x, 218, 6, GOLD, 0.95); else bowl(x, 214, 1.3, 1, FOOD); }
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, k = n >> 1, x = X + e * (108 + k * 44 + RND[n][0] * 14), y = 204 + (k % 3) * 20 + RND[n][1] * 8, t = Math.atan2(gy - 38 - y, X - x); if (k < 6) spear(x, y, lerp(-Math.PI / 2, t, aim), 26, LAMP, 0.95 * ramp(s, 1, 2)); pt(x, y, 3.4, LAMP, 0.95, now + n); }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x = X + e * (44 + (n >> 1) * 18 + far * (96 + (n >> 1) * 34)), y = 252 - (n >> 1) * 3; dash([2, 3], () => seg(X + e * 48, y, x - e * 7, y, ORA, 0.5 * far, 0.8)); pt(x, y, 3.6, ORA, 0.95, now + n); }
    },
    // 3–4：他心里冒出一团团灰暗的不痛快，飘过去喂右边那团红。它吃一口长大一圈，朝他压过来。后来他立起一道金线，口粮断了，它饿得缩成一小团，他亮起来
    feed({ s, now, p, B }) {
      const c = p.cut, gy = 236, X = 92, Y = gy - 12, grow = (B.p.cut ? 1 : ramp(s, 0.8, 5.4)) * (1 - c), r = 11 + 58 * grow, bx = 296 - 14 * grow, by = gy - r * 0.86 - 2 + Math.sin(now * 1.8) * 1.5;
      base(gy); village(gy, now);
      const P = curve(X, Y - 10, 150, 60, bx - r * 0.6, by, 24), puff = (x, y, k, a) => { if (a <= 0.01) return; for (const [dx, dy, q] of [[-6, 1, 5], [6, 1, 5], [0, -3, 7]]) { ell(x + dx * k, y + dy * k, q * k, q * 0.8 * k); fill(`rgba(70,66,96,${cl(a)})`); ink(VIO, 0.8 * a, 0.9); } };
      for (let m = 0; m < 5; m++) { const t = mod(now * 0.14 + m / 5, 1), stop = lerp(1, 0.42, c), u = t * stop, [x, y] = P[Math.floor(u * 24)]; puff(x, y, 0.8 + 0.5 * t, Math.sin(Math.PI * Math.min(0.96, t + 0.05)) * (1 - 0.75 * c)); }
      glow(bx, by, r * 2, r * 1.7, RED, 0.3); blob(bx, by, r, 1); if (grow > 0.2) for (let m = 0; m < 3; m++) { g.beginPath(); g.ellipse(bx, by, r * (0.8 - m * 0.16), r * (0.68 - m * 0.14), 0, Math.PI * 0.75, Math.PI * 1.25); ink(RED, 0.5 * grow, 1); }
      for (let m = 0; m < 4; m++) seg(bx - r - 8 - m * 2, by - 26 + m * 17, bx - r - 22 - m * 2, by - 26 + m * 17, RED, 0.6 * grow, 1.1);
      if (c > 0.01) { for (const o of [0, 5]) seg(166 + o, gy, 166 + o, gy - 132 * c, GOLD, 0.95 * c, o ? 0.9 : 2.4); glow(168, gy - 62, 22, 80, GOLD, 0.35 * c); }
      glow(X, Y, 20 + 34 * c, 20 + 34 * c, GOLD, 0.45 * c); me(X, Y, now, 1, 5);
    },
    // 5：左边的大陶罐裂了，补得上，一道金线把裂缝合起来；右边的碎了一地，补不回来。不管哪一边，他头上那朵闷闷不乐的乌云都没用，它散了
    mend({ s, now }) {
      const gy = 236, fix = ramp(s, 1, 3.4), clear = ramp(s, 3.4, 6.2), X = 200;
      base(gy); village(gy, now);
      jar(92, gy + 4, 104, 1);
      { const C = [[88, gy - 78], [96, gy - 66], [86, gy - 54], [98, gy - 42], [90, gy - 28], [97, gy - 14]]; path(C); ink('6,10,22', 1, 5 * (1 - fix) + 0.4); path(C); ink(PALE, 0.9 * (1 - fix), 1); path(part(C, fix)); ink(GOLD, fix > 0.02 ? 1 : 0, 2.6); glow(92, gy - 46, 34, 48, GOLD, 0.35 * fix); thread(X - 8, gy - 12, 98, gy - 14, fix, GOLD, 0.6, 0.9, 20); }
      for (const [x, y, t, k] of [[272, 0, 0.3, 1.2], [300, 4, -0.5, 1.5], [330, -1, 1.1, 1.1], [286, 12, 2.2, 0.9], [318, 14, 0.1, 1], [350, 8, -0.9, 0.9], [258, 9, 1.7, 0.7]]) at(x, gy + y, t, () => { path([[-13 * k, 2 * k], [-7 * k, -10 * k], [4 * k, -13 * k], [12 * k, -5 * k], [8 * k, 5 * k]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.1); path(curve(-9 * k, -4 * k, 0, -9 * k, 9 * k, -3 * k, 6)); ink(GOLD, 0.5, 0.7); });
      dash([2, 4], () => { ell(312, gy - 50, 34, 44); ink(PALE, 0.4, 0.9); }); 
      { const a = 1 - clear, spread = 1 + clear * 1.1; for (const [dx, dy, r] of [[-26, 5, 17], [26, 5, 16], [0, -4, 24], [-12, 8, 15], [13, 9, 15]]) { ell(X + dx * spread, 104 + dy, r, r * 0.62); fill(`rgba(52,48,78,${0.95 * a})`); ink(VIO, 0.75 * a, 1); } for (let m = 0; m < 7; m++) seg(X - 28 + m * 9, 124 + mod(now * 26 + m * 13, 60), X - 30 + m * 9, 131 + mod(now * 26 + m * 13, 60), VIO, 0.6 * a, 1); }
      glow(X, gy - 11, 22 + 26 * clear, 22 + 26 * clear, GOLD, 0.25 + 0.3 * clear); me(X, gy - 11, now, 1, 5);
    },
    // 6–7：先从小痛练起：一群蚊子围着他叮，脚边的碗是空的。然后来大的：左边是毒太阳，右边是冷雨，风横着吹过来。他身上那圈金线一层层变厚，坐着不动
    endure({ s, now, p, B }) {
      const w = p.w, gy = 236, X = 200, Y = gy - 14, hold = B.p.w ? 1 : ramp(s, 1.5, 5);
      base(gy, 1 - 0.5 * w); 
      if (w > 0.01) { clouds(0.9 * w); glow(40, 76, 120, 120, SAFF, 0.5 * w); ell(40, 76, 21, 21); fill(`rgba(244,170,90,${w})`); for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.1; seg(40 + Math.cos(t) * 27, 76 + Math.sin(t) * 27, 40 + Math.cos(t) * (37 + (m % 2) * 9), 76 + Math.sin(t) * (37 + (m % 2) * 9), SAFF, 0.95 * w, 1.6); }
        for (let m = 0; m < 9; m++) { const x = L + 20 + m * 62; if (x > 150) break; path(Array.from({ length: 9 }, (_, q) => [x + Math.sin(q * 1.1 + now * 2 + m) * 4, gy - 6 - q * 9])); ink(SAFF, 0.5 * w, 1); }
        for (let m = 0; m < 120; m++) { const a = RND[m], x = 236 + a[0] * 590, y = 40 + mod(a[1] * 200 + now * 190, 200); seg(x, y, x - 5, y + 15, AQUA, 0.6 * w, 1); } for (let m = 0; m < 22; m++) { const x = 250 + m * 27; ell(x, gy + 8 + (m % 3) * 8, 3 + mod(now * 9 + m * 3, 9), 1.4); ink(AQUA, 0.5 * w, 0.7); }
        for (let m = 0; m < 12; m++) { const y = 96 + m * 11.5, x0 = L + mod(now * 210 + m * 191, R - L), pts = Array.from({ length: 14 }, (_, q) => [x0 + q * 8, y + Math.sin(q * 0.5 + m) * 4]); path(pts); ink(LAMP, 0.7 * w, 1.2); } }
      const gnat = (x, y, k, t, n, a) => at(x, y, t, () => { g.scale(k, k); const f = Math.sin(now * 40 + n) * 3; ell(-2, -6 - f * 0.3, 2.4, 6.5, -0.5); fill(`rgba(${LAMP},${0.35 * a})`); ink(LAMP, 0.8 * a, 0.6); ell(3, -6 + f * 0.3, 2.4, 6.5, 0.4); fill(`rgba(${LAMP},${0.35 * a})`); ink(LAMP, 0.8 * a, 0.6); ell(0, 0, 7, 2); fill('#2a3150'); ink(LAMP, 0.95 * a, 1); ell(8, 0, 2.3, 2.3); fill('#2a3150'); ink(LAMP, 0.95 * a, 1); seg(10, 1, 17, 4, RED, 0.95 * a, 1.1); for (const q of [-4, 0, 4]) path([[q, 2], [q - 3, 7], [q - 1, 12]]), ink(LAMP, 0.8 * a, 0.7); });
      const ga = 1 - w; if (ga > 0.02) for (let n = 0; n < 11; n++) { const t = n * 0.571 * 1.8 + now * (0.35 + RND[n][0] * 0.3) * (n % 2 ? 1 : -1), r = 74 + RND[n][1] * 44 + 9 * Math.sin(now * 2 + n), x = X + Math.cos(t) * r, y = Y - 34 + Math.sin(t) * r * 0.62; gnat(x, y, 1.05, Math.atan2(Y - 6 - y, X - x), n, ga); }
      for (let n = 0; n < 4; n++) { const a = RND[n + 60]; mote(X + (a[0] - 0.5) * 22, Y + (a[1] - 0.5) * 18, 1.8, RED, 0.9 * ga); }
      at(0, 0, 0, () => { if (ga > 0.05) { g.globalAlpha = ga; bowl(150, gy + 10, 1.7, 0); g.globalAlpha = 1; } });
      for (let m = 0; m < 2 + Math.round(2 * w); m++) ring(X, Y, 15 + m * 6, GOLD, (0.95 - m * 0.16) * hold, 2 - m * 0.3); glow(X, Y, 30 + 24 * hold, 30 + 24 * hold, GOLD, 0.4 * hold); me(X, Y, now, 1, 5.4);
    },
    // 8：左边：他用胸膛迎着一排红团射来的箭，一步步上前，红团一个个碎了，这是勇士。右边：淡紫的人举刀砍的，是一盏盏本来就快灭的光
    hero({ s, now }) {
      const gy = 232, go = ramp(s, 0.8, 5.4), X = lerp(178, 118, go), Y = gy - 14;
      base(gy, 0.9); 
      for (let n = 0; n < 9; n++) { const bx = 92 - n * 44 + RND[n][0] * 10, by = gy - 14 - (n % 2) * 26, hit = n < 2 ? ramp(go, 0.35 + n * 0.3, 0.6 + n * 0.3) : 0; if (hit < 0.98) blob(bx, by, 15 * (1 + hit * 0.5), 1 - hit); if (hit > 0.05) for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU + n; seg(bx + Math.cos(t) * (10 + hit * 9), by + Math.sin(t) * (8 + hit * 7), bx + Math.cos(t) * (15 + hit * 12), by + Math.sin(t) * (12 + hit * 9), RED, 0.75, 1.3); }
        if (n > 0 && n < 6) { const t = mod(now * 0.55 + n * 0.31, 1), x = lerp(bx + 16, X - 14, t), y = lerp(by - 4, Y - 2, t) - Math.sin(Math.PI * t) * 26; seg(x, y, x - 15, y + 3 - 9 * t, RED, 0.9 * (1 - 0.6 * hit), 1.3); path([[x + 3, y], [x - 3, y - 3], [x - 3, y + 3]]); g.closePath(); fill(`rgba(${RED},0.95)`); } }
      for (const [dy, l] of [[-7, 17], [0, 22], [7, 16]]) { seg(X - 5, Y + dy * 0.6, X - 5 - l, Y + dy - 4, RED, 0.95 * ramp(go, 0.15, 0.4), 1.6); seg(X - 5 - l, Y + dy - 4, X - 11 - l, Y + dy - 9, RED, 0.9 * ramp(go, 0.15, 0.4), 1); seg(X - 5 - l, Y + dy - 4, X - 12 - l, Y + dy - 2, RED, 0.9 * ramp(go, 0.15, 0.4), 1); }
      glow(X, Y, 44, 44, GOLD, 0.35 + 0.25 * go); ring(X, Y, 15, GOLD, 0.9, 1.6); spear(X + 6, Y - 9, Math.PI + 0.25, 34, GOLD); me(X, Y, now, 1, 6);
      for (let n = 0; n < 9; n++) { const x = 252 + n * 74, y = gy - 16 + (n % 2) * 34, chop = Math.sin(now * 3 + n * 2), fade = 0.32 + 0.14 * Math.sin(now * 5 + n * 3); pt(x + 42, y, 5, LAMP, fade, now + n); dash([2, 3], () => ring(x + 42, y, 12, LAMP, 0.7, 1.1)); for (let m = 0; m < 3; m++) mote(x + 42 + Math.sin(now + m * 2) * 5, y - 14 - mod(now * 9 + m * 8, 30), 1.8, LAMP, 0.6); pt(x, y, 5.4, VIO, 0.95, now + n); at(x + 5, y - 3, -0.9 + 0.75 * chop, () => { g.scale(1.5, 1.5); path([[2, -2], [24, -3.4], [30, 0], [2, 2]]); g.closePath(); fill('#33305a'); ink(VIO, 0.95, 1.1); seg(2, -5, 2, 5, VIO, 0.95, 1.4); }); }
    },
    // 9：左边床上，他病了，被子底下黄绿色的胆汁翻搅，他只是躺着，没有对它发火。右边那个举棍子的人，背后也有一样的东西在搅着他、推着他：红团、饿着的空碗、日晒
    bile({ s, now }) {
      const gy = 236, same = ramp(s, 2.6, 5), wob = Math.sin(now * 2.2);
      base(gy); village(gy, now);
      const swirl = (x, y, r, a, c) => { if (a <= 0.01) return; glow(x, y, r * 1.8, r * 1.8, c, 0.4 * a); for (let m = 0; m < 3; m++) { path(Array.from({ length: 26 }, (_, q) => { const t = q * 0.3 + now * 1.6 + m * 2.09, d = (q / 26) * r; return [x + Math.cos(t) * d, y + Math.sin(t) * d * 0.72]; })); ink(c, 0.95 * a, 1.8); } };
      cot(32, gy - 26, 146, gy); path(curve(60, gy - 28, 118, gy - 84, 172, gy - 28, 18)); g.closePath(); fill('#22345c'); ink(PALE, 0.9, 1.2); swirl(116, gy - 44, 19 + wob, 1, BILE);
      pt(47, gy - 36, 5, GOLD, 1, now); ring(47, gy - 36, 10, GOLD, 0.6 * same, 1);
      const mx = 286, my = gy - 16; pt(mx, my, 5, VIO, 1, now); club(mx - 7, my - 4, Math.PI + 0.85 + 0.12 * wob, 48, VIO); swirl(mx, my - 40, 19 + wob, same, BILE); dash([2, 3], () => { ell(mx, my - 18, 24, 46); ink(VIO, 0.7 * same, 1); });
      const Q = [[352, gy - 74], [364, gy - 8]]; Q.forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 0.5, 2.4 + n * 0.5); if (n === 0) blob(x, y, 13 * q, q); else if (n === 1) { g.globalAlpha = q; bowl(x, y, 2, 0); g.globalAlpha = 1; } else { glow(x, y, 26 * q, 26 * q, SAFF, 0.7); ell(x, y, 8 * q, 8 * q); fill(`rgba(${SAFF},1)`); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU; seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * 16, y + Math.sin(t) * 16, SAFF, 0.95 * q, 1.2); } }
        const pts = curve(x - 14, y, (x + mx) / 2, (y + my) / 2 - 8, mx + 9, my - 2, 12); path(part(pts, q)); ink(RED, 0.8 * q, 1.2); flowing(pts, now, RED, q, 1.8, 3, 0.6); });
      thread(56, gy - 40, mx - 12, my - 10, same, GOLD, 0.5, 1, 74);
    },
    // 10：一头大象冲过来，他举起矛。再看，那是用几根木棍、几块土变出来的：象散成一粒粒光，地上只剩木棍和土块，他放下了矛
    phantom({ s, now }) {
      const gy = 236, come = ramp(s, 0.2, 2.8), gone = ramp(s, 3.2, 6.2), X = 328, Y = gy - 14, ex = lerp(20, 140, come), k = 2;
      base(gy); village(gy, now);
      dash([2 + 3 * (1 - gone), 2 + 4 * gone], () => elephant(ex, gy, k, { c: LAMP, mad: 1 - gone, t: now * 6 * (1 - gone), a: 1 - gone }));
      for (let n = 0; n < 190; n++) { const a = RND[n], t = a[0] * TAU, r = Math.sqrt(a[1]), x = ex + Math.cos(t) * r * 78, y = gy - 72 + Math.sin(t) * r * 46, d = gone * (22 + a[2] * 66); mote(x + Math.sin(now * 0.6 + n) * 5 * gone + (a[3] - 0.5) * d, y - d * 0.9, 1.5, n % 3 ? LAMP : GOLD, 0.95 * gone * (1 - 0.35 * a[2])); }
      for (const [dx, t, l] of [[-46, -0.25, 40], [-6, 0.12, 46], [36, -0.4, 34]]) { at(ex + dx, gy + 9, t, () => { seg(-l / 2, 0, l / 2, 0, '110,84,40', 1, 4.6); seg(-l / 2, -1, l / 2, -1, GOLD, 0.9, 1.2); seg(l * 0.1, 0, l * 0.24, -7, GOLD, 0.9, 1.3); }); } for (const [dx, r] of [[-22, 6], [18, 7], [58, 5]]) { ell(ex + dx, gy + 14, r, r * 0.7); fill('#3b3014'); ink(GOLD, 0.85, 1); }
      const calm = ramp(s, 4, 5.8); glow(X, Y, 30, 30, RED, 0.7 * come * (1 - calm)); rage(X, Y, come * (1 - calm)); spear(X - 6, Y - 6, lerp(Math.PI + 0.3, Math.PI / 2 + 1.35, calm), 44, GOLD); glow(X, Y, 34, 34, GOLD, 0.45 * calm); me(X, Y, now, 1, 5.4);
    },
    // 11：打他的那个人（淡紫）背后，还有一个推着一个的一长串：红团推人，人推红团，一直排到天边。推力一格格传过来，撞在他身上；他看见了这一长串，身上的红退了
    chain({ s, now }) {
      const X = 330, Y = 216, gy = 178, see = ramp(s, 1.6, 5.4), P = (n) => { const t = n / 15; return [X - 38 - 520 * (1 - Math.pow(1 - t, 1.0)) * 1.2, Y - 2 - 26 * Math.sin(t * 2.6)]; };
      base(gy);
      const beat = mod(now * 5, 17);
      for (let n = 14; n >= 0; n--) { const [x0, y] = P(n), q = n === 0 ? 1 : ramp(see * 1.4 - n * 0.09, 0, 0.3), hit = Math.max(0, 1 - Math.abs(15 - beat - n) / 1.6), x = x0 + 8 * hit, [px, py] = P(n + 1), r = 11; if (q <= 0.01) continue;
        if (n % 2) blob(x, y, r, q); else { pt(x, y, 5.4, n ? LAMP : VIO, q, now + n); ring(x, y, r, n ? LAMP : VIO, 0.7 * q, 1); }
        const qn = ramp(see * 1.4 - (n + 1) * 0.09, 0, 0.3); if (qn > 0.01) { seg(px + r + 2, py, x - r - 3, y, RED, 0.8 * qn, 1.6); path([[x - r - 9, y - 4], [x - r - 3, y], [x - r - 9, y + 4]]); ink(RED, 0.9 * qn, 1.6); } if (hit > 0.2) ring(x, y, r + 5 * hit, RED, hit * q, 1.4); }
      const bump = Math.max(0, 1 - Math.abs(15.6 - beat) / 1.3), calm = ramp(s, 3.6, 6.4); club(X - 32, Y - 6, -0.35 + 0.35 * bump, 26, VIO);
      glow(X + 6 * bump, Y, 34, 34, RED, 0.7 * (1 - calm)); rage(X + 6 * bump, Y, 1 - calm); glow(X, Y, 40, 40, GOLD, 0.45 * calm); dash([3, 4], () => { path(curve(X - 4, Y - 14, 180, 40, L, Y - 60, 24)); ink(GOLD, 0.7 * see, 1.1); }); me(X + 6 * bump, Y, now, 1, 5.4);
    },
    // 12：一大丛荆棘。人们自己往里走，身上划出一道道红；旁边一碗饭被赌气的人推开。他站在外面，没有发火，金线一根根伸进去
    thorns({ s, now }) {
      const gy = 232, walk = ramp(s, 0.3, 3.8), pity = ramp(s, 3.6, 6.6), X = 58, Y = gy + 8;
      base(gy); 
      const cane = (x, y, h, d, n) => { const pts = curve(x, y, x + d * 0.2, y - h, x + d, y - h * 0.62 + Math.sin(now + n) * 1.5, 14); path(pts); ink('120,96,84', 1, 2.6); path(pts); ink(PALE, 0.6, 0.7); for (let m = 2; m < 14; m += 2) { const [a, b] = pts[m], [c, e] = pts[m - 1], t = Math.atan2(b - e, a - c) + (m % 4 ? 1.3 : -1.3); seg(a, b, a + Math.cos(t) * 8, b + Math.sin(t) * 8, RED, 0.95, 1.4); } };
      for (let n = 0; n < 30; n++) { const a = RND[n + 30], x = 150 + n * 23; if (x > R) break; cane(x, gy + 4, 74 + a[0] * 62, (n % 2 ? 1 : -1) * (30 + a[1] * 34), n); }
      for (let n = 0; n < 7; n++) { const a = RND[n + 80], x = lerp(118 - n * 8, 176 + n * 34, ramp(walk * 1.3 - n * 0.05, 0, 1)), y = gy - 4 + (n % 3) * 13 - (n % 2) * 26, hurt = ramp(x, 160, 190); glow(x, y, 20, 20, RED, 0.5 * hurt); pt(x, y, 4.4, LAMP, 1, now + n); for (let m = 0; m < 3; m++) { const t = a[m] * TAU; seg(x + Math.cos(t) * 3, y + Math.sin(t) * 3, x + Math.cos(t + 0.8) * 9, y + Math.sin(t + 0.8) * 9, RED, 0.95 * hurt, 1.6); } const pts = curve(X, Y - 6, (X + x) / 2, 108 - n * 4, x, y - 6, 18); path(part(pts, ramp(pity * 1.3 - n * 0.05, 0, 1))); ink(GOLD, pity > 0.02 ? 0.65 : 0, 1.1); flowing(pts, now, '255,240,196', pity, 1.5, 2, 0.35, n * 0.2); }
      bowl(108, gy + 22, 1.7, 1, FOOD); pt(136, gy + 22, 3.8, LAMP, 0.7, now); seg(130, gy + 19, 121, gy + 19, LAMP, 0.7, 1); path([[88, gy + 18], [82, gy + 18]]); ink(LAMP, 0.6, 1);
      glow(X, Y, 30 + 16 * pity, 30 + 16 * pity, GOLD, 0.25 + 0.25 * pity); me(X, Y, now, 1, 5.4);
    },
    // 13：左边一堆柴在烧，火本来就会烧。烟升上去，呛人的一大团把月亮和星都遮住；烟飘走了，天空还是原来的天空
    smoke({ s, now }) {
      const gy = 238, up = ramp(s, 0.2, 2.8), off = ramp(s, 3.8, 7), X = 200;
      base(gy); village(gy, now); moon(262, 84, 1);
      for (let n = 0; n < 34; n++) { const a = RND[n + 120], t = n / 34, q = ramp(up * 1.3 - t * 0.6, 0, 0.5), x = 92 + t * 200 + (a[0] - 0.5) * 60 * t + off * (110 + a[1] * 210) + Math.sin(now * 0.7 + n) * 4, y = gy - 40 - t * 150 + (a[2] - 0.5) * 50 * t - off * 24, r = (7 + 25 * t) * q, al = q * (1 - off * (t < 0.35 ? 0.9 : 0.3)); if (r < 0.5 || al < 0.02) continue; ell(x, y, r, r * 0.78); fill(`rgba(58,60,78,${0.62 * al})`); for (let m = 0; m < 3; m++) { ell(x, y + m * 2, r * (1 - m * 0.22), r * 0.78 * (1 - m * 0.22), 0, 3.4, 6); ink(PALE, (0.4 - m * 0.1) * al, 0.8); } }
      for (const t of [-0.4, 0.35, 0.05]) at(88, gy - 2, t, () => { seg(-30, 0, 30, 0, '96,70,36', 1, 7); seg(-30, -2, 30, -2, GOLD, 0.7, 1); });
      glow(88, gy - 18, 76, 60, SAFF, 0.5); for (let n = 0; n < 7; n++) flame(62 + n * 9, gy - 4, 8, 34 + 26 * Math.sin((n / 6) * Math.PI) + RND[n][0] * 8, n % 2 ? SAFF : RED, 0.95, now, n);
      const calm = ramp(s, 4.4, 6.6); glow(X, gy - 12, 26, 26, RED, 0.55 * (1 - calm) * up); rage(X, gy - 12, up * (1 - calm)); glow(X, gy - 12, 34, 34, GOLD, 0.4 * calm); me(X, gy - 12, now, 1, 5.4);
    },
    // 14：一根大棍子打下来。他的目光（金色虚线）先看棍子，再看使棍子的人，再看到那人背后牵着他的一大团红：该恨的是嗔恨
    stick({ s, now }) {
      const gy = 238, k = ramp(s, 1, 6) * 2, X = 84, Y = gy - 14, mx = 232, my = gy - 22, bx = 326, by = 130, sw = Math.sin(now * 1.7) * 0.08;
      base(gy, 0.9); 
      for (let m = 0; m < 5; m++) { const pts = curve(bx - 28 + m * 6, by + 24 + m * 3, (bx + mx) / 2 + 14, by + 36 + m * 12, mx + 4, my - 5 + m * 3, 14); path(pts); ink(RED, 0.75, 1.2); flowing(pts, now, RED, 1, 1.8, 2, 0.5, m * 0.2); }
      glow(bx, by, 100, 90, RED, 0.35); blob(bx, by, 46 + 2 * Math.sin(now * 2)); 
      glow(mx, my, 24, 24, VIO, 0.4); pt(mx, my, 6.4, VIO, 1, now); ell(mx, gy + 2, 22, 4.4); ink(VIO, 0.6, 0.9); club(mx - 6, my - 7, Math.PI + 0.42 + sw, 118);
      const T3 = [[142, my - 48], [mx, my], [bx, by]], i = Math.min(1, Math.floor(k)), f = k - i, tx = lerp(T3[i][0], T3[i + 1][0], cl(f)), ty = lerp(T3[i][1], T3[i + 1][1], cl(f)), look = ramp(s, 0.3, 1);
      dash([4, 4], () => { path(curve(X + 5, Y - 9, (X + tx) / 2 - 10, Math.min(Y, ty) - 54, tx, ty, 20)); ink(GOLD, 0.95 * look, 1.5); }); const r = lerp(lerp(15, 15, cl(k)), 58, cl(k - 1)); ring(tx, ty, r, GOLD, 0.95 * look, 2); for (let m = 0; m < 4; m++) { const t = (m / 4) * TAU + 0.785; seg(tx + Math.cos(t) * (r - 4), ty + Math.sin(t) * (r - 4), tx + Math.cos(t) * (r + 7), ty + Math.sin(t) * (r + 7), GOLD, 0.95 * look, 1.6); }
      me(X, Y, now, 1, 5.6);
    },
    // 15：一棵树从他从前做过的恶事（带刺的小红团）里长出来，根就连着他；枝上的叶子全是刀剑，有几只尖嘴的鸟飞下来啄他
    swords({ s, now }) {
      const gy = 230, grow = ramp(s, 0.6, 3.6), leaf = ramp(s, 2, 5.4), X = 96, Y = gy - 13, tx = 226;
      base(gy, 0.75, 0.35); glow(200, gy + 40, 420, 60, RED, 0.35);
      const blade = (x, y, t, l, a) => at(x, y, t, () => { path([[0, -2.2], [l * 0.75, -3.4], [l, 0], [l * 0.75, 3.4], [0, 2.2]]); g.closePath(); fill(`rgba(52,70,112,${a})`); ink(LAMP, 0.98 * a, 1.1); seg(2, 0, l * 0.8, 0, LAMP, 0.45 * a, 0.6); seg(0, -5, 0, 5, GOLD, 0.95 * a, 1.6); });
      const tree = (cx, k, q, lf) => { const B4 = [[-78, -92], [-52, -136], [-10, -160], [36, -148], [72, -112], [90, -74]]; path([[cx - 9 * k, gy], [cx - 5 * k, gy - 60 * k * q], [cx + 5 * k, gy - 60 * k * q], [cx + 10 * k, gy]]); g.closePath(); fill('#2a2030'); ink(RED, 0.85, 1.2); B4.forEach(([dx, dy], n) => { const pts = curve(cx, gy - 54 * k * q, cx + dx * 0.25 * k, gy + dy * 0.75 * k, cx + dx * k, gy + dy * k, 14), Q = part(pts, q); path(Q); ink('70,48,66', 1, 4.4 * k); path(Q); ink(RED, 0.75, 0.9); for (let m = 4; m < 15; m += 2) { const a = ramp(lf * 1.4 - m * 0.03 - n * 0.03, 0, 0.3); if (a > 0.02 && q > m / 15) blade(pts[m][0], pts[m][1], Math.atan2(dy, dx) + (m % 4 ? 0.95 : -0.95) + Math.sin(now * 1.4 + m + n) * 0.06, 25 * k * a, a); } }); };
      tree(-90, 0.8, 1, 1); tree(470, 0.85, 1, 1); tree(640, 0.75, 1, 1); tree(-260, 0.75, 1, 1); tree(tx, 1, grow, leaf);
      const S5 = [[122, gy + 18], [146, gy + 26], [172, gy + 20], [198, gy + 27]]; path([[X, Y + 8], ...S5, [tx, gy + 2]]); ink(RED, 0.85 * ramp(s, 0.2, 1), 1.6); S5.forEach(([x, y], n) => knot(x, y, 5.4, ramp(s, 0.2 + n * 0.15, 0.8 + n * 0.15), now, n)); flowing([[X, Y + 8], ...S5, [tx, gy + 2]].flatMap(([x, y], m, A) => (m ? Array.from({ length: 5 }, (_, q) => [lerp(A[m - 1][0], x, q / 5), lerp(A[m - 1][1], y, q / 5)]) : [])), now, RED, 1, 1.9, 4, 0.35);
      const bird = (x, y, k, t) => at(x, y, t, () => { g.scale(k, k); const f = Math.sin(now * 7 + x) * 6; path([[-4, 0], [-15, -10 - f], [-22, -4 - f], [-6, 4]]); g.closePath(); fill('#1a1c2e'); ink(PALE, 0.95, 1); path([[4, -1], [8, -14 - f], [18, -16 - f], [9, 2]]); g.closePath(); fill('#1a1c2e'); ink(PALE, 0.95, 1); ell(0, 0, 10, 5); fill('#1a1c2e'); ink(PALE, 0.95, 1.1); ell(11, -1, 4.4, 4); fill('#1a1c2e'); ink(PALE, 0.95, 1.1); path([[14, -3], [27, 0], [14, 2]]); g.closePath(); fill(`rgba(${RED},1)`); });
      const b = ramp(s, 3, 4.6); if (b > 0.01) { const j = Math.max(0, Math.sin(now * 3)) * 6; bird(lerp(20, 58, b) + j, lerp(60, Y - 34, b) + j, 1.1, 0.75); bird(lerp(190, 128, b) - j, lerp(40, Y - 40, b) + j, 1.05, 2.2); }
      glow(X, Y, 26, 26, RED, 0.35); me(X, Y, now, 1, 5.4);
    },
    // 16：他忍住不还手。挨着打，身上带刺的旧恶一颗颗掉下来散了，人往上升、越来越亮；打他的那两个人脚下的地裂开，一点点沉进底下的火里
    swap({ s, now }) {
      const gy = 214, beat = 1 - ramp(s, 3, 4), rise = ramp(s, 1.6, 6.4), X = 200, Y = gy - 14 - 74 * rise, sink = 62 * ramp(s, 2.2, 6.6);
      sky(0.9); hills(gy - 2, L, R, 0.4);
      { const h = ramp(s, 1.6, 4) * 58, top = [[L, gy], [62 - h, gy], [92, gy + 44], [118, gy + 90], [140, gy + 44], [130 + h * 0.4, gy], [270 - h * 0.4, gy], [260, gy + 44], [282, gy + 90], [308, gy + 44], [338 + h, gy], [R, gy]]; g.fillStyle = '#120a14'; g.fillRect(L, gy, R - L, 400); glow(112, gy + 74, 120, 74, RED, 0.75 * h / 58); glow(288, gy + 74, 120, 74, RED, 0.75 * h / 58); for (let n = 0; n < 10; n++) { const x = n < 5 ? 72 + n * 19 : 252 + (n - 5) * 19; flame(x, gy + 90, 12, (h / 58) * (54 + RND[n][0] * 18), n % 2 ? SAFF : RED, 0.9, now, n); }
        path([...top.slice(0, 4), [118, 700], [L, 700]]); g.closePath(); fill('#111a33'); path(top.slice(0, 4)); ink(PALE, 0.8, 1.2); path([[118, 700], ...top.slice(3, 9), [282, 700]]); g.closePath(); fill('#111a33'); path(top.slice(3, 9)); ink(PALE, 0.8, 1.2); path([[282, 700], ...top.slice(8), [R, 700]]); g.closePath(); fill('#111a33'); path(top.slice(8)); ink(PALE, 0.8, 1.2); }
      for (const e of [-1, 1]) { const x = X + e * (72 + 16 * rise), y = gy - 12 + sink; pt(x, y, 5.4, VIO, 1, now + e); club(x - e * 6, y - 5, e > 0 ? Math.PI + 0.5 - 0.5 * Math.max(0, Math.sin(now * 5)) * beat : -0.5 + 0.5 * Math.max(0, Math.sin(now * 5 + 2)) * beat, 46, VIO); for (let m = 0; m < 3; m++) seg(x - 8 + m * 8, y - 24, x - 8 + m * 8, y - 36, VIO, 0.5 * ramp(sink, 10, 40), 1); }
      for (let n = 0; n < 9; n++) { const q = ramp(s, 1.2 + n * 0.42, 2.8 + n * 0.42), t = (n / 9) * TAU, x = X + Math.cos(t) * (17 + q * 34), y = lerp(gy - 14, Y, ramp(q, 0, 0.1)) + Math.sin(t) * (15 + q * 8) + q * 34; knot(x, y, 4.4 * (1 - 0.3 * q), 1 - ramp(q, 0.45, 1), now, n); }
      glow(X, Y, 36 + 40 * rise, 36 + 40 * rise, GOLD, 0.35 + 0.3 * rise); for (let m = 0; m < 4; m++) seg(X - 15 + m * 10, Y + 22, X - 15 + m * 10, Y + 34 + 14 * rise, GOLD, 0.6 * rise, 1.1); pt(X, Y, 6, GOLD, 1, now);
    },
    // 17：两边的人朝他喊，一道道带棱角的声音打过来，穿过那一堆身体，也穿过上面那颗心，什么印子都没留下；倒是一支矛飞来，心没有形体，也从中间穿过去了
    words({ s, now }) {
      const gy = 236, X = 200, Y = 132, calm = ramp(s, 3.4, 6);
      base(gy); 
      heap(X, gy + 6, 1.7); dash([2, 4], () => { seg(X - 16, Y + 36, X - 34, gy - 30, GOLD, 0.6, 1); seg(X + 16, Y + 36, X + 34, gy - 30, GOLD, 0.6, 1); });
      orb(X, Y, 34, now); glow(X, Y, 48, 48, RED, 0.5 * (1 - calm)); glow(X, Y, 60, 60, GOLD, 0.35 * calm); dash([2, 3], () => ring(X, Y, 20, GOLD, 0.7 * calm, 1));
      for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, k = n >> 1, x0 = X + e * (150 + k * 78), y0 = gy - 12 + (k % 2) * 18; pt(x0, y0, 5, VIO, 1, now + n); rage(x0, y0, 0.7); }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, t = mod(now * 0.22 + n / 6, 1), x = X + e * (140 - 280 * t), y = lerp(gy - 24, n % 3 ? Y : gy - 26, Math.sin(Math.PI * cl(t * 0.8 + 0.1))), a = Math.sin(Math.PI * t) ** 0.6; path(Array.from({ length: 9 }, (_, q) => [x + e * (q % 2 ? 7 : -3), y - 24 + q * 6])); ink(VIO, 0.95 * a, 1.7); path(Array.from({ length: 7 }, (_, q) => [x + e * (12 + (q % 2 ? 6 : -2)), y - 17 + q * 6])); ink(VIO, 0.5 * a, 1.1); }
      { const x = lerp(-30, 420, mod(now * 0.16, 1)); spear(x - 44, Y - 4, 0.02, 44, LAMP, 0.95); }
    },
    // 18：两个人睡着做梦。左边的梦又长又满：宫殿、大象、宝石、花；右边的梦只有一小朵花。天亮了，两个人都醒了，两个梦一样空，只剩虚线
    dream({ s, now }) {
      const gy = 242, wake = ramp(s, 4.4, 5.6), full = ramp(s, 0.2, 2.6), a = 1 - wake, wob = Math.sin(now * 1.1) * 2;
      sky(1 - 0.8 * wake); dawn(0.75 * wake); hills(gy - 2, L, R, 0.45); ground(gy);
      for (const [x, w] of [[40, 116], [262, 104]]) { cot(x, gy - 20, w, gy); path(curve(x + 24, gy - 22, x + w * 0.6, gy - 42 + 10 * wake, x + w - 3, gy - 22, 12)); g.closePath(); fill('#22345c'); ink(PALE, 0.9, 1.1); pt(x + 14, gy - 29 - 14 * wake, 5, LAMP, 0.55 + 0.45 * wake, now + x); }
      const bub = (cx, cy, rx, ry, q, f) => { if (q <= 0.02) return; ell(cx, cy, rx * q, ry * q); fill(`rgba(20,30,62,${0.85 * a})`); if (a > 0.02) { g.save(); ell(cx, cy, rx * q, ry * q); g.clip(); g.globalAlpha = a; f(); g.globalAlpha = 1; g.restore(); } dash(wake > 0.5 ? [4, 5] : [], () => { ell(cx, cy, rx * q, ry * q); ink(wake > 0.5 ? LAMP : GOLD, 0.95, 1.5); }); };
      bub(122, 128 + wob, 116, 62, full, () => { glow(120, 130, 120, 60, GOLD, 0.35); seg(0, 168, 250, 168, GOLD, 0.8, 1); for (const [x, w, h] of [[104, 60, 44], [104, 36, 66], [70, 22, 30], [138, 22, 30]]) { g.beginPath(); g.rect(x - w / 2, 168 - h, w, h); fill('#4a3c1a'); ink(GOLD, 1, 1.1); for (let m = 0; m < 3; m++) { g.beginPath(); g.rect(x - w / 2 + 4 + (m * (w - 10)) / 2.4, 174 - h, 3, 6); fill(`rgba(${WHITE},0.95)`); } } elephant(188, 168, 0.62, { t: 0 }); for (let m = 0; m < 5; m++) jewel(36 + m * 8, 162 - (m % 2) * 8, 5, [GOLD, AQUA, PINK][m % 3], 1); for (let m = 0; m < 9; m++) bloom(34 + m * 22, 88 + Math.sin(m * 1.7) * 10, 3.4, m % 2 ? PINK : AQUA, 1, m); });
      bub(318, 158 - wob, 34, 24, ramp(s, 0.8, 2), () => { glow(318, 158, 34, 24, GOLD, 0.35); seg(318, 172, 318, 158, LEAF, 1, 1.4); bloom(318, 154, 6, PINK, 1, 0); });
      for (const [x0, y0, x1, y1] of [[60, 208, 74, 192], [280, 206, 296, 187]]) for (let m = 0; m < 3; m++) { const t = m / 2; dash(wake > 0.5 ? [2, 2] : [], () => ring(lerp(x0, x1, t), lerp(y0, y1, t), 2 + m * 1.4, wake > 0.5 ? LAMP : GOLD, 0.9 * full, 1)); }
    },
    // 19：一座佛塔，淡紫的人抡着棍子砸，石块一块块掉下来，旁边的佛像座也倒了。高处那团白光一点没变，不疼不恼；他自己头上那团红也就缩了、熄了
    stupa({ s, now }) {
      const gy = 236, br = ramp(s, 0.8, 4), calm = ramp(s, 4, 6.4), X = 200, k = 1.55;
      base(gy); 
      high(X, 40, 7, 1, now); 
      stupa(X, gy, k);
      const HOLE = [[X + 24, gy - 66], [X + 40, gy - 76], [X + 46, gy - 46], [X + 34, gy - 34], [X + 20, gy - 46]]; if (br > 0.1) { path(HOLE.map(([x, y]) => [lerp(X + 34, x, br), lerp(gy - 54, y, br)])); g.closePath(); fill('#080c1a'); ink(RED, 0.8, 1.1); path([[X + 24, gy - 60], [X + 10, gy - 52], [X + 13, gy - 42], [X + 2, gy - 34]]); ink(RED, 0.8 * br, 1.2); path([[X - 56, gy - 2], [X - 44, gy - 12], [X - 47, gy - 20], [X - 34, gy - 24]]); ink(RED, 0.8 * br, 1.2); }
      for (let n = 0; n < 11; n++) { const a = RND[n + 200], q = ramp(br * 1.4 - n * 0.06, 0, 0.5), x = X + (n % 3 ? 1 : -1) * (30 + q * (28 + a[0] * 52)), y = lerp(gy - 40 - a[1] * 26, gy + 6 + a[2] * 22, q * q); if (q > 0.01) at(x, y, a[3] * 6 + q * 3, () => { g.beginPath(); g.rect(-5, -4, 10, 8); fill(WALL); ink(PALE, 0.95, 1); }); }
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = X + e * (92 + m * 118), y = gy - 8 + (m % 2) * 16; pt(x, y, 5, VIO, 1, now + n); if (m === 0) club(x - e * 5, y - 6, (e > 0 ? Math.PI : 0) + e * (0.75 - 0.6 * Math.max(0, Math.sin(now * 4 + n * 2))), 46, VIO); }
      const mx = 60, my = gy + 18; blob(mx, my - 26, 11 * (1 - 0.75 * calm), 1 - calm); rage(mx, my, 0.8 * (1 - calm)); dash([2, 3], () => ring(mx, my - 26, 13, RED, 0.7 * calm, 1)); seg(X - 10, 46, lerp(X - 10, mx, calm), lerp(46, my - 10, calm), WHITE, 0.45 * calm, 1); glow(mx, my, 30, 30, GOLD, 0.4 * calm); me(mx, my, now, 1, 5.4);
    },
    // 20：左边的房子着了火，火苗朝右边那座扑过去。人们把右边房里的稻草一捆捆拖出来搬走，火没有东西可着，那座房子保住了
    house({ s, now }) {
      const gy = 232, out = ramp(s, 1.4, 6), lean = 1 - 0.55 * ramp(s, 4.6, 6.6);
      base(gy, 0.85); hut(-210, gy + 2, 0.9, ORA, now); hut(600, gy + 2, 0.9, ORA, now); palm(-90, gy, 40); palm(490, gy, 40);
      glow(96, gy - 60, 150, 120, SAFF, 0.5); hut(92, gy + 2, 1.5, RED, now);
      for (let n = 0; n < 13; n++) { const x = 38 + n * 9, h = 44 + 40 * Math.sin((n / 12) * Math.PI) + RND[n][0] * 14, y = gy - 42 - 34 * Math.sin((n / 12) * Math.PI); at(x, y, 0.3 * lean, () => flame(0, 0, 9, h, n % 2 ? SAFF : RED, 0.95, now, n)); }
      for (let n = 0; n < 12; n++) { const t = mod(now * 0.45 + RND[n][1], 1); mote(120 + t * 110 * lean, gy - 96 - Math.sin(Math.PI * t) * 34 + t * 34, 1.9, SAFF, 0.95 * (1 - t)); }
      const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let m = -5; m <= 5; m++) { path(curve(m * 1.5, 11, m * 0.7, 0, m * 2.8, -14, 6)); ink(m % 2 ? FOOD : GOLD, 0.95, 1.6); } seg(-5, 0, 5, 0, RED, 0.95, 2); });
      hut(256, gy + 2, 1.5, GOLD, now); 
      for (let n = 0; n < 6; n++) { const q = ramp(out * 1.5 - n * 0.14, 0, 0.55), x = lerp(256, 326 + n * 24, q), y = gy + 8 + (n % 2) * 14 - 3 * Math.abs(Math.sin(q * 20)); if (q <= 0.01) continue; sheaf(x, y - 9, 1); pt(x + 14 - 28 * (n % 2), y, 4.4, LAMP, 1, now + n); }
      for (let n = 0; n < 5; n++) sheaf(228 + n * 14, gy - 4, 0.75 * (1 - ramp(out * 1.5 - n * 0.14, 0, 0.2)) + 0.001);
      glow(256, gy - 30, 70 * out, 60 * out, GOLD, 0.35 * out);
    },
    // 21：他的心连着一件舍不得的东西（宝石），火从宝石那边顺着线烧过来，心着了火。他把线割断、把宝石扔开，心里的火灭了；旁边攒下的一堆福德（金色的小灯）没有烧着
    cling({ s, now }) {
      const gy = 236, burn = ramp(s, 0.4, 2.2), off = ramp(s, 3, 5), out = ramp(s, 3.8, 6), X = 176, Y = 140, jx = 296 + 58 * off, jy = lerp(130, gy + 6, off) - 60 * Math.sin(Math.PI * off);
      base(gy); village(gy, now);
      const P = curve(X + 34, Y - 4, 240, 100, 296 - 14, 128, 20); if (off < 0.05) { path(P); ink(GOLD, 0.9, 2); } else { path(P.slice(0, 7)); ink(GOLD, 0.9 * (1 - out), 2); }
      for (let n = 0; n < 9; n++) { const [x, y] = P[2 + n * 2]; flame(x, y + 3, 5, 18 * burn * (1 - out) * (off > 0.05 && n > 3 ? 0 : 1), RED, burn * (1 - out), now, n); }
      const f = burn * (1 - out); glow(X, Y, 80, 80, RED, 0.6 * f); orb(X, Y, 34, now); for (let n = 0; n < 13; n++) { const t = Math.PI * (1.02 + 0.075 * n); flame(X + Math.cos(t) * 32, Y + Math.sin(t) * 30 + 6, 9, (34 + RND[n][0] * 16) * f, n % 2 ? SAFF : RED, f, now, n); } pt(X, Y, 5, GOLD, 1, now); glow(X, Y, 60, 60, GOLD, 0.35 * out);
      glow(jx, jy, 34, 34, RED, 0.4); jewel(jx, jy, 16, AQUA, 1); jewel(jx, jy, 9, WHITE, 0.8); for (let n = 0; n < 3; n++) flame(jx - 9 + n * 9, jy - 9, 5, 18, RED, 0.9, now, n + 4); if (off > 0.05) for (let m = 0; m < 3; m++) seg(jx - 18 - m * 4, jy - 14 + m * 8, jx - 32 - m * 4, jy - 18 + m * 8, PINK, 0.6 * (1 - ramp(off, 0.9, 1)), 1.1);
      for (let r = 0; r < 3; r++) for (let m = 0; m < 5 - r; m++) { const x = 66 + (m - (4 - r) / 2) * 20, y = gy + 8 - r * 17; bowl(x, y, 1.05, 0); flame(x, y, 2.2, 9, GOLD, 0.95, now, m + r); glow(x, y - 4, 10, 10, GOLD, 0.5); } 
    },
    // 22：一架秤。左盘里是受一点人间的苦：小小一粒红；右盘里是地狱：一大团火，里面有狱卒。右边重得沉到底。他选了左边
    scale({ s, now }) {
      const gy = 240, X = 200, tip = 0.3 * ramp(s, 1, 3.6) + 0.01 * Math.sin(now * 1.5), py = 78, len = 108, pick = ramp(s, 4, 6.2);
      base(gy, 0.9); village(gy, now);
      seg(X, gy, X, py - 8, GOLD, 0.95, 3); path([[X - 26, gy], [X - 8, gy - 9], [X + 8, gy - 9], [X + 26, gy]]); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.2);
      const lx = X - Math.cos(tip) * len, ly = py - Math.sin(tip) * len, rx = X + Math.cos(tip) * len, ry = py + Math.sin(tip) * len; seg(lx, ly, rx, ry, GOLD, 1, 2.8); ell(X, py, 5, 5); fill('#3b3014'); ink(GOLD, 1, 1.4);
      const pan = (x, y, w, h) => { for (const e of [-1, 0, 1]) seg(x, y, x + e * w, y + h, GOLD, 0.7, 0.9); g.beginPath(); g.ellipse(x, y + h, w, 10, 0, 0, Math.PI); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.4); };
      const grow = ramp(s, 0.4, 3); { const y = ry + 76; glow(rx, y - 24, 90 * grow, 76 * grow, RED, 0.6); for (let n = 0; n < 9; n++) flame(rx - 34 + n * 8.5, y, 9, (32 + 34 * Math.sin((n / 8) * Math.PI)) * grow, n % 2 ? SAFF : RED, 0.95, now, n); fiend(rx - 13, y - 18, 10 * grow, 1, now, 0); fiend(rx + 14, y - 22, 9 * grow, 1, now, 2); pan(rx, ry, 42, 76); }
      { const y = ly + 76; mote(lx, y - 5, 4.4, RED, 1); glow(lx, y - 5, 14, 14, RED, 0.5); pan(lx, ly, 42, 76); ring(lx, y - 5, 10 + 3 * Math.sin(now * 2), GOLD, 0.9 * pick, 1.4); }
      const mx = 62, my = gy - 4 + 10; thread(mx, my - 8, lx - 6, ly + 92, pick, GOLD, 0.95, 1.4, 6); glow(mx, my, 30, 30, GOLD, 0.35 * pick); me(mx, my, now, 1, 5.4);
    },
    // 23：一个功德出众的人（橙）坐在高处的莲座上，大家的称赞像金色的弧线一道道过去，人人发亮。他在一边灰着，后来也送出一道，自己跟着亮了
    praise({ s, now }) {
      const gy = 220, X = 214, Y = 122, join = ramp(s, 3, 4.6), mx = 74, my = gy + 12;
      base(gy); for (const [w, h, y] of [[86, 14, 0], [66, 14, -14], [48, 18, -28]]) { g.beginPath(); g.rect(X - w / 2, gy + y - h, w, h); fill(WALL); ink(PALE, 0.85, 1.1); } lotus(X, gy - 46, 1.5); glow(X, Y, 90, 80, ORA, 0.45 + 0.1 * join); pt(X, Y + 12, 8, ORA, 1, now); for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.08; seg(X + Math.cos(t) * 19, Y + 12 + Math.sin(t) * 19, X + Math.cos(t) * 27, Y + 12 + Math.sin(t) * 27, ORA, 0.8, 1.1); }
      for (let n = 0; n < 26; n++) { const a = RND[n + 260], x = L + 26 + n * 48 + a[0] * 18, y = gy + 12 + (n % 3) * 15; if (Math.abs(x - mx) < 24 || Math.abs(x - X) < 46 && n % 3 === 0) continue; const q = ramp(s, 0.2 + a[1], 1.4 + a[1]), pts = curve(x, y - 6, (x + X) / 2, 60 - Math.abs(x - X) * 0.05, X, Y + 4, 18); if (Math.abs(x - X) < 330) { path(part(pts, q)); ink(GOLD, 0.5, 0.9); flowing(pts, now, '255,240,196', q, 1.6, 2, 0.35, a[2]); } glow(x, y, 15, 15, LAMP, 0.4 * q); pt(x, y, 4, LAMP, 0.95, now + n); }
      { const pts = curve(mx, my - 8, 110, 50, X - 8, Y + 4, 20); path(part(pts, join)); ink(GOLD, join > 0.02 ? 1 : 0, 2.2); flowing(pts, now, '255,240,196', join, 2.4, 3, 0.4); }
      glow(mx, my, 22, 22, RED, 0.5 * (1 - join)); glow(mx, my, 26 + 30 * join, 26 + 30 * join, GOLD, 0.55 * join); ring(mx, my, 12 + 4 * join, GOLD, 0.9 * join, 1.5); me(mx, my, now, 0.55 + 0.45 * join, 5.6);
    },
    // 24：他家里的人围着空碗。来了一个人提着罐子，把碗一只只添满。这也是送给他的一份礼：一根金线从饭碗连回他身上
    support({ s, now }) {
      const gy = 226, come = ramp(s, 0.3, 2), gift = ramp(s, 4.4, 6.6), hx = lerp(410, 306, come);
      base(gy); palm(-60, gy, 40); palm(-230, gy, 36); palm(470, gy, 40); hut(620, gy + 2, 0.8, ORA, now); hut(-340, gy + 2, 0.8, ORA, now);
      for (const x of [120, 280]) { g.beginPath(); g.rect(x - 4, 138, 8, gy - 138); fill(WALL); ink(PALE, 0.9, 1.1); } path([[96, 142], [200, 84], [304, 142]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.95, 1.3); for (let n = -8; n <= 8; n++) seg(200 + n * 2.6, 88, 200 + n * 12, 141, PALE, 0.3, 0.7);
      for (let n = 0; n < 5; n++) { const x = 144 + n * 28, y = gy - 10, f = ramp(s, 2.9 - n * 0.32, 3.5 - n * 0.32 + 0.6); glow(x, y, 16, 16, ORA, 0.45 * f); pt(x, y, n % 2 ? 3.6 : 4.8, ORA, 0.6 + 0.4 * f, now + n); bowl(x, gy + 15, 1.65, f, GOLD); for (let m = 0; m < 2; m++) { path(Array.from({ length: 5 }, (_, q) => [x - 3 + m * 6 + Math.sin(q + now * 2) * 1.6, gy + 6 - q * 3])); ink(GOLD, 0.6 * f, 0.9); } if (f > 0.05 && f < 0.95) thread(hx - 16, gy - 26, x, gy + 9, 1, GOLD, 0.95, 2.2, 18); }
      jar(hx - 16, gy - 12, 26, 1); pt(hx, gy - 8, 5.4, LAMP, 1, now); ell(hx, gy + 3, 18, 4); ink(LAMP, 0.6, 0.9);
      const X = 62, Y = gy + 6; for (let n = 0; n < 5; n++) thread(144 + n * 28, gy + 20, X + 6, Y + 6, gift, GOLD, 0.55, 1, -18 - n * 4); glow(X, Y, 24, 24, RED, 0.5 * (1 - gift)); rage(X, Y, 0.7 * ramp(s, 1.4, 2.4) * (1 - ramp(s, 4, 5.4))); glow(X, Y, 40, 40, GOLD, 0.45 * gift); me(X, Y, now, 1, 5.4);
    },
    // 25：烦恼这个渔夫（一团红）坐在船上，钩子垂到水里，钩上挂着饵。有人咬了钩，被提上来，交到岸上的狱卒手里；岸上的大锅正烧着。他在水里离钩子远远的
    hook({ s, now }) {
      const wy = 150, bite = ramp(s, 1, 2), lift = ramp(s, 2, 4), hand = ramp(s, 4, 6), sx = 262, bx = 150;
      sky(0.85); hills(wy + 2, sx, R, 0.35);
      const bob = Math.sin(now * 1.4) * 2;
      g.fillStyle = '#0d1a36'; g.fillRect(L, wy, sx + 20 - L, 500); for (let k = 0; k < 9; k++) { path(Array.from({ length: 62 }, (_, m) => { const x = L + m * 11.2; return [x, wy + k * k * 1.6 + Math.sin(x * 0.05 + now * 1.2 + k) * (1.6 - k * 0.12)]; })); ink(PALE, 0.7 - k * 0.07, k ? 0.6 : 1.2); }
      path([[sx - 14, wy - 4], [sx + 4, wy + 30], [sx - 4, wy + 66], [sx + 12, wy + 110], [sx + 12, 700], [R, 700], [R, wy - 4]]); g.closePath(); fill('#141c36'); path([[sx + 12, wy + 160], [sx + 12, wy + 110], [sx - 4, wy + 66], [sx + 4, wy + 30], [sx - 14, wy - 4], [R, wy - 4]]); ink(PALE, 0.85, 1.3);
      at(bx, wy + 2 + bob, 0, () => { g.beginPath(); g.moveTo(-58, -14); g.quadraticCurveTo(0, 24, 54, -14); g.quadraticCurveTo(0, 0, -58, -14); g.closePath(); fill('#241824'); ink(RED, 0.95, 1.4); });
      blob(bx - 12, wy - 27 + bob, 20); { const tipx = bx + 58, tipy = wy - 58 + bob; seg(bx + 2, wy - 24 + bob, tipx, tipy, GOLD, 0.95, 2);
        const hy = lerp(wy + 82, wy - 26, lift), hx = tipx - 6; seg(tipx, tipy, hx, hy - 12, LAMP, 0.9, 0.9); path([[hx, hy - 14], [hx, hy + 8], [hx - 4, hy + 15], [hx - 11, hy + 14], [hx - 14, hy + 6], [hx - 12, hy + 1]]); ink(LAMP, 1, 2.6); path([[hx - 15, hy + 7], [hx - 12, hy - 1], [hx - 8, hy + 5]]); ink(LAMP, 1, 1.5); if (bite < 0.9) { mote(hx - 12, hy + 5, 3, VIO, 1); dash([2, 2], () => ring(hx - 12, hy + 5, 7, VIO, 0.9, 1)); }
        const x = hand > 0 ? lerp(hx - 11, 322, hand) : lerp(120, hx - 11, bite), y = hand > 0 ? lerp(hy + 6, wy - 34, hand) - Math.sin(Math.PI * hand) * 42 : lerp(wy + 84, hy + 6, bite); if (hand < 1) { glow(x, y, 16, 16, RED, 0.5 * lift); pt(x, y, 4.8, LAMP, 1, now); } if (hand > 0.02) dash([3, 3], () => { path(curve(hx - 11, wy - 20, (hx + 311) / 2, wy - 112, 322, wy - 34, 16)); ink(RED, 0.8 * hand, 1.2); }); }
      { const px = 322, py = wy - 6; glow(px, py - 14, 90, 60, RED, 0.5); for (let n = 0; n < 7; n++) flame(px - 27 + n * 9, py + 2, 7, 19 + RND[n][0] * 8, n % 2 ? SAFF : RED, 0.95, now, n); g.beginPath(); g.moveTo(px - 32, py - 34); g.quadraticCurveTo(px - 34, py - 6, px, py - 5); g.quadraticCurveTo(px + 34, py - 6, px + 32, py - 34); g.closePath(); fill('#1c1420'); ink(LAMP, 0.95, 1.6); ell(px, py - 34, 33, 7); fill('#5a2220'); ink(LAMP, 0.95, 1.4); for (let m = 0; m < 5; m++) ring(px - 20 + m * 10, py - 36 - mod(now * 10 + m * 5, 14), 2.6, SAFF, 0.8, 1); if (hand >= 0.98) pt(px, py - 36, 4.4, LAMP, 0.8, now); fiend(px - 46, py - 26, 11, 1, now, 0); fiend(px + 50, py - 28, 12, 1, now, 2); for (const x of [470, 610, 740]) { flame(x, py + 4, 9, 26, RED, 0.8, now, x); fiend(x + 30, py - 14, 9, 1, now, x); } }
      for (let n = 0; n < 9; n++) { const a = RND[n + 300], x = 190 - n * 62 - a[0] * 20, y = wy + 56 + a[1] * 46; if (Math.abs(x - 58) > 26) pt(x + Math.sin(now * 0.7 + n) * 6, y, 3, LAMP, 0.7, now + n); }
      const mx = 58, my = wy + 74; glow(mx, my, 28, 28, GOLD, 0.45); ring(mx, my, 13, GOLD, 0.8, 1.2); pt(mx, my, 5.4, GOLD, 1, now);
    },
    // 26：水边，小孩堆的沙屋被水一冲，塌成一摊，小孩哭了。右边，他的心外面原来围着一圈称赞的花环，也一片片掉光了，心缩着抖，和小孩一样
    sand({ s, now }) {
      const gy = 226, wave = ramp(s, 1, 2.6) * (1 - ramp(s, 3.2, 5)), fall = ramp(s, 1.9, 3.6), lose = ramp(s, 3.6, 5.6), X = 292, Y = 128;
      sky(1); hills(gy - 2, L, R, 0.45); g.fillStyle = '#221f2c'; g.fillRect(L, gy, R - L, 500); seg(L, gy, R, gy, FOOD, 0.8, 1.2); for (let n = 0; n < 170; n++) { const a = RND[n]; mote(L + a[0] * (R - L), gy + 5 + a[1] * 66, 0.9, FOOD, 0.6); }
      const hx = 118, by = gy + 16, q = 1 - fall; 
      { const h = (v) => v * (0.24 + 0.76 * q), sp = 1 + 0.5 * fall; path([[hx - 46 * sp, by], [hx - 38 * sp, by - h(34)], [hx - 24, by - h(36)], [hx - 20, by - h(66)], [hx - 3, by - h(84)], [hx + 15, by - h(66)], [hx + 20, by - h(35)], [hx + 38 * sp, by - h(32)], [hx + 47 * sp, by]]); g.closePath(); fill('#4b4230'); ink(FOOD, 1, 1.5); if (q > 0.3) { g.beginPath(); g.rect(hx - 8, by - h(24), 15, h(24)); fill('#14121c'); ink(FOOD, q, 1.1); for (const x of [hx - 30, hx + 25, hx - 7]) { g.beginPath(); g.rect(x, by - h(x === hx - 7 ? 60 : 26), 7, h(9)); fill('#14121c'); ink(FOOD, q, 0.9); } } for (let n = 0; n < 60; n++) { const a = RND[n + 400]; mote(hx + (a[0] - 0.5) * 96 * sp, by - h(a[1] * 30), 1, '255,236,190', 0.8); } for (let n = 0; n < 26; n++) { const a = RND[n + 340]; mote(hx + (a[0] - 0.5) * 120, by - 60 * (1 - fall) * a[1] - 3, 1.7, FOOD, Math.sin(Math.PI * cl(fall * 1.2)) * 0.95); } }
      { const edge = lerp(-90, 150, wave), pts = []; for (let y = gy + 3; y <= 310; y += 6) pts.push([edge + Math.sin(y * 0.12 + now * 2) * 7 - (y - gy) * 0.2, y]); path([[L, gy + 3], ...pts, [L, 310]]); g.closePath(); fill('rgba(40,78,118,0.85)'); for (let k = 0; k < 4; k++) { path(pts.map(([x, y]) => [x - k * 9, y])); ink(k ? PALE : WHITE, 0.9 - k * 0.2, k ? 0.8 : 1.8); } }
      { const cx = 40, cy = gy + 14, cry = ramp(s, 2.8, 3.6); for (let n = 0; n < 3; n++) { const t = mod(now * 0.6 + n / 3, 1); ring(cx, cy, 8 + t * 34, LAMP, 0.8 * cry * (1 - t), 1.2); } for (let n = 0; n < 6; n++) { const t = mod(now * 0.8 + n / 6, 1), e = n % 2 ? 1 : -1; ell(cx + e * (5 + t * 15), cy - 6 - Math.sin(Math.PI * t) * 15 + t * 15, 1.5, 2.5); fill(`rgba(${AQUA},${0.95 * cry})`); } pt(cx, cy + Math.sin(now * 9) * 1.5 * cry, 4.6, LAMP, 1, now); }
      const sh = Math.sin(now * 9) * 1.6 * lose; orb(X + sh, Y, 30 - 7 * lose, now, 1 - 0.3 * lose); pt(X + sh, Y, 4.4, GOLD, 1 - 0.3 * lose, now);
      for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU - 1.57, f = ramp(lose * 1.5 - RND[n + 50][0] * 0.5, 0, 0.8), x = X + Math.cos(t) * 46 + (RND[n + 50][1] - 0.5) * 46 * f, y = lerp(Y + Math.sin(t) * 46, gy + 6 + RND[n + 50][2] * 14, f * f); bloom(x, y, 4.6 - 1.4 * f, n % 2 ? PINK : GOLD, 1 - 0.45 * f, n + f * 3); }
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.6 + n / 4, 1), e = n % 2 ? 1 : -1; ell(X + e * (12 + t * 18), Y + 22 + t * 30, 1.7, 2.8); fill(`rgba(${GOLD},${0.9 * lose * (1 - t)})`); }
    },
    // 27：财物、恭敬像一根根绳子，把他捆在宝箱、花环和伞盖中间。淡紫的人来割绳子，一根根断了；他松开了，升起来
    cords({ s, now }) {
      const gy = 236, X = 200, free = ramp(s, 3.8, 6.2), Y = 162 - 42 * free, AN = [[62, gy - 14], [104, 78], [200, 48], [298, 78], [340, gy - 14]];
      base(gy); village(gy, now);
      { for (let m = 0; m < 6; m++) jewel(40 + (m % 3) * 17, gy - 6 - Math.floor(m / 3) * 13, 7, [GOLD, PINK, AQUA][m % 3], 1); bale(340, gy, 42, 26); jewel(332, gy - 31, 6, GOLD, 1); jewel(350, gy - 31, 6, AQUA, 1); for (let m = 0; m < 11; m++) { const t = Math.PI * 2 * (m / 11); bloom(104 + Math.cos(t) * 19, 66 + Math.sin(t) * 17, 4, m % 2 ? PINK : GOLD, 1, m); bloom(298 + Math.cos(t) * 19, 66 + Math.sin(t) * 17, 4, m % 2 ? SAFF : PINK, 1, m); } g.beginPath(); g.moveTo(168, 48); g.quadraticCurveTo(200, 14, 232, 48); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.4); for (let m = -2; m <= 2; m++) seg(200, 32, 200 + m * 14, 48, GOLD, 0.6, 0.8); }
      AN.forEach(([ax, ay], n) => { const c = ramp(s, 1.4 + n * 0.45, 1.8 + n * 0.45), t = Math.atan2(ay - 162, ax - X), hx = X + Math.cos(t) * 15, hy = 162 + Math.sin(t) * 15; if (c < 0.5) { path(curve(hx, hy, (hx + ax) / 2, (hy + ay) / 2 + 3 * Math.sin(now * 2 + n), ax, ay, 14)); ink(GOLD, 1, 3); path(curve(hx, hy, (hx + ax) / 2, (hy + ay) / 2 + 3 * Math.sin(now * 2 + n), ax, ay, 14)); ink('80,60,24', 1, 1); } else { path(curve(ax, ay, ax + (X - ax) * 0.2, ay + 26, ax + (X - ax) * 0.26, Math.min(gy + 6, ay + 52), 10)); ink(GOLD, 0.8, 2.4); }
        const vx = (X + ax) / 2 + (ax < X ? -16 : 16), vy = (162 + ay) / 2 - 12, cs = ramp(s, 0.6 + n * 0.45, 1.4 + n * 0.45); if (n !== 2) { pt(lerp(ax < X ? -40 : 440, vx, cs), vy, 5, VIO, cs, now + n); at(lerp(ax < X ? -40 : 440, vx, cs) + (ax < X ? 6 : -6), vy + 3, (ax < X ? 0.7 : 2.4) + 0.4 * (1 - c) * Math.sin(now * 10), () => { path([[0, -2], [17, -3], [22, 0], [0, 2]]); g.closePath(); fill('#33305a'); ink(VIO, 1.0 * cs, 1.1); }); } });
      for (let m = 0; m < 3; m++) { ell(X, Y + 2, 16 - m * 1.5, 5 + m * 4, m * 1.05); ink(GOLD, 0.9 * (1 - free), 2); } glow(X, Y, 34 + 34 * free, 34 + 34 * free, GOLD, 0.35 + 0.3 * free); pt(X, Y, 6, GOLD, 1, now); for (let m = 0; m < 4; m++) seg(X - 15 + m * 10, Y + 16, X - 15 + m * 10, Y + 30, GOLD, 0.7 * free, 1.1);
    },
    // 28：他一头往前走，前面是个冒着火的大坑。几个淡紫的人把两扇木门推拢，正好挡在他和坑中间；门上头有一点高处的白光
    door({ s, now }) {
      const gy = 236, shut = ramp(s, 1.6, 4.2), go = ramp(s, 0.2, 3.4), X = lerp(30, 132, go), Y = gy - 12, dx = 206, h = 128;
      sky(0.85); hills(gy - 2, L, 230, 0.45); g.fillStyle = '#111a33'; g.fillRect(L, gy, R - L, 500); path([[258, gy], [276, gy + 26], [272, 700], [R, 700], [R, gy]]); g.closePath(); fill('#1a0a12'); glow(380, gy + 26, 230, 110, RED, 0.75); seg(L, gy, 258, gy, PALE, 0.85, 1.2); path([[258, gy], [276, gy + 26], [270, gy + 60]]); ink(PALE, 0.9, 1.3);
      for (let n = 0; n < 22; n++) { const x = 282 + n * 25; flame(x, gy + 66, 14, 74 + RND[n][0] * 46, n % 2 ? SAFF : RED, 0.95, now, n); } fiend(330, gy - 34, 11, 1, now, 0); fiend(372, gy - 62, 9, 1, now, 2); fiend(520, gy - 44, 11, 1, now, 3); fiend(660, gy - 60, 10, 1, now, 4);
      const top = gy - h, D = 34; const leaf = (hy0, dirn) => { const w = lerp(8, D, shut), x0 = dx + dirn * D, x1 = x0 - dirn * w, sk = 13 * (1 - shut); path([[x0, top + 8], [x1, top + 8 - sk], [x1, gy + sk], [x0, gy]]); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.5); for (let m = 1; m < 4; m++) seg(lerp(x0, x1, m / 4), top + 9 - (sk * m) / 4, lerp(x0, x1, m / 4), gy - 1 + (sk * m) / 4, GOLD, 0.45, 0.8); for (const y of [0.22, 0.5, 0.78]) seg(x0, lerp(top + 8, gy, y), x1, lerp(top + 8, gy, y), GOLD, 0.85, 2.2); ring(x1 + dirn * 5, gy - 62, 3.4, GOLD, shut, 1.4); };
      leaf(0, -1); leaf(0, 1); for (const e of [-1, 1]) { g.beginPath(); g.rect(dx + e * (D + 5) - 5, top - 2, 10, h + 2); fill(WALL); ink(PALE, 0.95, 1.3); } g.beginPath(); g.rect(dx - D - 18, top - 12, D * 2 + 36, 12); fill(WALL); ink(PALE, 0.95, 1.3); if (shut > 0.9) seg(dx - 26, gy - 48, dx + 26, gy - 48, GOLD, ramp(shut, 0.9, 1), 5);
      high(dx, 62, 5.6, ramp(s, 3, 5), now); for (const e of [-1, 1]) for (let m = 0; m < 2; m++) { const x = dx + e * (D + 26 - 14 * shut) , y = gy - 14 - m * 34; pt(x, y, 4.8, VIO, 1, now + m); seg(x - e * 5, y, x - e * 14, y - 2, VIO, 0.95, 1.6); }
      dash([3, 4], () => seg(L, gy + 10, X - 8, gy + 10, GOLD, 0.6, 1)); glow(X, Y, 32, 32, GOLD, 0.4); me(X, Y, now, 1, 5.6);
    },
    // 29：他的屋里，地面自己裂开，冒出一只装满宝石的大罐子。罐口上站着的正是那个伤害他的人（淡紫）
    treasure({ s, now }) {
      const gy = 226, up = ramp(s, 1.4, 4.6), X = 206;
      base(gy); palm(-60, gy, 40); palm(-230, gy, 36); palm(480, gy, 40); hut(620, gy + 2, 0.8, ORA, now); hut(-340, gy + 2, 0.8, ORA, now);
      for (const x of [66, 334]) { g.beginPath(); g.rect(x - 6, 116, 12, gy - 116); fill(WALL); ink(PALE, 0.95, 1.2); for (let m = 1; m < 10; m++) seg(x - 5, 116 + m * 11, x + 5, 116 + m * 11, PALE, 0.25, 0.6); } path([[34, 122], [200, 44], [366, 122]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.95, 1.4); for (let n = -10; n <= 10; n++) seg(200 + n * 3.4, 48, 200 + n * 15.4, 121, PALE, 0.3, 0.7);
      glow(X, gy - 40 * up, 110 * up, 90 * up, GOLD, 0.6 * up);
      cut(40, 0, 360, gy + 5, () => { const y = lerp(gy + 96, gy + 6, up); jar(X, y, 88, 1); for (let m = 0; m < 9; m++) jewel(X + (m - 4) * 6.4, y - 90 - (4 - Math.abs(m - 4)) * 3.4, 6.4, [GOLD, AQUA, PINK][m % 3], 1); });
      { const c = ramp(s, 0.4, 1.6); path([[X - 46 * c, gy + 4], [X - 34 * c, gy + 12], [X - 14, gy + 7], [X + 8, gy + 14], [X + 28 * c, gy + 7], [X + 48 * c, gy + 4]]); g.closePath(); fill('#04060c'); ink(GOLD, c, 1.4); for (const [a, b] of [[-46, -66], [48, 70], [-14, -22], [8, 16]]) seg(X + a * c, gy + 8, X + b * c, gy + 20, PALE, 0.8 * c, 1.1); }
      { const y = lerp(gy - 10, gy - 128, up); ring(X, y, 12, GOLD, 0.9 * up, 1.4); glow(X, y, 30, 30, VIO, 0.5); pt(X, y, 5.6, VIO, 1, now); rage(X, y, 0.8 * (1 - up)); club(X + 5, y + 2, 0.5 + 0.6 * up, 26, VIO, 1 - 0.4 * up); }
      for (let n = 0; n < 12; n++) { const a = RND[n + 500], t = mod(now * 0.25 + a[0], 1); mote(X + (a[1] - 0.5) * 130, gy - 10 - t * 110, 1.6, '255,240,196', 0.9 * up * Math.sin(Math.PI * t)); }
      const mx = 110; glow(mx, gy - 12, 32, 32, GOLD, 0.3 + 0.2 * up); me(mx, gy - 12, now, 1, 5.6);
    },
    // 30：他和仇人（淡紫）一左一右，各伸一根线进同一棵树，树上结出一颗大金果。果子落下来，第一颗送到仇人那边
    fruit({ s, now }) {
      const gy = 236, grow = ramp(s, 0.4, 3), give = ramp(s, 4.2, 6.4), X = 200, a0 = 78, b0 = 322, Y = gy - 12;
      base(gy); village(gy, now);
      for (const [x, c, e] of [[a0, GOLD, -1], [b0, VIO, 1]]) { const pts = curve(x, Y + 12, (x + X) / 2, gy + 32, X + e * 6, gy + 4, 18); path(pts); ink(c, 0.95, 2); flowing(pts, now, c, 1, 2.4, 4, 0.4); }
      path([[X - 11, gy + 4], [X - 6, gy - 60], [X - 34, gy - 96], [X - 28, gy - 98], [X, gy - 70], [X + 30, gy - 100], [X + 35, gy - 96], [X + 7, gy - 58], [X + 11, gy + 4]]); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.3); path(curve(X - 5, gy, X - 2, gy - 40, X - 14, gy - 80, 10)); ink(GOLD, 0.8, 1.1); path(curve(X + 5, gy, X + 2, gy - 40, X + 14, gy - 80, 10)); ink(VIO, 0.9, 1.3);
      for (let n = 0; n < 70; n++) { const a = RND[n + 540], t = a[0] * TAU, r = Math.sqrt(a[1]), x = X + Math.cos(t) * r * 82, y = gy - 128 + Math.sin(t) * r * 42; at(x, y, a[2] * 6 + 0.1 * Math.sin(now + n), () => { ell(0, 0, 9, 4); fill('#1f3a3c'); ink(LEAF, 0.85, 0.9); seg(-7, 0, 7, 0, LEAF, 0.5, 0.6); }); }
      const F = [[X - 44, gy - 116], [X + 42, gy - 124], [X, gy - 112]]; F.forEach(([x, y], n) => { const r = (n === 2 ? 14 : 8) * grow, q = n === 2 ? give : 0, fx = lerp(x, b0 - 22, q), fy = lerp(y, Y - 6, q) - Math.sin(Math.PI * q) * 26; if (r > 0.5) { glow(fx, fy, r * 3, r * 3, GOLD, 0.6); ell(fx, fy, r, r * 1.06); fill('#c79a45'); ink('255,232,170', 1, 1.4); path(curve(fx - r * 0.5, fy + r * 0.2, fx - r * 0.6, fy - r * 0.5, fx, fy - r * 0.62, 6)); ink('255,244,214', 0.9, 1.2); seg(fx, fy - r, fx + 2, fy - r - 6, LEAF, 1, 1.4); } });
      dash([3, 4], () => { path(curve(X, gy - 96, 262, gy - 122, b0 - 22, Y - 22, 16)); ink(GOLD, 0.7 * give, 1.2); });
      glow(b0, Y, 34, 34, VIO, 0.35 + 0.2 * give); pt(b0, Y, 5.6, VIO, 1, now); ell(b0, Y + 9, 16, 3.4); ink(VIO, 0.6, 0.8); glow(a0, Y, 34, 34, GOLD, 0.4); me(a0, Y, now, 1, 5.6);
    },
    // 31：两块田。左边田埂里撒下的种子是一个个众生（蓝白），右边撒下的是佛（白光）。两边长出来的金色庄稼一样高、一样多
    fields({ s, now }) {
      const gy = 150, sow = ramp(s, 0.2, 1.6), grow = ramp(s, 1.6, 5.2), X = 200;
      base(gy, 1, 0.5); high(296, 76, 5.6, 1, now); high(262, 96, 4, 0.9, now, 1); high(332, 94, 4, 0.9, now, 2); for (let n = 0; n < 7; n++) pt(68 + n * 15 + RND[n][0] * 5, gy - 9 + (n % 2) * 4, 3.4, LAMP, 0.95, now + n);
      const Q = (side, u, v) => { const x0 = side < 0 ? lerp(56, -40, v) : lerp(212, 218, v), x1 = side < 0 ? lerp(188, 182, v) : lerp(344, 440, v); return [lerp(x0, x1, u), lerp(gy + 12, 268, v)]; };
      for (const e of [-1, 1]) { path([Q(e, 0, 0), Q(e, 1, 0), Q(e, 1, 1), Q(e, 0, 1)]); g.closePath(); fill('#2a2320'); ink(GOLD, 0.95, 1.6); for (let r = 0; r < 5; r++) { const v = (r + 0.6) / 5.2, [ax, ay] = Q(e, 0.02, v), [bx, by] = Q(e, 0.98, v); seg(ax, ay + 3, bx, by + 3, GOLD, 0.3, 0.8);
        for (let m = 0; m < 9; m++) { const [x, y] = Q(e, (m + 0.5) / 9, v), k = 0.6 + v * 0.7, h = 34 * k * ramp(grow * 1.3 - r * 0.05 - RND[m][0] * 0.2, 0, 1), sq = ramp(sow * 1.4 - RND[m + r * 9][1] * 0.4, 0, 1), c = e < 0 ? LAMP : WHITE; mote(x, lerp(y - 60, y + 2, sq), 2.2 * k, c, sq > 0.01 ? 0.95 : 0); glow(x, y + 2, 9 * k, 6 * k, c, 0.4 * sq); if (h > 2) { const sw = Math.sin(now * 1.3 + x * 0.05) * 3; path(curve(x, y, x, y - h * 0.6, x + sw, y - h, 6)); ink(LEAF, 0.95, 1.2 * k); for (let q = 0; q < 4; q++) for (const d of [-1, 1]) { ell(x + sw * (1 - q * 0.1) + d * 2 * k, y - h + q * 3.6 * k, 1.5 * k, 2.6 * k, d * 0.5); fill(`rgba(${GOLD},${cl(grow * 1.4 - 0.4)})`); } } } } }
      for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { const x = e < 0 ? -90 - n * 66 : 490 + n * 66; palm(x, gy + 4, 30 + RND[n][0] * 12); }
      { const y = lerp(182, 246, 0.5 + 0.5 * Math.sin(now * 0.4)); me(X, y, now, 1, 5); }
    },
    // 32：下面的人是蓝白的光，上面每一位对着的是佛（白光）。底下的人受苦发红，上面的光就暗下去、发颤；底下的人亮起来，上面也一起亮起来
    glad({ s, now }) {
      const gy = 214, pain = ramp(s, 0.4, 1.6) * (1 - ramp(s, 3, 5)), joy = ramp(s, 3.4, 6);
      base(gy);
      for (let n = -8; n <= 8; n++) { const x = 200 + n * 62, hy = 74 + n * n * 0.9, y = gy + 20 + (n & 1) * 12, a = 0.55 + 0.45 * joy - 0.35 * pain; high(x + Math.sin(now * 13 + n) * 1.4 * pain, hy, 5 + 2.6 * joy, a, now, n); const pts = Array.from({ length: 14 }, (_, m) => [x, lerp(y - 12, hy + 16, m / 13)]); path(pts); ink(pain > 0.4 ? RED : GOLD, 0.35 + 0.4 * Math.max(pain, joy), 1); flowing(pts, now, pain > 0.4 ? RED : '255,240,196', Math.max(pain, joy), 2, 3, 0.4, n * 0.13);
        for (const d of [-15, 0, 15]) { const px = x + d, py = y + (d ? 9 : 0); glow(px, py, 20, 20, RED, 0.6 * pain); rage(px, py, 0.7 * pain); glow(px, py, 20, 20, GOLD, 0.5 * joy); pt(px, py, 4.2, LAMP, 0.6 + 0.4 * joy, now + n + d); if (joy > 0.05 && !d) for (let m = 0; m < 6; m++) { const t = Math.PI + ((m + 0.5) / 6) * Math.PI; seg(px + Math.cos(t) * 9, py + Math.sin(t) * 9, px + Math.cos(t) * 14, py + Math.sin(t) * 14, GOLD, 0.9 * joy, 1.1); } } }
    },
    // 33：一个人全身都裹在火里。好吃的、宝石、花环、凉水一样样送到跟前，他一样也没有伸手，火还在烧；高处的光也暗着、垂着
    afire({ s, now }) {
      const gy = 236, X = 200, Y = gy - 44, f = ramp(s, 0.2, 1.4), give = ramp(s, 1.6, 4.4);
      base(gy, 0.8); high(X, 46, 6, 0.55 + 0.08 * Math.sin(now * 5), now); seg(X, 58, X, 84, WHITE, 0.3, 1);
      glow(X, Y, 130, 120, SAFF, 0.55 * f); for (let n = 0; n < 22; n++) { const t = n / 21, x = X - 48 + t * 96, top = Math.sin(t * Math.PI); flame(x, gy + 3 - 4 * top, 12, (36 + 92 * top + RND[n][0] * 18) * f, n % 2 ? SAFF : RED, 0.8, now, n); } ell(X, Y + 6, 15, 24); fill('rgba(60,14,18,0.6)'); ink(RED, 0.9 * f, 1.4); pt(X, Y + 4, 6.4, LAMP, 1, now); for (let n = 0; n < 9; n++) flame(X - 26 + n * 6.5, gy + 7, 7, 34 * f, n % 2 ? RED : SAFF, 0.75, now, n + 30);
      const slide = (e) => e * (1 - give) * 90; { const x = 74 + slide(-1), y = gy + 10; bowl(x, y, 2.3, 1, FOOD); pt(x - 28, y, 4.4, LAMP, 0.9, now); jewel(x + 32, y, 9, AQUA, 1); } { const x = 326 + slide(1), y = gy + 12; for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU; bloom(x - 24 + Math.cos(t) * 13, y - 14 + Math.sin(t) * 12, 3.6, m % 2 ? PINK : GOLD, 1, m); } jar(x + 8, y + 2, 34, 1); pt(x + 34, y - 4, 4.4, LAMP, 0.9, now + 3); }
      for (const x of [-190, -60, 470, 600]) { bowl(x, gy + 12, 1.6, 1, FOOD); pt(x + 24, gy + 10, 4, LAMP, 0.8, now + x); }
    },
    // 34–35：他把自己压到最低，平平地伏在地上，成群的人从他头上一个个踩过去，高处的光很欢喜。再看那些人：一个个里面都透出和高处一样的白光
    servant({ s, now, p, B }) {
      const see = p.see, gy = 226, low = B.p.see ? 1 : ramp(s, 0.8, 4.4);
      base(gy); high(200, 56, 7 + 1.5 * low, 0.75 + 0.25 * low, now);
      const bx = 200, by = gy + 2; ell(bx, by - 2 - 34 * (1 - low), lerp(13, 88, low), lerp(38, 8, low)); fill('#4a3c1a'); ink(GOLD, 1, 1.8); glow(bx, by - 4 - 30 * (1 - low), lerp(50, 110, low), lerp(60, 28, low), GOLD, 0.55); pt(lerp(bx, bx - 64, low), lerp(by - 56, by - 2, low), 6, GOLD, 1, now); for (let m = 0; m < 6; m++) for (const o of [0, 5]) { ell(bx - 36 + m * 20 + o, by - 6 + o * 0.9, 2.6, 1.5); fill(`rgba(255,240,196,${0.95 * low})`); }
      const w = R - L; for (let n = 0; n < 24; n++) { const x = L + mod(n * (w / 24) + now * 17, w), d = Math.abs(x - bx), lift = d < 88 ? 15 * low * Math.min(1, (88 - d) / 20) : 0, y = gy - 13 - lift - Math.abs(Math.sin(now * 3.4 + n * 1.7)) * 5; glow(x, y, 9 + 22 * see, 9 + 26 * see, WHITE, 0.75 * see); pt(x, y, 5, LAMP, 1 - 0.6 * see, now + n); if (see > 0.02) { mote(x, y, 3.6, WHITE, see); for (let m = 0; m < 2; m++) ring(x, y, 9 + m * 6, WHITE, see * (0.85 - m * 0.35), 1); if (d < 330) seg(x, y - 16, 200 + (x - 200) * 0.12, 74, WHITE, 0.4 * see, 0.9); } }
    },
    // 36–37：一个差役（橙，拿着棍子）欺负一大群人，没有人还手：他背后是国王的宫殿和一排排长矛。换成一个弱小的人（淡紫），他背后也有靠山：一边是地狱的狱卒和火，一边是慈悲的佛菩萨
    king({ s, now, p, B }) {
      const q0 = p.weak, w = ramp(q0, 0.45, 1), gy = 224, k = 1 - ramp(q0, 0, 0.45), show = B.p.weak ? 1 : ramp(s, 1.4, 4), X = 212;
      base(gy, 0.95);
      if (k * show > 0.01) { g.globalAlpha = k * show; const px = 300; glow(px, 130, 150, 110, GOLD, 0.35); for (const [x, wd, h] of [[px, 128, 62], [px, 92, 96], [px, 54, 128]]) { g.beginPath(); g.rect(x - wd / 2, gy - h, wd, h); fill(WALL); ink(GOLD, 0.95, 1.4); for (let m = 0; m < wd / 15 - 1; m++) { g.beginPath(); g.rect(x - wd / 2 + 7 + m * 15, gy - h + 10, 6, 13); fill(`rgba(${GOLD},0.75)`); } seg(x - wd / 2 - 5, gy - h, x + wd / 2 + 5, gy - h, GOLD, 1, 2.6); } pt(px, gy - 142, 7, ORA, 1, now); seg(px, gy - 150, px, gy - 174, GOLD, 1, 1.6); g.beginPath(); g.moveTo(px - 24, gy - 170); g.quadraticCurveTo(px, gy - 192, px + 24, gy - 170); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.3);
        for (let n = 0; n < 26; n++) { const x = 238 + n * 22; seg(x, gy + 6, x, gy - 46, LAMP, 0.95, 1.3); path([[x - 3.4, gy - 45], [x, gy - 56], [x + 3.4, gy - 45]]); g.closePath(); fill(`rgba(${LAMP},1)`); mote(x, gy - 4, 4.2, ORA, 1); } g.globalAlpha = 1; }
      if (w > 0.01) { for (let n = 0; n < 12; n++) { const x = 262 + n * 46; flame(x + 16, gy + 6, 13, (50 + RND[n][0] * 26) * w, n % 2 ? SAFF : RED, 0.9 * w, now, n); fiend(x, gy - 30 - (n % 2) * 20, 13 * w, w, now, n); } glow(380, gy - 10, 160, 60, RED, 0.45 * w); for (let n = 0; n < 9; n++) high(236 + n * 44, 78 + (n % 2) * 20, 6, w, now, n); seg(X, gy - 20, 262, gy - 44, RED, 0.8 * w, 1.4); seg(X, gy - 22, 238, 96, WHITE, 0.8 * w, 1.4); }
      for (let n = 0; n < 30; n++) { const a = RND[n + 620], x = 152 - (n % 15) * 37 - a[0] * 14, y = gy + 2 + Math.floor(n / 15) * 22 + a[1] * 9; if (w > 0.5 && n % 15 < 4) continue; pt(x - 3 * Math.max(0, Math.sin(now * 3)) * k, y, 4, LAMP, 0.9 - 0.6 * w, now + n); }
      if (w > 0.4) { const q = ramp(w, 0.4, 1); glow(118, gy - 4, 38, 38, GOLD, 0.45 * q); path(curve(124, gy - 8, 164, gy - 42, X - 12, gy - 12, 14)); ink(GOLD, 0.9 * q, 1.6); me(118, gy - 4 + 5 * q, now, q, 5.6); bowl(150, gy + 6, 1.6, 1, GOLD); }
      glow(X, gy - 10, 26, 26, w > 0.5 ? VIO : ORA, 0.5); mix(X, gy - 10, 6 - 1.8 * w, ORA, VIO, w, 1, now); club(X - 6, gy - 16, Math.PI + 0.55 - 0.35 * Math.max(0, Math.sin(now * 4)), 42, ORA, k); if (k > 0.3) for (let m = 0; m < 3; m++) seg(X - 52 - m * 7, gy - 22 + m * 11, X - 62 - m * 7, gy - 24 + m * 13, ORA, 0.8 * k, 1.2);
    },
    // 38：能忍耐的人还在一生接一生的路上走，路边就已经开花：花、满碗、灯，天上一只大轮宝转着，是转轮王的轮子，远处是亮着的宫殿
    wheel({ s, now }) {
      const gy = 222, go = ramp(s, 0.2, 5.6), X = lerp(40, 200, go), X0 = 200, r = 46 * ramp(s, 1.6, 4), wy = 92;
      base(gy); glow(X0, wy, 140, 110, GOLD, 0.5 * ramp(s, 1.6, 4));
      if (r > 4) { const c = X0, a = now * 0.35; ring(c, wy, r, GOLD, 1, 3); ring(c, wy, r - 6, GOLD, 0.8, 1.2); ring(c, wy, r * 0.24, GOLD, 1, 2); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + a; seg(c + Math.cos(t) * r * 0.24, wy + Math.sin(t) * r * 0.24, c + Math.cos(t) * (r - 6), wy + Math.sin(t) * (r - 6), GOLD, 1, 3.4); } ell(c, wy, 6, 6); fill(`rgba(${GOLD},1)`); lotus(c, wy + r + 24, 1.2, GOLD, '#3b3014'); }
      for (const e of [-1, 1]) for (const [d, wd, h] of [[132, 56, 34], [132, 34, 54], [250, 60, 38], [380, 56, 34], [380, 34, 52]]) { const x = X0 + e * d; g.beginPath(); g.rect(x - wd / 2, gy - h, wd, h); fill(WALL); ink(GOLD, 0.8, 1.1); seg(x - wd / 2 - 4, gy - h, x + wd / 2 + 4, gy - h, GOLD, 0.95, 1.8); for (let m = 0; m < wd / 14 - 1; m++) { g.beginPath(); g.rect(x - wd / 2 + 6 + m * 14, gy - h + 7, 4, 8); fill(`rgba(${GOLD},0.85)`); } }
      seg(L, gy + 26, R, gy + 26, GOLD, 0.6, 1.1); for (let n = 0; n < 42; n++) { const x = L + n * 30 + RND[n][0] * 12, front = n % 2, y = front ? gy + 46 : gy + 15, q = ramp(X + 40 - x, 0, 60) * (x < X + 40 ? 1 : 0) + (x > X0 + 40 ? ramp(s, 4.6, 6.6) : 0), v = cl(q); if (v <= 0.01 || Math.abs(x - X) < 26) continue; seg(x, y, x, y - 13 * v, LEAF, 0.95 * v, 1.3); bloom(x, y - 15 * v, 4.4 * v, [PINK, AQUA, GOLD][n % 3], v, n); }
      glow(X, gy + 14, 46, 46, GOLD, 0.55); for (let m = 0; m < 2; m++) ring(X, gy + 14, 13 + m * 7, GOLD, 0.8 - m * 0.35, 1.2); me(X, gy + 14, now, 1, 6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
