// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 4 章故事版的画面：荆棘前的三个凭据、嘴笨的摩西、哥哥亚伦、回埃及、路上的一夜、百姓信了。
// 摩西 金加一根杖，亚伦 橙，西坡拉 嫩绿，两个儿子 浅黄绿，叶忒罗 青，长老 稍大的蓝白，百姓 蓝白，法老 红加冠。上帝只是荆棘里的那团火和它的光。
// 「手」不画出来：手 = 摩西的那点光伸进衣襟里。割礼只画火石，不画血。布景从 exodus-1.js、exodus-2.js 来；荆棘、何烈山和第 3 章同一个样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, JETHRO, MUD, RED, SAND, STRAW, WOOD, crownTable, exodusProps } from './exodus-1.js';
import { ZIPPORAH } from './exodus-2.js';

const LEAF = '142,200,170', SONS = '222,236,150', BLOOD = '196,58,52';
const RND = (() => { const r = seeded(83); return Array.from({ length: 700 }, () => r()); })();
// 荆棘：和第 3 章同一颗种子，长出来一模一样
const BUSH = (() => {
  const r = seeded(29), stems = [], leaves = [], thorns = [];
  const grow = (x, y, a, len, w, d) => {
    const pts = [[x, y]]; let q = a;
    for (let n = 0; n < 6; n++) { q += (r() - 0.5) * 0.42 + Math.cos(a) * 0.05; x += Math.cos(q) * len / 6; y += Math.sin(q) * len / 6; pts.push([x, y]); if (d && n) { if (r() < 0.5) leaves.push([x + (r() - 0.5) * 7, y + (r() - 0.5) * 7, r() * TAU, 2.6 + r() * 2.2]); if (r() < 0.6) thorns.push([x, y, q + (r() < 0.5 ? 1 : -1) * 1.1]); } }
    stems.push([pts, w]);
    if (d < 2) for (let n = 0; n < (d ? 3 : 4); n++) { const [px, py] = pts[2 + n % 5]; grow(px, py, a + (r() - 0.5) * 1.9, len * (0.42 + r() * 0.2), w * 0.6, d + 1); }
  };
  for (let n = 0; n < 9; n++) grow((n - 4) * 1.6, 0, -Math.PI * (0.13 + n * 0.0925), 78 + 26 * Math.sin((n / 8) * Math.PI), 2.6, 0);
  return { stems, leaves, thorns };
})();

/** 荆棘、何烈山、会变蛇的杖：第 5、6、7 章也可以用 */
export function horebProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, { glow, tongue } = exodusProps(K);
  const CRAG = [[-1, 0], [-0.82, 0.16], [-0.7, 0.2], [-0.55, 0.45], [-0.44, 0.47], [-0.3, 0.74], [-0.2, 0.72], [-0.06, 1], [0.05, 0.93], [0.14, 0.98], [0.28, 0.68], [0.4, 0.66], [0.55, 0.38], [0.7, 0.34], [0.84, 0.13], [1, 0]];
  const mount = (x, y, w, h, a = 1, warm = 0) => { g.globalAlpha = a; path(CRAG.map(([u, v]) => [x + u * w, y - v * h])); g.closePath(); fill('#1a2446'); ink(PALE, 0.95, 1.4); g.save(); g.clip(); CRAG.slice(1, -1).forEach(([u, v], n) => { const px = x + u * w, py = y - v * h; g.beginPath(); g.moveTo(px, py); for (let q = 1; q <= 7; q++) g.lineTo(px + (u * 0.42 + Math.sin(q * 2.1 + n) * 0.035) * w * (q / 7), py + (v * h * q) / 7); ink(n % 2 ? PALE : GOLD, n % 2 ? 0.45 : 0.28 + warm * 0.4, 0.9); if (u > -0.1) for (let q = 1; q < 15; q++) { const yy = py + (v * h * q) / 15; seg(px + u * 0.3 * w * (q / 15) + 3, yy, px + u * 0.3 * w * (q / 15) + 12, yy + 8, PALE, 0.22, 0.6); } }); g.restore(); g.globalAlpha = 1; };
  function bush(x, y, k, now, f = 1) {
    glow(x, y - 62 * k, 210 * k, 0.5 * f); glow(x, y - 58 * k, 84 * k, 0.42 * f, CORE);
    const tongues = (from, to, a) => { for (let n = from; n < to; n++) { const u = ((n * 0.618) % 1) * 2 - 1, base = -4 - RND[n] * 62 * (1 - Math.abs(u) * 0.65), h = (58 + 62 * RND[n + 40] * (1 - Math.abs(u) * 0.6)) * (0.86 + 0.14 * Math.sin(now * 3 + n * 2)) * f; if (h > 3) tongue(x + u * 70 * k, y + base * k, h * k, (12 + RND[n + 80] * 9) * k, now * 3.1 + n * 1.7, a * f); } };
    tongues(0, 26, 1);
    at(x, y, 0, () => { g.scale(k, k); for (const [pts, w] of BUSH.stems) { path(pts); ink('58,40,34', 1, w + 1); path(pts); ink(f > 0.3 ? '236,186,120' : PALE, 0.9, Math.max(0.6, w * 0.4)); } for (const [a, b, q] of BUSH.thorns) seg(a, b, a + Math.cos(q) * 4.4, b + Math.sin(q) * 4.4, GOLD, 0.85, 0.7); for (const [a, b, q, r] of BUSH.leaves) { ell(a, b, r, r * 0.5, q); fill('#2c6650'); ink(LEAF, 0.95, 0.6); } });
    tongues(26, 35, 0.6); glow(x, y - 56 * k, 34 * k, 0.5 * f, CORE);
    if (f > 0.4) for (let n = 0; n < 16; n++) { const t = (now * 0.2 + RND[n + 200]) % 1; ell(x + (RND[n + 220] - 0.5) * 120 * k + Math.sin(now + n) * 6, y - (70 + t * 110) * k, 1.1, 1.1); fill(`rgba(${GOLD},${(1 - t) * 0.9 * f})`); }
  }
  /** 杖与蛇：m 0 是杖，1 是蛇；从 A（尾、杖脚）到 B（头、杖头）。k 粗细 */
  const rod = (A, B, m, k, now) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux, pts = []; const N = 44;
    for (let n = 0; n <= N; n++) { const t = n / N, wave = Math.sin(t * 13 - now * 1.6 * m) * 13 * k * m * Math.min(1, t * 4, (1.15 - t) * 5) + Math.sin(t * TAU) * len * 0.018 * (1 - m); pts.push([A[0] + dx * t + nx * wave, A[1] + dy * t + ny * wave]); }
    if (m < 0.5) { path(pts); ink('62,42,30', 1, 6.4 * k); } path(pts); ink(m > 0.5 ? '176,206,150' : '224,184,126', 1, lerp(3.6, 9, m) * k); if (m > 0.05) { path(pts); ink('60,84,62', m, 6 * k * m); for (let n = 3; n < N - 1; n += 2) { ell(pts[n][0], pts[n][1], 1.7 * k * m, 1.3 * k * m); fill(`rgba(${GOLD},${m})`); } }
    if (m > 0.4) { const [hx, hy] = pts[N], q = (m - 0.4) / 0.6; at(hx, hy, Math.atan2(uy, ux), () => { g.scale(k * q, k * q); g.beginPath(); g.moveTo(-6, -4); g.quadraticCurveTo(4, -10, 14, -3); g.quadraticCurveTo(17, 0, 14, 3); g.quadraticCurveTo(4, 9, -6, 4); g.closePath(); fill('#4a6a4c'); ink('176,206,150', 1, 1.4); ell(7, -3.4, 1.5, 1.5); fill(`rgb(${GOLD})`); seg(15, 0, 23, 0, RED, 1, 1.2); seg(23, 0, 27, -3, RED, 1, 1.2); seg(23, 0, 27, 3, RED, 1, 1.2); }); }
  };
  return { bush, mount, rod };
}

export const BEATS = [
  { at: '可是他们不会信我', set: 'doubt', dur: 6.5, p: { on: 1 } },
  { at: '变成了一条蛇', set: 'rod', dur: 7, p: { snake: 1 } },
  { at: '抓住它的尾巴', set: 'rod', dur: 6, p: { snake: 0 } },
  { at: '手得了皮肤病', set: 'bosom', dur: 6.5, p: { white: 1 } },
  { at: '手已经好了', set: 'bosom', dur: 6, p: { white: 0, cu: 1 } },
  { at: '从尼罗河里取些水', set: 'pour', dur: 7, p: { on: 1 } },
  { at: '我向来不是会说话的人', set: 'mouth', dur: 6, p: { help: 0 } },
  { at: '是谁给人造了嘴', set: 'mouth', dur: 6.5, p: { help: 1 } },
  { at: '你要派谁就派谁去吧', set: 'refuse', dur: 6, p: { back: 1, rage: 0 } },
  { at: '对摩西发怒了', set: 'refuse', dur: 7, p: { back: 0.6, rage: 1 } },
  { at: '他要作你的嘴', set: 'chain', dur: 7, p: { on: 1 } },
  { at: '你平平安安地去吧', set: 'leave', dur: 6, p: { on: 1 } },
  { at: '让妻子和儿子们骑上驴', set: 'road', dur: 7, p: { on: 1 } },
  { at: '让他的心硬起来', set: 'hard', dur: 6.5, p: { on: 1 } },
  { at: '以色列就是耶和华的长子', set: 'first', dur: 7.5, p: { on: 1 } },
  { at: '耶和华遇见他，想要杀他', set: 'night', dur: 6.5, p: { near: 1, free: 0 } },
  { at: '拿起一块火石', set: 'flint', dur: 6.5, p: { on: 1 } },
  { at: '就放开了他', set: 'night', dur: 6.5, p: { near: 0, free: 1 } },
  { at: '在上帝的山遇见他', set: 'meet', dur: 6.5, p: { on: 1 } },
  { at: '全都告诉了亚伦', set: 'tell', dur: 7, p: { on: 1 } },
  { at: '长老都召集起来', set: 'gather', dur: 6.5, p: { on: 1 } },
  { at: '在百姓眼前行了那些神迹', set: 'signs', dur: 7, p: { on: 1, bow: 0 } },
  { at: '就低头下拜', set: 'signs', dur: 7, p: { on: 1, bow: 1 } },
];
const START = {
  doubt: { on: 0 }, rod: { snake: 0 }, bosom: { white: 0 }, pour: { on: 0 }, mouth: { help: 0 }, refuse: { back: 0, rage: 0 }, chain: { on: 0 }, leave: { on: 0 }, road: { on: 0 }, hard: { on: 0 }, first: { on: 0 }, night: { near: 0, free: 0 }, flint: { on: 0 }, meet: { on: 0 }, tell: { on: 0 }, gather: { on: 0 }, signs: { on: 0, bow: 0 },
};

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const P = exodusProps(K), { box, curve, day, desert, donkey, earth, elder, fade, far, foe, folk, glow, hall, holy, house, longTent, moses, nile, one, palm, pharaoh, pot, prints, pylon, quad, reeds, rock, say, shape, sheep, staff, tent, tongue } = P;
  const { bush, mount, rod } = horebProps(K);
  /** 得了皮肤病的手：发白，起一片片的屑 */
  const scaly = (x, y, r, now, a) => { if (a <= 0.01) return; fade(a, () => { light(x, y, r, '244,246,252', 1); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + 0.9, q = r * 0.62; path([[x + Math.cos(t) * q - 3, y + Math.sin(t) * q], [x + Math.cos(t) * q, y + Math.sin(t) * q - 2.4], [x + Math.cos(t) * q + 3, y + Math.sin(t) * q + 1]]); ink('150,160,184', 0.9, 1.1); } for (let n = 0; n < 14; n++) { const t = (now * 0.35 + RND[n + 30]) % 1; at(x + (RND[n + 40] - 0.5) * r * 3.6, y + r * 0.6 + t * 34, t * 5 + n, () => { quad([[-2.4, 0], [0, -1.8], [2.6, 0.4], [0, 1.6]], `rgba(244,246,252,${1 - t})`); }); } }); };
  const puddle = (x, y, w, k, now) => { if (k <= 0.01) return; g.beginPath(); for (let n = 0; n <= 28; n++) { const t = (n / 28) * TAU, q = 1 + 0.16 * Math.sin(t * 3 + 1) + 0.1 * Math.sin(t * 5 + 2.4); g.lineTo(x + Math.cos(t) * w * q * k, y + Math.sin(t) * w * 0.24 * q * k); } g.closePath(); fill(`rgba(${BLOOD},0.88)`); ink('240,120,100', 1, 1.4); for (const [dx, dy, q] of [[-1.3, 0.12, 0.08], [1.32, -0.1, 0.06], [1.2, 0.2, 0.1], [-1.16, -0.18, 0.05]]) { ell(x + dx * w * k, y + dy * w * k, w * q * k, w * q * 0.45 * k); fill(`rgba(${BLOOD},0.88)`); } };
  const horeb = (now, f = 1, bx = 306) => { sky(1); mount(bx - 40, 184, 250, 160, 0.8, f * 0.5); earth(184, '#1d2038'); glow(bx, 210, 160, 0.25 * f); };
  const crowd = (now, f) => { for (let n = 0; n < 64; n++) f(-110 + RND[n] * 620, 220 + RND[n + 70] * 34, n); };

  return {
    doubt({ s, now }) {
      // 他心里想的：百姓一个个转身走开，光也暗下去
      const k = ramp(s, 1, 5.6); horeb(now); bush(306, 212, 0.88, now, 1); moses(188, 222, 1.45); for (let n = 0; n < 17; n++) { const x0 = 122 - (n % 6) * 19 - RND[n] * 13 - (Math.floor(n / 6) % 2) * 8, y = 206 + Math.floor(n / 6) * 19 + RND[n + 20] * 12, a = cl(k * 1.5 - RND[n + 40] * 0.5), x = x0 - a * 74; prints((t) => [lerp(x0, x + 6, t), y + 5], a, LAMP, 0.8, 0.16); folk(x, y, 1 - a * 0.55, 4.2); }
    },
    rod({ s, now, p, B }) {
      // 杖落在地上变成蛇，他往后躲；再抓住尾巴，又是一根杖
      const cast = B.p.snake === 1; let fall, m, x; if (cast) { fall = ramp(s, 0.4, 1.5); m = ramp(s, 1.6, 3.4); x = lerp(112, 44, ramp(s, 2.2, 3.4)); } else { x = lerp(44, 92, ramp(s, 0.2, 1.6)); m = 1 - ramp(s, 1.7, 3.2); fall = 1 - ramp(s, 3.2, 5); }
      sky(0.8); mount(330, 176, 260, 176, 0.7, 0.8); earth(176, '#2a2338', SAND, 0.6); bush(372, 196, 0.72, now, 1); for (let n = 0; n < 14; n++) rock(L + n * 92 + RND[n] * 30, 268 + RND[n + 9] * 16, 14, 7); const hx = x + 26; if (fall > 0.6) { ell(222, 252, 104, 9); fill('rgba(6,8,18,0.4)'); }
      rod([lerp(hx, 122, fall), lerp(250, 240, fall)], [lerp(hx, 318, fall), lerp(132, 232, fall)], m, 1.5, now); one(x, lerp(192, 210, fall * (1 - m)), GOLD, 9, 1, now); if (cast && m > 0.6) for (let n = 0; n < 3; n++) seg(x + 14 + n * 6, 206 - n * 5, x + 24 + n * 7, 203 - n * 7, GOLD, 0.8, 1.6);
    },
    bosom({ s, now, p, B }) {
      // 衣襟：那点光伸进去，再出来
      const sick = B.p.white === 1, inn = ramp(s, 0.3, 1.8), out = ramp(s, 2.6, 4.4), t = inn - out; g.fillStyle = '#12142a'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(420, 120, 330, 0.55); glow(170, 150, 260, 0.2, GOLD);
      const fold = (pts, c) => { shape(pts); g.closePath(); fill(c); ink(SAND, 1, 1.8); }, w = sick ? out : 1 - out, x = lerp(330, 176, t), y = lerp(206, 158, t), draw = () => { if (w < 0.99) light(x, y, 15, GOLD, 1 - w); scaly(x, y, 15, now, w); };
      fold([[70, -220], [64, 140, 50, 330], [318, 330], [300, 140, 296, -220]], '#3a3040'); for (let n = 0; n < 6; n++) { shape([[196 + n * 9, -220], [194 + n * 11, 140, 190 + n * 14, 330]]); ink('150,130,140', 0.4, 1.2); } if (t > 0.3) draw();
      // 一整块羊毛布披下来，直直的两幅，边上有穗子（没有腰带、没有交叉的衣领）
      const panel = (l0, l1, r0, r1, c, e) => { fold([[l0, -220], [lerp(l0, l1, 0.4), 140, l1, 330], [r1, 330], [lerp(r0, r1, 0.4), 140, r0, -220]], c); for (let n = 1; n < 7; n++) { const u = n / 7; shape([[lerp(l0, r0, u), -220], [lerp(lerp(l0, r0, u), lerp(l1, r1, u), 0.4) + Math.sin(n * 2) * 4, 140, lerp(l1, r1, u), 330]]); ink('176,140,140', 0.4, 1.2); } const x0 = e > 0 ? r0 : l0, x1 = e > 0 ? r1 : l1; for (let v = -208; v < 320; v += 9) { const q = Math.max(0, (v + 20) / 350), xx = lerp(x0, x1, v < -20 ? 0 : q); seg(xx, v, xx + e * 8, v + 5, STRAW, 0.95, 1.5); } };
      panel(262, 268, 322, 356, '#54404e', -1); panel(48, 20, 214, 204, '#5c4656', 1); for (const v of [250, 262]) { g.beginPath(); g.moveTo(26, v); g.quadraticCurveTo(110, v + 8, 206, v); ink(v === 250 ? '150,214,204' : STRAW, 0.9, 2.4); } glow(x, y, 70, 0.5 * t, GOLD); if (!sick) glow(x, y, 130, 0.8 * out, GOLD); if (t <= 0.3) draw();
    },
    pour({ s, now }) {
      // 河里取来的水，倒在裂开的干地上，落地就红了
      day(0.55); far(104, 0.7); nile(112, 156, now); reeds(-420, 820, 140, 34, 60, now, (x) => x > 120 && x < 300, 0); earth(156, '#4a3a38', SAND, 0.8); for (let n = 0; n < 26; n++) { const x = L + n * 48 + RND[n] * 20, y = 172 + RND[n + 30] * 96; path([[x, y], [x + 16, y + 5], [x + 26, y - 3], [x + 44, y + 4]]); ink('30,22,30', 0.8, 1.6); path([[x + 16, y + 5], [x + 12, y + 18], [x + 22, y + 27]]); ink('30,22,30', 0.7, 1.4); }
      const up = ramp(s, 0.2, 2), t = ramp(s, 2, 2.8), px = lerp(120, 158, up), py = lerp(150, 158, up) - Math.sin(up * Math.PI) * 26; puddle(236, 250, 88, ramp(s, 2.9, 6.4), now); if (t > 0.02) { const end = lerp(140, 248, t); g.beginPath(); g.moveTo(186, 126); g.quadraticCurveTo(230, 134, 234, Math.max(136, end)); ink('96,160,226', 1, 11); g.beginPath(); g.moveTo(186, 124); g.quadraticCurveTo(232, 132, 236, Math.max(136, end)); ink(LAMP, 0.9, 2); if (t > 0.9) { g.beginPath(); g.moveTo(234, 214); g.lineTo(236, 250); ink(BLOOD, 1, 11); } } at(px, py - 24, lerp(0, 1.25, t), () => { pot(0, 34, 66); }); moses(lerp(70, 104, up), lerp(190, 180, up), 1.6, 1, 1);
    },
    mouth({ s, now, p, B }) {
      // 话一出口就跌落在地上，像碎石子；后来火的光围着他，话成了一道道传得很远的弧
      const h = p.help; horeb(now, 1, 60); bush(60, 214, 0.86, now, 1); const mx = 184, my = 218; glow(mx, my - 4, 90, 0.6 * h); if (h > 0.02) for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1; ell(lerp(92, mx - 8, t), lerp(164, my - 4, t) - Math.sin(t * Math.PI) * 26, 2.2, 2.2); fill(`rgba(${CORE},${h * Math.sin(t * Math.PI)})`); }
      for (let n = 0; n < 40; n++) { const x = 330 + RND[n] * 400, y = 204 + RND[n + 50] * 56; folk(x, y, 0.4 + 0.6 * h, 3.4); } moses(mx, my, 1.55);
      const a = 1 - h; if (a > 0.02) for (let n = 0; n < 8; n++) { const t = B.p.help ? 1 : ramp(s, 0.2 + n * 0.45, 1.5 + n * 0.45), x = mx + 16 + t * (14 + (n % 4) * 22), y = lerp(my - 8, 236 + Math.floor(n / 4) * 11, t * t); if (t > 0) at(x, y, t * (1.35 + RND[n] * 0.4), () => { g.beginPath(); g.arc(-14, 0, 15, -0.5, 0.5); ink(GOLD, a * lerp(1, 0.55, t), 2.4); }); }
      if (h > 0.05) for (let n = 0; n < 7; n++) { const q = (now * 0.2 + n / 7) % 1, r = 20 + q * 190; g.beginPath(); for (let m = -8; m <= 8; m++) { const t = (m / 8) * 0.42; g.lineTo(mx + Math.cos(t) * (r + Math.sin(m + n) * 0.8), my - 4 + Math.sin(t) * r * 0.8); } ink(GOLD, h * Math.sin(Math.PI * q), 1.8); }
    },
    refuse({ s, now, p, B }) {
      // 他一步步往后退；火猛地高起来。很远的左边，亚伦已经从埃及上路了
      const r = p.rage; horeb(now, 1, 312); if (r > 0.02) glow(312, 150, 260, 0.6 * r, RED); bush(312, 212, lerp(0.84, 0.98, r), now, 1 + 0.55 * r); const mx = lerp(226, 116, p.back); prints((t) => [lerp(226, mx + 14, t), 234], 1, GOLD, 1.2, 0.08); moses(mx, 222, lerp(1.5, 1.25, r)); if (B.p.rage) { fade(r, () => pylon(-6, 184, 0.3)); const t = ramp(s, 2, 6.6), Q = curve([10, 196], [30, 204], [50, 196], [70, 206]), [x, y] = Q(t); prints(Q, t, AARON, 1.1, 0.12); one(x, y - 5, AARON, 6, ramp(s, 1.6, 2.4), now); }
    },
    chain({ s, now }) {
      // 话从火里到摩西，从摩西到亚伦，从亚伦到百姓
      sky(1); far(150, 0.6); earth(166, '#1d2038'); const X = [46, 128, 216], a = [ramp(s, 0.2, 1.4), ramp(s, 1.6, 2.8), ramp(s, 3, 4.4)]; bush(X[0] - 8, 214, 0.62, now, 1); const wave = (x0, x1, y, c, k, wide) => { if (k <= 0.02) return; for (let n = 0; n < 4; n++) { const q = (now * 0.32 + n / 4) % 1, r = (x1 - x0) * q; g.beginPath(); for (let m = -6; m <= 6; m++) { const t = (m / 6) * wide; g.lineTo(x0 + Math.cos(t) * r, y + Math.sin(t) * r + Math.sin(m + n) * 0.6); } ink(c, k * Math.sin(Math.PI * q), 1.9); } };
      wave(X[0] + 14, X[1] - 10, 206, CORE, a[0], 0.45); wave(X[1] + 22, X[2] - 10, 206, GOLD, a[1], 0.45); wave(X[2] + 10, 372, 210, AARON, a[2], 0.5); moses(X[1], 212, 1.5); one(X[2], 212, AARON, 7.4, 1, now); glow(X[1], 210, 46, 0.5 * a[0], GOLD); glow(X[2], 210, 46, 0.5 * a[1], AARON); for (let n = 0; n < 46; n++) { const x = 284 + RND[n] * 330, y = 184 + RND[n + 50] * 74, k = a[2]; light(x, y, 3.2 + 1.2 * k, LAMP, 0.35 + 0.65 * k); }
    },
    leave({ s, now }) {
      // 帐篷前，叶忒罗送他；他一个人先走几步
      day(0.6); desert(142, { n: 14 }); longTent(300, 206, 1.75, 0.8); longTent(470, 196, 1.2, 0.6); for (let n = 0; n < 5; n++) sheep(330 + n * 32, 254 + (n % 2) * 9, 0.62, n, 0); const k = ramp(s, 1.8, 5.4); one(232, 220, JETHRO, 8, 1, now); const mx = lerp(200, 96, k); prints((t) => [lerp(200, mx + 14, t), 240], 1, GOLD, 1.2, 0.09); moses(mx, 228, 1.45); say(222, 220, Math.PI + 0.05, now, JETHRO, ramp(s, 0.4, 1.4), 60, 12, 0.36); donkey(30, 254, 0.85, 0, 1, -1);
    },
    road({ s, now }) {
      // 一家人往左（西）走，埃及在远处
      const k = ramp(s, 0, 6.4), m = k < 0.99 ? s * 6 : 0; day(0.5); desert(148, { n: 22 }); pylon(20, 160, 0.2 + k * 0.12); const X = lerp(330, 196, k); prints((t) => [lerp(780, X + 60, t), 256], 1, STRAW, 1.1, 0.024); donkey(X, 250, 1.45, m, 0, -1); quad([[X - 26, 186], [X + 24, 184], [X + 27, 212], [X - 24, 214]], '#6a3f34', STRAW, 1, 1.4); for (let n = 0; n < 6; n++) seg(X - 22 + n * 9, 187, X - 22 + n * 9, 212, STRAW, 0.5, 1); one(X + 4, 172, ZIPPORAH, 8.4, 1, now); one(X - 15, 178, SONS, 5.2, 1, now); one(X + 21, 177, SONS, 5.8, 1, now); moses(X - 106, 226, 1.9);
    },
    hard({ s, now }) {
      // 法老的那点红光，被一块块石头围起来，只剩缝里一点红
      hall(now, { base: 214, top: 30, w: 32 }); const X = 214, Y = 176; glow(X, Y, 120, 0.5, RED); light(X, Y, 17, RED, 1 - 0.45 * ramp(s, 2, 6)); crownTable(K, 340, 222, 1.7); let n = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 4 + (r % 2); c++) { const w = 27, x1 = X - (4 + (r % 2)) * w * 0.5 + c * w, y1 = 214 - r * 18, t = ramp(s, 0.4 + n * 0.22, 1.5 + n * 0.22); n++; if (t <= 0) continue; const x = x1, q = RND[n] * 5, z = RND[n + 30] * 4; quad([[x + 1, y1], [x + 1 + q, y1 - (13 + z) * t], [x + 9 + q, y1 - (18 + z * 0.6) * t], [x + w - 3, y1 - (15 + q * 0.6) * t], [x + w - 1, y1 - 1]], n % 2 ? '#4a4660' : '#3d3a54', PALE, 1, 1.4); if (t > 0.9) seg(x + 6, y1 - 11, x + 12, y1 - 6, PALE, 0.4, 0.8); }
      moses(52, 232, 1.5); say(64, 228, -0.12, now, GOLD, 0.9 * (1 - ramp(s, 5, 6.5) * 0.3), 52, 12, 0.4);
    },
    first({ s, now }) {
      // 左边：一群百姓在同一团暖光里，被关在门里；右边：法老和他自己的长子，那点小红光摇摇欲灭
      sky(0.8); far(140, 0.5); earth(156, '#26202f', SAND, 0.5); const a = ramp(s, 0.2, 2), b = ramp(s, 3.4, 6.4); glow(92, 200, 130, 0.65 * a, GOLD); for (let n = 0; n < 34; n++) folk(20 + RND[n] * 140, 164 + RND[n + 40] * 46, 1, 3.8); for (const [x, w, h] of [[L, 604, 44], [184, 20, 116]]) { box(x, 256 - h, w, h, '#4a3a42', SAND, 1, 1.5); for (let v = 256 - h + 8, m = 0; v < 256; v += 8, m++) { seg(x, v, x + w, v, MUD, 0.5, 0.7); for (let q = x + 5 + (m % 2) * 9; q < x + w; q += 18) seg(q, v - 8, q, v, MUD, 0.45, 0.7); } }
      pharaoh(272, 206, 2.1, 1, [222, 226]); const f = 1 - b * (0.72 + 0.12 * Math.sin(now * 7)); glow(334, 220, 70, 0.4 * f, RED); light(334, 220, 9.4 * lerp(0.6, 1, f), RED, cl(f + 0.1)); ring(334, 220, 10.6, PALE, 0.8 * b, 1.2); crownTable(K, 366, 230, 0.8); { const q = g.createLinearGradient(300, 0, 410, 0); q.addColorStop(0, 'rgba(4,5,14,0)'); q.addColorStop(1, `rgba(4,5,14,${0.75 * b})`); g.fillStyle = q; g.fillRect(300, -400, R, 1100); }
    },
    night({ s, now, p, B }) {
      // 过夜的地方：那团火忽然逼到跟前，他的光缩得很小；后来火退远了，天快亮，一家人在一起
      const n0 = p.near, fr = B.p.free ? ramp(s, 0.6, 4.6) : 0; sky(1); K.dawn(0.45 * fr); desert(150, { n: 16 }); longTent(246, 206, 1.7, 0.35 + 0.3 * fr); donkey(388, 226, 0.86, 0, 0, -1); const x = lerp(108, 300, fr), y = lerp(150, 92, fr), k = lerp(0.5, 2.5, n0) * (1 - fr * 0.45); glow(lerp(130, 300, fr), 150, 230, 0.55 * n0, RED); holy(lerp(-60, 108, n0) * (1 - fr) + x * fr, y + 30 * k * 0.6, Math.max(0.4, k), now, 1 - fr * 0.55);
      const h = B.p.free ? 1 - ramp(s, 1.6, 4) : n0, mx = lerp(206, 180, h), my = 244; moses(mx, my, lerp(1.5, 0.75, h), 1 - 0.35 * h * (0.5 + 0.5 * Math.sin(now * 9)), 1); one(lerp(268, 240, fr), 232, ZIPPORAH, 7, 1, now); one(lerp(292, 262, fr), 238, SONS, 5, 1, now); one(lerp(310, 280, fr), 232, SONS, 4.4, 1, now);
    },
    flint({ s, now }) {
      // 一块敲出利刃的火石，握在绿光旁边；孩子的光在左，摩西的光在右下
      g.fillStyle = '#120f1e'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(20, 20, 260, 0.55); earth(224, '#241c2c', SAND, 0.6); const a = ramp(s, 0.3, 2), b = ramp(s, 2.6, 3.6), c = ramp(s, 4, 5.8), x = lerp(286, 196, a) + c * 60, y = lerp(210, 142, a) + c * 24; one(112, 214, SONS, 9 + b * 1.6, 1, now); glow(112, 214, 60, 0.4 * b, SONS); moses(330, 246, 1.5, 0.75 + 0.25 * c); one(x + 62, y - 26, ZIPPORAH, 12, 1, now);
      at(x, y, -0.5 - b * 0.35 * (1 - c), () => { shape([[-74, 8], [-40, -19], [8, -22], [58, -13], [70, -2], [60, 12], [10, 17], [-38, 16], [-74, 8]]); g.closePath(); fill('#6a5a50'); ink('236,224,206', 1, 1.8); quad([[-52, 3], [-34, -9], [8, -11], [54, -5], [58, 2], [8, 6], [-34, 7]], '#8a7a6a', '236,224,206', 0.8, 1.2); for (let n = 0; n < 15; n++) { const v = -60 + n * 8, y0 = v < -40 ? lerp(8, -19, (v + 74) / 34) : v < 8 ? -20.5 : lerp(-22, -13, (v - 8) / 50); g.beginPath(); g.arc(v, y0, 5, 0.3, Math.PI - 0.3); ink('236,224,206', 0.75, 1); } path([[-74, 8], [-40, -19], [8, -22], [58, -13]]); ink('255,255,255', 1, 2.6); }); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; seg(x - 52 + Math.cos(t) * 8, y + 22 + Math.sin(t) * 8, x - 52 + Math.cos(t) * 20, y + 22 + Math.sin(t) * 20, CORE, b * (1 - c), 2); }
      for (let n = 1; n < 12 * c; n++) { ell(lerp(124, 318, n / 12), 222 + Math.sin((n / 12) * Math.PI) * 26, 2, 2); fill(`rgba(${ZIPPORAH},0.95)`); }
    },
    meet({ s, now }) {
      // 上帝的山脚下，两兄弟从两边走来
      const k = ramp(s, 0.2, 4.2); sky(0.75); K.dawn(0.35 + 0.2 * k); mount(200, 190, 220, 158, 1, 0.8); earth(190, '#232038', SAND, 0.6); for (let n = 0; n < 12; n++) rock(L + n * 104 + RND[n] * 30, 264 + RND[n + 9] * 16, 16, 8); const ax = lerp(-20, 191, k), mx = lerp(420, 210, k); prints((t) => [lerp(-300, ax - 12, t), 244], 1, AARON, 1.2, 0.04); prints((t) => [lerp(720, mx + 14, t), 244], 1, GOLD, 1.2, 0.045); glow(200, 232, 90, 0.75 * ramp(s, 3.8, 5.2), GOLD); one(ax, 232, AARON, 8, 1, now); moses(mx, 232, 1.7);
    },
    tell({ s, now }) {
      // 夜里坐在一起，三个凭据一样一样摆出来：蛇、发白的手、变红的水
      sky(1); moon(52, 44, 1, 0); mount(330, 176, 220, 150, 0.8, 0.5); earth(176, '#1f2038'); const a = [0, 1, 2].map((n) => ramp(s, 0.6 + n * 1.7, 1.8 + n * 1.7)); one(174, 202, AARON, 8, 1, now); moses(226, 202, 1.7, 1, a[0] < 0.1 ? 1 : 0); say(214, 202, Math.PI, now, GOLD, 0.8, 24, 10, 0.5); fade(a[0], () => { glow(76, 246, 60, 0.3, GOLD); rod([22, 252], [122, 246], 1, 0.95, now); }); scaly(206, 246, 11, now, a[1]); fade(a[2], () => { puddle(324, 262, 44, 1, now); at(296, 236, 0.9, () => pot(0, 14, 34)); });
    },
    gather({ s, now }) {
      // 以色列人的村子，长老们从各家走出来，围到两兄弟跟前
      sky(0.85); K.dawn(0.3); far(150, 0.6); earth(158, '#241f33', SAND, 0.5); const H = [[-150, 186], [-84, 180], [-16, 184], [48, 178], [106, 174], [262, 174], [314, 178], [376, 184], [444, 180], [506, 186]]; H.forEach(([x, y]) => house(x, y, 46, 36, 0.8, '#2b2540')); palm(196, 176, 56, 0.85); for (let n = 0; n < 16; n++) { const [hx, hy] = H[(n * 3) % 10], t = Math.PI * (0.03 + ((n * 0.618) % 1) * 0.94), tx = 200 + Math.cos(t) * (78 + (n % 3) * 22), ty = 214 + Math.sin(t) * (18 + (n % 3) * 9), k = ramp(s, 0.2 + (n % 6) * 0.28, 3 + (n % 6) * 0.28); prints((q) => [lerp(hx + 23, tx, q), lerp(hy + 6, ty + 7, q)], k, LAMP, 0.7, 0.14); elder(lerp(hx + 23, tx, k), lerp(hy + 4, ty, k), 1, 5); } one(182, 212, AARON, 8, 1, now); moses(214, 212, 1.7);
    },
    signs({ s, now, p, B }) {
      const b = p.bow; day(0.25 + 0.3 * b); far(120, 0.6); earth(130, '#2a2338', SAND, 0.5); for (const [x, y] of [[-110, 152], [-50, 148], [10, 152], [346, 152], [400, 148], [456, 152]]) house(x, y, 42, 32, 0.8, '#2b2540'); if (b > 0.01) { glow(200, 10, 230, 0.5 * b, GOLD); } const a = B.p.bow ? [1, 1, 1] : [0, 1, 2].map((n) => ramp(s, 0.4 + n * 1.6, 1.7 + n * 1.6)), dim = 1 - ramp(b, 0, 0.7);
      one(176, 164, AARON, 8.4, 1, now); moses(214, 160, 1.7, 1, a[0] * dim < 0.1 || (B.p.bow && b > 0.6) ? 1 : 0); say(176, 172, 1.57, now, AARON, 1 - b, 34, 12, 0.6); fade(a[0] * dim, () => rod([34, 196], [128, 190], a[0], 0.95, now)); scaly(200, 200, 10, now, a[1] * dim); fade(a[2] * dim, () => { puddle(314, 204, 44, a[2], now); at(286, 176, 0.9, () => pot(0, 14, 32)); });
      crowd(now, (x, y, n) => { const k = cl(b * 1.6 - RND[n + 200] * 0.6), yy = y + k * 17; if (k > 0.02) { ell(x, yy + 5, 11 * k, 3 * k); fill('rgba(6,8,18,0.5)'); } light(x, yy, 4.2, k > 0.5 ? '255,232,190' : LAMP, 1); });
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { bosom: [1.6, 320, 205, 130] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
