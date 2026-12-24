// 《法句经》第 12 章（自己品）十首偈的画面。全章只讲「自己」：先自己过了河再叫人过，拴住自己那匹马，靠别人的撑棍会断、脚下的高地不会；
// 害自己的也是自己：石头里长出来的金刚石、缠死大树的藤、一结果就死的竹子。蓝白 = 还没定下来的心，红 = 恶，金 = 清净了。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, VIO, mod, startOf } from './dhammapada-8.js';
import { dhp2 } from './dhammapada-10.js';

export const BEATS = [
  { at: '如果你知道自己是可爱惜的', set: 'guard', dur: 7, p: {} },
  { at: '一生的三个阶段里', set: 'watch', dur: 8, p: {} },
  { at: '先把自己安放在合适的地方', set: 'teach', dur: 7.5, p: {} },
  { at: '你怎么教别人', set: 'ford', dur: 7.5, p: {} },
  { at: '自己调伏好了，才能', set: 'horse', dur: 8, p: {} },
  { at: '自己才是自己的依靠', set: 'lean', dur: 7, p: {} },
  { at: '就得到了难得的依靠', set: 'isle', dur: 7.5, p: {} },
  { at: '从自己生出来', set: 'stone', dur: 7, p: { grow: 1 } },
  { at: '就像金刚石碾碎', set: 'stone', dur: 7, p: { grow: 1, grind: 1 } },
  { at: '就像蔓藤缠满了', set: 'vine', dur: 7.5, p: { wrap: 1 } },
  { at: '正是他的仇人', set: 'vine', dur: 7, p: { wrap: 1, dead: 1 } },
  { at: '不好的、对自己有害的事', set: 'slope', dur: 6.5, p: { down: 1 } },
  { at: '对自己有益的好事', set: 'slope', dur: 8, p: { down: 1, up: 1 } },
  { at: '仗着自己的坏见解', set: 'revile', dur: 7, p: {} },
  { at: '他结出果实来', set: 'bamboo', dur: 7.5, p: {} },
  { at: '恶是自己作的', set: 'stain', dur: 8, p: { mud: 1 } },
  { at: '清净不清净', set: 'stain', dur: 7.5, p: { mud: 1, wash: 1 } },
  { at: '不要为了别人的事', set: 'field', dur: 7.5, p: { away: 1 } },
  { at: '认清了自己的目标', set: 'field', dur: 7.5, p: { away: 1, home: 1 } },
];
const START = startOf(BEATS);

const sets = (K) => {
  const { g, dawn, horse, moon, sky, water } = K, D = dhp2(K);
  const { at, cloud, curve, dim, ell, fill, flame, flower, glow, grass, ground, gust, hills, hut, ink, light, mind, path, rays, ring, rock, rod, seat, seg, shape, smoke, tracks, tree, waves } = D;
  const shade = (x, y, w = 18) => { ell(x, y, w, w * 0.24); fill('rgba(4,7,16,0.7)'); };
  /** 一颗天然的八面体金刚石 */
  const diamond = (x, y, r, rot, a = 1) => { if (r < 1) return; at(x, y, rot, () => { const P = [[0, -r * 1.2], [r * 0.95, r * 0.05], [0, r * 1.2], [-r * 0.95, -r * 0.05]], M = [-r * 0.22, r * 0.2]; g.globalAlpha = a; [['#7f8ea4', 0, 1], ['#5a6880', 1, 2], ['#465268', 2, 3], ['#9aa8ba', 3, 0]].forEach(([c, m, n]) => { const u = P[m], v = P[n], b = 1.13; shape([u, [(u[0] + v[0]) / 2 * b, (u[1] + v[1]) / 2 * b, v[0], v[1]], M]); g.closePath(); fill(c); ink('226,230,240', 0.7, 0.9); }); for (let q = 0; q < 6; q++) { const [e, h] = RND[q + 77]; seg((e - 0.5) * r * 0.8, (h - 0.5) * r, (e - 0.5) * r * 0.8 + r * 0.16, (h - 0.5) * r + r * 0.05, '30,36,54', 0.6, 0.8); } g.globalAlpha = 1; }); };
  /** 一根竹子：节、叶 */
  const cane = (x, y, h, now, m, brown, bow = 0) => { const px = (u) => x + (RND[m][0] - 0.5) * 26 * u + bow * u * u * 60 + Math.sin(now * 0.9 + m) * 3 * u, py = (u) => y - h * u + Math.abs(bow) * u * u * 40, n = 7, c = brown > 0.5 ? '190,160,110' : LEAF; for (let q = 0; q < n; q++) { const a = q / n, b = (q + 1) / n; seg(px(a), py(a), px(b), py(b), c, 1, 7 - q * 0.6); seg(px(a), py(a), px(b), py(b), brown > 0.5 ? '70,54,44' : '28,60,58', 1, 4.6 - q * 0.5); seg(px(b) - 4, py(b), px(b) + 4, py(b), c, 1, 1.6); } return [px, py]; };
  const spear = (x, y, t, l, c, a = 1) => at(x, y, t, () => { shape([[0, 0], [l * 0.4, -l * 0.16, l, 0], [l * 0.4, l * 0.16, 0, 0]]); g.closePath(); fill(`rgba(${c},${0.35 * a})`); ink(c, a, 1); });

  return {
    guard({ s, now }) {
      sky(0.8); hills(226); ground(228); const k = ramp(s, 1.4, 5), X = 200; gust(now, 0.75 - 0.3 * k, 1, 20, 220); grass(236, 280, 50);
      // 风里的一点火苗：石头一块块围起来，火就站直了
      const lean = (1 - k) * (0.7 + 0.25 * Math.sin(now * 6)); glow(X, 206, 50 + 90 * k, 44 + 60 * k, GOLD, 0.6); D.lamp(X, 236, 2.2, now, 0); at(X + 23, 200, lean, () => flame(0, 6, 20 + 22 * k, now, 2)); [[-62, 238, 15], [-46, 250, 16], [-18, 257, 15], [14, 258, 16], [44, 251, 16], [66, 239, 15], [-70, 216, 14], [-58, 197, 13], [-74, 180, 12]].forEach(([x, y, r], n) => { const q = ramp(k * 1.5 - n * 0.06, 0, 0.7); rock(X + x + (x < 0 ? -1 : 1) * 160 * (1 - q), lerp(262, y, q), r, n, '#33405f', PALE); }); if (k > 0.8) rays(X + 23, 192, 26, 44, now, ramp(k, 0.8, 1));
    },
    watch({ s, now }) {
      sky(1); hills(226); ground(228); const k = ramp(s, 0.2, 7), t = lerp(-0.92, 0.72, k), mx = 200 + Math.sin(t) * 190, my = 172 - Math.cos(t) * 128, awake = ramp(k, 0.42, 0.56);
      // 一个夜晚分三段；月亮走过第一段时他还睡着，走到第二段他醒了，点上灯
      g.save(); g.setLineDash([2, 7]); path(Array.from({ length: 30 }, (_, n) => { const q = lerp(-1, 1, n / 29); return [200 + Math.sin(q) * 190, 172 - Math.cos(q) * 128]; })); ink(PALE, 0.45, 1.2); g.restore(); [[-0.66, 40], [0, 200], [0.66, 360]].forEach(([q], n) => { const lit = cl(1 - Math.abs(t - q) / 0.36, 0, 1); glow(200 + Math.sin(q) * 190, 172 - Math.cos(q) * 128, 60, 50, LAMP, 0.25 * lit); }); moon(mx, my, 1);
      glow(200, 214, 60 + 130 * awake, 40 + 60 * awake, GOLD, 0.6 * awake); hut(88, 230, 96, 92, awake * 0.7, now); path([[166, 244], [172, 236], [234, 236], [228, 244]]); g.closePath(); fill('#5a4630'); ink(ORA, 0.9, 1.2); D.lamp(262, 246, 1.5, now, awake); light(200, lerp(231, 208, awake), 9, LAMP, 0.4 * (1 - awake)); mind(200, lerp(231, 208, awake), 9, now, { gold: awake, a: 0.45 + 0.55 * awake }); rays(200, 208, 15, 28, now, awake); if (awake < 0.9) for (let n = 0; n < 2; n++) { const q = mod(now * 0.25 + n / 2, 1); shape([[214 + q * 14, 220 - q * 22], [220 + q * 14, 214 - q * 22, 226 + q * 14, 221 - q * 22]]); ink(LAMP, 0.7 * Math.sin(Math.PI * q) * (1 - awake), 1.3); }
    },
    teach({ s, now }) {
      sky(1); hills(214); ground(216); tree(204, 218, 1.9, now, 1); const sit = ramp(s, 0.4, 3), t = ramp(s, 3, 6.6), X = lerp(40, 200, sit), Y = lerp(224, 212, sit); seat(200, 230, 32); grass(236, 282, 40);
      // 先自己坐稳，自己亮起来；光才照到后来的人身上，一个一个亮
      glow(200, 214, 40 + 220 * t, 30 + 70 * t, GOLD, 0.55 * sit); mind(X, Y, 10, now, { gold: sit }); rays(200, 212, 16, 30, now, ramp(s, 2.6, 3.4)); [[98, 250], [146, 262], [200, 268], [256, 262], [304, 250], [58, 262], [346, 264]].forEach(([x, y], n) => { const d = ramp(t * 1.5 - n * 0.09, 0, 0.8), e = x < 200 ? -1 : 1, px = lerp(x + e * 190, x, ramp(s, 1.8 + n * 0.1, 3.8 + n * 0.1)); shade(px, y + 9, 13); mind(px, y, 6.4, now, { gold: d }); });
    },
    ford({ s, now }) {
      sky(1); hills(170); ground(172); const P = [[58, 206], [112, 222], [166, 208], [222, 224], [276, 208], [338, 214]], k = ramp(s, 0.4, 3.8) * 5, f = ramp(s, 3.2, 7) * 5;
      // 他先踩着石头自己走过河，别人才一个个跟着他的脚印过
      shape([[132, 172], [146, 196, 96, 222], [30, 250, 6, 300]]); g.lineTo(404, 300); g.quadraticCurveTo(376, 252, 314, 224); g.quadraticCurveTo(268, 198, 290, 172); g.closePath(); fill('#1f3f70'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 22; n++) { const y = 180 + (n * 29) % 112, x = 100 + mod(RND[n][0] * 190 + now * 16, 190); shape([[x, y], [x + 8, y - 4, x + 16, y], [x + 24, y + 4, x + 32, y]]); ink(LAMP, 0.45, 1); } P.slice(1, 5).forEach(([x, y], n) => { ell(x, y + 12, 21, 8); fill('#4a5470'); ink(PALE, 1, 1.3); ell(x, y + 11, 8, 2.6); fill(`rgba(${GOLD},${0.8 * ramp(k, n + 0.7, n + 1)})`); }); tree(388, 188, 1.1, now, 1); tree(-20, 192, 1.2, now, 1);
      const pos = (u) => { u = cl(u, 0, 4.999); const i = Math.floor(u), q = ease(u % 1); return [lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q) - Math.sin(Math.PI * q) * 20]; }; for (let n = 3; n >= 1; n--) { const u = f - n * 0.95, [x, y] = u > 0 ? pos(u) : [58 - n * 20, 206 + (n % 2) * 14]; mind(x, y, 6.4, now, { gold: cl(u / 2, 0, 1) }); } const [x, y] = pos(k); glow(x, y, 70, 54, GOLD, 0.55); mind(x, y, 9, now, { gold: 1 }); rays(x, y, 14, 26, now, ramp(s, 3.8, 4.6));
    },
    horse({ s, now }) {
      sky(0.9); hills(228); ground(230); const k = ramp(s, 2.6, 6), wild = 1 - k, X = 210; grass(240, 284, 46); glow(X, 180, 150, 110, k > 0.5 ? GOLD : RED, 0.3 + 0.2 * Math.abs(k - 0.5)); const rear = wild * (0.55 + 0.2 * Math.sin(now * 2.6));
      // 心里那匹马直立起来乱踢；他坐在上面不松手，马慢慢落下来，站稳了
      if (wild > 0.1) for (let n = 0; n < 10; n++) { const q = mod(now * 0.9 + n / 10, 1); ell(X - 40 - q * 60 + (n % 3) * 40, 240 - q * 22, 4 + q * 8, 3 + q * 5); fill(`rgba(190,170,150,${0.4 * (1 - q) * wild})`); } at(X - 38, 242, -rear, () => horse(38, 0, 1.9, wild > 0.1 ? now * 7 * wild : 0.4, 1, ['#2c3a62', LAMP, k > 0.6 ? GOLD : RED])); const c = Math.cos(-rear), d = Math.sin(-rear), ox = 36, oy = -88, mx = X - 38 + ox * c - oy * d, my = 242 + ox * d + oy * c; mind(mx, my, 9.5, now, { gold: k, red: 0.25 * wild }); rays(mx, my, 15, 27, now, ramp(k, 0.8, 1)); if (wild > 0.2) for (let n = 0; n < 5; n++) { const a = -1.9 + n * 0.32; seg(mx + Math.cos(a) * 18, my + Math.sin(a) * 18, mx + Math.cos(a) * 27, my + Math.sin(a) * 27, LAMP, wild, 1.6); }
    },
    lean({ s, now }) {
      sky(0.7); hills(226); ground(228); gust(now, 0.55, 1, 10, 210); const br = ramp(s, 2.4, 4.6), X = 176;
      // 靠在别人撑来的棍子上：别人一走，棍子断了，他就滚下来
      for (const [x, t, n] of [[262, -0.62, 0], [292, -0.8, 1], [240, -0.42, 2]]) { const f = ramp(br * 1.4 - n * 0.14, 0, 0.8), len = 74 + n * 12; if (f < 0.05) rod(x, 246, len, t); else { rod(x, 248, len * 0.42, lerp(t, -1.5, f)); rod(x - 34 - n * 14, lerp(190, 254 + n * 5, f * f), len * 0.4, t - f * (1.4 + n)); } } const go = ramp(s, 1.4, 4.4); for (const [x, n] of [[292, 0], [324, 1], [268, 2]]) mind(x + 220 * go, 236 + (n % 2) * 10, 6.6, now + n, { a: 1 - ramp(s, 4, 5) });
      const y = lerp(182, 244, br * br); mind(lerp(204, 128, br), y, 10, now, { a: 1 - 0.45 * br }); if (br > 0.8) for (let n = 0; n < 6; n++) { const a = -2.8 + n * 0.45; seg(128 + Math.cos(a) * 16, 244 + Math.sin(a) * 13, 128 + Math.cos(a) * 25, 244 + Math.sin(a) * 20, LAMP, 0.8 * (1 - ramp(s, 5, 6.5)), 1.4); }
    },
    isle({ s, now }) {
      sky(1); const k = ramp(s, 0.8, 4.6), up = lerp(64, 0, k); g.fillStyle = '#16305a'; g.fillRect(L, 206, R - L, 200); seg(L, 206, R, 206, LAMP, 0.7, 1);
      // 四面大水，脚下自己的一块高地升出来；浪打在上面，他不动
      dim(1, () => { g.save(); g.beginPath(); g.rect(L, -100, R - L, 366); g.clip(); shape([[56, 280 + up], [96, 236 + up, 134, 230 + up], [160, 204 + up, 204, 206 + up], [250, 200 + up, 276, 230 + up], [318, 238 + up, 352, 280 + up]]); g.closePath(); fill('#33405f'); ink(GOLD, 1, 1.8); for (const [a, b, c, d] of [[120, 248, 160, 240], [180, 226, 214, 230], [240, 244, 288, 250], [150, 262, 206, 256]]) path([[a, b + up], [(a + c) / 2, d + up - 6], [c, d + up]]), ink(PALE, 0.5, 1); g.restore(); }); for (let r = 0; r < 5; r++) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, 226 + r * 17 + Math.sin(x * 0.045 + now * (1.4 + r * 0.2) + r) * 4]); path(pts); ink(LAMP, x0(r), 1.2); }
      for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { const q = mod(now * 0.5 + n / 5, 1); ell(204 + e * (112 + q * 30 + n * 3), 254 - Math.sin(Math.PI * q) * 26, 2.4, 2.4); fill(`rgba(${LAMP},${0.8 * k * (1 - q)})`); } const Y = 190 + up; glow(204, Y, 90 + 90 * k, 70 + 50 * k, GOLD, 0.55); mind(204, Y, 10.5, now, { gold: ramp(k, 0.3, 1) }); rays(204, Y, 17, 34, now, k); waves(204, Y, 22, 170, now, ramp(k, 0.7, 1));
    },
    stone({ now, p }) {
      sky(0.7); hills(240); ground(242); const w = p.grow, q = p.grind, X = 200; glow(X, 180, 170, 110, RED, 0.25 + 0.3 * w);
      // 一颗打磨过的石珠；自己里面长出金刚石，从里往外把它碾成粉
      g.save(); g.translate(X, 172); g.scale(1.42, 0.86); g.translate(-X, -172); const CUT = [0.2, 1.15, 1.7, 2.75, 3.5, 4.0, 5.1, 5.65, 0.2 + TAU]; for (let n = 0; n < 8; n++) { const a = CUT[n], b = CUT[n + 1], m = (a + b) / 2, r = 62, f = ramp(q * 1.5 - RND[n][0] * 0.4, 0, 1), fx = Math.cos(m) * (2 * w + 70 * f), fy = f > 0 ? Math.sin(m) * 2 + f * f * (76 - Math.sin(m) * 46) : Math.sin(m) * 2 * w; at(X + fx, 172 + fy, f * (RND[n][1] - 0.5) * 3, () => { g.save(); g.scale(1 - 0.5 * f, 1 - 0.5 * f); const jag = (t, k) => [Math.cos(t + k) * r * 0.55, Math.sin(t + k) * r * 0.55]; g.beginPath(); g.moveTo(0, 0); g.lineTo(...jag(a, RND[n][2] * 0.3 - 0.15)); g.arc(0, 0, r, a, b); g.lineTo(...jag(b, RND[(n + 1) % 8][2] * 0.3 - 0.15)); g.closePath(); fill('#8a4a3c'); if (f > 0) ink('255,206,220', 0.9, 1.3); else { g.beginPath(); g.moveTo(0, 0); g.lineTo(...jag(a, RND[n][2] * 0.3 - 0.15)); g.lineTo(Math.cos(a) * r * lerp(0.5, 1, w), Math.sin(a) * r * lerp(0.5, 1, w)); ink('24,10,20', w, 2.4); } g.restore(); }); } if (q < 0.02) { g.save(); ell(X, 172, 62, 62); g.clip(); for (const b of [-44, -34, 30, 46]) { shape([[X + b, 104], [X + b + (b < 0 ? -13 : 13), 172, X + b, 240]]); ink('255,232,214', 0.75, 3); } g.restore(); ell(X, 172, 63, 63); ink('255,206,190', 1, 2); } g.restore(); if (q < 0.02) for (const e of [-1, 1]) { ell(X + e * 88, 172, 3.4, 9); fill('#0c1226'); ink('255,206,190', 1, 1.2); shape([[X + e * 88, 172], [X + e * 130, 176, X + e * 150, 214], [X + e * 170, 254, X + e * 420, 256]]); ink(ORA, 1, 2.2); }
      if (q < 0.02) { g.save(); shape([[158, 158], [166, 128, 196, 120]]); ink('255,240,244', 0.8, 3); g.restore(); } diamond(X, lerp(172, 196, q), 5 + 19 * w + 12 * q, 0.3 + q * Math.sin(now * 3) * 0.22); for (const [x, y, r, t] of [[-34, 14, 9, -0.7], [30, -16, 11, 0.9], [22, 20, 7, -0.2]]) diamond(X + x, lerp(172, 206, q) + y, r * w * (1 + 0.3 * q), t); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 40]; ell(X + (a - 0.5) * 210 * q, 256 - b * b * 20 * q + 8 * c, 1.6 + c * 2.2, 1.4 + c); fill(`rgba(226,176,196,${q})`); } if (q > 0.1 && q < 0.95) for (let n = 0; n < 12; n++) { const t = mod(now * 1.5 + n / 12, 1), a = (n / 12) * TAU; ell(X + Math.cos(a) * (46 + t * 60), 190 + Math.sin(a) * (30 + t * 30), 2, 2); fill(`rgba(255,206,220,${1 - t})`); }

    },
    vine({ now, p }) {
      sky(0.8); hills(236); ground(238); const w = p.wrap, d = p.dead, X = 176; glow(X, 130, 130, 120, RED, 0.35 * w * (1 - 0.5 * d)); moon(334, 48, 1);
      // 娑罗树又高又直；藤从自己脚下长起来，一圈圈缠满，树就枯了
      path([[X - 12, 240], [X - 7, 96], [X + 7, 96], [X + 12, 240]]); g.closePath(); fill(d > 0.5 ? '#4a3f3a' : '#4a3a30'); ink(d > 0.5 ? '176,160,150' : ORA, 1, 1.6); for (const [x, y, r] of [[-34, 92, 27], [32, 94, 28], [-22, 58, 28], [24, 56, 27], [0, 28, 24], [0, 74, 28]]) { ell(X + x, y + d * 6, r * (1 - 0.45 * d), r * 0.8 * (1 - 0.45 * d)); fill(d > 0.5 ? '#3a3230' : '#1c3f3a'); ink(d > 0.5 ? '150,130,110' : LEAF, 1 - 0.3 * d, 1.4); } if (d > 0.2) for (const [a, b] of [[-46, 44], [-28, 14], [0, -2], [30, 14], [50, 46]]) seg(X, 100, X + a, b, '176,160,150', d, 2.4); for (let n = 0; n < 16; n++) { const q = ramp(d * 1.5 - RND[n][0] * 0.5, 0, 1); if (q > 0) at(X + (RND[n][1] - 0.5) * 130, lerp(70, 246 + RND[n][2] * 12, q), n + now * (1 - q), () => { ell(0, 0, 6, 2.6); fill('#6b4a2d'); ink(ORA, 0.8, 0.8); }); }
      for (let m = 0; m < 2; m++) { const pts = [], n = 90, end = Math.floor(n * ramp(w * 1.2 - m * 0.1, 0, 1)); for (let q = 0; q <= end; q++) { const u = q / n, r = u < 0.62 ? 13 : 13 + (u - 0.62) * 128 * Math.min(1, (1.12 - u) * 2.4) * (1 - 0.25 * d); pts.push([X + Math.sin(u * (m ? 17 : 23) + m * 2.1 + Math.sin(u * 9 + m) * 0.9) * r * (0.8 + 0.35 * Math.sin(u * 13 + m * 2)), 240 - u * 226]); } if (pts.length > 1) { path(pts); ink('60,20,24', 1, 6); path(pts); ink(RED, 1, 3); for (let q = 4; q < pts.length; q += 6) { const [x, y] = pts[q]; spear(x, y, (q % 4 ? 0.5 : Math.PI - 0.5) + RND[q][0] - 0.5, 17, RED, 1); } } }
      mind(X, 214, 6.5, now, { a: 1 - 0.7 * d }); hut(388, 236, 72, 66, 0, now); const jx = lerp(420, 318, ramp(d, 0, 0.7)); shade(jx, 247, 14); light(jx, 236, 8, RED, d); dim(ramp(d, 0.4, 1), () => { at(jx + 24, 250, 1.35, () => { seg(0, 0, 0, -40, ORA, 1, 3); path([[-2, -42], [15, -48], [18, -30], [-2, -34]]); g.closePath(); fill('#8a94b4'); ink(LAMP, 1, 1.1); }); });
    },
    slope({ now, p }) {
      sky(0.9); hills(238); const S = (x) => 262 - 172 * cl((x - 60) / 260, 0, 1) ** 1.15; const pts = [[L, 262]]; for (let x = 60; x <= 320; x += 10) pts.push([x, S(x) + Math.sin(x * 0.3) * 2]); pts.push([R, 90]); path(pts); g.lineTo(R, 330); g.lineTo(L, 330); g.closePath(); fill('#17233f'); path(pts); ink(PALE, 1, 1.8); for (let n = 0; n < 18; n++) { const x = 90 + RND[n][0] * 420, y = Math.min(284, S(Math.min(320, x)) + 18 + RND[n][1] * 90); shape([[x - 9, y + 4], [x - 2, y - 1, x + 9, y - 5]]); ink(PALE, 0.35, 1.1); shape([[x - 4, y + 9], [x + 2, y + 5, x + 8, y + 3]]); ink(PALE, 0.25, 1); } tree(384, 92, 0.9, now, 1);
      // 石头往下滚，不费力；往上推，一步一滑
      const d = p.down, u = p.up, going = u > 0.001 ? ease(u) * 0.97 + (u < 0.95 ? Math.sin(now * 3) * 0.012 : 0) : 0, x = u > 0.001 ? lerp(84, 304, cl(going, 0, 1)) : lerp(304, 84, d * d), y = S(x) - 24; const roll = (x / 24) * (u > 0 ? 1 : 1); if (u < 0.001 && d < 0.97) for (let n = 0; n < 5; n++) seg(x + 22 + n * 8, y - 22 + n * 3, x + 46 + n * 9, y - 38 + n * 3, RED, 0.8 * d, 1.6); glow(x, y, 60, 50, u > 0.5 ? GOLD : RED, 0.4); at(x, y, roll, () => { shape([[-25, 6], [-29, -12, -14, -20], [-2, -29, 12, -21], [27, -17, 25, 0], [27, 15, 11, 21], [-4, 27, -15, 19], [-23, 17, -25, 6]]); g.closePath(); fill('#5c5a68'); ink('206,204,216', 1, 1.6); shape([[-14, -17], [-4, -8, -8, 2], [-2, 8, 8, 9]]); ink('30,34,52', 0.8, 1.4); for (const [a, b] of [[10, -10], [-16, 7], [2, 16], [16, 4]]) { ell(a, b, 1.8, 1.3); fill('#3a3a4a'); } }); const bx = u > 0.001 ? x - 32 : lerp(332, 118, d * d), by = u > 0.001 ? S(x - 32) - 10 : S(cl(bx, 60, 320)) - 11; mind(bx, by, 8, now, { gold: ramp(u, 0.4, 1), red: 0.4 * d * (1 - u) }); if (u > 0.001) { for (let n = 0; n < 3; n++) { const q = mod(now * 0.9 + n / 3, 1); ell(bx - 8 - q * 14, by - 10 - q * 12 + q * q * 26, 1.8, 2.6); fill(`rgba(${LAMP},${0.9 * (1 - q) * (1 - ramp(u, 0.95, 1))})`); } } rays(x, y, 32, 46, now, ramp(u, 0.92, 1));
    },
    revile({ s, now }) {
      sky(1); hills(222); ground(224); grass(236, 284, 40); tree(292, 226, 1.7, now, 1); const k = ramp(s, 0.8, 2.6), turn = ramp(s, 3.4, 5.6);
      // 他朝着几盏安静的金光一直扔带刺的话；一句也碰不到，都落在自己脚边长出刺来
      glow(292, 208, 130, 80, GOLD, 0.6); [[256, 236], [292, 230], [328, 238], [274, 258], [314, 260]].forEach(([x, y], n) => { seat(x, y + 11, 13); mind(x, y, 7.4, now + n, { gold: 1 }); }); const X = 78, Y = 232; glow(X, Y, 70, 56, RED, 0.6); shade(X, Y + 12, 16); mind(X, Y, 9, now, { red: 1 }); D.flares(X, Y, 13, 12, k * (1 - 0.5 * turn), now); for (let n = 0; n < 7; n++) { const q = mod(now * 0.42 + n / 7, 1), far = 122, x = X + 14 + Math.sin(q * Math.PI * 0.62) * far, y = Y - 14 - Math.sin(q * Math.PI) * (40 + n * 5) + q * q * 30, fade = k * (1 - ramp(s, 5.6, 6.6)) * (1 - ramp(q, 0.8, 1)); path([[x - 9, y + 3], [x - 3, y - 5], [x + 2, y + 4], [x + 9, y - 3]]); ink(RED, fade, 2); }
      for (let n = 0; n < 12; n++) { const x = 34 + n * 9, h = (13 + RND[n][0] * 26) * ramp(turn * 1.4 - n * 0.03, 0, 1), e = n % 2 ? 1 : -1; shape([[x, 256 + (n % 3) * 4], [x + e * 3, 250 - h * 0.5, x + e * 8, 254 - h]]); ink(RED, 1, 2); for (let m = 1; m < 4; m++) if (h > 8) seg(x + e * m * 1.6, 254 - h * m * 0.25, x + e * m * 1.6 - e * 6, 249 - h * m * 0.25, RED, 1, 1.4); }
    },
    bamboo({ s, now }) {
      sky(0.9); hills(232); ground(234); moon(330, 50, 1); const fruit = ramp(s, 0.8, 3), die = ramp(s, 3.6, 6.4);
      // 竹子平时只长叶；结出一串串竹米来，整丛就黄了、倒了
      for (let n = 0; n < 9; n++) { const x = 144 + n * 14, h = 150 + RND[n + 7][2] * 54, bow = (n - 4) * 0.2 * (0.35 + 1.3 * die), [px, py] = cane(x, 244 + (n % 3) * 4, h * (1 - 0.1 * die), now, n + 7, die, bow); for (let m = 0; m < 6; m++) { const u = 0.4 + m * 0.11, e = m % 2 ? 1 : -1; spear(px(u), py(u), e > 0 ? 0.5 + die * 0.7 : Math.PI - 0.5 - die * 0.7, 22 * (1 - 0.5 * die), die > 0.5 ? '190,160,110' : LEAF, 1 - 0.6 * die); } for (let m = 0; m < 3; m++) { const u = 0.62 + m * 0.18, e = (m + n) % 2 ? 1 : -1; for (let q = 0; q < 7; q++) { const f = ramp(die * 1.4 - RND[n * 7 + q][3] * 0.5, 0, 1), bx = px(u) + e * (6 + q * 3), by = py(u) + 3 + q * 4.4; ell(lerp(bx, bx + (RND[n + q][0] - 0.5) * 50, f), lerp(by, 256 + RND[n + q][1] * 18, f * f), 2.4, 3.6); fill(`rgba(${GOLD},${ramp(fruit * 1.5 - m * 0.2 - q * 0.03, 0, 0.6)})`); } } }
      mind(200, 226, 7.5, now, { red: 0.8, a: 1 - die }); ring(200, 226, 8.4, LAMP, 0.9 * ramp(s, 5.6, 6.8), 1.4);
    },
    stain({ s, now, p }) {
      sky(0.9); hills(206); ground(208); const w = p.wash, m = p.mud; shape([[30, 254], [36, 236, 74, 238], [104, 228, 142, 236], [186, 232, 206, 248], [214, 264, 172, 268], [130, 280, 92, 270], [40, 274, 30, 254]]); g.closePath(); fill('#4a3226'); ink('150,110,84', 1, 1.4); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 230]; ell(56 + a * 128, 245 + b * 18, 6, 1.8); fill('#33211a'); } shape([[222, 252], [226, 234, 270, 238], [310, 226, 350, 236], [392, 236, 396, 252], [392, 270, 342, 268], [296, 280, 262, 268], [222, 268, 222, 252]]); g.closePath(); fill('#27477a'); ink(LAMP, 1, 1.4); for (let n = 0; n < 7; n++) { const [a, b] = RND[n + 240]; shape([[244 + a * 110, 244 + b * 16], [252 + a * 110, 241 + b * 16, 262 + a * 110, 244 + b * 16]]); ink(LAMP, 0.6, 1); } for (const x of [236, 246, 378, 388, 366]) { shape([[x, 244], [x + 1, 224, x + 5 + Math.sin(now + x) * 2, 204 - (x % 3) * 5]]); ink(LEAF, 0.9, 1.6); } tree(372, 212, 1.1, now, 1);
      // 自己踩进泥里，自己沾黑；别人擦不掉，得自己走进水里洗
      const X = w > 0 ? lerp(122, 300, ramp(w, 0.42, 0.72)) : lerp(200, 122, ramp(m, 0, 0.4)), Y = 228, dirt = ramp(m, 0.3, 0.95) * (1 - ramp(w, 0.66, 0.96)), rub = cl(ramp(w, 0, 0.1) - ramp(w, 0.36, 0.46), 0, 1); const clean = ramp(w, 0.7, 1); glow(X, Y, 60 + 80 * clean, 50 + 50 * clean, clean > 0.3 ? GOLD : RED, 0.25 + 0.35 * clean); mind(X, Y, 15, now, { gold: clean, a: 1 - 0.45 * dirt }); for (let n = 0; n < 17; n++) { const [a, b, c] = RND[n + 200], t = a * TAU, r = Math.sqrt(b) * 15, on = ramp(dirt * 1.5 - c * 0.5, 0, 0.6); shape([[X + Math.cos(t) * r - 5, Y + Math.sin(t) * r], [X + Math.cos(t) * r, Y + Math.sin(t) * r - 6, X + Math.cos(t) * r + 5, Y + Math.sin(t) * r + 1], [X + Math.cos(t) * r, Y + Math.sin(t) * r + 6, X + Math.cos(t) * r - 5, Y + Math.sin(t) * r]]); g.closePath(); fill(`rgba(52,30,26,${on})`); }
      if (rub > 0.01) { const hx = X + 36 + Math.sin(now * 7) * 8; mind(hx, Y - 10, 7.5, now, { gold: 1, a: rub }); dim(rub, () => { shape([[hx - 6, Y - 6], [hx - 20, Y - 14, X + 12, Y - 4], [X + 8, Y + 8, hx - 8, Y + 4]]); g.closePath(); fill('#8a6a5a'); ink('255,230,200', 1, 1.2); }); } else if (w > 0.45) mind(158, 226, 7.5, now, { gold: 1, a: 0.8 }); rays(X, Y, 21, 36, now, clean); if (w > 0.7) for (let n = 0; n < 3; n++) { const q = mod(now * 0.3 + n / 3, 1); ell(X, 250, 16 + q * 60, 4 + q * 12); ink(GOLD, 0.8 * (1 - q), 1.2); } if (m > 0.3 && w < 0.4) for (let n = 0; n < 6; n++) { const q = mod(now * 0.6 + n / 6, 1); ell(X + (n - 2.5) * 9, 246 - Math.sin(Math.PI * q) * 12 * (1 - ramp(m, 0.8, 1)), 2.4, 2); fill('#7a5440'); }
    },
    field({ now, p }) {
      sky(0.9); hills(196); ground(198); const o = p.away, h = p.home; hut(66, 206, 92, 86, h, now); hut(346, 206, 84, 78, 1, now, 2); hut(436, 210, 70, 66, 1, now, 1);
      // 自家的田在左边，别人的田在右边：他先跑去帮别人，自家田干裂；回来守着，自家的苗才站起来
      const plot = (x, live, thirsty) => { shape([[x - 76, 218], [x - 10, 211, x + 70, 217], [x + 86, 244, x + 82, 276], [x + 10, 284, x - 88, 277], [x - 90, 246, x - 76, 218]]); g.closePath(); fill(thirsty > 0.5 ? '#3b2c2a' : '#1d3040'); ink(thirsty > 0.5 ? ORA : LEAF, 0.7, 1.2); if (thirsty > 0.05) for (let n = 0; n < 8; n++) { const [a, b, c] = RND[n + 300], u = x - 66 + a * 124, v = 224 + b * 44; path([[u, v], [u + 8, v + 4], [u + 13, v - 1 + c * 8], [u + 23, v + 5]]); ink('20,14,18', thirsty, 1.8); } for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const q = x - 66 + n * 16 - r * 1.6 + (RND[n + r * 9][0] - 0.5) * 5, y = 228 + r * 14, hh = lerp(7, 19 + 5 * RND[n + r * 9][1], live), droop = thirsty * 8; shape([[q, y], [q + 1, y - hh * 0.7, q + 2 + droop, y - hh + droop]]); ink(thirsty > 0.5 ? '176,140,96' : LEAF, 1, 1.6); if (live > 0.7) for (let m = 0; m < 3; m++) { ell(q + 3 + m * 1.4, y - hh + m * 3, 1.3, 2); fill(`rgba(${GOLD},${ramp(live, 0.7, 1)})`); } } };
      plot(100, h, o * (1 - ramp(h, 0.2, 0.6))); plot(312, 0.4 + 0.6 * o, 0); const x = lerp(lerp(120, 306, ramp(o, 0, 0.4)), 104, ramp(h, 0, 0.35)), y = 210 - Math.abs(Math.sin(now * 3)) * 2; glow(x, y, 70 + 60 * h, 50 + 30 * h, GOLD, 0.35 + 0.25 * h); mind(x, y, 9, now, { gold: 0.2 + 0.8 * h }); if (h > 0.35) for (let n = 0; n < 14; n++) { const q = mod(now * 0.7 + n / 14, 1); seg(x - 60 + n * 9, 212 + q * 40, x - 61 + n * 9, 217 + q * 40, LAMP, 0.7 * (1 - q) * (1 - ramp(h, 0.8, 1)), 1.4); } rays(x, y, 15, 28, now, ramp(h, 0.8, 1));
    },
  };
  function x0(r) { return 0.75 - r * 0.1; }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
