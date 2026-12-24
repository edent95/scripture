// 《哥林多前书》第 9 章的画面：保罗有权利受供养，却不用。画的都是他自己举的东西：当兵的、葡萄园、羊奶、踩谷的牛、祭坛、赛跑、打拳。
// 谁是哪种光（第 9、10、11 章一致）：保罗 = 橙，众人 = 蓝白，耶稣 = 金，巴拿巴 = 青，姐妹与女人 = 淡粉，灭命的、鬼 = 红黑的影。
// 三章共用的零件写在这里的 props，第 10、11 章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '我不是自由的吗', set: 'asked', dur: 6.5, p: {} },
  { at: '我不是见过我们的主耶稣吗', set: 'seen', dur: 6, p: {} },
  { at: '我使徒职分的印记', set: 'seal', dur: 7, p: {} },
  { at: '没有权利吃喝吗', set: 'meal', dur: 5.5, p: {} },
  { at: '作妻子一同往来', set: 'pairs', dur: 7, p: {} },
  { at: '我和巴拿巴', set: 'tent', dur: 7, p: {} },
  { at: '有谁当兵', set: 'soldier', dur: 6.5, p: {} },
  { at: '有谁栽了葡萄园', set: 'vine', dur: 6.5, p: {} },
  { at: '有谁牧养羊群', set: 'flock', dur: 6.5, p: {} },
  { at: '不可套住它的嘴', set: 'ox', dur: 7.5, p: {} },
  { at: '耕地的应当存着盼望耕地', set: 'plow', dur: 7.5, p: {} },
  { at: '种子，要是从你们那里收割', set: 'sow', dur: 7.5, p: {} },
  { at: '然而我们没有用过这权利', set: 'clear', dur: 7.5, p: {} },
  { at: '伺候祭坛的人', set: 'altar', dur: 6.5, p: {} },
  { at: '一样也没有用过', set: 'none', dur: 7, p: {} },
  { at: '不得不这样做', set: 'must', dur: 6.5, p: {} },
  { at: '管家的职责', set: 'steward', dur: 6.5, p: {} },
  { at: '不花钱就得到福音', set: 'gift', dur: 7, p: {} },
  { at: '作了所有人的奴仆', set: 'slave', dur: 7.5, p: {} },
  { at: '我就像犹太人', set: 'law', dur: 6.5, p: {} },
  { at: '对没有律法的人', set: 'greek', dur: 6.5, p: {} },
  { at: '我就成了软弱的人', set: 'weak', dur: 7, p: {} },
  { at: '无论如何总要救几个人', set: 'some', dur: 7, p: {} },
  { at: '赛跑的人都在跑', set: 'race', dur: 7, p: {} },
  { at: '会朽坏的冠冕', set: 'crown', dur: 6.5, p: { dry: 1 } },
  { at: '为了得不朽坏的', set: 'crown', dur: 6, p: { dry: 1, gold: 1 } },
  { at: '不是没有目标的', set: 'goal', dur: 7, p: {} },
  { at: '不是打空气的', set: 'box', dur: 6.5, p: {} },
  { at: '叫它服我管', set: 'stone', dur: 7.5, p: {} },
];

const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), crown: { dry: 0, gold: 0 } };

export const ORANGE = '246,146,66', RED = '220,72,70', TEAL = '112,208,200', PINK = '244,178,200', BRONZE = '222,156,96', FAIR = '255,240,212', CLAY = '240,196,140', LEAF = '150,196,128', BODY = '#1a2748';
const MARKS = (() => { const q = seeded(29); return Array.from({ length: 14 }, () => { const out = []; let x = 0; while (x < 1) { const w = 0.04 + q() * 0.08; out.push([x, Math.min(1, x + w), q()]); x += w + 0.03; } return out; }); })();
/** 站散的一群光：不排队、不挤在一起 */
export const scatter = (n, x0, x1, y0, y1, seed, gap = 17) => { const q = seeded(seed), out = []; for (let t = 0; t < 4000 && out.length < n; t++) { const x = lerp(x0, x1, q()), y = lerp(y0, y1, q()); if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.5) < gap)) continue; out.push([x, y, q() * 9]); } return out; };

export const props = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const scene = (H, clear = 0.9, hill = 0.6) => { sky(clear); if (hill) hills(H, L, R, hill); ground(H); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const love = (x, y, r, now, a = 1) => { haze(x, y, r * 7, 0.45 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  const paul = (x, y, r, now, a = 1) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1)), ORANGE, a);
  const poly = (pts, f, c, a = 1, w = 1.3) => { path(pts); g.closePath(); if (f) fill(f); if (c) ink(c, a, w); };
  const box = (x, y, w, h, f, c, a = 1, lw = 1.2) => { g.beginPath(); g.rect(x, y, w, h); if (f) fill(f); if (c) ink(c, a, lw); };
  const loaf = (x, y, z = 1, a = 1) => at(x, y, 0, () => { g.scale(z, z); fade(a, () => { ell(0, -4, 9, 5.4); fill('#7a5230'); ink(CLAY, 0.95, 1.1); for (const d of [-4, 0, 4]) seg(d - 1.2, -7.4, d + 1.2, -3, CLAY, 0.8, 0.8); }); });
  /** 碗：底在 (x, y)，口宽 2w；c 里面盛的东西的颜色，full 满不满 */
  const bowl = (x, y, w, c, full = 1, a = 1) => fade(a, () => { g.beginPath(); g.moveTo(x - w, y - w * 0.72); g.quadraticCurveTo(x - w * 0.8, y, x - w * 0.3, y); g.lineTo(x + w * 0.3, y); g.quadraticCurveTo(x + w * 0.8, y, x + w, y - w * 0.72); g.closePath(); fill('#4a3428'); ink(BRONZE, 1, 1.3); ell(x, y - w * 0.72, w, w * 0.24); fill('#1a1420'); ink(BRONZE, 1, 1.2); if (c && full > 0.02) { ell(x, y - w * 0.7, w * 0.84 * full, w * 0.18 * full); fill(`rgba(${c},0.95)`); } });
  /** 陶杯：底在 (x, y)，高 h */
  const cup = (x, y, h, wine = '150,40,62', a = 1, edge = GOLD) => fade(a, () => { g.beginPath(); g.moveTo(x - h * 0.42, y - h); g.bezierCurveTo(x - h * 0.4, y - h * 0.45, x - h * 0.1, y - h * 0.42, x - h * 0.08, y - h * 0.32); g.lineTo(x - h * 0.08, y - h * 0.1); g.lineTo(x - h * 0.28, y); g.lineTo(x + h * 0.28, y); g.lineTo(x + h * 0.08, y - h * 0.1); g.lineTo(x + h * 0.08, y - h * 0.32); g.bezierCurveTo(x + h * 0.1, y - h * 0.42, x + h * 0.4, y - h * 0.45, x + h * 0.42, y - h); g.closePath(); fill('#3a2c3a'); ink(edge, 1, 1.5); ell(x, y - h, h * 0.42, h * 0.12); fill(`rgb(${wine})`); ink(edge, 1, 1.3); seg(x - h * 0.33, y - h * 0.7, x + h * 0.33, y - h * 0.7, edge, 0.5, 0.8); });
  const flame = (x, y, h, w, t, c, a) => { const d = Math.sin(t) * w * 0.35; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.3, y - h * 0.45, x - w * 0.2 + d, y - h * 0.5, x + d * 1.6, y - h); g.bezierCurveTo(x + w * 0.5 + d, y - h * 0.55, x + w * 1.3, y - h * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${a})`); };
  const fire = (x, y, z, now, a = 1) => { if (a <= 0.01) return; haze(x, y - 14 * z, 64 * z, 0.6 * a, '238,128,64'); for (let n = 0; n < 5; n++) flame(x + (n - 2) * 7 * z, y, (30 - Math.abs(n - 2) * 6) * z * (0.86 + 0.14 * Math.sin(now * 4 + n * 2)), 6 * z, now * 3 + n * 1.9, '226,104,60', 0.6 * a); for (let n = 0; n < 3; n++) flame(x + (n - 1) * 6 * z, y, (18 - Math.abs(n - 1) * 4) * z, 4 * z, now * 4 + n * 2, '250,200,110', 0.8 * a); };
  /** 陶油灯，底在 (x, y) */
  const lamp = (x, y, z, now, lit = 1) => { haze(x - 18 * z, y - 16 * z, 60 * z, 0.5 * lit, '244,176,96'); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-22, -9); g.quadraticCurveTo(-17, 0, 0, 0); g.quadraticCurveTo(17, 0, 20, -8); g.quadraticCurveTo(10, -13, -4, -12); g.quadraticCurveTo(-15, -13, -22, -9); g.closePath(); fill('#5b4334'); ink(CLAY, 0.95, 1.2); g.beginPath(); g.arc(21, -9, 5, -2, 2); ink(CLAY, 0.95, 1.3); if (lit > 0.02) { flame(-20, -9, 17 * lit, 3.6, now * 5, '244,164,80', 0.95); flame(-20, -9, 9 * lit, 2, now * 5 + 1, '255,236,190', 1); } }); };
  /** 摊开的纸草卷：中心 (x, y) */
  const scroll = (x, y, w, h, open = 1, write = 1, a = 1) => fade(a, () => { const W = (w / 2) * Math.max(0.05, open), rows = Math.max(2, Math.floor((h - 10) / 10)); box(x - W, y - h / 2, W * 2, h, '#3a3650', FAIR, 0.85, 1.1); g.save(); g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); g.clip(); for (let n = 0; n < rows; n++) for (const [a1, b1, t] of MARKS[n % 14]) { if ((n + a1) / rows > write) continue; const s0 = x - w * 0.38 + a1 * w * 0.76, s1 = x - w * 0.38 + b1 * w * 0.76, yy = y - h / 2 + 11 + n * 10; path([[s0, yy + 2], [lerp(s0, s1, 0.35), yy - 2.4 * t - 0.6], [lerp(s0, s1, 0.65), yy + 2.2 * t], [s1, yy - 1]]); ink(LAMP, 0.9, 1.1); } g.restore(); for (const e of [-1, 1]) { g.beginPath(); g.roundRect(x + e * W - 4.5, y - h / 2 - 4, 9, h + 8, 4.5); fill('#4a4460'); ink(FAIR, 0.95, 1.2); for (const q of [-1, 1]) { ell(x + e * W, y + q * (h / 2 + 6), 2.2, 2.8); fill(`rgba(${GOLD},0.95)`); } } });
  const basket = (x, y, w) => { g.beginPath(); g.moveTo(x - w, y - w * 0.62); g.quadraticCurveTo(x - w * 0.86, y, x - w * 0.6, y); g.lineTo(x + w * 0.6, y); g.quadraticCurveTo(x + w * 0.86, y, x + w, y - w * 0.62); g.closePath(); fill('#3a2f36'); ink(GOLD, 0.95, 1.3); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let n = -8; n < 9; n++) seg(x + n * 8 + (r % 2) * 4, y - r * 6 - 2, x + n * 8 + 5 + (r % 2) * 4, y - r * 6 - 4, GOLD, 0.5, 0.9); g.restore(); };
  const sack = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-5, -27); g.bezierCurveTo(-20, -18, -18, 0, -11, 0); g.lineTo(11, 0); g.bezierCurveTo(18, 0, 20, -18, 5, -27); g.lineTo(9, -34); g.lineTo(-9, -34); g.closePath(); fill('#4a4038'); ink(CLAY, 1, 1.3); seg(-6, -27, 6, -27, GOLD, 1, 2); for (const d of [-6, 0, 6]) { g.beginPath(); g.moveTo(d * 0.5, -25); g.quadraticCurveTo(d * 1.7, -12, d * 1.3, -3); ink(CLAY, 0.4, 0.8); } }));
  /** 平顶的泥砖屋，门脚在 (x, y) */
  const house = (x, y, w, h, lit = 1, a = 1) => fade(a, () => { if (lit > 0.02) haze(x, y - h * 0.35, w * 0.9, 0.35 * lit, '244,176,96'); box(x - w / 2, y - h, w, h, '#1b2747', PALE, 0.85, 1.2); box(x - w / 2 - 2, y - h - 5, w + 4, 5, '#24325a', PALE, 0.85, 1); for (let n = 1, q = 6; q < h; n++, q += 7) { seg(x - w / 2, y - h + q, x + w / 2, y - h + q, PALE, 0.15, 0.5); for (let m = -w / 2 + (n % 2) * 6 + 3; m < w / 2; m += 12) seg(x + m, y - h + q, x + m, y - h + Math.min(h, q + 7), PALE, 0.14, 0.5); } const dh = Math.min(h * 0.55, 34), dw = dh * 0.5; box(x - dw / 2, y - dh, dw, dh, '#0a1020', CLAY, 0.9, 1.1); g.fillStyle = `rgba(250,196,110,${0.75 * lit})`; g.fillRect(x - dw / 2 + 1, y - dh + 1, dw - 2, dh - 1); if (w > 34) for (const e of [-1, 1]) { box(x + e * w * 0.32 - 3, y - h * 0.7, 6, 7, `rgba(250,196,110,${0.2 + 0.65 * lit})`, CLAY, 0.7, 0.8); } });
  /** 有柱子的神庙：三级台阶、柱身有槽、三角楣 */
  const temple = (x, y, w, h, a = 1, c = LAMP) => fade(a, () => { for (let n = 0; n < 3; n++) box(x - w / 2 - 9 + n * 4, y - 4 - n * 4, w + 18 - n * 8, 4, BODY, c, 0.85, 1); const t = y - 12, ch = h * 0.62; box(x - w / 2 + 6, t - ch, w - 12, ch, '#0c1326'); const m = Math.max(4, Math.round(w / 24)); for (let n = 0; n < m; n++) { const cx = lerp(x - w / 2 + 6, x + w / 2 - 6, n / (m - 1)); box(cx - 4, t - ch, 8, ch, '#26365f', c, 0.9, 1); for (const q of [-1.4, 1.4]) seg(cx + q, t - ch + 4, cx + q, t - 2, c, 0.3, 0.6); box(cx - 6, t - ch - 3, 12, 4, '#26365f', c, 0.9, 0.9); box(cx - 5.5, t - 3, 11, 3, '#26365f', c, 0.8, 0.8); } box(x - w / 2 - 3, t - ch - 11, w + 6, 8, BODY, c, 0.95, 1.1); poly([[x - w / 2 - 7, t - ch - 11], [x + w / 2 + 7, t - ch - 11], [x, t - ch - 11 - h * 0.2]], BODY, c, 0.95, 1.2); poly([[x - w / 2 + 10, t - ch - 14], [x + w / 2 - 10, t - ch - 14], [x, t - ch - 10 - h * 0.16]], null, c, 0.45, 0.8); });
  /** 石头砌的祭坛，四角有角，底在 (x, y) */
  const altar = (x, y, w, h, now, lit = 1) => { box(x - w / 2 - 6, y - 7, w + 12, 7, '#24325a', LAMP, 0.9, 1.1); box(x - w / 2, y - h, w, h - 7, '#1f2c52', LAMP, 0.95, 1.3); for (let r = 0, q = 0; q < h - 12; r++, q += 11) { seg(x - w / 2, y - h + q + 11, x + w / 2, y - h + q + 11, LAMP, 0.3, 0.7); for (let m = -w / 2 + (r % 2 ? 9 : 18); m < w / 2; m += 18) seg(x + m, y - h + q, x + m, y - h + q + 11, LAMP, 0.28, 0.7); } for (const e of [-1, 1]) poly([[x + e * w / 2, y - h], [x + e * (w / 2 + 2), y - h - 11], [x + e * (w / 2 - 9), y - h]], '#1f2c52', LAMP, 0.95, 1.2); for (let n = 0; n < 4; n++) seg(x - w * 0.3 + n * w * 0.12, y - h - 1 - (n % 2) * 3, x - w * 0.05 + n * w * 0.12, y - h - 4 + (n % 2) * 3, BRONZE, 1, 3); fire(x, y - h - 3, w / 44, now, lit); };
  const wheat = (x, y, h, now, a = 1, c = GOLD) => { const d = Math.sin(now * 0.9 + x * 0.05) * h * 0.05 + h * 0.08; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + d, y - h); ink(c, a, 1.1); for (let n = 0; n < 5; n++) { const yy = y - h + n * h * 0.075, xx = x + d * (1 - n * 0.1); seg(xx, yy, xx - h * 0.06, yy - h * 0.075, c, a, 1.5); seg(xx, yy, xx + h * 0.06, yy - h * 0.075, c, a, 1.5); } };
  /** 牛，头朝右，蹄在 y=0；t 走到哪，graze 头低多少 */
  const ox = (x, y, z, t, { body = '#5a4232', line = CLAY, graze = 0, flip = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(z * flip, z);
    for (const [lx, ph, far] of [[-24, 0, 1], [14, 2.4, 1], [-29, 3.1, 0], [19, 5.4, 0]]) { const w = Math.sin(t + ph) * 5, up = Math.max(0, Math.cos(t + ph)) * 3; path([[lx, -22], [lx + w * 0.5, -11 - up * 0.4], [lx + w, -up]]); ink(line, far ? 0.55 : 1, 6); path([[lx, -22], [lx + w * 0.5, -11 - up * 0.4], [lx + w, -up]]); ink(far ? '52,38,34' : '90,66,50', 1, 3.8); }
    g.beginPath(); g.moveTo(-36, -41); g.quadraticCurveTo(-44, -30, -42, -10 + Math.sin(t) * 2); ink(line, 0.95, 1.3); ell(-42, -8 + Math.sin(t) * 2, 1.8, 3.6); fill(`rgba(${line},0.9)`);
    g.beginPath(); g.moveTo(-36, -42); g.quadraticCurveTo(-10, -46, 8, -44); g.quadraticCurveTo(18, -54, 28, -45); g.lineTo(30, -22); g.quadraticCurveTo(20, -14, 0, -16); g.quadraticCurveTo(-20, -12, -32, -19); g.quadraticCurveTo(-41, -28, -36, -42); g.closePath(); fill(body); ink(line, 1, 1.5);
    for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-24 + n * 8, -40); g.quadraticCurveTo(-20 + n * 8, -30, -24 + n * 8, -20); ink(line, 0.26, 0.8); }
    at(26, -38, graze, () => { g.beginPath(); g.moveTo(-3, -9); g.quadraticCurveTo(8, -12, 15, -11); g.quadraticCurveTo(24, -9, 31, 3); g.quadraticCurveTo(31, 9, 25, 9); g.quadraticCurveTo(15, 7, 10, 9); g.quadraticCurveTo(4, 17, -1, 18); g.closePath(); fill(body); ink(line, 1, 1.5); g.beginPath(); g.moveTo(14, -11); g.quadraticCurveTo(15, -23, 26, -24); ink(FAIR, 1, 2.2); g.beginPath(); g.moveTo(10, -11); g.quadraticCurveTo(8, -23, 16, -28); ink(FAIR, 0.8, 1.8); g.beginPath(); g.moveTo(9, -8); g.quadraticCurveTo(0, -10, -2, -4); g.quadraticCurveTo(5, -2, 9, -8); fill('#3c2c26'); ink(line, 0.9, 1); ell(19, -4, 1.3, 1.3); fill(`rgba(${FAIR},1)`); seg(28, 5, 30, 4, line, 0.8, 1); });
  }));
  const sheep = (x, y, z, now, ph = 0, flip = 1) => at(x, y, 0, () => { g.scale(z * flip, z); for (const q of [-9, -5, 5, 9]) seg(q, -8, q, 0, PALE, 0.9, 1.8); for (const [a, b, r] of [[-10, -14, 7], [-3, -18, 8], [5, -18, 8], [11, -14, 6.5], [0, -12, 9], [-6, -10, 6], [7, -10, 6]]) { ell(a, b, r, r * 0.86); fill('#c4cbe0'); } for (const [a, b, r] of [[-10, -14, 6], [-3, -18, 7], [5, -18, 7], [11, -14, 5.5], [0, -11, 6]]) { g.beginPath(); g.arc(a, b, r, 3.4, 5.9); ink('92,104,146', 0.8, 1); } at(17, -17 + Math.sin(now * 1.2 + ph) * 1.2, 0.35, () => { ell(0, 0, 6, 4); fill('#2a3354'); ink(LAMP, 0.9, 1); ell(-4, -3, 3, 1.6, -0.5); fill('#2a3354'); ink(LAMP, 0.8, 0.8); }); });
  const rock = (x, y, w, h, c = PALE, f = BODY) => { const P = [[-0.5, 0], [-0.46, -0.5], [-0.28, -0.86], [0.02, -1], [0.3, -0.84], [0.47, -0.42], [0.5, 0]].map(([a, b]) => [x + a * w, y + b * h]); poly(P, f, c, 0.95, 1.4); path([P[2], [x - w * 0.12, y - h * 0.5], [x - w * 0.24, y - h * 0.06]]); ink(c, 0.4, 0.9); path([P[4], [x + w * 0.16, y - h * 0.46], [x + w * 0.26, y - h * 0.08]]); ink(c, 0.4, 0.9); for (let n = 0; n < 5; n++) seg(x + w * (0.12 + n * 0.055), y - h * (0.62 - n * 0.08), x + w * (0.18 + n * 0.055), y - h * (0.4 - n * 0.08), c, 0.3, 0.8); };
  const grapes = (x, y, z = 1) => { for (const [a, b] of [[-6, 0], [0, 0], [6, 0], [-3, 6], [3, 6], [-5, 11], [1, 11], [-1, 16]]) { ell(x + a * z, y + b * z, 3.7 * z, 3.7 * z); fill('#6d4a9a'); ink('206,176,240', 0.9, 0.9); ell(x + (a - 1.2) * z, y + (b - 1.2) * z, 0.9 * z, 0.9 * z); fill('rgba(240,226,255,0.9)'); } };
  const leaf = (x, y, r, z, c = LEAF, a = 1) => at(x, y, r, () => { g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(5, -6, 14, 0); g.quadraticCurveTo(5, 6, 0, 0); fill(`rgba(${c},${0.45 * a})`); ink(c, a, 1); seg(1, 0, 12, 0, c, 0.7 * a, 0.7); });
  /** 矮桌：面在 y，脚往下 */
  const table = (x, y, w, h = 26, c = CLAY) => { for (const e of [-0.42, 0.42]) seg(x + e * w, y + 4, x + e * w * 1.04, y + h, c, 1, 4); g.beginPath(); g.roundRect(x - w / 2, y - 3, w, 8, 2); fill('#5a4030'); ink(c, 1, 1.4); seg(x - w / 2 + 5, y + 1, x + w / 2 - 5, y + 1, c, 0.35, 0.7); };
  /** 红黑的影：一缕缕往上窜的黑烟，没有脸 */
  const shade = (x, y, r, now, a = 1) => fade(a, () => { haze(x, y, r * 2.2, 0.35, RED); for (let n = 0; n < 7; n++) { const o = (n - 3) / 3, top = r * (1.5 - Math.abs(o) * 0.7 + 0.12 * Math.sin(now * 1.3 + n * 2)), S = (q, e) => { const w = r * 0.3 * Math.max(0, Math.sin(Math.PI * Math.min(1, 0.12 + q * 0.95))) ** 0.8 * (1 - q * 0.55); return [x + o * r * (0.35 + 0.55 * q) + Math.sin(q * 4.5 - now * 1.4 + n * 1.3) * r * 0.16 * q + e * w, y + r * 0.8 - q * (top + r * 0.8)]; }; g.beginPath(); for (let m = 0; m <= 16; m++) g.lineTo(...S(m / 16, -1)); for (let m = 16; m >= 0; m--) g.lineTo(...S(m / 16, 1)); g.closePath(); fill('rgba(9,4,8,0.85)'); ink(RED, 0.75, 1.1); } });
  const people = (P, now, a = 1, r = 4.4, c = LAMP) => P.forEach(([x, y, t = 0]) => light(x, y + Math.sin(now * 1.1 + t) * 0.8, r, c, a));
  const coins = (x, y, n, a = 1) => fade(a, () => { for (let k = 0; k < n; k++) { ell(x + ((k * 7) % 5) - 2, y - k * 3, 8, 2.8); fill('#8a6a3a'); ink(GOLD, 1, 1); } });
  return { ...K, haze, ground, scene, fade, love, paul, poly, box, loaf, bowl, cup, flame, fire, lamp, scroll, basket, sack, house, temple, altar, wheat, ox, sheep, rock, grapes, leaf, table, shade, people, coins };
};

const TOWN = [[-330, 60, 44], [-240, 46, 58], [-160, 58, 40], [560, 54, 46], [640, 44, 60], [724, 60, 42]];
const FLOCK = scatter(12, -300, 700, 224, 250, 91, 40).filter(([x]) => x < 40 || x > 360);
const SEEDS = (() => { const q = seeded(37); return Array.from({ length: 30 }, (_, n) => [n % 6, q(), q()]); })();

const sets = (K0) => {
  const K = props(K0), { g, at, ell, fill, ink, jar, light, path, ring, seg, shout, voice, haze, ground, scene, fade, love, paul, poly, box, loaf, bowl, cup, flame, lamp, scroll, basket, sack, house, temple, altar, wheat, ox, sheep, rock, grapes, leaf, table, shade, people, coins, sky, hills } = K;
  const town = (H, lit = 0.6) => TOWN.forEach(([x, w, h]) => house(x, H, w, h, lit));
  const wreath = (x, y, r, now, dry, gold, fallen = 0) => {
    for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, k = Math.floor(n / 2) / 17, t = Math.PI / 2 + e * (0.12 + k * 2.75), lx = x + Math.cos(t) * r, ly = y + Math.sin(t) * r, off = cl(fallen * 1.8 - ((n * 0.37) % 1) * 1.1), c = gold > 0.5 ? GOLD : [lerp(150, 164, dry), lerp(196, 118, dry), lerp(128, 72, dry)].map(Math.round).join(); for (const q of [-0.55, 0.55]) leaf(lx + off * 14 * Math.sin(n * 3), lerp(ly, y + r + 34 + (n % 4) * 3, ease(off)), t + e * 1.57 + q * (1 + dry * 0.5) + off * 3, r / 56, c, 1); }
    ring(x, y, r, gold > 0.5 ? GOLD : BRONZE, 0.9, 1.8);
  };
  return {
    asked({ s, now }) {
      const H = 222; scene(H); town(H);
      const k = ramp(s, 0, 1.5);
      scroll(200, 104, 170, 116, k, cl((s - 1.2) / 4.8));
      // 盘问的人站在两边，一句句问过来；他在中间写回答
      const ask = [[44, 218], [82, 238], [28, 246], [318, 240], [358, 218], [374, 246]];
      ask.forEach(([x, y], n) => { light(x, y, 5, LAMP, 1); const e = x < 200 ? 1 : -1; for (let m = 0; m < 3; m++) { const t = (now * 0.3 + m / 3 + n * 0.17) % 1; g.beginPath(); g.arc(x, y, 9 + t * 46, e > 0 ? -0.45 : Math.PI - 0.15, e > 0 ? 0.15 : Math.PI + 0.45); ink(LAMP, 0.85 * (1 - t), 1.4); } });
      haze(200, 212, 80, 0.45, ORANGE); paul(200, 212, 10, now); seg(212, 206, 226, 182, GOLD, 1, 2.4); seg(212, 206, 214, 201, FAIR, 1, 1.2);
      jar(250, 236, 18, 0.9);
    },
    seen({ s, now }) {
      const H = 222, k = ramp(s, 0.4, 3); scene(H, lerp(0.9, 0.5, k)); town(H, 0.3);
      // 一条路，一团大光迎着他：只有光，没有样子
      poly([[L, 262], [R, 262], [R, 234], [L, 234]], '#19264a', PALE, 0.5, 1); for (let n = 0; n < 20; n++) { ell(L + n * 64 + (n % 3) * 9, 240 + (n % 4) * 5, 3.4, 1.8); fill('#26365f'); ink(PALE, 0.45, 0.8); }
      haze(226, 98, 230, 0.9 * k, FAIR); haze(226, 98, 110, 0.9 * k); for (let n = 0; n < 36; n++) { const a = (n / 36) * TAU + now * 0.03, r1 = (n % 2 ? 58 : 82) + Math.sin(now * 1.6 + n) * 4; seg(226 + Math.cos(a) * 34, 98 + Math.sin(a) * 34, 226 + Math.cos(a) * lerp(34, r1, k), 98 + Math.sin(a) * lerp(34, r1, k), GOLD, 0.85 * k, 1.4); } light(226, 98, 24 * k, GOLD, k);
      const x = lerp(60, 132, ramp(s, 0, 2)); for (let n = 0; n < 7; n++) { const q = 8 + n * 16; if (q < x - 10) { ell(q, 247 - (n % 2) * 4, 2.2, 1.2); fill(`rgba(${ORANGE},0.7)`); } } paul(x, 238, 8, now); ring(x, 238, 15, GOLD, 0.9 * k, 1.4);
    },
    seal({ s, now }) {
      const H = 232; scene(H, 0.7, 0.4); const dn = ramp(s, 0.5, 1.8), up = ramp(s, 2.4, 4), y = lerp(lerp(60, 128, dn), 44, up), k = ramp(s, 2.2, 3.6);
      // 一块软泥，印章按下去再提起来，留下的印是他们聚在一起的样子
      g.beginPath(); g.moveTo(104, 212); g.bezierCurveTo(88, 176, 130, 156, 200, 156); g.bezierCurveTo(272, 156, 312, 176, 296, 212); g.bezierCurveTo(286, 238, 114, 238, 104, 212); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.8); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(116 + n * 4, 214 + n * 3.6); g.quadraticCurveTo(200, 230 + n * 2.4, 284 - n * 4, 214 + n * 3.6); ink(CLAY, 0.25, 0.8); }
      ell(200, 188, 68, 24); fill(k > 0.02 ? '#3a2a24' : '#5b4334'); ink(CLAY, 0.4 + 0.6 * k, 1.6); ell(200, 188, 60, 20); ink(CLAY, 0.8 * k, 1); haze(200, 188, 100, 0.5 * k, LAMP);
      for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU + 0.3, q = n < 8 ? 1 : 0; if (n < 8) seg(200, 188, 200 + Math.cos((n / 8) * TAU) * 42, 188 + Math.sin((n / 8) * TAU) * 13, GOLD, 0.8 * k, 1.1); light(200 + q * Math.cos((n / 8) * TAU) * 42, 188 + q * Math.sin((n / 8) * TAU) * 13, q ? 4 : 5, q ? LAMP : GOLD, k); }
      at(200, y, 0, () => { g.beginPath(); g.moveTo(-11, -52); g.quadraticCurveTo(-18, -20, -46, 8); g.lineTo(-46, 22); g.lineTo(46, 22); g.lineTo(46, 8); g.quadraticCurveTo(18, -20, 11, -52); g.closePath(); fill('#26365f'); ink(LAMP, 1, 1.7); ell(0, -54, 14, 9); fill('#26365f'); ink(LAMP, 1, 1.6); ell(0, -54, 5, 3.4); fill('#0a1020'); ink(LAMP, 0.9, 1); seg(-46, 14, 46, 14, LAMP, 0.6, 1); for (let n = 0; n < 6; n++) seg(14 + n * 5, 4 + n * 0.8, 16 + n * 5, 12, LAMP, 0.4, 0.8); });
      paul(338, 180, 10, now); people([[36, 236, 1], [62, 248, 3], [-40, 240, 2], [448, 240, 4], [500, 248, 1]], now, 0.7);
    },
    meal({ s, now }) {
      const H = 220; scene(H - 6, 0.8, 0.5); lamp(200, 96, 1.2, now); seg(150, 96, 250, 96, PALE, 0.9, 3); seg(168, 96, 168, 106, PALE, 0.7, 1.6); seg(232, 96, 232, 106, PALE, 0.7, 1.6);
      // 一桌平常的吃喝，灯架下面
      table(200, 190, 236, 40); jar(116, 188, 44, 1); for (const [x, y] of [[186, 187], [177, 179]]) loaf(x, y, 1.25); bowl(236, 187, 17, '214,206,120'); at(284, 183, 0, () => { g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -9, 13, 0); g.lineTo(20, -5); g.lineTo(20, 5); g.lineTo(13, 0); g.quadraticCurveTo(0, 8, -14, 0); fill('#3c5480'); ink(LAMP, 1, 1.2); ell(-8, -1, 1, 1); fill(`rgba(${FAIR},1)`); });
      const k = ramp(s, 1.4, 3.4); loaf(lerp(166, 84, k), lerp(187, 212, k) - Math.sin(Math.PI * k) * 40, 1.25); cup(lerp(222, 332, k), lerp(187, 218, k) - Math.sin(Math.PI * k) * 40, 24); haze(64, 196, 70, 0.4, ORANGE); paul(64, 196, 10, now); light(352, 196, 7, TEAL, 1); ring(64, 196, 18, ORANGE, 0.6 * k, 1.1); ring(352, 196, 15, TEAL, 0.6 * k, 1.1);
      jar(-60, 226, 56, 0.8); jar(-104, 232, 40, 0.7); jar(468, 230, 58, 0.8);
    },
    pairs({ s, now }) {
      const H = 200; scene(H, 1); town(H, 0.7); poly([[L, 252], [R, 252], [R, 214], [L, 214]], '#19264a', PALE, 0.55, 1);
      // 别的使徒两个两个走在路上，只有他一个人走
      const go = ramp(s, 0, 6.5) * 74; for (const [x, c] of [[-190, LAMP], [-90, LAMP], [128, LAMP], [206, LAMP], [284, LAMP], [420, LAMP], [540, LAMP]]) { const X = x + go; for (let n = 1; n < 5; n++) { ell(X - 12 - n * 9, 238 - (n % 2) * 4, 1.7, 1); fill(`rgba(${c},${0.6 - n * 0.1})`); } haze(X + 7, 226, 34, 0.35, PINK); light(X, 227 - Math.abs(Math.sin(now * 2.4 + x)) * 1.6, 6, c, 1); light(X + 15, 229 - Math.abs(Math.sin(now * 2.4 + x + 1)) * 1.6, 5.4, PINK, 1); }
      const X = 10 + go * 0.55; paul(X, 230, 8, now); ring(X + 20, 231, 6, PINK, 0.75, 1.2);
      house(330, H, 64, 56, 1); house(98, H, 56, 48, 0.9); jar(142, H + 2, 26, 0.9);
    },
    tent({ s, now }) {
      const H = 228; scene(H, 1, 0.6); const k = cl((s - 0.4) / 5.6);
      // 夜里缝帐篷：粗布一幅一幅拼起来，针带着线往前走
      poly([[58, H], [122, 92], [278, 92], [342, H]], '#3a3040', CLAY, 1, 1.9); for (let n = 1; n < 6; n++) { const t = n / 6; seg(lerp(122, 278, t), 92, lerp(58, 342, t), H, CLAY, 0.55, 1.1); } for (let n = 1; n < 12; n++) { const t = n / 12; seg(lerp(122, 58, t), lerp(92, H, t), lerp(278, 342, t), lerp(92, H, t), CLAY, 0.13, 0.7); }
      poly([[176, H], [200, 134], [224, H]], '#0a1020', CLAY, 0.9, 1.3); seg(122, 92, 112, 74, PALE, 1, 3); seg(278, 92, 288, 74, PALE, 1, 3); seg(122, 92, 20, H + 4, PALE, 0.7, 1); seg(278, 92, 380, H + 4, PALE, 0.7, 1); for (const x of [20, 380]) seg(x - 3, H - 4, x + 3, H + 9, CLAY, 1, 2.4);
      const X = (t) => lerp(252, 295, t), Y = (t) => lerp(92, H, t); for (let n = 0; n < 26; n++) { const t = n / 26; if (t < k) seg(X(t) - 5, Y(t), X(t) + 6, Y(t) + 3, GOLD, 1, 1.6); }
      const nx = X(Math.min(k, 0.98)), ny = Y(Math.min(k, 0.98)); g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(nx + 22, ny - 22 + Math.sin(now * 3) * 4, nx + 28, ny - 2); ink(GOLD, 1, 1.2); seg(nx + 27, ny - 5, nx + 40, ny + 7, FAIR, 1, 2);
      paul(nx + 46, Math.min(ny + 2, H - 6), 9, now); const u = k * 0.72, bx = (q) => lerp(148, 105, q); for (let n = 0; n < 26; n++) { const q = n / 26; if (q < u) seg(bx(q) - 6, lerp(92, H, q) + 3, bx(q) + 5, lerp(92, H, q), GOLD, 1, 1.6); } light(bx(u) - 14, lerp(92, H, u) + 4, 8.5, TEAL, 1); lamp(200, H + 8, 0.95, now); jar(-66, H + 10, 50, 0.8); poly([[430, H + 8], [450, H - 30], [540, H - 30], [560, H + 8]], '#3a3040', CLAY, 0.7, 1.2);
    },
    soldier({ s, now }) {
      const H = 224; scene(H, 0.9); // 军营：帐篷、盾、枪、头盔；粮和钱是别人送来的
      for (const x of [-250, -130, 60, 500, 620]) { poly([[x - 46, H], [x, H - 60], [x + 46, H]], '#26304f', LAMP, 0.8, 1.2); poly([[x - 9, H], [x, H - 34], [x + 9, H]], '#0a1020', LAMP, 0.7, 0.9); }
      for (const x of [118, 128]) { seg(x, H + 6, x + 6, 66, CLAY, 1, 2.2); poly([[x + 2, 68], [x + 6.6, 48], [x + 11, 68]], '#8fa2cc', LAMP, 1, 1.1); }
      ell(168, 188, 32, 38); fill('#46303a'); ink(BRONZE, 1, 2); ell(168, 188, 25, 30); ink(BRONZE, 0.6, 1); ell(168, 188, 8, 9); fill('#7a5638'); ink(BRONZE, 1, 1.2); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU; seg(168 + Math.cos(a) * 11, 188 + Math.sin(a) * 13, 168 + Math.cos(a) * 24, 188 + Math.sin(a) * 28, BRONZE, 0.7, 1.2); }
      at(222, H + 12, 0, () => { g.beginPath(); g.moveTo(-15, 0); g.lineTo(-15, -14); g.arc(0, -14, 15, Math.PI, TAU); g.lineTo(15, 0); g.lineTo(9, 0); g.lineTo(9, -11); g.lineTo(-9, -11); g.lineTo(-9, 0); g.closePath(); fill('#5c4230'); ink(BRONZE, 1, 1.4); g.beginPath(); g.moveTo(-10, -26); g.quadraticCurveTo(0, -42, 12, -26); fill('#8c3a3e'); ink('240,130,110', 1, 1.1); });
      light(222, 176, 9, LAMP, 1); for (let n = 0; n < 3; n++) { const k = ramp(s, 0.4 + n * 1.2, 2 + n * 1.2); sack(lerp(430, 284 + n * 28 - (n === 2 ? 42 : 0), k), H + 12 - (n === 2 ? 0 : 0) - Math.abs(Math.sin(k * 9)) * 3 * (1 - k) - (n === 2 ? 27 * k : 0), 1.05); } coins(350, H + 14, 5, ramp(s, 4, 5));
    },
    vine({ s, now }) {
      const H = 226; scene(H); // 葡萄架：熟了的一串摘下来，归栽它的人
      for (const x of [-300, -180, -60, 60, 200, 340, 460, 580, 700]) { seg(x, H + 6, x, 92, CLAY, 0.95, 3.2); g.beginPath(); g.moveTo(x + 8, H + 4); g.bezierCurveTo(x - 10, 190, x + 16, 140, x + 2, 94); ink('150,120,90', 1, 3); } seg(L, 92, R, 92, CLAY, 0.95, 2.8); seg(L, 110, R, 110, CLAY, 0.5, 1.2);
      for (let n = 0; n < 60; n++) { const x = L + 10 + n * 20.5; leaf(x, 92 + Math.sin(n * 2.3) * 9, 0.6 + (n * 1.7) % 2.4 + Math.sin(now * 0.8 + n) * 0.06, 1.25); leaf(x + 6, 98 + Math.sin(n * 3.1) * 10, 2.2 + (n * 0.9) % 1.6, 1.05); }
      [-250, -120, 0, 96, 132, 262, 298, 400, 520, 640].forEach((x, n) => grapes(x, 116 + (n % 3) * 6, 1.15));
      const k = ramp(s, 1.2, 3.6), e = ramp(s, 3.6, 5.4); grapes(200 - 6 * k, lerp(120, 192, k), 1.5); light(182, 236, lerp(7, 10, e), LAMP, 1); ring(182, 236, 17, FAIR, 0.8 * e, 1.3); haze(182, 230, 60, 0.4 * e, LAMP); basket(262, 250, 26); for (const [x, y] of [[248, 226], [264, 224], [276, 227]]) grapes(x, y - 4, 0.75);
    },
    flock({ s, now }) {
      const H = 200; scene(H, 1, 0.9); for (let n = 0; n < 90; n++) { const x = L + n * 13.9, y = 212 + (n * 17) % 42; for (const d of [-2, 0, 2]) seg(x, y, x + d, y - 5, LEAF, 0.5, 0.9); }
      [[-210, 226, 1.3, 1], [-120, 244, 1.4, -1], [36, 214, 1.3, 1], [100, 232, 1.5, 1], [338, 216, 1.3, -1], [372, 244, 1.5, -1], [470, 226, 1.4, 1], [570, 242, 1.5, -1]].forEach(([x, y, z, f], n) => sheep(x, y, z, now, n * 1.7, f));
      // 羊奶一滴滴落满一碗，牧羊的人喝
      const k = ramp(s, 0.4, 4); sheep(196, 206, 2, now, 0.5, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.8 + n / 4) % 1; ell(196, 192 + t * 34, 1.7, 2.6); fill(`rgba(${FAIR},${k < 1 ? 1 : 0})`); } bowl(196, 246, 26, '246,244,238', k); light(262, 222, 9, LAMP, 1); seg(276, 244, 280, 176, CLAY, 1, 2.6); g.beginPath(); g.arc(273, 176, 7, Math.PI, TAU); ink(CLAY, 1, 2.6); ring(262, 222, 16, FAIR, 0.8 * ramp(s, 4, 5.6), 1.2);
    },
    ox({ s, now }) {
      const H = 196; scene(H); // 打谷场：牛拖着打谷板绕圈，嘴没有套住，随时低头吃一口
      ell(200, 232, 190, 36); fill('#3c3528'); ink(GOLD, 0.9, 1.5); for (let n = 0; n < 150; n++) { const a = n * 2.4, r = Math.sqrt((n + 1) / 151); const x = 200 + Math.cos(a) * r * 180, y = 232 + Math.sin(a) * r * 32; seg(x, y, x + 9 * Math.cos(n * 1.3), y - 3 * Math.sin(n * 2.1), GOLD, 0.65, 1); }
      const k = ramp(s, 0, 5), x = lerp(96, 178, k), eat = ramp(s, 4.6, 6.4); seg(x - 34, 214, x - 78, 232, CLAY, 1, 1.8); poly([[x - 128, 236], [x - 72, 236], [x - 64, 226], [x - 122, 226]], '#5a4030', CLAY, 1, 1.4); light(x - 98, 214, 6.5, LAMP, 1);
      ox(x, 236, 1.75, s < 5 ? now * 3.2 : 0, { graze: lerp(0.15, 1.02, eat) }); if (eat > 0.5) for (let n = 0; n < 7; n++) seg(x + 72 + n * 3, 232, x + 66 + n * 5, 220 - (n % 3) * 4, GOLD, eat, 1.5);
      // 编的嘴套扔在一边，没用上
      at(344, 246, 0.5, () => { g.beginPath(); g.moveTo(-13, -13); g.quadraticCurveTo(-12, 7, 0, 8); g.quadraticCurveTo(12, 7, 13, -13); ink(BRONZE, 1, 1.6); ell(0, -13, 13, 4); ink(BRONZE, 1, 1.5); for (const q of [-6, 0, 6]) seg(q, -10, q * 0.6, 6, BRONZE, 0.8, 1); seg(-11, -4, 11, -4, BRONZE, 0.8, 1); g.beginPath(); g.moveTo(13, -13); g.quadraticCurveTo(28, -24, 22, -4); ink(BRONZE, 1, 1.3); });
      for (const x0 of [-60, -96, 440, 476, 512]) { poly([[x0 - 20, H + 14], [x0 - 9, H - 26], [x0 + 9, H - 26], [x0 + 20, H + 14]], '#4a3f2a', GOLD, 0.8, 1.1); seg(x0 - 13, H - 6, x0 + 13, H - 6, GOLD, 0.9, 1.8); for (let n = -3; n <= 3; n++) seg(x0 + n * 2, H - 26, x0 + n * 4, H - 38, GOLD, 0.9, 1.1); }
    },
    plow({ s, now }) {
      const H = 178; scene(H, 1, 0.8); const k = cl(s / 6), X = lerp(16, 166, ease(k)); // 左：犁过的地里，盼望先长出来；右：打下的谷分给打谷的人
      for (let n = 0; n < 8; n++) { const y = 194 + n * 9; seg(L, y, Math.min(X, 176), y, '122,92,70', 0.95, 2.6); seg(L, y + 2.6, Math.min(X, 176), y + 2.6, PALE, 0.25, 0.7); }
      for (let n = 0; n < 40; n++) { const x = X - 34 - n * 13, y = 203 + (n * 27) % 54, h = Math.min(30, (X - x) * 0.25) * ramp(s, 1, 4); if (h > 4) wheat(x, y, h, now, 0.95); }
      seg(X - 8, 214, X + 32, 196, CLAY, 1, 3); poly([[X - 10, 210], [X - 18, 228], [X - 2, 218]], '#8fa2cc', LAMP, 1, 1.2); seg(X - 8, 214, X - 20, 184, CLAY, 1, 2.6); light(X - 27, 184, 7.5, LAMP, 1);
      const pile = ramp(s, 1.4, 5); g.beginPath(); g.moveTo(238, 246); g.quadraticCurveTo(290, 246 - 118 * pile, 344, 246); g.closePath(); fill('#8a6a3a'); ink(GOLD, 1, 1.5); for (let n = 0; n < 70; n++) { const t = (n * 0.618) % 1, x = lerp(244, 338, t), top = 246 - 59 * pile * (1 - ((x - 291) / 54) ** 2), y = lerp(244, top + 3, (n * 0.37) % 1); ell(x, y, 1.7, 1.1); fill(`rgba(${FAIR},0.75)`); }
      for (let n = 0; n < 12; n++) { const t = (now * 0.6 + n / 12) % 1; ell(290 + Math.sin(n * 4) * 22, lerp(126, 244 - 50 * pile, t), 1.7, 1.2); fill(`rgba(${GOLD},${s < 6.9 ? 0.9 : 0.5})`); }
      light(364, 214, 7.5, LAMP, 1); sack(376, 250, 0.85 * ramp(s, 4, 5.4), ramp(s, 4, 5.4)); for (let n = 0; n < 14; n++) wheat(440 + n * 26, 208 + (n * 31) % 40, 34, now, 0.8);
    },
    sow({ s, now }) {
      const H = 220; scene(H); const P = [[176, 232], [214, 240], [252, 230], [288, 242], [324, 231], [360, 241]];
      // 他撒的是一粒粒金光，落进人心里；从人那边收回来的只是几个饼
      SEEDS.forEach(([i, a, b], n) => { const k = cl((s - 0.2 - n * 0.07) / 1.6); if (k <= 0) return; const [x, y] = P[i], tx = x + (a - 0.5) * 10, ty = y - 2 + (b - 0.5) * 6; ell(lerp(72, tx, k), lerp(184, ty, k * k) - Math.sin(Math.PI * k) * (76 + b * 30), 2.2, 2.2); fill(`rgba(255,226,158,${k < 1 ? 1 : 0})`); });
      P.forEach(([x, y], n) => { const k = ramp(s, 1.8 + n * 0.15, 3.4 + n * 0.15); haze(x, y, 34, 0.7 * k); light(x, y, 6.4, LAMP, 1); light(x, y, 3.4 * k, GOLD, k); for (let m = 0; m < 5; m++) { const a = -Math.PI / 2 + (m - 2) * 0.42; seg(x + Math.cos(a) * 10, y + Math.sin(a) * 10, x + Math.cos(a) * lerp(10, 25, k), y + Math.sin(a) * lerp(10, 25, k), GOLD, k, 1.4); } });
      haze(66, 190, 76, 0.45, ORANGE); paul(66, 190, 10, now); at(72, 226, 0, () => { g.beginPath(); g.moveTo(-18, -12); g.quadraticCurveTo(-20, 12, 0, 13); g.quadraticCurveTo(20, 12, 18, -12); g.closePath(); fill('#4a4038'); ink(CLAY, 1, 1.3); for (let n = 0; n < 9; n++) { ell(-13 + n * 3.2, -12 - (n % 3) * 1.6, 2, 2); fill('rgba(255,226,158,1)'); } });
      for (let n = 0; n < 3; n++) { const k = ramp(s, 4.2 + n * 0.5, 6 + n * 0.5); if (k > 0) loaf(lerp([252, 214, 176][n], 104 + n * 21, k), lerp(230, 247, k) - Math.sin(Math.PI * k) * 34, 1.2, k * 3); }
      people(FLOCK.map(([x, y, t]) => [x > 200 ? x + 60 : x - 60, y, t]), now, 0.6);
    },
    clear({ s, now }) {
      const H = 206; scene(H, 1); poly([[L, 250], [R, 250], [R, 220], [L, 220]], '#19264a', PALE, 0.55, 1);
      // 路边摆着该给他的饼，别人在取；他绕过去，先把路上的石头搬开，让那点金光一路过去
      basket(52, 218, 26); for (const [x, y] of [[38, 203], [52, 203], [66, 203], [45, 196], [59, 196]]) loaf(x, y, 0.95); light(14, 208, 5.5, LAMP, 1); light(92, 209, 5.5, LAMP, 1); loaf(4, 220, 0.8); loaf(104, 220, 0.8);
      const mv = ramp(s, 0.4, 3); rock(lerp(196, 214, mv), lerp(244, 268, mv), 44, 30, PALE, '#2a3759'); if (mv > 0.05 && mv < 0.95) for (let n = 0; n < 6; n++) { ell(184 - n * 5, 246 - (n % 3) * 4, 2.4, 2.4); fill(`rgba(${PALE},0.5)`); }
      paul(lerp(150, 180, mv), lerp(234, 256, mv), 9, now); const go = ramp(s, 2.8, 6), X = lerp(120, 336, go); for (let n = 1; n < 12; n++) { const q = X - n * 9; if (q > 120) { ell(q, 233, 2.6 - n * 0.16, 2.6 - n * 0.16); fill(`rgba(255,226,158,${0.85 - n * 0.06})`); } } love(X, 233, 7, now);
      [[276, 48, 50, 0], [330, 52, 68, 1], [384, 46, 46, 2], [452, 56, 58, 3], [520, 48, 44, 4]].forEach(([x, w, h, n]) => house(x, H + 6, w, h, 0.1 + 0.9 * ramp(s, 4 + n * 0.35, 5 + n * 0.35)));
    },
    altar({ s, now }) {
      const H = 224; scene(H, 0.8, 0.4); temple(200, H - 2, 262, 170, 0.75); altar(200, H + 14, 74, 58, now);
      for (let n = 0; n < 6; n++) { const t = (now * 0.12 + n / 6) % 1; ell(200 + Math.sin(t * 5 + n) * 12 * t, 142 - t * 120, 7 + t * 15, 5 + t * 9); fill(`rgba(${PALE},${0.16 * (1 - t)})`); }
      // 祭坛上的东西分到伺候祭坛的人手里
      [[104, 230], [72, 246], [298, 230], [330, 246]].forEach(([x, y], n) => { const k = ramp(s, 0.8 + n * 0.7, 2.4 + n * 0.7), e = x < 200 ? -1 : 1; light(x, y, 7, FAIR, 1); if (k > 0) loaf(lerp(200, x + e * 17, k), lerp(180, y + 5, k) - Math.sin(Math.PI * k) * 22, 1.2); });
      jar(20, H + 16, 38, 0.9); jar(378, H + 14, 34, 0.9); jar(-70, H + 12, 52, 0.7); jar(474, H + 12, 52, 0.7); paul(40, 196, 0.01, now, 0);
    },
    none({ s, now }) {
      const H = 212; scene(H, 0.9, 0.5); const x = lerp(30, 352, ramp(s, 0.2, 6)), near = (q) => 1 - 0.55 * cl((x - q) / 40); // 该得的一样样摆着；他走过去，一样也没拿
      const stand = (q) => { box(q - 27, 176, 54, 46, '#24325a', PALE, 0.95, 1.2); box(q - 31, 171, 62, 7, '#2d3d6c', PALE, 0.95, 1.1); for (const y of [190, 205]) seg(q - 27, y, q + 27, y, PALE, 0.25, 0.7); };
      [68, 156, 244, 332, -110, 510].forEach(stand);
      fade(near(68), () => { for (const [a, b] of [[-11, 0], [10, 0], [0, -9]]) loaf(68 + a, 171 + b, 1.25); }); fade(near(156), () => { grapes(150, 142, 1.25); grapes(166, 147, 1.05); leaf(152, 142, 3.4, 1.2); }); fade(near(244), () => bowl(244, 171, 21, '246,244,238')); fade(near(332), () => { sack(322, 171, 0.95); coins(349, 170, 4); }); jar(-110, 171, 40, 0.8); jar(510, 171, 40, 0.8);
      for (let n = 0; n < 24; n++) { const q = 24 + n * 14; if (q < x - 12) { ell(q, 245 - (n % 2) * 4, 2.2, 1.2); fill(`rgba(${ORANGE},0.75)`); } } haze(x, 236, 70, 0.5, ORANGE); paul(x, 236, 10, now);
    },
    must({ s, now }) {
      const H = 224; scene(H, 0.5, 0.5); const k = ramp(s, 0.3, 2.4); town(H, 0.3);
      // 上面压下来的吩咐，他不得不往外喊；身后的黑只等他停口
      g.beginPath(); g.moveTo(L, -400); for (let y = -120; y <= 300; y += 12) g.lineTo(lerp(-40, 62, k) + 16 * Math.sin(y * 0.05 + now * 1.3) + 9 * Math.sin(y * 0.11 - now), y); g.lineTo(L, 300); g.closePath(); fill('#080408'); ink(RED, 0.9, 1.8); for (let m = 1; m < 5; m++) { g.beginPath(); for (let y = -120; y <= 300; y += 12) g.lineTo(lerp(-40, 62, k) - m * 11 + 16 * Math.sin(y * 0.05 + now * 1.3) + 9 * Math.sin(y * 0.11 - now), y); ink(RED, 0.4 - m * 0.07, 1); }
      haze(178, 26, 130, 0.75 * k); for (let n = 0; n < 5; n++) { const t = (now * 0.28 + n / 5) % 1; g.beginPath(); g.arc(178, 6, 34 + t * 138, Math.PI * 0.36, Math.PI * 0.64); ink(GOLD, Math.sin(Math.PI * t) * k, 1.8); } light(178, 26, 12, GOLD, k);
      for (let n = 0; n < 5; n++) { const t = (now * 0.32 + n / 5) % 1; g.beginPath(); g.arc(178, 196, 18 + t * 170, -0.62, 0.42); ink(ORANGE, 0.95 * (1 - t), 1.8); } haze(178, 196, 80, 0.5, ORANGE); paul(178, 196, 11, now); people([[266, 226, 1], [300, 242, 2], [330, 224, 3], [364, 240, 5], [430, 230, 4], [486, 246, 2]], now, 1, 5);
    },
    steward({ s, now }) {
      const H = 232; scene(H, 0.6, 0); box(L, -60, R - L, H + 60, '#141d38'); for (let y = 0; y < H; y += 14) { seg(L, y, R, y, PALE, 0.09, 0.6); for (let x = L + ((y / 14) % 2) * 15; x < R; x += 30) seg(x, y, x, y + 14, PALE, 0.08, 0.6); }
      for (const y of [84, 146]) { box(L, y, R - L, 6, '#5a4030', CLAY, 0.95, 1.1); } for (let n = 0; n < 40; n++) { const x = L + 16 + n * 31, z = (n * 7) % 3; if (x > 138 && x < 262) continue; jar(x, 84, 32 + z * 5, 0.9); if (n % 4 === 3) sack(x, 146, 1.05); else jar(x, 146, 36 - z * 3, 0.9); }
      // 主人的库房：钥匙交到他手上
      const k = ramp(s, 0.6, 3), y = lerp(20, 112, k); haze(200, y, 90, 0.6); at(200, y, 0, () => { ring(0, -26, 13, GOLD, 1, 3.4); seg(0, -13, 0, 44, GOLD, 1, 4.4); seg(0, 44, 22, 44, GOLD, 1, 4.4); for (const q of [8, 15, 22]) seg(q, 44, q, 56, GOLD, 1, 3); seg(-5, -8, 5, -8, FAIR, 0.8, 1.6); });
      haze(200, 206, 80, 0.5, ORANGE); paul(200, 206, 11, now); ring(200, 206, 20, GOLD, 0.9 * ramp(s, 3, 4.6), 1.4); scroll(292, 208, 60, 44, ramp(s, 2.6, 4), 1); lamp(108, 238, 1.1, now);
    },
    gift({ s, now }) {
      const H = 222; scene(H, 1); town(H, 0.6); const P = [[52, 232], [96, 246], [140, 234], [262, 234], [306, 246], [350, 232], [-30, 240], [-92, 230], [432, 240], [496, 230]];
      haze(200, 142, 130, 0.5); haze(200, 142, 60, 0.7, ORANGE); paul(200, 142, 12, now);
      // 金光白白分出去；各人的钱袋扎着口，一文没动，他面前的碗是空的
      P.forEach(([x, y], n) => { const k = ramp(s, 0.5 + n * 0.3, 2.3 + n * 0.3), e = x < 200 ? -1 : 1; for (let m = 0; m < 7; m++) { const t = (now * 0.3 + m / 7 + n * 0.13) % 1; if (t > k) continue; ell(lerp(200, x, t), lerp(142, y, t * t) - Math.sin(Math.PI * t) * 34, 2.2, 2.2); fill(`rgba(255,226,158,${Math.sin(Math.PI * t)})`); } haze(x, y, 34, 0.7 * k); light(x, y, 6.4, k > 0.5 ? GOLD : LAMP, 1); sack(x + e * 15, y + 9, 0.42); });
      bowl(200, 226, 24, null);
    },
    slave({ s, now }) {
      const H = 178; scene(H, 0.9, 0.5); // 众人坐在高处，他在底下挑水，一杯一杯给他们倒
      box(L, 176, R - L, 28, '#24325a', LAMP, 0.9, 1.3); for (let x = L; x < R; x += 34) seg(x, 176, x, 204, LAMP, 0.25, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, 205, R - L, 200);
      const x = lerp(50, 330, ramp(s, 0.2, 6.6)); [40, 88, 136, 184, 232, 280, 328, 376, -20, -84, -150, 440, 506, 570].forEach((q, n) => { light(q, 156, 7, LAMP, 1); const k = q < x + 6 ? 1 : 0; cup(q + 19, 175, 22, k ? '120,170,226' : '20,22,38', 1, LAMP); });
      const yy = 230 + Math.abs(Math.sin(s * 5)) * 1.5; g.beginPath(); g.moveTo(x - 46, yy - 8); g.quadraticCurveTo(x, yy - 22, x + 46, yy - 8); ink(CLAY, 1, 3.4); for (const e of [-1, 1]) { seg(x + e * 44, yy - 9, x + e * 44, yy + 2, PALE, 1, 1.2); jar(x + e * 44, yy + 26, 26, 1); } haze(x, yy, 64, 0.5, ORANGE); paul(x, yy, 10, now);
      const c = (x % 48) / 48; g.beginPath(); g.moveTo(x + 44, yy - 2); g.quadraticCurveTo(x + 38, 180, x + 24, 172); ink('150,196,240', 0.9 * Math.abs(Math.sin(s * 2.6)) * (s < 6.4 ? 1 : 0), 2);
      // 解开的脚镣：他本来是自由的
      if (c >= 0) at(30, 248, 0, () => { g.beginPath(); g.arc(0, 0, 9, 0.6, 5.2); ink(PALE, 0.9, 3); for (let n = 0; n < 3; n++) { ell(15 + n * 9, 2, 5, 3); ink(PALE, 0.9, 1.6); } });
    },
    law({ s, now }) {
      const H = 222; scene(H, 0.9); // 律法写在卷上，像一道篱围着他们；他走进篱笆里，和他们一样
      const k = ramp(s, 0.6, 3.4); house(-90, H, 74, 60, 0.8); house(500, H, 74, 62, 0.8); haze(226, 74, 120, 0.4, FAIR); scroll(226, 74, 168, 84, 1, 1);
      ell(226, 220, 126, 32); fill('#1c2a52'); ink(LAMP, 0.95, 1.8); for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU; if (Math.abs(a - Math.PI) < 0.16) continue; const x = 226 + Math.cos(a) * 126, y = 220 + Math.sin(a) * 32; seg(x, y + 2, x, y - 17, CLAY, a > Math.PI ? 0.6 : 1, 2.2); }
      for (const q of [-16, 0]) { g.beginPath(); for (let n = 0; n <= 60; n++) { const a = Math.PI + 0.16 + (n / 60) * (TAU - 0.32); g.lineTo(226 + Math.cos(a) * 126, 220 + Math.sin(a) * 32 - 6 + q * 0.5); } ink(CLAY, 0.8, 1.2); }
      [[176, 214, 1], [206, 230, 3], [262, 210, 5], [290, 228, 2], [240, 232, 4], [312, 212, 6]].forEach(([x, y, t]) => { light(x, y + Math.sin(now + t) * 0.8, 6, LAMP, 1); ring(x, y, 11, LAMP, 0.85, 1.2); });
      const x = lerp(34, 222, k), y = lerp(220, 212, k); haze(x, y, 56, 0.5, ORANGE); paul(x, y, lerp(10, 6.6, k), now); ring(x, y, 11, LAMP, 0.95 * ramp(k, 0.5, 1), 1.4);
    },
    greek({ s, now }) {
      const H = 220; scene(H, 0.9); temple(284, H, 172, 128, 1); temple(-190, H, 120, 90, 0.6); temple(600, H, 150, 104, 0.6); const k = ramp(s, 0.6, 3.4);
      // 外族人那边没有篱笆；他脚下一直是从那团金光铺过来的路
      const x = lerp(62, 222, k), y = lerp(214, 240, k); [[176, 230, TEAL], [198, 247, LAMP], [252, 230, '196,176,240'], [276, 246, TEAL], [306, 232, LAMP], [338, 245, '196,176,240'], [146, 246, LAMP]].forEach(([a, b, c], n) => light(a, b + Math.sin(now * 1.1 + n) * 0.8, 6.4, c, 1));
      const road = (u) => [lerp(44, 340, u), 206 + 46 * ease(u * 1.7) - 4 * Math.sin(u * 5)], on = cl((x - 44) / 296), pts = []; for (let m = 0; m <= 30; m++) pts.push(road((m / 30) * on)); path(pts); ink(GOLD, 0.3, 7); path(pts); ink(GOLD, 1, 2.2);
      love(44, 200, 12, now); for (let n = 0; n < 5; n++) { const [a, b] = road(((now * 0.2 + n / 5) % 1) * on); ell(a, b, 2.2, 2.2); fill(`rgba(${FAIR},1)`); } ring(x, y, 14, GOLD, k, 2.2); haze(x, y, 50, 0.5, ORANGE); paul(x, y, lerp(10, 7, k), now);
    },
    weak({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3.2), b = ramp(s, 3.8, 6.4); scene(H, 0.6, 0.4); // 断墙下几点弱光；他也变小变暗，挨着他们，再一起亮回来
      poly([[110, H], [110, 118], [132, 126], [150, 112], [168, 140], [196, 134], [212, 158], [246, 160], [262, 186], [290, 190], [300, H]], '#1b2747', PALE, 0.85, 1.4); for (let y = 130; y < H; y += 12) for (let x = 114 + ((y / 12) % 2) * 9; x < 296; x += 18) if (y > 118 + (x - 110) * 0.42) box(x, y, 16, 10, null, PALE, 0.2, 0.7);
      for (const [x, y] of [[148, 238], [204, 246], [262, 238]]) { g.beginPath(); g.roundRect(x - 23, y + 3, 46, 7, 3); fill('#3a3040'); ink(CLAY, 0.7, 1); }
      [[146, 238], [206, 245], [262, 237]].forEach(([x, y], n) => { haze(x, y, 44, 0.6 * b, LAMP); light(x, y, lerp(3.2, 6.4, b), LAMP, lerp(0.45 + 0.12 * Math.sin(now * 2 + n), 1, b)); });
      const x = lerp(40, 176, k), y = lerp(180, 238, k); haze(x, y, lerp(80, 40, k) + 26 * b, lerp(0.5, 0.25, k) + 0.3 * b, ORANGE); paul(x, y, lerp(lerp(12, 3.4, k), 6.4, b), now, lerp(1, 0.75, k * (1 - b)));
      house(-110, H, 80, 60, 0.7); house(490, H, 84, 66, 0.7);
    },
    some({ s, now }) {
      const H = 226; scene(H, 1); town(H, 0.5); const C = [LAMP, TEAL, '196,176,240', PINK, LAMP, LEAF, LAMP, TEAL, LAMP, '196,176,240', LAMP, LEAF], P = [[42, 206], [70, 240], [104, 214], [132, 244], [160, 200], [250, 202], [270, 242], [298, 214], [330, 242], [358, 208], [-60, 230], [460, 230]];
      // 他走到谁旁边，外圈就换成谁的颜色；当中有几个变成金的，升上去
      const stop = [2, 4, 5, 7], n = Math.min(3, Math.floor(s / 1.6)), k = ease((s - n * 1.6) / 1), a = n ? P[stop[n - 1]] : [200, 246], b = P[stop[n]], x = lerp(a[0], b[0], s > 6.4 ? 1 : k), y = lerp(a[1], b[1], s > 6.4 ? 1 : k) + 13; haze(200, 96, 170, 0.45 * ramp(s, 2, 6));
      P.forEach(([px, py], m) => { const i = stop.indexOf(m), q = i < 0 ? 0 : ramp(s, 1.2 + i * 1.6, 3 + i * 1.5), yy = lerp(py, [92, 58, 62, 96][i] ?? py, q); if (q > 0.02) { for (let t = 0; t < 8; t++) { ell(px, lerp(yy, py, t / 8), 1.6, 1.6); fill(`rgba(255,226,158,${0.7 * q * (1 - t / 8)})`); } haze(px, yy, 46, 0.7 * q); } light(px, yy, lerp(6, 9, q), q > 0.3 ? GOLD : C[m], 1); });
      haze(x, y, 60, 0.5, ORANGE); paul(x, y, 9, now); ring(x, y, 16, C[stop[n]], 1, 2.4);
    },
    race({ s, now }) {
      const H = 150; scene(H, 1, 0.8); // 跑道：石头起跑线，都在跑，终点的柱子上只挂一顶叶冠
      for (let n = 0; n < 3; n++) box(L, H - 6 - n * 9, R - L, 9, '#1b2747', PALE, 0.5, 0.9); people(scatter(40, L, R, H - 34, H - 12, 53, 15), now, 0.55, 2.8);
      poly([[L, 158], [R, 158], [R, 256], [L, 256]], '#3a3040', CLAY, 0.6, 1.2); for (let n = 1; n < 6; n++) seg(L, 158 + n * 16.3, R, 158 + n * 16.3, CLAY, 0.4, 0.9); box(24, 158, 9, 98, '#8b93b4', FAIR, 0.9, 1);
      const w = [0.8, 0.86, 1, 0.74, 0.9, 0.66]; w.forEach((v, n) => { const x = 34 + 296 * v * ramp(s, 0.4, 6.4) + (n === 2 ? 0 : 3 * Math.sin(s * 2 + n)), y = 163 + n * 16.3 - Math.abs(Math.sin(s * 7 + n)) * 2.5, win = n === 2; for (let m = 1; m < 12; m++) { ell(x - m * 6, y + 1, 2.8 - m * 0.2, 1.6); fill(`rgba(${win ? '255,226,158' : LAMP},${x - m * 6 > 34 ? 0.7 - m * 0.055 : 0})`); } light(x, y, win ? 6 : 5, win ? GOLD : LAMP, 1); });
      seg(352, 262, 352, 104, FAIR, 1, 5); wreath(352, 88, 18, now, 0, 0); haze(352, 88, 50, 0.5 * ramp(s, 5, 6.6));
    },
    crown({ s, now, p, B }) {
      const H = 236, d = p.dry, k = p.gold, fall = B.p.gold ? 1 : ramp(s, 1.6, 6); scene(H, 0.9, 0.5);
      // 枝叶编的会黄、会掉；另一顶是金的光，不谢
      const X = lerp(200, 104, k), r = lerp(62, 40, k); at(0, 0, 0, () => { wreath(X, lerp(128, 160, k), r, now, d * (B.p.gold ? 1 : ramp(s, 0.6, 4)), 0, fall * 0.95); });
      if (k > 0.02) fade(k, () => { haze(262, 122, 170, 0.8); for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU + now * 0.04; seg(262 + Math.cos(a) * 78, 122 + Math.sin(a) * 78, 262 + Math.cos(a) * (n % 2 ? 90 : 102), 122 + Math.sin(a) * (n % 2 ? 90 : 102), GOLD, 0.8, 1.3); } wreath(262, 122, 58, now, 0, 1); });
      people([[30, 242, 1], [64, 252, 2], [330, 252, 3], [366, 242, 4], [-40, 246, 5], [440, 246, 2], [500, 240, 1]], now, 0.7, 5, k > 0.5 ? '240,214,160' : LAMP);
    },
    goal({ s, now }) {
      const H = 176; scene(H, 1, 0.9); const k = ramp(s, 0.3, 6), T = [326, 184]; // 他的脚印一条直线通到柱子；旁边的脚印绕来绕去
      box(T[0] - 6, 100, 12, T[1] - 92, '#8b93b4', FAIR, 1, 1.1); box(T[0] - 12, 94, 24, 7, '#8b93b4', FAIR, 1, 1.1); box(T[0] - 12, T[1] + 4, 24, 9, '#8b93b4', FAIR, 1, 1.1); haze(T[0], 84, 90, 0.7); wreath(T[0], 74, 18, now, 0, 1);
      for (let n = 0; n < 34; n++) { const t = n / 33; if (t > k - 0.03) break; ell(lerp(28, T[0] - 14, t), lerp(246, T[1] + 14, t) + (n % 2 ? 2.4 : -2.4), 3, 1.6); fill(`rgba(${ORANGE},0.95)`); } const px = lerp(28, T[0] - 14, k), py = lerp(246, T[1] + 14, k) - 5; haze(px, py, 60, 0.5, ORANGE); paul(px, py, 9, now);
      const W = (t) => [176 + 130 * Math.sin(t * 7) * (0.4 + 0.6 * t) * 0.8 + 40, 240 + 13 * Math.sin(t * 15 + 1)]; for (let n = 0; n < 60; n++) { const t = n / 60; if (t > k) break; const [x, y] = W(t); ell(x, y, 2.2, 1.3); fill(`rgba(${LAMP},0.6)`); } light(...W(k), 6.5, LAMP, 1);
      for (const x of [-300, -190, -80, 470, 580, 700]) K.palm(x, H + 4, 48, 0.7);
    },
    box({ s, now }) {
      const H = 230; scene(H, 0.7, 0.5); const t = s * 2.3, hit = Math.max(0, Math.sin(t)) ** 3; // 右：他一下下打在皮沙袋上，沙袋挂在树枝上，打得荡开；左：另一个打的只是空气
      g.beginPath(); g.moveTo(372, H + 8); g.bezierCurveTo(352, 190, 362, 130, 346, 96); g.quadraticCurveTo(326, 64, 262, 58); g.lineTo(262, 63); g.quadraticCurveTo(316, 72, 334, 104); g.bezierCurveTo(342, 140, 332, 190, 334, H + 8); g.closePath(); fill('#4a3a34'); ink(CLAY, 1, 1.5); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(341 + n * 5, H); g.quadraticCurveTo(338 + n * 4, 170, 340 + n * 2.6, 116); ink(CLAY, 0.35, 0.9); } for (let n = 0; n < 46; n++) { const a = n * 2.4, q = Math.sqrt(n / 46); leaf(328 + Math.cos(a) * q * 74, 44 + Math.sin(a) * q * 26, a + Math.sin(now + n) * 0.08, 0.95); }
      at(296, 62, -0.09 - 0.32 * Math.max(0, Math.sin(t - 0.5)), () => { seg(0, 0, 0, 36, PALE, 1, 2); g.beginPath(); g.moveTo(-9, 36); g.bezierCurveTo(-32, 58, -28, 118, 0, 120); g.bezierCurveTo(28, 118, 32, 58, 9, 36); g.closePath(); fill('#6a4a34'); ink(CLAY, 1, 1.8); for (const q of [-12, 0, 12]) { g.beginPath(); g.moveTo(q * 0.5, 40); g.quadraticCurveTo(q * 1.6, 76, q * 0.7, 116); ink(CLAY, 0.45, 1); } for (let n = 0; n < 6; n++) seg(-3, 50 + n * 11, 3, 52 + n * 11, FAIR, 0.8, 1.1); });
      const px = 218 + 34 * hit; haze(px, 160, 60, 0.6, ORANGE); for (let n = 1; n < 6; n++) { ell(px - n * 8 * hit, 160, 6 - n, 6 - n); fill(`rgba(${ORANGE},${0.4 * hit})`); } paul(px, 160, 11, now); if (hit > 0.5 || s >= 6.4) for (let n = 0; n < 9; n++) { const a = -1.4 + n * 0.35 + Math.PI; seg(268 + Math.cos(a) * 12, 158 + Math.sin(a) * 12, 268 + Math.cos(a) * 25, 158 + Math.sin(a) * 25, FAIR, 1, 1.7); }
      const h2 = Math.max(0, Math.sin(t + 1.2)) ** 3, lx = 62 + 46 * h2, ly = 164 + 16 * Math.sin(t * 0.7); light(lx, ly, 8.5, LAMP, 0.95); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(74 + n * 5, ly - 26 + n * 13); g.quadraticCurveTo(100, ly - 32 + n * 15, 126, ly - 24 + n * 12); ink(PALE, 0.55, 1.2); }
      jar(-60, H + 8, 50, 0.7); jar(470, H + 8, 54, 0.7);
    },
    stone({ s, now }) {
      const H = 238; sky(0.8); hills(H, L, R, 0.5); ground(H); const k = ramp(s, 0.2, 6.6); // 拖着大石头一步步上坡：累的是自己的身体；坡顶是终点，给他留的那一圈还空着
      const Y = (x) => 238 - 92 * ease((x - 40) / 270); const hill = []; for (let x = L; x <= R; x += 10) hill.push([x, Y(x)]); path(hill); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#1b2747'); path(hill); ink(LAMP, 0.95, 1.7); for (let m = 1; m < 5; m++) { path(hill.map(([x, y]) => [x, y + m * 9])); ink(PALE, 0.24 - m * 0.04, 0.7); }
      const x = lerp(84, 250, k) + Math.sin(s * 6) * 1.6, y = Y(x) - 11, bx = x - 62, by = Y(bx) + 3; for (let n = 0; n < 16; n++) { const q = 26 + n * 12; if (q < bx - 20) seg(q, Y(q) + 2, q + 8, Y(q + 8) + 2, CLAY, 0.7, 2); } rock(bx, by, 50, 42, CLAY, '#4a4038'); seg(x, y, bx + 21, by - 20, FAIR, 1, 2); g.beginPath(); g.moveTo(bx - 23, by - 16); g.quadraticCurveTo(bx, by - 8, bx + 23, by - 19); ink(FAIR, 1, 2); haze(x, y, 60, 0.55, ORANGE); paul(x, y, 10.5, now);
      box(332, 74, 12, Y(338) - 74, '#8b93b4', FAIR, 1, 1.1); box(326, 68, 24, 7, '#8b93b4', FAIR, 1, 1.1); box(326, Y(338) - 7, 24, 7, '#8b93b4', FAIR, 1, 1.1); wreath(338, 48, 18, now, 0, 1); haze(338, 48, 70, 0.6); ring(306, Y(306) - 13, 12, ORANGE, 0.95, 1.6); people([[362, Y(362) - 8, 1], [386, Y(386) - 8, 3], [430, 138, 2], [470, 138, 4]], now, 1, 5.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
