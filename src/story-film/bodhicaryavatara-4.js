// 《入菩萨行论》第 4 品（守住菩提心，不松懈）的画面。没有情节，从头到尾是他对自己说的话：前一半算账（许了愿不做 = 骗了请来的客人；
// 佛来过又走了；乌龟和木轭；一瞬间的恶和地狱的火），后一半认出敌人住在自己心里（一个大圆 = 他的心，里面坐着几团红），然后开战。
// 光的说法和前三品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，菩提心 = 金色的宝石，如来 = 高处没有样子的白光，菩萨 = 小金光，
// 众生 = 蓝白，阎魔的差役 = 带尖刺的红光，做过的恶事 = 带刺的小红团，平常的敌人 = 淡紫，天神 = 白。
// 这一品新加的：烦恼（贪爱、憎恨、糊涂）= 没有手脚、没有刺的圆红团（颂里说它们「没有手，没有脚」）；他的心 = 一个金线的大圆。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '牢牢地拿定了菩提心', set: 'hold', dur: 7, p: {} },
  { at: '那还拖延什么呢', set: 'weigh', dur: 7.5, p: {} },
  { at: '欺骗了所有这些', set: 'promise', dur: 7, p: {} },
  { at: '变成饿鬼', set: 'ghost', dur: 7, p: {} },
  { at: '最重的一种', set: 'links', dur: 7, p: { drop: 1 } },
  { at: '荡来荡去', set: 'swing', dur: 7, p: {} },
  { at: '掉到更深的地方', set: 'swing', dur: 7, p: { fall: 1 } },
  { at: '来过又走了', set: 'passing', dur: 7.5, p: {} },
  { at: '生而为人', set: 'chance', dur: 7.5, p: {} },
  { at: '昏头昏脑', set: 'pit', dur: 7, p: {} },
  { at: '带孔的木轭', set: 'turtle', dur: 7.5, p: {} },
  { at: '待上一劫', set: 'aeon', dur: 7.5, p: {} },
  { at: '差役来催逼', set: 'yama', dur: 7, p: { come: 1 } },
  { at: '后悔的火', set: 'yama', dur: 7, p: { come: 1, burn: 1 } },
  { at: '是谁待在我的里面', set: 'ledge', dur: 7.5, p: {} },
  { at: '没有手，没有脚', set: 'heart', dur: 7.5, p: {} },
  { at: '所有的天神和人', set: 'meru', dur: 7, p: { foes: 1 } },
  { at: '须弥山', set: 'meru', dur: 7, p: { foes: 1, hurl: 1 } },
  { at: '没有尽头', set: 'long', dur: 7.5, p: {} },
  { at: '越伺候', set: 'serve', dur: 7.5, p: {} },
  { at: '监牢的看守', set: 'jail', dur: 7, p: {} },
  { at: '箭伤、矛伤', set: 'battle', dur: 7.5, p: {} },
  { at: '渔夫', set: 'toil', dur: 7.5, p: {} },
  { at: '十个方向', set: 'war', dur: 7, p: { vow: 1 } },
  { at: '只有一种烦恼他不除', set: 'war', dur: 7.5, p: { vow: 1, fight: 1 } },
  { at: '攒足了力量再打回来', set: 'exile', dur: 7.5, p: {} },
  { at: '用智慧的眼光一看', set: 'out', dur: 7.5, p: {} },
  { at: '不在各种感官里', set: 'where', dur: 8, p: {} },
  { at: '不听医生的嘱咐', set: 'cure', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { links: { drop: 0 }, swing: { fall: 0 }, yama: { come: 0, burn: 0 }, meru: { foes: 0, hurl: 0 }, war: { vow: 0, fight: 0 } });

const RND = (() => { const r = seeded(457); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(829), out = []; for (let t = 0; t < 9000 && out.length < 120; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 28)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 他心里的几团烦恼坐在哪（相对圆心） */
const SEATS = [[-56, -20], [54, -28], [-34, 44], [46, 40], [0, -62]];

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, jar, palm, path, rage, ring, sea, seg, shout, sky, water } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, knot, bloom } = tools(K);
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  const bz = (x0, y0, cx, cy, x1, y1, t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  /** 寂天：一点小金光，脚下一小片地 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 烦恼：一团没有手脚的红 */
  const blob = (x, y, r, a = 1) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.3, r * 2.3, RED, 0.4 * a); ell(x, y, r, r * 0.86); fill(`rgba(58,18,26,${cl(a)})`); ink(RED, 0.95 * a, 1.2); g.beginPath(); g.ellipse(x, y, r * 0.55, r * 0.45, 0, Math.PI * 1.1, Math.PI * 1.8); ink(RED, 0.55 * a, 0.7); };
  /** 阎魔的差役：不画样子，一团带尖刺的红光（和第 2 品一样） */
  const fiend = (x, y, r, a, now, n) => { if (a <= 0.01) return; glow(x, y, r * 2.6, r * 2.6, RED, 0.5 * a); const pts = []; for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.5 + n, q = m % 2 ? r * 0.62 : r * (1.15 + 0.14 * Math.sin(now * 4 + m + n)); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q]); } path(pts); g.closePath(); fill(`rgba(46,12,18,${cl(a)})`); ink(RED, a, 1.1); mote(x, y, r * 0.3, RED, a); };
  /** 往上的台阶（菩萨的学处、阶位）：第 i 级的左边在 sx(i)，面在 sy(i + 1)，脚在 base */
  const stairs = (sx, sy, n, base) => { const P = [[sx(0), base]]; for (let i = 0; i < n; i++) P.push([sx(i), sy(i + 1)], [sx(i + 1), sy(i + 1)]); P.push([R, sy(n)], [R, base]); path(P); g.closePath(); fill(WALL); path(P.slice(0, 2 * n + 1)); ink(PALE, 0.8, 1.1); for (let i = 0; i < n; i++) { seg(sx(i + 1) + 6, sy(i) + 4, R, sy(i) + 4, PALE, 0.09, 0.6); for (let m = 1; m < 3; m++) seg(sx(i) + 2, sy(i + 1) + m * 6, sx(i + 1), sy(i + 1) + m * 6, PALE, 0.16, 0.5); } };
  /** 他的心：一个金线的大圆 */
  const mind = (X, Y, r, now) => { glow(X, Y, r * 1.4, r * 1.4, GOLD, 0.16); ell(X, Y, r, r); fill('#0b1124'); ink(GOLD, 0.9, 1.5); ring(X, Y, r - 4, GOLD, 0.35, 0.7); for (let n = 0; n < 28; n++) { const t = (n / 28) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 3), Y + Math.sin(t) * (r + 3), X + Math.cos(t) * (r + 7), Y + Math.sin(t) * (r + 7), GOLD, 0.4, 0.8); } };
  /** 坐垫：烦恼在他心里「住得安安稳稳」 */
  const cushion = (x, y, a = 1) => { ell(x, y + 8, 12, 3.4); fill('#22345c'); ink(PALE, 0.8 * a, 0.8); g.beginPath(); g.ellipse(x, y + 8, 8, 2, 0, 0, Math.PI); ink(PALE, 0.4 * a, 0.6); };
  /** 床：脚在 (x, y)，床头在左 */
  const bed = (x, y, w, c, a = 1) => { seg(x - w / 2, y - 12, x + w / 2, y - 12, c, a, 1.8); seg(x - w / 2, y - 15, x + w / 2, y - 15, c, 0.5 * a, 0.7); for (const e of [-1, 1]) seg(x + e * (w / 2 - 4), y - 12, x + e * (w / 2 - 4), y, c, a, 1.6); seg(x - w / 2, y - 12, x - w / 2, y - 30, c, a, 1.8); seg(x + w / 2, y - 12, x + w / 2, y - 20, c, a, 1.6); ell(x - w / 2 + 13, y - 18, 9, 3); fill('#22345c'); ink(c, 0.8 * a, 0.8); };
  /** 矛：从 (x, y) 朝 t 方向伸出去 len */
  const spear = (x, y, t, len, c, a = 1) => { const ex = x + Math.cos(t) * len, ey = y + Math.sin(t) * len; seg(x, y, ex, ey, c, 0.9 * a, 1.1); path([[ex + Math.cos(t) * 5, ey + Math.sin(t) * 5], [ex + Math.cos(t + 2.4) * 3, ey + Math.sin(t + 2.4) * 3], [ex + Math.cos(t - 2.4) * 3, ey + Math.sin(t - 2.4) * 3]]); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 一小座有墙的城：墙脚中点在 (x, y) */
  const fort = (x, y, w, h, c, now) => { for (const [dx, k] of [[-w * 0.22, 0.5], [w * 0.2, 0.62], [0, 0.42]]) hut(x + dx, y - h + 4, k, c, now + dx); g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(WALL); ink(PALE, 0.85, 1.1); for (let q = -w / 2; q < w / 2 - 3; q += 8) { g.beginPath(); g.rect(x + q, y - h - 4, 4.4, 4); fill(WALL); ink(PALE, 0.7, 0.7); } for (let m = 1; m < h / 6; m++) seg(x - w / 2 + 2, y - h + m * 6, x + w / 2 - 2, y - h + m * 6, PALE, 0.16, 0.5); g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x - 7, y - 12); g.arc(x, y - 12, 7, Math.PI, TAU); g.lineTo(x + 7, y); fill('#060a16'); ink(GOLD, 0.8, 1); };

  return {
    // 0：他捧着那颗宝石（菩提心），一级一级往上走；走过的台阶亮成金色，一级也不落
    hold({ s, now }) {
      const sx = (i) => 122 + i * 27, sy = (i) => 226 - i * 19, f = ramp(s, 0.8, 5.2) * 2, i0 = Math.min(1, Math.floor(f)), t = ease(f - i0);
      sky(1); hills(224, L, 150, 0.5); ground(226); stairs(sx, sy, 18, 226);
      for (const i of [5, 7, 9, 11, 13, 15]) { const x = sx(i) + 13, y = sy(i + 1) - 17; high(x, y, 3.4, 0.7, now, i); jewel(x, y + 1, 3.4, GOLD, 0.7); }
      for (let n = 0; n < 22; n++) pt(78 - n * 23 + RND[n][0] * 10, 236 + RND[n][1] * 24, 2.7, LAMP, 0.8, now + n);
      const X = lerp(sx(i0) + 13, sx(i0 + 1) + 13, t), Y = lerp(sy(i0 + 1) - 9, sy(i0 + 2) - 9, t) - Math.sin(Math.PI * t) * 9, jy = Y - 23;
      for (let i = 0; i <= i0 + (t > 0.97 ? 1 : 0); i++) { seg(sx(i), sy(i + 1), sx(i + 1), sy(i + 1), GOLD, 0.95, 2); glow(sx(i) + 13, sy(i + 1), 18, 6, GOLD, 0.4); }
      { const P = [[X, Y + 7]]; for (let i = i0 + 2; i < 16; i++) P.push([sx(i) + 13, sy(i + 1) - 2]); dash([3, 4], () => { path(P); ink(GOLD, 0.6, 1); }); }
      glow(X, jy, 26, 26, GOLD, 0.55); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU + now * 0.1, r = 16 + 2.5 * Math.sin(now * 2 + n); seg(X + Math.cos(a) * 12, jy + Math.sin(a) * 12, X + Math.cos(a) * r, jy + Math.sin(a) * r, GOLD, 0.6, 0.9); }
      jewel(X, jy, 8, GOLD, 1); seg(X - 4, Y - 6, X - 7, jy + 4, GOLD, 0.95, 1.3); seg(X + 4, Y - 6, X + 7, jy + 4, GOLD, 0.95, 1.3);
      ell(X, Y + 9, 12, 2.6); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(X, Y, 4.4, GOLD, 1, now);
    },
    // 1：左下一个普通人站在岔路口，做还是不做，拿不定；中间那颗宝石，高处的佛、他们的孩子一位一位看过，他自己也看过，虚线成了实的，前面只剩一条直路
    weigh({ s, now }) {
      const k = ramp(s, 0.6, 3.6), mine = ramp(s, 3.2, 4.6), go = ramp(s, 4.4, 6.2), X = 200, Y = 212, jx = 200, jy = 138;
      sky(1); hills(222, L, R, 0.5); ground(224);
      for (let n = -6; n <= 6; n++) { const hx = 200 + n * 62, hy = 36 + n * n * 1.5, a = ramp(k * 1.7 - Math.abs(n) * 0.12, 0, 0.5); thread(hx, hy + 8, jx, jy - 16, a, WHITE, 0.5, 0.8, -8); high(hx, hy, 4.2, 1, now, n); }
      for (let n = -6; n <= 5; n++) { const x = 231 + n * 62, y = 76 + (n + 0.5) ** 2 * 1.3, a = ramp(k * 1.7 - Math.abs(n + 0.5) * 0.12 - 0.15, 0, 0.5); thread(x, y + 4, jx, jy - 14, a, GOLD, 0.4, 0.7, -4); pt(x, y, 2.7, GOLD, 0.92, now + n); }
      glow(jx, jy, 22 + 30 * k, 22 + 30 * k, GOLD, 0.2 + 0.45 * k);
      for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.08, r = 30 + 4 * Math.sin(now * 2 + n); seg(jx + Math.cos(a) * 22, jy + Math.sin(a) * 22, jx + Math.cos(a) * r, jy + Math.sin(a) * r, GOLD, 0.7 * mine, 1); }
      dash(k > 0.7 ? [] : [3, 3], () => jewel(jx, jy, 16, GOLD, 0.45 + 0.55 * k)); seg(jx - 8, jy - 17, jx - 4, jy - 6, GOLD, 0.6 * k, 0.6); seg(jx + 8, jy - 17, jx + 4, jy - 6, GOLD, 0.6 * k, 0.6); seg(jx - 4, jy - 6, jx, jy + 14, GOLD, 0.5 * k, 0.6); seg(jx + 4, jy - 6, jx, jy + 14, GOLD, 0.5 * k, 0.6);
      thread(X, Y - 8, jx, jy + 18, mine * 1.2, GOLD, 0.8, 1.1, 0);
      // 岔路口：一时冲动答应的事，回头再想
      for (const fx of [62, -230, 610]) { const t = mod(now * 0.3, 2), e = t < 1 ? -1 : 1, q = Math.sin(Math.PI * mod(t, 1)); dash([3, 4], () => { for (const d of [-1, 1]) { path(curve(fx, 238, fx + d * 8, 214, fx + d * 40, 198, 12)); ink(PALE, 0.7, 1); } }); pt(fx + e * 22 * q, 240 - 24 * q, 3, LAMP, 0.9, now); ell(fx, 249, 12, 2.6); fill('#1a2747'); ink(PALE, 0.5, 0.7); }
      // 他前面只有一条直路
      seg(X + 14, Y + 8, X + 14 + 130 * go, Y + 8, GOLD, 0.9 * go, 1.6); seg(X + 14, Y + 12, X + 14 + 130 * go, Y + 12, GOLD, 0.4 * go, 0.8);
      me(X, Y, now);
    },
    // 2：上一品请来的客人都坐好了，他许的诺是一根根虚线，伸到每只碗上；碗一直是空的，客人饿得发红
    promise({ s, now }) {
      const k = ramp(s, 0.5, 2.8), wait = ramp(s, 2.8, 5.8), X = 200, Y = 172;
      sky(1); hills(180, L, R, 0.5); ground(182);
      seg(L, 236, R, 236, GOLD, 0.8, 1.2); seg(L, 251, R, 251, GOLD, 0.6, 1); for (let x = L + 6; x < R; x += 22) seg(x, 236, x - 3, 251, GOLD, 0.18, 0.6);
      for (let n = 0; n < 50; n++) {
        const x = L + 16 + n * 25, gy = 222 + (n % 2) * 4, d = Math.abs(x - X);
        if (d > 16 && d < 215) dash([2.5, 3.5], () => thread(X, Y - 2, x, 240, k * 1.5 - d / 420, GOLD, 0.7 * (1 - 0.5 * wait), 0.9, 8 + d * 0.2));
        bowl(x, 243, 0.95, 0, GOLD);
        if (d < 16) continue;
        glow(x, gy, 10, 10, RED, 0.55 * wait); pt(x, gy, 2.9, LAMP, 0.92 - 0.4 * wait, now + n);
      }
      shout(X, Y, 1 - 0.85 * wait, 70); me(X, Y, now);
    },
    // 3：一个人把一小碗东西递出去，想了想又收回来；他的光空成一个红圈，脚下的地干裂了（饿鬼）
    ghost({ s, now }) {
      const out = ramp(s, 0.5, 1.8), back = ramp(s, 2.3, 3.5), turn = ramp(s, 3.7, 5.8), q = out * (1 - back), gx = 176, gy = 200 + 8 * turn, px = 290, py = 206;
      sky(0.9); hills(212, L, R, 0.45); ground(214);
      hut(64, 216, 0.85, ORA, now); jar(118, 216, 20); jar(134, 216, 14); bale(102, 216, 15, 11); palm(22, 216, 40); hut(-200, 218, 0.8, ORA, now + 1); palm(-110, 218, 36); hut(560, 218, 0.8, ORA, now + 2); palm(470, 218, 38); palm(-330, 218, 34); palm(700, 218, 36);
      // 地裂
      for (let n = 0; n < 16; n++) { const a = RND[n + 30], x = gx + (a[0] - 0.5) * 110, y = 220 + a[1] * 34, d = 5 + a[2] * 7; path([[x, y], [x + d, y + 3], [x + d * 0.6, y + 8], [x + d * 1.7, y + 11]]); ink(RED, 0.6 * turn, 0.8); }
      // 等着的那个人
      glow(px, py, 11, 11, RED, 0.5); pt(px, py, 3.2, LAMP, 0.75, now + 2); bowl(px - 16, py + 9, 1.3, 0, GOLD);
      thread(px - 4, py - 3, lerp(gx + 16, px - 30, q) + 6, 198, out * (1 - back), LAMP, 0.5, 0.7, 5);
      // 那一小碗
      { const bx = lerp(gx + 14, px - 32, q), by = 201 - Math.sin(Math.PI * q) * 7 + 8 * turn; bowl(bx, by, 1.3, 1 - 0.9 * turn, FOOD); thread(gx + 3, gy - 2, bx - 4, by - 1, 1, LAMP, 0.6 * (1 - turn), 0.8, 3); }
      // 给的人 → 饿鬼
      pt(gx, gy, 4, LAMP, 0.95 * (1 - turn), now); glow(gx, gy, 20 * turn, 20 * turn, RED, 0.5 * turn); ring(gx, gy, 6.5, RED, turn, 1.4); dash([2, 2.5], () => ring(gx, gy, 11 + 1.5 * Math.sin(now * 2), RED, 0.6 * turn, 0.9)); rage(gx, gy, 0.5 * turn);
    },
    // 4：他头上那颗宝石，有金线连着地上、空中的每一个众生；宝石一掉，线从他这头一根根灭掉，众生身上的金圈全没了
    links({ now, p }) {
      const d = p.drop, X = 200, Y = 186, jy0 = Y - 34, jy = lerp(jy0, 206, d), jx = X + 30 * d;
      sky(1); hills(208, L, R, 0.5); ground(210);
      const tie = (x, y, n, r) => { const pts = curve(X, jy0, (X + x) / 2, Math.min(jy0, y) - 30 + (n % 3) * 9, x, y - r - 2, 20); dash([2, 4], () => { path(pts); ink(PALE, 0.32 * d, 0.6); }); const rest = pts.slice(Math.min(19, Math.floor(d * 1.15 * 21))); if (d < 0.86) { path(rest); ink(GOLD, 0.5, 0.8); flowing(pts, now, '255,240,196', 1 - cl(d * 3), 1.2, 2, 0.25, n * 0.13); } glow(x, y, 9, 9, RED, 0.4 * d); pt(x, y, r, LAMP, 0.95 - 0.45 * d, now + n); ring(x, y, r + 3, GOLD, 0.8 * (1 - cl(d * 1.3)), 0.9); };
      for (let n = 0; n < 18; n += 2) { const a = RND[n + 60]; tie(L + 30 + n * 70 + a[0] * 30, 30 + a[1] * 90 + Math.sin(now * 0.7 + n) * 2, n, 2.2); } // 住在虚空里的
      FIELD.forEach(([x, u], n) => { const y = lerp(220, 262, u), r = lerp(2, 3.2, u); if (Math.hypot(x - X, (y - 214) * 2) < 34) return; if (Math.abs(x - X) < 236 && n % 2) tie(x, y, n, r); else { glow(x, y, 9, 9, RED, 0.4 * d); pt(x, y, r, LAMP, 0.95 - 0.45 * d, now + n); ring(x, y, r + 3, GOLD, 0.8 * (1 - cl(d * 1.3)), 0.9); } });
      glow(X, jy0, 40 * (1 - d), 40 * (1 - d), GOLD, 0.6 * (1 - d)); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.1; seg(X + Math.cos(a) * 18, jy0 + Math.sin(a) * 18, X + Math.cos(a) * 25, jy0 + Math.sin(a) * 25, GOLD, 0.7 * (1 - cl(d * 2)), 0.9); }
      at(jx, jy, d * 2.2, () => { dash(d > 0.6 ? [2.5, 2.5] : [], () => jewel(0, 0, 13, d > 0.6 ? PALE : GOLD, 1 - 0.35 * d)); seg(-13, -5, 13, -5, d > 0.6 ? PALE : GOLD, 0.6, 0.7); seg(-3, -12, 2, 0, PALE, 0.9 * ramp(d, 0.7, 1), 1); seg(2, 0, -2, 10, PALE, 0.9 * ramp(d, 0.7, 1), 1); });
      me(X, Y, now, 1 - 0.45 * d, 4.4 - d);
    },
    // 5–6：上面的宝石把他拉上去，下面的恶事把他拉下来，身后一长串上上下下；台阶就在旁边，总够不着。后来他不使劲了，一层一层往下掉
    swing({ now, p }) {
      const f = p.fall, X = 176, w = now * 1.15, yo = 150 + 46 * Math.sin(w), up = Math.max(0, -Math.cos(w)), dn = Math.max(0, Math.cos(w)), sx = (i) => 262 + i * 24, sy = (i) => 112 - i * 16;
      const WAY = [[X, yo], [X - 26, 253], [X + 26, 287], [X - 26, 321]], q = f * 3, i0 = Math.min(2, Math.floor(q)), t = cl(q - i0), hx = lerp(WAY[i0][0], WAY[i0 + 1][0], ease(t)), hy = lerp(WAY[i0][1], WAY[i0 + 1][1], t * t);
      g.save(); g.translate(0, -118 * f);
      sky(1); hills(230, L, 240, 0.5); ground(232); stairs(sx, sy, 12, 232);
      for (let n = 1; n < 9; n++) seg(262, 100 + n * 15, 270, 102 + n * 15, PALE, 0.25, 0.6);
      for (const i of [1, 4, 7]) { glow(sx(i) + 12, sy(i + 1), 16, 5, GOLD, 0.3); seg(sx(i), sy(i + 1), sx(i + 1), sy(i + 1), GOLD, 0.6, 1.4); }
      // 往下的洞
      if (f > 0.01) { g.globalAlpha = cl(f * 1.6); g.fillStyle = '#05070e'; g.fillRect(X - 62, 232, 124, 600); seg(X - 62, 232, X - 62, 800, PALE, 0.6, 1); seg(X + 62, 232, X + 62, 800, PALE, 0.6, 1); glow(X, 436, 120, 80, RED, 0.6);
        [262, 296, 330, 364, 398, 432].forEach((y, n) => { const x0 = n % 2 ? X + 62 - 72 : X - 62; g.beginPath(); g.rect(x0, y, 72, 7); fill(LAND); ink(PALE, n > 2 ? 0.45 : 0.85, 1); for (let m = 1; m < 7; m++) seg(x0 + m * 10, y + 7, x0 + m * 10 - 3, y + 12, PALE, 0.25, 0.6); }); g.globalAlpha = 1; }
      // 身后一长串上上下下
      { const P = []; for (let x = X; x >= L; x -= 6) P.push([x, 150 + 46 * Math.sin(w - (X - x) * 0.055)]); path(P); ink(PALE, 0.5 * (1 - f), 1); }
      dash([3, 4], () => seg(X + 8, yo - 4, 262, 96, PALE, 0.45 * (1 - f), 0.8));
      // 上面：菩提心；下面：堕罪
      { const a = (0.3 + 0.65 * up) * (1 - f); seg(X, 66, hx, hy - 6, GOLD, a, 1.1); glow(X, 54, 26, 26, GOLD, 0.5 * (1 - 0.6 * f)); jewel(X, 54, 9, GOLD, 1 - 0.5 * f); }
      { const a = lerp(0.3 + 0.65 * dn, 0.9, f), by = lerp(222, 470, f); seg(hx, hy + 6, lerp(X, hx, f), by, RED, a, 1.1); for (let n = 0; n < 4; n++) knot(X - 21 + n * 14, 224 - (n % 2) * 5, 4.6, 1 - f, now, n); }
      glow(hx, hy, 18, 18, RED, 0.5 * f + 0.35 * dn * (1 - f)); glow(hx, hy, 18, 18, GOLD, 0.4 * up * (1 - f));
      pt(hx, hy, 4.4, GOLD, 1 - 0.3 * f, now);
      g.restore();
    },
    // 7：一位又一位佛从天上过去，光线落到谁身上，谁就好了；只有他缩在自己那层过错底下，线落不进去
    passing({ s, now }) {
      const X = 200, Y = 206, W = R - L, BX = Array.from({ length: 8 }, (_, n) => [L + mod(now * 26 + n * 155, W), 50 + 9 * Math.sin(n * 2.1)]);
      sky(1); hills(212, L, R, 0.5); ground(214);
      for (let n = 0; n < 30; n++) {
        const a = RND[n + 100], x = L + 20 + n * 41 + a[0] * 20, y = 226 + a[1] * 30, ok = ramp(s, 0.4 + a[2] * 3, 1.4 + a[2] * 3);
        if (Math.abs(x - X) < 34) continue;
        for (const [bx, by] of BX) { const d = Math.abs(bx - x); if (d < 70) { path(curve(bx, by + 8, (bx + x) / 2, (by + y) / 2 - 12, x, y - 5, 12)); ink(GOLD, 0.55 * (1 - d / 70), 0.8); } }
        glow(x, y, 10, 10, RED, 0.5 * (1 - ok)); pt(x, y, 2.9, LAMP, 0.5 + 0.45 * ok, now + n); ring(x, y, 6, GOLD, 0.75 * ok, 0.9);
      }
      for (const [bx, by] of BX) { const d = Math.abs(bx - X); if (d < 80) { const a = 1 - d / 80; path(curve(bx, by + 8, (bx + X) / 2, (by + Y) / 2 - 20, X, Y - 21, 12)); ink(GOLD, 0.6 * a, 0.9); for (const e of [-1, 1]) seg(X, Y - 21, X + e * 6, Y - 26, GOLD, 0.8 * a, 0.9); } }
      BX.forEach(([bx, by], n) => { const a = cl(Math.min(bx - L, R - bx) / 60); for (let o = 1; o < 4; o++) seg(bx - 8 - o * 9, by, bx - 13 - o * 9, by, WHITE, 0.4 * a, 0.8); high(bx, by, 4.2, a, now, n); });
      // 他自己的过错：罩在头上的一层
      g.beginPath(); g.arc(X, Y + 9, 28, Math.PI, TAU); g.closePath(); fill('#080c18'); ink(RED, 0.9, 1.3);
      for (let n = 0; n < 6; n++) { const t = Math.PI + ((n + 0.5) / 6) * Math.PI; knot(X + Math.cos(t) * 28, Y + 9 + Math.sin(t) * 28, 3.4, 1, now, n); }
      ell(X, Y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.5, 0.8); pt(X, Y, 3.6, GOLD, 0.7, now);
    },
    // 8：四样东西各是一个大圈（如来出世、信心、人身、能行善），四个圈刚好叠在一起的只有中间一小块，他就站在那里；圈还在慢慢走开，那一小块越来越窄
    chance({ s, now }) {
      const k = ramp(s, 0.4, 3), dr = ramp(s, 3.6, 7.2), X = 200, Y = 156, rr = 66, d0 = lerp(128, 54, k) + 9 * dr, C = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([e, f]) => [X + e * d0 * 0.72, Y + f * d0 * 0.62, e, f]);
      sky(1); hills(264, L, R, 0.4); ground(266);
      C.forEach(([cx, cy], n) => { ell(cx, cy, rr, rr); fill('rgba(34,52,92,0.28)'); ink(n ? PALE : WHITE, 0.85, 1.1); ring(cx, cy, rr - 3, PALE, 0.25, 0.6); for (let m = 0; m < 36; m++) { const t = (m / 36) * TAU + now * 0.05 * (n % 2 ? 1 : -1); seg(cx + Math.cos(t) * (rr + 2), cy + Math.sin(t) * (rr + 2), cx + Math.cos(t) * (rr + (m % 3 ? 4 : 7)), cy + Math.sin(t) * (rr + (m % 3 ? 4 : 7)), n ? PALE : WHITE, 0.5, 0.7); } });
      g.save(); for (const [cx, cy] of C) { g.beginPath(); g.arc(cx, cy, rr, 0, TAU); g.clip(); } g.fillStyle = `rgba(${GOLD},0.5)`; g.fillRect(X - 80, Y - 80, 160, 160); glow(X, Y, 50, 50, '255,240,196', 0.9); g.restore();
      C.forEach(([cx, cy, e, f], n) => {
        const x = cx + e * 24, y = cy + f * 22;
        if (n === 0) high(x, y, 4, 1, now, 1); // 如来出现在世上
        else if (n === 1) { pt(x, y + 4, 3.2, LAMP, 0.95, now); seg(x - 3, y - 3, x, y - 12, GOLD, 0.95, 1.2); seg(x + 3, y - 3, x, y - 12, GOLD, 0.95, 1.2); glow(x, y - 2, 12, 12, GOLD, 0.35); } // 信心：合掌
        else if (n === 2) { pt(x, y, 3.6, LAMP, 0.95, now); ring(x, y, 9, LAMP, 0.8, 1); ell(x, y + 12, 12, 2.6); ink(LAMP, 0.5, 0.7); } // 人身
        else { pt(x - 9, y, 3.2, LAMP, 0.95, now); bowl(x + 3, y + 1, 0.9, 1, GOLD); pt(x + 16, y + 2, 2.6, LAMP, 0.7, now + 1); } // 有条件行善：递出去的一碗
      });
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.3 + n / 4, 1); ring(X, Y, 4 + t * 16, GOLD, 0.5 * k * (1 - t), 0.8); }
      pt(X, Y, 3.6, GOLD, 1, now);
    },
    // 9：他掉在一个深坑底，头上转着圈（昏了），脚边的恶事越堆越多；坑口连同上面的人间越来越远，缩成一小点
    pit({ s, now }) {
      const k = ramp(s, 0.5, 6), X = 200, top = lerp(84, 26, k), mw = lerp(44, 8, k), by = 232, Y = 204, z = 1 - 0.55 * k;
      sky(1);
      hut(X - 96 * z - 30, top, 0.6 * z, ORA, now); hut(X + 100 * z + 30, top, 0.55 * z, ORA, now + 1); for (let n = 0; n < 14; n++) { const x = X + (n - 6.5) * 46 * z + (n < 7 ? -mw - 6 : mw + 6); pt(x, top - 6 * z, 2.4 * z, LAMP, 0.9, now + n); }
      g.fillStyle = '#0b1020'; g.fillRect(L, top, R - L, 700); seg(L, top, X - mw, top, PALE, 0.8, 1.1); seg(X + mw, top, R, top, PALE, 0.8, 1.1);
      for (let n = 1; n < 9; n++) { const y = top + n * n * 3.2; seg(L, y, X - 92, y, PALE, 0.12, 0.6); seg(X + 92, y, R, y, PALE, 0.12, 0.6); }
      const P = [[X - mw, top], [X - 78, by + 10], [X + 78, by + 10], [X + mw, top]]; path(P); g.closePath(); fill('#04060c');
      path([[X - mw + 1, top], [X + mw - 1, top], [X + 34, by], [X - 34, by]]); g.closePath(); { const q = g.createLinearGradient(0, top, 0, by); q.addColorStop(0, `rgba(${LAMP},${0.3 * (1 - 0.8 * k)})`); q.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = q; g.fill(); }
      seg(P[0][0], P[0][1], P[1][0], P[1][1], PALE, 0.7, 1.1); seg(P[3][0], P[3][1], P[2][0], P[2][1], PALE, 0.7, 1.1);
      for (let n = 1; n < 9; n++) { const u = n / 9, y = lerp(top, by, u), xl = lerp(X - mw, X - 78, u), xr = lerp(X + mw, X + 78, u); seg(xl, y, xl + 9, y + 2, PALE, 0.3, 0.6); seg(xr, y, xr - 9, y + 2, PALE, 0.3, 0.6); }
      glow(X, by - 8, 100, 46, RED, 0.25 + 0.3 * k);
      for (let n = 0; n < 22; n++) { const a = RND[n + 140], q = ramp(k * 1.25 - n * 0.045, 0, 0.12); if (q <= 0.01) continue; const x = X + (a[0] - 0.5) * 124; if (Math.abs(x - X) < 13 && n > 4) continue; knot(x, by - 3 - a[1] * 12 - (n > 12 ? 9 : 0), 4.4 * q, 1, now, n); }
      const hx = X + 3 * Math.sin(now * 1.7);
      glow(hx, Y, 16, 16, RED, 0.45); for (let m = 0; m < 3; m++) { const t = now * 2.6 + (m * TAU) / 3; g.beginPath(); g.ellipse(hx, Y - 11, 10, 3.4, 0, t, t + 1.2); ink(LAMP, 0.85, 1.1); }
      pt(hx, Y, 3.8, GOLD, 0.75, now);
    },
    // 10：大海上漂着一块带孔的木轭；一只乌龟从水下浮上来，脖子刚好穿进那个孔
    turtle({ s, now }) {
      const up = ramp(s, 1.2, 4.6), top = 150, yx = 206 + 5 * Math.sin(now * 0.5), wy = sea(yx, 2, 0.1, top), yy = wy + 1 + Math.sin(now * 1.3) * 0.8, tx = yx - 26, ty = lerp(wy + 52, wy + 9, up), hy = lerp(ty - 4, yy - 22, up);
      sky(1); water(0, 2, 0.1, top);
      g.save(); g.translate(yx, wy + 6); g.scale(1.4, 1.4); g.translate(-yx, -wy - 6);
      // 龟壳
      at(tx, ty, -0.06, () => { g.beginPath(); g.ellipse(0, 0, 28, 15, 0, Math.PI, TAU); g.closePath(); fill('#1c2c33'); ink(LEAF, 0.95, 1.3); g.beginPath(); g.ellipse(0, 0, 21, 10, 0, Math.PI, TAU); ink(LEAF, 0.55, 0.8); for (const x of [-14, -5, 5, 14]) seg(x, -1, x * 0.8, -9.5 + Math.abs(x) * 0.12, LEAF, 0.5, 0.7); for (const x of [-24, -17, 17, 24]) seg(x, -1, x * 0.93, -5, LEAF, 0.5, 0.7); ell(-22, 3, 9, 3.4, 0.5); fill('#1c2c33'); ink(LEAF, 0.8, 0.9); ell(15, 4, 8, 3, -0.4); fill('#1c2c33'); ink(LEAF, 0.8, 0.9); });
      // 轭的后半边
      const bar = (e) => { g.beginPath(); g.roundRect(e < 0 ? yx - 46 : yx + 9, yy - 3, 37, 6.4, 3); fill('#3b3014'); ink(GOLD, 0.95, 1.1); seg(yx + e * 34, yy - 5, yx + e * 34, yy + 9, GOLD, 0.9, 1.3); seg(yx + e * 26, yy - 5, yx + e * 26, yy + 9, GOLD, 0.9, 1.3); seg(yx + e * 14, yy - 0.4, yx + e * 42, yy - 0.4, GOLD, 0.35, 0.5); };
      g.beginPath(); g.ellipse(yx, yy, 10.5, 5, 0, Math.PI, TAU); ink(GOLD, 0.95, 3.4); g.beginPath(); g.ellipse(yx, yy, 10.5, 5, 0, Math.PI, TAU); ink('59,48,20', 1, 1.6);
      // 脖子和头
      { const N = curve(tx + 22, ty - 5, yx + 2, ty - 8, yx, hy, 14); path(N); ink(LEAF, 1, 6.4); path(N); ink('28,44,51', 1, 4.2); for (let m = 3; m < 13; m += 2) seg(N[m][0] - 2, N[m][1], N[m][0] + 2, N[m][1] - 0.6, LEAF, 0.5, 0.6); at(yx, hy, -0.35, () => { ell(1, -2, 6.4, 4.4); fill('#1c2c33'); ink(LEAF, 1, 1.2); seg(3, -0.6, 7, -0.2, LEAF, 0.7, 0.7); }); }
      bar(-1); bar(1); g.beginPath(); g.ellipse(yx, yy, 10.5, 5, 0, 0, Math.PI); ink(GOLD, 0.95, 3.4); g.beginPath(); g.ellipse(yx, yy, 10.5, 5, 0, 0, Math.PI); ink('59,48,20', 1, 1.6);
      glow(yx, yy - 10, 34 * up, 26 * up, GOLD, 0.3 * ramp(up, 0.8, 1));
      g.restore(); water(3, 5, 0.1, top);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ell(tx + 4, wy + 12, 20 + t * 34, 3 + t * 5); ink(LAMP, 0.5 * up * (1 - t), 0.8); }
    },
    // 11：上面那层地上，一件恶事只闪了一下（一瞬间）；它牵着他掉进下面一整片火里。火里他又生出新的恶事，一团团冒出来；右上还堆着从前积下的一大堆，每一件都垂着线等着
    aeon({ s, now }) {
      const deed = ramp(s, 0.3, 1), fall = ramp(s, 1, 2.6), burn = ramp(s, 1.8, 4), more = ramp(s, 3.8, 6.6), gy = 104, X = 200, Y = lerp(gy - 10, 212, fall * fall), dx = X - 44;
      sky(0.8);
      for (let n = 0; n < 9; n++) { const a = RND[n + 180]; const x = L + 60 + n * 130 + a[0] * 40; if ((x < 262 || x > 380) && Math.abs(x - X) > 60) pt(x, gy - 7, 2.4, LAMP, 0.8, now + n); }
      hut(84, gy, 0.5, ORA, now); palm(120, gy, 26); hut(-180, gy, 0.5, ORA, now + 1); hut(640, gy, 0.5, ORA, now + 2);
      g.fillStyle = '#080a14'; g.fillRect(L, gy, R - L, 700); seg(L, gy, X - 24, gy, PALE, 0.8, 1.1); seg(X + 24, gy, R, gy, PALE, 0.8, 1.1); for (let n = 1; n < 4; n++) { seg(L, gy + n * n * 2.4, X - 26, gy + n * n * 2.4, PALE, 0.16, 0.6); seg(X + 26, gy + n * n * 2.4, R, gy + n * n * 2.4, PALE, 0.16, 0.6); }
      glow(X, 250, 620 * burn, 110 * burn, RED, 0.38 * burn);
      for (let x = L + 8, n = 0; x < R; x += 19, n++) { const a = RND[n + 200]; flame(x, 262 + a[1] * 6, 9, (34 + a[0] * 38) * burn, RED, burn, now, n); if (n % 2) flame(x + 6, 264, 5, (16 + a[2] * 18) * burn, SAFF, burn, now, n + 3); }
      // 从前积下的一大堆
      for (let n = 0; n < 17; n++) { const a = RND[n + 260], row = n < 7 ? 0 : n < 12 ? 1 : n < 15 ? 2 : 3, x = 278 + (n - [0, 7, 12, 15][row]) * 13 + row * 6.5 + a[0] * 3, y = gy - 5 - row * 8; if (row === 0) dash([2, 3], () => seg(x, gy + 1, x, gy + 22 + a[1] * 22, RED, 0.5, 0.7)); knot(x, y, 4.3, 0.95, now, n); }
      // 那一瞬间的恶
      for (let n = 0; n < 2; n++) ring(dx, gy - 8, 5 + 22 * ramp(s, 0.3 + n * 0.2, 1.5 + n * 0.2), RED, 0.9 * deed * (1 - ramp(s, 0.6 + n * 0.2, 1.7 + n * 0.2)), 1.1);
      knot(dx, gy - 8, 4.6 * deed, 1, now, 2);
      if (fall > 0.01) { path(curve(dx, gy - 4, X - 6, gy + 6, X, Y - 6, 14)); ink(RED, 0.8, 1); }
      // 火里又生出来的
      for (let m = 0; m < 6; m++) { const q = ramp(more * 1.4 - m * 0.14, 0, 0.5), t = Math.PI * (1.12 + m * 0.152), x = X + Math.cos(t) * 46 * q, y = Y + Math.sin(t) * 38 * q; if (q <= 0.01) continue; seg(X, Y, x, y, RED, 0.7 * q, 0.9); knot(x, y, 4.2 * q, 1, now, m + 5); }
      glow(X, Y, 16, 16, RED, 0.6 * burn); ring(X, Y, 8.5, RED, 0.9 * burn, 1.1); pt(X, Y, 4, GOLD, 1 - 0.3 * burn, now);
    },
    // 12–13：他消沉地缩在地上，阎魔的差役从两边围上来催；然后四周烧起大火烧他的身，他自己心里还有一小团火在烧（后悔）
    yama({ now, p }) {
      const c = p.come, b = p.burn, X = 200, Y = 204;
      sky(0.5); hills(212, L, R, 0.35); ground(214);
      glow(X, 236, 640 * b, 90 * b, RED, 0.34 * b);
      for (let x = L + 10, n = 0; x < R; x += 21, n++) { const a = RND[n + 300], d = Math.abs(x - X); if (d < 22) continue; flame(x, 224 + a[1] * 34, 9, (26 + a[0] * 34) * b * (d < 60 ? 1.25 : 1), RED, b, now, n); }
      [[150, 196], [252, 198], [116, 226], [286, 228], [58, 204], [344, 206], [-60, 214], [462, 214], [-190, 204], [590, 206], [-320, 216], [716, 214]].forEach(([tx, ty], n) => {
        const e = tx < X ? -1 : 1, x = lerp(tx + e * (230 + (n % 3) * 40), tx, c), y = ty + Math.sin(now * 2 + n) * 1.5;
        if (n < 4) { const pts = curve(x - e * 7, y - 2, (x + X) / 2, Math.min(y, Y) - 22, X + e * 5, Y - 2, 14); path(pts); ink(RED, 0.75 * ramp(c, 0.7, 1), 1); flowing(pts, now, RED, ramp(c, 0.7, 1), 1.4, 2, 0.6, n * 0.2); }
        seg(x + e * 9, y + 9, x + e * 9, y - 17, RED, 0.9, 1.3); path([[x + e * 9, y - 22], [x + e * 6.4, y - 16], [x + e * 11.6, y - 16]]); g.closePath(); fill(`rgba(${RED},0.95)`);
        fiend(x, y, 6.4, 1, now, n);
      });
      // 他：缩着，头上一道垂下来的弧；悲伤一滴滴落下
      ring(X, Y, 15, RED, 0.9 * b, 1.3); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; flame(X + Math.cos(t) * 16, Y + Math.sin(t) * 16 + 3, 3, 9 * b, RED, b, now, n); }
      g.beginPath(); g.arc(X, Y + 1, 10, Math.PI * 1.08, Math.PI * 1.92); ink(PALE, 0.75 * (1 - b), 1.1);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); mote(X - 5 + n * 5, Y + 6 + t * 10, 1.1, LAMP, 0.8 * c * (1 - b) * (1 - t)); }
      ell(X, Y + 11, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.5, 0.8); pt(X, Y + 2, 3.6, GOLD, 0.72, now);
      flame(X, Y + 5, 3.2, 13 * b, SAFF, b, now, 5); flame(X, Y + 5, 1.6, 7 * b, '255,232,170', b, now, 6);
    },
    // 14：他好不容易走上一块高地（有屋有树），却像被咒语绕住了；一根红线从他自己里面伸出去，把他往崖下的火那边拉
    ledge({ s, now }) {
      const climb = ramp(s, 0.3, 2), pull = ramp(s, 2.4, 6), py = 124, ex = 236, X = lerp(132, 176, climb) + 50 * pull, Y = py - 10;
      sky(0.9);
      glow(336, 268, 150, 70, RED, 0.45); for (let x = 262, n = 0; x < R; x += 20, n++) { const a = RND[n + 340]; flame(x, 270 + a[1] * 6, 9, 30 + a[0] * 30, RED, 1, now, n); }
      const P = [[L, py], [ex, py], [ex + 9, py + 34], [ex + 2, py + 74], [ex + 13, py + 120], [ex + 6, 400], [L, 400]]; path(P); g.closePath(); fill(LAND); path(P.slice(0, 6)); ink(PALE, 0.8, 1.1);
      for (let n = 1; n < 6; n++) seg(L, py + n * n * 2.6, ex - 4, py + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); for (let n = 0; n < 9; n++) seg(ex - 2, py + 14 + n * 15, ex - 12, py + 17 + n * 15, PALE, 0.3, 0.6);
      hut(44, py, 0.62, ORA, now); palm(86, py, 34); palm(6, py, 28, 0.55); hut(-150, py, 0.7, ORA, now + 1); palm(-80, py, 36); hut(-330, py, 0.65, ORA, now + 2); palm(-250, py, 32);
      for (const [x, n] of [[66, 0], [22, 1], [-110, 2], [-190, 3]]) pt(x, py - 7, 2.6, LAMP, 0.85, now + n);
      dash([3, 4], () => { path(curve(L, py + 150, -40, py + 20, 120, py + 1, 20)); ink(GOLD, 0.45, 0.9); seg(120, py + 1, X - 8, py + 1, GOLD, 0.45, 0.9); });
      // 里面伸出去的线
      { const pts = curve(X, Y, ex + 26, py - 14, ex + 40, py + 60, 12).concat(curve(ex + 40, py + 60, ex + 52, py + 104, 318, 262, 10)); path(part(pts, pull * 1.5)); ink(RED, 0.9, 1.2); flowing(pts, now, RED, cl(pull * 1.5), 1.6, 4, 0.5); }
      // 咒语：绕着他转的虚线
      for (let m = 0; m < 3; m++) dash([3, 3], () => { const t = now * (1.2 + m * 0.3) * (m % 2 ? -1 : 1); g.beginPath(); g.ellipse(X, Y - 1, 13 + m * 4.5, 8 + m * 3, 0.3 * m, t, t + 4.4); ink(VIO, 0.85 * ramp(s, 1.6, 2.8), 1); });
      ell(X, Y + 10, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6, 0.8); ring(X, Y, 8.4, GOLD, 0.9, 1.1); pt(X, Y, 3.6, GOLD, 0.85, now); blob(X + 2, Y + 1, 2.6 + 0.5 * Math.sin(now * 3), ramp(s, 2, 3));
    },
    // 15：这个大圆是他的心。里面一团团红的各占一个坐垫，坐得安安稳稳：没有手，没有脚；中间他的金光却被它们一根根线拴着
    heart({ s, now }) {
      const X = 200, Y = 150, hx = X, hy = Y + 6, bind = ramp(s, 3.2, 5.4);
      sky(1); hills(262, L, R, 0.4); ground(264);
      dash([3, 4], () => { seg(48, 236, X - 92, Y + 34, GOLD, 0.45, 0.8); seg(48, 236, X - 40, Y + 90, GOLD, 0.45, 0.8); }); ell(48, 247, 13, 3); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(48, 238, 3.8, GOLD, 1, now); ring(48, 238, 7.5, GOLD, 0.7, 0.8);
      mind(X, Y, 98, now);
      SEATS.forEach(([dx, dy], n) => {
        const a = ramp(s, 0.5 + n * 0.5, 1.3 + n * 0.5), x = X + dx, y = Y + dy, pts = curve(x, y, (x + hx) / 2, (y + hy) / 2 - 8, hx, hy, 14);
        cushion(x, y, a); path(part(pts, bind * 1.3 - n * 0.05)); ink(RED, 0.85, 1.1); flowing(pts, now, RED, ramp(bind, 0.7, 1), 1.6, 2, 0.55, n * 0.17);
        blob(x, y - 1 + Math.sin(now * 0.9 + n) * 0.6, 9 * a, a);
      });
      dash([2.5, 2.5], () => ring(hx, hy, 10, RED, bind, 1.4)); glow(hx, hy, 16, 16, RED, 0.35 * bind);
      pt(hx, hy, 4.6, GOLD, 1 - 0.25 * bind, now);
    },
    // 16–17：天神（白）和人（蓝白）举着矛把他围住，也没能把他推进右边那道火沟；然后他里面那一小团红只一甩，他就飞进了火里。连那座大山的影子沉进去也化掉了
    meru({ now, p }) {
      const f = p.foes, t = p.hurl, X0 = 138, Y0 = 196, gy = 212, px = 246, fl = ramp(t, 0.2, 0.75), [hx, hy] = bz(X0, Y0, 200, 60, 270, 246, fl), ma = ramp(t, 0, 0.25) * (1 - 0.35 * ramp(t, 0.45, 1)), sink = 40 * ramp(t, 0.3, 1);
      sky(0.85); hills(gy - 2, L, px - 26, 0.45);
      g.fillStyle = '#06070f'; g.fillRect(px, gy, R - px, 700); glow(px + 190, 262, 330, 76, RED, 0.45);
      // 须弥山：只是一个影子
      if (ma > 0.01) { g.save(); g.beginPath(); g.rect(px, -400, R - px, 400 + 262); g.clip(); g.globalAlpha = ma; at(330, 262 + sink, 0, () => { const M = [[-70, 0], [-52, -34], [-40, -30], [-24, -84], [-14, -76], [0, -138], [12, -96], [22, -104], [40, -40], [52, -46], [70, 0]]; path(M); g.closePath(); fill('rgba(34,52,92,0.75)'); dash([5, 3], () => { path(M); ink(PALE, 0.95, 1.3); }); for (const [x0, y0, x1, y1] of [[0, -138, -8, -60], [0, -138, 9, -52], [-24, -84, -30, -20], [22, -104, 30, -30], [-52, -34, -54, -8], [52, -46, 56, -10]]) seg(x0, y0, x1, y1, PALE, 0.4, 0.7); path([[-9, -112], [-3, -118], [2, -111], [8, -116]]); ink(WHITE, 0.8, 0.9); }); g.globalAlpha = 1; g.restore(); }
      for (let x = px + 12, n = 0; x < R; x += 19, n++) { const a = RND[n + 380]; flame(x, 268 + a[1] * 6, 9, 34 + a[0] * 34 + 14 * t, RED, 1, now, n); if (n % 2) flame(x + 5, 270, 5, 18 + a[2] * 14, SAFF, 1, now, n + 2); }
      g.fillStyle = LAND; g.fillRect(L, gy, px - L, 700); seg(L, gy, px, gy, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, gy + n * n * 2.6, px - n * 1.5, gy + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); path([[px, gy], [px - 5, gy + 30], [px + 2, gy + 60], [px - 4, 320]]); ink(PALE, 0.7, 1.1);
      // 围上来的天神和人
      for (let n = 0; n < 16; n++) { const god = n < 7, a = god ? Math.PI * (1.08 + n * 0.14) : Math.PI * (0.16 + (n - 7) * 0.1) + (n > 11 ? Math.PI * 0.02 : 0), r = lerp(god ? 230 : 250, god ? 62 + (n % 2) * 12 : 58 + (n % 2) * 16, f), x = X0 + Math.cos(a) * r * 1.12, y = Y0 + Math.sin(a) * r * (god ? 0.9 : 0.42) + (god ? 0 : 6), al = 1 - ramp(t, 0, 0.5), aim = Math.atan2(Y0 - y, X0 - x), push = 2 * Math.sin(now * 3 + n);
        if (al <= 0.01) continue; spear(x + Math.cos(aim) * (6 + push), y + Math.sin(aim) * (6 + push), aim, 20, god ? WHITE : LAMP, al); rage(x, y, 0.55 * al); if (god) glow(x, y, 14, 14, WHITE, 0.3 * al); pt(x, y, god ? 3.4 : 3.1, god ? WHITE : LAMP, 0.95 * al, now + n); }
      // 他里面的那一团，和它甩出去的弧
      if (t > 0.01) { const pts = curve(X0, Y0, 200, 60, 270, 246, 24); path(part(pts, fl)); ink(RED, 0.75, 1.1); blob(X0 + 12, Y0 - 3, 6.5 * ramp(t, 0, 0.2), 1); }
      ell(X0, Y0 + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6, 0.8);
      ring(X0, Y0, 12 + 1.5 * Math.sin(now * 1.4), GOLD, 0.6 * f * (1 - ramp(t, 0, 0.3)), 0.9);
      glow(hx, hy, 18, 18, RED, 0.6 * fl); ring(hx, hy, 8, RED, 0.9 * ramp(fl, 0.8, 1), 1.1); pt(hx, hy, 4.4, GOLD, 1 - 0.3 * fl, now);
    },
    // 18：平常的敌人，命是一小段一小段的，有头有尾（淡紫，走到头只剩一圈）；烦恼的那一条红线，往左往右都走不到头
    long({ s, now }) {
      const X = 200, e = ramp(s, 2.6, 6), yl = 178, W = R - L;
      sky(1); hills(226, L, R, 0.4); ground(228);
      [[92, 206, 70, 0], [168, 316, 98, 1], [60, 168, 126, 2], [-260, -120, 84, 9], [-140, -20, 112, 9], [470, 590, 76, 9], [540, 700, 120, 9], [-380, -290, 128, 9], [660, 790, 96, 9]].forEach(([x0, x1, y, n]) => {
        const a = n > 3 ? 1 : ramp(s, 0.3 + n * 0.7, 1.7 + n * 0.7), hx = lerp(x0, x1, a);
        seg(x0, y, hx, y, VIO, 0.9, 1.5); seg(x0, y - 6, x0, y + 6, VIO, 0.95, 1.5);
        if (a >= 0.999) { seg(x1, y - 6, x1, y + 6, VIO, 0.95, 1.5); ring(x1 + 9, y, 4, VIO, 0.8, 1.1); } else pt(hx, y, 3.4, VIO, 0.95, now + n);
      });
      const xa = X - e * 640, xb = X + e * 640;
      if (e > 0.005) { seg(xa, yl, xb, yl, RED, 0.25, 6); seg(xa, yl, xb, yl, RED, 0.95, 2); seg(xa, yl + 5, xb, yl + 5, RED, 0.4, 0.7);
        for (let m = 0; m < 10; m++) { const x = L + mod(now * 22 + m * (W / 10), W); if (x > xa + 8 && x < xb - 8 && Math.abs(x - X) > 16) blob(x, yl - 1, 5.6, 1); } }
      blob(X, yl - 1, 7.5, ramp(s, 2.2, 2.9));
      seg(X, yl + 8, X, 198, RED, 0.6 * ramp(s, 2.4, 3.2), 0.9);
      me(X, 206, now);
    },
    // 19：他左右各递出一碗。左边淡紫的敌人收下，变成橙色的朋友，回他一根金线；右边那团烦恼越喂越大，回过来的是一下下红的
    serve({ s, now }) {
      const a = ramp(s, 0.5, 2), l = ramp(s, 1.8, 3.8), r = ramp(s, 2.4, 6.2), X = 200, Y = 200, ex = 78, kx = 318, ky = 198 - 9 * r;
      sky(1); hills(212, L, R, 0.45); ground(214);
      hut(-150, 216, 0.75, ORA, now); palm(-70, 216, 38); hut(560, 216, 0.75, ORA, now + 1); palm(480, 216, 36); palm(-300, 216, 34); palm(700, 216, 36);
      // 左：平常的敌人
      rage(ex, 198, 0.75 * (1 - l)); { const pts = curve(ex + 4, 194, (ex + X) / 2, 150, X - 5, Y - 5, 18); path(part(pts, l * 1.3)); ink(GOLD, 0.8, 1.1); flowing(pts, now, '255,240,196', l, 1.5, 3, 0.35); }
      mix(ex, 198, 4.4, VIO, ORA, l, 0.97, now); ring(ex, 198, 8.5, GOLD, 0.8 * l, 0.9);
      bowl(lerp(X - 16, ex + 18, a), 205 - Math.sin(Math.PI * a) * 8, 0.95, 1, GOLD);
      // 右：烦恼
      { const pts = curve(kx - 6 - 10 * r, ky, (kx + X) / 2, 150 - 10 * r, X + 5, Y - 5, 18); path(part(pts, r * 1.6)); ink(RED, 0.85, 1.2 + r); flowing(pts, now, RED, cl(r * 1.6), 1.8 + r, 4, 0.6); }
      [[0, 0], [0.45, 1], [0.8, 2]].forEach(([t0, n]) => { const q = n ? ramp(r, t0 - 0.35, t0) : a; if (q > 0.01) bowl(lerp(X + 16, kx - 24 - n * 3 + (n === 2 ? 14 : 0), q), (n === 2 ? 216 : 207 + n * 4) - Math.sin(Math.PI * q) * 8, 0.95, q < 0.99 ? 1 : 0, GOLD); });
      blob(kx, ky, 7 + 15 * r, 1); for (let n = 0; n < 4; n++) { const t = mod(now * 0.6 + n / 4, 1); ring(kx, ky, (7 + 15 * r) * (1 + t * 0.7), RED, 0.5 * r * (1 - t), 0.9); }
      glow(X, Y, 20, 20, RED, 0.55 * ramp(r, 0.3, 1)); rage(X, Y, 0.55 * ramp(r, 0.5, 1));
      me(X, Y, now);
    },
    // 20：一长排牢房，栅栏后面关着蓝白的众生；中间那一间的栅栏落下来，关的是他。门口来回走的看守，是那几团红，带着棍子和钥匙
    jail({ s, now }) {
      const drop = ramp(s, 0.5, 2.6), gd = ramp(s, 2, 4.8), top = 96, by = 226, X = 200;
      sky(0.8); ground(by);
      g.fillStyle = WALL; g.fillRect(L, top, R - L, by - top); seg(L, top, R, top, PALE, 0.9, 1.2); for (let x = L + 4; x < R; x += 14) { g.beginPath(); g.rect(x, top - 5, 7, 5); fill(WALL); ink(PALE, 0.6, 0.7); }
      for (let y = top + 9, m = 0; y < by; y += 9, m++) { seg(L, y, R, y, PALE, 0.1, 0.5); for (let x = L + (m % 2) * 11; x < R; x += 22) seg(x, y, x, y + 9, PALE, 0.07, 0.5); }
      for (let n = -10; n <= 10; n++) { if (!n) continue; const x = X + n * 60 + (n > 0 ? 8 : -8); g.beginPath(); g.rect(x - 13, 138, 26, 46); fill('#060a16'); ink(PALE, 0.8, 1); pt(x + (RND[n + 420][0] - 0.5) * 8, 168, 2.8, LAMP, 0.6, now + n); for (let q = -8; q <= 8; q += 5.4) seg(x + q, 138, x + q, 184, PALE, 0.85, 1.1); seg(x - 13, 160, x + 13, 160, PALE, 0.6, 0.9); }
      g.beginPath(); g.moveTo(X - 36, by); g.lineTo(X - 36, 140); g.arc(X, 140, 36, Math.PI, TAU); g.lineTo(X + 36, by); g.closePath(); fill('#05080f'); ink(GOLD, 0.8, 1.2);
      ell(X, 211, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.5, 0.8); glow(X, 201, 22, 22, GOLD, 0.25); pt(X, 201, 4.2, GOLD, 0.9, now);
      { const yb = lerp(108, by, drop); g.save(); g.beginPath(); g.moveTo(X - 36, by); g.lineTo(X - 36, 140); g.arc(X, 140, 36, Math.PI, TAU); g.lineTo(X + 36, by); g.closePath(); g.clip(); for (let q = -30; q <= 30; q += 10) seg(X + q, yb - 130, X + q, yb, RED, 0.9, 1.5); for (const o of [36, 78]) seg(X - 36, yb - o, X + 36, yb - o, RED, 0.8, 1.3); for (let q = -30; q <= 30; q += 10) { path([[X + q - 2.4, yb - 5], [X + q, yb], [X + q + 2.4, yb - 5]]); ink(RED, 0.9, 1); } g.restore(); }
      // 看守
      [[-1, 0], [1, 1], [-1, 2], [1, 3]].forEach(([e, n]) => { const x0 = n < 2 ? X + e * 66 : X + e * 250, x = lerp(x0 + e * 190, x0, gd) + Math.sin(now * 0.7 + n * 2) * 9 * gd, y = 216; seg(x + e * 11, y + 10, x + e * 11, y - 20, RED, 0.95, 1.5); blob(x, y, 8, 1); ring(x - e * 9, y + 5, 3, GOLD, 0.95, 1); seg(x - e * 9, y + 8, x - e * 9, y + 14, GOLD, 0.95, 1); seg(x - e * 9, y + 12, x - e * 6.6, y + 12, GOLD, 0.95, 0.9); seg(x - e * 9, y + 14, x - e * 6.6, y + 14, GOLD, 0.95, 0.9); });
    },
    // 21：两军对阵。左边的战士身上插着箭还在往前压，一步不退；后来箭伤成了他们身上发亮的金纹（伤疤当装饰）
    battle({ s, now }) {
      const adv = ramp(s, 0.4, 5.4), sc = ramp(s, 4.4, 6.6), ROW = [192, 213, 237];
      sky(0.9); hills(176, L, R, 0.45); ground(178);
      const flag = (x, c, e) => { seg(x, 196, x, 118, c, 0.9, 1.4); const q = Math.sin(now * 3 + x) * 2; path([[x, 119], [x + e * 26, 126 + q], [x, 134]]); g.closePath(); fill(`rgba(${c},0.3)`); ink(c, 0.9, 1); };
      flag(34 + 40 * adv, LAMP, 1); flag(-150 + 40 * adv, LAMP, 1); flag(366 + 16 * adv, VIO, -1); flag(570 + 16 * adv, VIO, -1);
      // 对面（淡紫）：往后退，倒下的只剩一圈
      for (let n = 0; n < 33; n++) { const a = RND[n + 460], col = n % 11, x = 258 + col * 46 + a[0] * 30 + 16 * adv, y = ROW[Math.floor(n / 11)] + a[1] * 13, dead = n % 4 === 1 ? ramp(adv, 0.25 + a[2] * 0.5, 0.45 + a[2] * 0.5) : 0; spear(x - 5, y + 5, Math.PI + 1.15, 24, VIO, 0.9 * (1 - dead)); pt(x, y + 4 * dead, 3.4, VIO, 0.95 * (1 - dead), now + n); ring(x, y + 4 * dead, 4.4, VIO, 0.75 * dead, 1.1); }
      // 飞着的箭
      for (let n = 0; n < 9; n++) { const t = mod(now * 0.55 + n / 9, 1), x0 = 330 + (n % 3) * 30, x1 = 96 + 40 * adv + (n % 4) * 16, h = 60 + (n % 3) * 18, x = lerp(x0, x1, t), y = 190 - Math.sin(Math.PI * t) * h + (n % 2) * 10, sl = Math.atan2(-Math.cos(Math.PI * t) * h * Math.PI, x1 - x0), al = (1 - sc) * Math.sin(Math.PI * t) ** 0.5; seg(x, y, x - Math.cos(sl) * 15, y - Math.sin(sl) * 15, LAMP, 0.95 * al, 1.2); if (al > 0.05) { path([[x + Math.cos(sl) * 5, y + Math.sin(sl) * 5], [x + Math.cos(sl + 2.5) * 3.4, y + Math.sin(sl + 2.5) * 3.4], [x + Math.cos(sl - 2.5) * 3.4, y + Math.sin(sl - 2.5) * 3.4]]); g.closePath(); fill(`rgba(${LAMP},${cl(al)})`); } seg(x - Math.cos(sl) * 13, y - Math.sin(sl) * 13, x - Math.cos(sl + 0.4) * 17, y - Math.sin(sl + 0.4) * 17, LAMP, 0.8 * al, 0.9); seg(x - Math.cos(sl) * 13, y - Math.sin(sl) * 13, x - Math.cos(sl - 0.4) * 17, y - Math.sin(sl - 0.4) * 17, LAMP, 0.8 * al, 0.9); }
      // 这一边（蓝白）：身上插着箭（红），照样往前；后来箭伤成了金纹
      for (let n = 0; n < 33; n++) { const a = RND[n + 500], col = n % 11, x = 160 - col * 46 - a[0] * 30 + 40 * adv, y = ROW[Math.floor(n / 11)] + a[1] * 13, hit = col < 4 ? ramp(s, 0.3 + col * 0.3 + a[2] * 0.6, 0.8 + col * 0.3 + a[2] * 0.6) : 0;
        spear(x + 5, y + 5, -1.15, 26, LAMP, 0.95);
        for (let m = 0; m < (n % 3 ? 1 : 2); m++) { const t = -0.55 - m * 0.75, ax = x + Math.cos(t) * 3, ay = y + Math.sin(t) * 3, bx = ax + Math.cos(t) * 15, by = ay + Math.sin(t) * 15; seg(ax, ay, bx, by, RED, hit * (1 - sc), 1.4); for (const e of [-0.45, 0.45]) seg(bx, by, bx + Math.cos(t + e) * 5, by + Math.sin(t + e) * 5, RED, 0.9 * hit * (1 - sc), 1); seg(x - 4 + m * 5, y - 4 + m, x + m * 5, y + 4 - m, GOLD, hit * sc, 1.5); }
        glow(x, y, 12, 12, RED, 0.55 * hit * (1 - sc)); glow(x, y, 13, 13, GOLD, 0.5 * hit * sc); pt(x, y, 3.6, LAMP, 0.95, now + n); ring(x, y, 7.4, GOLD, 0.9 * hit * sc, 1.1); for (let m = 0; m < 3; m++) seg(x - 10 - m * 5, y + 8, x - 14 - m * 5, y + 8, LAMP, 0.4 * adv * (1 - adv) * 4, 0.7);
      }
    },
    // 22：左边冷水上，渔夫在小船里撒网，冷风一道道刮；右边大太阳底下，农夫扶着犁一垄一垄地走
    toil({ s, now }) {
      const go = ramp(s, 0.5, 6.5), wl = 204;
      sky(1);
      { const x = 318, y = 60; glow(x, y, 110, 110, GOLD, 0.42); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + now * 0.05, r = (n % 2 ? 30 : 42) + 3 * Math.sin(now * 1.6 + n); seg(x + Math.cos(t) * 19, y + Math.sin(t) * 19, x + Math.cos(t) * r, y + Math.sin(t) * r, '255,226,158', 0.85, 1.1); } ell(x, y, 15, 15); fill('rgba(255,226,158,1)'); ink(GOLD, 1, 1.2); }
      hills(wl - 2, 170, R, 0.5); ground(wl + 2);
      // 田：一垄一垄
      for (let n = 0; n < 7; n++) { const y = 214 + n * 9; path(curve(178 + n * 3, y, 420, y + 3 + n, R, y + 2 + n * 2, 16)); ink(PALE, 0.5 - n * 0.04, 0.9); }
      for (let x = 196, n = 0; x < R; x += 46, n++) for (const o of [-4, 0, 4]) { const pts = []; for (let m = 0; m <= 5; m++) pts.push([x + o + Math.sin(m * 1.3 + now * 2 + n + o) * 1.6, 208 - m * 2.8 - Math.abs(o) * 0.4]); path(pts); ink(RED, 0.5, 0.8); }
      hut(520, wl + 2, 0.6, ORA, now); palm(470, wl + 2, 34); hut(700, wl + 2, 0.6, ORA, now + 1);
      // 犁和扶犁的人
      { const x = lerp(222, 318, go), y = 232; for (let m = 0; m < 5; m++) seg(x - 6 - m * 9, y + 3, x - 11 - m * 9, y + 1 - (m % 2) * 3, PALE, 0.5, 0.9); seg(x - 2, y - 6, x + 32, y - 15, GOLD, 0.95, 1.8); seg(x - 2, y - 6, x - 13, y - 24, GOLD, 0.95, 1.6); seg(x - 17, y - 24, x - 9, y - 24, GOLD, 0.95, 1.6); path([[x - 3, y - 7], [x + 9, y + 4], [x - 1, y + 2]]); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.2); seg(x + 32, y - 18, x + 32, y - 11, GOLD, 0.9, 1.4); glow(x - 16, y - 12, 12, 12, RED, 0.45); pt(x - 16, y - 12, 3.4, LAMP, 0.95, now); }
      // 水
      { const S = curve(176, wl + 2, 158, 236, 190, 330, 16), P = [[L, wl + 2], ...S, [L, 330]]; path(P); g.closePath(); fill('#0d1a38'); path(S); ink(PALE, 0.8, 1.1); seg(L, wl + 2, 176, wl + 2, PALE, 0.8, 1.1); for (let n = 0; n < 26; n++) { const a = RND[n + 540], x = L + 10 + a[0] * 560, y = 212 + a[1] * 56, w = 9 + a[2] * 12 + Math.sin(now * 1.2 + n) * 2; if (x + w < 162) seg(x, y, x + w, y, LAMP, 0.4, 0.8); } }
      // 冷风
      for (let n = 0; n < 8; n++) { const y = 112 + (n % 4) * 22 + (n > 3 ? 9 : 0), x0 = 150 - mod(now * 30 + n * 150, 600), pts = []; for (let m = 0; m <= 16; m++) pts.push([x0 + m * 7, y + Math.sin(m * 0.5 + n) * 4]); for (let t = 0; t < 4.6; t += 0.4) pts.push([x0 - 6 + Math.cos(t + 1.6) * (7 - t * 1.3), y - 6 + Math.sin(t + 1.6) * (7 - t * 1.3)]); const al = cl((170 - x0 - 112) / 60) * cl((x0 + 112 - L) / 60); path(pts.slice(0, 17)); ink(AQUA, 0.6 * al, 0.9); path([pts[0], ...pts.slice(17)]); ink(AQUA, 0.6 * al, 0.9); }
      for (let n = 0; n < 24; n++) { const a = RND[n + 580], t = mod(now * 0.2 + a[2], 1), x = 150 - a[0] * 560 - t * 40, y = 96 + a[1] * 120 + t * 26; mote(x, y, 1.1, '226,240,255', 0.8 * Math.sin(Math.PI * t)); }
      // 船、网、渔夫
      { const x = 84, y = 236 + Math.sin(now * 1.3) * 1.2, c = Math.sin(now * 0.8) * 0.5 + 0.5; g.beginPath(); g.moveTo(x - 30, y - 7); g.quadraticCurveTo(x, y + 10, x + 30, y - 7); g.quadraticCurveTo(x, y - 1, x - 30, y - 7); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.3); for (let m = -2; m <= 2; m++) seg(x + m * 9, y - 3 + Math.abs(m), x + m * 8, y + 3 - Math.abs(m) * 1.4, GOLD, 0.4, 0.6);
        const nx = x + 44 + 4 * c, ny = y + 8; for (let m = -3; m <= 3; m++) { const t = 0.5 + m * 0.3; path(curve(x + 16, y - 16, (x + 16 + nx) / 2 + m * 3, y - 22 - 4 * c, nx + Math.cos(t) * 20, ny + Math.sin(t) * 9 - 4, 10)); ink(PALE, 0.7, 0.7); } for (const q of [0.45, 0.72, 1]) { g.beginPath(); g.ellipse(lerp(x + 16, nx, q), lerp(y - 16, ny, q) - (1 - q) * 6, 20 * q, 6 * q, 0, 0, Math.PI); ink(PALE, 0.7, 0.7); }
        glow(x + 8, y - 14, 12, 12, AQUA, 0.5); pt(x + 8, y - 14, 3.4, LAMP, 0.95, now + 3); thread(x + 10, y - 16, x + 16, y - 16, 1, LAMP, 0.7, 0.8, 1); }
      for (const [bx, n] of [[-150, 1], [-300, 2]]) { const y = 228 + n * 9; g.beginPath(); g.moveTo(bx - 22, y - 5); g.quadraticCurveTo(bx, y + 7, bx + 22, y - 5); g.quadraticCurveTo(bx, y - 1, bx - 22, y - 5); g.closePath(); fill('#3b3014'); ink(GOLD, 0.9, 1.1); pt(bx, y - 10, 2.8, LAMP, 0.9, now + n); }
    },
    // 23–24：他许过，要让十个方向的众生都从烦恼里出来（十根金线伸出去，那头的人各被一团红缠着），可他自己身上也缠着好几团。然后开战：一团团被打散，只留下一团，挑在矛尖上当兵器；他身后那面旗一直竖着，不低头
    war({ now, p }) {
      const v = p.vow, f = p.fight, X = 200, Y = 160;
      sky(1);
      for (let n = 0; n < 10; n++) {
        const t = (n / 10) * TAU - Math.PI / 2 + 0.16, cx = Math.cos(t), cy = Math.sin(t), far = 14 + 620 * v;
        seg(X + cx * 14, Y + cy * 11, X + cx * far * 1.25, Y + cy * far * 0.86, GOLD, 0.55, 0.9);
        for (const [r, m] of [[66, 0], [112, 1], [176, 2], [260, 3], [370, 4]]) { const x = X + cx * r * 1.25, y = Y + cy * r * 0.86 + (m % 2 ? 5 : -3), a = ramp(v * 1.3 - r / 900, 0.1, 0.4); pt(x, y, 2.9, LAMP, 0.9, now + n + m); blob(x + 6, y - 4, 3.6, 0.95); ring(x, y, 6, GOLD, 0.6 * a, 0.8); }
      }
      // 他自己身上的
      [[-0.5, 0], [0.9, 1], [2.3, 2], [3.5, 3], [4.7, 4]].forEach(([t, n]) => {
        const a = ramp(v, 0.5, 1), hit = n ? ramp(f * 1.5 - n * 0.12, 0, 0.5) : 0, r = 20 + 34 * hit, x = X + Math.cos(t) * r, y = Y + Math.sin(t) * r * 0.9;
        if (!n) return;
        dash([2, 2.5], () => { g.beginPath(); g.ellipse(X, Y, 13 + n, 9 + n, t, 0, TAU); ink(RED, 0.8 * a * (1 - hit), 1); });
        blob(x, y, 6 * a * (1 - 0.5 * hit), 1 - hit); dash([2, 2], () => ring(x, y, 6 + 5 * hit, RED, 0.7 * hit, 0.9));
        for (let m = 0; m < 6; m++) { const q = (m / 6) * TAU + n; seg(x + Math.cos(q) * (4 + 6 * hit), y + Math.sin(q) * (4 + 6 * hit), x + Math.cos(q) * (4 + 13 * hit), y + Math.sin(q) * (4 + 13 * hit), GOLD, 0.8 * hit, 0.9); }
      });
      // 留下的那一团：挑在矛尖上
      { const a = ramp(v, 0.5, 1), t = -0.5, x0 = X + Math.cos(t) * 20, y0 = Y + Math.sin(t) * 18, x1 = X + 44, y1 = Y - 30, x = lerp(x0, x1, f), y = lerp(y0, y1, f); seg(X + 5, Y - 4, lerp(X + 5, x1 - 5, f), lerp(Y - 4, y1 + 3, f), GOLD, 0.95 * f, 1.8); dash([2, 2.5], () => { g.beginPath(); g.ellipse(X, Y, 13, 9, t, 0, TAU); ink(RED, 0.8 * a * (1 - f), 1); }); blob(x, y, 6 * a, 1); ring(x, y, 9, GOLD, 0.9 * f, 1.2); }
      // 不低头：一面竖着的旗
      seg(X - 9, Y + 10, X - 9, Y + 10 - 50 * f, GOLD, 0.95 * f, 1.6); if (f > 0.5) { const q = Math.sin(now * 3) * 2, a = ramp(f, 0.5, 1); path([[X - 9, Y - 40], [X - 31, Y - 34 + q], [X - 9, Y - 27]]); g.closePath(); fill(`rgba(${GOLD},${0.35 * a})`); ink(GOLD, 0.95 * a, 1.1); }
      glow(X, Y, 20 + 14 * f, 20 + 14 * f, GOLD, 0.3 + 0.25 * f); ell(X, Y + 10, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(X, Y, 4.4 + 0.8 * f, GOLD, 1, now);
    },
    // 25：平常的敌人（淡紫）被赶出左边这座城，翻过山，在右边另一座城里落了脚，招来一队人，又举着矛打回来
    exile({ s, now }) {
      const o = ramp(s, 0.4, 2.4), gth = ramp(s, 2.2, 4), back = ramp(s, 4, 7), go = curve(128, 204, 216, 118, 306, 196, 24), ret = curve(300, 220, 232, 250, 158, 224, 24);
      sky(1); hills(206, 120, 320, 0.6); hills(206, -340, -60, 0.5); hills(206, 470, R, 0.5); ground(210);
      fort(74, 214, 104, 30, ORA, now); fort(336, 208, 84, 26, VIO, now + 2); palm(144, 214, 30); palm(-20, 214, 36); palm(398, 210, 30);
      for (const [x, n] of [[52, 0], [96, 1], [74, 2]]) pt(x, 176, 2.6, LAMP, 0.9, now + n);
      // 赶出去
      for (const [x, y, n] of [[118, 206, 0], [110, 220, 1]]) { pt(x, y, 3.2, LAMP, 0.95, now + n); spear(x + 4, y - 2, -0.3, 18, LAMP, 0.9 * (1 - o)); }
      dash([3, 4], () => { path(part(go, o)); ink(VIO, 0.7, 1); });
      { const [x, y] = go[Math.min(24, Math.floor(o * 24))]; pt(x, y, 3.8, VIO, 0.97 * (1 - gth), now); }
      // 在那边攒力量
      for (let n = 0; n < 9; n++) { const a = RND[n + 620], q = ramp(gth * 1.4 - n * 0.06, 0, 0.5), i = Math.min(24, Math.floor(cl(back * 0.86 - n * 0.06 + 0.02) * 24)), [rx, ry] = ret[i], hx = lerp(292 + (n % 3) * 11, rx, cl(back * 5)), hy = lerp(214 + Math.floor(n / 3) * 9, ry + ((n % 3) - 1) * 10, cl(back * 5)); if (q <= 0.01) continue; spear(hx - 3, hy - 2, Math.PI + 1.0, 14, VIO, 0.9 * q * ramp(back, 0, 0.15)); pt(hx, hy, n ? 3 : 3.8, VIO, 0.97 * q, now + n); }
      dash([3, 4], () => { path(part(ret, back * 0.9)); ink(VIO, 0.55, 1); });
      { const [rx, ry] = ret[Math.min(24, Math.floor(cl(back * 0.86 + 0.02) * 24))]; rage(rx, ry, 0.5 * ramp(back, 0.2, 0.5)); }
    },
    // 26：还是他的心那个大圆。他的光亮起来，一道眼光扫过去，那几团红被赶出圆外；外面没有城、没有山，什么落脚处也没有，它们越缩越小，只剩虚线
    out({ s, now }) {
      const X = 164, Y = 150, hx = X - 14, hy = Y + 6, look = ramp(s, 0.4, 1.6), push = ramp(s, 1.2, 3.8), fade = ramp(s, 3.6, 6.6), sw = Math.sin(now * 0.7) * 0.07;
      sky(1); hills(262, L, R, 0.4); ground(264); mind(X, Y, 90, now);
      SEATS.forEach(([dx, dy]) => cushion(X + dx * 0.9, Y + dy * 0.9, 0.5));
      // 智慧的眼光
      { g.save(); g.beginPath(); g.arc(X, Y, 89, 0, TAU); g.clip(); const q = g.createLinearGradient(hx, 0, X + 96, 0); q.addColorStop(0, `rgba(${GOLD},${0.55 * look})`); q.addColorStop(1, `rgba(${GOLD},${0.08 * look})`); g.fillStyle = q; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 230 * Math.cos(-0.52 + sw), hy + 230 * Math.sin(-0.52 + sw)); g.lineTo(hx + 230 * Math.cos(0.42 + sw), hy + 230 * Math.sin(0.42 + sw)); g.closePath(); g.fill(); g.restore(); for (const t of [-0.52, 0.42]) seg(hx + 9 * Math.cos(t + sw), hy + 9 * Math.sin(t + sw), hx + 60 * Math.cos(t + sw), hy + 60 * Math.sin(t + sw), GOLD, 0.7 * look, 0.9); }
      SEATS.forEach(([dx, dy], n) => {
        const q = ramp(push * 1.3 - n * 0.07, 0, 1), fd = ramp(fade * 1.3 - n * 0.07, 0, 1), x1 = 290 + (n % 3) * 34 + (n > 2 ? 14 : 0), y1 = 76 + n * 34, x = lerp(X + dx * 0.9, x1, q), y = lerp(Y + dy * 0.9, y1, q) - Math.sin(Math.PI * q) * 12 + (1 - q) * Math.sin(now * 0.9 + n) * 0.6;
        dash([2, 3], () => { path(part(curve(X + dx * 0.9, Y + dy * 0.9, (X + dx + x1) / 2, (Y + dy + y1) / 2 - 16, x1, y1, 14), q)); ink(RED, 0.35 * (1 - fd), 0.7); });
        if (q > 0.9) dash([1.5, 3], () => { for (let m = 0; m < 3; m++) { const t = 0.4 + m * 1.1 + Math.sin(now * 1.6 + n + m) * 0.4; seg(x + Math.cos(t) * 8, y + Math.sin(t) * 8, x + Math.cos(t) * 18, y + Math.sin(t) * 18, RED, 0.7 * (1 - fd), 0.9); } }); // 找落脚处，找不到
        blob(x, y, 8.4 * (1 - 0.62 * fd), 1 - 0.9 * fd); dash([2, 2.5], () => ring(x, y, 8.4 * (1 - 0.4 * fd), RED, 0.75 * fd, 0.9));
      });
      glow(hx, hy, 22 + 12 * look, 22 + 12 * look, GOLD, 0.3 + 0.3 * look); pt(hx, hy, 4.4 + look, GOLD, 1, now);
    },
    // 27：烦恼到底在哪？一个金圈挨个去照：看到的那朵花和罐子里没有，他的感官（围着他的五个小点）里没有，两者中间也没有。几团红原来只是虚线，一晃就散；他身上的怕也退了
    where({ s, now }) {
      const X = 104, Y = 198, ox = 304, oy = 190, q1 = ramp(s, 0.5, 1.7), q2 = ramp(s, 2, 3.2), q3 = ramp(s, 3.5, 4.7), gone = ramp(s, 5, 7.2), S = [[ox, oy], [X, Y], [204, 186]], Q = [q1, q2, q3];
      sky(1); hills(214, L, R, 0.45); ground(216);
      // 搅得整个世界不得安宁
      for (let n = 0; n < 8; n++) { const y = 54 + n * 17, pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.03 + now * 1.6 + n * 1.3) * 7 + Math.sin(x * 0.011 + n) * 9]); path(pts); ink(RED, 0.42 * (1 - gone), 0.9); }
      // 对象：看到的花、罐子
      jar(ox, 216, 34); for (const [dx, h, c] of [[-3, 26, PINK], [5, 32, AQUA], [0, 38, PINK]]) { path(curve(ox + dx * 0.4, 183, ox + dx * 1.6, 183 - h * 0.6, ox + dx * 2.6, 183 - h, 8)); ink(LEAF, 0.9, 1); bloom(ox + dx * 2.6, 183 - h, 3.6, c, 1, now * 0.2 + dx); }
      for (const x of [-190, 540, 680, -320]) { jar(x, 216, 26); bloom(x + 2, 180, 3.2, PINK, 0.9, x); seg(x + 1, 190, x + 2, 183, LEAF, 0.8, 0.9); }
      // 他和他的五种感官
      glow(X, Y, 22, 22, RED, 0.5 * (1 - gone)); glow(X, Y, 20 + 22 * gone, 20 + 22 * gone, GOLD, 0.4 * gone);
      for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU - Math.PI / 2 + now * 0.15; mote(X + Math.cos(t) * 14, Y + Math.sin(t) * 12, 1.9, LAMP, 0.95); seg(X + Math.cos(t) * 6, Y + Math.sin(t) * 5, X + Math.cos(t) * 11, Y + Math.sin(t) * 9.6, LAMP, 0.4, 0.6); }
      dash([2, 3], () => { path(curve(X + 14, Y - 4, 204, 168, ox - 16, oy - 2, 16)); ink(LAMP, 0.5, 0.8); });
      // 三处的红团：照过就只剩虚线，最后散掉
      S.forEach(([x, y], n) => { const q = Q[n], wob = (1 - q) * Math.sin(now * 2 + n) * 2; blob(x + (n === 1 ? 12 : 0) + wob, y - (n === 1 ? 20 : n ? 0 : 4), 8.5, 1 - q); dash([2.5, 2.5], () => ring(x + (n === 1 ? 12 : 0), y - (n === 1 ? 20 : n ? 0 : 4), 8.5 + 6 * gone, RED, 0.9 * q * (1 - gone), 1)); dash([3, 3], () => ring(x + (n === 1 ? 12 : 0), y - (n === 1 ? 20 : n ? 0 : 4), 11, GOLD, 0.75 * gone, 1)); });
      // 照的那个金圈
      { const P = [[ox, 110], [ox, oy - 4], [X + 6, Y - 10], [204, 186], [204, 96]], f = q1 + q2 + q3 + gone, i = Math.min(3, Math.floor(f)), t = ease(cl(f - i)), x = lerp(P[i][0], P[i + 1][0], t), y = lerp(P[i][1], P[i + 1][1], t), a = ramp(s, 0.2, 0.6) * (1 - ramp(gone, 0.5, 1)); ring(x, y, 22, GOLD, 0.95 * a, 1.6); ring(x, y, 25, GOLD, 0.4 * a, 0.7); glow(x, y, 30, 30, GOLD, 0.22 * a); for (let m = 0; m < 16; m++) { const t = (m / 16) * TAU + now * 0.2; seg(x + Math.cos(t) * 27, y + Math.sin(t) * 27, x + Math.cos(t) * 31, y + Math.sin(t) * 31, GOLD, 0.7 * a, 0.9); } }
      me(X, Y, now, 1, 4.4 + 0.8 * gone);
    },
    // 28：病床上发红的那点光是他。床边高处的白光（医生）说的话是一根虚线；他照着把那碗金色的药接过来喝了，红退下去
    cure({ s, now }) {
      const say = ramp(s, 0.4, 2), take = ramp(s, 2, 3.8), heal = ramp(s, 3.6, 6.6), px = 204, py = 196, dx = 112, dy = 150;
      sky(0.85); hills(224, L, R, 0.4); ground(226);
      palm(-110, 228, 42); hut(-250, 232, 0.85, ORA, now); hut(610, 232, 0.85, ORA, now + 2); palm(490, 228, 44); palm(-370, 230, 36); palm(740, 230, 38);
      path([[46, 116], [200, 66], [354, 116]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -7; n <= 7; n++) seg(200 + n * 4, 70, 200 + n * 20, 114, PALE, 0.25, 0.6);
      g.beginPath(); g.rect(62, 116, 276, 110); fill('#0e1730'); ink(PALE, 0.75, 1.1);
      g.save(); g.beginPath(); g.rect(63, 117, 274, 108); g.clip(); glow(dx, dy, 150, 110, WHITE, 0.2); g.restore();
      bed(238, 224, 128, PALE);
      path(curve(px + 10, py + 1, 254, py - 7, 296, py + 6, 14)); ink(LAMP, 0.6, 1); path(curve(px + 10, py + 5, 254, py - 1, 296, py + 9, 14)); ink(LAMP, 0.3, 0.7);
      // 医生的嘱咐
      high(dx, dy, 5, 1, now); { const pts = curve(dx + 9, dy + 3, 160, 150, px - 4, py - 7, 16); dash([2.5, 3], () => { path(part(pts, say * 1.2)); ink(WHITE, 0.85, 1.1); }); flowing(pts, now, WHITE, cl(say * 1.2) * (1 - 0.5 * heal), 1.5, 3, 0.35); }
      // 小几和药
      seg(100, 208, 132, 208, PALE, 0.9, 1.4); seg(104, 208, 102, 226, PALE, 0.8, 1.1); seg(128, 208, 130, 226, PALE, 0.8, 1.1); jar(108, 208, 14, 0.9);
      { const bx = lerp(123, px - 17, take), by = lerp(200, py + 1, take) - Math.sin(Math.PI * take) * 12; bowl(bx, by, 1.2, 1 - 0.85 * heal, GOLD); thread(px - 4, py, bx + 5, by - 1, take * 1.3, GOLD, 0.7, 0.9, 2); }
      glow(px, py, 20, 20, RED, 0.6 * (1 - heal)); rage(px, py, 0.7 * (1 - heal)); glow(px, py, 26 * heal, 26 * heal, GOLD, 0.45 * heal);
      ring(px, py, 9 + 2 * Math.sin(now * 1.2), GOLD, 0.6 * heal, 0.9); pt(px, py, 4.2, GOLD, 0.6 + 0.4 * heal, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
