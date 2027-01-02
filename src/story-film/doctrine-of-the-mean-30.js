// 《中庸》第 30 章的画面：孔子远承尧、舜，近守文王、武王，向上学天时，向下学水土；天地什么都载、什么都盖；四季、日月、万物、百条路、分流的河水和厚厚的土。
// 孔子 = 金光；尧、舜 = 土黄光（上古的君主，不戴周代的冠）；文王 = 紫、武王 = 宝蓝，戴小冠；别人 = 蓝白光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RND, mod } from './doctrine-of-the-mean-2.js';
import { law } from './doctrine-of-the-mean-28.js';

const YAO = '226,186,120', WU = '104,150,255';

export const BEATS = [
  { at: '远承尧、舜', set: 'far', dur: 8, p: {} },
  { at: '近守周文王', set: 'close', dur: 8, p: {} },
  { at: '向上效法天时的运行', set: 'stars', dur: 9, p: {} },
  { at: '向下顺应水土', set: 'soil', dur: 8.5, p: {} },
  { at: '没有什么不承载', set: 'hold', dur: 8.5, p: {} },
  { at: '就像四季轮流运行', set: 'four', dur: 9, p: {} },
  { at: '像太阳和月亮交替照耀', set: 'turns', dur: 8.5, p: {} },
  { at: '万物一起生长', set: 'grow', dur: 8.5, p: {} },
  { at: '各种道路一起通行', set: 'ways', dur: 8.5, p: {} },
  { at: '小的德行像河水一样', set: 'fork', dur: 8.5, p: {} },
  { at: '大的德行厚实地化育万物', set: 'deep', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, hills, ink, light, moon, path, seg, sky } = K;
  const { along, basket, bez, bird, boat, cart, crag, deer, dim, fish, glow, ground, home, hut, lake, land, line, millet, note, one, ox, pit, sage, steps, stone, sun, terrace, tree, tuft, village, year } = law(K);
  const royal = (x, y, r, c, now, a = 1) => { glow(x, y, r * 7, r * 7, c, 0.42 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), c, a); dim(a, () => { path([[x - r * 1.1, y - r * 1.3], [x - r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 1.3]]); g.closePath(); fill('#2c2448'); ink(GOLD, 0.95, 1.1); seg(x - r * 1.8, y - r * 2.2, x + r * 1.8, y - r * 2.2, GOLD, 1, 1.9); for (const e of [-1.6, 1.6]) for (let n = 1; n < 4; n++) { ell(x + e * r, y - r * 2.2 + n * r * 0.34, 0.9, 0.9); fill(`rgb(${GOLD})`); } }); };
  const old = (x, y, r, c, now, a = 1) => { glow(x, y, r * 9, r * 9, c, 0.5 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, 0.95 * a); };
  const soil = (F, c0 = '#43342a', c1 = '#1b1a26') => { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(L, F, R - L, 600); };
  /** 北斗：七颗星，绕着北极慢慢转 */
  const dipper = (cx, cy, k, t, a = 1) => { const P = [[96, -22], [98, 2], [70, 10], [62, -12], [40, -20], [20, -30], [-4, -28]].map(([x, y]) => { const X = (x - 40) * k, Y = (y - 64) * k; return [cx + X * Math.cos(t) - Y * Math.sin(t), cy + X * Math.sin(t) + Y * Math.cos(t)]; }); path(P); ink(PALE, 0.55 * a, 1.1); seg(...P[0], ...P[3], PALE, 0.55 * a, 1.1); for (const [x, y] of P) { glow(x, y, 14, 14, LAMP, 0.7 * a); light(x, y, 2.8, '255,246,220', a); } };
  return {
    /** 很远很高的山头上，两位上古圣君的光还在；一条金线翻山过岭，一直接到他脚下 */
    far({ s, now }) {
      const F = 226, P = [...bez(84, 92, 150, 104, 176, 142, 14), ...bez(176, 142, 210, 176, 290, 172, 14).slice(1), ...bez(290, 172, 372, 176, 330, 214, 12).slice(1), ...bez(330, 214, 280, 246, 226, 246, 10).slice(1)], k = ramp(s, 0.8, 6); sky(1); hills(150, L, R, 1); crag(80, 178, 150, 84); crag(-160, 178, 170, 80); crag(620, 178, 190, 76); g.fillStyle = '#17223f'; g.beginPath(); g.moveTo(L, 184); for (let x = L; x <= R; x += 12) g.lineTo(x, 172 + Math.sin(x * 0.017 + 1) * 10); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); g.fill(); ink(PALE, 0.4, 1); g.fillStyle = '#121b34'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.4, 1);
      pit(56, 97, 0.36); pit(112, 98, 0.36); pit(272, 168, 0.55); pit(204, 172, 0.45); hut(352, 210, 0.7, 0.8); old(37, 97, 6, YAO, now); old(86, 82, 6, YAO, now); const n = Math.max(2, Math.round(k * P.length)); path(P.slice(0, n)); ink(GOLD, 0.25, 8); path(P.slice(0, n)); ink(GOLD, 1, 2.6); const [a, b] = P[Math.min(P.length - 1, n - 1)]; glow(a, b, 30, 30, GOLD, 0.8); village(F, now, 230, 0.6); hut(86, F + 2, 1.1, 0.9); tree(136, F + 2, 1.1, now); glow(212, 242, 130 * ramp(k, 0.9, 1), 70, GOLD, 0.7); sage(212, 242, 11, now);
    },
    /** 离他近的是文王、武王：他们坐过的殿还在，定下的竹简一片片交到他手里，他一片片收好 */
    close({ s, now }) {
      const F = 200; land(F); village(F, now, 245, 0.5); tree(24, F + 2, 1.2, now); tree(376, F + 2, 1.2, now); terrace(200, F + 3, 130, 17, 3, 1, 58); royal(166, F - 58, 9, KING, now); royal(234, F - 58, 9, WU, now); [0, 1, 2, 3].forEach((n) => { const t = ramp(s, 0.4 + n * 1.1, 2.6 + n * 1.1), e = n % 2 ? 1 : -1, [x, y] = along(bez(200 + e * 32, F - 44, 200 + e * 90, F, [152, 248, 112, 288][n], F + 50, 16), t); if (t > 0) for (const o of [-1, 1]) note(x + o * 10.4 * lerp(0.3, 0.62, t), y, lerp(0.3, 0.62, t), 1, ramp(t, 0, 0.1)); }); glow(200, F + 34, 150, 60, GOLD, 0.4 + 0.3 * ramp(s, 5, 7)); sage(200, F + 26, 10.5, now);
    },
    /** 天上的北斗转一圈，地上就过一年：他抬头看斗柄，什么季节就做什么事 */
    stars({ s, now }) {
      const F = 206, q = lerp(0, 3.4, ramp(s, 0.4, 8.2)), snow = ramp(q, 2.7, 3.2); sky(1); glow(200, 74, 60, 60, LAMP, 0.4); light(200, 74, 3.4, '255,246,220', 1); dipper(200, 74, 0.95, -0.9 + q * 1.35); hills(F, L, R, 0.9); ground(F); village(F, now, 250, 0.8); hut(56, F + 2, 1.2, 1); year(344, F + 3, 1.35, q, now);
      path([[100, F + 16], [300, F + 16], [330, F + 78], [70, F + 78]]); g.closePath(); fill('#3f3126'); fill(`rgba(178,192,222,${0.75 * snow})`); ink('206,160,116', 0.8, 1.3); const h = ramp(q, 0.4, 1.7) * (1 - ramp(q, 2.4, 2.75)); for (let r = 0; r < 3; r++) for (let n = 0; n < 12; n++) { const x = 200 + (n - 5.5) * (17 + r * 2.4); if (h > 0.03) millet(x, F + 32 + r * 20, h * (0.95 + r * 0.12), now); else if (q < 1) { ell(x, F + 30 + r * 20, 2, 1.3); fill('rgba(236,206,140,0.95)'); } } if (snow > 0.05) for (let r = 0; r < 4; r++) { const y = F + 24 + r * 15, w = 104 + r * 8; seg(200 - w, y, 200 + w, y, '70,58,60', 0.75 * snow, 2.4); for (let n = 0; n < 13; n++) { const x = 200 + (n - 6) * (15 + r * 1.3); for (const e of [-1.6, 1.6]) seg(x, y, x + e, y - 6, '206,160,90', snow, 1.2); } } if (snow > 0) for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 10]; ell(mod(L + a * 1240 + Math.sin(now + n) * 8, 1240) + L, mod(b * 300 + now * (12 + c * 14), 300), 1.5, 1.5); fill(`rgba(240,246,255,${0.8 * snow})`); }
      const x = q < 2.6 ? 200 + Math.sin(q * 6) * 84 : lerp(200, 84, ramp(q, 2.6, 3)); sage(x, F + 16 + (q < 2.6 ? 26 : 4), 10, now); if (q > 1.9 && q < 3.4) for (let n = 0; n < Math.floor(ramp(q, 1.9, 2.8) * 4); n++) basket(92 + n * 13, F + 14, 7);
    },
    /** 水低就行船，坡上就种粟；他沿着水弯着走，不硬着来 */
    soil({ s, now }) {
      const H = 132, k = ramp(s, 0.2, 7.6), up = bez(-30, 232, 90, 160, 190, 214, 24).concat(bez(190, 214, 290, 268, 440, 196, 24).slice(1)); sky(1); hills(H, L, R, 1); ground(H); village(H, now, 200, 0.5); crag(330, H + 1, 90, 70); crag(-150, H + 1, 100, 80); const W = (d) => up.map(([x, y]) => [x, y + d]), full = [[L, 236], ...W(20), [R, 190]], full2 = [[L, 290], ...W(58), [R, 236]]; path([...full, ...full2.reverse()]); g.closePath(); fill('#24508c'); ink('150,200,255', 0.8, 1.4); for (let n = 0; n < 5; n++) { const P = W(26 + n * 6.4); path(P.filter((_, m) => mod(m - Math.floor(now * 5) + n * 7, 15) < 8)); ink('170,214,255', 0.6, 1.1); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const x = 34 + n * 13 - r * 5, y = H + 14 + r * 13; millet(x, y, (0.4 + 0.6 * ramp(k, n / 14, n / 14 + 0.3)) * (0.75 + r * 0.1), now); } hut(200, H + 14, 1, 0.9); hut(248, H + 16, 0.95, 0.9); ox(322, H + 32, 0.5, now); for (const [x, y] of [[286, 268], [310, 262], [120, 258], [150, 270], [84, 266], [366, 252]]) tuft(x, y, 1.4, now); const [bx, by] = along(W(37), 0.16 + 0.7 * k); boat(bx, by, 0.95, 1); one(bx - 4, by - 10, 5.4, 0.7);
      const Q = W(8); path(Q); ink(GOLD, 0.25, 8); path(Q); ink(GOLD, 0.95, 2.3); const [x, y] = along(Q, 0.1 + 0.7 * k); sage(x, y - 11, 10, now);
    },
    /** 地上原来空空的，山、水、树、屋、牛、人一样一样来了，地都托得住；天从上面一直盖到最边上 */
    hold({ s, now }) {
      const F = 202, on = (n) => ramp(s, 0.2 + n * 0.62, 1.4 + n * 0.62), k = ramp(s, 0.5, 7); { const q = g.createLinearGradient(0, -60, 0, F); q.addColorStop(0, '#070b19'); q.addColorStop(1, '#22335c'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } for (let n = 0; n < 340; n++) { const [a, b, c] = RND[n + 20], x = L + a * (R - L), y = -20 + b * 200; if (Math.abs(x - 200) > 640 * k + 40) continue; light(x, y, 0.7 + c * 1.5, n % 4 ? '236,240,255' : '255,226,170', 0.35 + 0.6 * c); } const drop = (n, f) => { const q = on(n); if (q > 0) dim(ramp(q, 0, 0.5), () => at(0, -26 * (1 - q), 0, f)); };
      drop(0, () => { crag(70, F + 2, 104, 104); crag(-190, F + 2, 130, 120); crag(640, F + 2, 130, 110); }); soil(F); glow(200, F + 6, 420, 26, GOLD, 0.45 * k); seg(L, F, R, F, GOLD, 0.5 + 0.5 * k, 2.4); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 90]; ell(L + a * (R - L), F + 14 + b * 90, 2 + c * 5, 1.5 + c * 3); fill('rgba(196,160,126,0.25)'); }
      drop(1, () => { g.beginPath(); g.moveTo(242, F); g.bezierCurveTo(262, F + 46, 346, F + 46, 366, F); g.closePath(); fill('#285a9c'); ink('150,200,255', 0.9, 1.3); fish(290, F + 23, 0.34, now); }); drop(2, () => { for (const [x, z] of [[140, 1.3], [384, 1.2], [-40, 1.2], [-300, 1.3], [460, 1.3], [540, 1.1], [760, 1.3]]) tree(x, F + 2, z, now); }); drop(3, () => { hut(190, F + 2, 1.15, 1); hut(-90, F + 2, 1.1, 1); hut(500, F + 2, 1.1, 1); hut(-330, F + 2, 1.1, 1); hut(715, F + 2, 1.1, 1); }); drop(4, () => ox(108, F + 1, 0.55, 0)); drop(5, () => { boat(318, F + 2, 0.72, 1); }); drop(6, () => { for (const x of [156, 226, 240, -20, 420, 580]) one(x, F - 8, 6, 0.6); });
      drop(7, () => { for (let n = 0; n < 5; n++) bird(210 + n * 26, 74 + (n % 2) * 12, 0.9, now * 3 + n); });
    },
    /** 春天开花，接着夏天长满，接着秋天转黄，接着冬天落雪：一季接着一季，把一排树走成四个样子 */
    four({ s, now }) {
      const F = 222, Q = 3.35 * ramp(s, 0.6, 8.2), C = ['255,196,206', '150,220,160', '255,160,80', '200,218,255']; land(F, 0.9); village(F, now, 215, 0.4);
      for (let n = -4; n < 9; n++) { const i = mod(n, 4), x = 56 + n * 96, on = cl(1 - Math.abs(Q - i) / 0.7), q = Math.min(Q, i + 0.12); glow(x, 160, 78, 110, C[i], 0.22 * ramp(Q, i - 0.6, i) + 0.35 * on); if (i === 3 && Q > 2.7) { ell(x, F + 6, 40, 5); fill(`rgba(222,232,252,${0.85 * ramp(Q, 2.7, 3.2)})`); } year(x, F + 6, 2.05, q, now + n);
        for (let m = 0; m < 16; m++) { const [a, b, c] = RND[(n + 4) * 16 + m], t = mod(b + now * (0.1 + c * 0.06), 1), X = x - 40 + a * 80 + Math.sin(now * 1.3 + m) * 4; if (i === 3 && Q > 2.6) { ell(X, 78 + t * 146, 1.7, 1.7); fill(`rgba(240,246,255,${0.9 * ramp(Q, 2.6, 3)})`); } if (i === 2 && Q > 1.8 && m < 7) at(X, 134 + t * 88, t * 6 + m, () => { ell(0, 0, 3.4, 1.8); fill(`rgba(240,150,70,${0.9 * ramp(Q, 1.8, 2.2)})`); }); } }
      line(() => F + 40, L, 56 + 288 * (Q / 3.35), 0.9); sage(56 + 288 * (Q / 3.35), F + 28, 10, now);
    },
    /** 日头落下去，月亮就升起来；白天有人种田，夜里窗口亮着，照的是同一片地 */
    turns({ s, now }) {
      const F = 212, t = ramp(s, 0.2, 8.2) * 1.36 + 0.18, day = t < 1 ? Math.sin(Math.PI * t) : 0, m = t - 0.92; sky(1 - 0.5 * day); if (t < 1.06) { dawn(0.35 + 0.65 * day); const x = lerp(20, 380, t), y = F + 6 - Math.sin(Math.PI * Math.min(1.1, t)) * 150; glow(x, y, 150, 130, ORA, 0.8 * cl(day * 2)); sun(x, y, 20); } if (m > 0) moon(lerp(20, 380, m), F + 6 - Math.sin(Math.PI * Math.min(1, m)) * 150, 1); hills(F, L, R, 1); ground(F); lake(F + 44, now, L, R); const nt = 1 - cl(day * 2.2); village(F, now, 235, 0.15 + 0.85 * nt); for (const [x, z] of [[60, 1.1], [116, 1.25], [292, 1.2], [350, 1.1]]) hut(x, F + 2, z, 0.1 + 0.9 * nt); tree(176, F + 2, 1.2, now); tree(236, F + 2, 1.1, now); for (let n = 0; n < 40; n++) millet(L + n * 31, F + 22, 1, now); for (const x of [140, 206, 262]) one(lerp(x, x < 200 ? 116 : 292, nt), F + 26 - 12 * nt, 6, 0.4);
      if (m > 0.05 && t > 1.08) glow(lerp(20, 380, m), F + 62, 60, 26, '230,236,255', 0.5); 
    },
    /** 林子里、水边，高的矮的、跑的飞的一起长大，谁也不挤谁 */
    grow({ s, now }) {
      const F = 214, k = ramp(s, 0.2, 7), z = (a, b) => lerp(0.3 + a * 0.6, 1, ramp(k, b, b + 0.65)); land(F); crag(330, F + 1, 100, 96); crag(-200, F + 1, 110, 100); lake(F + 34, now, 214, R); path([[212, 600], [212, F + 26], [232, F + 32], [250, F + 48], [276, F + 58], [290, F + 90], [300, 600]]); g.closePath(); fill('#121b34'); path([[212, F + 27], [232, F + 32], [250, F + 48], [276, F + 58], [290, F + 90]]); ink(PALE, 0.5, 1.1); for (const [x, a, b] of [[36, 2.2, 0], [150, 1.8, 0.15], [96, 1.1, 0.3], [-70, 2, 0.1], [-150, 1.4, 0.2], [-300, 2, 0], [470, 2, 0.1], [560, 1.4, 0.2], [720, 2, 0]]) tree(x, F + 3, a * z(0.2, b), now); for (const [x, y, a, b] of [[62, 40, 1.8, 0.1], [118, 24, 1.6, 0.3], [186, 30, 2, 0.2], [20, 52, 2, 0.3], [160, 60, 2, 0.1], [92, 64, 1.7, 0.2], [230, 18, 1.8, 0.3], [386, 22, 1.8, 0.2], [-90, 40, 2, 0], [-260, 40, 2, 0.1]]) tuft(x, F + y, a * z(0.15, b), now); for (let n = 0; n < 6; n++) millet(196 + n * 9, F + 12, z(0.12, 0.3) * 1.1, now);
      deer(50, F + 32, 0.95 * z(0.5, 0.1), now, 0.5); deer(140, F + 44, 0.75 * z(0.35, 0.2), now, 0); ox(302, F + 14, 0.66 * z(0.45, 0.1), 0); fish(318, F + 52, 0.55 * z(0.3, 0.1), now); fish(364, F + 60, 0.42 * z(0.3, 0.2), now + 2); for (let n = 0; n < 4; n++) bird(150 + n * 40 + Math.sin(now * 0.5 + n) * 10, 72 + (n % 2) * 18, 1.05 * z(0.4, 0.2), now * 3 + n); glow(180, F, 260, 70, GOLD, 0.35 * k);
    },
    /** 山路上的人、大路上的车、水里的船、天上的鸟，各走各的，谁也没有撞着谁 */
    ways({ s, now }) {
      const H = 126, k = ramp(s, 0, 8.2); sky(1); hills(H, L, R, 1); ground(H); village(H, now, 200, 0.4); crag(70, H + 34, 170, 116); crag(-260, H + 34, 180, 110); crag(640, H + 34, 180, 104); g.fillStyle = '#111a33'; g.fillRect(L, H + 34, R - L, 500); seg(L, H + 34, R, H + 34, PALE, 0.4, 1); hut(236, H + 36, 1, 0.9); hut(290, H + 36, 1.05, 0.9); tree(344, H + 36, 1.1, now); const P = [...bez(-6, H + 34, 60, H + 6, 100, H + 4, 10), ...bez(100, H + 4, 40, H - 22, 66, H - 58, 10).slice(1)]; path(P); ink(GOLD, 0.85, 1.9); for (const d of [0, 0.32]) { const [x, y] = along(P, cl(0.1 + d + k * 0.55)); one(x, y - 6, 5, 0.6); }
      const y = H + 70; path([[L, y - 9], [R, y - 9], [R, y + 14], [L, y + 14]]); g.closePath(); fill('#3f3126'); ink('206,160,116', 0.8, 1.2); for (const [a, c] of [[-20, ORA], [-300, LAMP], [290, LAMP], [560, ORA]]) { const x = a + 150 * k; cart(x, y + 5, 0.92, s * 7, x * 0.07); light(x - 2, y - 28, 5, c, 1); } for (const [a, b] of [[60, 0], [-160, 1], [430, 0]]) one(a + 110 * k * (b ? -1 : 1) + 90, y - 13, 5.6, 0.4);
      lake(H + 92, now, L, R); for (const [a, b, e] of [[330, 24, -1], [70, 40, 1], [-240, 26, 1], [620, 40, -1]]) { const x = a + e * 170 * k; boat(x, H + 92 + b, 1.05, e); one(x - 5 * e, H + 82 + b, 5.6, 0.5); } for (let n = 0; n < 6; n++) bird(400 - 300 * k + n * 24, 34 + Math.abs(n - 2) * 9, 0.95, now * 3 + n);
    },
    /** 山里一条河下来，分成一条条小水，流到每一块田、每一家门口，流个不停 */
    fork({ s, now }) {
      const H = 118, k = ramp(s, 0.1, 6.4); sky(1); hills(H, L, R, 1); ground(H); crag(200, H + 4, 150, 100); crag(20, H + 4, 90, 60); crag(390, H + 4, 90, 60); crag(-200, H + 4, 130, 84); crag(600, H + 4, 130, 84);
      const T = [[-250, 290], [-60, 292], [66, 294], [156, 296], [246, 296], [338, 294], [470, 292], [660, 290]]; T.forEach(([x], n) => { if (n > 6) return; const cx = (x + T[n + 1][0]) / 2, w = Math.min(38, (T[n + 1][0] - x) * 0.3), q = ramp(k, 0.55, 1); path([[cx - w * 0.72, 220], [cx + w * 0.72, 220], [cx + w, 262], [cx - w, 262]]); g.closePath(); fill('#3a2d24'); ink('196,150,110', 0.7, 1); for (let r = 0; r < 3; r++) for (let m = 0; m < 4; m++) millet(cx + (m - 1.5) * w * 0.42, 232 + r * 14, (0.25 + 0.75 * q) * 0.95, now); if (n > 0 && n < 6) hut(cx, 210, 0.6, 0.3 + 0.7 * q); });
      const V = (P, w0, w1, a, b) => { const m = Math.max(2, Math.round(P.length * ramp(k, a, b))); if (ramp(k, a, b) <= 0) return; const A = [], B = [], D = P.slice(0, m); D.forEach(([x, y], n) => { const w = lerp(w0, w1, n / P.length), [px, py] = P[Math.min(P.length - 1, n + 1)], [ox1, oy1] = P[Math.max(0, n - 1)], l = Math.hypot(px - ox1, py - oy1) || 1, nx = -(py - oy1) / l, ny = (px - ox1) / l; A.push([x + nx * w, y + ny * w]); B.push([x - nx * w, y - ny * w]); }); path([...A, ...B.reverse()]); g.closePath(); fill('#2f6ab4'); ink('160,210,255', 0.9, 1.2); path(D.filter((_, n) => mod(n - Math.floor(now * 9), 9) < 5)); ink('214,236,255', 0.8, 1.2); };
      const my = (x) => 170 + Math.sin(x * 0.035) * 4; for (const e of [-1, 1]) { const P = bez(200, 144, 200 + e * 12, 166, 200 + e * 46, my(200 + e * 46), 8); for (let x = 200 + e * 58; x > L && x < R; x += e * 12) P.push([x, my(x)]); V(P, 6.5, 4.5, 0.3, 0.72); } T.forEach(([x], m) => { const P = []; for (let y = my(x); y < 300; y += 5) P.push([x + Math.sin((y - my(x)) * 0.05 + m) * 5 - Math.sin(m) * 5, y]); V(P, 4, 3.2, 0.5 + 0.05 * Math.abs(m - 3.5), 0.8 + 0.05 * Math.abs(m - 3.5)); }); V(bez(196, 44, 214, 92, 200, 146, 24), 1.4, 8, 0, 0.34);
    },
    /** 看得见厚厚的土了：底下一片金色的暖，往上送到每一条根，地上什么都长了起来 */
    deep({ s, now }) {
      const F = 156, k = ramp(s, 0.2, 7.6), z = (b) => ramp(k, b, b + 0.55); { const q = g.createLinearGradient(0, -60, 0, F); q.addColorStop(0, '#070b19'); q.addColorStop(1, '#25365e'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } for (let n = 0; n < 200; n++) { const [a, b, c] = RND[n + 60]; light(L + a * (R - L), b * 130, 0.6 + c * 1.3, '236,240,255', 0.3 + 0.6 * c); } hills(F, L, R, 0.8); soil(F, '#5a4230', '#2a1f22'); for (const d of [26, 58, 92]) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, F + d + Math.sin(x * 0.02 + d) * 5]); path(P); ink('220,176,130', 0.3, 1.2); } for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 130]; ell(L + a * (R - L), F + 12 + b * 120, 2 + c * 5, 1.5 + c * 3); fill('rgba(220,180,140,0.22)'); } for (let x = -360; x < 820; x += 140) glow(x, F + 120, 170, 80 * (0.4 + 0.6 * k), GOLD, 0.6);
      const X = [[34, 2], [86, 0.9], [134, 1.4], [200, 2.4], [262, 1.2], [314, 1.7], [370, 1.3], [-40, 1.6], [-120, 2.2], [-210, 1.4], [-310, 2], [450, 2], [530, 1.3], [620, 2.2], [730, 1.6]]; X.forEach(([x, w], n) => { const q = z((n % 4) * 0.12); for (const e of [-1, -0.35, 0.35, 1]) { const P = bez(x, F + 2, x + e * 6, F + 22 * w, x + e * 17 * w, F + 36 * w + 6, 8); path(P); ink(GOLD, 0.3 + 0.65 * k, 1.6); } for (let m = 0; m < 4; m++) { const t = mod(now * 0.28 + m / 4 + n * 0.13, 1); light(x + Math.sin(t * 5 + m) * 5, lerp(F + 124, F + 4, t), 1.9, GOLD, 0.95 * Math.sin(Math.PI * t)); } if (q > 0.02) tree(x, F + 3, w * q, now); }); for (let n = 0; n < 90; n++) { const x = L + n * 13.8; if (n % 2) millet(x, F + 3, 0.9 * z(0.2), now); else tuft(x, F + 3, 1.2 * z(0.1), now); } hut(234, F + 2, 0.95 * z(0.25) + 0.01, 1); if (k > 0.5) { deer(104, F + 1, 0.62 * ramp(k, 0.5, 0.8), now, 0); deer(346, F + 1, 0.56 * ramp(k, 0.55, 0.85), now, 0.6); for (let n = 0; n < 4; n++) bird(90 + n * 60, 48 + (n % 2) * 14, 0.95 * ramp(k, 0.5, 0.8), now * 3 + n); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
