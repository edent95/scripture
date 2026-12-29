// 《约伯记》第 26 章的画面：先是几句反话，然后约伯讲上帝的大能：水底下发抖的阴魂、铺开的北天、什么也没有托着的大地、包着水的云、画在水面上的圆、碎掉的海怪、一声低语。
// 谁是哪种光见 job-kit.js：约伯 = 金；比勒达 = 青；阴魂 = 一圈暗的光；上帝 = 上面来的暖白光。海怪是青绿的鳞。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BILDAD, HOLY } from './job-kit.js';
import { LEAF, RN, earth, mod } from './job-24.js';

export const BEATS = [
  { at: '你可真帮了没有力量的人', set: 'stone', dur: 7.5, p: {} },
  { at: '教了他那么多见识', set: 'ash', dur: 6, p: {} },
  { at: '是谁的气息', set: 'breath', dur: 7.5, p: {} },
  { at: '死人的阴魂在下面颤抖', set: 'shades', dur: 7, p: { open: 0 } },
  { at: '阴间在上帝面前赤裸裸的', set: 'shades', dur: 7.5, p: { open: 1 } },
  { at: '他把北方铺在空虚之上', set: 'north', dur: 8, p: {} },
  { at: '把大地挂在什么都没有的地方', set: 'hang', dur: 8, p: {} },
  { at: '他把水包在自己的密云里', set: 'cloud', dur: 7.5, p: {} },
  { at: '他遮住宝座的正面', set: 'throne', dur: 7.5, p: {} },
  { at: '画了一道圆圆的界线', set: 'round', dur: 8, p: {} },
  { at: '天的柱子摇晃', set: 'pillars', dur: 7.5, p: {} },
  { at: '用聪明打碎拉哈伯', set: 'rahab', dur: 8, p: { storm: 0.55 } },
  { at: '他用气息使天空晴朗', set: 'clear', dur: 7.5, p: {} },
  { at: '他的手刺穿逃跑的蛇', set: 'serpent', dur: 7.5, p: {} },
  { at: '这些只是他作为的边缘', set: 'edge', dur: 7, p: { say: 0 } },
  { at: '多么小的一声低语', set: 'edge', dur: 7, p: { say: 1 } },
  { at: '他大能的雷声', set: 'thunder', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), shades: { open: 0 }, edge: { say: 0 }, rahab: { storm: 0.15 } };
const SCALE = '116,206,190';

const sets = (K) => {
  const { clouds, ell, fill, foam, g, at, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const { circle, glow, ground, heap, house, poor, rock, shape, soul, slim, fish, stage, stars, tent, tree, dim } = earth(K);
  const black = () => { g.fillStyle = '#04060e'; g.fillRect(L, -400, R - L, 1200); };
  /** 粗一段、细一段的蛇身：点 P，半宽 w(u)，画成一条带鳞的长身子 */
  const body = (P, w, a = 1) => { if (P.length < 3) return; const N = P.length - 1, up = [], dn = []; P.forEach(([x, y], n) => { const [x0, y0] = P[Math.max(0, n - 1)], [x1, y1] = P[Math.min(N, n + 1)], d = Math.hypot(x1 - x0, y1 - y0) || 1, r = w(n / N); up.push([x - ((y1 - y0) / d) * r, y + ((x1 - x0) / d) * r]); dn.push([x + ((y1 - y0) / d) * r, y - ((x1 - x0) / d) * r]); }); dim(a, () => { path([...up, ...dn.slice().reverse()]); g.closePath(); fill('#1c4a52'); ink(SCALE, 1, 1.5); for (let n = 2; n < N - 1; n += 2) { seg(...up[n], lerp(up[n][0], dn[n + 1][0], 0.62), lerp(up[n][1], dn[n + 1][1], 0.62), SCALE, 0.5, 0.8); } for (let n = 3; n < N - 1; n += 3) { const [x, y] = dn[n], [px, py] = dn[n + 1], [cx, cy] = P[n]; const ux = x - cx, uy = y - cy, d = Math.hypot(ux, uy) || 1; path([[x, y], [(x + px) / 2 + (ux / d) * 7, (y + py) / 2 + (uy / d) * 7], [px, py]]); ink(SCALE, 0.95, 1.2); } }); };
  /** 海怪的头，朝左；嘴张开 o */
  const head = (x, y, k, rot = 0, o = 0.3, face = 1) => at(x, y, rot, () => { g.scale(k * face, k); shape([[18, -10], [6, -20, -10, -14], [-28, -10, -42, -4 - o * 4], [-30, 0, -14, 1], [-28, 4 + o * 10, -36, 8 + o * 14], [-18, 12 + o * 8, 0, 12], [14, 14, 20, 10]]); g.closePath(); fill('#1c4a52'); ink(SCALE, 1, 1.6); for (const q of [-34, -27, -20]) { path([[q, -3], [q + 2, 3], [q + 4, -2]]); ink('236,246,244', 1, 1); } for (const [a, b] of [[2, -17], [10, -13]]) { shape([[a, b], [a + 8, b - 14, a + 22, b - 14], [a + 14, b - 6, a + 8, b + 2]]); g.closePath(); fill('#2a6266'); ink(SCALE, 1, 1.1); } ell(-8, -8, 2, 1.7); fill(`rgb(${GOLD})`); });

  return {
    // 一块大石头压在一点弱光上；青色的话一句一句从上面飘过去，石头一动不动
    stone({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 2); stage(now, F); soul(66, F - 10, 8, BILDAD, now);
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.13 + n / 6, 1), P = []; for (let u = Math.max(0, t - 0.16); u <= t; u += 0.01) P.push([lerp(76, 420, u), lerp(F - 14, 92, Math.sin(u * 2.2)) + Math.sin(u * 40 + n) * 4 + (n % 3) * 11 - 10]); if (P.length > 2) { path(P); ink(BILDAD, k * Math.sin(Math.PI * t) * 0.95, 1.8); } }
      glow(212, F + 6, 60, 26, LAMP, 0.35); rock(222, F + 6, 66, 88, LAMP); rock(296, F + 10, 24, 30); path([[158, F + 6], [288, F + 6]]); ink('6,9,20', 0.9, 4); light(172, F + 13, 6.5, LAMP, 0.5 + 0.12 * Math.sin(now * 1.6)); for (const [x, y] of [[150, F + 17], [196, F + 18], [262, F + 16]]) seg(x, y, x + 10, y + 3, PALE, 0.6, 1);
    },

    ash({ s, now }) { sky(1); hills(210, L, R, 0.7); circle(now, { who: 1, talk: ramp(s, 0.3, 1.6) }); },

    // 比勒达的气息越过灰堆，飘到没有人的旷野里散掉
    breath({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 5.6); stage(now, F, 0.9); heap(92, F - 22, 58, 22); soul(92, F - 31, 5, GOLD, now, { a: 0.95 }); soul(-2 + 24, F - 4, 6.5, BILDAD, now);
      for (let m = 0; m < 6; m++) { const P = []; for (let u = 0; u <= k; u += 0.02) { const x = lerp(30, 370, u), sp = 5 + u * 34; P.push([x, F - 10 - Math.sin(Math.min(1, u * 1.6) * Math.PI * 0.5) * 76 + (m - 2.5) * sp * 0.36 + Math.sin(u * 9 - now * 1.4 + m) * (2 + u * 7)]); } if (P.length > 2) { const q = g.createLinearGradient(30, 0, 370, 0); q.addColorStop(0, `rgba(${BILDAD},.8)`); q.addColorStop(0.5, `rgba(${BILDAD},.6)`); q.addColorStop(1, `rgba(${BILDAD},0)`); path(P); g.strokeStyle = q; g.lineWidth = 1.5; g.stroke(); } }
      for (const [x, z] of [[252, 0.7], [330, 1], [384, 0.6]]) { rock(x, F + 10 + z * 14, 15 * z, 13 * z); } for (const x of [286, 356, 470, 560, 690, -90, -200, -320]) for (let m = -2; m <= 2; m++) seg(x, F + 5, x + m * 4, F - 7 + Math.abs(m), LEAF, 0.7, 1);
    },

    // 上面是海和鱼，底下是阴间；然后海和地往两边让开，光一直照到最底下
    shades({ s, now, p }) {
      const o = p.open; black(); g.fillStyle = '#04060e'; g.fillRect(L, 100, R - L, 600);
      if (o > 0.01) { const q = g.createLinearGradient(0, -100, 0, 300); q.addColorStop(0, `rgba(${HOLY},${0.85 * o})`); q.addColorStop(1, `rgba(${HOLY},${0.22 * o})`); path([[200 - 90 * o, -200], [200 + 90 * o, -200], [200 + 230 * o, 330], [200 - 230 * o, 330]]); g.closePath(); g.fillStyle = q; g.fill(); }
      for (let n = 0; n < 46; n++) { const x = L + 10 + RN[n] * (R - L - 20), y = 196 + RN[n + 50] * 76, sh = (1.6 + 1.4 * o) * (1 - 0.4 * RN[n]), lit = o * cl(1.4 - Math.abs(x - 200) / 210); ring(x + Math.sin(now * 17 + n * 3) * sh, y + Math.cos(now * 15 + n) * sh * 0.6, 4 + RN[n + 100] * 3, lit > 0.1 ? HOLY : LAMP, 0.42 + 0.55 * lit, 1.3); }
      for (const e of [-1, 1]) {
        g.save(); g.beginPath(); e < 0 ? g.rect(L - 500, -400, 500 - L + 200 - 104 * o, 900) : g.rect(200 + 104 * o, -400, 1200, 900); g.clip(); g.translate(e * 104 * o, 0);
        const qs = g.createLinearGradient(0, -100, 0, 60); qs.addColorStop(0, '#070c1c'); qs.addColorStop(1, '#1c2c50'); g.fillStyle = qs; g.fillRect(L - 300, -400, R - L + 600, 460); g.fillStyle = '#1d3a63'; g.fillRect(L - 300, 58, R - L + 600, 96); for (let r = 0; r < 7; r++) { const P = []; for (let x = L - 200; x <= R + 200; x += 9) P.push([x, 58 + r * 13 + Math.sin(x * 0.05 + now * 0.9 + r * 2) * 2.4]); path(P); ink(LAMP, r ? 0.3 : 0.95, r ? 0.7 : 1.5); }
        for (const [n, [x, y, z]] of [[40, 92, 0.8], [118, 116, 1], [262, 86, 0.9], [342, 124, 0.8], [-80, 100, 1], [-220, 120, 0.8], [470, 96, 1], [620, 120, 0.9]].entries()) (n % 3 === 1 ? fish : slim)(x + Math.sin(now * 0.3 + n) * 9, y, z * (n % 3 === 1 ? 0.62 : 0.9), now);
        const B = [[L - 300, 700]]; for (let x = L - 300; x <= R + 300; x += 20) B.push([x, 152 + Math.sin(x * 0.03) * 5]); for (let x = R + 300; x >= L - 300; x -= 20) B.push([x, 178 + Math.sin(x * 0.041 + 2) * 5]); path(B.slice(1)); g.closePath(); fill('#3a3040'); ink('226,182,140', 0.8, 1.4); for (let n = 0; n < 60; n++) { ell(L - 200 + n * 27, 160 + RN[n] * 12, 3, 1.6); fill('rgba(18,13,22,.6)'); } g.restore();
      }
      if (o > 0.02) for (const e of [-1, 1]) { const x = 200 + e * 104 * o; seg(x, 58, x, 178, HOLY, 0.9 * o, 1.8); }
    },

    // 一大幅带星的夜空，像铺帐幕一样，从左往右铺在黑沉沉的空虚上面
    north({ s, now }) {
      black(); const k = ramp(s, 0.4, 6), X = lerp(30, R + 80, k ** 1.3), y0 = 196, edge = (y) => X + Math.sin(y * 0.045 + now * 1.4) * 10 - (y + 100) * 0.12;
      for (let n = 0; n < 7; n++) { const P = []; for (let x = L; x <= R; x += 12) P.push([x, 214 + n * 11 + Math.sin(x * 0.02 + now * 0.4 + n) * 4]); path(P); ink(PALE, 0.13, 0.8); }
      const foot = (x) => y0 + Math.sin(x * 0.035 + now * 0.9) * 5; g.save(); g.beginPath(); g.moveTo(L - 100, -420); g.lineTo(edge(-420), -420); for (let y = -420; y <= y0; y += 12) g.lineTo(edge(y), y); for (let x = edge(y0); x > L - 100; x -= 12) g.lineTo(x, foot(x)); g.closePath(); g.clip(); sky(1); glow(200, 90, 240, 150, LAMP, 0.18);
      stars('bear', 226, 84, 2.5, 1, now); for (const [x, y, r] of [[60, 60, 2.4], [96, 130, 1.8], [340, 40, 2], [330, 150, 2.4], [150, 30, 1.6], [40, 160, 1.6]]) light(x, y, r, LAMP, 0.9); g.restore();
      g.beginPath(); for (let x = Math.min(R, edge(y0)), f = 1; x > L; x -= 12, f = 0) f ? g.moveTo(x, foot(x)) : g.lineTo(x, foot(x)); ink(GOLD, 0.9, 1.8); g.beginPath(); for (let y = -300, f = 1; y <= y0; y += 12, f = 0) f ? g.moveTo(edge(y), y) : g.lineTo(edge(y), y); ink(GOLD, 1, 2); for (let n = 1; n < 4; n++) { g.beginPath(); for (let y = -300, f = 1; y <= y0 - 6; y += 12, f = 0) f ? g.moveTo(edge(y) - n * 9, y) : g.lineTo(edge(y) - n * 9, y); ink(PALE, 0.4 - n * 0.09, 1); }
    },

    // 一整块大地，上面有山有房子有海，慢慢停在半空；上下左右什么也没有
    hang({ s, now }) {
      black(); for (let n = 0; n < 90; n++) { const x = lerp(L, R, RN[n]), y = -90 + RN[n + 90] * 390; ell(x, y, 0.5 + RN[n + 200] * 0.8, 0.5 + RN[n + 200] * 0.8); fill(`rgba(${LAMP},${0.25 + 0.35 * RN[n + 300]})`); }
      const k = ramp(s, 0.2, 4.6), Y = lerp(18, 118, k) + Math.sin(now * 0.7) * 2.6; glow(200, Y, 260, 110, LAMP, 0.28);
      at(200, Y, Math.sin(now * 0.5) * 0.012, () => {
        path([[-152, 2], [-120, 34], [-92, 42], [-70, 66], [-40, 70], [-18, 96], [6, 84], [30, 90], [52, 62], [88, 52], [110, 30], [152, 2]]); g.closePath(); fill('#3a3040'); ink('226,182,140', 0.95, 1.6); for (const P of [[[-92, 42], [-60, 26], [-40, 70]], [[-18, 96], [-6, 40], [30, 90]], [[52, 62], [60, 26], [110, 30]]]) { path(P); ink('226,182,140', 0.4, 1); }
        ell(0, 0, 154, 27); fill('#1d3a63'); ink(LAMP, 1, 1.6); for (const q of [0.93, 0.86]) { ell(0, 0, 154 * q, 27 * q); ink(LAMP, 0.45, 0.8); }
        shape([[-118, -2], [-96, -15, -40, -16], [20, -21, 76, -14], [122, -8, 116, 3], [84, 17, 20, 17], [-60, 20, -96, 12], [-122, 6, -118, -2]]); g.closePath(); fill('#24443f'); ink(LEAF, 0.95, 1.2);
        for (const [x, w, h] of [[-74, 26, 34], [-46, 30, 50], [-14, 26, 36]]) { path([[x - w, -7], [x - w * 0.3, -h * 0.72], [x, -h - 6], [x + w * 0.4, -h * 0.6], [x + w, -7]]); g.closePath(); fill('#26325a'); ink(LAMP, 1, 1.2); path([[x, -h - 6], [x + 4, -h * 0.5], [x - 3, -8]]); ink(PALE, 0.5, 0.7); }
        house(36, 2, 20, 14, { lit: 0.9 }); house(60, -1, 16, 11, { lit: 0.9 }); house(54, 8, 18, 12, { lit: 0.9 }); tent(-30, 9, 11, 1); tree(88, 1, 0.42, now); tree(6, 3, 0.4, now); tree(-88, 6, 0.4, now);
      });
    },

    // 云像一只皮袋兜着一大汪水，沉甸甸地坠下来，一滴也没漏
    cloud({ s, now }) {
      const F = 246, k = ramp(s, 0.4, 5.4), sag = 26 * k; sky(0.6); hills(F, L, R, 0.7); ground(F); house(92, F + 4, 34, 24, { lit: 0.8 }); tree(316, F + 4, 0.9, now); tent(262, F + 6, 18, 0.8);
      clouds(0.8); const C = [[-108, 6, 38, 30], [-70, -20, 44, 36], [-18, -34, 50, 40], [40, -28, 48, 38], [92, -10, 42, 34], [118, 14, 32, 26]]; const y0 = 96 + Math.sin(now * 0.8) * 1.6;
      const pouch = (d) => shape([[200 - 136 + d, y0 + 10], [200 - 130 + d, y0 + 58 + sag - d, 200 - 60, y0 + 66 + sag * 1.25 - d], [200, y0 + 78 + sag * 1.4 - d, 200 + 62, y0 + 66 + sag * 1.2 - d], [200 + 138 - d, y0 + 54 + sag - d, 200 + 140 - d, y0 + 12]]);
      for (const [x, y, a, b] of C) { ell(200 + x, y0 + y, a, b); fill('#2a3656'); ink(LAMP, 0.9, 1.6); } pouch(0); g.lineTo(200 - 136, y0 + 10); fill('#2a3656'); pouch(0); ink(LAMP, 1, 2); for (const [x, y, a, b] of C) { ell(200 + x, y0 + y + 4, a - 4, b - 4); fill('#2a3656'); }
      ell(200, y0 + 6, 104, 32); fill('#2a3656');
      g.save(); pouch(9); g.closePath(); g.clip(); const top = y0 + lerp(74, 16, k), P = []; for (let x = 50; x <= 350; x += 6) P.push([x, top + Math.sin(x * 0.06 + now * 1.8) * 2.6]); path([...P, [350, 300], [50, 300]]); g.closePath(); fill('#3a6ea8'); path(P); ink(LAMP, 1, 1.8); for (let n = 1; n < 9; n++) { path(P.map(([x, y]) => [x, y + n * 10 + Math.sin(x * 0.05 + n + now) * 1.6])); ink(LAMP, 0.32, 0.8); } g.restore(); pouch(9); ink(PALE, 0.5, 0.9);
    },

    // 上面的亮光，被一层一层云合拢遮住，只从云边透出来
    throne({ s, now }) {
      const k = ramp(s, 1, 6); sky(0.5); hills(246, L, R, 0.8); ground(248); glow(200, 70, 330, 220, HOLY, lerp(1, 0.55, k)); glow(200, 70, 120, 90, HOLY, 1);
      for (const [n, [x, y, w]] of [[-150, 40, 62], [150, 34, 66], [-110, 92, 60], [116, 98, 62], [-46, 60, 58], [48, 66, 60], [-64, 118, 52], [60, 124, 50], [0, 92, 66], [0, 40, 56]].entries()) { const e = x === 0 ? (n % 2 ? 1 : -1) : Math.sign(x), q = ease(cl(k * 1.6 - n * 0.06)), cx = 200 + x + e * 330 * (1 - q) + Math.sin(now * 0.3 + n) * 4; for (const [dx, dy, z] of [[-w * 0.7, 7, 0.6], [w * 0.7, 8, 0.56], [0, 0, 0.92]]) { ell(cx + dx, y + dy, w * z, w * z * 0.52); fill('#26304e'); ink(HOLY, 0.75, 1.5); g.beginPath(); g.ellipse(cx + dx, y + dy, w * z * 0.7, w * z * 0.34, 0, 0.3, 2.6); ink(PALE, 0.4, 0.8); } }
      poor(200, 254, 5, now, 0.95);
    },

    // 水面上画出一个大圆：圆的一边是亮的，另一边是黑的
    round({ s, now }) {
      const H = 74, k = ramp(s, 0.6, 5.4), cy = 172, rx = 152, ry = 72; sky(0.7); const d = g.createLinearGradient(L, 0, R, 0); d.addColorStop(0.3, 'rgba(226,190,130,.62)'); d.addColorStop(0.5, 'rgba(120,104,110,.28)'); d.addColorStop(0.62, 'rgba(4,6,14,.78)'); g.fillStyle = d; g.fillRect(L, -400, R - L, 400 + H); g.fillStyle = '#17305a'; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, LAMP, 0.8, 1.2);
      const w = g.createLinearGradient(L, 0, R, 0); w.addColorStop(0.3, 'rgba(236,204,146,.5)'); w.addColorStop(0.49, 'rgba(180,170,160,.2)'); w.addColorStop(0.53, 'rgba(4,6,14,.55)'); w.addColorStop(0.64, 'rgba(4,6,14,.86)'); g.fillStyle = w; g.fillRect(L, H, R - L, 600);
      for (let r = 0; r < 15; r++) { const y = H + 6 + r * r * 0.95; for (let x = L + mod(now * (5 + r) + r * 37, 74) - 74; x < R; x += 74) { shape([[x, y], [x + 12, y - 1 - r * 0.22, x + 24, y], [x + 32, y + 1 + r * 0.14, x + 42, y]]); ink(x < 200 ? '255,236,196' : PALE, x < 200 ? 0.5 : 0.26, 0.9); } }
      const P = bezE(200, cy, rx, ry, k); path(P); ink(HOLY, 0.35, 8); path(P); ink(HOLY, 1, 2.6); if (k < 0.99) light(...P.at(-1), 5, HOLY, 1);
    },

    // 群山是撑着天的柱子：天一沉，柱子一齐发抖，石头往下掉
    pillars({ s, now }) {
      const F = 226, k = ramp(s, 0.4, 2), sh = k * (s < 7.4 ? 1 : 0.7); sky(0.7); ground(F); const T = 62, dy = Math.sin(now * 21) * 1.6 * sh;
      g.save(); g.translate(0, dy); const P = []; for (let x = L; x <= R; x += 10) P.push([x, T - 8 + Math.cos((x - 200) * 0.012) * -8]); path([...P, [R, -400], [L, -400]]); g.closePath(); fill('#0b1228'); path(P); ink(GOLD, 0.95, 2.4); path(P.map(([x, y]) => [x, y - 7])); ink(GOLD, 0.45, 1); for (let n = 0; n < 70; n++) { const x = L + RN[n] * (R - L), y = T - 26 - RN[n + 70] * 160; light(x, y, 0.9 + RN[n + 140] * 1.2, LAMP, 0.85); } g.restore();
      for (const [n, x] of [-318, -196, -74, 74, 200, 326, 474, 596, 718].entries()) { const j = Math.sin(now * 19 + n * 2) * 2.6 * sh, top = T - 14 + Math.cos((x - 200) * 0.012) * -8 + dy; g.save(); g.transform(1, 0, j / 160, 1, x - (j * F) / 160, 0); const V = (m) => (RN[n * 11 + m * 3 + 5] - 0.5) * 24; path([[-62, F + 10], [-46 + V(1), 196], [-33 + V(2), 164], [-28 + V(3), 128], [-19 + V(4), 98], [-20, top], [21, top], [20 + V(5), 104], [31 + V(6), 132], [35 + V(1), 170], [50 + V(2), 200], [60, F + 10]]); g.closePath(); fill('#2b3654'); ink(LAMP, 0.95, 1.6); for (const Q of [[[-6, top], [-2 + V(1), 104], [-13, 150], [-20 + V(3), F + 8]], [[9, top], [6, 116], [17 + V(2), 168], [22, F + 8]], [[-13, 150], [-34, 200], [-40, F + 8]]]) { path(Q); ink(PALE, 0.45, 0.9); } { const cy = 112 + RN[n * 3 + 2] * 70; path([[-24, cy + 6], [-9, cy - 4], [1, cy + 9], [8 + V(1) * 0.4, cy - 2], [22, cy + 8]]); } ink(GOLD, 0.8 * k, 1.3); g.restore(); for (let m = 0; m < 4; m++) { const t = mod(now * 0.7 + RN[n * 5 + m], 1), rx = x + (m % 2 ? 1 : -1) * (24 + RN[n + m * 9] * 14); if (k > 0.3) at(rx, lerp(90, F + 6, t * t), now + m, () => { path([[-4, -2], [1, -4], [4, 1], [-1, 4]]); g.closePath(); fill('#3b476a'); ink(PALE, 0.9 * (1 - t * 0.4), 1); }); } }
      glow(200, -40, 420, 130, HOLY, 0.7 * k);
    },

    // 浪里拱起的海怪，一道光打下来，身子断成几截沉下去
    rahab({ s, now, p }) {
      const st = p.storm, c = ramp(s, 2.8, 3.4), k = ramp(s, 3.2, 7); sky(0.3); clouds(0.75); glow(210, -60, 200, 190, HOLY, 0.75 * c); if (c > 0.01) { path([[196, -200], [224, -200], [240, 178], [186, 178]]); g.closePath(); const q = g.createLinearGradient(0, -120, 0, 190); q.addColorStop(0, `rgba(${HOLY},${0.8 * c})`); q.addColorStop(1, `rgba(${HOLY},${0.12 * c})`); g.fillStyle = q; g.fill(); }
      water(0, 1, st, 172); const arch = (x, w, h, rot, dx, dy, r) => at(x + dx * k, 196 + dy * k, rot * k, () => { const P = Array.from({ length: 22 }, (_, n) => { const u = n / 21; return [(u - 0.5) * w, -Math.sin(u * Math.PI) * h + 18]; }); body(P, () => r); for (const e of [0, 21]) { const [u, v] = P[e]; if (k > 0.03) { ell(u, v, r, r * 0.42); fill('#3f8a86'); ink(SCALE, k, 1.4); } } });
      const bob = Math.sin(now * 1.6) * 4 * (1 - k); g.save(); g.translate(0, bob); arch(170, 92, 74, -0.95, -8, -16, 13); arch(262, 84, 58, 0.95, 14, -16, 11); arch(338, 66, 38, -0.8, 18, -8, 8); at(70 + 34 * k, 196 + 8 * k, -0.62 * k, () => { const P = Array.from({ length: 20 }, (_, n) => { const u = n / 19; return [34 * (1 - u) - 6 * Math.sin(u * 3), 30 - 96 * u]; }); body(P, (u) => 14 - u * 3); head(-10, -72, 0.92, 0.08, 0.5); }); g.restore();
      water(2, 6, st, 172); foam(2, st + 0.1); foam(4, st);
    },

    // 一口气吹过来，云往两边散，露出干净的天
    clear({ s, now }) {
      const k = ramp(s, 0.8, 6); sky(1); moon(214, 82, cl(k * 1.4 - 0.2)); hills(226, L, R, 0.9); ground(228); tree(70, 232, 1.1, now); house(320, 232, 48, 34, { lit: 0.8 });
      for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const x0 = L + 60 + n * 116 + r * 40, y = 30 + r * 46, w = 54 + RN[n + r * 11] * 18, q = ease(cl(k * 1.25 - r * 0.08)), x = x0 + (x0 < 214 ? -1 : 1) * 420 * q; dim(1 - 0.55 * q, () => { for (const [dx, dy, z] of [[-w * 0.8, 8, 0.6], [w * 0.8, 9, 0.56], [0, 0, 0.95]]) { ell(x + dx, y + dy, w * z, w * z * 0.55); fill('#1b2440'); ink(PALE, 0.8, 1.2); g.beginPath(); g.ellipse(x + dx, y + dy, w * z * 0.68, w * z * 0.36, 0, 0.2, 2.7); ink(PALE, 0.35, 0.7); } }); }
      const a = Math.sin(Math.PI * cl(k)) ; for (let n = 0; n < 9; n++) for (const e of [-1, 1]) { const t = mod(now * 0.4 + n * 0.23, 1), y = 26 + n * 19, x = 214 + e * (10 + t * 210); shape([[x, y], [x + e * 22, y - 7, x + e * 46, y], [x + e * 62, y + 6, x + e * 74, y - 1]]); ink(HOLY, a * Math.sin(Math.PI * t) * 0.9, 1.4); }
    },

    // 长蛇弯弯曲曲往右逃，一道光从上面下来，把它钉在水上
    serpent({ s, now }) {
      const run = ramp(s, 0, 3), hit = ramp(s, 3, 3.5), F = 204; sky(0.85); water(0, 0, 0.05, F); const wr = now * 4 * (1 - hit) + 2, hd = lerp(110, 318, run), P = []; for (let n = 0; n <= 56; n++) { const u = n / 56, x = hd - (1 - u) * 330; P.push([x, 150 + Math.sin(u * 12 + wr) * lerp(26, 20, hit) * (0.4 + 0.6 * Math.sin(u * Math.PI) + 0.1)]); }
      const m = 34, [hx, hy] = P[m]; body(P, (u) => 2 + 11 * Math.min(1, u * 2.4) * (1 - 0.25 * u)); const [ex, ey] = P[56], [qx, qy] = P[53]; head(ex + 12, ey, 0.8, Math.atan2(ey - qy, ex - qx) * 0.6, 0.35 + 0.4 * hit, -1);
      if (hit > 0.01) { const y = lerp(-200, hy + 46, hit); glow(hx, -40, 150, 130, HOLY, 0.8 * hit); path([[hx - 11, -400], [hx + 11, -400], [hx + 4.4, y - 26], [hx, y], [hx - 4.4, y - 26]]); g.closePath(); const q = g.createLinearGradient(0, -100, 0, y); q.addColorStop(0, `rgba(${HOLY},.75)`); q.addColorStop(1, `rgba(${HOLY},1)`); g.fillStyle = q; g.fill(); ink(HOLY, 1, 1.2); glow(hx, hy, 60, 50, HOLY, 0.8 * hit); for (let n = 0; n < 10; n++) { const a = n * 0.628 + 0.2; seg(hx + Math.cos(a) * 18, hy + Math.sin(a) * 15, hx + Math.cos(a) * (27 + (n % 3) * 7), hy + Math.sin(a) * (23 + (n % 3) * 6), HOLY, 0.9 * hit, 1.5); } }
      water(1, 5, 0.05, F);
    },

    // 一大片光，大得只看得见它最下面的边；底下是灰堆上一点金光。然后从那边上，落下来细细的一丝声音
    edge({ s, now, p }) {
      sky(0.8); const y0 = lerp(-10, 92, ramp(s + p.say * 20, 0.2, 4.4)), C = 820; g.save(); g.beginPath(); g.arc(200, y0 - C, C, 0, TAU); g.clip(); const q = g.createLinearGradient(0, -120, 0, y0); q.addColorStop(0, 'rgba(255,246,222,.2)'); q.addColorStop(1, 'rgba(255,240,206,.72)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 500); g.restore(); glow(200, y0 - 10, 430, 90, HOLY, 0.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(200, y0 - C, C + n * 7 + n * n * 1.6 + Math.sin(now + n) * 0.8, 0.8, 2.35); ink(HOLY, 0.95 - n * 0.24, 2.2 - n * 0.4); }
      hills(236, L, R, 0.7); ground(238); heap(200, 214, 66, 24); soul(200, 205, 5, GOLD, now);
      if (p.say > 0.02) { const t = p.say; for (let n = 0; n < 5; n++) { const u = mod(now * 0.2 + n / 5, 1), y = lerp(y0 + 10, 196, u), w = 3 + 5 * Math.sin(Math.PI * u); g.beginPath(); g.moveTo(200 - w, y - 1.5); g.quadraticCurveTo(200, y + 3, 200 + w, y - 1.5); ink(HOLY, 0.95 * t * Math.sin(Math.PI * u) ** 0.5, 1.4); } seg(200, y0 + 8, 200, 196, HOLY, 0.3 * t, 0.9); }
    },

    // 满天的云里一阵一阵亮，声音一圈圈滚过整片地；人只有那么一点
    thunder({ s, now }) {
      const F = 222, k = ramp(s, 0.2, 2.4), b = 0.55 + 0.45 * Math.max(0, Math.sin(now * 2.3) * Math.sin(now * 3.7 + 1)); sky(0.1); hills(F, L, R, 0.9); ground(F); for (let n = 0; n < 5; n++) { const t = mod(now * 0.17 + n / 5, 1), P = []; for (let a = 0.06; a < 3.09; a += 0.03) { const w = 1 + 0.016 * Math.sin(a * 23 + n * 2) + 0.008 * Math.sin(a * 41 + n); P.push([200 + Math.cos(a) * (70 + t * 520) * w, 52 + Math.sin(a) * (30 + t * 230) * w]); } path(P); ink(HOLY, k * 0.8 * (1 - t), 3.4 - 2.4 * t); }
      for (const [x, y, r] of [[90, 30, 150], [250, 10, 190], [360, 56, 120], [-120, 20, 170], [540, 24, 180]]) glow(x, y, r, r * 0.8, HOLY, 0.95 * k * b);
      for (const [dx, dy] of [[0, 14], [46, 40], [-38, 58]]) { g.save(); g.translate(dx, dy); g.globalAlpha = 0.85; clouds(0.92); g.restore(); glow(200 + dx * 3, dy + 6, 150, 60, HOLY, 0.4 * k * b); }
      heap(200, F - 20, 52, 20); soul(200, F - 28, 4, GOLD, now); for (const x of [70, 330]) tree(x, F + 6, 0.9, now * 3);
    },
  };

  function bezE(x, y, rx, ry, k) { const N = Math.max(3, Math.round(90 * k)); return Array.from({ length: N + 1 }, (_, n) => { const a = -Math.PI / 2 + (n / N) * TAU * k; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
