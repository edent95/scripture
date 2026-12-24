// 《哥林多前书》第 5 章的画面：海那边传来的消息、一点酵发起整团面、里面和外面。没有情节，只画保罗自己举的东西和他说的关系。
// 说法接着第 13 章：众人 = 蓝白光，基督 = 金光，不义 = 红光；保罗 = 橙光（外面带一圈，好和金光分开）。
// 第 5 到 8 章共用的物件（油灯、面饼、屋子、秤、石像、钱袋……）都写在这里的 props，后面几章从这里拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '有淫乱（不正当的性关系）的事', set: 'sea', dur: 7, p: {} },
  { at: '占了他父亲的妻子', set: 'lamps', dur: 7, p: {} },
  { at: '竟然还自高自大', set: 'meet', dur: 6, p: { puff: 1 } },
  { at: '难道不该哀痛', set: 'meet', dur: 7, p: { mourn: 1, out: 1 } },
  { at: '身体虽然不在你们那里', set: 'sea', dur: 7, p: { spirit: 1 } },
  { at: '奉我们主耶稣的名聚集', set: 'meet', dur: 7, p: { name: 1 } },
  { at: '交给撒旦', set: 'dark', dur: 7, p: {} },
  { at: '好让他的灵', set: 'dark', dur: 7, p: { day: 1 } },
  { at: '整团面发起来', set: 'dough', dur: 8, p: {} },
  { at: '把旧酵除干净', set: 'clean', dur: 8, p: {} },
  { at: '羔羊基督', set: 'door', dur: 8, p: {} },
  { at: '我们来过这节吧', set: 'feast', dur: 7, p: {} },
  { at: '我在那封信里', set: 'letter', dur: 6, p: {} },
  { at: '非离开这世界不可', set: 'world', dur: 8, p: {} },
  { at: '如果有人称为弟兄', set: 'vices', dur: 8, p: {} },
  { at: '连饭也不要一起吃', set: 'apart', dur: 7, p: {} },
  { at: '审判外面的人', set: 'judge', dur: 6, p: {} },
  { at: '自有上帝审判', set: 'judge', dur: 6, p: { god: 1 } },
  { at: '把那恶人从你们当中除掉', set: 'judge', dur: 7, p: { god: 1, out: 1 } },
];
const START = { sea: { spirit: 0 }, lamps: { x: 0 }, meet: { puff: 0, mourn: 0, out: 0, name: 0 }, dark: { day: 0 }, dough: { x: 0 }, clean: { x: 0 }, door: { x: 0 }, feast: { x: 0 }, letter: { x: 0 }, world: { x: 0 }, vices: { x: 0 }, apart: { x: 0 }, judge: { god: 0, out: 0 } };

export const RED = '226,104,80', PAUL = '246,146,66', ROSE = '240,170,190', CLAY = '240,196,140', BRONZE = '222,156,96', FAIR = '255,240,212', LAND = '#111a33', BODY = '#1a2748';
// 字：长短不一的短笔画，认不出是什么字
const LINES = (() => { const q = seeded(29); return Array.from({ length: 14 }, () => { const out = []; let x = 0; while (x < 1) { const w = 0.03 + q() * 0.07; out.push([x, Math.min(1, x + w), q()]); x += w + 0.025; } return out; }); })();
/** 一群人：随手站着的点。[x, y, 相位]，离得太近的不要 */
export const people = (seed, n, x0, x1, y0, y1, gap = 22) => { const q = seeded(seed), out = []; for (let t = 0; t < 6000 && out.length < n; t++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0); if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.6) < gap)) continue; out.push([x, y, q() * 9]); } return out; };

/** 几章共用的物件。东西的原点都在底边中间 */
export const props = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K;
  const X = {};
  const poly = (pts, f, c, a = 1, w = 1.2) => { path(pts); g.closePath(); if (f) fill(f); ink(c, a, w); };
  const box = (x, y, w, h, f, c, a = 1, lw = 1.2, r = 0) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (f) fill(f); if (c) ink(c, a, lw); };
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); f(); g.restore(); };
  const love = (x, y, r, now, a = 1) => { haze(x, y, r * 7, 0.45 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  const paul = (x, y, r = 8, a = 1) => { light(x, y, r, PAUL, a); ring(x, y, r + 5, PAUL, 0.75 * a, 1.1); };
  const flame = (x, y, h, w, t, c, a) => { if (h <= 0.5 || a <= 0.01) return; const d = Math.sin(t) * w * 0.35; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.3, y - h * 0.45, x - w * 0.2 + d, y - h * 0.5, x + d * 1.6, y - h); g.bezierCurveTo(x + w * 0.5 + d, y - h * 0.55, x + w * 1.3, y - h * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${a})`); };
  /** 陶油灯，灯嘴在左；c 火的颜色，lit 火多旺 */
  const lamp = (x, y, z, now, c = '244,176,96', lit = 1) => { haze(x - 24 * z, y - 18 * z, 70 * z, 0.75 * lit, c); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-26, -10); g.quadraticCurveTo(-20, 0, 0, 0); g.quadraticCurveTo(20, 0, 24, -9); g.quadraticCurveTo(12, -16, -4, -15); g.quadraticCurveTo(-18, -16, -26, -10); g.closePath(); fill('#5b4334'); ink(CLAY, 0.95, 1.3 / z); g.beginPath(); g.arc(25, -10, 6, -2, 2); ink(CLAY, 0.95, 1.4 / z); ell(2, -13, 6, 2); fill('#2a1f1c'); flame(-24, -10, 22 * lit, 4.4, now * 5, c, 0.95); flame(-24, -10, 11 * lit, 2.2, now * 5 + 1, '255,244,222', 1); }); };
  const loaf = (x, y, z = 1, a = 1) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha *= a; ell(0, -4, 9, 5.4); fill('#6d4a2c'); ink(CLAY, 0.95, 1.1); for (const d of [-4, 0, 4]) seg(d - 1.2, -7.4, d + 1.2, -3, CLAY, 0.8, 0.8); });
  /** 无酵饼：薄薄一片，上面有戳的小孔和焦斑 */
  const flat = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); ell(0, 1.6, 17, 6); fill('#4a3428'); ell(0, 0, 17, 6); fill('#8a6a46'); ink('252,220,170', 1, 1.1); for (const [a, b] of [[-9, -1], [-3, 2], [3, -2], [9, 1], [0, 0], [-6, -3], [6, 3]]) { ell(a, b, 1, 0.6); fill('#3c2a20'); } });
  /** 一卷摊开的纸草：中心 (x, y)，open 摊开多少，write 写了多少 */
  const scroll = (x, y, w, h, open = 1, write = 1) => {
    const k = Math.max(0.05, open), W = (w / 2) * k; box(x - W, y - h / 2, W * 2, h, '#3a3650', FAIR, 0.85, 1.1);
    g.save(); g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); g.clip(); const rows = Math.max(3, Math.floor((h - 14) / 11)), pad = w * 0.12;
    for (let n = 0; n < rows; n++) for (const [a, b, t] of LINES[n % 14]) { if ((n + a) / rows > write) continue; const p0 = x - w / 2 + pad + a * (w - pad * 2), p1 = x - w / 2 + pad + b * (w - pad * 2), yy = y - h / 2 + 12 + n * 11; path([[p0, yy + 2], [lerp(p0, p1, 0.35), yy - 2.4 * t - 0.6], [lerp(p0, p1, 0.65), yy + 2.2 * t], [p1, yy - 1]]); ink(LAMP, 0.9, 1.1); }
    g.restore();
    for (const e of [-1, 1]) { const r = lerp(7, 4.5, k); box(x + e * W - r, y - h / 2 - 4, r * 2, h + 8, '#4a4460', FAIR, 0.95, 1.2, r); for (const q of [-1, 1]) { ell(x + e * W, y + q * (h / 2 + 6), 2.4, 3); fill(`rgba(${GOLD},0.95)`); } }
  };
  /** 平顶泥砖屋的外面 */
  const house = (x, y, w, h, lit = 0.7, a = 1) => fade(a, () => { box(x - w / 2, y - h, w, h, '#17233f', PALE, 0.75, 1); seg(x - w / 2 - 2, y - h, x + w / 2 + 2, y - h, PALE, 0.9, 1.8); for (let r = 0; r * 7 < h - 8; r++) for (let q = (r % 2) * 5; q < w - 6; q += 12) seg(x - w / 2 + 3 + q, y - h + 7 + r * 7, x - w / 2 + 8 + q, y - h + 7 + r * 7, PALE, 0.2, 0.6); box(x - w * 0.16, y - h * 0.42, w * 0.26, h * 0.42, '#070b18', PALE, 0.6, 0.8); box(x + w * 0.2, y - h * 0.72, w * 0.14, h * 0.17, `rgba(244,186,104,${0.25 + 0.6 * lit})`, PALE, 0.5, 0.7); });
  /** 切开看得见里面的一间屋：左右墙、横梁、平顶。door = 1 门在右墙，-1 在左墙 */
  const room = (x0, x1, top, y, door = 1, warm = 0.6) => {
    box(x0, top, x1 - x0, y - top, '#1b2440', null); haze((x0 + x1) / 2, y - 30, (x1 - x0) * 0.62, 0.5 * warm, '244,176,96');
    for (let r = 0; r * 11 < y - top - 20; r++) for (let q = x0 + 14 + (r % 2) * 13; q < x1 - 16; q += 27) seg(q, top + 18 + r * 11, q + 9, top + 18 + r * 11, PALE, 0.13, 0.6);
    for (const e of [-1, 1]) { const x = e < 0 ? x0 : x1, h = e === door ? 58 : 0; box(x - 6, top, 12, y - top - h, '#26304f', PALE, 0.85, 1.1); for (let q = top + 8; q < y - h - 3; q += 8) seg(x - 5, q, x + 5, q, PALE, 0.35, 0.6); if (h) { seg(x - 9, y - h, x + 9, y - h, CLAY, 1, 3); } }
    box(x0 - 13, top - 9, x1 - x0 + 26, 11, '#3a2f38', CLAY, 0.85, 1.1, 1); for (let q = x0 + 12; q < x1 - 6; q += 26) { ell(q, top + 6, 3.4, 3.4); fill('#4a3428'); ink(CLAY, 0.7, 0.8); }
    seg(x0 - 8, y, x1 + 8, y, PALE, 0.9, 1.3);
  };
  /** 天平：横杆中点 (x, top)，a 斜多少；画完回传两个盘子的位置 */
  const scale = (x, top, y, a, z = 1) => { const arm = 88 * z, e = (d) => [x + d * arm * Math.cos(a), top + d * arm * Math.sin(a)]; seg(x, top, x, y, PALE, 0.95, 3.4 * z); poly([[x - 32 * z, y + 4], [x - 20 * z, y - 7 * z], [x + 20 * z, y - 7 * z], [x + 32 * z, y + 4]], BODY, PALE, 0.95, 1.4); seg(...e(-1), ...e(1), LAMP, 1, 3 * z); ell(x, top, 4.6 * z, 4.6 * z); fill(BODY); ink(LAMP, 1, 1.4); return [-1, 1].map((d) => { const [px, py] = e(d), q = py + 62 * z; for (const m of [-27, 0, 27]) seg(px, py, px + m * z, q, PALE, 0.7, 0.8); g.beginPath(); g.ellipse(px, q, 31 * z, 11 * z, 0, 0, Math.PI); g.closePath(); fill('#26365f'); ink(LAMP, 1, 1.4); return [px, q]; }); };
  /** 石像：人造的神像，只有长袍的轮廓，没有脸 */
  const idol = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); box(-15, -10, 30, 10, '#26304f', PALE, 0.9, 1.1); box(-11, -15, 22, 5, '#26304f', PALE, 0.8, 1); g.beginPath(); g.moveTo(-9, -15); g.lineTo(-7, -40); g.quadraticCurveTo(-11, -52, -4, -54); g.lineTo(4, -54); g.quadraticCurveTo(11, -52, 7, -40); g.lineTo(9, -15); g.closePath(); fill('#3b4668'); ink(LAMP, 0.95, 1.2); ell(0, -60, 5, 6); fill('#3b4668'); ink(LAMP, 0.95, 1.2); for (const q of [-4, 0, 4]) { g.beginPath(); g.moveTo(q * 0.6, -50); g.quadraticCurveTo(q * 1.6, -34, q * 1.5, -16); ink(LAMP, 0.45, 0.8); } seg(-7, -42, 7, -36, LAMP, 0.6, 1); }));
  const coin = (x, y, z = 1, c = LAMP) => { ell(x, y, 5.4 * z, 2.5 * z); fill('#4a5478'); ink(c, 1, 0.9); ell(x, y - 0.4, 3 * z, 1.2 * z); ink(c, 0.6, 0.6); };
  /** 扎口的钱袋 */
  const purse = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-5, -24); g.bezierCurveTo(-24, -14, -20, 0, -8, 0); g.lineTo(9, 0); g.bezierCurveTo(21, 0, 24, -14, 5, -24); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.3); path([[-5, -24], [-9, -32], [-2, -29], [2, -33], [8, -30], [5, -24]]); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.1); seg(-6, -24, 6, -24, GOLD, 1, 2); for (const q of [-9, 0, 9]) { g.beginPath(); g.moveTo(q * 0.4, -21); g.quadraticCurveTo(q * 1.3, -12, q, -4); ink(CLAY, 0.45, 0.8); } });
  /** 挂着的布帘，后面点着一盏红灯：只说有这样一间屋，不画别的 */
  const curtain = (x, y, w, h, now, a = 1, c = RED) => fade(a, () => { box(x - w / 2, y - h, w, h, '#0a0e1c', PALE, 0.8, 1.2); haze(x, y - h * 0.5, w * 0.85, 0.75, c); g.beginPath(); g.moveTo(x - w / 2 + 2, y - h + 5); const m = 6; for (let n = 0; n <= m; n++) g.lineTo(x - w / 2 + 2 + ((w - 4) * n) / m, y - 3 + (n % 2 ? 2 : -1) + Math.sin(now + n) * 0.8); g.lineTo(x + w / 2 - 2, y - h + 5); g.closePath(); fill('rgba(96,44,52,0.86)'); ink(c, 0.8, 1); for (let n = 1; n < m * 2; n++) seg(x - w / 2 + (w * n) / (m * 2), y - h + 6, x - w / 2 + (w * n) / (m * 2) + Math.sin(n + now) * 0.8, y - 4, c, n % 2 ? 0.55 : 0.25, 0.8); seg(x - w / 2 - 4, y - h + 5, x + w / 2 + 4, y - h + 5, CLAY, 1, 2.2); });
  /** 倒了的酒罐，酒流出来 */
  const spilt = (x, y, h, now, jar, k = 1) => { ell(x + h * 0.62, y + 1, h * 0.75 * k, 4.6 * k); fill('rgba(150,52,66,0.85)'); ink(RED, 0.7 * k, 0.8); at(x, y - h * 0.3, 1.45 * k, () => jar(0, h * 0.46, h, 1)); };
  /** 撬开的箱子 */
  const chest = (x, y, z = 1, open = 1) => at(x, y, 0, () => { g.scale(z, z); at(-19, -20, -1.0 * open, () => { box(0, -7, 38, 7, '#4a3428', CLAY, 1, 1.2); seg(0, -3, 38, -3, CLAY, 0.4, 0.7); }); box(-19, -20, 38, 20, '#4a3428', CLAY, 1, 1.3); box(-16, -18, 32, 4, '#0a0e1c', null); for (const q of [-9, 9]) seg(q, -20, q, 0, CLAY, 0.7, 1.4); for (const q of [-13, -6]) seg(-19, q, 19, q, CLAY, 0.3, 0.7); });
  /** 泥地上的脚印，从 a 走到 b，k 走了多少 */
  const steps = (ax, ay, bx, by, n, k, c = LAMP) => { const t = Math.atan2(by - ay, bx - ax); for (let m = 0; m < n; m++) { if ((m + 0.5) / n > k) break; const u = (m + 0.5) / n, e = m % 2 ? 1 : -1; at(lerp(ax, bx, u) - Math.sin(t) * e * 3.6, lerp(ay, by, u) + Math.cos(t) * e * 2.4, t, () => { ell(0, 0, 3.6, 1.5); fill(`rgba(${c},0.65)`); }); } };
  /** 两股绞在一起的绳：c1、c2 两种颜色，k 绞了多少 */
  const twist = (ax, ay, bx, by, amp, turns, c1, c2, now, k = 1) => { const d = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / d, ny = (bx - ax) / d; for (const [c, ph] of [[c1, 0], [c2, Math.PI]]) { const pts = []; for (let m = 0; m <= 70 * k; m++) { const t = m / 70, q = Math.sin(t * turns * TAU + ph) * amp; pts.push([lerp(ax, bx, t) + nx * q, lerp(ay, by, t) + ny * q]); } if (pts.length > 1) { path(pts); ink(c, 0.22, 8); path(pts); ink(c, 1, 2.8); } } };
  const back = (y, a = 0.7) => { hills(y, L, R, a); };
  Object.assign(X, { poly, box, haze, ground, fade, love, paul, flame, lamp, loaf, flat, scroll, house, room, scale, idol, coin, purse, curtain, spilt, chest, steps, twist, back });
  return X;
};

const MEET = [[96, 206], [124, 226], [160, 214], [196, 232], [232, 212], [268, 228], [300, 208], [142, 192], [262, 190], [226, 186]], TOWN = [[-300, 40, 46], [-236, 52, 62], [-176, 36, 40], [470, 44, 52], [530, 36, 40], [592, 56, 66], [660, 42, 48]];
const STREET = people(91, 40, L, 290, 216, 250, 20), OUTER = people(37, 26, 262, R, 208, 250, 22);
const PUFF = [[80, 208, 20], [112, 176, 18], [122, 214, 17], [160, 200, 21], [240, 200, 21], [280, 214, 17], [322, 208, 20], [152, 150, 17], [290, 172, 18], [248, 148, 17]];
const BUBBLES = (() => { const q = seeded(53); return Array.from({ length: 34 }, () => [q() * 1.7 - 0.85, q(), q()]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, ship, sky, water } = K, P = props(K);
  const { poly, box, haze, ground, fade, love, paul, flame, lamp, loaf, flat, scroll, house, room, scale, idol, coin, purse, curtain, spilt, chest } = P;
  /** 一滴一滴往下掉的泪光 */
  const tears = (x, y, now, a) => { for (let n = 0; n < 2; n++) { const t = (now * 0.4 + n / 2 + x * 0.013) % 1; ell(x + (n ? 4 : -4), y + 6 + t * 15, 1.1, 1.9); fill(`rgba(${LAMP},${a * Math.sin(Math.PI * t)})`); } };
  /** 椭圆的矮桌，周围一圈排线 */
  const table = (x, y, rx, ry) => { box(x - rx * 0.7, y, 10, ry + 20, '#3a2a26', CLAY, 0.7, 1); box(x + rx * 0.7 - 10, y, 10, ry + 20, '#3a2a26', CLAY, 0.7, 1); ell(x, y + 6, rx, ry); fill('#3a2a26'); ink(CLAY, 0.7, 1); ell(x, y, rx, ry); fill('#4a3428'); ink(CLAY, 0.95, 1.5); ell(x, y, rx - 8, ry - 5); ink(CLAY, 0.35, 0.8); };

  return {
    // 左边是哥林多，右边隔着海是以弗所（保罗写信的地方）
    sea({ s, now, p, B }) {
      const sp = p.spirit; sky(1); water(0, 8, 0.02, 178);
      const land = (d) => { const e = d < 0 ? 112 : 292; path([[e, 200], [e + d * 12, 192], [e + d * 34, 187], [d < 0 ? L : R, 182], [d < 0 ? L : R, 400], [e + d * 128, 400], [e + d * 66, 262], [e + d * 40, 238], [e + d * 28, 222], [e + d * 6, 210]]); g.closePath(); fill(LAND); ink(PALE, 0.85, 1.3); for (let n = 1; n < 6; n++) { path([[e + d * (10 + n * 11), 206 + n * 8], [e + d * (60 + n * 12), 200 + n * 9], [d < 0 ? L : R, 192 + n * 10]]); ink(PALE, 0.22, 0.6); } };
      land(-1); land(1);
      for (const [x, w, h] of [[-70, 44, 54], [-22, 38, 68], [20, 40, 50], [-130, 44, 44], [-200, 36, 56]]) house(x, 190, w, h, 0.5);
      house(72, 200, 66, 66, 1);
      for (const [x, w, h] of [[382, 42, 66], [430, 42, 50], [486, 36, 62], [550, 46, 38], [640, 38, 44]]) house(x, 190, w, h, 0.5);
      if (sp < 0.5 && !B.p.spirit) {
        const k = ramp(s, 0.4, 6.4), x = lerp(148, 244, k); haze(69, 186, 50, 0.85, RED); light(69, 188, 6, RED, 1);
        at(x, 212, 0, () => { g.scale(0.86, 0.86); ship({ sail: 1 }); });
        light(x + 10, 199, 4.6, RED, 1); for (let n = 1; n < 9; n++) { const q = x - n * 13; if (q > 76) { ell(q, 202 - Math.sin((q - 80) * 0.02) * 5, 1.4, 1.4); fill(`rgba(${RED},${0.8 - n * 0.08})`); } }
        paul(330, 170, 11); haze(330, 170, 70, 0.35 * ramp(s, 5.6, 6.8), RED);
      } else {
        // 身体留在海这边，灵过了海，到他们那间屋
        const k = ramp(s, 0.6, 4.6) * (B.p.spirit ? 1 : 0), q = (t) => [lerp(330, 69, t), lerp(170, 180, t) - Math.sin(Math.PI * t) * 92];
        paul(330, 170, 11); const pts = []; for (let t = 0; t <= k + 0.001; t += 0.03) pts.push(q(t)); if (pts.length > 1) { path(pts); ink(PAUL, 0.25, 6); path(pts); ink(PAUL, 0.95, 1.5); }
        const [x, y] = q(k); haze(x, y, 44, 0.7, PAUL); ring(x, y, 8, PAUL, 1, 1.6); ring(x, y, 13, PAUL, 0.5, 1); ell(x, y, 3, 3); fill(`rgba(${FAIR},0.9)`);
        if (k > 0.95) for (const d of [-14, 0, 14]) light(69 + d, 195, 3.8, LAMP, 1);
      }
      jar(356, 206, 24); jar(24, 210, 22);
    },
    // 父亲的屋里：大灯是父亲，粉色的灯是他的妻子；红灯把那盏挪走
    lamps({ s, now }) {
      const H = 226; sky(0.5); hills(H - 6, L, R, 0.5); ground(H - 4); for (const [x, w, h] of TOWN) house(x, H, w, h, 0.4); room(34, 366, 62, H, 0, 0.35);
      // 父亲的外袍和手杖挂在墙上
      ell(96, 86, 3.4, 3.4); fill('#4a3428'); ink(CLAY, 1, 1.4); path([[96, 88], [84, 96], [62, 118], [70, 132], [84, 118], [80, 166], [96, 170], [114, 166], [109, 118], [122, 132], [130, 118], [108, 96]]); g.closePath(); fill('#33446f'); ink(LAMP, 1, 1.4); path([[88, 94], [96, 112], [104, 94]]); ink(LAMP, 0.9, 1.1); for (const q of [-8, 0, 8]) { g.beginPath(); g.moveTo(96 + q * 0.6, 118); g.quadraticCurveTo(96 + q * 1.3, 142, 96 + q * 1.4, 166); ink(LAMP, 0.45, 0.9); } seg(83, 132, 110, 132, GOLD, 0.9, 1.8); g.beginPath(); g.moveTo(150, 182); g.lineTo(150, 92); g.quadraticCurveTo(150, 80, 160, 84); ink(CLAY, 1, 2.8);
      box(52, 184, 142, 8, '#4a3428', CLAY, 1, 1.2); box(250, 184, 92, 8, '#4a3428', CLAY, 1, 1.2); for (const q of [60, 184, 258, 332]) seg(q, 192, q, H, CLAY, 0.8, 2.2);
      const k = ramp(s, 1.6, 4.8), x = lerp(174, 288, k);
      lamp(108, 184, 1.3, now, LAMP, lerp(1, 0.32, ramp(s, 3.4, 6))); lamp(332, 184, 1.1, now + 2, RED, 1);
      ell(174, 187, 20, 2.6); ink(ROSE, 0.8 * k, 1.1);
      lamp(x, 184 - Math.sin(Math.PI * k) * 26, 0.95, now + 1, ROSE, 1);
      if (s > 1.2 && k < 1) for (let n = 0; n < 5; n++) seg(x + 22 + n * 9, 172 - Math.sin(Math.PI * k) * 26, x + 27 + n * 9, 172 - Math.sin(Math.PI * k) * 26, RED, 0.9, 1.6);
    },
    meet({ s, now, p }) {
      const H = 240; sky(0.7); hills(H - 14, L, R, 0.5); ground(H - 10); for (const [x, w, h] of TOWN) house(x, H - 6, w, h, 0.3);
      room(50, 350, 66, H, 1, lerp(0.8, 0.3, p.mourn)); lamp(84, 118, 0.7, now, '244,176,96', 1); box(62, 118, 44, 5, '#4a3428', CLAY, 1, 1);
      const rx = lerp(200, 410, p.out), ry = lerp(206, 236, p.out);
      MEET.forEach(([x0, y], n) => { let x = x0;
        const big = p.puff, Y = y + 6 * p.mourn;
        if (big > 0.02) { const [bx, by, br] = PUFF[n], q = lerp(5, br, big) + Math.sin(now * 1.7 + n) * 0.6, cy = lerp(y, by, big); x = lerp(x, bx, big); haze(x, cy, q * 1.5, 0.3 * big, LAMP); ell(x, cy, q, q); fill(`rgba(20,32,62,${0.72 * big})`); ink(LAMP, 0.95, 1.4); g.beginPath(); g.arc(x, cy, q * 0.74, 3.5, 4.4); ink(FAIR, 0.9 * big, 2); light(x, cy, 3, LAMP, 1); } else {
          light(x, Y, 5.4, LAMP, lerp(1, 0.55, p.mourn)); if (p.mourn > 0.3) tears(x, Y, now, p.mourn);
        }
      });
      if (p.name > 0.02) { haze(200, 112, 130, 0.75 * p.name); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU; seg(200 + Math.cos(a) * 20, 112 + Math.sin(a) * 20, 200 + Math.cos(a) * (n % 2 ? 30 : 40), 112 + Math.sin(a) * (n % 2 ? 30 : 40), GOLD, 0.8 * p.name, 1.3); } love(200, 112, 12, now, p.name); fade(p.name, () => { haze(178, 184, 40, 0.7, PAUL); ring(178, 184, 8, PAUL, 1, 1.6); ring(178, 184, 13, PAUL, 0.5, 1); ell(178, 184, 3, 3); fill(`rgba(${FAIR},0.9)`); }); }
      if (p.out > 0.02) { ring(200, 206, 8, RED, 0.7 * p.out, 1.2); P.steps(216, 224, 366, 238, 9, p.out, RED); }
      haze(rx > 380 ? 380 : rx, ry, 44, 0.5, RED); light(Math.min(rx, 380), ry, 7, RED, 1);
    },
    // 门外的黑地里：红光外面那一层碎掉，里面剩一小点；日子到了，那一点升上去
    dark({ s, now, p, B }) {
      const H = 232, d = p.day; sky(lerp(0.35, 1, d)); dawn(d * 0.8); hills(H - 6, L, R, 0.5); ground(H - 4);
      house(48, H + 2, 84, 84, 1); haze(44, H - 16, 44, 0.8 * (1 - d * 0.5), '244,176,96'); for (const q of [36, 47, 41]) light(q, H - 8 - (q % 3) * 5, 3, LAMP, 1);
      const k = B.p.day ? 1 : ramp(s, 0.4, 2.6), x = lerp(74, 250, k), y0 = H - 20, br = B.p.day ? 1 : ramp(s, 3, 6.4), up = B.p.day ? ramp(s, 1.4, 6) : 0, y = lerp(y0, 116, up);
      P.steps(84, H + 6, 236, H + 6, 9, k, RED);
      // 黑影：只有影子，没有样子
      fade((1 - d) * ramp(s, 1.4, 3.4) + (B.p.day ? 0 : 0), () => { haze(250, y0 - 20, 130, 1.3, '4,2,6'); haze(250, y0 - 20, 90, 1.2, '4,2,6'); for (let n = 0; n < 11; n++) { const a0 = n * 1.9 + now * (0.16 + (n % 3) * 0.05), pts = []; for (let m = 0; m <= 26; m++) { const u = m / 26, a = a0 + u * 2.6, r = 104 - u * 62 + (n % 4) * 7; pts.push([250 + Math.cos(a) * r * 1.1, y0 - 24 + Math.sin(a) * r * 0.62]); } path(pts); ink('150,54,50', 0.75, n % 2 ? 1 : 1.8); } });
      if (br < 1) light(x, y0, 13 * (1 - br * 0.6), RED, 1 - br * 0.9);
      if (br > 0) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + 0.2, r = 13 + br * (10 + (n % 4) * 7), sx = x + Math.cos(a) * r, sy = Math.min(H + 8, y0 + Math.sin(a) * r + br * br * 26); at(sx, sy, a + br * 2, () => { ell(0, 0, 3.6, 1.8); fill('rgba(120,48,44,0.9)'); ink(RED, 0.9, 0.9); }); }
      if (up > 0) { haze(250, 84, 150, 0.8 * up); for (let n = 0; n < 5; n++) ring(250, 84, 26 + n * 14 + Math.sin(now + n), GOLD, (0.6 - n * 0.1) * up, 1.1); love(250, 70, 14 * up, now, up); }
      light(x, y, lerp(2, 6, Math.max(br * 0.45, up)), LAMP, br);
    },
    // 一小块酵丢进面里，整团面一点一点发起来
    dough({ s, now }) {
      const H = 232; sky(0.6); hills(H - 40, L, R, 0.4); g.fillStyle = '#2b2230'; g.fillRect(L, H - 18, R - L, 400); for (let n = 0; n < 6; n++) seg(L, H - 18 + n * n * 3.4, R, H - 18 + n * n * 3.4, CLAY, n ? 0.18 : 0.9, n ? 0.7 : 1.5);
      const drop = ramp(s, 0.4, 1.7), k = ramp(s, 2, 7.6), hgt = lerp(34, 122, k), w = lerp(84, 108, k), rim = 170;
      const dome = () => { g.beginPath(); g.moveTo(200 - w, rim + 6); g.bezierCurveTo(200 - w * 1.12, rim - hgt * 0.7, 200 - w * 0.6, rim - hgt, 200, rim - hgt); g.bezierCurveTo(200 + w * 0.6, rim - hgt, 200 + w * 1.12, rim - hgt * 0.7, 200 + w, rim + 6); g.closePath(); };
      ell(200, rim + 2, 112, 20); fill('#1a1420'); dome(); fill('#a08a6c'); ink('255,236,200', 1, 1.8);
      g.save(); dome(); g.clip(); for (let n = 0; n < 8; n++) { ell(200 + w * 0.35, rim, w * (1.35 - n * 0.12), hgt * (1.05 - n * 0.09), 0, -0.2, 1.2); ink('70,50,38', 0.35, 1); }
      // 酵：灰褐的一小块，气泡从它那里散开到全团
      const cy = rim - hgt * 0.42; for (const [u, v, z] of BUBBLES) { const bx = 200 + u * w, by = rim + 2 - v * hgt * 0.92, far = Math.hypot(u, v - 0.4), a = ramp(k * 1.5, far * 0.9, far * 0.9 + 0.25); if (a <= 0) continue; const r = (2 + z * 5) * a * (0.6 + 0.4 * k); ell(bx, by, r, r * 0.85); fill('rgba(84,62,46,0.75)'); ink('255,236,200', 0.8 * a, 0.9); }
      if (drop >= 1) { ell(200, cy, 9, 6); fill('rgba(104,60,48,0.95)'); ink(RED, 0.9, 1.1); } g.restore();
      if (drop < 1) { const y = lerp(40, rim - 36, drop * drop); ell(200, y, 9, 6.5); fill('#683c30'); ink(RED, 1, 1.3); }
      g.beginPath(); g.moveTo(88, rim + 2); g.quadraticCurveTo(100, 236, 150, 240); g.lineTo(250, 240); g.quadraticCurveTo(300, 236, 312, rim + 2); g.quadraticCurveTo(200, rim + 40, 88, rim + 2); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.8); for (const q of [14, 22]) { g.beginPath(); g.moveTo(92 + q * 0.4, rim + 4 + q * 0.7); g.quadraticCurveTo(200, rim + 38 + q, 308 - q * 0.4, rim + 4 + q * 0.7); ink(CLAY, 0.55, 1); }
      jar(26, H + 8, 60, 0.9); jar(-40, H + 4, 44, 0.8); jar(384, H + 6, 50, 0.9); jar(460, H + 10, 66, 0.8); P.lamp(356, H + 12, 0.8, now);
    },
    // 把屋里每一点旧酵扫出门去；桌上是还没发的新面团
    clean({ s, now }) {
      const H = 236; sky(0.7); hills(H - 14, L, R, 0.5); ground(H - 10); for (const [x, w, h] of TOWN) house(x, H - 6, w, h, 0.4); room(56, 372, 60, H, -1, 0.8);
      const k = ramp(s, 0.4, 6), x = lerp(292, 84, k), sw = k < 1 ? Math.sin(s * 6) * 0.22 : 0.05;
      // 碎酵：扫到哪里，推到哪里
      for (let n = 0; n < 26; n++) { const x0 = 74 + ((n * 47) % 214), y = H + 2 + ((n * 13) % 12), X = Math.min(x0, x - 16 - (n % 9) * 5), hop = X < x0 && k < 1 ? Math.abs(Math.sin(now * 7 + n)) * 5 : 0; ell(X - (k >= 1 ? 6 : 0), y - hop, 2.6 + (n % 3) * 0.8, 2); fill('#8a4a3a'); ink(RED, 0.95, 0.8); }
      // 细枝扎的扫帚
      at(x + 14, H + 4, 0.42 + sw, () => { seg(0, -26, 0, -112, CLAY, 1, 3.4); for (let n = -6; n <= 6; n++) { g.beginPath(); g.moveTo(n * 0.7, -34); g.quadraticCurveTo(n * 1.6, -16, n * 2.5, 0); ink(CLAY, 0.95, 1.3); } for (const q of [-32, -27]) seg(-5, q, 5, q, GOLD, 1, 2); });
      fade(ramp(s, 1.4, 4), () => haze(300, 160, 90, 0.55));
      box(250, 182, 104, 8, '#4a3428', CLAY, 1, 1.4); for (const q of [260, 344]) seg(q, 190, q, H, CLAY, 0.9, 3); ell(302, 176, 34, 9); fill('#c4ab86'); ink('255,240,212', 1, 1.6); g.beginPath(); g.ellipse(302, 175, 24, 5, 0, 3.5, 5.6); ink('110,84,60', 0.6, 1);
      lamp(330, 100, 0.8, now); box(304, 100, 48, 5, '#4a3428', CLAY, 1, 1);
    },
    // 逾越节的羔羊；血抹在门框上；羔羊那团金光熄了，只剩一圈
    door({ s, now }) {
      const H = 232; sky(0.8); hills(H - 14, L, R, 0.5); ground(H - 10); for (const [x, w, h] of TOWN) house(x, H - 6, w, h, 0.3);
      box(196, 40, 176, H - 40, '#1b2440', PALE, 0.85, 1.3); for (let r = 0; r < 17; r++) for (let q = 204 + (r % 2) * 11; q < 362; q += 22) if (r < 2 || q < 238 || q > 322) seg(q, 52 + r * 11, q + 10, 52 + r * 11, PALE, 0.22, 0.7); box(186, 32, 196, 10, '#3a2f38', CLAY, 0.9, 1.2);
      box(248, 88, 78, H - 88, '#0a0e1c', null); haze(287, 190, 66, 0.7, '244,176,96'); box(240, 84, 10, H - 84, '#4a3428', CLAY, 1, 1.3); box(324, 84, 10, H - 84, '#4a3428', CLAY, 1, 1.3); box(232, 74, 110, 12, '#4a3428', CLAY, 1, 1.3);
      for (const [x, y] of [[272, 216], [300, 212], [288, 224]]) light(x, y, 5, LAMP, 1);
      const m = ramp(s, 4.2, 6.6), gone = ramp(s, 3.2, 5.2);
      const daub = (x, y, w, h, n) => { const k = cl(m * 3 - n); if (k <= 0) return; for (let q = 0; q < 4; q++) { g.beginPath(); if (w > h) { g.moveTo(x, y + q * 2.2); g.quadraticCurveTo(x + (w * k) / 2, y + q * 2.2 + 2 - q, x + w * k - q * 4, y + q * 2.2); } else { g.moveTo(x + q * 2, y); g.quadraticCurveTo(x + q * 2 + 1.5, y + (h * k) / 2, x + q * 2, y + h * k - q * 6); } ink('206,60,52', 0.95, 2.6); } };
      daub(242, 104, 6, 62, 0); daub(256, 77, 62, 6, 1); daub(326, 104, 6, 62, 2);
      // 羔羊：安安静静站着
      const lamb = (a) => fade(a, () => at(104, H + 2, 0, () => { g.scale(1.35, 1.35); for (const q of [-17, -10, 11, 17]) { seg(q, -14, q + 0.6, 0, LAMP, 1, 2.6); } g.beginPath(); for (let n = 0; n <= 14; n++) { const t = (n / 14) * TAU; const x = Math.cos(t) * 25, y = -25 + Math.sin(t) * 13; n ? g.quadraticCurveTo(Math.cos(t - 0.22) * 29, -25 + Math.sin(t - 0.22) * 16.5, x, y) : g.moveTo(x, y); } g.closePath(); fill('#5a678f'); ink(FAIR, 1, 1.3); for (const [x, y] of [[-14, -28], [-4, -22], [6, -30], [12, -21], [-8, -33], [-16, -20]]) { g.beginPath(); g.arc(x, y, 3.4, 0.3, 4.2); ink(FAIR, 0.7, 0.9); } g.beginPath(); g.moveTo(20, -34); g.quadraticCurveTo(24, -46, 32, -45); g.quadraticCurveTo(42, -41, 41, -35); g.quadraticCurveTo(34, -31, 26, -30); g.closePath(); fill('#48547a'); ink(FAIR, 1, 1.2); g.beginPath(); g.ellipse(25, -40, 6, 2.6, 0.7, 0, TAU); fill('#48547a'); ink(FAIR, 1, 1); g.beginPath(); g.moveTo(-25, -28); g.quadraticCurveTo(-32, -24, -29, -18); ink(FAIR, 1, 2.2); }));
      haze(104, 196, 100, 0.75 * (1 - gone)); lamb(1 - gone); if (gone > 0) { ring(104, 196, 34, GOLD, gone, 1.8); ring(104, 196, 40, GOLD, 0.45 * gone, 1); for (let n = 0; n < 10; n++) { const t = (now * 0.2 + n * 0.1) % 1; ell(lerp(138, 240, t), 196 - Math.sin(Math.PI * t) * 40, 1.6, 1.6); fill(`rgba(${GOLD},${gone * Math.sin(Math.PI * t)})`); } }
    },
    feast({ s, now }) {
      const H = 178; sky(0.9); hills(H, L, R, 0.7); ground(H); K.moon(334, 40, 1);
      table(200, 196, 128, 36); haze(200, 150, 150, 0.6 * ramp(s, 3, 6));
      [[150, 190], [200, 182], [250, 190], [172, 208], [228, 208]].forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 0.5, 1.4 + n * 0.5); fade(k, () => flat(x, y - (1 - k) * 34, 1.35)); });
      const seat = [[48, 196], [70, 168], [112, 152], [288, 152], [330, 168], [352, 196], [310, 236], [90, 236], [-60, 210], [-120, 232], [460, 214], [530, 232]];
      seat.forEach(([x, y], n) => light(x, y - Math.abs(Math.sin(now * 2 + n)) * 4 * ramp(s, 3, 5), 6, LAMP, lerp(0.6, 1, ramp(s, 1, 4))));
      love(200, 108, 12, now, ramp(s, 2, 4)); jar(-20, 246, 48, 0.8); jar(428, 248, 52, 0.8);
    },
    letter({ s, now }) {
      const H = 218; sky(0.6); hills(H - 6, L, R, 0.4); ground(H); haze(316, 180, 150, 0.45, '244,176,96');
      // 从前那封信（没有传下来），已经写完、卷起来寄走
      const roll = ramp(s, 3.4, 5.4); scroll(172, 142, 178, 132, 1 - roll * 0.92, 1);
      if (roll > 0.9) { seg(158, 142, 186, 142, GOLD, 1, 3); ell(172, 142, 5, 5); fill('#7a3a30'); ink(RED, 1, 1.2); }
      lamp(320, H + 8, 1.1, now); jar(268, H + 16, 22, 0.9); seg(262, H - 24, 268, H - 4, GOLD, 1, 2.4); paul(318, 128, 10); jar(-70, H + 16, 54, 0.8); jar(476, H + 14, 50, 0.8);
    },
    // 满街都有这样的人；真要全躲开，只好走到地的尽头外面去
    world({ s, now }) {
      const H = 206, edge = 268; sky(1);
      path([[L, H], [edge - 18, H], [edge, H + 8], [edge - 8, H + 30], [edge - 22, H + 48], [edge - 14, H + 74], [edge - 40, 420], [L, 420]]); g.closePath(); fill(LAND); ink(PALE, 0.9, 1.4); for (let n = 1; n < 7; n++) seg(L, H + n * n * 3, edge - 10 - n * 3, H + n * n * 3, PALE, 0.22, 0.6); for (let n = 0; n < 9; n++) seg(edge - 14 - (n % 3) * 6, H + 16 + n * 11, edge - 34 - (n % 2) * 14, H + 24 + n * 11, PALE, 0.4, 0.8);
      for (const [x, w, h] of [[-300, 50, 70], [-230, 44, 52], [-160, 56, 80], [-96, 40, 56], [-40, 48, 74], [22, 50, 60], [78, 44, 84], [134, 48, 62], [190, 42, 76]]) house(x, H + 2, w, h, 0.7);
      idol(228, H + 4, 0.8); const go = ramp(s, 1.8, 7);
      STREET.forEach(([x, y, t], n) => { if (n % 3 && x < edge - 12) light(x + Math.sin(now * 0.5 + t) * 3, y, 4.6, RED, 0.95); });
      // 蓝白的人一个个走出地边，踏进空空的夜里
      for (let n = 0; n < 9; n++) { const k = cl(go * 1.6 - n * 0.075), a = [40 + n * 22, 224 + (n * 17) % 22], b = [286 + ((n * 41) % 104), 196 - ((n * 53) % 130)], x = lerp(a[0], b[0], ease(k)), y = lerp(a[1], b[1], ease(cl(k * 1.3 - 0.3))); light(x, y, 5, LAMP, 1); if (k > 0.3) for (let m = 1; m < 5; m++) { ell(x - m * 7, y + m * 5 * (1 - k * 0.5), 1.2, 1.2); fill(`rgba(${LAMP},${0.5 - m * 0.1})`); } }
    },
    // 外面叫作弟兄（一圈蓝白），里面却是红的；下面六样：帘子后的屋、钱袋、石像、伤人的话、倒了的酒罐、撬开的箱子
    vices({ s, now }) {
      const H = 214; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4); const X = 200, Y = 82, k = (n) => ramp(s, 0.6 + n * 0.95, 1.8 + n * 0.95);
      const spot = [[38, 226], [100, 240], [160, 226], [236, 226], [296, 240], [364, 226]];
      spot.forEach(([x, y], n) => { const a = k(n); if (a <= 0) return; const ty = y - 84; g.beginPath(); g.moveTo(X, Y + 20); g.quadraticCurveTo(lerp(X, x, 0.8), Y + 40, lerp(X, x, a), lerp(Y + 20, ty, a)); ink(RED, 0.75, 1.3); });
      fade(k(0), () => curtain(36, 230, 52, 78, now)); fade(k(1), () => { purse(100, 242, 1.6); for (const [x, y] of [[74, 245], [122, 247], [130, 241]]) coin(x, y, 1.2); }); idol(162, 230, 1.2, k(2));
      fade(k(3), () => { light(218, 206, 7, RED, 1); for (let n = 0; n < 5; n++) { const a = -0.75 + n * 0.36, r = 14 + ((now * 22 + n * 5) % 20); path([[218 + Math.cos(a) * r, 206 + Math.sin(a) * r], [218 + Math.cos(a) * (r + 7), 206 + Math.sin(a) * (r + 7) - 4], [218 + Math.cos(a) * (r + 10), 206 + Math.sin(a) * (r + 10) + 3], [218 + Math.cos(a) * (r + 18), 206 + Math.sin(a) * (r + 18)]]); ink(RED, 1, 1.8); } });
      fade(k(4), () => spilt(284, 242, 44, now, jar)); fade(k(5), () => { chest(366, 226, 1.25); coin(334, 230, 1.2); coin(344, 236, 1.2); });
      haze(X, Y, 80, 0.45, LAMP); ring(X, Y, 20, LAMP, 1, 2.4); ring(X, Y, 25, LAMP, 0.45, 1); light(X, Y, lerp(3, 12, ramp(s, 0, 3)), RED, 1);
    },
    apart({ s, now }) {
      const H = 184; sky(0.8); hills(H - 4, L, R, 0.6); ground(H - 4); const k = ramp(s, 1, 4.6);
      table(148, 200, 98, 30); [[110, 196], [148, 190], [186, 198], [130, 210], [168, 211]].forEach(([x, y]) => loaf(x, y, 1.25)); jar(148, 184, 26, 1);
      [[40, 192], [66, 166], [118, 154], [178, 154], [84, 238], [150, 246], [212, 236], [-70, 214], [-130, 236]].forEach(([x, y]) => light(x, y, 6, LAMP, 1));
      ell(250, 206, 9, 4); ink(LAMP, 0.8 * k, 1.1); const x = lerp(250, 348, k), y = lerp(196, 214, k); P.steps(262, 214, 336, 226, 5, k, RED);
      ring(x, y, 13, LAMP, 0.95, 2); light(x, y, 7, RED, 1); jar(470, 236, 48, 0.7);
    },
    // 屋里的人归他们自己判断（屋里放着天平）；外面的人在天底下，由上面的光来管
    judge({ s, now, p }) {
      const H = 226, gd = p.god, o = p.out; sky(1); 
      if (gd > 0.01) { haze(420, -40, 330, 0.8 * gd, FAIR); for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(420, -90, 150 + n * 34 + ((now * 9) % 34), 0.25 * Math.PI, 0.86 * Math.PI); ink(FAIR, gd * (0.5 - n * 0.08), 1.1); } }
      hills(H - 8, L, R, 0.6); ground(H - 6); for (const [x, w, h] of TOWN) if (x < 0) house(x, H, w, h, 0.4); house(352, H - 2, 44, 50, 0.5); house(520, H - 2, 52, 60, 0.5); house(620, H - 2, 40, 46, 0.5);
      room(20, 232, 70, H + 6, 1, 0.9);
      const tilt = (p.god < 0.01 ? Math.cos(s * 2.4) * 0.34 * Math.exp(-s * 0.55) : 0) + lerp(-0.12, 0.02, o); const pans = scale(118, 98, 196, tilt, 0.62); light(pans[0][0], pans[0][1] - 6, 3.6, RED, 1 - o * 0.9); light(pans[1][0], pans[1][1] - 6, 3.6, LAMP, 1);
      [[44, 214], [66, 226], [92, 218], [148, 222], [176, 212], [200, 226], [186, 194], [50, 192]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 1));
      OUTER.forEach(([x, y, t], n) => light(x, y, 4.6, n % 3 ? RED : LAMP, lerp(0.32, 1, gd)));
      const rx = lerp(120, 282, o), ry = lerp(226, 232, o); if (o > 0.05) { ring(120, 226, 7, RED, 0.7 * o, 1.2); P.steps(134, 236, 268, 240, 8, o, RED); } haze(rx, ry, 36, 0.5, RED); light(rx, ry, 7, RED, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
