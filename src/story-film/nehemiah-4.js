// 《尼希米记》第 4 章故事版的画面：敌人四面密谋，修墙的人一手做工一手拿兵器，号角一响就聚过来。人物颜色与布景见 nehemiah-1.js。
// 敌人：北边参巴拉 红，东边多比雅与亚扪人 土橙，南边亚拉伯人 沙褐，西边亚实突人 暗红。兵器画成靠在墙边的矛、盾、弓、刀，不画打斗（这一章没有打起来）。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, GESH, RND, SANB, TOB, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '缺口开始堵上了', set: 'four', dur: 7.5, p: {} },
  { at: '他们一起密谋', set: 'plot', dur: 7, p: {} },
  { at: '我们就向我们的上帝祈祷', set: 'guard', dur: 7.5, p: {} },
  { at: '扛东西的人力气已经用尽', set: 'tired', dur: 7.5, p: {} },
  { at: '趁他们还不知道', set: 'creep', dur: 7, p: {} },
  { at: '他们都会扑到我们身上', set: 'ten', dur: 8, p: {} },
  { at: '按家族站好', set: 'clans', dur: 7.5, p: {} },
  { at: '不要怕他们', set: 'fearnot', dur: 8, p: {} },
  { at: '各人做各人的工', set: 'back', dur: 7.5, p: {} },
  { at: '一半做工，一半拿着矛', set: 'halves', dur: 7.5, p: {} },
  { at: '都是一只手做工', set: 'both', dur: 8, p: {} },
  { at: '吹号角的人就跟在', set: 'horn', dur: 7, p: {} },
  { at: '彼此离得很远', set: 'apart', dur: 7, p: {} },
  { at: '不管在哪里听见号角声', set: 'rally', dur: 8, p: {} },
  { at: '他们就这样做工', set: 'dawn', dur: 8, p: {} },
  { at: '都在城里过夜', set: 'night', dur: 7, p: {} },
  { at: '连去取水', set: 'water', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, seg, sky } = K;
  const W = walls(K), { U, above, circuit, day, fade, folks, haze, land, motes, neh, one, portal, prints, pts, run, san, say, shape, tob, gesh } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], AZOTUS = '190,70,96';
  const O = { cy: 146, rx: 118, ry: 50, H: 18 };
  const carry = (now, x0, y0, x1, y1, c, n, a = 1, sp = 0.16) => { const q = (now * sp + n * 0.37) % 1, k = q < 0.62 ? q / 0.62 : 1 - (q - 0.62) / 0.38, x = lerp(x0, x1, k), y = lerp(y0, y1, k); one(x, y, c, 5.6, a, now); if (q < 0.62) fade(a, () => W.stones(x + 18, y + 9, 6, 1, n * 9 + 3)); };
  /** 铠甲：皮底上缝着一排排铜片，平放在台上 */
  const mail = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-22, 0], [-20, -22, -16, -26], [16, -26], [20, -22, 22, 0]]); g.closePath(); fill('#4a3428'); ink('226,160,110', 1, 1.3); for (let r = 0; r < 4; r++) for (let n = 0; n < 7 - (r > 2); n++) { const u = -16 + n * 5.4 + (r % 2) * 1.6, v = -22 + r * 5.6; shape([[u - 2.4, v], [u - 2.2, v + 5, u, v + 5.6], [u + 2.2, v + 5, u + 2.4, v]]); g.closePath(); fill('#9a6a44'); ink('255,206,150', 0.8, 0.7); } });
  return {
    four({ now, s }) {
      const t = ramp(s, 0.6, 6.4); sky(1); land(74); circuit(now, { ...O, h: (u) => Math.min(1, 0.52 + 0.1 * Math.sin(u * 40)) * (Math.abs(u - 0.42) < 0.03 || Math.abs(u - 0.72) < 0.025 ? ramp(t, 0.2, 0.7) : 1), gate: () => 1, houses: 0.62, lit: 0.6 }); for (const [cx, cy, c, n0] of [[200, 66, SANB, 0], [366, 150, TOB, 30], [214, 252, GESH, 60], [36, 156, AZOTUS, 90]]) { haze(cx, cy, 90, 46, 0.8 * t, c); for (let n = 0; n < 12; n++) { const k = 1 - 0.12 * t, x = cx + (rnd(n0 + n) - 0.5) * 78, y = cy + (rnd(n0 + n + 200) - 0.5) * 30; one(200 + (x - 200) * k, 146 + (y - 146) * k + Math.sin(now * 5 + n) * 1.4 * t, c, 4.6, 0.25 + 0.75 * t, now); } }
    },
    plot({ now, s }) {
      // 夜里围着一堆火，矛尖一根根竖起来；远处是那座城
      const t = ramp(s, 0.4, 6); sky(0.8); land(150); circuit(now, { cx: 316, cy: 122, rx: 60, ry: 20, H: 9, h: () => 0.55, houses: 0.6, lit: 0.6 }); W.fire(170, 226, 0.9, now); haze(170, 214, 160, 70, 0.6, '255,130,90'); [[92, 214, san, 11], [140, 250, gesh, 10], [214, 252, tob, 10], [262, 218, W.man(AZOTUS), 10]].forEach(([x, y, f, r], n) => f(lerp(x + (x - 170) * 0.7, x, ramp(s, 0, 2.6)), y, r, now)); for (let n = 0; n < 20; n++) { const a = ramp(t, n / 24, n / 24 + 0.12), x = -30 + n * 23 + rnd(n) * 8; if (x > 150 && x < 200) continue; fade(a, () => W.spear(x, 196 + 12 * rnd(n + 30), 46 * (0.6 + 0.4 * a), 1, 0.05 * (rnd(n + 60) - 0.5))); one(x - 7, 198 + 10 * rnd(n + 30), FOE, 4.4, 0.9 * a, now); }
    },
    guard({ now, s }) {
      // 墙头上一盏盏灯亮起来，祈祷从里面升上去
      const t = ramp(s, 0.4, 6.4); sky(1); above(200, 0.7 * t, now); moon(58, 40, 0.8, 0); land(150); const top = 210 - 6 * 11.5; run(-420, 820, 210, 96, 0.735, { seed: 6 }); for (let n = -5; n < 11; n++) { const x = 20 + n * 72, a = ramp(t, 0.06 * Math.abs(n - 2), 0.06 * Math.abs(n - 2) + 0.3); W.lamp(x - 14, top - 6, now, a, 0.8); one(x + 10, top - 9, LAMP, 5.8, a, now); W.spear(x + 22, top + 2, 40, a, 0.03); } neh(200, 242, 11, now); folks([[150, 246], [120, 252], [246, 248], [278, 254]], now, { r: 5.6 }); motes(200, 230, 10, lerp(20, 170, t), -2, -1.14, now, 1, { n: 26, flow: 0.12, k: 1.3 });
    },
    tired({ now, s }) {
      // 筐放倒在地上，碎石堆得比人高，扛东西的光一个个暗下去
      const t = ramp(s, 0.8, 6.6); day(0.18); land(140); run(-420, 60, 196, 96, 0.56, { seed: 3 }); run(300, 820, 196, 96, (x) => 0.12 + 0.3 * rnd(Math.floor(x / 40)), { seed: 8 }); for (let r = 0; r < 6; r++) for (let n = 0; n < 9 - r; n++) at(84 + r * 14 + n * 27 + 8 * rnd(n + r * 9), 226 - r * 14, 0, () => { g.scale(1.9, 1.9); W.stones(0, 0, 14, 2, n * 7 + r * 31); }); for (let n = 0; n < 7; n++) { const x0 = 50 + n * 48, k = ramp(t, n * 0.08, n * 0.08 + 0.5); one(x0 - 20 * (1 - k), lerp(238, 256, k), LAMP, 6, lerp(1, 0.32, k), now); if (n % 2 === 0) at(x0 + 20, 260, 1.2 * k, () => W.pickBasket(0, 0, 0.62, k < 0.5 ? 1 : 0)); } say(60, 240, -1.1, now, LAMP, ramp(s, 3, 4.6), 40, 12, 0.5);
    },
    creep({ now, s }) {
      // 里面的人还在做工，外面的暗处已经有人一点点靠过来
      const t = ramp(s, 0.4, 6.6); sky(0.7); land(140); run(150, 820, 206, 96, 0.56, { seed: 5 }); haze(300, 236, 110, 50, 0.6, '255,196,120'); W.lamp(262, 250, now, 1, 0.9); for (let n = 0; n < 5; n++) carry(now, 250 + n * 30, 252, 256 + n * 28, 226, LAMP, n + 4, 1, 0.12); { const q = g.createLinearGradient(-60, 0, 190, 0); q.addColorStop(0, 'rgba(4,6,14,0.92)'); q.addColorStop(1, 'rgba(4,6,14,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } for (const [x, y, k] of [[44, 236, 2.2], [92, 212, 1.8], [122, 258, 2]]) at(x, y, 0, () => { g.scale(k, k); W.stones(0, 0, 16, 3, x); }); for (let n = 0; n < 11; n++) { const x = lerp(-90, 40, t) + rnd(n) * 110, y = 202 + rnd(n + 30) * 60; one(x, y, FOE, 5.2, 0.55 + 0.4 * Math.sin(now * 2.2 + n) ** 2, now); if (n % 3 === 0) W.sword(x + 12, y + 4, 0.42, 0.5); }
    },
    ten({ now, s }) {
      // 十个报信的，从四面八方的村子来，一个接一个
      const t = cl(s / 7.4); sky(1); land(70); circuit(now, { ...O, cy: 152, rx: 84, ry: 36, H: 14, h: () => 0.56, houses: 0.62, lit: 0.7 }); for (let n = 0; n < 10; n++) { const a = -Math.PI / 2 + (n / 10) * TAU + 0.3, X = 200 + Math.cos(a) * 172, Y = 158 + Math.sin(a) * 84, q = ramp(t, n * 0.08, n * 0.08 + 0.24), P = (k) => [lerp(X, 200 + Math.cos(a) * 88, k), lerp(Y, 156 + Math.sin(a) * 42, k)]; if (Y > 92) U.house(X + (X > 200 ? 12 : -12), Y + 4, 20, 14, 0.8); haze(X, Y, 40, 26, 0.7 * q, FOE); prints(P, q, LAMP, 0.9, 0.12); one(...P(q), LAMP, 5.6, q > 0 ? 1 : 0.4, now); if (q > 0.9) say(...P(1), a + Math.PI, now, LAMP, 0.8, 20, 6, 0.5); }
    },
    clans({ now, s }) {
      // 城里头，墙后面最低的空地：一家一家站开，每家有矛、盾、弓
      const t = ramp(s, 0.2, 5.6); day(0.3); land(120); run(-420, 820, 178, 96, (x) => (x > 120 && x < 176 ? 0.18 : x > 300 && x < 344 ? 0.22 : 0.56), { seed: 11 }); const C = [LAMP, '176,226,206', '244,206,168', '196,186,250', '250,206,218', '214,226,160']; for (let f = -3; f < 8; f++) { const X = 44 + f * 78, a = ramp(t, Math.abs(f - 2) * 0.1, Math.abs(f - 2) * 0.1 + 0.4), Y = 224 + (f % 2 ? 12 : 0), c = C[(f + 6) % 6]; haze(X, Y, 44, 30, 0.6 * a, c); for (let n = 0; n < 5; n++) one(X - 22 + n * 11 + 3 * rnd(n + f + 9), lerp(Y + 50, Y + (n % 2) * 12, a), c, n < 2 ? 6.4 : 5, a, now); W.spear(X - 28, Y + 14, 58, a, -0.03); W.spear(X + 32, Y + 14, 54, a, 0.04); fade(a, () => { if (f % 2) W.shield(X + 40, 262, 0.9); else W.bow(X + 36, 256, 0.62, 0.08); }); }
    },
    fearnot({ now, s }) {
      const t = ramp(s, 1, 6.4); sky(1); above(200, 0.85 * t, now); land(130); for (const [x, w, h] of [[-130, 70, 46], [-40, 66, 50], [46, 64, 46], [122, 58, 42], [280, 58, 42], [356, 66, 48], [440, 70, 50], [530, 66, 46]]) { U.house(x, 176, w, h, lerp(0.3, 1, t)); for (const e of [-8, 6]) one(x + e, 186, e < 0 ? '250,206,218' : '255,240,204', e < 0 ? 4.8 : 3.6, lerp(0.4, 1, t), now); } neh(200, 196, 14, now); say(200, 196, Math.PI / 2, now, GOLD, ramp(s, 0.8, 2), 50, 20, 1.2); pts(36, 200, 246, 200, 18, 3).forEach(([x, y], n) => { const k = ramp(t, rnd(n) * 0.5, rnd(n) * 0.5 + 0.4); one(x, y + 3 - 5 * k, LAMP, 5.6, lerp(0.42, 1, k), now); if (n % 4 === 0) W.spear(x + 8, y + 12, 44, 0.4 + 0.6 * k, lerp(0.5, 0.03, k)); });
    },
    back({ now, s }) {
      const t = ramp(s, 0.4, 7); day(0.4 * t); land(136); run(-420, 820, 196, 96, (x) => lerp(0.56, 0.86, cl(t * 1.5 - 0.5 - Math.abs(x - 200) / 1200)), { seed: 9 }); [san, tob, gesh].forEach((f, n) => f(350 + n * 24 + 70 * t, 140 - n * 3, 7, now, 1 - 0.8 * t)); for (let n = 0; n < 14; n++) { const x = -60 + n * 40 + 14 * rnd(n), k = ramp(s, 0.2 + rnd(n), 2.4 + rnd(n)); if (k < 1) one(x, lerp(290, 250, k), LAMP, 5.6, 1, now); else carry(now, x, 250, x + 8, 214, LAMP, n); } for (const x of [30, 330]) W.pickBasket(x, 268, 0.8); neh(200, 246, 11, now);
    },
    halves({ now, s }) {
      const t = ramp(s, 0.4, 5.6); day(0.4); land(130); run(-420, 820, 186, 96, (x) => (x < 200 ? 0.86 * lerp(0.75, 1, t) : 0.8), { seed: 4 }); for (let n = 0; n < 7; n++) carry(now, -60 + n * 40, 250, -50 + n * 38, 206, LAMP, n + 2); W.mortar(40, 270, 0.9); W.pickBasket(120, 270, 0.8); for (let n = 0; n < 7; n++) { const a = ramp(t, n * 0.08, n * 0.08 + 0.4), x = 232 + n * 36; W.spear(x + 10, 238, 78, a, 0.03 * ((n % 3) - 1)); one(x, 226 + (n % 2) * 6, '196,214,255', 6, a, now); } fade(t, () => { W.shield(246, 262, 1); mail(306, 276, 0.9); W.shield(352, 262, 1); });
    },
    both({ now, s }) {
      // 近看一个人：左边的石锤敲着石头，右边的矛靠在墙上，一伸手就拿得到
      const t = ramp(s, 0, 7), hit = Math.max(0, Math.sin(now * 3.4)) ** 2; day(0.3); g.save(); g.translate(200, 250); g.scale(1.9, 1.9); g.translate(-200, -250); run(-160, 560, 256, 120, (x) => (x < 170 ? 0.5 : x < 230 ? lerp(0.3, 0.5, t) : 0.5), { seed: 4 }); g.restore(); W.ground(262, '#172241'); haze(200, 226, 130, 80, 0.6, LAMP); one(200, 232, LAMP, 13, 1, now); W.stones(116, 262, 6, 1, 12); at(104, 236 - 26 * (1 - hit), -0.5 + 0.55 * hit, () => W.hammer(0, 0, 2.2, 0)); if (hit > 0.8) for (let n = 0; n < 6; n++) { const a = -2.6 + n * 0.42; seg(142 + Math.cos(a) * 12, 248 + Math.sin(a) * 12, 142 + Math.cos(a) * 22, 248 + Math.sin(a) * 22, '255,226,158', 0.9, 1.6); } W.spear(276, 268, 200, 1, 0.09); W.shield(330, 236, 1.9);
    },
    horn({ now, s }) {
      const t = ramp(s, 0.6, 5); day(0.35); land(140); run(-420, 820, 196, 96, 0.8, { seed: 14 }); for (let n = 0; n < 8; n++) { const x = -40 + n * 66; if (x > 130 && x < 290) continue; carry(now, x, 250, x + 8, 214, LAMP, n); W.sword(x + 26, 268, 0.62, 1.2); } haze(210, 214, 90, 60, 0.6); neh(176, 228, 14, now); const c = '255,196,130'; haze(246, 236, 44, 34, 0.6, c); one(lerp(330, 240, t), 240, c, 9, 1, now); W.shofar(lerp(342, 252, t), 238, 1.05, 0, 0, now);
    },
    apart({ now, s }) {
      const t = ramp(s, 0.4, 6), o = { cy: 144, rx: lerp(110, 168, t), ry: lerp(50, 74, t), H: 20 }; sky(1); land(66); circuit(now, { ...o, h: () => 0.7, houses: 0.62, lit: 0.4 }); for (let n = 0; n < 9; n++) { const [x, y] = W.P(n / 9 + 0.05, o), k = 1.06; haze(200 + (x - 200) * k, 144 + (y - 144) * k + 4, 22, 16, 0.7, LAMP); for (let m = 0; m < 2; m++) one(200 + (x - 200) * k + m * 8 - 4, 144 + (y - 144) * k + 4 + m * 3, LAMP, 4.2, 1, now); }
    },
    rally({ now, s }) {
      // 号角在城的东南角响，墙上各处的光沿着墙跑过去
      const o = { cy: 144, rx: 160, ry: 70, H: 20 }, t = ramp(s, 1.6, 7), U0 = 0.62, [hx, hy] = W.P(U0, o); sky(1); above(hx, 0.6 * ramp(s, 5, 7.6), now); land(66); circuit(now, { ...o, h: () => 0.7, houses: 0.62, lit: 0.4 }); neh(hx + 14, hy + 16, 9, now); W.shofar(hx + 26, hy + 18, 0.62, 0, 1, now); for (let n = 0; n < 5; n++) { const q = (now * 0.24 + n / 5) % 1; g.beginPath(); for (let m = 0; m <= 40; m++) { const a = (m / 40) * TAU, w = 1 + 0.03 * Math.sin(m * 1.7 + n); g.lineTo(hx + 30 + Math.cos(a) * q * 260 * w, hy + Math.sin(a) * q * 130 * w); } ink('255,226,158', 0.5 * (1 - q) * ramp(s, 0.2, 1.4), 1.4); } for (let n = 0; n < 26; n++) { const u0 = U0 + (rnd(n) - 0.5) * 0.98, q = cl(t * 1.25 - rnd(n + 40) * 0.25), [x, y] = W.P((((lerp(u0, U0 + (rnd(n + 80) - 0.5) * 0.09, q) % 1) + 1) % 1), o), k = 1.06 + 0.12 * q * rnd(n + 120); one(200 + (x - 200) * k, 144 + (y - 144) * k + 4, LAMP, 4.6, 1, now); }
    },
    dawn({ now, s }) {
      const q = cl(s / 7.4), l = Math.sin(Math.PI * Math.min(1, q * 1.12)); day(Math.max(0, l) * 0.95); const th = Math.PI * (1 - q * 1.1); if (q < 0.95) { const x = 200 + Math.cos(th) * 176, y = 132 - Math.sin(th) * 104; haze(x, y, 70, 60, 1.1); ell(x, y, 11, 11); fill('#f4d48c'); } land(136); run(-420, 820, 196, 96, lerp(0.62, 0.9, q), { seed: 19 }); for (let n = 0; n < 12; n++) { const x = -70 + n * 46; if (n % 2) carry(now, x, 250, x + 8, 212, LAMP, n); else { one(x, 232, '196,214,255', 6, 1, now); W.spear(x + 10, 244, 70, 1, 0.02); } }
    },
    night({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(1); moon(64, 38, 0.9, 0); land(110); for (const [x, y, w, h] of [[-90, 168, 70, 44], [10, 172, 66, 42], [96, 164, 62, 44], [186, 170, 70, 46], [276, 164, 62, 42], [364, 172, 70, 46], [460, 168, 66, 44]]) { U.house(x, y, w, h, lerp(0.9, 0.12, t)); for (const e of [-14, 0, 14]) one(x + e, lerp(214, y + 10, t), LAMP, 5, lerp(1, 0.4, t), now); } run(-420, 820, 262, 60, 1, { seed: 2 }); for (let n = 0; n < 9; n++) { const x = -110 + n * 70 + 14 * Math.sin(now * 0.4 + n); W.lamp(x - 16, 196, now, 1, 0.7); one(x + 6, 194, '196,214,255', 6, 1, now); W.spear(x + 18, 204, 46, 1, 0.02); }
    },
    water({ now, s }) {
      const t = ramp(s, 0.4, 6); day(0.2); land(136); run(-420, 60, 190, 96, 0.86, { seed: 4 }); portal(112, 192, 0.94, { built: 1, doors: 0, lit: 0.7 }); run(168, 820, 190, 96, 0.86, { seed: 9 }); W.pool(292, 240, 84, 20, now); const X = (n) => lerp(124, 214 + n * 4, cl(t * 1.3 - n * 0.14)), Y = (n) => lerp(206, 236 + n * 9, cl(t * 1.3 - n * 0.14)); for (let n = 2; n >= 0; n--) { const x = X(n) - n * 40 * cl(t * 1.3 - n * 0.14), y = Y(n); (n ? (a, b, r) => one(a, b, LAMP, r, 1, now) : (a, b, r) => neh(a, b, r, now))(x, y, n ? 7 : 11); W.spear(x - 14, y + 14, 66, 1, -0.04); jar(x + 18, y + 16, 22); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
