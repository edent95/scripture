// 《法句经》第 20 品（道品）：路要自己走。一条金的路从头走到尾，中间是三件看清的事、一片砍掉的树林、一场夜里的大水。
// 光照第 1、19 品：蓝白 = 还没说好坏的心，红 = 贪与魔，金 = 清净；佛不画，指路的只是一团大的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, MIST, ORA, RED, RND, WHITE, curve, dharma, mod, part } from './dhammapada-19.js';

export const BEATS = [
  { at: '道路之中', set: 'eight', dur: 7, p: {} },
  { at: '真理之中', set: 'four', dur: 7.5, p: {} },
  { at: '一切事里，离开贪欲', set: 'greed', dur: 7, p: {} },
  { at: '两只脚的生灵里', set: 'seer', dur: 7, p: {} },
  { at: '没有别的路能让见解清净', set: 'mara', dur: 7.5, p: {} },
  { at: '怎样拔掉箭', set: 'dart', dur: 7.5, p: {} },
  { at: '如来只是指路的人', set: 'point', dur: 7.5, p: {} },
  { at: '从魔王的捆绑里解脱', set: 'snare', dur: 7, p: {} },
  { at: '事物都不长久', set: 'clay', dur: 7.5, p: {} },
  { at: '事物都是苦', set: 'load', dur: 7.5, p: {} },
  { at: '不变的自我', set: 'peel', dur: 7.5, p: {} },
  { at: '该起身用功的时候不起身', set: 'dawn', dur: 7, p: {} },
  { at: '守住自己的言语', set: 'streams', dur: 7.5, p: {} },
  { at: '修习会生出智慧', set: 'fork', dur: 8, p: {} },
  { at: '砍掉的是树林，不是一棵树', set: 'woods', dur: 7, p: { one: 1 } },
  { at: '没有树林的人', set: 'woods', dur: 7.5, p: { one: 1, all: 1 } },
  { at: '吃奶的小牛', set: 'calf', dur: 7.5, p: {} },
  { at: '用手摘掉秋天的白莲', set: 'lily', dur: 7, p: { pick: 1 } },
  { at: '通往寂静的道路', set: 'lily', dur: 7.5, p: { pick: 1, go: 1 } },
  { at: '雨季我住这里', set: 'season', dur: 7.5, p: {} },
  { at: '沉醉在儿女和牲口里', set: 'kin', dur: 6.5, p: {} },
  { at: '大洪水冲走熟睡的村庄', set: 'flood', dur: 8, p: {} },
  { at: '儿女救不了你', set: 'grasp', dur: 7.5, p: {} },
  { at: '清理干净', set: 'clear', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { woods: { one: 0, all: 0 }, lily: { pick: 0, go: 0 } });

/** 一条往天边去的路：k 从 0（脚边）到 1（天边）→ [中线 x, y, 半宽] */
export const way = (k, vx = 262, bend = 46, x0 = 176) => { const q = 1 - (1 - k) ** 2; return [lerp(x0, vx, q) + Math.sin(k * Math.PI * 1.4) * bend * (1 - k * 0.5), lerp(300, 152, q), lerp(46, 3, q)]; };

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const D = dharma(K), { air, arrow, box, dim, folk, glow, ground, hut, lamp, mind, night, ox, poly, pot, prints, rays, road, say, sh, sun, tree, tufts } = D;
  /** 魔：横着飘的黑烟，边上几缕红；不成一团、没有边线，不会像头 */
  const drift = (x, y, r, a = 1, c = RED, now = 0) => { if (a <= 0.01 || r < 1) return; const puff = (u, v, w, col, q) => { g.save(); g.translate(u, v); g.scale(1, 0.46); const z = g.createRadialGradient(0, 0, 0, 0, 0, w); z.addColorStop(0, `rgba(${col},${cl(q)})`); z.addColorStop(1, `rgba(${col},0)`); g.fillStyle = z; g.fillRect(-w, -w, w * 2, w * 2); g.restore(); }; puff(x, y, r * 2.4, c, 0.34 * a);
    for (let n = 0; n < 13; n++) puff(x + (((n * 0.618) % 1) - 0.5) * r * 3 + Math.sin(now * 0.5 + n * 1.9) * 5, y + (((n * 0.37) % 1) - 0.5) * r * 1.1, r * (0.5 + 0.4 * ((n * 0.73) % 1)), '16,4,10', 0.8 * a);
    for (let n = 0; n < 7; n++) { const x0 = x + (((n * 0.618) % 1) - 0.9) * r * 2, y0 = y + (n / 6 - 0.5) * r * 1.2, len = r * (0.8 + ((n * 0.41) % 1)), pts = []; for (let k = 0; k <= 1.001; k += 0.08) pts.push([x0 + k * len, y0 + Math.sin(k * 5 + n * 2.1 - now * 0.9) * r * 0.1 * (0.4 + k)]); path(pts); ink(c, 0.55 * a, n % 2 ? 1.2 : 2.2); } };
  const trail = (o = {}, { c = GOLD, f = 'rgba(96,78,48,0.6)', a = 0.9 } = {}) => { const l = [], r = []; for (let k = 0; k <= 1.001; k += 0.04) { const [x, y, w] = way(Math.min(1, k), o.vx, o.bend, o.x0); l.push([x - w, y]); r.push([x + w, y]); } path([...l, ...r.slice().reverse()]); g.closePath(); fill(f); path(l); ink(c, a, 1.3); path(r); ink(c, a, 1.3); };
  const flowers = (x, y, k, open, c = '#dfe6fa') => at(x, y, 0, () => { g.scale(k, k); for (const n of [-3, 3, -1, 1]) at(0, 0, n * 0.3 * open, () => { ell(0, -11, 4.6, 12); fill('#aab6dc'); ink(WHITE, 0.9, 1); }); for (const n of [-4, 4, -2, 2, 0]) at(0, 0, n * 0.25 * open, () => { ell(0, -10, 4.6, 11); fill(c); ink('120,136,186', 0.9, 0.9); }); });
  const pads = (now, skip) => { for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n + 30], x = L + ((n + q) / 34) * (R - L), y = 178 + w * 96, z = lerp(0.55, 1.2, w); if (skip?.(x, y)) continue; ell(x, y + Math.sin(now + n) * 0.6, 21 * z, 6.4 * z, 0, 0.3, TAU - 0.1); g.lineTo(x, y); g.closePath(); fill('#1f4a4c'); ink(LEAF, 0.85, 1); if (e > 0.62) flowers(x + 8 * z, y - 4, 0.62 * z, 1); } };
  const stump = (x, y, k = 1) => { box(x - 6 * k, y - 9, 12 * k, 11, '#6a4c34', ORA, 1, 1.2); ell(x, y - 9, 6 * k, 2.4); fill('#c9a26a'); ink(ORA, 1, 1); };
  return {
    // 八块石板一块接一块铺过去，铺成一条路
    eight({ s, now }) {
      night(150); glow(262, 150, 170, 80, GOLD, 0.35 + 0.35 * ramp(s, 4, 6.6)); tufts(170, 110, 46); for (const [x, y, k] of [[40, 176, 0.6], [360, 172, 0.55], [-120, 190, 0.8], [520, 186, 0.8]]) tree(x, y, k, now);
      for (let n = 7; n >= 0; n--) { const on = ramp(s, 0.2 + n * 0.6, 0.9 + n * 0.6); if (on <= 0) continue; const [x, y0, w] = way(0.09 + n * 0.108), h = 15 * w / 46 + 2, y = y0 - (1 - on) * 20; dim(on, () => poly([[x - w * 0.9, y], [x + w * 0.86, y - 1], [x + w, y + h * 0.9], [x - w, y + h]], '#6d5a34', GOLD, 1, 1.5)); }
      const k = 0.09 + 0.756 * ramp(s, 1, 6.8), [x, y, w] = way(k); glow(x, y, 50, 40, GOLD, 0.4); mind(x, y - 10 * w / 46 - 5, lerp(9, 4.6, k), now, { gold: 0.35 + 0.65 * k });
    },
    // 四样：刺缠着他；刺有根；刺拔掉了；一条路
    four({ s, now }) {
      night(206); g.fillStyle = '#1a1c2e'; g.fillRect(L, 207, R - L, 400); const xs = [54, 150, 248, 344], on = (n) => ramp(s, 0.2 + n * 1.5, 1.5 + n * 1.5);
      const thorn = (x, y, a, c = '196,112,92') => dim(a, () => { for (const [d, h, e] of [[-18, 62, 26], [16, 58, -24], [-6, 74, 14], [26, 40, -34], [-28, 40, 34]]) { const P = curve(x, y, x + d * 1.9, y - h * 0.8, x + d + e, y - h, 18); path(P); ink(c, 1, 2.6); for (let m = 3; m < 18; m += 3) { const [u, v] = P[m], q = m % 2 ? 1 : -1; seg(u, v, u + q * 6, v - 4, c, 1, 1.5); } } });
      const roots = (x, y, a) => { for (const [cx, cy, u, v] of [[-10, 26, -32, 54], [2, 30, 4, 66], [14, 22, 36, 50], [-20, 12, -42, 26], [22, 10, 44, 24]]) { path(curve(x, y, x + cx, y + cy, x + u, y + v)); ink(ORA, a, 2.6); } };
      dim(on(0), () => { glow(xs[0], 176, 50, 50, RED, 0.45); mind(xs[0], 176, 7, now, { red: 0.4 }); thorn(xs[0], 208, 1); });
      dim(on(1), () => { glow(xs[1], 234, 56, 44, ORA, 0.5); mind(xs[1], 176, 7, now, { red: 0.4 }); thorn(xs[1], 208, 0.6); roots(xs[1], 208, 1); });
      dim(on(2), () => { const x = xs[2]; glow(x, 176, 56, 50, GOLD, 0.5); mind(x, 178, 9, now, { gold: 1 }); rays(x, 178, 15, 24, now, 1); at(x - 12, 238, 1.5, () => { g.scale(0.72, 0.72); thorn(0, 0, 0.9, '140,96,96'); roots(0, 0, 0.8); }); });
      dim(on(3), () => { const x = xs[3]; glow(x + 30, 150, 90, 60, GOLD, 0.55); path([[x - 30, 290], [x + 10, 206], [x + 26, 170], [x + 34, 150], [x + 40, 150], [x + 42, 172], [x + 40, 206], [x + 26, 290]]); g.closePath(); fill('#5d4d2e'); ink(GOLD, 1, 1.4); for (let m = 0; m < 6; m++) { const u = (m / 6) ** 0.8; ell(lerp(x - 2, x + 34, u) + (m % 2 ? 4 : -4) * (1 - u), lerp(268, 166, u), lerp(5, 2, u), lerp(3, 1.2, u)); fill(`rgba(${GOLD},1)`); } mind(x + 37, 144, 5, now, { gold: 1 }); });
    },
    greed({ s, now }) {
      night(210); tufts(224, 50, 26, 12); const k = ramp(s, 2, 6), x = lerp(112, 312, k), y = 196, cut = ramp(s, 1.4, 2.8); moon(330, 56, 1);
      glow(82, 210, 100, 60, ORA, 0.4 * (1 - k * 0.5)); pot(30, 226, 1); bale(64, 226, 34, 24, 1); for (let n = 0; n < 15; n++) { const r = n < 6 ? 0 : n < 11 ? 1 : n < 14 ? 2 : 3, m = n - [0, 6, 11, 14][r]; ell(100 + (m - [2.5, 2, 1, 0][r]) * 11, 232 - r * 9, 6, 5.6); fill(['#b8743c', '#a34f3a', '#c79a4a'][n % 3]); ink('255,214,160', 0.95, 0.9); } for (let n = 0; n < 13; n++) { const a = Math.PI * (0.08 + n * 0.07); ell(40 + Math.cos(a) * 24, 240 + Math.sin(a) * 13, 2.6, 2.6); fill('#ffe29e'); ink(GOLD, 1, 0.8); }
      [[32, 200], [64, 204], [92, 208], [118, 226]].forEach(([u, v], n) => { const q = ease(cl(cut * 1.8 - n * 0.25)); path(curve(u, v, lerp((u + x) / 2, u + 26, q), lerp(168 + n * 8, 250, q), lerp(x - 8, u + 50 + n * 6, q), lerp(y, 246 + n * 4, q))); ink(RED, lerp(1, 0.55, q), 2.2); });
      glow(x, y, 110, 80, GOLD, 0.5 * k); if (k > 0.1) prints(134, x - 12, 212, GOLD, 0.8); mind(x, y, lerp(7, 9.5, k), now, { red: 0.5 * (1 - cut), gold: k }); rays(x, y, 15, 24, now, ramp(k, 0.8, 1));
    },
    seer({ s, now }) {
      const k = ramp(s, 1, 6), X = 200, Y = 112; night(214); poly([[128, 216], [146, 180], [168, 166], [176, 138], [200, 126], [226, 136], [236, 164], [258, 182], [276, 216]], '#24325a', LAMP, 1, 1.6); for (let n = 0; n < 12; n++) { const [q, w] = RND[n + 50]; seg(170 + q * 54, 160 + w * 46, 180 + q * 54, 168 + w * 46, PALE, 0.35, 0.9); }
      for (let n = 0; n < 34; n++) { const [q, w] = RND[n + 80], x = L + ((n + q) / 34) * (R - L); folk(x, 224 + w * 38, 3 + w * 1.6, LAMP, 0.9); }
      // 平地上的人都在雾里，只有高处的那一位看得远；雾从他那里散开
      for (let n = 0; n < 70; n++) { const [q, w, e] = RND[n + 120], x = L + ((n + q) / 70) * (R - L) + Math.sin(now * 0.3 + n) * 8, away = cl(1.25 - k * 1.5 + Math.abs(x - X) / 620); ell(x, 206 + w * 60, 44 + e * 26, 10 + e * 8); fill(`rgba(120,132,176,${0.2 * away})`); ell(x, 206 + w * 60, 44 + e * 26, 10 + e * 8, 0, Math.PI * 1.1, Math.PI * 1.9); ink(PALE, 0.35 * away, 0.8); }
      glow(X, Y, 80 + 240 * k, 60 + 60 * k, GOLD, 0.55); mind(X, Y, 10, now, { gold: 1 }); rays(X, Y, 16, 28, now, k);
    },
    mara({ s, now }) {
      night(196); for (const x of [-200, 400, 560]) tree(x, 200, 0.7, now); road(208, 36, GOLD, 1, 'rgba(110,88,50,0.7)'); const x = lerp(60, 330, ramp(s, 0.4, 7)), X = 176;
      // 魔：一团黑影想追，绕来绕去，拖出的痕迹打成了结
      const T = (t) => [140 + t * 17 + Math.sin(t * 2.1) * 62, 150 + Math.sin(t * 1.27 + 0.6) * 34], e = 7.2 * ramp(s, 0, 7); glow(X + 20, 150, 130, 70, '120,24,30', 0.55); for (let n = 0; n * 0.13 < e; n++) { const [u, v] = T(n * 0.13), [u2, v2] = T(n * 0.13 + 0.05); ell(u + (n % 2 ? 3 : -3), v + 6, 4.6, 2.2, Math.atan2(v2 - v, u2 - u)); fill(`rgba(${RED},0.9)`); } const [mx, my] = T(e); drift(mx, my - 14, 26, 1, RED, now);
prints(-420, x - 12, 222, GOLD, 0.95); glow(x, 218, 90, 60, GOLD, 0.55); mind(x, 216, 9, now, { gold: 1 });
    },
    dart({ s, now }) {
      const out = ramp(s, 1.6, 3.4), k = ramp(s, 3.2, 6.8), X = 130, Y = 176, e = lerp(X - 30, R, k); night(206); tree(20, 210, 0.9, now); for (const x of [-220, 580]) tree(x, 210, 0.8, now); tufts(252, 26, 20, 5);
      g.fillStyle = `rgba(110,88,50,${0.7 * k})`; g.fillRect(X - 30, 218, e - X + 30, 26); seg(X - 30, 218, e, 218, GOLD, k, 1.3); seg(X - 30, 244, e, 244, GOLD, k, 1.3);
      for (let n = 0; n < 7; n++) folk(196 + n * 29, 222 + (n % 2) * 8, 4.2, LAMP, ramp(s, 4.2 + n * 0.25, 5 + n * 0.25));
      glow(X, Y, 90, 80, RED, 0.6 * (1 - out)); glow(X, Y, 120, 90, GOLD, 0.55 * out); mind(X, Y, 13, now, { red: 0.7 * (1 - out), gold: out }); const d = out * 44, f = ramp(out, 0.7, 1);
      arrow(lerp(X + 34 + d, 86, f), lerp(Y - 18 - d * 0.55, 254, f), lerp(Math.PI - 0.5, Math.PI + 0.1, f), 1.35, 1); rays(X, Y, 20, 32, now, out);
    },
    // 岔路口：指路的只照亮方向；路是一个个自己走上去的
    point({ s, now }) {
      night(150); const A = { vx: 336, bend: 10, x0: 190 }, B = { vx: 50, bend: -10, x0: 190 }; glow(336, 150, 150, 80, GOLD, 0.65); tufts(172, 110, 40, 9); trail(B, { c: PALE, f: 'rgba(40,46,70,0.8)', a: 0.5 }); for (let n = 0; n < 7; n++) { ell(40 + RND[n][0] * 40, 152 + n * 2.4, 20 - n, 4); fill('rgba(90,34,40,0.6)'); } trail(A);
      const X = 214, Y = 152; poly([[196, 184], [202, 168], [226, 168], [234, 184]], '#2a3658', LAMP, 1, 1.4); glow(X, Y, 90, 76, GOLD, 0.7); rays(X, Y, 19, 34, now, 1, 20); mind(X, Y, 13, now, { gold: 1 });
      for (let n = 0; n < 14; n++) { const t = mod(now * 0.16 + n / 14, 1); ell(lerp(X + 22, 330, t), lerp(Y - 2, 142, t) - Math.sin(Math.PI * t) * 16, 1.9, 1.9); fill(`rgba(255,226,158,${Math.sin(Math.PI * t)})`); }
      for (let n = 6; n >= 0; n--) { const k = cl(ramp(s, 0, 7) + 0.1 - n * 0.13, 0, 0.86), [x, y, w] = way(k, A.vx, A.bend, A.x0); if (k <= 0.01) continue; const z = lerp(6, 2.6, k), e = n % 2 ? 0.4 : -0.4; for (let m = 1; m < 5; m++) { const [px, py, pw] = way(Math.max(0, k - m * 0.035), A.vx, A.bend, A.x0); ell(px + e * pw + (m % 2 ? 2 : -2), py + 3, z * 0.6, z * 0.3); fill(`rgba(${GOLD},${0.9 - m * 0.15})`); } folk(x + e * w, y - z, z, LAMP); }
    },
    snare({ s, now }) {
      const X = 200, Y = 172, k = ramp(s, 1.4, 6); night(216); for (const x of [20, 384]) tree(x, 220, 0.86, now); for (const x of [-240, 590]) tree(x, 220, 0.9, now);
      glow(X, Y, 160 * k + 30, 110 * k + 20, GOLD, 0.55 * k); glow(X, Y, 90, 80, RED, 0.45 * (1 - k)); box(X - 28, Y + 22, 56, 8, '#4a3040', ORA, 0.95, 1.2);
      [[92, 226], [128, 246], [184, 254], [232, 252], [276, 244], [312, 226]].forEach(([x, y], n) => { const f = ease(cl(k * 2 - n * 0.17)), a = Math.atan2(y - Y, x - X); seg(x, y + 6, x + 2, y - 8, '150,104,62', 1, 4); path(curve(x, y - 4, lerp((x + X) / 2, x * 0.8 + X * 0.2, f), lerp((y + Y) / 2, 250, f), lerp(X + Math.cos(a) * 12, lerp(x, X, 0.3), f), lerp(Y + Math.sin(a) * 12, 240 + (n % 3) * 7, f))); ink(RED, lerp(1, 0.5, f), 2.8); });
      if (k < 0.6) for (let n = 0; n < 4; n++) { ell(X, Y, 14 + n * 1.5, 7 + n * 2, n * 0.8); ink(RED, 0.95 * (1 - k / 0.6), 1.8); }
      mind(X, Y, lerp(8, 10.5, k), now, { red: 0.4 * (1 - k), gold: k }); rays(X, Y, 18, 32, now, k);
    },
    // 转轮上捏出一只罐子，放着放着就裂了、散回泥土
    clay({ s, now }) {
      night(216); hut(44, 216, 1.2, ORA, now); tufts(232, 40, 22, 33); const mk = ramp(s, 0, 1.9), br = ramp(s, 3.2, 5.6), X = 190, Y = 214, whole = 1 - ramp(br, 0.1, 0.45); sh([[X - 58, Y + 8], [X - 58, Y + 20, X, Y + 20], [X + 58, Y + 20, X + 58, Y + 8]], '#33304a', ORA, 1, 1.3); ell(X, Y + 7, 58, 11); fill('#4a4058'); ink(ORA, 1, 1.5); ell(X, Y + 7, 40, 7); ink(ORA, 0.4, 0.8); if (mk < 1) for (let n = 0; n < 3; n++) { const a = now * 6 + n * 2.1; ell(X, Y + 7, 50, 9, 0, a, a + 1); ink(LAMP, 0.7, 1.2); }
      dim(whole, () => at(X, Y + 6, 0, () => { g.scale(2.5 * lerp(1.1, 1, mk), 2.6 * lerp(0.25, 1, mk)); pot(0, 0, 1, { c: '#6a4434', lw: 0.7 }); }));
      if (s > 2.6) { const c = ramp(s, 2.6, 3.6) * whole; if (c > 0.01) for (const P of [[[178, 126], [186, 150], [172, 168], [184, 196]], [[214, 132], [206, 158], [220, 178], [210, 206]], [[172, 168], [150, 176]], [[206, 158], [230, 156]]]) { path(part(P, c)); ink('16,10,20', c, 3); path(part(P, c)); ink(ORA, 0.8 * c, 1); } }
      if (br > 0.05) for (let n = 0; n < 22; n++) { const [q, w, e] = RND[n + 7], f = br, a = q * TAU, x = X + (q - 0.5) * lerp(100, 210, f), y = lerp(130 + w * 80, 222 + w * 22 + (Math.abs(q - 0.5) > 0.3 ? 14 : 0), f * f); dim(ramp(br, 0.05, 0.3), () => at(x, y, a * f, () => { const z = 6 + e * 9; poly([[-z, z * 0.3], [-z * 0.4, -z * 0.7], [z * 0.7, -z * 0.5], [z, z * 0.4], [0, z * 0.7]], '#6a4434', ORA, 1, 1.2); })); }
      const k = ramp(s, 4.8, 7.2), x = lerp(296, 336, k); glow(x, 200, 90, 70, GOLD, 0.45 * k); mind(x, 200, lerp(7.5, 9, k), now, { gold: k });
    },
    load({ s, now }) {
      night(222); tufts(236, 36, 24, 71); const f = ramp(s, 3.2, 4.8), k = ramp(s, 4.2, 7.2), X = 142, sway = Math.sin(now * 1.7) * 0.05 * (1 - f), Y = 200 + ramp(s, 0, 2.8) * 12, hs = [22, 30, 18, 36, 24]; let h = 0;
      const items = [() => bale(0, 0, 62, 22, 1), () => pot(0, 0, 0.8), () => bale(0, 0, 40, 18, 1), () => hut(0, 0, 0.62, ORA, now), () => pot(0, 0, 0.6)];
      glow(X, Y - 60, 80, 110, RED, 0.35 * (1 - f)); items.forEach((it, n) => { const on = ramp(s, n * 0.4, 0.5 + n * 0.4), y0 = Y - 9 - h - (1 - on) * 30; dim(on, () => at(lerp(X + sway * h * 1.4, [118, 66, 186, 28, 236][n], f), lerp(y0, [246, 268, 262, 240, 274][n], f * f), lerp(sway, [0, -0.3, 0.1, 0.12, 1.3][n], f), it)); h += hs[n]; });
      const x = lerp(X, 312, k), y = lerp(Y, 200, f); if (f < 0.5) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(x + e * (16 + n * 7), y + 6 + n * 2, x + e * (19 + n * 8), y + 14 + n * 2, LAMP, 0.7 * (1 - f * 2), 1.3); if (k > 0.05) prints(160, x - 14, 214, GOLD, 0.85); glow(x, y, 100, 80, GOLD, 0.5 * k); mind(x, y, lerp(8, 9.5, k), now, { red: 0.35 * (1 - f), gold: k }); rays(x, y, 15, 24, now, ramp(k, 0.8, 1));
    },
    // 芭蕉的茎：一层层剥开，中间什么硬核也没有
    peel({ s, now }) {
      night(230); tufts(242, 30, 24, 15); const X = 186, T = 96, B = 232, N = 6, k = ramp(s, 0.8, 6) * N, off = ramp(s, 0.6, 2.6); for (let n = 0; n < 7; n++) { const e = n % 2 ? 1 : -1, q = 0.4 + (n >> 1) * 0.5, len = 92 - n * 5; dim(1 - off, () => at(X + e * 4, T + 6 - off * 30, e * q, () => { sh([[0, 0], [e * 16, -len * 0.5, 0, -len], [-e * 16, -len * 0.5, 0, 0]], '#24504c', LEAF, 1, 1.2); seg(0, 0, 0, -len, LEAF, 0.8, 1.2); for (let m = 1; m < 7; m++) seg(0, -len * m / 7, e * 7, -len * m / 7 - 7, LEAF, 0.5, 0.7); })); }
      for (let n = N - 1; n >= 0; n--) { const f = ease(cl(k - n)), w = 12 + (N - 1 - n) * 5.6, c = ['#35604f', '#477058', '#5d8264', '#7a9674', '#9aae88', '#b9c6a2'][n]; for (const e of [-1, 1]) at(X + e * f * (12 + (N - n) * 5), lerp(B, B + 4 + (n % 3) * 4, f), f * e * (0.42 + (N - n) * 0.16), () => { const h = lerp(B - T, 112 - n * 6, f); sh([[0, 0], [0, -h], [e * w * 0.7, -h - 4, e * w, -h + 6], [e * (w + 5 + f * 9), -h * 0.45, e * w, 0]], c, '20,40,42', 0.9, 1.1); for (let m = 1; m < 4; m++) { g.beginPath(); g.moveTo(e * w * m / 4, 0); g.quadraticCurveTo(e * (w * m / 4 + 1), -h * 0.5, e * w * m / 4, -h); ink('230,240,214', 0.3, 0.8); } }); }
      const e = ramp(k, N - 1, N); glow(X, 150, 34, 80, LAMP, 0.16 * e); const q = ramp(s, 5, 7.2), x = lerp(300, 330, q); glow(x, 206, 90, 70, GOLD, 0.45 * q); mind(x, 206, 8.5, now, { gold: q });
    },
    dawn({ s, now }) {
      const k = ramp(s, 0, 5.5); air(0.55 * k); sun(306, lerp(196, 118, k), 17, now, k); hills(190, L, R, 0.9); ground(192, '#16213f'); hut(214, 192, 1, null, now); for (const x of [-250, -110, 480, 610]) hut(x, 192, 1, null, now); g.fillStyle = 'rgba(110,92,60,0.6)'; g.fillRect(150, 208, R, 28); seg(150, 208, R, 208, GOLD, 0.9, 1.2); seg(150, 236, R, 236, GOLD, 0.9, 1.2); tufts(250, 26, 24);
      for (let n = 0; n < 6; n++) { const x = 176 + n * 36 + ramp(s, 1, 7) * 90, y = 214 + (n % 2) * 8; folk(x, y, 4.6, GOLD); seg(x + 3, y + 5, x + 10, y - 16, '190,140,90', 1, 1.8); poly([[x + 8, y - 17], [x + 18, y - 14], [x + 15, y - 5], [x + 11, y - 6]], '#5a688e', PALE, 1, 0.9); }
      // 太阳都升高了，他还躺在绳床上
      tree(70, 212, 1, now); const X = 78, Y = 222; box(X - 46, Y, 92, 6, '#5a4030', ORA, 1, 1.2); for (const e of [-42, 40]) seg(X + e, Y - 6, X + e, Y + 26, ORA, 1, 3); for (let n = 0; n < 12; n++) seg(X - 42 + n * 7, Y + 6, X - 38 + n * 7, Y + 11, PALE, 0.7, 0.8); sh([[X - 26, Y], [X - 20, Y - 15, X + 4, Y - 12], [X + 30, Y - 12, X + 42, Y]], '#4a4468', PALE, 0.95, 1.2); mind(X - 33, Y - 8, 6.5, now, { a: lerp(1, 0.7, k) }); for (let n = 0; n < 3; n++) { const t = mod(now * 0.22 + n / 3, 1); g.beginPath(); g.arc(X - 40 - t * 12, Y - 20 - t * 26, 3 + t * 3, 0.4, 4.6); ink(PALE, 0.8 * Math.sin(Math.PI * t), 1.2); }
    },
    // 三条浑水一条条变清，合成一条路：说的话、心、身体
    streams({ s, now }) {
      sky(1); hills(120, L, R, 0.9); ground(122); tufts(136, 150, 36, 44); const C = [250, 206];
      [142, 206, 270].forEach((y, n) => { const k = ramp(s, 0.4 + n * 1.3, 2.6 + n * 1.3), P = curve(-420, y, 160, y, C[0], C[1], 60); path(P); g.strokeStyle = `rgb(${Math.round(lerp(98, 34, k))},${Math.round(lerp(46, 78, k))},${Math.round(lerp(44, 128, k))})`; g.lineWidth = 26; g.lineCap = 'round'; g.stroke(); for (const d of [-13, 13]) { path(P.map(([u, v], m) => [u, v + d + Math.sin(m * 0.9 + n + d) * 1.8])); ink(k > 0.5 ? GOLD : RED, 0.85, 1.3); } for (let m = 0; m < 14; m++) { const i = Math.floor(mod(now * 0.06 + m / 14, 1) * 56), [u, v] = P[i], [u2, v2] = P[i + 2]; { const o = (RND[m + n * 9][0] - 0.5) * 17; path(curve(u, v + o, (u + u2) / 2, v + o - 5, u2 - 5, v2 + o, 8)); ink(k > 0.5 ? LAMP : '190,120,100', 0.7, 1.1); } if (k < 0.9) { ell(u + 9, v - 4 + (m % 4) * 3, 3.8, 2.8); fill(`rgba(50,20,24,${0.95 * (1 - k)})`); } } });
      const all = ramp(s, 4.2, 6.4); g.fillStyle = `rgb(${Math.round(lerp(80, 122, all))},${Math.round(lerp(50, 100, all))},${Math.round(lerp(56, 54, all))})`; g.fillRect(C[0] - 4, 192, R, 28); seg(C[0], 192, R, 192, GOLD, 0.4 + 0.6 * all, 1.5); seg(C[0], 220, R, 220, GOLD, 0.4 + 0.6 * all, 1.5); if (all > 0) prints(276, lerp(270, 520, all), 202, GOLD, 0.95 * all, 22);
      light(52, 112, 4.4, LAMP, 1); say(52, 112, 0, now, LAMP, 1, 26); light(56, 176, 7, LAMP, 1); for (let n = 0; n < 5; n++) { ell(40 + n * 14, 240 + (n % 2) * 7, 5, 2.4); fill(`rgba(${LAMP},1)`); }
      const x = lerp(250, 322, all); glow(x, 206, 110, 70, GOLD, 0.5 * all + 0.15); mind(x, 204, 9.5, now, { gold: 0.3 + 0.7 * all });
    },
    // 一条往上，灯越走越亮；一条往下，灯越走越小
    fork({ s, now }) {
      const U = curve(200, 236, 290, 226, 372, 116, 40), W = curve(200, 236, 110, 240, 30, 282, 40), H = [[L, 284], ...W.slice().reverse(), ...U.slice(1), [430, 98], [R, 92]]; sky(1); hills(200, L, R, 0.6); path(H); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#18233f'); for (let n = 1; n < 5; n++) { path(H.map(([x, y]) => [x, y + n * n * 3 + 3])); ink(PALE, 0.2 - n * 0.03, 0.7); } path(H.slice(0, 42)); ink(RED, 0.8, 3); path(H.slice(41)); ink(GOLD, 1, 3);
      const a = ramp(s, 0.3, 2.2), b = ramp(s, 2.8, 7.4), i = Math.round(a * 20), P = b > 0 ? (b < 0.2 ? W[Math.round(20 * (1 - b / 0.2))] : U[Math.round((b - 0.2) / 0.8 * 35)]) : W[i];
      for (let n = 0; n < 3; n++) { const [x, y] = W[10 + n * 12]; lamp(x - 6, y + 1, 1.05 - n * 0.2, now, 0.8 - n * 0.36); } for (let n = 0; n < 4; n++) { const [x, y] = U[9 + n * 9]; lamp(x - 6, y + 1, 0.8 + n * 0.32, now, (b > 0 ? ramp(b, 0.28 + n * 0.17, 0.4 + n * 0.17) : 0) * (0.7 + n * 0.22)); }
      glow(P[0], P[1] - 18, 60 + 90 * b, 50 + 60 * b, GOLD, 0.6 * b); mind(P[0], P[1] - 18, lerp(lerp(8.5, 5, a), 11, b), now, { gold: b, a: lerp(1 - 0.4 * a, 1, b) });
    },
    woods({ s, now, p, B }) {
      const all = p.all, one = p.one, two = !!B.p.all, X = 200, T = []; sky(1); if (all > 0.02) moon(300, 54, all); hills(214, L, R, 0.7); ground(216); for (let n = 0; n < 30; n++) { const [q, w, e] = RND[n + 60]; T.push([L + ((n + 0.2 + q * 0.6) / 30) * (R - L), 212 + w * 26, 0.7 + e * 0.32]); } T.sort((a, b) => a[1] - b[1]);
      for (const [x, y, k] of T) { if (Math.abs(x - X) < 30) continue; const f = two ? ease(cl(all * 2.2 - Math.abs(x - X) / 420)) : 0, e = x < X ? -1 : 1; if (f < 1) dim(1 - ramp(f, 0.75, 1), () => at(x, y, e * f * 1.45, () => tree(0, 0, k, now, { c: '#16333a' }))); if (f > 0.05) stump(x, y, k); }
      // 只砍倒一棵：林子还是黑压压的，怕还在
      const f1 = two ? 1 : ramp(s, 1.6, 3.6); dim(two ? 1 - all : 1, () => at(252, 226, 1.32 * f1 * f1, () => tree(0, 0, 0.62, now, { c: '#3a7a68' }))); dim(f1, () => stump(252, 226));
      const fear = one * (1 - all), y = 214; for (let n = 0; n < 12; n++) { const t = mod(now * 0.12 + RND[n + 200][0], 1), x = X + (n % 2 ? 1 : -1) * lerp(180, 34, t), v = 196 + RND[n + 200][1] * 30; glow(x, v, 44, 30, '3,5,12', 0.9 * fear * Math.sin(Math.PI * t)); ell(x, v, 30, 14, 0.2, 3.4, 6); ink(MIST, 0.6 * fear * Math.sin(Math.PI * t), 1); }
      glow(X, y, 220, 110, GOLD, 0.5 * all); mind(X + Math.sin(now * 17) * 1.4 * fear, y, lerp(7, 10.5, all), now, { gold: all }); if (fear > 0.1) for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(X, y, 14 + n * 6, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(LAMP, 0.8 * fear, 1.2); } rays(X, y, 17, 28, now, all);
      // 斧头：木柄、铁刃
      const chop = two ? (all < 0.95 ? Math.sin(now * 7) : 0) : s < 1.7 ? Math.sin(now * 7) : 0; at(X + 26, y + 8, 0.5 + chop * 0.35, () => { seg(0, 14, 0, -24, '190,140,90', 1, 3.2); sh([[-3, -26], [4, -26], [13, -28], [15, -21, 12, -14], [4, -17], [-3, -17]], '#8d9cc4', WHITE, 1, 1.1); });
    },
    calf({ s, now }) {
      night(194); moon(74, 50, 1); for (let n = 0; n < 16; n++) { const [q, w] = RND[n + 70], x = L + ((n + q) / 16) * (R - L); if (x < 40 || x > 350) stump(x, 204 + w * 20); } tufts(214, 60, 24, 3);
      // 母牛走一步，小牛跟一步
      const m = ramp(s, 0.4, 6.2), x = lerp(96, 268, m), st = m > 0 && m < 1 ? now * 5 : 0.6; ox(x, 214, 1.02, st); ox(x - 72 + 5 * Math.sin(now * 1.4), 217, 0.55, st * 1.4 + 1);
      // 就剩这一小丛没砍，他还是被它拴着
      const bx = 96, by = 264; for (let n = 0; n < 9; n++) { const a = -Math.PI * (0.12 + n * 0.095), c = Math.cos(a), q = Math.sin(a); path(curve(bx, by, bx + c * 12, by + q * 18, bx + c * 28, by + q * 28)); ink(LEAF, 0.95, 1.5); ell(bx + c * 28, by + q * 28, 7, 4, a); fill('#24504c'); ink(LEAF, 1, 1); if (n % 3 === 1) { ell(bx + c * 19, by + q * 19, 3.6, 3.6); fill(`rgb(${RED})`); } }
      const pull = Math.abs(Math.sin(now * 1.1)), X = lerp(176, 262, ramp(s, 0.4, 3.4)) - ramp(s, 3.4, 4.6) * 40 + pull * 6, Y = 254; path(curve(bx + 8, by - 8, (bx + X) / 2, by + 14 - pull * 10, X - 7, Y)); ink(RED, 1, 2.8); glow(X, Y, 60, 50, RED, 0.35); mind(X, Y, 8.5, now, { red: 0.4 });
    },
    lily({ s, now, p, B }) {
      const go = p.go, pk = p.pick, two = !!B.p.go, X = 170; sky(1); moon(286, 48, 1); hills(158, L, R, 1); D.pool(160, now, '#16284c', 0.4); for (let n = 0; n < 15; n++) { const w = (6 + n * 1.5) * (0.7 + 0.3 * Math.sin(now * 1.7 + n * 1.9)) * lerp(1, 1.7, go), x = 286 - n * 3.4; seg(x - w, 166 + n * 7.4, x + w, 166 + n * 7.4, GOLD, 0.7 - n * 0.03, 1.2 + go); }
      pads(now, (x) => Math.abs(x - 170) < 62 || Math.abs(x - 262) < 36); const up = two ? 1 : ramp(s, 1.6, 3.6);
      ell(X - 14, 236, 27, 8, 0, 0.3, TAU - 0.1); g.lineTo(X - 14, 236); g.closePath(); fill('#1f4a4c'); ink(LEAF, 1, 1.2); path(curve(X, 234, X + 4, 226, X, lerp(204, 218, up))); ink(LEAF, 1, 3.4); if (up > 0.02) { ell(X, 218, 3.6, 2); fill('#9ab8a0'); ink(WHITE, 1, 1); }
      const fx = X + 4 * up, fy = lerp(204, 150, up), t = go; path(curve(fx, fy, fx + 3, fy + 10, fx + 6 * up, fy + 26 * up)); ink(LEAF, up * (1 - t), 2.8); dim(1 - t, () => { glow(fx, fy - 10, 60, 50, LAMP, 0.45); flowers(fx, fy, 1.9, 1.15); });
      if (two) for (let n = 0; n < 3; n++) { const q = mod(now * 0.25 + n / 3, 1); ell(lerp(X + 10, 262, t), lerp(200, 172, t), 8 + q * 40, 2 + q * 8); ink(GOLD, 0.7 * (1 - q), 1.1); }
      const reach = ramp(s, 0, 1.6), mx = two ? lerp(X + 10, 262, t) : lerp(X + 64, X + 10, reach), my = two ? lerp(184, 164, t) : lerp(206, lerp(220, 184, up), reach); glow(mx, my, 90 + 60 * t, 70, GOLD, 0.35 * pk + 0.2 * t); mind(mx, my, lerp(9, 7, t), now, { red: 0.35 * (1 - pk), gold: pk });
    },
    // 同一间屋子，他心里已经排好了三个季节；水在脚下悄悄涨
    season({ s, now }) {
      sky(0.7); hills(196, L, R, 0.7); ground(198); const on = (n) => ramp(s, 0.2 + n * 1.5, 1.6 + n * 1.5), xs = [66, 200, 334], E = [L, 133, 267, R];
      const band = (n, f) => dim(on(n), () => { g.save(); g.beginPath(); g.rect(E[n], -200, E[n + 1] - E[n], 398); g.clip(); f(); g.restore(); });
      band(0, () => { g.fillStyle = '#141e3a'; g.fillRect(L, -200, 600, 400); for (const [x, y, r] of [[30, 58, 30], [84, 50, 34], [120, 64, 22], [-60, 56, 34], [-160, 60, 34], [-260, 54, 36], [-360, 60, 34]]) { ell(x, y, r, r * 0.55); fill('#2a3658'); ink(PALE, 0.9, 1.1); } for (let n = 0; n < 110; n++) { const [q, w] = RND[n], x = L + q * 560, y = 72 + mod(w * 300 + now * 170, 124); seg(x, y, x - 2, y + 11, LAMP, 0.75, 1.1); } });
      band(1, () => { g.fillStyle = '#22335f'; g.fillRect(100, -200, 200, 400); moon(200, 62, 1); for (let n = 0; n < 9; n++) { const [q, w] = RND[n + 30]; ell(140 + q * 120 + Math.sin(now * 0.4 + n) * 6, 110 + w * 76, 30, 6); fill('rgba(190,204,240,0.2)'); } });
      band(2, () => { g.fillStyle = '#7a5438'; g.fillRect(260, -200, 700, 400); sun(334, 66, 16, now, 1); for (let n = 0; n < 6; n++) { const P = []; for (let x = 268; x < R; x += 8) P.push([x, 118 + n * 12 + Math.sin(x * 0.07 + now * 2 + n) * 2]); path(P); ink(ORA, 0.5, 0.9); } });
      xs.forEach((x, n) => hut(x, 200, 1.35, ORA, now + n, 0.3 + 0.7 * on(n))); const X = 200, Y = 228; xs.forEach((x, n) => { path(part(curve(X, Y - 9, lerp(X, x, 0.4), 206, x, 208), on(n))); ink(LAMP, 0.6, 1.1); }); mind(X, Y, 7.5, now);
      const wv = lerp(290, 250, ramp(s, 2, 7.4)), P = []; for (let x = L; x <= R; x += 7) P.push([x, wv + Math.sin(x * 0.05 + now * 1.4) * 2.4 + Math.sin(x * 0.021 - now) * 2]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#070c1a'); path(P); ink(MIST, 1, 1.6); for (let n = 1; n < 5; n++) { path(P.map(([x, y]) => [x, y + n * 7])); ink(MIST, 0.4 - n * 0.07, 0.8); }
    },
    kin({ s, now }) {
      night(192); hut(200, 192, 1.8, ORA, now); for (const x of [-160, 560]) hut(x, 192, 1.1, ORA, now); tufts(204, 60, 24, 17); for (const [x, y, k] of [[56, 212, 0.86], [350, 210, 0.8], [306, 254, 0.95]]) ox(x, y, k, 0.6 + Math.sin(now + x) * 0.2); const X = 190, Y = 222, kids = [[124, 238], [150, 262], [232, 206], [236, 260], [96, 262]], cows = [[70, 184], [342, 184], [290, 224]]; glow(X, Y, 130, 70, RED, 0.45);
      [...kids, ...cows].forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 0.5, 1.4 + n * 0.5), w = Math.sin(now * 1.6 + n) * 5; for (const d of [-2, 2]) { path(part(curve(X, Y, (X + x) / 2 + w, (Y + y) / 2 + 14 + d * 2, x, y), k)); ink(RED, 0.85, 1.8); } }); kids.forEach(([x, y], n) => folk(x, y - Math.abs(Math.sin(now * 2.4 + n)) * 4, 4, GOLD)); mind(X, Y, 9, now, { red: 0.55 });
    },
    flood({ s, now }) {
      const F = lerp(-190, 306, ramp(s, 1.2, 7)), gy = 208; night(gy, 0.8); moon(330, 46, 1);
      const top = (x) => { const d = F - x; if (d < 0) return 330; return lerp(258, 186, cl(d / 34)) - 44 * Math.exp(-((d - 26) ** 2) / 900) + Math.sin(x * 0.045 + now * 2) * 4 + Math.sin(x * 0.11 - now * 3) * 2; };
      [[-280, 1], [-150, 1.1], [-40, 0.9], [52, 1.15], [128, 0.9], [206, 1.2], [288, 0.95], [364, 1.15], [470, 1], [580, 1.1], [700, 1]].forEach(([x, z], n) => { const hit = ramp(F - x, 0, 120), y = lerp(gy + 2, top(x) < 330 ? top(x) + 26 : gy, hit); at(x + hit * 18, y + Math.sin(now * 1.6 + n) * 3 * hit, (n % 2 ? 0.34 : -0.28) * hit, () => hut(0, 0, z, hit > 0.4 ? null : ORA, now)); });
      const P = []; for (let x = L; x <= Math.min(R, F); x += 5) P.push([x, top(x)]); if (P.length > 6) { const W = P; path(W); g.lineTo(F, 700); g.lineTo(L, 700); g.closePath(); fill('rgba(17,32,66,0.88)'); path(W); ink(LAMP, 1, 2); for (let n = 1; n < 8; n++) { path(P.slice(0, -3).map(([x, y]) => [x, y + n * 9 + Math.sin(x * 0.05 + now * 2 + n) * 2])); ink(PALE, 0.5 - n * 0.05, 1); } for (let n = 0; n < 18; n++) { const [q, w] = RND[n + 90], t = mod(now * 0.9 + q, 1); ell(F - 26 + q * 50 + t * 12, top(F - 24) + 4 - Math.sin(Math.PI * t) * (10 + w * 26), 2, 2); fill(`rgba(${LAMP},${0.9 * (1 - t)})`); } }
    },
    grasp({ s, now }) {
      night(172, 0.7); const k = ramp(s, 1, 6.2), W = [316, 236], a = now * 0.6; sh([[196, 176], [236, 206, 214, 236], [200, 262, 236, 300], [R, 300], [R, 174]], '#060914', MIST, 0.8, 1.4); for (let n = 0; n < 6; n++) for (const o of [0, 2.4, 4.4]) { const q = a * (1.6 - n * 0.15) + n * 1.3 + o; ell(W[0] + n * 2, W[1], 16 + n * 17, 7 + n * 7.6, 0, q, q + 0.8 + RND[n][0] * 0.9); ink(o ? MIST : LAMP, 0.85 - n * 0.1, 2.2 - n * 0.2); }
      for (const [x, z] of [[54, 1.2], [-90, 1.1], [-230, 1]]) hut(x, 178, z, ORA, now); const X = lerp(170, W[0] - 6, k), Y = lerp(214, W[1] - 14, k);
      [[128, 204, 7], [106, 232, 4], [142, 246, 4], [70, 218, 5.5], [84, 256, 4], [44, 240, 5.5]].forEach(([x, y, r], n) => { const f = ramp(s, 2.6 + n * 0.45, 3.4 + n * 0.45); folk(x + Math.sin(now * 2 + n) * 2, y, r, n ? LAMP : ORA); if (f < 0.5) { path(curve(x + 6, y, (x + X) / 2, (y + Y) / 2 - 12, X - 7, Y)); ink(GOLD, 0.95, 1.8); } else { path(curve(x + 6, y, x + 26, y - 6 + f * 16, x + lerp(60, 40, f), y + lerp(-4, 14, f))); ink(GOLD, 0.85, 1.8); const e = 1 - f; path(curve(X - 7, Y, X - 22, Y + 2, X - 34 * e - 8, Y + 12)); ink(GOLD, e * 2, 1.6); } });
      mind(X, Y, lerp(8.5, 5.5, k), now, { a: lerp(1, 0.65, k) });
    },
    clear({ s, now }) {
      const k = ramp(s, 0.4, 7.2), kk = 0.04 + 0.86 * k; night(150); glow(232, 150, 220, 100, GOLD, 0.25 + 0.55 * k); tufts(172, 110, 40, 25); for (const [x, y, z] of [[48, 178, 0.62], [366, 176, 0.6], [-110, 192, 0.8], [520, 190, 0.8]]) tree(x, y, z, now); const W = (u) => way(u, 232, 34, 190); trail({ vx: 232, bend: 34, x0: 190 }, { a: 0.4 + 0.6 * k });
      for (let n = 12; n >= 0; n--) { const u = 0.1 + n * 0.068, [x, y, w] = W(u), z = w / 46, f = ramp(kk, u - 0.06, u + 0.05), q = RND[n + 15][0], side = n % 2 ? 1 : -1; at(lerp(x + (q - 0.5) * w * 0.9, x + side * (w * 1.35 + 14 * z + 4), f), y - 4 * z - Math.sin(Math.PI * f) * 14 * z, side * f * 1.2, () => { g.scale(z * 1.2, z * 1.2); if (n % 3) { poly([[-17, 8], [-14, -6], [-3, -13], [10, -9], [17, 2], [13, 9]], '#3a4468', LAMP, 1, 1.5); seg(-6, -6, 2, 3, PALE, 0.5, 1.2); } else for (let m = 0; m < 6; m++) { const a = m * 0.55 + 3.3; path(curve(0, 8, Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 24, Math.sin(a) * 15)); ink('176,110,84', 1, 2.2); for (let h = 1; h < 4; h++) seg(Math.cos(a) * h * 7, Math.sin(a) * h * 5 + 5 - h * 1.4, Math.cos(a) * h * 7 + 4, Math.sin(a) * h * 5 - h * 1.4, '176,110,84', 1, 1.4); } }); }
      for (let m = 0; m * 0.036 < kk - 0.03; m++) { const [x, y, w] = W(m * 0.036), z = w / 46; ell(x + (m % 2 ? 7 : -7) * z, y, 6 * z, 3 * z); fill(`rgba(${GOLD},0.95)`); } const [x, y, w] = W(kk), v = y - 12 * w / 46 - 2; mind(x, v, lerp(10, 5.5, k), now, { gold: 1 }); rays(x, v, lerp(15, 9, k), lerp(24, 18, k), now, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
